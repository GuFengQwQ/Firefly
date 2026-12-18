import {
	createMarkdownProcessor,
	type RehypePlugin,
} from "@astrojs/markdown-remark";
import rehypeExpressiveCode from "rehype-expressive-code";
import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema, type Options } from "rehype-sanitize";
import { visit } from "unist-util-visit";
import {
	codeOptions,
	markdownOptions,
} from "../src/plugins/markdown-pipeline.mjs";
import type { MarkdownJob, RenderedMarkdown, WikiPost } from "./markdown.ts";

// Parse and sanitize imported Markdown first, before trusted plugins add
// diagram SVG, KaTeX, code styles and the template's interaction scripts.
// In particular never run MDX / JavaScript, even for the authenticated author.
const attrs = defaultSchema.attributes ?? {};
const schema: Options = {
	...defaultSchema,
	tagNames: [
		...(defaultSchema.tagNames ?? []),
		"github",
		"spoiler",
		"mark",
		"abbr",
		"figcaption",
		"figure",
		"center",
	],
	// GFM already prefixes footnote IDs. Keep them intact for backreferences.
	clobberPrefix: "",
	attributes: {
		...attrs,
		"*": [
			...(attrs["*"] ?? []).filter((key) => key !== "id" && key !== "name"),
			["id", /^user-content-/, "footnote-label"],
		],
		a: [
			["className", "card-wiki-link", "no-styling", "data-footnote-backref"],
			...attrs.a,
		],
		github: ["repo"],
		code: [
			"metastring",
			["className", /^language-/, "math-inline", "math-display"],
		],
		div: [
			...attrs.div,
			[
				"className",
				"mermaid-container",
				"plantuml-container",
				"image-grid",
				"grid",
				"grid-cols-1",
				/^md:grid-cols-[1-4]$/,
				"gap-4",
				"my-4",
				/^wlc-/,
				"cover-image-container",
			],
			"dataMermaidCode",
			"dataPlantumlLight",
			"dataPlantumlDark",
			"dataPlantumlAlt",
		],
		span: [["className", /^wlc-/]],
		img: [...attrs.img, "loading", "decoding"],
	},
	protocols: {
		...defaultSchema.protocols,
		dataPlantumlLight: ["http", "https"],
		dataPlantumlDark: ["http", "https"],
	},
	strip: ["script", "style", "iframe", "object"],
};

const prepare: RehypePlugin = () => (tree, file) => {
	// There is no Astro build pass to replace __ASTRO_IMAGE_ placeholders.
	file.data.astro ??= {};
	file.data.astro.localImagePaths = [];
	file.data.astro.remoteImagePaths = [];
	// rehype-raw strips node.data. Expressive Code accepts its metastring
	// equivalent, preserving titles, highlighted lines and folding syntax.
	visit(tree, "element", (node) => {
		const meta = node.data && "meta" in node.data ? node.data.meta : null;
		if (node.tagName === "code" && typeof meta === "string") {
			node.properties.metastring = meta;
		}
	});
};

const options = markdownOptions({ studio: true });
const processor = await createMarkdownProcessor({
	...options,
	syntaxHighlight: false,
	rehypePlugins: [
		prepare,
		rehypeRaw,
		[rehypeSanitize, schema],
		...options.rehypePlugins,
		[rehypeExpressiveCode, codeOptions()],
	],
});

function wikiIndex(posts: WikiPost[]): Map<string, WikiPost> {
	const index = new Map(posts.map((post) => [post.slug, post]));
	const aliases = new Map<string, WikiPost | null>();
	for (const post of posts) {
		const name = post.slug.split("/").at(-1);
		if (name) aliases.set(name, aliases.has(name) ? null : post);
	}
	for (const [name, post] of aliases) {
		if (post && !index.has(name)) index.set(name, post);
	}
	return index;
}

async function render({
	source,
	slug,
	posts,
}: MarkdownJob): Promise<RenderedMarkdown> {
	const { code: html, metadata } = await processor.render(source, {
		frontmatter: { slug, studioPosts: posts && wikiIndex(posts) },
	});
	const { words, minutes, excerpt } = metadata.frontmatter;
	return { html, headings: metadata.headings, words, minutes, excerpt };
}

process.on("disconnect", () => process.exit(0));
process.on("message", async (job: MarkdownJob) => {
	try {
		process.send?.(await render(job));
	} catch (error) {
		const reason = error instanceof Error ? error.message : "无法解析 Markdown";
		process.send?.({ error: reason.slice(0, 500) });
	}
});
