import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { d as render, u as getEntry } from "./content-utils_D81CZzKY.mjs";
import { t as $$Index } from "./comment_CyL-PB1M.mjs";
import { t as $$Markdown } from "./Markdown_CsPDibN9.mjs";
import { m as $$Icon, t as $$MainGridLayout } from "./MainGridLayout_Cbt9krqB.mjs";
import { d as i18n, g as siteConfig, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
/* empty css                 */
// src/pages/guestbook.astro
var guestbook_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Guestbook,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Guestbook = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Guestbook;
	if (!siteConfig.pages.guestbook) return Astro.redirect("/404/");
	const guestbookPost = await getEntry("spec", "guestbook");
	if (!guestbookPost) throw new Error("guestbook page content not found");
	const { Content } = await render(guestbookPost);
	const title = i18n(I18nKey.guestbook);
	const description = i18n(I18nKey.guestbookDescription);
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": title,
		"description": description
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex w-full rounded-(--radius-large) overflow-hidden relative min-h-32"><div class="card-base z-10 px-9 py-6 relative w-full"><!-- 页面标题和描述 --><div class="mb-8"><div class="page-heading"><div class="page-icon" aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:chat" })}</div><div><h2>${title}</h2>${description && renderTemplate`<p>${description}</p>`}</div></div></div>${renderComponent($$result, "Markdown", $$Markdown, { "class": "mt-2" }, { "default": ($$result) => renderTemplate`${renderComponent($$result, "Content", Content, {})}` })}</div></div><div class="mt-4">${renderTemplate`${renderComponent($$result, "Comment", $$Index, {
		"post": guestbookPost,
		"customPath": "/guestbook/"
	})}`}</div>` })}`;
}, "/src/pages/guestbook.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/guestbook.astro";
var $$url = "/guestbook/";
// \0virtual:astro:page:src/pages/guestbook@_@astro
var page = () => guestbook_exports;
export { page };
