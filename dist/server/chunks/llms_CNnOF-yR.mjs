import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { d as i18n, g as siteConfig, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { a as getSortedPosts } from "./content-utils_92NJDBiJ.mjs";
// src/pages/llms.txt.ts
var llms_txt_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => true
});
var RECENT_POSTS_COUNT = 20;
var KEY_PAGES = [
	{
		labelKey: I18nKey.home,
		path: "/"
	},
	{
		labelKey: I18nKey.archive,
		path: "/archive/"
	},
	{
		labelKey: I18nKey.about,
		path: "/about/"
	},
	{
		labelKey: I18nKey.friends,
		path: "/friends/",
		descKey: I18nKey.friendsDescription,
		pageKey: "friends"
	},
	{
		labelKey: I18nKey.guestbook,
		path: "/guestbook/",
		descKey: I18nKey.guestbookDescription,
		pageKey: "guestbook"
	},
	{
		labelKey: I18nKey.dynamic,
		path: "/dynamic/",
		descKey: I18nKey.dynamicDescription,
		pageKey: "dynamic"
	},
	{
		labelKey: I18nKey.projects,
		path: "/projects/",
		descKey: I18nKey.projectsDescription,
		pageKey: "projects"
	},
	{
		labelKey: I18nKey.gallery,
		path: "/gallery/",
		descKey: I18nKey.galleryDescription,
		pageKey: "gallery"
	},
	{
		labelKey: I18nKey.booknav,
		path: "/booknav/",
		descKey: I18nKey.booknavDescription,
		pageKey: "booknav"
	},
	{
		labelKey: I18nKey.bilibili,
		path: "/bilibili/",
		descKey: I18nKey.bilibiliSubtitle,
		pageKey: "bilibili"
	},
	{
		labelKey: I18nKey.bangumi,
		path: "/bangumi/",
		descKey: I18nKey.bangumiSubtitle,
		pageKey: "bangumi"
	},
	{
		labelKey: I18nKey.vndb,
		path: "/vndb/",
		descKey: I18nKey.vndbSubtitle,
		pageKey: "vndb"
	},
	{
		labelKey: I18nKey.mal,
		path: "/myanimelist/",
		descKey: I18nKey.malSubtitle,
		pageKey: "mal"
	},
	{
		labelKey: I18nKey.sponsor,
		path: "/sponsor/",
		descKey: I18nKey.sponsorDescription,
		pageKey: "sponsor"
	}
];
var GET = async ({ site }) => {
	const base = site ?? new URL(siteConfig.site_url);
	const abs = (path) => new URL(url(path), base).href;
	const enabledPages = KEY_PAGES.filter((pageEntry) => !pageEntry.pageKey || siteConfig.pages[pageEntry.pageKey]);
	const recentPosts = (await getSortedPosts()).slice(0, RECENT_POSTS_COUNT);
	const lines = [
		`# ${siteConfig.title}`,
		`> ${siteConfig.description || siteConfig.subtitle || ""}`,
		"",
		"## Key Pages"
	];
	for (const pageEntry of enabledPages) {
		const label = i18n(pageEntry.labelKey);
		const link = abs(pageEntry.path);
		const desc = pageEntry.descKey ? i18n(pageEntry.descKey) : "";
		lines.push(desc ? `- [${label}](${link}): ${desc}` : `- [${label}](${link})`);
	}
	lines.push("", "## Recent Posts");
	for (const post of recentPosts) {
		const link = abs(url(`/posts/${post.id}/`));
		const desc = post.data.description || "";
		lines.push(desc ? `- [${post.data.title}](${link}): ${desc}` : `- [${post.data.title}](${link})`);
	}
	const body = `${lines.join("\n")}\n`;
	return new Response(`﻿${body}`, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
// \0virtual:astro:page:src/pages/llms.txt@_@ts
var page = () => llms_txt_exports;
export { page };
