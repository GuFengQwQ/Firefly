import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express from "express";
import { readMarkdown } from "../src/components/studio/editor-files.ts";
import type { StudioContext } from "./context.ts";
import { installPublicExport, publicExport } from "./public-export.ts";

function setup(t: TestContext) {
	const db = new DatabaseSync(":memory:");
	const dir = mkdtempSync(join(tmpdir(), "firefly-export-"));
	t.after(() => {
		db.close();
		rmSync(dir, { recursive: true, force: true });
	});
	db.exec(`CREATE TABLE posts(slug TEXT PRIMARY KEY, title TEXT, published TEXT, updated TEXT, pinned INTEGER, draft INTEGER, body TEXT, meta TEXT, rendered TEXT);
	CREATE TABLE post_history(snapshot TEXT);
	INSERT INTO post_history VALUES ('private revision');`);
	function post(slug: string, body: string, meta = {}, draft = 0) {
		db.prepare(
			"INSERT INTO posts VALUES(?, '标题', '2026-01-02', '2026-01-03', 1, ?, ?, ?, 'private HTML')",
		).run(slug, draft, body, JSON.stringify(meta));
	}
	function put(file: string) {
		const dest = join(dir, file);
		mkdirSync(dirname(dest), { recursive: true });
		writeFileSync(dest, "image");
	}
	return { db, dir, post, put };
}

test("read-only export round-trips Markdown, preserves visible examples and omits private source", (t) => {
	const { db, dir, post } = setup(t);
	post("old", "private draft", {}, 1);
	post("locked", "private article", { password: "secret" });
	const code = "\n\n```html\n<!-- example -->\n```\n";
	post(
		"算法/树",
		`# 标题

正文<!-- private note -->。

<!-- private
multiline -->

<script>private</script>

<div hidden>private</div>

<div hidden>

[hidden][note]

</div>

[note]: private
[unused]: private
${code}`,
		{
			tags: ["算法", { token: "private" }],
			category: "树",
			series: "算法",
			seriesOrder: 2,
			assetRoot: "private/root",
			token: "private",
			other: { secret: 1 },
		},
	);
	post("a", "普通正文");
	db.exec("PRAGMA query_only=ON");
	const result = publicExport(db, dir, dir);
	assert.deepEqual(
		result.posts.map((p) => p.slug),
		["a", "算法/树"],
	);
	assert.doesNotMatch(JSON.stringify(result), /private|secret|assetRoot|token/);
	const { post: parsed, ignored } = readMarkdown(
		"test.md",
		result.posts[1].markdown,
	);
	assert.deepEqual(ignored, []);
	assert.deepEqual(parsed.tags, ["算法"]);
	assert.equal(parsed.pinned, true);
	assert.equal(parsed.seriesOrder, 2);
	assert.ok(parsed.body.includes("正文。"));
	assert.ok(parsed.body.endsWith(code));
});

test("only referenced public images survive path normalization and the media exclusion list", (t) => {
	const { db, dir, post, put } = setup(t);
	const id = "12345678-1234-1234-1234-123456789abc";
	const secret = "12345678-1234-1234-1234-123456789def";
	db.exec(`CREATE TABLE media(id TEXT, kind TEXT, folder TEXT);
	INSERT INTO media VALUES ('${id}','images','articles/charts'),('${secret}','images','articles');
	CREATE TABLE media_private(id TEXT PRIMARY KEY);
	INSERT INTO media_private VALUES ('${secret}');`);
	for (const name of [
		`uploads/images/articles/charts/${id}.webp`,
		`uploads/${secret}.webp`,
		"public/gallery/articles/图 1.png",
		"public/gallery/名片/game.webp",
		"public/gallery/潜能插画/art.jpg",
		"public/gallery/studio-watch/logo.webp",
		"post-assets/cover.webp",
		"post-assets/unused.png",
		"post-assets/raw.cpp",
	])
		put(name);
	post(
		"moved",
		`![图][chart]

[chart]: ../../../uploads/${id}.webp?size=50

<img src="/gallery/articles/图%201.png#part">

![same](https://blog.gufengqwq.top/post-assets/cover.webp)
![private](/uploads/${secret}.webp)
![art](/gallery/%E5%90%8D%E7%89%87/game.webp)
![art](/gallery/潜能插画/art.jpg)
![art](/gallery/studio-watch/logo.webp)
![remote](https://example.org/post-assets/unused.png)
![missing](/post-assets/deleted.png)
![file](/post-assets/raw.cpp)
![nested](/gallery/articles/..%2F..%2Fpost-assets%2Funused.png)

\`![code](/post-assets/unused.png)\``,
		{ assetRoot: "previous/path", image: "/post-assets/cover.webp?size=100" },
	);
	post("draft", "![draft](/post-assets/unused.png)", {}, 1);
	const result = publicExport(db, dir, dir);
	assert.deepEqual(result.images, [
		"/gallery/articles/%E5%9B%BE%201.png",
		"/post-assets/cover.webp",
		`/uploads/${id}.webp`,
	]);
});

test("public endpoint ignores request filters and immediately drops unpublished articles", async (t) => {
	const { db, dir, post } = setup(t);
	post("a", "body");
	post("b", "private", {}, 1);
	const app = express();
	installPublicExport({ app, db, dataDir: dir } as StudioContext);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => server.close());
	await once(server, "listening");
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const url = `http://127.0.0.1:${address.port}/api/public/export?draft=1`;
	const res = await fetch(url);
	assert.equal(res.status, 200);
	assert.equal(res.headers.get("cache-control"), "no-store");
	assert.deepEqual(await res.json(), publicExport(db, dir, dir));
	db.exec("UPDATE posts SET draft=1");
	assert.deepEqual(await (await fetch(url)).json(), {
		version: 1,
		posts: [],
		images: [],
	});
});
