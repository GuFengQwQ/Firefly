import assert from "node:assert/strict";
import { once } from "node:events";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import { announcementConfig } from "../src/config/announcementConfig.ts";
import {
	backgroundWallpaper,
	themeWallpapers,
} from "../src/config/backgroundWallpaper.ts";
import { coverImageConfig } from "../src/config/coverImageConfig.ts";
import { friendsPageConfig } from "../src/config/friendsConfig.ts";
import { licenseConfig } from "../src/config/licenseConfig.ts";
import { profileConfig } from "../src/config/profileConfig.ts";
import { sidebarLayoutConfig } from "../src/config/sidebarConfig.ts";
import { siteConfig } from "../src/config/siteConfig.ts";
import { HttpError } from "./context.ts";
import { repositoryImages } from "./media-sources.ts";
import { defaultSettings, installSettings } from "./settings.ts";
import { installSocial } from "./social.ts";

const themePaths = {
	desktopWallpaper: themeWallpapers.desktop
		.map((path) => path.replace("assets/images/", "/gallery/"))
		.join("\n"),
	mobileWallpaper: themeWallpapers.mobile
		.map((path) => path.replace("assets/images/", "/gallery/"))
		.join("\n"),
};

async function setup(t: TestContext) {
	const db = new DatabaseSync(":memory:");
	db.exec(
		"CREATE TABLE settings (id INTEGER PRIMARY KEY, value TEXT NOT NULL)",
	);
	db.prepare("INSERT INTO settings VALUES (1, ?)").run(
		JSON.stringify({
			title: "Legacy",
			commentsEnabled: false,
			imageQuality: 70,
		}),
	);
	const app = express();
	const admin = express.Router();
	app.use(express.json());
	app.use("/admin", admin);
	const ctx = { db, app, admin, dataDir: ".", publicPosts: () => [] };
	const settings = installSettings(ctx);
	installSocial({ ...ctx, settings });
	const previous = globalThis.__firefly;
	globalThis.__firefly = {
		settings,
		posts: () => [],
		rendered: () => undefined,
		friends: () => [],
		series: () => [],
	};
	const errors: ErrorRequestHandler = (error, _req, res, _next) => {
		res
			.status(error instanceof HttpError ? error.status : 500)
			.json({ error: error.message });
	};
	app.use(errors);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => {
		globalThis.__firefly = previous;
		server.close();
		db.close();
	});
	await once(server, "listening");
	const address = server.address();
	assert.ok(address && typeof address === "object");
	const origin = `http://127.0.0.1:${address.port}`;
	const url = `${origin}/admin/settings`;
	const put = (input: unknown) =>
		fetch(url, {
			method: "PUT",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(input),
		});
	const comments = (page: string) =>
		fetch(`${origin}/api/public/comments?path=/${page}/`);
	return { db, settings, url, put, comments };
}

test("legacy settings inherit theme defaults, save only supported keys and survive a restart", async (t) => {
	const { db, settings, url, put } = await setup(t);
	assert.deepEqual(await (await fetch(`${url}/defaults`)).json(), {
		...defaultSettings,
		...themePaths,
	});
	assert.equal(settings().title, "Legacy");
	assert.equal(settings().postsPerPage, defaultSettings.postsPerPage);
	assert.equal(settings().imageQuality, 70);
	const response = await put({ authorName: "  Tester  ", unexpected: 1 });
	assert.equal(response.status, 200);
	assert.equal(settings().authorName, "Tester");
	assert.equal(settings().commentsEnabled, false);
	assert.ok(!("unexpected" in settings()));
	const restored = installSettings({
		db,
		admin: express.Router(),
		dataDir: ".",
	});
	assert.deepEqual(restored(), settings());
	assert.deepEqual(await (await fetch(url)).json(), {
		...restored(),
		...themePaths,
	});
	assert.deepEqual(await (await fetch(`${url}/defaults`)).json(), {
		...defaultSettings,
		...themePaths,
	});
});

test("admin wallpaper lists round-trip without pinning defaults or hiding unselected images", async (t) => {
	const { db, settings, url, put } = await setup(t);
	const initial = await (await fetch(url)).json();
	assert.deepEqual(initial, { ...settings(), ...themePaths });
	const src = backgroundWallpaper.src;
	assert.ok(src && typeof src === "object" && "desktop" in src);
	assert.deepEqual(src.desktop, themeWallpapers.desktop);
	assert.deepEqual(src.mobile, themeWallpapers.mobile);
	assert.deepEqual(await (await put(initial)).json(), initial);
	assert.equal(settings().desktopWallpaper, "");
	assert.equal(settings().mobileWallpaper, "");

	const desktop = "/gallery/DesktopWallpaper/d2.webp\n/uploads/custom.webp";
	const mobile = "https://example.org/m.webp";
	const selected = { desktopWallpaper: desktop, mobileWallpaper: mobile };
	assert.deepEqual(await (await put(selected)).json(), {
		...initial,
		...selected,
	});
	assert.deepEqual(src.desktop, desktop.split("\n"));
	assert.deepEqual(src.mobile, [mobile]);
	const images = repositoryImages();
	for (const list of Object.values(themePaths)) {
		for (const path of list.split("\n"))
			assert.ok(images.has(path.slice("/gallery/".length)), path);
	}
	assert.deepEqual(await (await fetch(`${url}/defaults`)).json(), {
		...defaultSettings,
		...themePaths,
	});
	await put({ title: "Only the title" });
	const restored = installSettings({
		db,
		admin: express.Router(),
		dataDir: ".",
	});
	assert.equal(restored().desktopWallpaper, desktop);
	assert.equal(restored().mobileWallpaper, mobile);
	assert.deepEqual(await (await fetch(url)).json(), restored());

	const cleared = await (await put({ desktopWallpaper: "" })).json();
	assert.equal(cleared.desktopWallpaper, themePaths.desktopWallpaper);
	assert.equal(cleared.mobileWallpaper, mobile);
	assert.deepEqual(src.desktop, themeWallpapers.desktop);
	assert.deepEqual(src.mobile, [mobile]);
	await put(themePaths);
	assert.equal(settings().desktopWallpaper, "");
	assert.equal(settings().mobileWallpaper, "");
	assert.equal(settings().title, "Only the title");
	assert.deepEqual(src.mobile, themeWallpapers.mobile);
});

test("site, page and comment settings take effect on the next request", async (t) => {
	const { put, comments } = await setup(t);
	const response = await put({
		authorName: "Writer",
		avatar: "/uploads/photo.webp",
		keywords: "Node， Astro, , SQLite",
		siteStartDate: "2024-02-29",
		themeMode: "dark",
		lightHue: 0,
		cardBorder: true,
		menuAlign: "left",
		defaultLayout: "grid",
		mobileLayout: "list",
		descriptionLines: 0,
		postsPerPage: 3,
		share: true,
		feedMode: "summary",
		desktopWallpaper: " /a.webp  \r\n\nhttps://example.org/b.webp ",
		bannerSubtitles: "welcome\n  hello ",
		typewriter: true,
		licenseName: "Documentation",
		showCover: false,
		announcementEnabled: true,
		announcementContent: "New posts",
		announcementLink: "https://example.org/",
		sidebarPosition: "right",
		showSiteStats: true,
		friendsTitle: "Partners",
		friendsComments: false,
		commentsEnabled: true,
		guestbookEnabled: true,
		bilibiliEnabled: false,
		bilibiliUid: "",
	});
	assert.equal(response.status, 200);
	assert.equal(profileConfig.name, "Writer");
	assert.equal(profileConfig.avatar, "/uploads/photo.webp");
	assert.deepEqual(siteConfig.keywords, ["Node", "Astro", "SQLite"]);
	assert.equal(siteConfig.siteStartDate, "2024-02-29");
	assert.equal(siteConfig.themeColor.defaultMode, "dark");
	assert.equal(siteConfig.themeColor.lightHue, 0);
	assert.equal(siteConfig.card.border, true);
	assert.equal(siteConfig.navbar.menuAlign, "left");
	assert.equal(siteConfig.postListLayout.defaultMode, "grid");
	assert.equal(siteConfig.postListLayout.mobileDefaultMode, "list");
	assert.equal(siteConfig.postListLayout.descriptionLines, 0);
	assert.equal(siteConfig.pagination.postsPerPage, 3);
	assert.equal(siteConfig.post.share, true);
	assert.equal(siteConfig.feed?.contentMode, "summary");
	const src = backgroundWallpaper.src;
	assert.ok(src && typeof src === "object" && "desktop" in src);
	assert.deepEqual(src.desktop, ["/a.webp", "https://example.org/b.webp"]);
	assert.deepEqual(backgroundWallpaper.common?.homeText?.subtitle, [
		"welcome",
		"hello",
	]);
	assert.equal(backgroundWallpaper.common?.homeText?.typewriter?.enable, true);
	assert.equal(licenseConfig.name, "Documentation");
	assert.equal(coverImageConfig.enableInPost, false);
	assert.equal(announcementConfig.content, "New posts");
	assert.equal(announcementConfig.link?.external, true);
	for (const type of ["announcement", "profile", "stats"]) {
		assert.ok(
			sidebarLayoutConfig.rightComponents.some(
				(item) => item.type === type && item.enable,
			),
		);
	}
	assert.equal(friendsPageConfig.title, "Partners");
	assert.equal(siteConfig.pages.bilibili, false);
	assert.equal((await comments("friends")).status, 404);
	assert.equal((await comments("guestbook")).status, 200);
	assert.equal((await put(defaultSettings)).status, 200);
	assert.equal((await comments("friends")).status, 200);
	assert.equal((await comments("guestbook")).status, 404);
});

test("long desktop and mobile wallpaper lists survive editing and restarts", async (t) => {
	const { put, db } = await setup(t);
	const desktop = Array.from(
		{ length: 180 },
		(_, i) => `/gallery/landscapes/wallpaper-${i}.webp`,
	);
	const mobile = desktop.map((path) => `https://example.org${path}`);
	const response = await put({
		desktopWallpaper: desktop.join(" \r\n  "),
		mobileWallpaper: mobile.join("\n"),
	});
	assert.equal(response.status, 200);
	const src = backgroundWallpaper.src;
	assert.ok(src && typeof src === "object" && !Array.isArray(src));
	assert.deepEqual(src.desktop, desktop);
	assert.deepEqual(src.mobile, mobile);
	assert.equal((await put({ title: "Edited" })).status, 200);
	const restored = installSettings({
		db,
		admin: express.Router(),
		dataDir: ".",
	});
	assert.equal(restored().desktopWallpaper, desktop.join("\n"));
	assert.equal(restored().mobileWallpaper, mobile.join("\n"));
});

test("invalid changes are rejected atomically", async (t) => {
	const { put, settings } = await setup(t);
	const before = settings();
	for (const update of [
		{ postsPerPage: 0 },
		{ descriptionLines: 1.5 },
		{ sidebarPosition: "inside" },
		{ themeMode: "bright" },
		{ commentsEnabled: "true" },
		{ avatar: "javascript:alert(1)" },
		{ licenseUrl: "//example.org/" },
		{ announcementLink: "/\\outside.org" },
		{ announcementEnabled: true, announcementContent: " " },
		{ announcementLink: "/news/", announcementLinkText: "" },
		{ desktopWallpaper: ["/a.png"] },
		{ desktopWallpaper: `${"/a.png\n".repeat(30)}//outside.org/image.webp` },
		{ mobileWallpaper: "/mobile.webp\nhttp://example.org/a" },
		{ siteStartDate: "2026-02-29" },
		{ bilibiliEnabled: true, bilibiliUid: "" },
		{ imageQuality: 96 },
	]) {
		const response = await put({ title: "Rejected", ...update });
		assert.equal(response.status, 400, JSON.stringify(update));
		assert.deepEqual(settings(), before);
	}
});
