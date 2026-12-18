import { E as maybeRenderHead, M as addAttribute, S as renderSlot, T as renderTemplate } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
/* empty css                          */
// src/components/common/Markdown.astro
createAstro("https://blog.GuFengQwQ.top");
var $$Markdown = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Markdown;
	const className = Astro.props.class;
	return renderTemplate`${maybeRenderHead($$result)}<div data-pagefind-body${addAttribute(`prose dark:prose-invert prose-base max-w-none! custom-md ${className}`, "class")}>${renderSlot($$result, $$slots["default"])}</div>`;
}, "/src/components/common/Markdown.astro", void 0);
export { $$Markdown as t };
