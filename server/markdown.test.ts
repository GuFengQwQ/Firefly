import assert from "node:assert/strict";
import { test } from "node:test";
import { renderMarkdown } from "./markdown.ts";

test("Firefly headings, KaTeX, mhchem, GFM, callouts, cards and grids", async () => {
	const { html, headings, excerpt, words, minutes } = await renderMarkdown(
		[
			"记录区间查询。",
			"## 树状数组",
			"答案 :spoiler[42]",
			"$O(\\log n)$ 与 $\\ce{H2O}$",
			"| 操作 | 时间 |\n| --- | --- |\n| 求和 | 12 ms |",
			"文字[^1]\n\n[^1]: 注释",
			":::tip[定义]\n正文\n:::",
			"> [!NOTE]\n> 示例",
			'???+ danger "注意"\n    范围',
			'::github{repo="CuteLeaf/Firefly"}',
			"[grid]\n![图一](/media/a.webp)\n![图二](./relative.webp)\n[/grid]",
		].join("\n\n"),
	);
	assert.equal(headings[0].slug, "树状数组");
	assert.equal(headings[0].depth, 2);
	assert.equal(excerpt, "记录区间查询。");
	assert.ok(words > 0 && minutes >= 1);
	assert.equal(html.match(/class="katex"/g)?.length, 2);
	assert.doesNotMatch(html, /katex-error|__ASTRO_IMAGE_/);
	assert.match(html, /<table>/);
	assert.match(html, /<spoiler>42<\/spoiler>/);
	assert.match(html, /href="#user-content-fn-1"/);
	assert.match(html, /id="user-content-fn-1"/);
	assert.equal(html.match(/class="callout"/g)?.length, 3);
	assert.match(html, /<details class="callout".*open>/);
	assert.match(html, /card-github/);
	assert.match(html, /image-grid.*md:grid-cols-2/);
	assert.match(html, /src="\/media\/a.webp"/);
	assert.match(html, /src="\.\/relative.webp"/);
	assert.match(html, /<figcaption>图二<\/figcaption>/);
});

test("code groups preserve fence titles, annotations and npm2yarn", async () => {
	const source = [
		"::: code-group",
		'```cpp [C++] title="tree.cpp" {1}\nint i = 0;\n```',
		"```python [Python]\ni = 0\n```",
		":::",
		"```sh npm2yarn\nnpm install astro\n```",
	].join("\n\n");
	const { html } = await renderMarkdown(source);
	assert.equal(html.match(/class="rehype-code-group"/g)?.length, 2);
	assert.equal(html.match(/class="expressive-code"/g)?.length, 6);
	assert.match(html, /<span class="title">tree.cpp<\/span>/);
	assert.match(html, /ec-line highlight mark/);
	assert.match(html, /data-code="pnpm add astro"/);
});

test("Mermaid is rendered locally and PlantUML uses the configured browser URL", async () => {
	const { html } = await renderMarkdown(
		"```mermaid\ngraph LR\nA --> B\n```\n\n```plantuml\nA -> B\n```",
	);
	assert.match(html, /mermaid-svg-light"><svg/);
	assert.match(html, /mermaid-svg-dark"><svg/);
	assert.match(html, /class="plantuml-image"/);
	assert.match(html, /data-light-src="https:\/\//);
	assert.match(html, /data-dark-src="https:\/\//);
});

test("wiki card metadata belongs to a render, never an earlier request", async () => {
	const source = "[[seg]]\n\n参考 [[seg#查询|详见查询]]";
	const [visible, removed] = await Promise.all([
		renderMarkdown(source, "tree", [{ slug: "ds/seg", title: "区间修改" }]),
		renderMarkdown(source, "tree", []),
	]);
	assert.match(visible.html, /class="card-wiki-link no-styling"/);
	assert.match(visible.html, /区间修改/);
	assert.match(
		decodeURI(visible.html),
		/href="\/posts\/ds\/seg\/#查询">详见查询/,
	);
	assert.doesNotMatch(removed.html, /区间修改|card-wiki-link/);
});

test("imported Markdown keeps details and removes author-supplied scripts and handlers", async () => {
	const { html } = await renderMarkdown(
		[
			'<details onclick="evil()"><summary>详情</summary>\n\n**正文**\n\n</details>',
			"<script>evil()</script>",
			"[测试](javascript:evil)",
			"::script[evil()]",
			':img{src="/image" onerror="evil()"}',
			'<iframe src="https://example.org"></iframe>',
		].join("\n\n"),
	);
	assert.match(html, /<details><summary>详情<\/summary>/);
	assert.match(html, /<strong>正文<\/strong>/);
	assert.doesNotMatch(
		html,
		/evil|<script|<iframe|onerror|onclick|javascript:/i,
	);
});

test("aborted previews do not delay subsequent saves", async () => {
	const cancelled = renderMarkdown("obsolete", "post", [], () => true);
	const next = renderMarkdown("actual", "post", []);
	await assert.rejects(cancelled, { status: 409 });
	assert.match((await next).html, /actual/);
});
