import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, T as renderTemplate, _ as Fragment, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { m as $$Icon, t as $$MainGridLayout } from "./MainGridLayout_HrZHRLSs.mjs";
import { a as derived, c as stringify, f as escape_html, o as ensure_array_like, t as attr_class, u as attr } from "./index-server_DyYJrtAg.mjs";
import { t as GridSkeleton } from "./GridSkeleton__lp81JZE.mjs";
import { t as TabNav } from "./media-grid_DIyhpEJz.mjs";
import { d as i18n, g as siteConfig, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { n as filterNsfw, r as isBangumiNsfw, t as FilterControls } from "./FilterControls_Uv84lXPf.mjs";
import { t as ClientPagination } from "./ClientPagination_D_qkbOOR.mjs";
/* empty css                 */
import { t as formatDateI18n } from "./date-utils_C31trQnE.mjs";
// src/components/pages/bangumi/Card.svelte
function Card($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { item, loadImage = false, subjectBaseUrl = "https://bangumi.one/subject/", nsfw = "off" } = $$props;
		const STATUS_COLORS = {
			1: "bg-blue-500",
			2: "bg-green-500",
			3: "bg-yellow-500",
			4: "bg-orange-500",
			5: "bg-red-500"
		};
		function getStatusText(type) {
			const subjectType = item.subject?.type;
			switch (type) {
				case 1:
					if (subjectType === 1) return i18n(I18nKey.bangumiStatusBookWish);
					if (subjectType === 3) return i18n(I18nKey.bangumiStatusMusicWish);
					if (subjectType === 4) return i18n(I18nKey.bangumiStatusGameWish);
					return i18n(I18nKey.bangumiStatusWish);
				case 2:
					if (subjectType === 1) return i18n(I18nKey.bangumiStatusBookRead);
					if (subjectType === 3) return i18n(I18nKey.bangumiStatusMusicListened);
					if (subjectType === 4) return i18n(I18nKey.bangumiStatusGamePlayed);
					return i18n(I18nKey.bangumiStatusWatched);
				case 3:
					if (subjectType === 1) return i18n(I18nKey.bangumiStatusBookReading);
					if (subjectType === 3) return i18n(I18nKey.bangumiStatusMusicListening);
					if (subjectType === 4) return i18n(I18nKey.bangumiStatusGamePlaying);
					return i18n(I18nKey.bangumiStatusWatching);
				case 4: return i18n(I18nKey.bangumiStatusOnHold);
				case 5: return i18n(I18nKey.bangumiStatusDropped);
				default: return i18n(I18nKey.bangumiStatusUnknown);
			}
		}
		const tags = derived(() => item.tags && item.tags.length > 0 ? item.tags : (item.subject?.tags || []).map((t) => t.name).slice(0, 5));
		const visibleTags = derived(() => tags().slice(0, 2));
		const hiddenTagCount = derived(() => Math.max(tags().length - visibleTags().length, 0));
		const images = derived(() => item.subject?.images);
		derived(() => images() ? [
			images().medium,
			images().common,
			images().small,
			images().large
		].filter(Boolean) : []);
		const title = derived(() => item.subject?.name_cn || item.subject?.name || "");
		const year = derived(() => item.subject?.date ? item.subject.date.substring(0, 4) : "");
		const statusColor = derived(() => STATUS_COLORS[item.type] || "bg-gray-500");
		const score = derived(() => item.subject?.score || 0);
		derived(() => nsfw === "blur" && isBangumiNsfw(item));
		$$renderer.push(`<a${attr("href", `${stringify(subjectBaseUrl)}${stringify(item.subject?.id)}`)} target="_blank" rel="noopener noreferrer nofollow" class="group relative overflow-hidden rounded-xl transition-all duration-300 hover:shadow-lg hover:scale-[1.02] block"><div class="aspect-2/3 relative overflow-hidden">`);
		$$renderer.push(`<!--[-1--><div class="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center"><div class="text-gray-400 text-4xl">📖</div></div>`);
		$$renderer.push(`<!--]--> <div${attr_class(`absolute top-2 left-2 px-2 py-1 rounded-full text-xs text-white font-medium ${stringify(statusColor())}`, "svelte-tojcup")}>${escape_html(getStatusText(item.type))}</div> `);
		if (score()) $$renderer.push(`<!--[0--><div class="absolute top-2 right-2 px-2 py-1 rounded-full text-xs text-white font-medium bg-black/50 backdrop-blur-sm flex items-center gap-1"><span class="text-yellow-400">⭐</span> ${escape_html(score())}</div>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <div class="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent"></div> <div class="absolute bottom-0 left-0 right-0 p-3"><h3 class="font-bold text-sm text-white line-clamp-2 drop-shadow-lg svelte-tojcup">${escape_html(title())}</h3> `);
		if (year()) $$renderer.push(`<!--[0--><p class="text-xs text-white/60 mt-1">${escape_html(year())}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (item.comment) $$renderer.push(`<!--[0--><p class="text-xs text-white/75 line-clamp-1 mt-1 leading-relaxed svelte-tojcup"${attr("title", item.comment)}>${escape_html(item.comment)}</p>`);
		else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> `);
		if (visibleTags().length > 0) {
			$$renderer.push(`<!--[0--><div class="flex flex-wrap gap-1 mt-1.5"><!--[-->`);
			const each_array = ensure_array_like(visibleTags());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let tag = each_array[$$index];
				$$renderer.push(`<span class="text-[0.6rem] px-1.5 py-0.5 rounded bg-white/20 text-white/90 backdrop-blur-sm">${escape_html(tag)}</span>`);
			}
			$$renderer.push(`<!--]--> `);
			if (hiddenTagCount() > 0) $$renderer.push(`<!--[0--><span class="text-[0.6rem] px-1.5 py-0.5 rounded bg-white/20 text-white/60 backdrop-blur-sm">+${escape_html(hiddenTagCount())}</span>`);
			else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--></div></div></a>`);
	});
}
// src/components/pages/bangumi/BangumiSection.svelte
function BangumiSection($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { sectionId, items, isActive, itemsPerPage = 24, subjectBaseUrl, nsfw = "off" } = $$props;
		const STATUS_MAP = {
			1: "wish",
			2: "collect",
			3: "doing",
			4: "on_hold",
			5: "dropped"
		};
		const isGame = derived(() => sectionId === "game");
		const isBook = derived(() => sectionId === "book");
		const isMusic = derived(() => sectionId === "music");
		function getFilterLabel(type) {
			if (isGame()) switch (type) {
				case "collect": return i18n(I18nKey.bangumiFilterGamePlayed);
				case "doing": return i18n(I18nKey.bangumiFilterGamePlaying);
				case "wish": return i18n(I18nKey.bangumiFilterGameWish);
			}
			if (isBook()) switch (type) {
				case "collect": return i18n(I18nKey.bangumiFilterBookRead);
				case "doing": return i18n(I18nKey.bangumiFilterBookReading);
				case "wish": return i18n(I18nKey.bangumiFilterBookWish);
			}
			if (isMusic()) switch (type) {
				case "collect": return i18n(I18nKey.bangumiFilterMusicListened);
				case "doing": return i18n(I18nKey.bangumiFilterMusicListening);
				case "wish": return i18n(I18nKey.bangumiFilterMusicWish);
			}
			switch (type) {
				case "collect": return i18n(I18nKey.bangumiFilterWatched);
				case "doing": return i18n(I18nKey.bangumiFilterWatching);
				case "wish": return i18n(I18nKey.bangumiFilterWish);
			}
		}
		const safeItems = derived(() => filterNsfw(items, nsfw, isBangumiNsfw));
		const statusCounts = derived(() => () => {
			const counts = {};
			for (const item of safeItems()) {
				const status = STATUS_MAP[item.type] || "unknown";
				counts[status] = (counts[status] || 0) + 1;
			}
			return counts;
		});
		const filters = derived(() => () => {
			const counts = statusCounts()();
			return [
				{
					value: "all",
					label: i18n(I18nKey.bangumiFilterAll),
					count: safeItems().length
				},
				{
					value: "collect",
					label: getFilterLabel("collect"),
					count: counts.collect || 0
				},
				{
					value: "doing",
					label: getFilterLabel("doing"),
					count: counts.doing || 0
				},
				{
					value: "wish",
					label: getFilterLabel("wish"),
					count: counts.wish || 0
				},
				{
					value: "on_hold",
					label: i18n(I18nKey.bangumiFilterOnHold),
					count: counts.on_hold || 0
				},
				{
					value: "dropped",
					label: i18n(I18nKey.bangumiFilterDropped),
					count: counts.dropped || 0
				}
			].filter((f) => f.value === "all" || f.count > 0);
		});
		let activeFilter = "all";
		let currentPage = 1;
		const filteredItems = derived(() => activeFilter === "all" ? safeItems() : safeItems().filter((item) => (STATUS_MAP[item.type] || "unknown") === activeFilter));
		const totalPages = derived(() => Math.max(1, Math.ceil(filteredItems().length / itemsPerPage)));
		const pagedItems = derived(() => filteredItems().slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage));
		function handleFilterChange(filter) {
			activeFilter = filter;
			currentPage = 1;
		}
		function goToPage(page) {
			if (page >= 1 && page <= totalPages()) currentPage = page;
		}
		$$renderer.push(`<div${attr_class("media-section", void 0, { "hidden": !isActive })}${attr("data-section", sectionId)}>`);
		if (safeItems().length > 0) {
			$$renderer.push("<!--[0-->");
			FilterControls($$renderer, {
				filters: filters()(),
				activeFilter,
				onFilterChange: handleFilterChange
			});
			$$renderer.push(`<!----> <div class="media-grid grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3"><!--[-->`);
			const each_array = ensure_array_like(pagedItems());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let item = each_array[$$index];
				$$renderer.push(`<div class="media-item"${attr("data-item-section", sectionId)}${attr("data-item-status", STATUS_MAP[item.type] || "unknown")}>`);
				Card($$renderer, {
					item,
					loadImage: isActive,
					subjectBaseUrl,
					nsfw
				});
				$$renderer.push(`<!----></div>`);
			}
			$$renderer.push(`<!--]--></div> `);
			ClientPagination($$renderer, {
				totalItems: filteredItems().length,
				itemsPerPage,
				currentPage,
				onPageChange: goToPage
			});
			$$renderer.push(`<!---->`);
		} else $$renderer.push(`<!--[-1--><div class="text-center py-12"><h3 class="text-xl font-medium text-gray-600 dark:text-gray-400 mb-2">${escape_html(i18n(I18nKey.bangumiNoData))}</h3> <p class="text-gray-500 dark:text-gray-500">${escape_html(i18n(I18nKey.bangumiNoDataDescription))}</p></div>`);
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/components/pages/bangumi/BangumiGrid.svelte
function BangumiGrid($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { tabs: staticTabs, initialActiveTab, bangumiData: staticData, subjectBaseUrl, fetchConfig, nsfw } = $$props;
		const nsfwMode = derived(() => nsfw ?? fetchConfig?.nsfw ?? "off");
		const isDynamic = derived(() => !!fetchConfig);
		let activeTab = "";
		let fetchLoading = false;
		const loading = derived(() => isDynamic() && fetchLoading);
		let error = false;
		let dynamicTabs = [];
		let dynamicData = {};
		const tabs = derived(() => staticTabs || dynamicTabs);
		const bangumiData = derived(() => staticData || dynamicData);
		i18n(I18nKey.bangumiCategoryBook), i18n(I18nKey.bangumiCategoryAnime), i18n(I18nKey.bangumiCategoryMusic), i18n(I18nKey.bangumiCategoryGame), i18n(I18nKey.bangumiCategoryReal);
		function handleTabChange(tabId) {
			activeTab = tabId;
		}
		if (isDynamic() && loading()) {
			$$renderer.push("<!--[0-->");
			GridSkeleton($$renderer, {});
		} else if (isDynamic() && error);
		else if (tabs().length > 0) {
			$$renderer.push("<!--[2-->");
			TabNav($$renderer, {
				tabs: tabs(),
				activeTab,
				onTabChange: handleTabChange
			});
			$$renderer.push(`<!----> <!--[-->`);
			const each_array = ensure_array_like(tabs());
			for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
				let tab = each_array[$$index];
				BangumiSection($$renderer, {
					sectionId: tab.id,
					items: bangumiData()[tab.id] || [],
					isActive: tab.id === activeTab,
					itemsPerPage: 24,
					subjectBaseUrl,
					nsfw: nsfwMode()
				});
			}
			$$renderer.push(`<!--]-->`);
		} else $$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]-->`);
	});
}
// src/pages/bangumi.astro
var bangumi_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Bangumi,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Bangumi = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Bangumi;
	if (!siteConfig.pages.bangumi) return Astro.redirect("/404/");
	const buildTime = formatDateI18n(/* @__PURE__ */ new Date());
	const bangumiConfig = {
		username: siteConfig.bangumi?.userId,
		mode: siteConfig.bangumi?.mode || "static",
		apiUrl: siteConfig.bangumi?.apiUrl || "https://api.bangumi.one",
		subjectBaseUrl: siteConfig.bangumi?.subjectBaseUrl || "https://bangumi.one/subject/",
		categories: {
			book: siteConfig.bangumi?.categories?.book ?? true,
			anime: siteConfig.bangumi?.categories?.anime ?? true,
			music: siteConfig.bangumi?.categories?.music ?? true,
			game: siteConfig.bangumi?.categories?.game ?? true,
			real: siteConfig.bangumi?.categories?.real ?? false
		},
		pagination: {
			limit: 50,
			delay: 50,
			maxTotal: 1e3
		},
		nsfw: siteConfig.bangumi?.nsfw ?? "off"
	};
	const isDynamic = bangumiConfig.mode === "dynamic";
	const categoryMap = {
		book: {
			id: "book",
			name: i18n(I18nKey.bangumiCategoryBook),
			subjectType: 1
		},
		anime: {
			id: "anime",
			name: i18n(I18nKey.bangumiCategoryAnime),
			subjectType: 2
		},
		music: {
			id: "music",
			name: i18n(I18nKey.bangumiCategoryMusic),
			subjectType: 3
		},
		game: {
			id: "game",
			name: i18n(I18nKey.bangumiCategoryGame),
			subjectType: 4
		},
		real: {
			id: "real",
			name: i18n(I18nKey.bangumiCategoryReal),
			subjectType: 6
		}
	};
	async function fetchBangumiData(username, subjectType) {
		const { limit, delay, maxTotal } = bangumiConfig.pagination;
		let offset = 0;
		let allData = [];
		let hasMore = true;
		console.log(`[Bangumi] 🌐 Prod mode - fetching subjectType ${subjectType} data for user ${username}...`);
		while (hasMore) {
			if (maxTotal > 0 && allData.length >= maxTotal) {
				console.log(`[Bangumi] Reached max fetch limit ${maxTotal}, stopping`);
				break;
			}
			const url = `${bangumiConfig.apiUrl}/v0/users/${username}/collections?subject_type=${subjectType}&limit=${limit}&offset=${offset}`;
			console.log(`[Bangumi] Fetching data: ${url} (fetched: ${allData.length})`);
			const response = await fetch(url, { headers: {
				"User-Agent": "YuuOuRou Blog",
				Accept: "application/json"
			} });
			if (!response.ok) throw new Error(`[Bangumi] Failed to fetch data (status: ${response.status}): ${url}`);
			const currentBatch = (await response.json()).data || [];
			if (currentBatch.length > 0) {
				allData = allData.concat(currentBatch);
				offset += limit;
				if (currentBatch.length < limit) hasMore = false;
			} else hasMore = false;
			if (hasMore) await new Promise((resolve) => setTimeout(resolve, delay));
		}
		console.log(`[Bangumi] Fetched ${allData.length} items in total`);
		return allData;
	}
	const bangumiData = {};
	const tabs = [];
	let fetchFailed = false;
	const isUserIdConfigured = bangumiConfig.username && bangumiConfig.username !== "you-user-id" && bangumiConfig.username.trim() !== "";
	if (!isUserIdConfigured) console.log("[Bangumi] ⚠️ Bangumi user ID not configured, skipping fetch");
	else if (!isDynamic) console.log("[Bangumi] 🌐 Fetching data from API (static mode)");
	if (!isDynamic) {
		for (const [categoryKey, enabled] of Object.entries(bangumiConfig.categories)) {
			if (!isUserIdConfigured) break;
			if (enabled && categoryMap[categoryKey]) {
				const categoryInfo = categoryMap[categoryKey];
				try {
					const data = await fetchBangumiData(bangumiConfig.username, categoryInfo.subjectType);
					const filteredData = filterNsfw(data, bangumiConfig.nsfw, isBangumiNsfw);
					bangumiData[categoryKey] = filteredData;
					tabs.push({
						id: categoryKey,
						name: categoryInfo.name,
						count: filteredData.length
					});
				} catch (error) {
					console.error(`[Bangumi] Failed to fetch ${categoryInfo.name} data:`, error);
					fetchFailed = true;
					break;
				}
			}
		}
		const categoryOrder = siteConfig.bangumi?.categoryOrder || [];
		if (categoryOrder.length > 0) tabs.sort((a, b) => {
			const aIndex = categoryOrder.indexOf(a.id);
			const bIndex = categoryOrder.indexOf(b.id);
			if (aIndex === -1 && bIndex === -1) return 0;
			if (aIndex === -1) return 1;
			if (bIndex === -1) return -1;
			return aIndex - bIndex;
		});
	}
	const activeTab = tabs[0]?.id || "anime";
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": i18n(I18nKey.bangumi),
		"description": i18n(I18nKey.bangumiSubtitle),
		"data-astro-cid-avaugctc": true
	}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="flex w-full rounded-(--radius-large) overflow-hidden relative min-h-32" data-astro-cid-avaugctc><div class="card-base z-10 px-9 py-6 relative w-full" data-astro-cid-avaugctc><!-- 页面标题 --><div class="relative w-full mb-8" data-astro-cid-avaugctc><div class="mb-6" data-astro-cid-avaugctc><div class="page-heading" data-astro-cid-avaugctc><div class="page-icon" aria-hidden="true" data-astro-cid-avaugctc>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:movie",
		"data-astro-cid-avaugctc": true
	})}</div><div data-astro-cid-avaugctc><h2 data-astro-cid-avaugctc>${i18n(I18nKey.bangumi)}</h2><p data-astro-cid-avaugctc>${i18n(I18nKey.bangumiSubtitle)}</p></div>${!isDynamic && renderTemplate`<p class="page-updated" data-astro-cid-avaugctc><span data-astro-cid-avaugctc>${i18n(I18nKey.bangumiLastUpdated)}</span><span data-astro-cid-avaugctc>${buildTime}</span></p>`}</div></div>${isDynamic ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${!isUserIdConfigured ? renderTemplate`<div class="text-center py-16" data-astro-cid-avaugctc><div class="inline-flex items-center justify-center w-16 h-16 bg-(--btn-regular-bg) rounded-full mb-6 border border-(--line-divider)" data-astro-cid-avaugctc>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:settings",
		"class": "text-[2rem] text-(--btn-content)",
		"data-astro-cid-avaugctc": true
	})}</div><h2 class="text-xl font-semibold text-black/80 dark:text-white/80 mb-3" data-astro-cid-avaugctc>未配置 Bangumi 用户ID</h2><p class="text-black/60 dark:text-white/60 mb-4 max-w-md mx-auto" data-astro-cid-avaugctc>请在 src/config/siteConfig.ts 中配置你的 Bangumi 用户ID</p></div>` : renderTemplate`${renderComponent($$result, "BangumiGrid", BangumiGrid, {
		"client:load": true,
		"subjectBaseUrl": bangumiConfig.subjectBaseUrl,
		"fetchConfig": {
			username: bangumiConfig.username,
			apiUrl: bangumiConfig.apiUrl,
			categories: bangumiConfig.categories,
			categoryOrder: siteConfig.bangumi?.categoryOrder || [],
			pagination: bangumiConfig.pagination,
			nsfw: bangumiConfig.nsfw
		},
		"data-astro-cid-avaugctc": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/pages/bangumi/BangumiGrid.svelte",
		"client:component-export": "default"
	})}`}` })}` : renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${fetchFailed ? renderTemplate`<div class="text-center py-16" data-astro-cid-avaugctc><div class="inline-flex items-center justify-center w-16 h-16 bg-(--btn-regular-bg) rounded-full mb-6 border border-(--line-divider)" data-astro-cid-avaugctc>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:error-outline",
		"class": "text-[2rem] text-red-500",
		"data-astro-cid-avaugctc": true
	})}</div><h2 class="text-xl font-semibold text-black/80 dark:text-white/80 mb-3" data-astro-cid-avaugctc>${i18n(I18nKey.bangumiFetchError)}</h2><p class="text-black/60 dark:text-white/60 mb-4 max-w-md mx-auto" data-astro-cid-avaugctc>${i18n(I18nKey.bangumiFetchErrorDesc)}</p></div>` : tabs.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`${renderComponent($$result, "BangumiGrid", BangumiGrid, {
		"client:load": true,
		"tabs": tabs,
		"initialActiveTab": activeTab,
		"bangumiData": bangumiData,
		"subjectBaseUrl": bangumiConfig.subjectBaseUrl,
		"nsfw": bangumiConfig.nsfw,
		"data-astro-cid-avaugctc": true,
		"client:component-hydration": "load",
		"client:component-path": "@/components/pages/bangumi/BangumiGrid.svelte",
		"client:component-export": "default"
	})}` })}` : renderTemplate`<div class="text-center py-16" data-astro-cid-avaugctc><div class="inline-flex items-center justify-center w-16 h-16 bg-(--btn-regular-bg) rounded-full mb-6 border border-(--line-divider)" data-astro-cid-avaugctc>${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:settings",
		"class": "text-[2rem] text-(--btn-content)",
		"data-astro-cid-avaugctc": true
	})}</div><h2 class="text-xl font-semibold text-black/80 dark:text-white/80 mb-3" data-astro-cid-avaugctc>${isUserIdConfigured ? i18n(I18nKey.bangumiEmpty) : "未配置 Bangumi 用户ID"}</h2><p class="text-black/60 dark:text-white/60 mb-4 max-w-md mx-auto" data-astro-cid-avaugctc>${isUserIdConfigured ? i18n(I18nKey.bangumiEmptyReason) : "请在 src/config/siteConfig.ts 中配置你的 Bangumi 用户ID"}</p></div>`}` })}`}</div></div></div>` })}`;
}, "/src/pages/bangumi.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/bangumi.astro";
var $$url = "/bangumi/";
// \0virtual:astro:page:src/pages/bangumi@_@astro
var page = () => bangumi_exports;
export { page };
