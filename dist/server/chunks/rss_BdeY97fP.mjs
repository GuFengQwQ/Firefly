import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import rss from "@astrojs/rss";
import { a as getSortedPosts } from "./content-utils_vb-0ou57.mjs";
import { n as formatDateI18nWithTime } from "./date-utils_C31trQnE.mjs";
import { r as renderFeedEntries, t as package_default } from "./package_BnVuvwgY.mjs";
import { g as siteConfig } from "./url-utils_CD7rVBVm.mjs";
// src/pages/rss.xml.ts
var rss_xml_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => true
});
async function GET(context) {
	const includeContent = (siteConfig.feed?.contentMode ?? "full") === "full";
	const blog = await getSortedPosts();
	const feedItems = (await renderFeedEntries(blog, { includeContent })).map((entry) => ({
		title: entry.title,
		pubDate: entry.published,
		description: entry.description,
		link: entry.link,
		...includeContent ? { content: entry.content } : {}
	}));
	return rss({
		title: siteConfig.title,
		description: siteConfig.subtitle || "No description",
		site: context.site ?? "https://firefly.cuteleaf.cn",
		customData: `<templateTheme>Firefly</templateTheme>
		<templateThemeVersion>${package_default.version}</templateThemeVersion>
		<templateThemeUrl>https://github.com/CuteLeaf/Firefly</templateThemeUrl>
		<lastBuildDate>${formatDateI18nWithTime(/* @__PURE__ */ new Date())}</lastBuildDate>`,
		items: feedItems
	});
}
// \0virtual:astro:page:src/pages/rss.xml@_@ts
var page = () => rss_xml_exports;
export { page };
