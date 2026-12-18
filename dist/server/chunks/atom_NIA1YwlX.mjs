import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import { c as createAstro } from "./_astro_assets_DqPSQMY8.mjs";
import { C as renderScript } from "./Layout_Ao02DeAD.mjs";
import { m as $$Icon, t as $$MainGridLayout } from "./MainGridLayout_vx8HmLnq.mjs";
import { a as getSortedPosts } from "./content-utils_D-_hHdcq.mjs";
import { r as formatDateToYYYYMMDD } from "./date-utils_C31trQnE.mjs";
import { d as i18n, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
// src/pages/atom.astro
var atom_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Atom,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Atom = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Atom;
	const recentPosts = (await getSortedPosts()).slice(0, 6);
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": i18n(I18nKey.atom),
		"description": i18n(I18nKey.atomDescription)
	}, { "default": async ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="onload-animation"><!-- Atom 标题和介绍 --><div class="card-base rounded-(--radius-large) p-8 mb-6"><div class="text-center"><div class="inline-flex items-center justify-center w-16 h-16 bg-(--primary) rounded-2xl mb-4">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:rss-feed",
		"class": "text-white text-3xl"
	})}</div><div class="text-3xl font-bold text-(--primary) mb-3">${i18n(I18nKey.atom)}</div><p class="text-75 max-w-2xl mx-auto">${i18n(I18nKey.atomSubtitle)}</p></div></div><!-- Atom 链接复制区域 --><div class="card-base rounded-(--radius-large) p-6 mb-6"><div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4"><div class="flex items-center"><div class="w-12 h-12 bg-(--primary) rounded-xl flex items-center justify-center mr-4">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:link",
		"class": "text-white text-xl"
	})}</div><div><h3 class="font-semibold text-90 mb-1">${i18n(I18nKey.atomLink)}</h3><p class="text-sm text-75">${i18n(I18nKey.atomCopyToReader)}</p></div></div><div class="flex flex-col sm:flex-row items-stretch sm:items-center gap-3"><code class="bg-(--card-bg) px-3 py-2 rounded-lg text-sm font-mono text-75 border border-(--line-divider) break-all">${Astro.site}atom.xml</code><button id="copy-atom-btn" class="px-4 py-2 bg-(--primary) text-white rounded-lg hover:opacity-80 transition-all duration-200 font-medium text-sm whitespace-nowrap"${addAttribute(`${Astro.site}atom.xml`, "data-url")}${addAttribute(i18n(I18nKey.atomCopied), "data-copied-text")}${addAttribute(i18n(I18nKey.rssCopyFailed), "data-failed-text")}>${i18n(I18nKey.rssCopyLink)}</button></div></div></div><!-- 最新文章预览 --><div class="card-base rounded-(--radius-large) p-6 mb-6"><h2 class="text-xl font-bold text-90 mb-4 flex items-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:article",
		"class": "mr-2 text-(--primary)"
	})}${i18n(I18nKey.rssLatestPosts)}</h2><div class="space-y-4">${recentPosts.map((post) => renderTemplate`<article class="bg-(--card-bg) rounded-xl p-4 border border-(--line-divider) hover:border-(--primary) transition-all duration-300"><h3 class="text-lg font-semibold text-90 mb-2 hover:text-(--primary) transition-colors"><a${addAttribute(`/posts/${post.id}/`, "href")} class="hover:underline">${post.data.title}</a></h3>${post.data.description && renderTemplate`<p class="text-75 mb-3 line-clamp-2">${post.data.description}</p>`}<div class="flex items-center gap-4 text-sm text-60"><time${addAttribute(post.data.published.toISOString(), "datetime")} class="text-75">${formatDateToYYYYMMDD(post.data.published)}</time></div></article>`)}</div></div></div>${renderScript($$result, "/src/pages/atom.astro?astro&type=script&index=0&lang.ts")}` })}`;
}, "/src/pages/atom.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/atom.astro";
var $$url = "/atom/";
// \0virtual:astro:page:src/pages/atom@_@astro
var page = () => atom_exports;
export { page };
