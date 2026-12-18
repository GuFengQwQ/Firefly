import type { RehypePlugin } from "@astrojs/markdown-remark";
import { defaultSchema, type Options } from "rehype-sanitize";
import { visit } from "unist-util-visit";
import { postPath } from "../utils/post-path";

export interface WikiPost {
	slug: string;
	title: string;
	description?: string;
	category?: string;
	tags?: string[];
	published?: string | Date;
	image?: string;
}

// Parse and sanitize imported Markdown first, before trusted plugins add
// diagram SVG, KaTeX, code styles and the template's interaction scripts.
// In particular never run MDX / JavaScript, even for the authenticated author.
const attrs = defaultSchema.attributes ?? {};
export const schema: Options = {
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

export const prepare: RehypePlugin = () => (tree, file) => {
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

// Relative files should resolve identically in the preview iframe and on
// the public page. Anchor links and links to pages stay document-relative.
export const resolveAttachments: RehypePlugin = () => (tree, file) => {
	const root = file.data.astro?.frontmatter?.assetRoot;
	if (!root) return;
	const base = new URL(postPath(root), "https://post.invalid");
	visit(tree, "element", (node) => {
		const key = node.tagName === "a" ? "href" : "src";
		const value = node.properties[key];
		if (
			typeof value !== "string" ||
			!value ||
			/^(?:[/?#\\]|[a-z][\w+.-]*:)/i.test(value)
		)
			return;
		let url: URL;
		try {
			url = new URL(value, base);
		} catch {
			return;
		}
		if (url.origin !== base.origin || url.pathname.startsWith("//")) return;
		if (key === "href" && !/\.[^./]+$/.test(url.pathname)) return;
		node.properties[key] = url.pathname + url.search + url.hash;
	});
};

export function wikiIndex(posts: WikiPost[]): Map<string, WikiPost> {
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
