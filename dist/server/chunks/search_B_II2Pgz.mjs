import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import "./_astro_assets_DqPSQMY8.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import { f as escape_html, i as bind_props, l as html, o as ensure_array_like, p as fallback, u as attr } from "./index-server_DyYJrtAg.mjs";
import { d as i18n, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { d as Icon, t as $$MainGridLayout } from "./MainGridLayout_CS551xuf.mjs";
// src/components/pages/AdvancedSearch.svelte
function AdvancedSearch($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let title = fallback($$props["title"], () => i18n(I18nKey.search), true);
		let description = fallback($$props["description"], "");
		let keyword = "";
		let results = [];
		let isSearching = false;
		let total = 0;
		url("/"), url("/");
		$$renderer.push(`<div class="card-base px-6 py-6 md:px-9 md:py-6 mb-4 rounded-(--radius-large)"><div class="mb-4"><div class="flex items-center gap-3 mb-3"><div class="h-8 w-8 rounded-lg bg-(--primary) flex items-center justify-center text-white dark:text-black/70">`);
		Icon($$renderer, {
			icon: "material-symbols:search",
			class: "text-[1.5rem]"
		});
		$$renderer.push(`<!----></div> <div class="text-3xl font-bold text-90">${escape_html(title)}</div></div> `);
		if (description) $$renderer.push(`<!--[0--><p class="text-base text-50 leading-relaxed">${escape_html(description)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div> <div class="relative flex"><div class="relative flex-1"><div class="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">`);
		Icon($$renderer, {
			icon: "material-symbols:search",
			class: "text-2xl text-50"
		});
		$$renderer.push(`<!----></div> <input type="text" class="block w-full p-4 pl-10 text-sm bg-transparent border border-black/10 dark:border-white/10 rounded-lg focus:ring-2 focus:ring-(--primary) focus:border-(--primary) hover:border-black/20 dark:hover:border-white/20 text-75 placeholder:opacity-50 transition-colors outline-hidden"${attr("placeholder", i18n(I18nKey.search))}${attr("maxlength", 120)}${attr("value", keyword)}/></div></div></div> <div class="grid grid-cols-1 gap-4"><div>`);
		if (results.length > 0) {
			$$renderer.push(`<!--[1--><div class="space-y-4"><!--[-->`);
			const each_array = ensure_array_like(results);
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let result = each_array[$$index];
				$$renderer.push(`<div class="card-base p-6 block rounded-(--radius-large)"><a${attr("href", result.url)} class="block group"><h5 class="mb-2 text-2xl font-bold tracking-tight text-90 group-hover:text-(--primary) transition-colors">${html(result.meta.title)}</h5> <p class="font-normal text-75">${html(result.excerpt)}</p></a></div>`);
			}
			$$renderer.push(`<!--]--></div> `);
			if (results.length < total) $$renderer.push(`<!--[0--><button class="btn-plain w-full rounded-xl mt-4 py-3 font-bold"${attr("disabled", isSearching, true)}>${escape_html(i18n(I18nKey.searchViewMore).replace("{count}", String(total - results.length)))}</button>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push(`<!--[-1--><div class="card-base p-10 text-center text-50 rounded-(--radius-large)">${escape_html(i18n(I18nKey.searchTypeSomething))}</div>`);
		$$renderer.push(`<!--]--></div></div>`);
		bind_props($$props, {
			title,
			description
		});
	});
}
// src/pages/search.astro
var search_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Search,
	file: () => $$file,
	url: () => $$url
});
var $$Search = createComponent(($$result, $$props, $$slots) => {
	const title = i18n(I18nKey.search);
	const description = "";
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": title,
		"description": description
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="min-h-[80vh]">${renderComponent($$result, "AdvancedSearch", AdvancedSearch, {
		"client:load": true,
		"title": title,
		"description": description,
		"client:component-hydration": "load",
		"client:component-path": "@components/pages/AdvancedSearch.svelte",
		"client:component-export": "default"
	})}</div>` })}${false}`;
}, "/src/pages/search.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/search.astro";
var $$url = "/search/";
// \0virtual:astro:page:src/pages/search@_@astro
var page = () => search_exports;
export { page };
