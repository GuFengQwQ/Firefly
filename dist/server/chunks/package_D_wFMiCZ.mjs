import "./jsx-runtime_14Q5_a5V.mjs";
import "./server_C-0zz0iw.mjs";
import "./content-utils_Iykab_eE.mjs";
import "./console_DdUfV907.mjs";
import { d as i18n, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import sanitizeHtml from "sanitize-html";
// src/utils/feed-utils.ts
/**
* 移除 XML 非法字符（W3C 字符集规定外），避免 feed 文件解析失败。
*/
function stripInvalidXmlChars(str) {
	return str.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\uFDD0-\uFDEF\uFFFE\uFFFF]/g, "");
}
/**
* XML 文本转义；先剥离非法字符再转义 5 个 XML 特殊字符。
*/
function escapeXml(str) {
	return stripInvalidXmlChars(str).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");
}
/**
* 用 CDATA 包裹 HTML 内容，并安全处理内容中可能出现的 "]]>"（如代码块），
* 使正文原样保留、不被二次转义。
*/
function cdataWrapped(text) {
	return `<![CDATA[${text.replace(/\]\]>/g, "]]]]><![CDATA[>")}]]>`;
}
/**
* 折叠正文里超长的连续空白换行，使 feed 源码更整洁；同时保护 <pre>/<code>
* 内的空白（代码缩进/空行有语义），避免被破坏。空行在 HTML 渲染中会被浏览器折叠，
*/
function collapseFeedWhitespace(html) {
	const protectedBlocks = [];
	return html.replace(/<pre[\s\S]*?<\/pre>|<code[\s\S]*?<\/code>/gi, (match) => {
		protectedBlocks.push(match);
		return `@@PRE_BLOCK_${protectedBlocks.length - 1}@@`;
	}).replace(/\n[ \t]*\n[ \t]*\n+/g, "\n\n").replace(/@@PRE_BLOCK_(\d+)@@/g, (_, index) => {
		return protectedBlocks[Number(index)];
	});
}
/**
* 把路径解析成绝对 URL（Atom 规范强制要求绝对 IRI）。
* path 为相对路径时直接相对 site 求绝对。
*/
function toAbsoluteUrl(site, path) {
	return new URL(path.startsWith("/") ? path : `/${path}`, site).href;
}
/**
* 渲染全部文章正文为 feed 条目。
*
* 复用 AstroContainer + 渲染器（MDX/Svelte），密码文章跳过渲染改用提示文案。
* 保持「先剥离 XML 非法字符、后 sanitize」的顺序，确保 RSS 输出与旧版逐字节一致。
*/
async function renderFeedEntries(posts, opts = {}) {
	const { includeContent = true } = opts;
	const entries = [];
	for (const post of posts) {
		const link = url(`/posts/${post.id}/`);
		const updated = post.data.updated ?? post.data.published;
		const base = {
			post,
			title: post.data.title,
			link,
			published: post.data.published,
			updated,
			description: post.data.description || ""
		};
		if (post.data.password) {
			entries.push({
				...base,
				content: includeContent ? i18n(I18nKey.passwordProtectedRss) : "",
				isPasswordProtected: true
			});
			continue;
		}
		if (!includeContent) {
			entries.push({
				...base,
				content: "",
				isPasswordProtected: false
			});
			continue;
		}
		const cleanedContent = stripInvalidXmlChars(post.rendered?.html ?? "");
		entries.push({
			...base,
			content: collapseFeedWhitespace(sanitizeHtml(cleanedContent, { allowedTags: sanitizeHtml.defaults.allowedTags.concat(["img"]) })),
			isPasswordProtected: false
		});
	}
	return entries;
}
/**
* 构建 Atom 1.0（RFC 4287）feed 字符串。
*/
function buildAtomFeed(opts) {
	const { site, title, subtitle, entries, authorName, generator, includeContent = true } = opts;
	const siteRoot = toAbsoluteUrl(site, "/");
	const selfLink = toAbsoluteUrl(site, "atom.xml");
	const feedUpdated = entries.reduce((latest, e) => latest === null || e.updated > latest ? e.updated : latest, null) ?? /* @__PURE__ */ new Date();
	const entryXml = entries.map((e) => {
		const entryUrl = toAbsoluteUrl(site, e.link);
		const entryAuthor = e.post.data.author?.trim() || authorName;
		const contentXml = includeContent ? `\n      <content type="html">${cdataWrapped(e.content)}</content>` : "";
		return `    <entry>
      <id>${escapeXml(entryUrl)}</id>
      <title type="text">${escapeXml(e.title)}</title>
      <published>${e.published.toISOString()}</published>
      <updated>${e.updated.toISOString()}</updated>
      <author><name>${escapeXml(entryAuthor)}</name></author>
      <link rel="alternate" href="${escapeXml(entryUrl)}"/>
      <summary type="text">${escapeXml(e.description)}</summary>${contentXml}
    </entry>`;
	}).join("\n");
	return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${escapeXml(siteRoot)}</id>
  <title type="text">${escapeXml(title)}</title>
  <subtitle type="text">${escapeXml(subtitle)}</subtitle>
  <updated>${feedUpdated.toISOString()}</updated>
  <author><name>${escapeXml(authorName)}</name></author>
  <link rel="alternate" href="${escapeXml(siteRoot)}"/>
  <link rel="self" href="${escapeXml(selfLink)}"/>
  <generator uri="https://github.com/CuteLeaf/Firefly">${escapeXml(generator)}</generator>
${entryXml}
</feed>
`;
}
var package_default = {
	name: "firefly",
	type: "module",
	version: "6.17.0",
	engines: { "node": ">=22.23.4" },
	packageManager: "pnpm@12.23.0",
	scripts: {
		"dev": "astro dev",
		"start": "astro dev",
		"check": "astro check",
		"build": "tsx scripts/generate-github-card-data.ts && tsx scripts/generate-lqips.ts && tsx scripts/generate-vndb-covers.ts && astro build --force && tsx scripts/prune-pio-assets.ts && tsx scripts/subset-fonts.ts && tsx scripts/minify-inline-scripts.ts && tsx scripts/run-pagefind.ts",
		"preview": "astro preview",
		"astro": "astro",
		"type-check": "tsc --noEmit --isolatedDeclarations",
		"new-dynamic": "tsx scripts/new-dynamic.js",
		"new-d": "tsx scripts/new-dynamic.js",
		"new-post": "node scripts/new-post.js",
		"format": "biome format --write ./src ./scripts",
		"lint": "biome check --write ./src ./scripts",
		"preinstall": "npx only-allow pnpm",
		"lqips": "npx tsx scripts/generate-lqips.ts",
		"github-cards": "npx tsx scripts/generate-github-card-data.ts",
		"test:code-groups": "playwright test",
		"studio:build": "node scripts/build-studio.mjs",
		"studio:start": "node --env-file-if-exists=.env.studio --import tsx server/index.ts",
		"studio:check": "tsc -p server/tsconfig.json",
		"studio:dial": "node --test scripts/test-studio-dial.mjs",
		"studio:smoke": "node --test scripts/test-studio-ssr.mjs",
		"studio:test": "node --import tsx --test \"server/*.test.ts\""
	},
	dependencies: {
		"@astrojs/check": "^0.9.12",
		"@astrojs/cloudflare": "^14.4.9",
		"@astrojs/markdown-remark": "^7.3.10",
		"@astrojs/markdown-satteri": "^0.4.10",
		"@astrojs/mdx": "^8.1.6",
		"@astrojs/node": "^11.2.1",
		"@astrojs/rss": "^4.0.19",
		"@astrojs/sitemap": "^3.7.6",
		"@astrojs/svelte": "9.1.6",
		"@codemirror/autocomplete": "^6.20.4",
		"@codemirror/commands": "^6.11.2",
		"@codemirror/lang-markdown": "^6.5.3",
		"@codemirror/language": "^6.13.1",
		"@codemirror/state": "^6.7.6",
		"@codemirror/view": "^6.44.3",
		"@expressive-code/plugin-collapsible-sections": "^0.44.4",
		"@expressive-code/plugin-line-numbers": "^0.44.4",
		"@fancyapps/ui": "^6.1.15",
		"@fontsource-variable/noto-sans-sc": "^5.3.1",
		"@iconify-json/fa7-brands": "^1.2.4",
		"@iconify-json/fa7-regular": "^1.2.3",
		"@iconify-json/fa7-solid": "^1.2.5",
		"@iconify-json/material-symbols": "^1.2.101",
		"@iconify-json/mingcute": "^1.2.10",
		"@iconify-json/simple-icons": "^1.2.103",
		"@iconify-json/thesvg-color": "^1.2.36",
		"@iconify/svelte": "^5.2.4",
		"@iconify/types": "^2.0.0",
		"@iconify/utils": "^3.1.7",
		"@lezer/highlight": "^1.2.5",
		"@mermanjs/node": "0.11.0",
		"@mermanjs/web": "0.11.0",
		"@napi-rs/wasm-runtime": "^1.2.7",
		"@plantuml/core": "1.2026.10",
		"@swup/astro": "^1.8.0",
		"@tailwindcss/typography": "^0.5.20",
		"@types/express": "^5.0.6",
		"@types/hast": "^3.0.5",
		"@types/mdast": "^4.0.4",
		"@types/multer": "^2.3.0",
		"@types/node": "^24.19.5",
		"@xmldom/xmldom": "0.9.12",
		"astro": "7.5.0",
		"astro-expressive-code": "^0.44.4",
		"astro-icon": "^1.2.0",
		"ci-info": "^4.5.0",
		"dayjs": "^1.11.23",
		"decode-named-character-reference": "1.3.0",
		"ec-lang-logo": "^1.0.5",
		"express": "^5.3.0",
		"expressive-code-collapsible": "^0.1.0",
		"expressive-code-language-badge": "^1.1.0",
		"github-slugger": "^2.0.0",
		"glob": "^13.0.7",
		"gray-matter": "^4.0.3",
		"hast-util-from-html": "^2.1.0",
		"hast-util-from-html-isomorphic": "2.0.0",
		"hastscript": "^9.0.3",
		"highlight.js": "11.11.1",
		"katex": "^0.19.1",
		"l2d-widget": "^0.1.1",
		"lucide-svelte": "^1.0.1",
		"marked": "^18.2.1",
		"mdast-util-to-string": "^4.0.0",
		"multer": "^2.5.0",
		"pagefind": "^1.6.0",
		"pako": "^3.0.3",
		"qrcode": "^1.5.4",
		"reading-time": "^1.5.0",
		"rehype-autolink-headings": "^7.1.0",
		"rehype-callouts": "2.2.0",
		"rehype-code-group": "^2.0.1",
		"rehype-components": "^0.3.0",
		"rehype-expressive-code": "0.44.4",
		"rehype-katex": "^7.0.1",
		"rehype-raw": "^7.0.0",
		"rehype-sanitize": "^6.0.0",
		"rehype-slug": "^6.0.0",
		"rehype-stringify": "10.0.1",
		"remark-admonition-to-blockquote-callout": "^1.0.0",
		"remark-directive": "^4.0.0",
		"remark-gfm": "4.0.1",
		"remark-math": "^6.0.0",
		"remark-parse": "11.0.0",
		"remark-rehype": "11.1.2",
		"remark-sectionize": "^2.1.0",
		"remark-smartypants": "3.0.3",
		"sanitize-html": "^2.18.2",
		"satteri": "^0.11.7",
		"sharp": "^0.35.5",
		"stylus": "^0.64.0",
		"svelte": "^5.59.1",
		"tailwindcss": "^4.3.5",
		"takumi-js": "^2.22.1",
		"tsx": "^4.23.15",
		"typescript": "^6.0.3",
		"unified": "11.0.5",
		"unist-util-visit": "^5.2.0",
		"wrangler": "^4.166.0",
		"yaml": "^2.9.1"
	},
	devDependencies: {
		"@astrojs/ts-plugin": "^1.11.0",
		"@biomejs/biome": "2.6.8",
		"@iconify-json/mdi": "^1.2.3",
		"@iconify-json/svg-spinners": "^1.2.4",
		"@playwright/test": "1.65.1",
		"@tailwindcss/vite": "^4.3.5",
		"@types/qrcode": "^1.5.6",
		"@types/sanitize-html": "^2.16.2",
		"esbuild": "^0.28.2",
		"pinyin-pro": "^3.29.5",
		"postcss-import": "^16.1.1",
		"postcss-nesting": "^14.0.3",
		"subset-font": "^2.9.0"
	}
};
export { buildAtomFeed as n, renderFeedEntries as r, package_default as t };
