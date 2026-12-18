import type { Element, ElementContent, Nodes, Root } from "hast";
import { fromHtml } from "hast-util-from-html";
import { h } from "hastscript";
import hljs from "highlight.js/lib/core";
import bash from "highlight.js/lib/languages/bash";
import cpp from "highlight.js/lib/languages/cpp";
import { visit } from "unist-util-visit";

// The module itself loads on the first code fence. Keep the two most common
// grammars alongside it, and only fetch other languages used in the article.
hljs.registerLanguage("cpp", cpp);
hljs.registerLanguage("bash", bash);
const languages = {
	c: () => import("highlight.js/lib/languages/c"),
	css: () => import("highlight.js/lib/languages/css"),
	diff: () => import("highlight.js/lib/languages/diff"),
	dockerfile: () => import("highlight.js/lib/languages/dockerfile"),
	go: () => import("highlight.js/lib/languages/go"),
	ini: () => import("highlight.js/lib/languages/ini"),
	java: () => import("highlight.js/lib/languages/java"),
	javascript: () => import("highlight.js/lib/languages/javascript"),
	json: () => import("highlight.js/lib/languages/json"),
	nginx: () => import("highlight.js/lib/languages/nginx"),
	powershell: () => import("highlight.js/lib/languages/powershell"),
	python: () => import("highlight.js/lib/languages/python"),
	rust: () => import("highlight.js/lib/languages/rust"),
	sql: () => import("highlight.js/lib/languages/sql"),
	typescript: () => import("highlight.js/lib/languages/typescript"),
	xml: () => import("highlight.js/lib/languages/xml"),
	yaml: () => import("highlight.js/lib/languages/yaml"),
};
const aliases: Record<string, string> = {
	"c++": "cpp",
	cc: "cpp",
	hpp: "cpp",
	sh: "bash",
	shell: "bash",
	zsh: "bash",
	shellsession: "bash",
	docker: "dockerfile",
	golang: "go",
	toml: "ini",
	js: "javascript",
	jsx: "javascript",
	jsonc: "json",
	ps1: "powershell",
	py: "python",
	rs: "rust",
	ts: "typescript",
	tsx: "typescript",
	html: "xml",
	vue: "xml",
	yml: "yaml",
};

type Lines = ElementContent[][];
// A prose edit usually leaves all fences intact. Bound retained code by size
// across the current article, discarding entries from previous documents.
let cache = new Map<string, Lines>();

function tokenize(source: string, language: string): Lines {
	const raw = () =>
		source.split("\n").map((value) => [{ type: "text" as const, value }]);
	if (!hljs.getLanguage(language)) return raw();
	const result = hljs.highlight(source, { language, ignoreIllegals: true });
	if (result.errorRaised) return raw();

	// Split after tokenization to preserve multi-line comments and strings.
	// Only emit text nodes and spans. Never forward raw HTML into the iframe.
	const lines: Lines = [[]];
	function append(node: Nodes, classes: string[] = []) {
		if (node.type === "element" || node.type === "root") {
			const scope =
				node.type === "element"
					? (node.properties.className ?? classes)
					: classes;
			for (const child of node.children) append(child, scope);
		} else if (node.type === "text") {
			const parts = node.value.split("\n");
			for (let i = 0; i < parts.length; i++) {
				if (i) lines.push([]);
				const value = parts[i];
				if (value)
					lines[lines.length - 1].push(
						classes.length
							? h("span", { className: classes }, value)
							: { type: "text", value },
					);
			}
		}
	}
	append(fromHtml(result.value, { fragment: true }));
	return lines;
}

function annotate(meta: string, count: number) {
	const marks = new Map<number, string>();
	const folds = new Set<number>();
	const ranges =
		/(?:^|\s)(?:(ins|del|add|rem|mark|collapse)=)?\{(?:["'][^"']*["']:\s*)?([\d,\s-]+)\}/g;
	for (const [, kind, rangesText] of meta.matchAll(ranges)) {
		const marker =
			kind === "add" ? "ins" : kind === "rem" ? "del" : kind || "mark";
		for (const range of rangesText.split(",")) {
			const [start, end = start] = range.split("-").map(Number);
			for (let i = Math.max(1, start); i <= Math.min(end, count); i++) {
				if (marker === "collapse") folds.add(i);
				else marks.set(i, marker);
			}
		}
	}
	return { marks, folds };
}

function frame(
	source: string,
	lang: string,
	meta: string,
	lines: Lines,
): Element {
	const title = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)'|(\S+))/
		.exec(meta)
		?.slice(1)
		.find(Boolean);
	const start = Number(/\bstartLineNumber=(\d+)/.exec(meta)?.[1] ?? 1);
	const showNumbers =
		lang !== "shellsession" && !/\bshowLineNumbers=false\b/.test(meta);
	const { marks, folds } = annotate(meta, lines.length);
	const diff = lang === "diff" || /\buseDiffSyntax(?![=]false)\b/.test(meta);
	const raw = diff ? source.split("\n") : [];
	const code = lines.length ? h("code") : h("code.plain", source);
	let fold: Element | undefined;
	lines.forEach((tokens, i) => {
		const marker =
			marks.get(i + 1) ??
			(raw[i]?.startsWith("+") ? "ins" : raw[i]?.startsWith("-") ? "del" : "");
		const row = h(
			"div.ec-line",
			{ className: marker ? ["highlight", marker] : [] },
			showNumbers
				? h(
						"div.gutter",
						h("div.ln", { ariaHidden: "true" }, String(start + i)),
					)
				: null,
			h(
				"div.code",
				{ dataDiffSign: diff && /^[+-]/.test(raw[i]) ? "" : undefined },
				tokens,
			),
		);
		if (folds.has(i + 1)) {
			if (!fold) {
				fold = h("details", h("summary", "展开折叠代码"));
				code.children.push(fold);
			}
			fold.children.push(row);
		} else {
			fold = undefined;
			code.children.push(row);
		}
	});
	const label = lang === "cpp" ? "C++" : lang;
	return h(
		"div.expressive-code",
		h(
			"figure.frame",
			{ className: title ? ["has-title"] : [] },
			title && h("figcaption.header", h("span.title", title)),
			h(
				"pre",
				{
					dataLanguage: label || undefined,
					className: /\bwrap(?![=]false)\b/.test(meta) ? ["wrap"] : [],
					style: `--ln-width:${Math.max(2, String(start + lines.length - 1).length)}ch`,
				},
				code,
			),
		),
	);
}

export async function highlightPreview(tree: Root): Promise<void> {
	const blocks: {
		node: Element;
		source: string;
		lang: string;
		language: string;
		meta: string;
	}[] = [];
	visit(tree, "element", (node) => {
		if (node.tagName !== "pre" || node.children.length !== 1) return;
		const code = node.children[0];
		if (
			code.type !== "element" ||
			code.tagName !== "code" ||
			code.children.length !== 1
		)
			return;
		const text = code.children[0];
		if (text.type !== "text") return;
		const lang =
			code.properties.className
				?.find((x) => x.startsWith("language-"))
				?.slice(9)
				.toLowerCase() ?? "";
		const meta = String(code.properties.metastring ?? "").slice(0, 4096);
		const name =
			lang === "diff"
				? (/\blang=["']?([\w+-]+)/.exec(meta)?.[1] ?? lang)
				: lang;
		const language = Object.hasOwn(aliases, name) ? aliases[name] : name;
		blocks.push({
			node,
			source: text.value.replace(/\n$/, ""),
			lang,
			language,
			meta,
		});
	});

	await Promise.all(
		[...new Set(blocks.map((b) => b.language))].map(async (name) => {
			if (!Object.hasOwn(languages, name) || hljs.getLanguage(name)) return;
			const module = await languages[name as keyof typeof languages]().catch(
				() => null,
			);
			if (module) hljs.registerLanguage(name, module.default);
		}),
	);

	const next = new Map<string, Lines>();
	let budget = 131072;
	for (const { node, source, lang, language, meta } of blocks) {
		// Keep huge pasted logs readable without generating thousands of
		// wrappers or running a grammar over an entire data file.
		if (source.length > 65536 || source.split("\n", 4097).length > 4096) {
			Object.assign(node, frame(source, lang, meta, []));
			continue;
		}
		const key = `${language}\0${source}`;
		const lines = next.get(key) ?? cache.get(key) ?? tokenize(source, language);
		if (budget >= key.length && next.size < 100 && !next.has(key)) {
			next.set(key, lines);
			budget -= key.length;
		}
		Object.assign(node, frame(source, lang, meta, lines));
	}
	cache = next;
}
