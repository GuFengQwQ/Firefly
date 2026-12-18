import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, _ as Fragment, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { m as $$Icon } from "./MainGridLayout_B3-DU3f-.mjs";
import { d as i18n, n as getCategoryUrl, o as getTagUrl, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { t as commentConfig } from "./commentConfig_D4eQ88w3.mjs";
import { r as formatDateToYYYYMMDD } from "./date-utils_C31trQnE.mjs";
// src/components/layout/PostMeta.astro
createAstro("https://blog.GuFengQwQ.top");
var $$PostMeta = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$PostMeta;
	const { published, updated, category, tags, hideUpdateDate, hideTagsForMobile, isHome, className = "", id, showPublished = true, showCategory = true, showTags = true, maxTags, showNoTags = true, customPath, pinned, words, minutes, showWords = false, showReadingTime = false, password, variant = "default" } = Astro.props;
	const path = customPath || (id ? `/posts/${id}` : "");
	const visibleTags = typeof maxTags === "number" ? tags?.slice(0, maxTags) : tags;
	return renderTemplate`${maybeRenderHead($$result)}<div${addAttribute([
		"post-meta-root flex flex-wrap items-center gap-4 gap-x-4 gap-y-2",
		{
			"text-neutral-500 dark:text-neutral-400": variant === "default",
			"post-meta-cover text-white/90": variant === "cover"
		},
		className
	], "class:list")} data-astro-cid-g5no53fi>${pinned && renderTemplate`<div class="pinned-btn flex items-center gap-1 bg-(--btn-regular-bg) text-(--btn-content) rounded-md px-2 py-1.5 font-bold" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:pinboard",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}<span class="text-sm" data-astro-cid-g5no53fi>${i18n(I18nKey.pinned)}</span></div>`}${showPublished && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:calendar-today-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium" data-astro-cid-g5no53fi>${formatDateToYYYYMMDD(published)}</span></div>`}${showPublished && !hideUpdateDate && updated && updated.getTime() !== published.getTime() && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:edit-calendar-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium" data-astro-cid-g5no53fi>${formatDateToYYYYMMDD(updated)}</span></div>`}${showCategory && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:book-2-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><div class="flex flex-row flex-nowrap items-center" data-astro-cid-g5no53fi><a${addAttribute(getCategoryUrl(category || ""), "href")}${addAttribute(`View all posts in the ${category || i18n(I18nKey.uncategorized)} category`, "aria-label")} class="link-lg transition text-50 text-sm font-medium
              hover:text-(--primary) dark:hover:text-(--primary) whitespace-nowrap" data-astro-cid-g5no53fi>${category || i18n(I18nKey.uncategorized)}</a></div></div>`}${showTags && renderTemplate`<div${addAttribute(["post-meta-tags items-center", {
		flex: !hideTagsForMobile,
		"hidden md:flex": hideTagsForMobile
	}], "class:list")} data-astro-cid-g5no53fi><div class="flex flex-row flex-wrap items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:tag-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div>${visibleTags && visibleTags.length > 0 && visibleTags.map((tag, i) => renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div${addAttribute([{ hidden: i === 0 }, "meta-divider mx-1.5 text-(--meta-divider) text-sm"], "class:list")} data-astro-cid-g5no53fi>/</div><a${addAttribute(getTagUrl(tag), "href")}${addAttribute(`View all posts with the ${tag.trim()} tag`, "aria-label")} class="link-lg transition text-50 text-sm font-medium
                    hover:text-(--primary) dark:hover:text-(--primary) whitespace-nowrap" data-astro-cid-g5no53fi>${tag.trim()}</a>` })}`)}${showNoTags && !(visibleTags && visibleTags.length > 0) && renderTemplate`<div class="transition text-50 text-sm font-medium" data-astro-cid-g5no53fi>${i18n(I18nKey.noTags)}</div>`}</div></div>`}${!isHome && commentConfig.type === "twikoo" && commentConfig.twikoo?.visitorCount && id && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:visibility-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium mr-1" data-astro-cid-g5no53fi>${i18n(I18nKey.pageViews)}</span><span class="text-50 text-sm font-medium" id="twikoo_visitors" data-astro-cid-g5no53fi>${i18n(I18nKey.pageViewsLoading)}</span></div>`}${!isHome && commentConfig.type === "waline" && commentConfig.waline?.visitorCount && id && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:visibility-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium mr-1" data-astro-cid-g5no53fi>${i18n(I18nKey.pageViews)}</span><span class="text-50 text-sm font-medium waline-pageview-count"${addAttribute(path, "data-path")} data-astro-cid-g5no53fi>${i18n(I18nKey.pageViewsLoading)}</span></div>`}${!isHome && commentConfig.type === "artalk" && commentConfig.artalk?.visitorCount && id && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:visibility-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium mr-1" data-astro-cid-g5no53fi>${i18n(I18nKey.pageViews)}</span><span class="text-50 text-sm font-medium artalk-pv-count"${addAttribute(path, "data-path")} data-astro-cid-g5no53fi>${i18n(I18nKey.pageViewsLoading)}</span></div>`}${showWords && typeof words === "number" && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:notes-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium" data-astro-cid-g5no53fi>${words} ${i18n(words === 1 ? I18nKey.wordCount : I18nKey.wordsCount)}</span></div>`}${showReadingTime && typeof minutes === "number" && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:schedule-outline-rounded",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium" data-astro-cid-g5no53fi>${minutes} ${i18n(minutes === 1 ? I18nKey.minuteCount : I18nKey.minutesCount)}</span></div>`}${password && renderTemplate`<div class="flex items-center" data-astro-cid-g5no53fi><div class="meta-icon" data-astro-cid-g5no53fi>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:lock-outline",
		"class": "text-xl",
		"data-astro-cid-g5no53fi": true
	})}</div><span class="text-50 text-sm font-medium" data-astro-cid-g5no53fi>${i18n(I18nKey.postEncrypted)}</span></div>`}</div>`;
}, "/src/components/layout/PostMeta.astro", void 0);
export { $$PostMeta as t };
