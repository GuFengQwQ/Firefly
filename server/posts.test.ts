import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import type { StudioContext } from "./context.ts";
import { installPosts } from "./posts.ts";
import { installSearch } from "./search.ts";
import { defaultSettings } from "./settings.ts";
import { installSocial, listPublicFriends } from "./social.ts";

async function createBlog(t: TestContext, publicApi = false) {
	const dataDir = await mkdtemp(join(tmpdir(), "firefly-posts-"));
	const db = new DatabaseSync(":memory:");
	t.after(async () => {
		db.close();
		await rm(dataDir, { recursive: true, force: true });
	});
	const app = express();
	const admin = express.Router();
	const context = { app, admin, db, dataDir } as StudioContext;
	app.use("/api/admin", express.json({ limit: "2mb" }), admin);
	const blog = await installPosts(context);
	if (publicApi) {
		app.use("/api/public", express.json());
		installSocial({
			...context,
			settings: () => ({
				...defaultSettings,
				commentsEnabled: true,
				moderateAll: false,
			}),
			publicPosts: blog.publicPosts,
		});
		installSearch(app, blog.posts);
	}
	const errorHandler: ErrorRequestHandler = (error, _req, res, _next) => {
		res.status(error.status || 500).json({ error: error.message });
	};
	app.use(errorHandler);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => server.close());
	await once(server, "listening");
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const url = `http://127.0.0.1:${address.port}`;
	const request = async (
		method: string,
		path: string,
		payload?: unknown,
		status = 200,
	) => {
		const res = await fetch(`${url}/api/admin/${path}`, {
			method,
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify(payload),
		});
		const data = await res.json();
		assert.equal(res.status, status, data.error);
		return data;
	};

	return { blog, context, db, request, url };
}

test("article migration, editing, publication and removal", async (t) => {
	const { blog, context, db, request, url } = await createBlog(t);
	const [seed] = blog.posts();
	assert.deepEqual(blog.publicPosts(), ["/posts/segtree/segtree/"]);
	assert.equal(seed.title, "线段树从入门到入土");
	assert.ok(seed.words > 0 && seed.minutes > 0 && seed.excerpt);
	const html = blog.rendered(seed.slug)?.html ?? "";
	assert.match(html, /class="katex"/);
	assert.match(html, /expressive-code/);
	const assets = html.match(/\/post-assets\/[\w.-]+/g) ?? [];
	assert.equal(assets.length, 6);
	for (const asset of assets) {
		const response = await fetch(url + asset);
		assert.ok(response.ok);
		assert.ok((await response.arrayBuffer()).byteLength > 0);
		if (asset.endsWith(".cpp"))
			assert.equal(response.headers.get("content-disposition"), "attachment");
	}
	assert.equal((await fetch(`${url}/post-assets/SegTree.md`)).status, 404);

	const input = {
		title: "算法 Notes",
		body: "# 线段树\n\n$L + R$\n",
		tags: ["算法", "算法"],
		published: "2026-01-01",
	};
	const draft = await request("POST", "posts", input, 201);
	assert.equal(draft.slug, "算法-notes");
	assert.equal(draft.draft, true);
	assert.deepEqual(draft.tags, ["算法"]);
	const path = `posts/${draft.id}`;
	assert.deepEqual(await request("GET", path), draft);
	assert.equal((await request("GET", "posts")).length, 2);
	assert.equal(blog.rendered(draft.slug), undefined);
	assert.equal(blog.posts().length, 1);
	await request("POST", "posts", input, 409);
	const links = await request("GET", "post-links");
	assert.equal(links.length, 1);
	assert.equal(links[0].slug, seed.slug);
	assert.equal("body" in links[0], false);
	assert.equal(blog.posts().length, 1);
	const saved = await request("PUT", path, {
		...draft,
		draft: false,
		pinned: true,
	});
	assert.deepEqual(blog.publicPosts(), [
		"/posts/算法-notes/",
		"/posts/segtree/segtree/",
	]);
	assert.match(blog.rendered(draft.slug)?.html ?? "", /class="katex"/);
	assert.equal((await request("GET", "post-links")).length, 2);
	await request("PUT", path, draft, 409);

	db.exec(
		"CREATE TABLE comments(path TEXT); INSERT INTO comments VALUES ('/posts/算法-notes/')",
	);
	const rename = await request("PUT", path, { ...saved, slug: "算法/笔记" });
	assert.equal(
		db.prepare("SELECT path FROM comments").get()?.path,
		"/posts/算法/笔记/",
	);
	assert.equal(blog.rendered(draft.slug), undefined);
	assert.ok(blog.rendered(rename.slug));
	let current = await request("PUT", path, { ...rename, draft: true });
	assert.equal(blog.rendered(rename.slug), undefined);
	assert.equal(blog.posts().length, 1);
	assert.deepEqual(await request("GET", `${path}/history`), [
		rename,
		saved,
		draft,
	]);
	for (let i = 0; i < 18; i++) {
		current = await request("PUT", path, { ...current, body: `Revision ${i}` });
	}
	const history = await request("GET", `${path}/history`);
	assert.equal(history.length, 15);
	assert.equal(history[0].body, "Revision 16");
	assert.equal(history[14].body, "Revision 2");
	const restored = await request("PUT", path, {
		...history[14],
		updated: current.updated,
	});
	assert.equal(restored.body, "Revision 2");
	assert.equal(
		(await request("GET", `${path}/history`))[0].body,
		"Revision 17",
	);
	const concurrent = await Promise.all(
		["a", "b"].map(async (body) => {
			const response = await fetch(`${url}/api/admin/${path}`, {
				method: "PUT",
				headers: { "Content-Type": "application/json" },
				body: JSON.stringify({ ...restored, body, draft: false }),
			});
			await response.json();
			return response.status;
		}),
	);
	assert.deepEqual(concurrent.sort(), [200, 409]);
	await request("DELETE", path);
	await request("GET", path, undefined, 404);
	assert.equal(
		db.prepare("SELECT COUNT(*) AS count FROM post_history").get()?.count,
		0,
	);
	await request("POST", "posts", { ...input, slug: rename.slug }, 409);

	for (const invalid of [
		{ slug: "../post" },
		{ slug: "a//b" },
		{ slug: "a%2Fb" },
		{ title: "  " },
		{ image: "javascript:test" },
		{ published: "2026-02-31" },
		{ password: "secret" },
		{ tags: ["test", 1] },
		{ draft: "false" },
	]) {
		await request("POST", "posts", { ...input, ...invalid }, 400);
	}
	await request(
		"POST",
		"posts",
		{ ...input, body: "x".repeat(1024 * 1024 + 1) },
		413,
	);

	await request("DELETE", `posts/${seed.id}`);
	assert.equal(blog.posts().length, 0);
	const afterRestart = await installPosts({
		...context,
		app: express(),
		admin: express.Router(),
	});
	assert.equal(
		afterRestart.posts().length,
		0,
		"remaining intentionally empty after restart",
	);
});

test("moving an article changes its public URL without leaving an alias or changing another discussion", async (t) => {
	const { blog, db, request, url } = await createBlog(t, true);
	const [seed] = blog.posts();
	const path = `posts/${seed.id}`;
	const original = await request("GET", path);
	const html = blog.rendered(original.slug)?.html ?? "";
	const oldPath = "/posts/segtree/segtree/";
	const slug = "算法/数据结构/seg-tree";
	const newPath = `/posts/${slug}/`;
	const series = await request("POST", "series", { name: "算法系列" }, 201);
	const peer = await request(
		"POST",
		"posts",
		{
			title: "其他文章",
			slug: "taken",
			body: "其他内容",
			series: series.name,
			seriesOrder: 91,
		},
		201,
	);
	const comment = (path: string, body: string) =>
		fetch(`${url}/api/public/comments`, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ path, author: "白杨", body }),
		});
	const comments = (path: string) =>
		fetch(`${url}/api/public/comments?path=${encodeURIComponent(path)}`);
	const search = async () => {
		const response = await fetch(`${url}/api/public/search?q=线段树`);
		assert.equal(response.headers.get("cache-control"), "no-store");
		return (await response.json()).results;
	};
	assert.equal((await comment(oldPath, "谢谢分享")).status, 201);
	assert.equal((await comment(oldPath, "再问一下")).status, 201);
	assert.equal((await comment("/friends/", "友链申请")).status, 201);
	db.exec(`UPDATE comments SET status='hidden' WHERE id=2;
		INSERT INTO comments(path,author,body,status,reason,createdAt) VALUES
		('/posts/old/','访客','从前的讨论','visible','','2026-01-01'),
		('/posts/segtree/segtree/child/','访客','子路径的讨论','pending','','2026-01-01')`);
	const friends = new Set(listPublicFriends(db));
	const discussion = db.prepare("SELECT * FROM comments ORDER BY id");
	const before = discussion.all();
	assert.equal((await search())[0].url, oldPath);
	const move = {
		updated: original.updated,
		seriesId: series.id,
		position: 2,
		category: "学习",
	};
	for (const invalid of [
		"../abc",
		"abc/",
		"a?query",
		"a%2Fb",
		"abc#hello",
		"a//b",
		"",
		null,
		4,
		"a".repeat(181),
	])
		await request("POST", `${path}/move`, { ...move, slug: invalid }, 400);
	for (const occupied of [peer.slug, "old"])
		await request("POST", `${path}/move`, { ...move, slug: occupied }, 409);
	assert.deepEqual(await request("GET", path), original);
	assert.deepEqual(await request("GET", `posts/${peer.id}`), peer);
	assert.deepEqual(await request("GET", `${path}/history`), []);
	assert.deepEqual(discussion.all(), before);

	const moved = await request("POST", `${path}/move`, { ...move, slug });
	assert.equal(moved.slug, slug);
	assert.equal(moved.id, original.id);
	assert.equal(moved.body, original.body);
	assert.equal(moved.draft, false);
	assert.equal(moved.series, series.name);
	assert.equal(moved.seriesOrder, 2);
	assert.equal(moved.category, move.category);
	assert.deepEqual(await request("GET", `${path}/history`), [original]);
	assert.deepEqual(blog.publicPosts(), [newPath]);
	assert.equal(blog.rendered(original.slug), undefined);
	assert.equal(blog.rendered(slug)?.html, html);
	for (const file of html.match(/\/post-assets\/[\w.-]+/g) ?? [])
		assert.equal((await fetch(url + file)).status, 200);
	assert.equal(decodeURI((await search())[0].url), newPath);
	assert.equal((await comments(oldPath)).status, 404);
	assert.equal((await comment(oldPath, "无效留言")).status, 404);
	assert.equal((await (await comments(newPath)).json()).items.length, 1);
	for (const row of before) if (row.path === oldPath) row.path = newPath;
	assert.deepEqual(discussion.all(), before);
	assert.deepEqual(new Set(listPublicFriends(db)), friends);
	await request("POST", `${path}/move`, { ...move, slug: "stale" }, 409);

	const sibling = await request("PUT", `posts/${peer.id}`, {
		...(await request("GET", `posts/${peer.id}`)),
		seriesOrder: 68,
	});
	const next = await request("POST", `${path}/move`, {
		updated: moved.updated,
		slug: "topic",
	});
	assert.deepEqual(next, { ...moved, slug: "topic", updated: next.updated });
	const final = await request("POST", `${path}/move`, {
		...move,
		updated: next.updated,
		slug: "topic/树",
		position: 1,
	});
	assert.equal(final.seriesOrder, moved.seriesOrder);
	assert.deepEqual(await request("GET", `posts/${peer.id}`), sibling);
	assert.deepEqual(blog.publicPosts(), ["/posts/topic/树/"]);
	assert.deepEqual(await request("GET", `${path}/history`), [
		next,
		moved,
		original,
	]);

	// Relative files are resolved using their original Markdown directory;
	// moving to a deeper URL, previewing and saving must not retarget them.
	const file = html.match(/\/post-assets\/[\w-]+\.webp/)?.[0];
	assert.ok(file);
	const body = [
		`![图片](../..${file})`,
		"[代码](../../uploads/notes.bin?dl=1#file)",
		"![本地](./diagram.png)",
		"[本页](#example)",
		"![外站](https://example.com/image.webp)",
	].join("\n\n");
	const entry = await request(
		"POST",
		"posts",
		{ title: "相对路径", slug: "notes", draft: false, body },
		201,
	);
	const route = `posts/${entry.id}`;
	const movedEntry = await request("POST", `${route}/move`, {
		updated: entry.updated,
		slug: "years/2026/notes",
	});
	assert.equal(movedEntry.body, body);
	const rendered = blog.rendered(movedEntry.slug)?.html ?? "";
	assert.ok(rendered.includes(`src="${file}"`));
	assert.ok(rendered.includes('href="/uploads/notes.bin?dl=1#file"'));
	assert.ok(rendered.includes('src="/posts/notes/diagram.png"'));
	assert.ok(rendered.includes('href="#example"'));
	assert.ok(rendered.includes('src="https://example.com/image.webp"'));
	assert.equal((await request("GET", route)).assetRoot, entry.slug);
	const resaved = await request("PUT", route, {
		...movedEntry,
		slug: "new/notes",
	});
	assert.equal(blog.rendered(resaved.slug)?.html, rendered);
	assert.equal(blog.rendered(entry.slug), undefined);
	assert.equal(blog.rendered(movedEntry.slug), undefined);
});

test("series organization is transactional and keeps articles, comments and public navigation intact", async (t) => {
	const { blog, context, db, request } = await createBlog(t);
	const [original] = blog.posts();
	const html = blog.rendered(original.slug)?.html;
	db.exec(
		"CREATE TABLE comments(path TEXT); INSERT INTO comments VALUES ('/posts/segtree/segtree/')",
	);
	const basics = await request("POST", "series", { name: " 基础 " }, 201);
	assert.equal(basics.name, "基础");
	await request("POST", "series", { name: "基础" }, 409);
	await request("POST", "series", { name: " " }, 400);
	const part = await request(
		"POST",
		"posts",
		{
			title: "概念",
			series: "数据结构",
			seriesOrder: 0,
			draft: false,
			body: "介绍",
		},
		201,
	);
	const draft = await request(
		"POST",
		"posts",
		{ title: "待续", series: "数据结构", body: "草稿" },
		201,
	);
	const [first, second] = await request("GET", "series");
	assert.deepEqual(first, basics);
	assert.equal(second.name, "数据结构");
	await request("PATCH", `series/${second.id}`, { position: 1 });
	assert.deepEqual(blog.series(), [second, first]);
	await request("PATCH", `series/${second.id}`, { name: "基础" }, 409);
	await request(
		"PATCH",
		`series/${second.id}`,
		{ name: "失败的操作", position: 8 },
		400,
	);
	assert.equal(blog.series()[0].name, second.name);
	const path = `posts/${original.id}`;
	const move = {
		seriesId: second.id,
		position: 2,
		category: "算法",
		updated: original.updated,
	};
	const moved = await request("POST", `${path}/move`, move);
	assert.equal(moved.seriesOrder, 2);
	assert.equal(moved.category, "算法");
	assert.equal(blog.posts().find((p) => p.id === part.id)?.seriesOrder, 1);
	assert.equal(
		blog.posts().find((p) => p.id === original.id)?.series,
		"数据结构",
	);
	assert.equal(blog.posts().length, 2, "draft stays private");
	assert.equal((await request("GET", `posts/${draft.id}`)).seriesOrder, 3);
	await request("POST", `${path}/move`, move, 409);
	await request(
		"POST",
		`${path}/move`,
		{ ...move, position: 4, updated: moved.updated },
		400,
	);
	await request("PATCH", `series/${second.id}`, { name: "进阶" });
	const renamed = await request("GET", path);
	assert.equal(renamed.series, "进阶");
	assert.equal((await request("GET", `posts/${draft.id}`)).series, "进阶");
	assert.deepEqual((await request("GET", `${path}/history`))[0], moved);
	await request("POST", `${path}/move`, {
		seriesId: first.id,
		position: 1,
		updated: renamed.updated,
	});
	assert.equal((await request("GET", `posts/${draft.id}`)).seriesOrder, 2);
	await request("DELETE", `series/${first.id}`);
	const detached = await request("GET", path);
	assert.equal(detached.series, "");
	assert.equal(detached.seriesOrder, undefined);
	assert.equal(detached.category, "算法");
	assert.equal(detached.slug, original.slug);
	assert.equal(detached.body, original.body);
	assert.equal(blog.rendered(original.slug)?.html, html);
	assert.equal(
		db.prepare("SELECT path FROM comments").get()?.path,
		"/posts/segtree/segtree/",
	);
	// Simulate upgrading a database containing only legacy article metadata.
	db.exec("DROP TABLE post_series");
	const restarted = await installPosts({
		...context,
		app: express(),
		admin: express.Router(),
	});
	assert.deepEqual(
		restarted.series().map((item) => item.name),
		["进阶"],
	);
});
