import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { a as getSortedPosts } from "./content-utils_CpEj-mmJ.mjs";
import { n as buildAtomFeed, r as renderFeedEntries, t as package_default } from "./package_Ci1s5KAt.mjs";
import { t as profileConfig } from "./profileConfig_DjEehLbA.mjs";
import { g as siteConfig } from "./url-utils_CD7rVBVm.mjs";
// src/pages/atom.xml.ts
var atom_xml_exports = /* @__PURE__ */ __exportAll({
	GET: () => GET,
	prerender: () => true
});
async function GET(context) {
	const includeContent = (siteConfig.feed?.contentMode ?? "full") === "full";
	const blog = await getSortedPosts();
	const entries = await renderFeedEntries(blog, { includeContent });
	const site = context.site ?? new URL(siteConfig.site_url);
	const xml = buildAtomFeed({
		site,
		title: siteConfig.title,
		subtitle: siteConfig.subtitle || siteConfig.description || "",
		entries,
		authorName: profileConfig.name,
		generator: `Firefly v${package_default.version}`,
		includeContent
	});
	return new Response(xml, { headers: { "Content-Type": "application/atom+xml; charset=utf-8" } });
}
// \0virtual:astro:page:src/pages/atom.xml@_@ts
var page = () => atom_xml_exports;
export { page };
