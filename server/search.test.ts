import assert from "node:assert/strict";
import { once } from "node:events";
import { test } from "node:test";
import express from "express";
import type { Post } from "../src/components/studio/client.ts";
import { createHighlighter } from "../src/utils/search.ts";
import { HttpError } from "./context.ts";
import { ipLimit } from "./ip-limit.ts";
import { installSearch } from "./search.ts";

const post: Post = {
	id: 1,
	title: "可持久化线段树",
	slug: "结构/seg",
	tags: ["C++"],
	category: "算法",
	series: "",
	description: "动态开点",
	body: "递归的写法 <!-- private -->",
	pinned: false,
	draft: false,
	image: "",
	published: "2026-01-01",
	updated: "2026-01-01",
};

test("search reflects published posts immediately, ranks matches and paginates", async (t) => {
	const posts = [
		{ ...post, slug: "other", title: "练习", body: "线段树" },
		{ ...post, draft: true, title: "线段树草稿" },
		post,
	];
	const app = express();
	installSearch(app, () => posts);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => server.close());
	await once(server, "listening");
	const addr = server.address();
	assert.ok(addr && typeof addr !== "string");
	const url = `http://127.0.0.1:${addr.port}/api/public/search?`;
	const query = async (q: string, offset = 0) => {
		const r = await fetch(`${url}q=${encodeURIComponent(q)}&offset=${offset}`);
		assert.equal(r.status, 200);
		assert.equal(r.headers.get("cache-control"), "no-store");
		return r.json();
	};
	const { results, total } = await query("c++ 线段树");
	assert.equal(total, 2);
	assert.equal(results[0].url, "/posts/%E7%BB%93%E6%9E%84/seg/");
	assert.equal((await query("算法 递归")).total, 1);
	assert.equal((await query("private")).total, 0);
	assert.equal((await query("   ")).total, 0);
	assert.equal((await fetch(`${url}q=x&offset=-1`)).status, 400);
	assert.equal((await fetch(`${url}q=${"x".repeat(121)}`)).status, 400);

	posts.pop();
	assert.equal((await query("递归")).total, 0);
	for (let i = 0; i < 25; i++) posts.push({ ...post, slug: String(i) });
	assert.equal((await query("递归")).results.length, 20);
	assert.equal((await query("递归", 20)).results.length, 5);
});

test("highlights literal punctuation and escapes HTML from both matches and context", () => {
	const highlight = createHighlighter("C++ <script> .*");
	assert.equal(
		highlight("<script> c++ & .* </script>"),
		"<mark>&lt;script&gt;</mark> <mark>c++</mark> &amp; <mark>.*</mark> &lt;/script&gt;",
	);
});

test("public search and comment budgets are independent and expire", (t) => {
	t.mock.timers.enable({ apis: ["Date"], now: 0 });
	const search = ipLimit(2, 1000);
	const comment = ipLimit(1, 1000);
	search("reader");
	search("reader");
	assert.throws(
		() => search("reader"),
		(err) => err instanceof HttpError && err.status === 429,
	);
	comment("reader");
	search("other");
	t.mock.timers.tick(1000);
	search("reader");
});
