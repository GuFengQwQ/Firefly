import assert from "node:assert/strict";
import test from "node:test";
import type { Post } from "../src/components/studio/client.ts";
import { liveEntries, livePage } from "../src/utils/live-posts.ts";

test("live posts expose summaries and lazy, per-entry rendered content", () => {
	const published: Post = {
		id: 1,
		slug: "数据结构/segtree",
		title: "线段树",
		body: "# 线段树",
		draft: false,
		pinned: true,
		tags: ["算法"],
		category: "数据结构",
		description: "",
		published: "2026-12-10",
		updated: "2026-12-11",
		image: "",
		series: "",
	};
	const stats = { words: 3, minutes: 1, excerpt: "算法" };
	const headings = [{ text: "线段树", slug: "线段树", depth: 1 }];
	let reads = 0;
	const entries = liveEntries({
		posts: () => [
			{ ...published, ...stats },
			{ ...published, id: 2, slug: "draft", draft: true },
		],
		rendered(slug) {
			assert.equal(slug, published.slug);
			reads++;
			return { html: "<h1>线段树</h1>", headings, ...stats };
		},
	});
	assert.equal(entries.length, 1);
	assert.equal(entries[0].id, published.slug);
	assert.equal(
		entries[0].data.published.toISOString(),
		"2026-12-10T00:00:00.000Z",
	);
	assert.deepEqual(entries[0].summary, stats);
	assert.equal(reads, 0);
	assert.equal(entries[0].rendered?.html, "<h1>线段树</h1>");
	assert.deepEqual(entries[0].rendered?.metadata?.headings, headings);
	assert.deepEqual(entries[0].rendered?.metadata?.frontmatter, stats);
	assert.equal(reads, 1);
	assert.deepEqual(liveEntries(), []);
	assert.deepEqual(
		liveEntries({ posts: () => [], rendered: () => undefined }),
		[],
	);
});

test("live pagination uses Firefly paths without shadowing missing routes", () => {
	const posts = ["a", "b", "c", "d", "e"];
	assert.deepEqual(livePage([], undefined, 2)?.data, []);
	assert.equal(livePage(posts, undefined, 2)?.url.next, "/2/");
	assert.deepEqual(livePage(posts, "2", 2)?.url, {
		current: "/2/",
		prev: "/",
		next: "/3/",
		first: "/",
		last: "/3/",
	});
	assert.deepEqual(livePage(posts, "3", 2)?.data, ["e"]);
	assert.equal(livePage(posts, "3", 2)?.url.next, undefined);
	for (const param of [
		"0",
		"1",
		"02",
		"4",
		"1e2",
		"2.0",
		"posts/slug",
		"unknown",
	]) {
		assert.equal(livePage(posts, param, 2), undefined);
	}
});
