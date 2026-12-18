import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { E as maybeRenderHead, M as addAttribute, T as renderTemplate, _ as Fragment, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { m as $$Icon, r as getLqipProps, t as $$MainGridLayout } from "./MainGridLayout_Corgh1u3.mjs";
import { d as i18n, g as siteConfig, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
/* empty css                 */
import fs from "node:fs";
import path from "node:path";
/* empty css                    */
// src/config/galleryConfig.ts
var galleryConfig = {
	albums: [{
		id: "firefly-2026",
		name: "可爱流萤",
		description: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
		location: "崩坏：星穹铁道",
		date: "2026-01-01",
		tags: ["崩坏星穹铁道", "流萤"]
	}, {
		id: "encrypted-test",
		name: "加密相册示例",
		description: "这是一个加密相册的示例，设置了访问密码，只有输入正确的密码才能查看相册内容。",
		location: "崩坏：星穹铁道",
		date: "2026-02-01",
		tags: ["加密相册", "示例"],
		password: "123456",
		passwordHint: "示例密码123456"
	}],
	columnWidth: 240
};
// src/components/pages/gallery/AlbumCard.astro
createAstro("https://blog.GuFengQwQ.top");
var $$AlbumCard = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$AlbumCard;
	const { id, name, cover, description, date, location, tags, photoCount, encrypted } = Astro.props;
	const detailUrl = url(`/gallery/${id}/`);
	const lqipProps = cover ? getLqipProps(cover, void 0, true) : { style: "" };
	const visibleTags = (tags || []).slice(0, 2);
	const hiddenTagCount = (tags || []).length - visibleTags.length;
	const coverClass = siteConfig.postListLayout.grid.coverFullWidth ?? false ? "album-card-image group relative block aspect-2/1 overflow-hidden" : "album-card-image group relative block aspect-2/1 overflow-hidden mx-4 mt-4 rounded-xl";
	return renderTemplate`${maybeRenderHead($$result)}<div class="album-card card-base flex flex-col w-full rounded-(--radius-large) overflow-hidden relative"${addAttribute(tags?.join(",") || "", "data-tags")}><!-- 封面（在上） --><a${addAttribute(detailUrl, "href")}${addAttribute(name, "aria-label")}${addAttribute(coverClass, "class")}>${cover ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div class="lqip-placeholder absolute inset-0 pointer-events-none"${addAttribute(lqipProps.style, "style")} aria-hidden="true"></div><img${addAttribute(cover, "src")}${addAttribute(name, "alt")} class="w-full h-full object-cover pointer-events-none opacity-0 transition-all duration-500 ease-out group-hover:scale-110" loading="lazy" decoding="async">` })}` : renderTemplate`<div class="w-full h-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:photo-library",
		"class": "text-gray-400 text-6xl"
	})}</div>`}<!-- 悬浮：变暗 + 箭头 --><div class="absolute inset-0 pointer-events-none z-10 transition group-hover:bg-black/30"></div><div class="absolute inset-0 pointer-events-none z-20 flex items-center justify-center">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:chevron-right-rounded",
		"class": "transition opacity-0 scale-50 group-hover:opacity-100 group-hover:scale-100 text-white text-5xl"
	})}</div><!-- 照片张数徽标 --><div class="absolute top-3 right-3 z-30 px-2.5 py-1 rounded-full text-xs text-white font-medium bg-black/50 backdrop-blur-md">${photoCount} ${i18n(I18nKey.galleryPhotos)}</div><!-- 加密徽标 -->${encrypted && renderTemplate`<div class="absolute top-3 left-3 z-30 px-2.5 py-1 rounded-full text-xs text-white font-medium bg-black/50 backdrop-blur-md flex items-center gap-1"><svg class="w-3 h-3" viewBox="0 0 24 24" fill="currentColor"><path d="M18 8h-1V6c0-2.76-2.24-5-5-5S7 3.24 7 6v2H6c-1.1 0-2 .9-2 2v10c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V10c0-1.1-.9-2-2-2zm-6 9c-1.1 0-2-.9-2-2s.9-2 2-2 2 .9 2 2-.9 2-2 2zm3.1-9H8.9V6c0-1.71 1.39-3.1 3.1-3.1s3.1 1.39 3.1 3.1v2z"></path></svg></div>`}</a><!-- 内容（在下） --><div class="p-4 flex flex-col flex-1 min-h-0"><a${addAttribute(detailUrl, "href")} class="album-card-title font-bold text-[1.35rem] leading-[1.75rem] text-black/90 dark:text-white/90 line-clamp-1 hover:text-(--primary) transition-colors">${name}</a><!-- 日期 + 标签 --><div class="flex flex-wrap items-center gap-x-4 gap-y-2 mt-1">${date && renderTemplate`<div class="flex items-center"><div class="meta-icon">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:calendar-today-outline-rounded",
		"class": "text-xl"
	})}</div><span class="text-50 text-sm font-medium">${date}</span></div>`}${visibleTags.length > 0 && renderTemplate`<div class="flex items-center"><div class="meta-icon">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:tag-rounded",
		"class": "text-xl"
	})}</div><span class="flex flex-row flex-nowrap items-center">${visibleTags.map((tag, i) => renderTemplate`<span class="flex items-center">${i !== 0 && renderTemplate`<span class="mx-1.5 text-sm font-medium text-(--meta-divider)">/</span>`}<span class="text-50 text-sm font-medium whitespace-nowrap">${tag}</span></span>`)}${hiddenTagCount > 0 && renderTemplate`<span class="ml-1.5 text-50 text-sm font-medium">+${hiddenTagCount}</span>`}</span></div>`}</div>${description && renderTemplate`<p class="album-card-desc description text-sm text-neutral-600 dark:text-neutral-400 line-clamp-2 leading-relaxed mt-2"${addAttribute(description, "title")}>${description}</p>`}<!-- 底部：地点（左）+ 查看详情（右） --><div class="mt-auto pt-4 flex items-center gap-2">${location && renderTemplate`<span class="album-card-location flex items-center gap-1 min-w-0 text-50 text-sm font-medium">${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:location-on-outline-rounded",
		"class": "text-base shrink-0"
	})}<span class="truncate">${location}</span></span>`}<a${addAttribute(detailUrl, "href")} class="ml-auto shrink-0 inline-flex items-center gap-1 text-xs font-medium text-neutral-500 dark:text-neutral-400 hover:text-(--primary) transition-colors">${i18n(I18nKey.galleryEnterAlbum)}${renderComponent($$result, "Icon", $$Icon, {
		"name": "material-symbols:chevron-right-rounded",
		"class": "text-sm"
	})}</a></div></div></div>`;
}, "/src/components/pages/gallery/AlbumCard.astro", void 0);
// src/utils/gallery-utils.ts
function withBase(assetPath) {
	if (!assetPath) return "";
	if (/^(https?:)?\/\//i.test(assetPath) || /^(data|blob):/i.test(assetPath)) return assetPath;
	const normalizedPath = assetPath.startsWith("/") ? assetPath : `/${assetPath}`;
	return url(normalizedPath);
}
/**
* 扫描相册目录中的所有图片文件
*/
function scanAlbumPhotos(albumId) {
	const dir = path.join(process.cwd(), "public", "gallery", albumId);
	if (!fs.existsSync(dir)) return [];
	const files = fs.readdirSync(dir).filter((f) => /\.(jpe?g|png|webp|avif|gif)$/i.test(f)).sort();
	const coverIdx = files.findIndex((f) => /^cover\./i.test(f));
	if (coverIdx > 0) {
		const [coverFile] = files.splice(coverIdx, 1);
		files.unshift(coverFile);
	}
	const localPhotos = files.map((f) => withBase(`/gallery/${albumId}/${f}`));
	const urlsFile = path.join(dir, "urls.txt");
	let remotePhotos = [];
	if (fs.existsSync(urlsFile)) remotePhotos = fs.readFileSync(urlsFile, "utf-8").split("\n").map((line) => line.trim()).filter((line) => line && !line.startsWith("#"));
	return [...localPhotos, ...remotePhotos];
}
/**
* 获取相册封面图
* 优先级：手动指定 > cover.* 文件 > 第一张图片
*/
function getAlbumCover(album, photos) {
	if (album.cover) return withBase(album.cover);
	return photos.find((p) => /\/cover\./i.test(p)) || photos[0] || "";
}
// src/pages/gallery/index.astro
var gallery_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => $$url
});
createAstro("https://blog.GuFengQwQ.top");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	if (!siteConfig.pages.gallery) return Astro.redirect("/404/");
	const title = i18n(I18nKey.gallery);
	const description = i18n(I18nKey.galleryDescription);
	const albums = galleryConfig.albums.map((album) => {
		const photos = scanAlbumPhotos(album.id);
		const cover = getAlbumCover(album, photos);
		return {
			...album,
			cover,
			photoCount: photos.length
		};
	});
	const allTags = [...new Set(albums.flatMap((a) => a.tags || []))].sort();
	return renderTemplate`${renderComponent($$result, "MainGridLayout", $$MainGridLayout, {
		"title": title,
		"description": description
	}, {
		"default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="page-shell"><!-- 页面标题和描述面板（与下方相册列表分离） --><div class="card-base z-10 px-9 py-6 mb-4 relative w-full"><div class="mb-4"><div class="page-heading"><div class="page-icon" aria-hidden="true">${renderComponent($$result, "Icon", $$Icon, { "name": "material-symbols:photo-library" })}</div><div><h2>${title}</h2>${description && renderTemplate`<p>${description}</p>`}</div></div></div><!-- 搜索框 + 标签筛选 -->${albums.length > 0 && renderTemplate`${renderComponent($$result, "gallery-filter", "gallery-filter", { "class": "mb-6" }, { "default": ($$result) => renderTemplate`<div class="relative mb-3">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:search",
			"class": "absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400 dark:text-neutral-500 text-lg pointer-events-none"
		})}<input type="text" data-search${addAttribute(i18n(I18nKey.searchAlbums), "placeholder")} class="w-full pl-10 pr-4 py-2.5 rounded-xl border border-(--line-divider) bg-transparent text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 dark:placeholder-neutral-500 focus:border-(--primary) focus:ring-1 focus:ring-(--primary) outline-none transition-all duration-200 text-sm"></div>${allTags.length > 0 && renderTemplate`<div class="flex flex-wrap gap-2"><button data-tag="all" class="category-pill px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200" data-active>${i18n(I18nKey.all)}</button>${allTags.map((tag) => renderTemplate`<button${addAttribute(tag, "data-tag")} class="category-pill px-3 py-1.5 rounded-full text-sm font-medium transition-colors duration-200">${tag}</button>`)}</div>`}` })}`}</div><!-- 相册卡片网格（独立于标题面板） -->${albums.length > 0 ? renderTemplate`${renderComponent($$result, "Fragment", Fragment, {}, { "default": ($$result) => renderTemplate`<div class="card-grid" style="--card-grid-min-width: 320px">${albums.map((album) => renderTemplate`${renderComponent($$result, "AlbumCard", $$AlbumCard, {
			"id": album.id,
			"name": album.name,
			"cover": album.cover,
			"description": album.description,
			"date": album.date,
			"location": album.location,
			"tags": album.tags,
			"photoCount": album.photoCount,
			"encrypted": !!album.password
		})}`)}</div><div class="albums-empty hidden flex-col items-center justify-center py-12 text-neutral-400 dark:text-neutral-500">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:search-off-rounded",
			"class": "text-4xl mb-3"
		})}<div class="text-sm">${i18n(I18nKey.searchNoResults)}</div></div>` })}` : renderTemplate`<div class="card-base flex flex-col items-center justify-center py-16 text-neutral-400 dark:text-neutral-500">${renderComponent($$result, "Icon", $$Icon, {
			"name": "material-symbols:photo-library",
			"class": "text-6xl mb-4 opacity-50"
		})}<p class="text-lg">${i18n(I18nKey.galleryNoAlbums)}</p></div>`}</div>`,
		"head": ($$result) => renderTemplate`<script>
    if (!customElements.get("gallery-filter")) {
      class GalleryFilter extends HTMLElement {
        selectedTag = "all";

        constructor() {
          super();
        }

        connectedCallback() {
          this.addEventListener("click", this.handleClick);
          const input = this.querySelector("[data-search]");
          if (input) {
            input.addEventListener("input", () => this.applyFilters());
          }
        }

        disconnectedCallback() {
          this.removeEventListener("click", this.handleClick);
        }

        handleClick(e) {
          const target = e.target;
          const button = target.closest("button");
          if (!button) return;

          this.selectedTag = button.dataset.tag;
          const filters = this.querySelectorAll("button");

          filters.forEach((f) => {
            f.removeAttribute("data-active");
          });
          button.setAttribute("data-active", "");

          this.applyFilters();
        }

        applyFilters() {
          const container = this.closest(".page-shell");
          if (!container) return;

          const input = this.querySelector("[data-search]");
          const query = (input?.value || "").toLowerCase().trim();
          const cards = container.querySelectorAll(".album-card");

          let hasVisible = false;

          cards.forEach((card) => {
            const cardEl = card;
            const tags = (cardEl.dataset.tags || "").split(",");
            const name = (cardEl.querySelector(".album-card-title")?.textContent || "").toLowerCase();
            const desc = (cardEl.querySelector(".album-card-desc")?.textContent || "").toLowerCase();
            const location = (cardEl.querySelector(".album-card-location")?.textContent || "").toLowerCase();

            const tagMatch =
              this.selectedTag === "all" ||
              (this.selectedTag && tags.includes(this.selectedTag));
            const searchMatch =
              !query ||
              name.includes(query) ||
              desc.includes(query) ||
              location.includes(query) ||
              tags.some((t) => t.toLowerCase().includes(query));

            if (tagMatch && searchMatch) {
              cardEl.style.display = "";
              cardEl.classList.add("animate-fade-in-up");
              hasVisible = true;
            } else {
              cardEl.style.display = "none";
              cardEl.classList.remove("animate-fade-in-up");
            }
          });

          const emptyEl = container.querySelector(".albums-empty");
          if (emptyEl) {
            emptyEl.classList.toggle("hidden", hasVisible);
            emptyEl.classList.toggle("flex", !hasVisible);
          }
        }
      }
      customElements.define("gallery-filter", GalleryFilter);
    }
  <\/script>`
	})}`;
}, "/src/pages/gallery/index.astro", void 0);
var $$file = "/home/runner/work/Firefly/Firefly/src/pages/gallery/index.astro";
var $$url = "/gallery/";
// \0virtual:astro:page:src/pages/gallery/index@_@astro
var page = () => gallery_exports;
export { page };
