import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, h as renderComponent, o as templateEnter, s as templateExit } from "./jsx-runtime_14Q5_a5V.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { m as $$Icon, n as $$ImageWrapper, t as $$MainGridLayout } from "./MainGridLayout_IatCUJe0.mjs";
import { x as dynamicConfig } from "./Layout_BCvg6kxo.mjs";
import { a as derived, f as escape_html } from "./index-server_DyYJrtAg.mjs";
import "./ClientPagination_D_qkbOOR.mjs";
import { t as commentConfig } from "./commentConfig_D4eQ88w3.mjs";
import { t as profileConfig } from "./profileConfig_DjEehLbA.mjs";
import "./date-utils_C31trQnE.mjs";
import "@fancyapps/ui";
/* empty css                          */
import { d as i18n, g as siteConfig, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
/* empty css                 */
// src/components/pages/dynamic/DynamicFeed.svelte
function DynamicFeed($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { source, itemsPerPage, showComments, emptyText, noResultsText, loadingText, allYearsText, timezone, memos } = $$props;
		let filtered = [];
		let currentPage = 1;
		derived(() => filtered.slice(0 * itemsPerPage, currentPage * itemsPerPage));
		$$renderer.push(`<!--[0--><div class="page-loading card-base" role="status"><span class="page-loading-spinner" aria-hidden="true"></span> <p>${escape_html(loadingText)}</p></div>`);
		$$renderer.push(`<!--]--> <div class="page-feed"></div> `);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/components/pages/dynamic/DynamicGallery.astro
createAstro("https://blog.GuFengQwQ.top");
var $$DynamicGallery = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DynamicGallery;
	const { sourceId } = Astro.props;
	return renderTemplate`${renderComponent($$result, "dynamic-gallery", "dynamic-gallery", {
		"class": "page-gallery",
		"data-source-id": sourceId,
		"data-view-image": i18n(I18nKey.dynamicViewImage),
		"data-select-image": i18n(I18nKey.dynamicSelectImage),
		"hidden": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-gallery-grid" data-gallery-grid></div><div class="page-gallery-viewer" data-gallery-viewer hidden><div class="page-gallery-toolbar"><button type="button" class="btn-plain page-gallery-action" data-gallery-collapse>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:close-fullscreen-rounded" })}<span>${i18n(I18nKey.dynamicCollapseGallery)}</span></button><button type="button" class="btn-plain page-gallery-action"${addAttribute(`dynamic-${sourceId}`, "data-fancybox")} data-gallery-lightbox data-type="image">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:zoom-in-rounded" })}<span>${i18n(I18nKey.dynamicViewOriginal)}</span></button><span class="page-gallery-counter" data-gallery-counter aria-live="polite"></span></div><div class="page-gallery-stage"><button type="button" class="btn-plain page-gallery-nav page-gallery-prev" data-gallery-prev${addAttribute(i18n(I18nKey.dynamicPreviousImage), "aria-label")}${addAttribute(i18n(I18nKey.dynamicPreviousImage), "title")}>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:chevron-left-rounded" })}</button><img class="page-gallery-main-image" data-gallery-main alt=""><button type="button" class="btn-plain page-gallery-nav page-gallery-next" data-gallery-next${addAttribute(i18n(I18nKey.dynamicNextImage), "aria-label")}${addAttribute(i18n(I18nKey.dynamicNextImage), "title")}>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:chevron-right-rounded" })}</button></div><div class="page-gallery-thumbnails" data-gallery-thumbnails></div></div>` })}`;
}, "/src/components/pages/dynamic/DynamicGallery.astro", void 0);
// src/components/pages/dynamic/DynamicInlineComments.astro
createAstro("https://blog.GuFengQwQ.top");
var $$DynamicInlineComments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$DynamicInlineComments;
	const { src } = Astro.props;
	return renderTemplate`${renderComponent($$result, "dynamic-inline-comments", "dynamic-inline-comments", {
		"class": "page-inline-comments",
		"data-src": src
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<button type="button" class="page-comment-toggle btn-plain" data-comment-toggle>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:chat-bubble-outline-rounded" })}<span>${i18n(I18nKey.comments)}</span>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:expand-more-rounded",
		"class": "page-comment-chevron"
	})}</button><div class="page-comment-panel" data-comment-panel hidden></div>` })}`;
}, "/src/components/pages/dynamic/DynamicInlineComments.astro", void 0);
// src/components/pages/dynamic/DynamicItemTemplate.astro
var $$DynamicItemTemplate = createComponent(($$result, $$props, $$slots) => {
	const profileLabel = i18n(I18nKey.dynamicProfile).replace("{name}", profileConfig.name);
	const profileUrl = url(dynamicConfig.profileUrl || "/about/");
	return renderTemplate`<template data-dynamic-item-template>${templateEnter($$result)}${renderComponent($$result, "dynamic-entry", "dynamic-entry", {
		"class": "page-entry card-base",
		"data-dynamic-entry": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<article><header class="page-entry-header"><a${addAttribute(profileUrl, "href")} class="page-avatar"${addAttribute(profileLabel, "aria-label")}>${renderComponent($$result, "ImageWrapper", $$ImageWrapper, {
		"src": profileConfig.avatar || "",
		"alt": profileConfig.name,
		"widths": [96],
		"sizes": "48px",
		"loading": "lazy",
		"fadeIn": false
	})}</a><div class="page-identity"><a${addAttribute(profileUrl, "href")} class="page-author"${addAttribute(profileLabel, "aria-label")}><strong data-dynamic-author>${profileConfig.name}</strong></a><div class="page-meta"><a class="page-time" data-dynamic-permalink><time data-dynamic-time></time></a><span class="page-location" data-dynamic-location hidden>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:location-on-rounded" })}<span data-dynamic-location-text></span></span></div></div><span class="page-pinned-badge" data-dynamic-pinned hidden>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:push-pin",
		"class": "size-3"
	})}${i18n(I18nKey.pinned)}</span><span class="page-entry-decoration" aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:format-quote-rounded" })}</span></header><div class="page-content custom-md" data-dynamic-content></div>${renderComponent($$result, "DynamicGallery", $$DynamicGallery, { "sourceId": "dynamic-template-content" })}${renderComponent($$result, "DynamicInlineComments", $$DynamicInlineComments, { "src": "" })}</article>` })}${templateExit($$result)}</template>`;
}, "/src/components/pages/dynamic/DynamicItemTemplate.astro", void 0);
// src/pages/dynamic/index.astro
var dynamic_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!siteConfig.pages.dynamic) return Astro.redirect("/404/");
	const title = dynamicConfig.title || i18n(I18nKey.dynamic);
	const description = dynamicConfig.description || i18n(I18nKey.dynamicDescription);
	const itemsPerPage = Math.max(1, dynamicConfig.itemsPerPage ?? 10);
	const showInlineComments = Boolean(dynamicConfig.showComment !== false && commentConfig.type && commentConfig.type !== "none");
	const dataUrl = dynamicConfig.apiUrl?.startsWith("http") ? dynamicConfig.apiUrl : url(dynamicConfig.apiUrl || "/api/dynamic.json");
	const memos = dynamicConfig.memos;
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": title,
		"description": description
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-shell" aria-labelledby="dynamic-page-title"><div><header class="page-header card-base"><div class="page-heading"><div class="page-icon" aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:forum-rounded" })}</div><div><h2 id="dynamic-page-title">${title}</h2>${description && renderTemplate`<p>${description}</p>`}</div></div><div class="page-count"${addAttribute(i18n(I18nKey.dynamic), "aria-label")}>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:dynamic-feed-rounded" })}<strong data-dynamic-page-count>0</strong><span>${i18n(I18nKey.dynamic)}</span></div><div class="page-filter"><label class="page-search">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:search-rounded" })}<input type="search" data-dynamic-search${addAttribute(i18n(I18nKey.dynamicSearch), "placeholder")}></label><label class="page-year-select">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:calendar-month-rounded" })}<select data-year-select${addAttribute(i18n(I18nKey.year), "aria-label")}><option value="all">${i18n(I18nKey.dynamicAllYears)}</option></select>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:arrow-drop-down-rounded" })}</label></div></header>${renderComponent($$result, "DynamicFeed", DynamicFeed, {
		"client:load": true,
		"source": dataUrl,
		"itemsPerPage": itemsPerPage,
		"showComments": showInlineComments,
		"emptyText": i18n(I18nKey.dynamicEmpty),
		"noResultsText": i18n(I18nKey.dynamicNoResults),
		"loadingText": i18n(I18nKey.dynamicLoading),
		"allYearsText": i18n(I18nKey.dynamicAllYears),
		"timezone": siteConfig.timezone || "UTC",
		"memos": memos,
		"client:component-hydration": "load",
		"client:component-path": "@/components/pages/dynamic/DynamicFeed.svelte",
		"client:component-export": "default"
	})}${renderComponent($$result, "DynamicItemTemplate", $$DynamicItemTemplate, {})}</div></section>` })}`;
}, "/src/pages/dynamic/index.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/dynamic/index.astro";
var $$url = "/dynamic/";
// \0virtual:astro:page:src/pages/dynamic/index@_@astro
var page = () => dynamic_exports;
export { page };
