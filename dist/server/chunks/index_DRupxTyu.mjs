import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import { c as createAstro } from "./_astro_assets_DqPSQMY8.mjs";
import { m as $$Icon, t as $$MainGridLayout } from "./MainGridLayout_CClmRcx8.mjs";
import { t as $$CoverImage } from "./CoverImage_B1GwV0HQ.mjs";
import { d as i18n, g as siteConfig, l as removeFileExtension, r as getFileDirFromPath, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { r as formatDateToYYYYMMDD } from "./date-utils_C31trQnE.mjs";
import "./Layout_CAIm1Hvz.mjs";
/* empty css                 */
import { s as getSortedProjects } from "./content-utils_xnklQGAG.mjs";
/* empty css                    */
// src/utils/projects-utils.ts
var ICON_NAME_PATTERN = /^[\w-]+:[\w-]+$/;
/**
* 解析 link 条目的图标：astro-icon 名 / 图片 URL / 公共路径 → 首字母兜底。
* 判定规则与书签导航的 resolveBooknavIcon 一致。
*/
function resolveLinkIcon(icon, label) {
	const trimmed = icon?.trim();
	if (trimmed) {
		if (/^https?:\/\//.test(trimmed) || trimmed.startsWith("/")) return {
			kind: "image",
			value: trimmed
		};
		if (ICON_NAME_PATTERN.test(trimmed)) return {
			kind: "icon",
			value: trimmed
		};
		return {
			kind: "image",
			value: trimmed
		};
	}
	return {
		kind: "letter",
		value: (label || "?").trim().charAt(0).toUpperCase() || "?"
	};
}
var PROJECT_STATUS_META = {
	planning: {
		key: I18nKey.projectStatusPlanning,
		icon: "material-symbols:schedule",
		className: "bg-neutral-200/80 text-neutral-600 dark:bg-neutral-700/60 dark:text-neutral-300",
		coverClassName: "bg-neutral-500/85 text-white dark:bg-neutral-600/85"
	},
	developing: {
		key: I18nKey.projectStatusDeveloping,
		icon: "material-symbols:code",
		className: "bg-amber-500/15 text-amber-600 dark:text-amber-400",
		coverClassName: "bg-amber-500/90 text-white dark:bg-amber-600/90"
	},
	published: {
		key: I18nKey.projectStatusPublished,
		icon: "material-symbols:rocket-launch",
		className: "bg-green-500/15 text-green-600 dark:text-green-400",
		coverClassName: "bg-green-600/90 text-white dark:bg-green-700/90"
	},
	archived: {
		key: I18nKey.projectStatusArchived,
		icon: "material-symbols:archive",
		className: "bg-neutral-200/80 text-neutral-600 dark:bg-neutral-700/60 dark:text-neutral-300",
		coverClassName: "bg-neutral-500/85 text-white dark:bg-neutral-600/85"
	}
};
var PROJECT_STATUS_KEYS = Object.keys(PROJECT_STATUS_META);
var NEUTRAL_STATUS_CLASS = "bg-neutral-200 dark:bg-neutral-700 text-neutral-600 dark:text-neutral-300";
var NEUTRAL_COVER_CLASS = "bg-neutral-500/85 text-white dark:bg-neutral-600/85";
/**
* 解析项目状态：标准 key 返回本地化文案 + 配色 + 图标；未知字符串原样显示（中性灰）。
*/
function getProjectStatusMeta(status) {
	if (!status) return {
		label: "",
		icon: "",
		className: NEUTRAL_STATUS_CLASS,
		coverClassName: NEUTRAL_COVER_CLASS,
		known: false
	};
	const meta = PROJECT_STATUS_META[status];
	if (!meta) return {
		label: status,
		icon: "",
		className: NEUTRAL_STATUS_CLASS,
		coverClassName: NEUTRAL_COVER_CLASS,
		known: false
	};
	return {
		label: i18n(meta.key),
		icon: meta.icon,
		className: meta.className,
		coverClassName: meta.coverClassName,
		known: true
	};
}
// src/components/pages/projects/ProjectCard.astro
createAstro("https://blog.GuFengQwQ.top");
var $$ProjectCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$ProjectCard;
	const { id, title, description, image, basePath = "/", tags, published, status, link = [] } = Astro.props;
	const detailUrl = url(`/projects/${id}/`);
	const statusMeta = status ? getProjectStatusMeta(status) : null;
	const visibleTags = (tags || []).slice(0, 2);
	const hiddenTagCount = (tags || []).length - visibleTags.length;
	const coverClass = siteConfig.postListLayout.grid.coverFullWidth ?? false ? "project-card-image group relative block aspect-2/1 overflow-hidden" : "project-card-image group relative block aspect-2/1 overflow-hidden mx-4 mt-4 rounded-xl";
	return renderTemplate`${maybeRenderHead($$result)}<div class="project-card post-card-wrapper card-base flex flex-col w-full rounded-(--radius-large) overflow-hidden relative"${addAttribute(status || "", "data-status")}${addAttribute(tags?.join(",") || "", "data-tags")}><!-- 封面（在上） --><a${addAttribute(detailUrl, "href")}${addAttribute(title, "aria-label")}${addAttribute(coverClass, "class")}>${image ? renderTemplate`${renderComponent($$result, "CoverImage", $$CoverImage, {
		"src": image,
		"basePath": basePath,
		"alt": title,
		"class": "w-full h-full transition-transform duration-300 group-hover:scale-110",
		"preview": false
	})}` : renderTemplate`<div class="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:rocket-launch",
		"class": "text-gray-400 text-6xl"
	})}</div>`}<!-- 悬浮：变暗 + 箭头（同文章列表网格模式） --><div class="absolute inset-0 pointer-events-none z-10 transition group-hover:bg-black/30"></div><div class="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:chevron-right-rounded",
		"class": "transition opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 text-white text-5xl"
	})}</div><!-- 状态徽标覆盖在封面右上角 -->${statusMeta && renderTemplate`<span${addAttribute(`absolute top-3 right-3 z-30 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium backdrop-blur-md ${statusMeta.coverClassName}`, "class")}>${statusMeta.icon && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
		"name": statusMeta.icon,
		"class": "text-sm"
	})}`}${statusMeta.label}</span>`}</a><!-- 内容（在下） --><div class="post-card-content p-4 flex flex-col flex-1 min-h-0"><a${addAttribute(detailUrl, "href")} class="post-card-title font-bold text-[1.35rem] leading-[1.75rem] text-black/90 dark:text-white/90 line-clamp-1 hover:text-(--primary) transition-colors flex-1 min-w-0">${title}</a><!-- 时间 + 标签--><div class="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">${published && renderTemplate`<div class="flex items-center"><div class="meta-icon">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:calendar-today-outline-rounded",
		"class": "text-xl"
	})}</div><span class="text-50 text-sm font-medium">${formatDateToYYYYMMDD(published)}</span></div>`}${visibleTags.length > 0 && renderTemplate`<div class="flex items-center"><div class="meta-icon">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:tag-rounded",
		"class": "text-xl"
	})}</div><span class="flex flex-row flex-nowrap items-center">${visibleTags.map((tag, i) => renderTemplate`<span class="flex items-center">${i !== 0 && renderTemplate`<span class="mx-1.5 text-sm font-medium text-(--meta-divider)">/</span>`}<span class="text-50 text-sm font-medium whitespace-nowrap">${tag}</span></span>`)}${hiddenTagCount > 0 && renderTemplate`<span class="ml-1.5 text-50 text-sm font-medium">+${hiddenTagCount}</span>`}</span></div>`}</div>${description && renderTemplate`<p class="description text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed mt-2"${addAttribute(description, "title")}>${description}</p>`}<!-- 底部：link 按钮 + 查看详情（右下角，底对齐不随描述高度） --><div class="mt-auto pt-4 flex flex-wrap items-center gap-2">${link.map((r) => {
		const resolvedIcon = resolveLinkIcon(r.icon, r.label);
		return renderTemplate`<a${addAttribute(r.value, "href")} target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg bg-(--primary)/10 text-(--primary) hover:bg-(--primary)/20 transition-colors">${resolvedIcon.kind === "icon" && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": resolvedIcon.value,
			"class": "text-sm"
		})}`}${resolvedIcon.kind === "image" && renderTemplate`<img${addAttribute(resolvedIcon.value, "src")} alt="" class="w-3.5 h-3.5 object-contain" loading="lazy" decoding="async">`}${resolvedIcon.kind === "letter" && renderTemplate`<span class="text-sm font-bold">${resolvedIcon.value}</span>`}${r.label}</a>`;
	})}<a${addAttribute(detailUrl, "href")} class="inline-flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-(--primary) transition-colors ml-auto">${i18n(I18nKey.projectDetails)}${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:chevron-right-rounded",
		"class": "text-sm"
	})}</a></div></div></div>`;
}, "/src/components/pages/projects/ProjectCard.astro", void 0);
// src/pages/projects/index.astro
var projects_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Index = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!siteConfig.pages.projects) return Astro.redirect("/404/");
	const title = i18n(I18nKey.projects);
	const description = i18n(I18nKey.projectsDescription);
	const projectMeta = (await getSortedProjects()).map((p) => ({
		id: removeFileExtension(p.id),
		title: p.data.title,
		description: p.data.description,
		image: p.data.image,
		basePath: getFileDirFromPath(p.filePath || ""),
		tags: p.data.tags,
		published: p.data.published,
		link: p.data.link,
		status: p.data.status
	}));
	const statusFilters = PROJECT_STATUS_KEYS.map((key) => {
		const meta = getProjectStatusMeta(key);
		return {
			key,
			label: meta.label,
			icon: meta.icon
		};
	});
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": title,
		"description": description
	}, {
		"default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<section class="page-shell"><!-- 标题面板 --><header class="card-base page-header"><div class="page-heading"><div class="page-icon" aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:rocket-launch" })}</div><div><h2>${title}</h2>${description && renderTemplate`<p>${description}</p>`}</div></div><div class="page-count"${addAttribute(title, "aria-label")}>${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:rocket-launch" })}<strong>${projectMeta.length}</strong><span>${title}</span></div><!-- 搜索 + 状态筛选（标题面板内，整行；搜索与筛选分两行） -->${renderComponent($$result, "project-filter", "project-filter", { "style": "grid-column: 1 / -1" }, { "default": ($$result) => renderTemplate`<div class="relative mb-3">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:search",
			"class": "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 text-lg pointer-events-none"
		})}<input type="text" data-search${addAttribute(i18n(I18nKey.projectSearch), "placeholder")} class="w-full pl-10 pr-4 py-2 rounded-xl border border-(--line-divider) bg-transparent text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:border-(--primary) focus:ring-1 focus:ring-(--primary) outline-none transition-all duration-200 text-sm"></div><div class="flex flex-wrap items-center gap-2"><button data-status="all" class="category-pill px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200" data-active>${i18n(I18nKey.all)}</button>${statusFilters.map((s) => renderTemplate`<button${addAttribute(s.key, "data-status")} class="category-pill px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200 inline-flex items-center gap-1.5">${s.icon && renderTemplate`${renderComponent($$result, "Icon", $$Icon, {
			"name": s.icon,
			"class": "text-base"
		})}`}${s.label}</button>`)}</div>` })}</header><!-- 内容面板：项目卡片网格 -->${projectMeta.length > 0 ? renderTemplate`<div class="card-grid" style="--card-grid-min-width: 320px">${projectMeta.map((p) => renderTemplate`${renderComponent($$result, "ProjectCard", $$ProjectCard, {
			"id": p.id,
			"title": p.title,
			"description": p.description,
			"image": p.image,
			"basePath": p.basePath,
			"tags": p.tags,
			"published": p.published,
			"link": p.link,
			"status": p.status
		})}`)}</div>` : renderTemplate`<div class="card-base flex flex-col items-center justify-center py-16 text-neutral-400 dark:text-neutral-500">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:rocket-launch",
			"class": "text-6xl mb-4 opacity-50"
		})}<p class="text-lg">${i18n(I18nKey.projectEmpty)}</p></div>`}<!-- 筛选无结果空态 --><div class="projects-empty hidden flex-col items-center justify-center py-12 text-neutral-400 dark:text-neutral-500">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:search-off-rounded",
			"class": "text-4xl mb-3"
		})}<div class="text-sm">${i18n(I18nKey.searchNoResults)}</div></div></section>`,
		"head": ($$result) => renderTemplate`<script>
		if (!customElements.get("project-filter")) {
			class ProjectFilter extends HTMLElement {
				selectedStatus = "all";
				connectedCallback() {
					this.addEventListener("click", this.handleClick);
					this.addEventListener("input", this.handleInput);
				}
				disconnectedCallback() {
					this.removeEventListener("click", this.handleClick);
					this.removeEventListener("input", this.handleInput);
				}
				handleClick(e) {
					const button = e.target.closest("button");
					if (!button) return;
					this.selectedStatus = button.dataset.status;
					this.querySelectorAll("button").forEach((b) =>
						b.removeAttribute("data-active"),
					);
					button.setAttribute("data-active", "");
					this.applyFilters();
				}
				handleInput() {
					this.applyFilters();
				}
				applyFilters() {
					const container = this.closest(".page-shell");
					if (!container) return;
					const input = this.querySelector("[data-search]");
					const query = (input?.value || "").toLowerCase().trim();
					const cards = container.querySelectorAll(".project-card");
					let hasVisible = false;
					cards.forEach((card) => {
						const statusMatch =
							this.selectedStatus === "all" ||
							card.dataset.status === this.selectedStatus;
						const tags = (card.dataset.tags || "").toLowerCase();
						const title = (
							card.querySelector(".post-card-title")?.textContent || ""
						).toLowerCase();
						const desc = (
							card.querySelector(".description")?.textContent || ""
						).toLowerCase();
						const searchMatch =
							!query ||
							title.includes(query) ||
							desc.includes(query) ||
							tags.includes(query);
						if (statusMatch && searchMatch) {
							card.style.display = "";
							hasVisible = true;
						} else {
							card.style.display = "none";
						}
					});
					const empty = container.querySelector(".projects-empty");
					if (empty) {
						empty.classList.toggle("hidden", hasVisible);
						empty.classList.toggle("flex", !hasVisible);
					}
				}
			}
			customElements.define("project-filter", ProjectFilter);
		}
	<\/script>`
	})}`;
}, "/src/pages/projects/index.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/projects/index.astro";
var $$url = "/projects/";
// \0virtual:astro:page:src/pages/projects/index@_@astro
var page = () => projects_exports;
export { page };
