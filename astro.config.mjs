import { setMaxListeners } from "node:events";
import { existsSync } from "node:fs";
import { basename } from "node:path";
import { fileURLToPath } from "node:url";
import cloudflare from "@astrojs/cloudflare";
import { unified } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import node from "@astrojs/node";
import sitemap from "@astrojs/sitemap";
import svelte from "@astrojs/svelte";
import swup from "@swup/astro";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import expressiveCode from "astro-expressive-code";
import icon from "astro-icon";
import { studioIcons } from "./scripts/studio-icons.mjs";
import {
	commentConfig,
	dynamicConfig,
	fontConfig,
	fontsList,
	siteConfig,
} from "./src/config";
import {
	codeOptions,
	markdownOptions,
} from "./src/plugins/markdown-pipeline.mjs";
import { collectUsedFontCssVars } from "./src/utils/fontHelper";

if (process.env.NODE_ENV === "development") {
	setMaxListeners(20);
}

const dynamic = process.env.FIREFLY_DYNAMIC === "1";
const studio = {
	name: "firefly-studio",
	hooks: {
		"astro:config:setup": ({ injectRoute }) => {
			injectRoute({
				pattern: "/sitemap-index.xml",
				entrypoint: "./src/utils/live-sitemap.ts",
				prerender: false,
			});
			injectRoute({
				pattern: "/studio-preview",
				entrypoint: "./src/components/studio/Preview.astro",
				prerender: true,
			});
			injectRoute({
				pattern: "/admin",
				entrypoint: "./src/components/studio/Admin.astro",
				prerender: true,
			});
		},
		"astro:route:setup": ({ route }) => {
			const path = route.component.replace(/^.*src\/pages\//, "");
			if (!route.component.includes("src/pages/")) return;
			if (/^(gallery\/\[|projects\/\[)/.test(path)) return;
			if (
				path.endsWith(".astro") ||
				[
					"rss.xml.ts",
					"atom.xml.ts",
					"api/allPostMeta.json.ts",
					"llms.txt.ts",
				].includes(path)
			) {
				route.prerender = false;
			}
		},
	},
};

const adapter = dynamic
	? node({ mode: "middleware" })
	: process.env.CF_WORKERS
		? cloudflare({
				prerenderEnvironment: "node",
			})
		: undefined;

// https://astro.build/config
export default defineConfig({
	site: siteConfig.site_url,

	base: "/",
	trailingSlash: "always",

	// 字体配置 - 只加载实际使用的字体，跳过未引用的以加快构建
	fonts: (() => {
		// 禁用字体功能时直接返回空数组，跳过 Astro Font API 集成
		if (!fontConfig.enable) return [];

		const used = collectUsedFontCssVars(fontConfig);
		return fontsList
			.filter((f) => used.has(f.cssVariable))
			.map((f) => {
				let provider;
				switch (f.provider) {
					case "google":
						provider = fontProviders.google();
						break;
					case "fontsource":
						provider = fontProviders.fontsource();
						break;
					case "local":
						provider = fontProviders.local();
						break;
					case "bunny":
						provider = fontProviders.bunny();
						break;
					case "fontshare":
						provider = fontProviders.fontshare();
						break;
					case "npm":
						provider = fontProviders.npm();
						break;
					default:
						provider = f.provider;
				}
				if (
					dynamic &&
					f.provider === "local" &&
					fontConfig.subsetFonts?.[f.cssVariable]
				) {
					const variants = f.options.variants.map((variant) => ({
						...variant,
						src: variant.src.map((source) => {
							const path =
								"./node_modules/.cache/firefly/" + basename(source) + ".woff2";
							return existsSync(path) ? path : source;
						}),
					}));
					return { ...f, provider, options: { ...f.options, variants } };
				}
				return { ...f, provider };
			});
	})(),

	adapter,

	// 图像优化配置
	image: {
		service: {
			entrypoint: "./src/plugins/webp-image-service.mjs",
			config: {
				webp: { smartSubsample: true, effort: 5 },
				preserveOriginalWebp:
					siteConfig.imageOptimization?.preserveOriginalWebp ?? true,
			},
		},
		// 组件可自行传入 layout/widths；这里只控制 Markdown 正文图片
		layout: "none",
	},

	integrations: [
		swup({
			theme: false,
			animationClass: "transition-swup-", // see https://swup.js.org/options/#animationselector
			// the default value `transition-` cause transition delay
			// when the Tailwind class `transition-all` is used
			containers: [
				"#banner-overlay-container",
				"#banner-dim-container",
				"#swup-container",
				"#left-sidebar-dynamic",
				"#right-sidebar-dynamic",
				"#floating-toc-wrapper",
			],
			smoothScrolling: false,
			cache: !dynamic,
			preload: {
				hover: true,
				visible: !dynamic,
			},
			accessibility: true,
			updateHead: true,
			updateBodyClass: false,
			globalInstance: true,
			// 滚动相关配置优化
			resolveUrl: (url) => url,
			animateHistoryBrowsing: false,
			skipPopStateHandling: (event) => {
				// 跳过锚点链接的处理，让浏览器原生处理
				return event.state?.url?.includes("#");
			},
		}),
		icon({
			include: dynamic
				? studioIcons()
				: {
						"material-symbols": ["*"],
						"fa7-brands": ["*"],
						"fa7-regular": ["*"],
						"fa7-solid": ["*"],
						"simple-icons": ["*"],
						mdi: ["*"],
						mingcute: ["*"],
					},
		}),
		expressiveCode(codeOptions()),
		svelte(),
		dynamic
			? studio
			: sitemap({
					filter: (page) => {
						// 根据页面开关配置过滤sitemap
						const url = new URL(page);
						const pathname = url.pathname;
						if (pathname === "/dynamic/" && !siteConfig.pages.dynamic) {
							return false;
						}
						if (pathname.startsWith("/gallery/") && !siteConfig.pages.gallery) {
							return false;
						}
						if (pathname === "/friends/" && !siteConfig.pages.friends) {
							return false;
						}
						if (pathname === "/guestbook/" && !siteConfig.pages.guestbook) {
							return false;
						}
						if (pathname === "/booknav/" && !siteConfig.pages.booknav) {
							return false;
						}
						if (pathname === "/bilibili/" && !siteConfig.pages.bilibili) {
							return false;
						}
						if (pathname === "/bangumi/" && !siteConfig.pages.bangumi) {
							return false;
						}
						if (pathname === "/vndb/" && !siteConfig.pages.vndb) {
							return false;
						}
						if (pathname === "/myanimelist/" && !siteConfig.pages.mal) {
							return false;
						}
						// 动态页评论嵌入页：评论关闭时重定向到 /404/，不应进 sitemap
						if (
							pathname === "/dynamic/comments/" &&
							(dynamicConfig.showComment === false ||
								!commentConfig.type ||
								commentConfig.type === "none")
						) {
							return false;
						}
						if (pathname === "/sponsor/" && !siteConfig.pages.sponsor) {
							return false;
						}
						return true;
					},
				}),
		mdx(),
	],
	markdown: {
		processor: unified(markdownOptions()),
	},
	vite: {
		worker: { format: "es" },
		define: {
			"import.meta.env.FIREFLY_DYNAMIC": JSON.stringify(dynamic ? "1" : "0"),
		},
		plugins: [tailwindcss()],
		server: {
			watch: {
				ignored: ["**/package/**", "**/Firefly-docs/**"],
			},
		},
		resolve: {
			alias: {
				// Vite resolves browser exports in module workers too. These two
				// Markdown helpers need their DOM-free entry points there.
				...(dynamic ? {
					"decode-named-character-reference": fileURLToPath(import.meta.resolve("decode-named-character-reference")),
					"hast-util-from-html-isomorphic": fileURLToPath(import.meta.resolve("hast-util-from-html-isomorphic")),
				} : {}),
				"@rehype-callouts-theme": `rehype-callouts/theme/${siteConfig.post.rehypeCallouts.theme}`,
			},
		},
		build: {
			minify: "esbuild",
			esbuildOptions: {
				minify: true,
				// 删除 debugger 语句；console.log / console.debug 无副作用，未使用返回值时会被 dead code elimination 移除，
				// console.warn / console.error 保留，确保生产环境出错时仍有日志可查
				drop: ["debugger"],
				pure: ["console.log", "console.debug"],
			},
			rollupOptions: {
				onwarn(warning, warn) {
					// temporarily suppress this warning
					if (
						warning.message.includes("is dynamically imported by") &&
						warning.message.includes("but also statically imported by")
					) {
						return;
					}
					warn(warning);
				},
			},
			// CSS 优化
			cssCodeSplit: true,
			cssMinify: "esbuild",
			assetsInlineLimit: 4096,
		},
	},
});
