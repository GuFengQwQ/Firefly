import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import type { StudioContext } from "./context.ts";
import { installPosts } from "./posts.ts";

test("article migration, editing, publication and removal", async (t) => {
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
	const preview = await request("POST", "preview", draft);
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
	assert.equal(blog.rendered(draft.slug)?.html, preview.html);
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
	await request("POST", "preview", { body: "x".repeat(1024 * 1024 + 1) }, 413);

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
