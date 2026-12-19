import {
	acceptCompletion,
	autocompletion,
	type CompletionContext,
	type CompletionResult,
	snippetCompletion,
} from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap } from "@codemirror/commands";
import { markdown, markdownLanguage } from "@codemirror/lang-markdown";
import { HighlightStyle, syntaxHighlighting } from "@codemirror/language";
import { EditorState } from "@codemirror/state";
import { EditorView, keymap, lineNumbers, placeholder } from "@codemirror/view";
import { tags } from "@lezer/highlight";

// Keep in sync with src/plugins/remark-directive-rehype.js.
const callouts = [
	"note",
	"tip",
	"important",
	"warning",
	"caution",
	"abstract",
	"summary",
	"tldr",
	"info",
	"todo",
	"success",
	"check",
	"done",
	"question",
	"help",
	"faq",
	"attention",
	"failure",
	"missing",
	"fail",
	"danger",
	"error",
	"bug",
	"example",
	"quote",
	"cite",
];
const snippets = [
	["code", "代码块", "```#{1:cpp}\n#{2:代码}\n```"],
	["math", "独立公式", "$$\n#{1:f(x)}\n$$"],
	["inline-math", "行内公式", "$#{1:x}$"],
	["h2", "二级标题", "## #{1:标题}"],
	["bold", "加粗 (Ctrl+B)", "**#{1:加粗文字}**"],
	["italic", "斜体 (Ctrl+I)", "*#{1:斜体文字}*"],
	["link", "链接 (Ctrl+K)", "[#{1:链接文字}](#{2:https://})"],
	["chem", "化学公式", "$\\ce{#{1:H2O}}$"],
	["spoiler", "隐藏答案", ":spoiler[#{1:答案}]"],
	["github", "GitHub 仓库卡片", '::github{repo="#{1:GuFengQwQ/仓库名}"}'],
	["wiki", "文章卡片", "[[#{1:slug}]]"],
	["anchor", "文章内链", "[[#{1:slug}##{2:标题}|#{3:链接文字}]]"],
	[
		"grid",
		"多图网格",
		"[grid]\n![#{1:图一}](#{2:路径一})\n![#{3:图二}](#{4:路径二})\n[/grid]",
	],
	[
		"mermaid",
		"流程图",
		"```mermaid\ngraph LR\n    A[#{1:输入}] --> B[#{2:输出}]\n```",
	],
	[
		"plantuml",
		"PlantUML · 本地绘图，发布使用外部服务",
		"```plantuml\n@startuml\n#{1:Client} -> #{2:Server}: #{3:GET}\n@enduml\n```",
	],
	[
		"highlight",
		"代码高亮与行号",
		'```cpp title="#{1:main.cpp}" {2} showLineNumbers\n#include <iostream>\nint main() { #{2:return 0;} }\n```',
	],
	[
		"diff",
		"代码增删标记",
		"```ts del={1} ins={2}\n#{1:const a = 0;}\n#{2:const a = 1;}\n```",
	],
	[
		"collapse",
		"折叠指定代码行",
		"```cpp collapse={1-2}\n#include <iostream>\nusing namespace std;\nint main() { #{1:return 0;} }\n```",
	],
	[
		"code-group",
		"多语言代码组",
		"::: code-group\n\n```cpp [C++]\n#{1:std::cout << n;}\n```\n\n```py [Python]\n#{2:print(n)}\n```\n\n:::",
	],
	[
		"code-tab",
		"混合图文选项卡",
		':::: code-group label="#{1:安装}"\n\n::: code-tab label="npm"\n\n#{2:安装依赖}\n\n```sh\nnpm install\n```\n\n:::\n\n::: code-tab label="pnpm"\n\n```sh\npnpm install\n```\n\n:::\n\n::::',
	],
	["npm2yarn", "包管理器命令组", "```sh npm2yarn\nnpm install #{1:astro}\n```"],
	["callout", "GitHub 提醒块", "> [!#{1:NOTE}] #{2:标题}\n> #{3:正文}"],
	["fold", "可折叠提醒块", '??? #{1:tip} "#{2:标题}"\n    #{3:正文}'],
	[
		"admonition",
		"Python Markdown 提醒块",
		'!!! #{1:tip} "#{2:标题}"\n    #{3:正文}',
	],
	["quote-block", "引用段落", "> #{1:引用}"],
	[
		"table",
		"表格",
		"| #{1:操作} | #{2:复杂度} |\n| --- | --- |\n| #{3:查询} | #{4:O(log n)} |",
	],
	["footnote", "脚注", "[^#{1:1}]\n\n[^#{1}]: #{2:注释}"],
	["todo-list", "任务清单", "- [ ] #{1:待办}\n- [x] #{2:完成}"],
	[
		"details",
		"折叠内容",
		"<details>\n<summary>#{1:展开}</summary>\n\n#{2:正文}\n\n</details>",
	],
	...callouts.map((type) => [
		type,
		"提醒块",
		`:::${type}[#{1:标题}]\n#{2:正文}\n:::`,
	]),
];
const completions = snippets.map(([label, detail, text]) => ({
	...snippetCompletion(text, { label, detail, type: "snippet" }),
	template: text,
}));

export function completeMarkdown(
	context: CompletionContext,
): CompletionResult | null {
	const token = context.matchBefore(
		/(?:(?<!\S)\/|:{2,4}|:(?=sp)|```|\[\[|\$\$|!!!|\?\?\?)[\w-]*$/,
	);
	if (!token && !context.explicit) return null;
	const trigger = token?.text.match(/^[^\w-]+/)?.[0] ?? "";
	const filter = token?.text.slice(trigger.length).toLowerCase() ?? "";
	// Bare :::, code fences and $$ can close blocks. Enter must just add a
	// newline there. Slash and Ctrl+Space always open the full catalogue.
	if (!context.explicit && trigger !== "/" && !filter) return null;
	const options = completions.filter(
		(entry) =>
			(trigger === "/" || entry.template.startsWith(trigger)) &&
			entry.label.includes(filter),
	);
	return { from: token?.from ?? context.pos, options, filter: false };
}

export function wrap(
	view: EditorView,
	prefix: string,
	suffix: string,
	fallback: string,
): boolean {
	const { from, to } = view.state.selection.main;
	const text = view.state.sliceDoc(from, to) || fallback;
	const anchor = from + prefix.length;
	view.dispatch({
		changes: { from, to, insert: prefix + text + suffix },
		selection: { anchor, head: anchor + text.length },
		scrollIntoView: true,
		userEvent: "input",
	});
	view.focus();
	return true;
}

const syntax = HighlightStyle.define([
	{ tag: tags.heading, color: "var(--accent)", fontWeight: "bold" },
	{ tag: tags.strong, fontWeight: "bold" },
	{ tag: tags.emphasis, fontStyle: "italic" },
	{ tag: tags.strikethrough, textDecoration: "line-through" },
	{
		tag: [tags.comment, tags.processingInstruction, tags.meta],
		color: "var(--muted)",
	},
	{ tag: tags.link, textDecoration: "underline" },
	{ tag: [tags.url, tags.monospace], color: "var(--code-tone)" },
]);

type Options = {
	mobile: boolean;
	onChange: (value: string) => void;
	onFile: (file: File) => void;
};

export function createEditor(
	parent: HTMLElement,
	doc: string,
	options: Options,
): EditorView {
	function receiveFiles(list?: FileList | null) {
		const file = list?.[0];
		if (!file) return false;
		options.onFile(file);
		return true;
	}
	return new EditorView({
		doc,
		parent,
		extensions: [
			history(),
			EditorView.lineWrapping,
			EditorState.tabSize.of(4),
			...(options.mobile ? [] : [lineNumbers()]),
			EditorView.contentAttributes.of({
				"aria-label": "Markdown 正文",
				spellcheck: "false",
			}),
			placeholder("在这里写 Markdown，输入 / 插入语法片段"),
			markdown({ base: markdownLanguage }),
			syntaxHighlighting(syntax),
			autocompletion({
				override: [completeMarkdown],
				activateOnTypingDelay: 80,
			}),
			keymap.of([
				{ key: "Tab", run: acceptCompletion },
				{ key: "Mod-b", run: (v) => wrap(v, "**", "**", "加粗文字") },
				{ key: "Mod-i", run: (v) => wrap(v, "*", "*", "斜体文字") },
				{ key: "Mod-k", run: (v) => wrap(v, "[", "](https://)", "链接文字") },
				...defaultKeymap,
				...historyKeymap,
			]),
			EditorView.domEventHandlers({
				paste: (event) => receiveFiles(event.clipboardData?.files),
				drop: (event) => receiveFiles(event.dataTransfer?.files),
			}),
			EditorView.updateListener.of((update) => {
				if (update.docChanged) options.onChange(update.state.doc.toString());
			}),
		],
	});
}
