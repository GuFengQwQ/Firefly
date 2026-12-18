import assert from "node:assert/strict";
import { test } from "node:test";
import { CompletionContext } from "@codemirror/autocomplete";
import { EditorState } from "@codemirror/state";
import { completeMarkdown } from "../src/components/studio/editor-code.ts";
import {
	exportMarkdown,
	MAX_BODY,
	parseTags,
	readMarkdown,
} from "../src/components/studio/editor-files.ts";

test("editor imports UTF-8 Markdown and round-trips YAML and body", () => {
	const source = [
		"\uFEFF---",
		'title: "标题: 测试"',
		"tags: [数据结构, 线段树]",
		"series: 竞赛",
		"seriesOrder: 1",
		"published: 2026-12-10",
		"custom: ignored",
		"---",
		"",
		"正文",
		"---",
		"$O(n)$",
	].join("\r\n");
	const { post, ignored } = readMarkdown("SegTree.md", source);
	assert.deepEqual(ignored, ["custom"]);
	assert.equal(post.slug, "SegTree");
	assert.equal(post.seriesOrder, 1);
	assert.equal(post.body, "\n正文\n---\n$O(n)$");
	assert.deepEqual(post, readMarkdown("export.md", exportMarkdown(post)).post);
	assert.deepEqual(parseTags("算法, 开发，算法"), ["算法", "开发"]);
});

test("editor refuses protected, malformed or oversized imports before previewing", () => {
	assert.throws(
		() => readMarkdown("a.md", "---\npassword: xxx\n---\nsecret"),
		/密码/,
	);
	assert.throws(() => readMarkdown("a.md", "---\ntitle: unclosed"), /YAML/);
	assert.throws(
		() => readMarkdown("a.md", "文".repeat(MAX_BODY / 3 + 1)),
		/1 MiB/,
	);
});

test("editor Firefly completions leave closing fences and URLs alone", () => {
	function labels(doc: string) {
		const state = EditorState.create({ doc });
		const context = new CompletionContext(state, doc.length, false);
		return completeMarkdown(context)?.options.map((item) => item.label) ?? [];
	}
	assert.ok(labels(":::ti").includes("tip"));
	assert.ok(labels("/code-g").includes("code-group"));
	assert.ok(labels("::git").includes("github"));
	assert.ok(labels(":sp").includes("spoiler"));
	assert.ok(labels("```mer").includes("mermaid"));
	assert.deepEqual(labels("https://notes.example.com/wiki"), []);
	for (const marker of ["```", ":::", "$$"])
		assert.deepEqual(labels(`正文\n${marker}`), []);
});
