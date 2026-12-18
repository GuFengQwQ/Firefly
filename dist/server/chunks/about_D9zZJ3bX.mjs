import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, F as unescapeHTML, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { d as render, u as getEntry } from "./content-utils_CXO_axdB.mjs";
import { t as $$Markdown } from "./Markdown_CsPDibN9.mjs";
import { t as profileConfig } from "./profileConfig_DjEehLbA.mjs";
import { d as i18n, g as siteConfig, t as getCanonicalUrl, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { t as $$MainGridLayout } from "./MainGridLayout_Ci5kpcrA.mjs";
import { i as buildProfilePage, s as getAuthorAvatarUrl } from "./Layout_C6GBrRi9.mjs";
// src/pages/about.astro
var about_exports = /* @__PURE__ */ __exportAll({
	default: () => $$About,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$About = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$About;
	const aboutPost = await getEntry("spec", "about");
	if (!aboutPost) throw new Error("About page content not found");
	const { Content } = await render(aboutPost);
	const avatarUrl = await getAuthorAvatarUrl();
	const jsonLd = buildProfilePage({
		site: siteConfig.site_url,
		profileConfig,
		authorUrl: getCanonicalUrl(Astro.url),
		avatarUrl,
		description: profileConfig.bio
	});
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"hideCategoryBar": true,
		"title": i18n(I18nKey.about),
		"description": i18n(I18nKey.about)
	}, {
		"default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex w-full rounded-(--radius-large) overflow-hidden relative min-h-32"><div class="card-base z-10 px-9 py-6 relative w-full ">${renderComponent($$result, "Markdown", $$Markdown, { "class": "mt-2 [&_h1]:text-(--theme-accent)" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Content", Content, {})}` })}</div></div>`,
		"head": ($$result) => renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(jsonLd).replace(/</g, "\\u003c"))}<\/script>`
	})}`;
}, "/src/pages/about.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/about.astro";
var $$url = "/about/";
// \0virtual:astro:page:src/pages/about@_@astro
var page = () => about_exports;
export { page };
