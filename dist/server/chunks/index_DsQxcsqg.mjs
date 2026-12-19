import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import "./_astro_assets_DqPSQMY8.mjs";
import { m as $$Icon, t as $$MainGridLayout } from "./MainGridLayout_Dg13dKcl.mjs";
import { d as i18n, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { t as getCategoryList } from "./content-utils_BPKd_5aG.mjs";
// src/pages/categories/index.astro
var categories_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const categories = await getCategoryList();
	const totalPosts = categories.reduce((sum, cat) => sum + cat.count, 0);
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, { "title": i18n(I18nKey.categories) }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="card-base px-8 py-6 mb-4"><div class="text-2xl font-bold text-(--primary) mb-2">${i18n(I18nKey.categories)}</div><p class="text-30 text-sm">${i18n(I18nKey.allCategories)} · ${totalPosts} ${i18n(I18nKey.postsCount)}</p></div><div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">${categories.map((category, index) => renderTemplate`<a${addAttribute(category.url, "href")} class="card-base p-6 flex items-center gap-4 group onload-animation"${addAttribute(`animation-delay: calc(var(--content-delay) + ${index * 50}ms);`, "style")}><div class="shrink-0 w-14 h-14 rounded-full bg-(--primary)/10 group-hover:bg-(--primary)/20 flex items-center justify-center transition-colors">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:folder-open",
		"class": "text-3xl text-(--primary)"
	})}</div><div class="flex-1 min-w-0"><h2 class="text-lg font-bold text-90 truncate group-hover:text-(--primary) transition-colors"${addAttribute(category.name, "title")}>${category.name}</h2><p class="text-sm text-30 mt-1 group-hover:text-(--primary)/60 transition-colors">${category.count} ${i18n(I18nKey.postsCount)}</p></div><div class="shrink-0">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:chevron-right-rounded",
		"class": "text-2xl text-30 group-hover:text-(--primary) transition-colors "
	})}</div></a>`)}</div>${categories.length === 0 && renderTemplate`<div class="card-base px-8 py-12 text-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:folder-off",
		"class": "text-5xl text-30 mx-auto mb-4"
	})}<p class="text-30">${i18n(I18nKey.noData)}</p></div>`}` })}`;
}, "/src/pages/categories/index.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/categories/index.astro";
var $$url = "/categories/";
// \0virtual:astro:page:src/pages/categories/index@_@astro
var page = () => categories_exports;
export { page };
