import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { g as siteConfig, i as getPostUrlBySlug } from "./url-utils_CD7rVBVm.mjs";
import { o as getSortedPostsList } from "./content-utils_B-S_zHCc.mjs";
// src/utils/live-sitemap.ts
var live_sitemap_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
var GET = async ({ site }) => {
	const posts = await getSortedPostsList();
	const paths = [
		"/",
		"/about/",
		"/archive/",
		"/categories/",
		"/tags/",
		"/series/",
		"/rss/",
		"/atom/"
	];
	for (const [key, enabled] of Object.entries(siteConfig.pages)) if (enabled) paths.push(`/${key === "mal" ? "myanimelist" : key}/`);
	const lastPage = Math.ceil(posts.length / siteConfig.pagination.postsPerPage);
	for (let i = 2; i <= lastPage; i++) paths.push(`/${i}/`);
	const link = (path, modified) => {
		return `<url><loc>${new URL(path, site ?? siteConfig.site_url).href.replace(/&/g, "&amp;")}</loc>${modified ? `<lastmod>${modified.toISOString()}</lastmod>` : ""}</url>`;
	};
	const entries = paths.map((path) => link(path));
	for (const post of posts) entries.push(link(getPostUrlBySlug(post.id), post.data.updated ?? post.data.published));
	return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
// \0virtual:astro:page:src/utils/live-sitemap@_@ts
var page = () => live_sitemap_exports;
export { page };
