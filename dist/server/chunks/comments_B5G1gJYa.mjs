import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import { c as createAstro } from "./_astro_assets_DqPSQMY8.mjs";
import { t as $$Index } from "./comment_NWqYUWLL.mjs";
import { g as siteConfig } from "./url-utils_CD7rVBVm.mjs";
import { t as commentConfig } from "./commentConfig_D4eQ88w3.mjs";
import { C as renderScript, t as $$Layout, x as dynamicConfig } from "./Layout_Ao02DeAD.mjs";
// src/pages/dynamic/comments.astro
var comments_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Comments,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Comments = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Comments;
	if (!siteConfig.pages.dynamic || dynamicConfig.showComment === false || !commentConfig.type || commentConfig.type === "none") return Astro.redirect("/404/");
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, { "title": "" }, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<main class="page-comment-embed">${renderComponent($$result, "Comment", $$Index, { "customPath": "/dynamic/" })}</main>` })}${renderScript($$result, "/src/pages/dynamic/comments.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/pages/dynamic/comments.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/dynamic/comments.astro";
var $$url = "/dynamic/comments/";
// \0virtual:astro:page:src/pages/dynamic/comments@_@astro
var page = () => comments_exports;
export { page };
