import type { RehypePlugin } from "@astrojs/markdown-remark";
import rehypeCodeGroup, {
	commonLabelResolver,
	type LabelResolver,
} from "rehype-code-group";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import remarkSmartypants from "remark-smartypants";
import { type PluggableList, unified } from "unified";
import { SKIP, visit } from "unist-util-visit";
import { markdownSyntax } from "../../plugins/markdown-syntax.mjs";
import {
	prepare,
	resolveAttachments,
	schema,
	type WikiPost,
	wikiIndex,
} from "../../plugins/studio-markdown";
import { slugPattern } from "../../utils/post-path";

export type PreviewPost = WikiPost;
export interface PreviewJob {
	source: string;
	slug: string;
	assetRoot?: string;
	posts?: PreviewPost[];
}

// Only request the font-independent math runtime when a formula occurs.
// Both the renderer and mhchem use the same KaTeX instance.
const math: RehypePlugin = () => async (tree, file) => {
	if (!/\$|\bmath\b/.test(String(file.value))) return;
	const [{ default: katex }] = await Promise.all([
		import("rehype-katex"),
		import("katex/contrib/mhchem"),
	]);
	katex()(tree, file);
};

// Extract diagrams after sanitization. HAST serializes their source as
// escaped attribute values. No draft is sent to a remote rendering service.
const previewBlocks: RehypePlugin = () => async (tree) => {
	let hasCode = false;
	visit(tree, "element", (node) => {
		if (node.tagName !== "pre") return;
		const code = node.children[0];
		if (code?.type !== "element" || code.tagName !== "code") return;
		const lang = String(code.properties.className ?? "").toLowerCase();
		const type =
			lang === "language-mermaid"
				? "mermaid"
				: lang === "language-plantuml"
					? "plantuml"
					: null;
		if (!type) {
			hasCode = true;
			return;
		}
		const source = code.children[0];
		node.tagName = "div";
		node.properties = {
			className: [`${type}-diagram`],
			[`data-${type}`]:
				source?.type === "text" ? source.value.replace(/\n$/, "") : "",
		};
		node.children = [];
		return SKIP;
	});
	if (hasCode) {
		const { highlightPreview } = await import("./preview-code");
		await highlightPreview(tree);
	}
};

let emoji: LabelResolver = commonLabelResolver;
const options = markdownSyntax({
	studio: true,
	math,
	groups: [
		rehypeCodeGroup,
		{ assets: "none", labelResolver: (label: string) => emoji(label) },
	],
});

// Keep the same plugin order and HTML allowlist as publishing. Only the
// browser-safe extensions are bundled here, without Astro or Node shims.
const processor = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkSmartypants)
	.use(options.remarkPlugins as PluggableList)
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(prepare)
	.use(rehypeRaw)
	.use(rehypeSanitize, schema)
	.use(resolveAttachments)
	.use(options.rehypePlugins as PluggableList)
	.use(previewBlocks)
	.use(rehypeStringify);

export async function renderPreview({
	source,
	slug,
	assetRoot = slug,
	posts = [],
}: PreviewJob): Promise<string> {
	if (!source.trim()) return "";
	if (
		emoji === commonLabelResolver &&
		source.includes("code-group") &&
		/:[a-z0-9_+-]+:/i.test(source)
	) {
		emoji = (await import("rehype-code-group/emoji")).fullEmojiResolver;
	}
	const frontmatter = {
		slug,
		assetRoot: slugPattern.test(assetRoot) ? assetRoot : "preview",
		studioPosts: source.includes("[[") ? wikiIndex(posts) : new Map(),
	};
	return String(
		await processor.process({
			value: source,
			data: { astro: { frontmatter } },
		}),
	);
}
