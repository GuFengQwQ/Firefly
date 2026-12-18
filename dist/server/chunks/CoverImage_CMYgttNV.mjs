import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { C as renderScript } from "./Layout_C6GBrRi9.mjs";
import { l as shouldAddNoReferrer, n as $$ImageWrapper, o as getImageFormats, p as coverImageConfig, r as getLqipProps, s as getImageQuality } from "./MainGridLayout_Cbt9krqB.mjs";
import { u as url } from "./url-utils_CD7rVBVm.mjs";
// src/components/common/CoverImage.astro
createAstro("https://blog.GuFengQwQ.top");
var $$CoverImage = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$CoverImage;
	const { id, src, alt, position = "center", basePath = "/", preview = false, layout = "constrained", formats = getImageFormats(), loading = "lazy", apiUrls = [], naturalHeight = false } = Astro.props;
	const configQuality = getImageQuality();
	const className = Astro.props.class;
	const isLocal = !(src.startsWith("/") || src.startsWith("http") || src.startsWith("https") || src.startsWith("data:"));
	const isPublic = src.startsWith("/");
	const imageClass = "w-full h-full object-cover opacity-0 transition-opacity duration-500 ease-out";
	const imageStyle = `object-position: ${position};`;
	const lqipProps = isLocal ? getLqipProps(src, basePath) : isPublic ? getLqipProps(src, basePath, true) : getLqipProps(src);
	const widths = [828];
	const sizes = preview ? "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 320px" : "(max-width: 768px) 100vw, 828px";
	const quality = configQuality;
	const showLoading = coverImageConfig.showLoading ?? true;
	const remoteReferrerPolicy = !isLocal && shouldAddNoReferrer(isPublic ? url(src) : src) ? "no-referrer" : void 0;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute(id, "id")}${addAttribute([className, "cover-image-container overflow-hidden relative"], "class:list")}${addAttribute(showLoading ? "true" : "false", "data-loading")}${addAttribute(apiUrls.length > 0 ? JSON.stringify(apiUrls) : void 0, "data-api-urls")}${addAttribute(naturalHeight ? "true" : void 0, "data-natural-height")} data-astro-cid-q3lybnyu><!-- LQIP 渐变占位 --><div class="lqip-placeholder absolute inset-0 pointer-events-none"${addAttribute(lqipProps.style, "style")} aria-hidden="true" data-astro-cid-q3lybnyu></div><!-- 加载动画 -->${showLoading && renderTemplate`<div class="loading-spinner absolute inset-0 flex items-center justify-center z-10" style="background-color: var(--card-bg);" data-astro-cid-q3lybnyu><div class="spinner" data-astro-cid-q3lybnyu></div></div>`}<!-- 错误提示 --><div class="error-message absolute inset-0 items-center justify-center z-20 hidden pointer-events-none" data-astro-cid-q3lybnyu><span class="text-white text-sm px-3 py-1 rounded-sm bg-black/50" data-astro-cid-q3lybnyu>Image API Error</span></div><!-- 本地图片 -->${isLocal && renderTemplate`${renderComponent($$result, "ImageWrapper", $$ImageWrapper, {
		"src": src,
		"basePath": basePath,
		"alt": alt || "",
		"class": "w-full h-full",
		"position": position,
		"loading": loading,
		"formats": formats,
		"quality": quality,
		"layout": layout,
		"width": 828,
		"widths": widths,
		"sizes": sizes,
		"dataCoverImg": true,
		"showLqip": false,
		"showOverlay": false,
		"data-astro-cid-q3lybnyu": true
	})}`}<!-- 远程图片 -->${!isLocal && renderTemplate`<img${addAttribute(isPublic ? url(src) : src, "src")}${addAttribute(alt || "", "alt")}${addAttribute(imageClass, "class")}${addAttribute(imageStyle, "style")}${addAttribute(loading, "loading")} decoding="async" data-cover-img data-remote="true"${addAttribute(remoteReferrerPolicy, "referrerpolicy")} data-astro-cid-q3lybnyu>`}</div>${renderScript($$result, "/src/components/common/CoverImage.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/common/CoverImage.astro", void 0);
export { $$CoverImage as t };
