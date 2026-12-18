import type { APIRoute } from "astro";
import { siteConfig } from "@/config/siteConfig";
import { getSortedPostsList } from "./content-utils";
import { getPostUrlBySlug } from "./url-utils";

// The static adapter uses @astrojs/sitemap. In Node mode, keep the same
// robots.txt URL and list only current, publicly reachable posts.
export const GET: APIRoute = async ({ site }) => {
	const posts = await getSortedPostsList();
	const paths = [
		"/",
		"/about/",
		"/archive/",
		"/categories/",
		"/tags/",
		"/series/",
		"/rss/",
		"/atom/",
	];
	for (const [key, enabled] of Object.entries(siteConfig.pages)) {
		if (enabled) paths.push(`/${key === "mal" ? "myanimelist" : key}/`);
	}
	const lastPage = Math.ceil(posts.length / siteConfig.pagination.postsPerPage);
	for (let i = 2; i <= lastPage; i++) paths.push(`/${i}/`);

	const link = (path: string, modified?: Date) => {
		const href = new URL(path, site ?? siteConfig.site_url).href.replace(
			/&/g,
			"&amp;",
		);
		const lastmod = modified
			? `<lastmod>${modified.toISOString()}</lastmod>`
			: "";
		return `<url><loc>${href}</loc>${lastmod}</url>`;
	};
	const entries = paths.map((path) => link(path));
	for (const post of posts) {
		entries.push(
			link(getPostUrlBySlug(post.id), post.data.updated ?? post.data.published),
		);
	}
	return new Response(
		`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries.join("\n")}\n</urlset>`,
		{ headers: { "Content-Type": "application/xml; charset=utf-8" } },
	);
};
