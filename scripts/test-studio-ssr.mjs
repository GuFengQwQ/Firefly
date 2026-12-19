import assert from "node:assert/strict";
import { request } from "node:http";
import test from "node:test";
import { launchStudio } from "./studio-test-fixture.mjs";

test("built Firefly site serves live SQLite data", {
	timeout: 120_000,
}, async (t) => {
	const { origin, password } = await launchStudio(t);

	async function page(path, expected = 200) {
		const res = await fetch(origin + path, { redirect: "manual" });
		assert.equal(res.status, expected, path);
		return res.text();
	}
	let cookie = "";
	async function api(path, method = "GET", data = undefined) {
		const res = await fetch(`${origin}/api/${path}`, {
			method,
			headers: {
				cookie,
				origin,
				"Content-Type": "application/json",
				"X-Firefly": "studio",
			},
			body: JSON.stringify(data),
		});
		assert.ok(res.ok, `${method} ${path} returned ${res.status}`);
		if (res.headers.has("set-cookie"))
			cookie = res.headers.get("set-cookie").split(";")[0];
		return res.json();
	}

	await page("/api/admin/status", 401);
	await page("/api/admin/settings/defaults", 401);
	await page("/api/admin/appearance", 401);
	await api("admin/login", "POST", { password });

	await t.test(
		"only the login actor and resolution are available before login",
		async () => {
			const display = await api("admin/appearance");
			assert.equal(display.actor, "endminf");
			assert.equal(display.quality, "auto");
			const updated = {
				...display,
				actor: "zhuang",
				quality: "hd",
				brightness: 47,
			};
			await api("admin/appearance", "PUT", updated);
			assert.deepEqual(await api("admin/appearance"), updated);
			assert.deepEqual(JSON.parse(await page("/api/public/login-display")), {
				actor: "zhuang",
				quality: "hd",
			});
		},
	);

	await t.test(
		"imports the original article and serves media and admin assets",
		async () => {
			const article = await page("/posts/segtree/segtree/");
			for (const text of [
				"线段树从入门到入土",
				"/post-assets/",
				"expressive-code",
				"katex",
			]) {
				assert.ok(article.includes(text), text);
			}
			const asset = article.match(/\/post-assets\/[\w-]+\.webp/)?.[0];
			assert.ok(asset);
			assert.equal((await fetch(origin + asset)).status, 200);
			assert.match(
				await page("/admin/"),
				/<title>Console - GuFengQwQ<\/title>/,
			);
			const retired = await fetch(origin + "/api/admin/preview", {
				method: "POST",
				headers: { cookie, origin, "content-type": "application/json" },
				body: "{}",
			});
			assert.equal(retired.status, 404);
			await page("/studio-preview/");
		},
	);

	await t.test(
		"publishing and retracting a post updates every public view",
		async () => {
			const data = {
				title: "FireflyLiveTest",
				slug: "算法/分块",
				category: "LiveCategory",
				tags: ["LiveTag"],
				series: "LiveSeries",
				body: "## LiveHeading\n\nLiveBody $x^2$",
				draft: true,
			};
			const url = `/posts/${data.slug}/`;
			const paths = [
				["/", data.title],
				["/archive/", data.title],
				["/categories/", data.category],
				["/tags/", data.tags[0]],
				["/series/", data.series],
				["/rss.xml", data.title],
				["/atom.xml", data.title],
				["/llms.txt", data.title],
				["/api/allPostMeta.json", data.title],
				["/sitemap-index.xml", encodeURI(url)],
				["/api/public/search?q=LiveBody", data.title],
			];
			const draft = await api("admin/posts", "POST", data);
			await page(url, 404);
			assert.equal((await api("admin/post-links")).length, 1);
			const endpoint = `admin/posts/${draft.id}`;
			const published = await api(endpoint, "PUT", { ...draft, draft: false });
			const article = await page(`${url}?utm_source=test`);
			const canonical = article.match(
				/<link rel="canonical" href="([^"]+)"/,
			)?.[1];
			assert.equal(canonical, new URL(url, "https://blog.gufengqwq.top").href);
			for (const text of [data.title, "LiveHeading", "LiveBody", "katex"])
				assert.ok(article.includes(text), text);
			for (const [path, text] of paths)
				assert.ok((await page(path)).includes(text), path);
			const settings = await api("admin/settings");
			await api("admin/settings", "PUT", { postsPerPage: 1 });
			await page("/2/");
			assert.ok((await page("/sitemap-index.xml")).includes("/2/</loc>"));
			await api("admin/settings", "PUT", settings);
			await api(endpoint + "/move", "POST", {
				updated: published.updated,
				slug: "dev/sqrt",
			});
			const moved = await api(endpoint);
			assert.equal(moved.slug, "dev/sqrt");
			await page(url, 404);
			assert.ok((await page("/posts/dev/sqrt/")).includes(data.title));
			const sitemap = await page("/sitemap-index.xml");
			assert.ok(sitemap.includes("/posts/dev/sqrt/"));
			assert.ok(!sitemap.includes(encodeURI(url)));
			await api(endpoint, "PUT", { ...moved, draft: true });
			await page("/posts/dev/sqrt/", 404);
			await page(url, 404);
			for (const [path, text] of paths)
				assert.ok(!(await page(path)).includes(text), path);
		},
	);

	await t.test(
		"moderated friend links and settings are reflected in SSR",
		async () => {
			await api("public/comments", "POST", {
				path: "/friends/",
				author: "Tester",
				body: "站点名称：LiveFriend\n站点链接：https://example.org/",
			});
			const { items } = await api("admin/comments?friend=1");
			assert.equal(items[0]?.friend?.title, "LiveFriend");
			assert.ok(!(await page("/friends/")).includes("LiveFriend"));
			await api("admin/friends", "POST", {
				...items[0].friend,
				commentId: items[0].id,
			});
			assert.ok((await page("/friends/")).includes("LiveFriend"));
			const settings = await api("admin/settings");
			await api("admin/settings", "PUT", {
				...settings,
				title: "LiveTitle</script>",
				bannerTitle: "LiveBanner",
				bio: "LiveBio",
			});
			const home = await page("/");
			assert.ok(home.includes("LiveBanner") && home.includes("LiveBio"));
			assert.ok(home.includes("LiveTitle&lt;/script&gt;"));
			const json = home.match(
				/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
			)?.[1];
			assert.ok(json);
			assert.ok(
				JSON.stringify(JSON.parse(json)).includes("LiveTitle</script>"),
			);
		},
	);

	await t.test("theme, widgets, feeds and page switches are live", async () => {
		const defaults = await api("admin/settings/defaults");
		await api("admin/settings", "PUT", {
			...defaults,
			authorName: "StudioAuthor",
			avatar: "/avatar-custom.webp",
			keywords: "algorithms，infra",
			bannerSubtitles: "StudioSubtitle",
			desktopWallpaper: "/desktop-custom.webp",
			mobileWallpaper: "/mobile-custom.webp",
			defaultLayout: "grid",
			mobileLayout: "list",
			tagStyle: "rectangle",
			categoryBar: false,
			announcementEnabled: true,
			announcementContent: "StudioAnnouncement",
			showSiteStats: true,
			siteStartDate: "2002-12-22",
			sidebarPosition: "right",
			feedMode: "summary",
			licenseName: "StudioLicense",
			showLastModified: true,
			outdatedThreshold: 45,
			postNavigation: true,
			randomPosts: true,
			share: true,
			friendsTitle: "StudioFriends",
			friendsComments: false,
			guestbookEnabled: true,
			bilibiliEnabled: false,
			spamKeywords: "private-moderation-keyword",
		});
		const home = await page("/");
		for (const value of [
			"StudioAuthor",
			"/avatar-custom.webp",
			"algorithms, infra",
			"StudioSubtitle",
			"/desktop-custom.webp",
			"/mobile-custom.webp",
			'data-default-layout="grid"',
			'data-mobile-default-layout="list"',
			'data-tag-style="rectangle"',
			'data-sidebar-position="right"',
			"StudioAnnouncement",
			"2002-12-22",
		])
			assert.ok(home.includes(value), value);
		assert.ok(!home.includes('id="category-bar-wrapper"'));
		assert.ok(!home.includes("private-moderation-keyword"));
		const article = await page("/posts/segtree/segtree/");
		assert.ok(article.includes("StudioLicense"));
		assert.ok(article.includes('data-threshold="45"'));
		assert.ok(article.includes('id="random-posts-list"'));
		assert.ok(!(await page("/rss.xml")).includes("<content:encoded>"));
		assert.ok(!(await page("/atom.xml")).includes("<content "));
		const friends = await page("/friends/");
		assert.ok(friends.includes("StudioFriends"));
		assert.ok(!friends.includes('id="post-comments"'));
		assert.ok((await page("/guestbook/")).includes('id="post-comments"'));
		const sitemap = await page("/sitemap-index.xml");
		assert.ok(sitemap.includes("/guestbook/</loc>"));
		assert.ok(!sitemap.includes("/bilibili/</loc>"));
		await api("admin/settings", "PUT", defaults);
		const restored = await page("/");
		assert.ok(!restored.includes("StudioAuthor"));
		assert.ok(!restored.includes("StudioAnnouncement"));
	});
});

test("blog and console have separate hosts and login origins", {
	timeout: 90000,
}, async (t) => {
	const blog = "blog.gufengqwq.top";
	const panel = "console.gufengqwq.top";
	const { origin, password } = await launchStudio(t, {
		FIREFLY_ORIGIN: "https://" + blog,
		CONSOLE_ORIGIN: "https://" + panel,
		TURNSTILE_SITE_KEY: "fixture-public",
		TURNSTILE_SECRET_KEY: "fixture-private",
	});
	function visit(host, path, source) {
		return new Promise((resolve, reject) => {
			const req = request(
				origin + path,
				{
					method: source ? "POST" : "GET",
					headers: {
						host,
						origin: "https://" + (source || host),
						"content-type": "application/json",
					},
				},
				async (res) => {
					let text = "";
					res.setEncoding("utf8");
					for await (const chunk of res) text += chunk;
					resolve({ text, status: res.statusCode, headers: res.headers });
				},
			);
			req.on("error", reject);
			req.end(source ? JSON.stringify({ password }) : undefined);
		});
	}
	const page = await visit(panel, "/");
	assert.equal(page.status, 200);
	assert.match(page.text, /<title>Console - GuFengQwQ<\/title>/);
	assert.match(
		page.headers["content-security-policy"],
		/https:\/\/challenges\.cloudflare\.com/,
	);
	assert.equal(page.headers["x-frame-options"], "DENY");
	assert.equal(page.headers["cache-control"], "no-store");
	assert.equal((await visit(panel, "/studio-preview/")).status, 200);
	const card = "/studio-cards/chr_0036_jsspsi.webp";
	const picture = await visit(panel, card);
	assert.equal(picture.status, 200);
	assert.equal(picture.headers["content-type"], "image/webp");
	assert.equal((await visit(blog, card)).status, 404);
	assert.equal((await visit(panel, "/api/public/export")).status, 200);
	assert.equal((await visit(panel, "/api/public/login-display")).status, 200);
	assert.equal(
		(await visit(blog, "/admin/")).headers.location,
		"https://" + panel + "/",
	);
	assert.equal((await visit(blog, "/api/admin/session")).status, 404);
	assert.equal((await visit(blog, "/api/admin/login", blog)).status, 404);
	assert.equal((await visit(panel, "/api/admin/login", blog)).status, 403);
	const missing = await visit(panel, "/api/admin/login", panel);
	assert.equal(missing.status, 403);
	assert.equal(missing.headers["set-cookie"], undefined);
	assert.deepEqual(
		JSON.parse((await visit(panel, "/api/admin/session")).text),
		{ authenticated: false, siteKey: "fixture-public" },
	);
	assert.equal((await visit(panel, "/api/admin/posts")).status, 401);
	assert.equal((await visit("other.example", "/")).status, 400);
	assert.equal((await visit(blog, "/")).status, 200);
});
