import assert from "node:assert/strict";
import { once } from "node:events";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import { defaults } from "../src/components/studio/display.ts";
import { namecards } from "../src/components/studio/namecards.ts";
import { friendsConfig } from "../src/config/friendsConfig.ts";
import { installAppearance } from "./appearance.ts";
import { HttpError } from "./context.ts";
import { parseFriend } from "./friend-parser.ts";
import { defaultSettings } from "./settings.ts";
import { installSocial, listPublicFriends, spamReason } from "./social.ts";

const template =
	"站点名称：青苔\n站点描述：算法笔记\n站点链接：https://example.com\n头像链接：https://www.example.com/a.png";
const page = "/public/comments?path=/friends/";
const author = "<b>小林</b>";
const post = (body: string, path = "/friends/") => ({ body, path, author });

async function fixture(t: TestContext) {
	const db = new DatabaseSync(":memory:");
	const app = express();
	app.use(express.json());
	const admin = express.Router();
	app.use("/api/admin", admin);
	const config = {
		...defaultSettings,
		commentsEnabled: true,
		moderateAll: false,
		spamKeywords: "代考，推广链接",
		imageQuality: 85,
		imageMaxEdge: 1920,
	};
	const context = {
		app,
		admin,
		db,
		settings: () => config,
		dataDir: "",
		publicPosts: () => ["/posts/线段树/"],
	};
	installSocial(context);
	installAppearance(context);
	const errors: ErrorRequestHandler = (error, _req, res, _next) => {
		res
			.status(error instanceof HttpError ? error.status : 500)
			.json({ error: error.message });
	};
	app.use(errors);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => {
		server.close();
		db.close();
	});
	await once(server, "listening");
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const base = `http://127.0.0.1:${address.port}/api`;
	async function request(
		path: string,
		method = "GET",
		body?: unknown,
		status = 200,
	) {
		const response = await fetch(base + path, {
			method,
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(body),
		});
		const data = await response.json();
		assert.equal(response.status, status, JSON.stringify(data));
		return data;
	}
	return { db, context, config, request };
}

test("private namecards migrate, persist and save with appearance as one transaction", async (t) => {
	const { db, context, request } = await fixture(t);
	const path = "/admin/friends";
	const [old] = (await request(path)).items;
	db.exec("ALTER TABLE friends DROP COLUMN card");
	installSocial(context);
	assert.deepEqual((await request(path)).items[0], old);
	const [a, b, c] = namecards;
	const saved = await request(
		path,
		"POST",
		{ ...parseFriend(template), card: a.id },
		201,
	);
	assert.equal(saved.card, a.id);
	const url = `${path}/${saved.id}`;
	assert.equal((await request(url, "PATCH", { weight: 1 })).card, a.id);
	assert.ok(listPublicFriends(db).every((friend) => !("card" in friend)));
	const display = { ...defaults, profileCard: b.id, friendCard: c.id };
	const commit = (friendCards: Record<number, string>, status = 200) =>
		request("/admin/appearance", "PUT", { ...display, friendCards }, status);
	await commit({ [saved.id]: c.id, [saved.id + 1]: b.id }, 409);
	assert.deepEqual(await request("/admin/appearance"), defaults);
	assert.equal(
		(await request(path)).items.find(
			(item: { id: number }) => item.id === saved.id,
		).card,
		a.id,
	);
	await commit({ [saved.id]: c.id });
	assert.deepEqual(await request("/admin/appearance"), display);
	assert.equal(
		(await request(path)).items.find(
			(item: { id: number }) => item.id === saved.id,
		).card,
		c.id,
	);
	assert.deepEqual(await request("/public/login-display"), {
		actor: defaults.actor,
		quality: defaults.quality,
	});
	await request(
		url,
		"PATCH",
		{ card: "https://invalid.example/image.webp" },
		400,
	);
	await commit({ [saved.id]: "../../profile" }, 400);
	await commit({ [saved.id]: "" });
	assert.equal((await request(url, "PATCH", { enabled: true })).card, "");
});

test("recognizes Firefly, Markdown, YAML and JSON friend submissions and rejects unsafe URLs", () => {
	assert.deepEqual(parseFriend(template), {
		title: "青苔",
		siteurl: "https://example.com/",
		imgurl: "https://www.example.com/a.png",
		desc: "算法笔记",
		tags: [],
	});
	assert.equal(
		parseFriend(
			"- name: Ivy\n  link: 'https://example.com'\n  tags: [Infra, Blog]",
		)?.tags[1],
		"Blog",
	);
	assert.equal(
		parseFriend('{"title":"Ivy","siteurl":"https://example.com"}')?.title,
		"Ivy",
	);
	assert.equal(parseFriend("[Ivy](https://example.com) — Blog")?.desc, "Blog");
	assert.equal(
		parseFriend("网站名：Ivy，链接：https://example.com；站点简介：Blog")?.desc,
		"Blog",
	);
	assert.equal(
		parseFriend("**名称**: Ivy\n**链接:** https://example.com")?.title,
		"Ivy",
	);
	assert.equal(parseFriend("站点名称：X\n站点链接：javascript:alert(1)"), null);
	assert.equal(
		parseFriend("name:X\nlink:https://foo.test\navatar://bad.test"),
		null,
	);
	assert.equal(
		parseFriend("name:X\nlink:https://user:password@foo.test"),
		null,
	);
	assert.equal(parseFriend("Hello!"), null);
	assert.equal(spamReason(template, ""), "");
	assert.ok(spamReason("www.example.com www.example.com www.example.com", ""));
	assert.ok(spamReason("高 薪 兼 职", ""));
});

test("friend requests require administrator action and the comment link is atomic", async (t) => {
	const { db, context, request } = await fixture(t);
	const initial = friendsConfig.filter((item) => item.enabled).length;
	assert.equal(listPublicFriends(db).length, initial);
	assert.equal(
		(await request("/admin/friends")).items.length,
		friendsConfig.length,
	);
	await request("/public/comments", "POST", post(template), 201);
	assert.equal(listPublicFriends(db).length, initial);
	const [apply] = (await request("/admin/comments?friend=1")).items;
	assert.deepEqual(apply.friend, parseFriend(template));
	const draft = { ...apply.friend, commentId: apply.id, weight: 9999 };
	const saved = await request("/admin/friends", "POST", draft, 201);
	assert.equal(listPublicFriends(db)[0].title, "青苔");
	assert.equal((await request("/admin/comments?friend=1")).total, 0);
	await request("/admin/friends", "POST", draft, 409);
	await request(
		"/admin/friends",
		"POST",
		{ ...draft, siteurl: "https://second.example" },
		409,
	);
	assert.equal(listPublicFriends(db).length, initial + 1);
	const path = `/admin/friends/${saved.id}`;
	await request(path, "PATCH", { imgurl: "data:text/html,abc" }, 400);
	await request(path, "PATCH", { enabled: false, title: "新名字" });
	assert.equal(listPublicFriends(db).length, initial);
	await request(path, "DELETE");
	assert.equal((await request("/admin/comments?friend=1")).total, 1);
	db.exec("DELETE FROM friends");
	installSocial(context);
	assert.deepEqual(listPublicFriends(db), []);
});

test("public comments omit private fields, drafts, hidden, pending and flagged content", async (t) => {
	const { config, request } = await fixture(t);
	config.moderateAll = true;
	await request("/public/comments", "POST", post("有帮助"), 201);
	config.moderateAll = false;
	await request("/public/comments", "POST", post("代\u200b考"), 201);
	await request("/public/comments", "POST", post("有帮助"), 201);
	await request(
		"/public/comments",
		"POST",
		post(template, "/posts/线段树/"),
		201,
	);
	assert.deepEqual((await request(page)).items, []);
	assert.equal((await request("/admin/comments?status=spam")).total, 2);
	assert.equal((await request("/admin/comments?friend=1")).total, 0);
	assert.equal((await request("/admin/comments?q=算法")).total, 1);
	const [comment] = (await request("/admin/comments?status=pending")).items;
	const path = `/admin/comments/${comment.id}`;
	await request(path, "PATCH", { status: "visible" });
	const [published] = (await request(page)).items;
	assert.deepEqual(published, {
		id: comment.id,
		author,
		body: "有帮助",
		createdAt: comment.createdAt,
	});
	await request(path, "PATCH", { status: "hidden" });
	assert.equal((await request(page)).items.length, 0);
	await request(path, "PATCH", { status: "visible" });
	await request(path, "DELETE");
	assert.equal((await request(page)).items.length, 0);
	await request("/public/comments", "POST", post("草稿", "/posts/draft/"), 404);
	await request("/public/comments", "POST", post("再次尝试"), 429);
	config.commentsEnabled = false;
	await request("/public/comments", "POST", post("已关闭"), 403);
	assert.equal((await request(page)).enabled, false);
});

test("older comments use a stable cursor even when new submissions arrive", async (t) => {
	const { db, request } = await fixture(t);
	const insert = db.prepare(
		"INSERT INTO comments(path,author,body,status,reason,createdAt) VALUES('/friends/','a',?,'visible','',?)",
	);
	for (let i = 0; i < 21; i++) insert.run(String(i), new Date().toISOString());
	const first = await request(page);
	assert.equal(first.items.length, 20);
	assert.equal(first.more, true);
	await request("/public/comments", "POST", post("新留言"), 201);
	const next = await request(`${page}&before=${first.items.at(-1).id}`);
	assert.equal(next.items.length, 1);
	assert.equal(next.items[0].body, "0");
	assert.equal(next.more, false);
});
