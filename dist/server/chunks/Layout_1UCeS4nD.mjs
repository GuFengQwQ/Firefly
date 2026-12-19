import { D as renderHead, E as maybeRenderHead, F as unescapeHTML, M as addAttribute, N as defineScriptVars, O as createRenderInstruction, S as renderSlot, T as renderTemplate, h as renderComponent, i as defineStyleVars, o as templateEnter, s as templateExit } from "./jsx-runtime_14Q5_a5V.mjs";
import { u as createComponent } from "./consts_CcHM3vWH.mjs";
import { c as createAstro, i as $$Font } from "./_astro_assets_DqPSQMY8.mjs";
import { _ as getOgLocale, a as getSearchUrl, d as i18n, f as navbarMode, g as siteConfig, h as displaySettingsConfig, t as getCanonicalUrl, u as url, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { t as profileConfig } from "./profileConfig_DjEehLbA.mjs";
import * as path from "node:path";
// node_modules/.pnpm/@astrojs+runtime@0.1.4/node_modules/@astrojs/runtime/dist/internal/server/render/script.js
/**
* Relies on the `renderScript: true` compiler option
* @experimental
*/
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
// src/config/analyticsConfig.ts
var analyticsConfig = {
	googleAnalyticsId: "",
	microsoftClarityId: "",
	umamiAnalytics: {
		websiteId: "",
		scriptUrl: "https://cloud.umami.is/script.js",
		replaysScriptUrl: "https://cloud.umami.is/recorder.js",
		trackOutboundLinks: true,
		collectWebVitals: false,
		replays: {
			enabled: false,
			sampleRate: .15,
			maskLevel: "moderate",
			maxDuration: 3e5,
			blockSelector: ""
		}
	},
	la51Analytics: {
		Id: "",
		sdkUrl: "",
		ck: "",
		autoTrack: false,
		hashMode: false,
		screenRecord: true
	}
};
// src/config/backgroundWallpaper.ts
var themeWallpapers = {
	desktop: [
		"assets/images/DesktopWallpaper/d1.webp",
		"assets/images/DesktopWallpaper/d2.webp",
		"assets/images/DesktopWallpaper/d3.webp",
		"assets/images/DesktopWallpaper/d4.webp",
		"assets/images/DesktopWallpaper/d5.webp",
		"assets/images/DesktopWallpaper/d6.webp"
	],
	mobile: [
		"assets/images/MobileWallpaper/m1.webp",
		"assets/images/MobileWallpaper/m2.webp",
		"assets/images/MobileWallpaper/m3.webp",
		"assets/images/MobileWallpaper/m4.webp",
		"assets/images/MobileWallpaper/m5.webp",
		"assets/images/MobileWallpaper/m6.webp",
		"assets/images/MobileWallpaper/m7.webp"
	]
};
var backgroundWallpaper = {
	mode: "fullscreen",
	playerEnable: false,
	/**
	* 背景图片配置
	* 图片路径支持三种格式：
	* 1. public 目录（以 "/" 开头，不优化）："/assets/images/banner.avif"
	* 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间，推荐）："assets/images/banner.avif"
	* 3. 远程 URL："https://example.com/banner.jpg"
	* 注意：远程URL和public目录的图片不会被优化，请确保图片体积足够小以免影响加载速度
	*
	* 建议不要替换d1-d6，m1-m6这些默认示例图片，但你可以删除掉节省空间
	* 因为以后可能会更换示例图片，导致你自定义的图片被覆盖
	* 所以建议使用自己的图片的时候命名为其他名称，不要使用d1-d6，m1-m6这些名称
	*
	* 如果只使用一张图片或者使用随机图API，推荐直接使用字符串格式：
	* desktop: "https://t.alcy.cc/pc",   // 随机图API
	* desktop: "assets/images/DesktopWallpaper/d1.avif", // 单张图片
	*
	* mobile: "https://t.alcy.cc/mp", // 随机图API
	* mobile: "assets/images/MobileWallpaper/m1.avif", // 单张图片
	*
	* 支持配置多张图片（数组），每次刷新页面随机显示一张：
	* desktop: [
	* "assets/images/DesktopWallpaper/d1.avif",
	* "assets/images/DesktopWallpaper/d2.avif",
	* ],
	*
	* mobile:[
	*   "assets/images/MobileWallpaper/m1.avif",
	*   "assets/images/MobileWallpaper/m2.avif",
	* ],
	*/
	src: {
		get desktop() {
			const value = globalThis.__firefly?.settings().desktopWallpaper;
			return value ? value.split("\n") : [...themeWallpapers.desktop];
		},
		get mobile() {
			const value = globalThis.__firefly?.settings().mobileWallpaper;
			return value ? value.split("\n") : [...themeWallpapers.mobile];
		},
		playerUrl: ""
	},
	common: {
		dimOpacity: .2,
		playerMode: "random",
		homeText: {
			enable: true,
			get title() {
				return globalThis.__firefly?.settings().bannerTitle ?? "笨比小枫的小站~";
			},
			titleSize: "4.5rem",
			get subtitle() {
				return globalThis.__firefly?.settings().bannerSubtitles.split(/\r?\n/).map((line) => line.trim()).filter(Boolean) ?? [];
			},
			subtitleSize: "1.5rem",
			typewriter: {
				get enable() {
					return globalThis.__firefly?.settings().typewriter ?? false;
				},
				speed: 100,
				deleteSpeed: 50,
				pauseTime: 2e3
			},
			get linksEnable() {
				return globalThis.__firefly?.settings().bannerLinks ?? true;
			},
			links: [{
				name: "GitHub",
				icon: "fa7-brands:github",
				url: "https://github.com/GuFengQwQ",
				showName: true
			}, {
				name: "bilibili",
				icon: "thesvg-color:bilibili",
				url: "https://space.bilibili.com/408272116",
				showName: true
			}]
		},
		carousel: {
			enable: false,
			interval: 5e3,
			transitionEffect: "zoom"
		},
		waves: { enable: {
			desktop: true,
			mobile: true
		} },
		gradient: {
			enable: {
				desktop: true,
				mobile: true
			},
			height: "10%"
		}
	},
	banner: {
		position: "0% 20%",
		postInfo: { mode: "meta" },
		navbar: {
			transparentMode: "semi",
			blur: 12
		}
	},
	overlay: {
		zIndex: -1,
		opacity: .8,
		blur: 10,
		cardOpacity: .6
	},
	fullscreen: {
		layout: "classic",
		position: "center",
		navbar: {
			transparentMode: "semifull",
			blur: 12
		},
		blurRamp: { enable: {
			desktop: true,
			mobile: true
		} }
	}
};
// src/config/dynamicConfig.ts
var dynamicConfig = {
	title: "",
	description: "",
	profileUrl: "/about/",
	showComment: true,
	itemsPerPage: 20,
	apiUrl: "/api/dynamic.json",
	memos: {
		enable: false,
		apiUrl: "https://memos.example.com",
		parent: "users/xiaye"
	}
};
// src/config/expressiveCodeConfig.ts
/**
* expressive-code配置
* @see https://expressive-code.com/
* 修改本配置后需要重启Astro开发服务器才能生效
*/
var expressiveCodeConfig = {
	darkTheme: "one-dark-pro",
	lightTheme: "one-light",
	pluginCollapsible: {
		enable: true,
		lineThreshold: 15,
		previewLines: 8,
		defaultCollapsed: true
	},
	pluginLanguageBadge: { enable: true },
	pluginLanguageLogo: {
		enable: false,
		color: "mono",
		excludedLangs: []
	}
};
// src/config/fontConfig.ts
var fontConfig = {
	enable: true,
	selected: ["--font-misans"],
	bannerTitleFont: "--font-maple-mono",
	bannerSubtitleFont: "--font-maple-mono",
	navbarTitleFont: "--font-maple-mono",
	codeFont: "--font-consolas",
	subsetFonts: {
		"--font-greatvibes": { extraChars: "" },
		"--font-maple-mono": {},
		"--font-consolas": {}
	}
};
// src/config/musicConfig.ts
var musicPlayerConfig = {
	showInNavbar: false,
	showInSidebar: false,
	showFloatingPlayer: true,
	mode: "meting",
	volume: .7,
	playMode: "random",
	showLyrics: false,
	showFloatingLyrics: true,
	meting: {
		api: "https://api.i-meto.com/meting/api?server=:server&type=:type&id=:id&r=:r",
		server: "netease",
		type: "playlist",
		id: "6736613192",
		auth: "",
		fallbackApis: ["https://api.injahow.cn/meting/?server=:server&type=:type&id=:id", "https://api.moeyao.cn/meting/?server=:server&type=:type&id=:id"]
	},
	local: { playlist: [] }
};
// src/constants/constants.ts
var LIGHT_MODE = "light";
var DARK_MODE = "dark";
var SYSTEM_MODE = "system";
var DEFAULT_THEME = LIGHT_MODE;
var WALLPAPER_BANNER = "banner";
var WALLPAPER_FULLSCREEN = "fullscreen";
var WALLPAPER_OVERLAY = "overlay";
// src/utils/layout-utils.ts
var toArray = (src) => {
	if (!src) return [];
	if (Array.isArray(src)) return src;
	return [src];
};
var getBackgroundImages = () => {
	const bgSrc = backgroundWallpaper.src;
	if (typeof bgSrc === "object" && bgSrc !== null && !Array.isArray(bgSrc) && ("desktop" in bgSrc || "mobile" in bgSrc)) {
		const srcObj = bgSrc;
		const desktopImages = toArray(srcObj.desktop);
		const mobileImages = toArray(srcObj.mobile);
		return {
			desktop: desktopImages.length > 0 ? desktopImages : mobileImages,
			mobile: mobileImages.length > 0 ? mobileImages : desktopImages,
			isMultiple: desktopImages.length > 1 || mobileImages.length > 1
		};
	}
	const images = toArray(bgSrc);
	return {
		desktop: images,
		mobile: images,
		isMultiple: images.length > 1
	};
};
var isHomePage = (pathname) => {
	const baseUrl = "/";
	const baseUrlNoSlash = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
	if (pathname === baseUrl) return true;
	if (pathname === baseUrlNoSlash) return true;
	if (pathname === "/") return true;
	return false;
};
// src/components/analytics/GoogleAnalytics.astro
createAstro("https://blog.GuFengQwQ.top");
var $$GoogleAnalytics = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$GoogleAnalytics;
	const { analyticsId } = Astro.props;
	return renderTemplate`<!-- Google tag (gtag.js) --><script data-swup-ignore-script async${addAttribute(`https://www.googletagmanager.com/gtag/js?id=${analyticsId}`, "src")}><\/script><script data-swup-ignore-script>(function(){${defineScriptVars({ analyticsId })}window.dataLayer = window.dataLayer || [];

function gtag() {
    dataLayer.push(arguments);
}

gtag('js', new Date());
gtag('config', analyticsId);
})();<\/script>`;
}, "/src/components/analytics/GoogleAnalytics.astro", void 0);
// src/components/analytics/La51Analytics.astro
createAstro("https://blog.GuFengQwQ.top");
var $$La51Analytics = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$La51Analytics;
	const { analyticsId, sdkUrl, ck, autoTrack = true, hashMode = false, screenRecord = true } = Astro.props;
	return renderTemplate`<script data-swup-ignore-script>(function(){${defineScriptVars({
		analyticsId,
		sdkUrl,
		ck,
		autoTrack,
		hashMode,
		screenRecord
	})}
	!(function (p) {
		"use strict";
		!(function () {
			var s = window,
				e = document,
				i = p,
				c = sdkUrl || "".concat(
					"https:" === e.location.protocol ? "https://" : "http://",
					"sdk.51.la/js-sdk-pro.min.js"
				),
				n = e.createElement("script"),
				r = e.getElementsByTagName("script")[0];
			(n.type = "text/javascript"),
				n.setAttribute("charset", "UTF-8"),
				(n.async = !0),
				(n.src = c),
				(n.id = "LA_COLLECT"),
				(i.d = n);
			var o = function () {
				s.LA.ids.push(i);
			};
			s.LA
				? s.LA.ids && o()
				: ((s.LA = p), (s.LA.ids = []), o()),
				r.parentNode.insertBefore(n, r);
		})();
	})({ id: analyticsId, ck: ck || analyticsId, autoTrack: autoTrack, hashMode: hashMode, screenRecord: screenRecord });
})();<\/script>`;
}, "/src/components/analytics/La51Analytics.astro", void 0);
// src/components/analytics/MicrosoftClarity.astro
createAstro("https://blog.GuFengQwQ.top");
var $$MicrosoftClarity = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$MicrosoftClarity;
	const { clarityId } = Astro.props;
	return renderTemplate`<script data-swup-ignore-script>(function(){${defineScriptVars({ clarityId })}
    (function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", clarityId);
})();<\/script>`;
}, "/src/components/analytics/MicrosoftClarity.astro", void 0);
// src/components/analytics/UmamiAnalytics.astro
createAstro("https://blog.GuFengQwQ.top");
var $$UmamiAnalytics = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$UmamiAnalytics;
	const { websiteId, scriptUrl, replaysScriptUrl, trackOutboundLinks = true, collectWebVitals = false, replays } = Astro.props;
	const replaysEnabled = replays?.enabled ?? false;
	const replaysSampleRate = replays?.sampleRate ?? .15;
	const replaysMaskLevel = replays?.maskLevel ?? "moderate";
	const replaysMaxDuration = replays?.maxDuration ?? 3e5;
	const replaysBlockSelector = replays?.blockSelector?.trim();
	return renderTemplate`<script data-swup-ignore-script defer${addAttribute(scriptUrl, "src")}${addAttribute(websiteId, "data-website-id")}${addAttribute(collectWebVitals ? "true" : void 0, "data-performance")}><\/script>${replaysEnabled && renderTemplate`<script data-swup-ignore-script defer${addAttribute(replaysScriptUrl, "src")}${addAttribute(websiteId, "data-website-id")}${addAttribute(String(replaysSampleRate), "data-sample-rate")}${addAttribute(replaysMaskLevel, "data-mask-level")}${addAttribute(String(replaysMaxDuration), "data-max-duration")}${addAttribute(replaysBlockSelector || void 0, "data-block-selector")}><\/script>`}${trackOutboundLinks && renderTemplate`<script data-swup-ignore-script>
			;(() => {
				const name = 'outbound-link-click'

				const applyOutboundTracking = () => {
					document.querySelectorAll('a').forEach((a) => {
						if (
							a.host !== window.location.host &&
							!a.getAttribute('data-umami-event')
						) {
							a.setAttribute('data-umami-event', name)
							a.setAttribute('data-umami-event-url', a.href)
						}
					})
				}

				if (document.readyState === 'loading') {
					document.addEventListener('DOMContentLoaded', applyOutboundTracking, {
						once: true,
					})
				} else {
					applyOutboundTracking()
				}

				document.addEventListener('astro:page-load', applyOutboundTracking)
			})()
		<\/script>`}`;
}, "/src/components/analytics/UmamiAnalytics.astro", void 0);
// src/components/features/CodeGroupManager.astro
var $$CodeGroupManager = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "/src/components/features/CodeGroupManager.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/CodeGroupManager.astro", void 0);
// src/components/features/FancyboxManager.astro
var $$FancyboxManager = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "/src/components/features/FancyboxManager.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/FancyboxManager.astro", void 0);
// src/components/features/FloatingLyrics.astro
var $$FloatingLyrics = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div id="floating-lyrics" class="floating-lyrics" role="region"${addAttribute(i18n(I18nKey.musicFloatingLyrics), "aria-label")}><div class="floating-lyrics-panel"><div class="floating-lyrics-viewport"><div class="floating-lyrics-track"></div></div><div class="floating-lyrics-actions"><button type="button" class="floating-lyrics-close"${addAttribute(i18n(I18nKey.musicCloseFloatingLyrics), "aria-label")}${addAttribute(i18n(I18nKey.musicCloseFloatingLyrics), "title")}><svg class="floating-lyrics-close-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"></path></svg></button></div></div></div><script>
(function () {
    var el = document.getElementById('floating-lyrics');
    if (!el) return;

    // 组件位于 swup 容器之外，换页后会重跑本脚本，用单例守卫避免重复绑定
    var prev = window.__fireflyFloatingLyrics;
    if (prev && prev.el === el && document.contains(el)) return;

    var mgr = window.__fireflyMusic;
    if (!mgr) return;

    var track = el.querySelector('.floating-lyrics-track');
    var viewport = el.querySelector('.floating-lyrics-viewport');
    var closeBtn = el.querySelector('.floating-lyrics-close');
    if (!track || !viewport || !closeBtn) return;

    var reduceMotion = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    var lyrics = [];
    var currentIndex = -1;
    // armed：播放开始后才允许显示；点 X 关闭会置 false，再次播放时恢复
    var armed = false;
    var visible = false;
    var wasPlaying = false;

    // 去掉行尾的中文译文（如「人はみんな幸福を願い (人们都祈求幸福)」），
    // 但保留 (yeah)、(ラララ) 这类有意义的括号内容，避免误删歌词
    function getOriginalText(text) {
        var match = text.match(/\\s*[(（]([^()（）]+)[)）]\\s*$/);
        if (!match) return text;
        var inner = match[1];
        var main = text.slice(0, match.index).trim();
        // 括号内是中文、且原文含假名或拉丁字母时，才判定为译文
        if (main && /[\\u4e00-\\u9fff]/.test(inner) && /[\\u3040-\\u30ffA-Za-z]/.test(main)) {
            return main;
        }
        return text;
    }

    function syncOffset() {
        if (!visible) return;
        document.body.style.setProperty('--floating-lyrics-height', el.offsetHeight + 'px');
    }

    function setVisible(next) {
        if (visible === next) return;
        visible = next;
        el.classList.toggle('is-visible', next);
        document.body.classList.toggle('floating-lyrics-visible', next);
        if (next) {
            syncOffset();
            // 重新显示时直接定位到当前句，避免从顶部滚动
            if (currentIndex >= 0) scrollToIndex(currentIndex, true);
        } else {
            document.body.style.removeProperty('--floating-lyrics-height');
        }
    }

    function getLineEl(index) {
        return track.querySelector('.floating-lyrics-line[data-index="' + index + '"]');
    }

    function scrollToIndex(index, immediate) {
        var lineEl = getLineEl(index);
        if (!lineEl || !viewport.clientHeight) return;
        var top = lineEl.offsetTop - (viewport.clientHeight - lineEl.offsetHeight) / 2;
        if (top < 0) top = 0;
        if (immediate || reduceMotion) {
            viewport.scrollTop = top;
        } else {
            viewport.scrollTo({ top: top, behavior: 'smooth' });
        }
    }

    function renderLyrics() {
        currentIndex = -1;
        track.textContent = '';
        if (lyrics.length === 0) {
            viewport.scrollTop = 0;
            return;
        }

        var frag = document.createDocumentFragment();
        lyrics.forEach(function (line, index) {
            var item = document.createElement('div');
            item.className = 'floating-lyrics-line';
            item.dataset.index = String(index);
            item.textContent = getOriginalText(line.text);
            frag.appendChild(item);
        });
        track.appendChild(frag);

        var s = mgr.getState();
        updateIndex(s.currentLrcIndex, true);
        if (s.currentLrcIndex < 0) viewport.scrollTop = 0;
    }

    function updateIndex(index, immediate) {
        if (!immediate && index === currentIndex) return;

        var prevEl = currentIndex >= 0 ? getLineEl(currentIndex) : null;
        if (prevEl) prevEl.classList.remove('is-active');

        currentIndex = index;
        if (index < 0) return;

        var lineEl = getLineEl(index);
        if (lineEl) lineEl.classList.add('is-active');
        scrollToIndex(index, immediate);
    }

    function syncVisibility() {
        setVisible(armed && lyrics.length > 0);
    }

    // 管理器事件
    window.addEventListener('fm:lyrics', function (e) {
        lyrics = (e.detail && e.detail.lyrics) || [];
        renderLyrics();
        syncVisibility();
    });

    window.addEventListener('fm:lrc-index', function (e) {
        updateIndex(e.detail ? e.detail.index : -1);
    });

    window.addEventListener('fm:play-state', function (e) {
        var isPlaying = !!(e.detail && e.detail.isPlaying);
        // 只在「暂停 → 播放」的跳变时恢复显示：同一次播放会收到重复的 true 通知，
        // 若用户在这期间点了 X，不应被重复通知重新打开
        if (isPlaying && !wasPlaying) armed = true;
        wasPlaying = isPlaying;
        syncVisibility();
    });

    closeBtn.addEventListener('click', function () {
        armed = false;
        setVisible(false);
        closeBtn.blur();
    });

    window.addEventListener('resize', function () {
        syncOffset();
        if (visible && currentIndex >= 0) scrollToIndex(currentIndex, true);
    });

    // 迟到挂载时按管理器状态同步一次
    (function initialSync() {
        var s = mgr.getState();
        if (!s.initialized) return;
        lyrics = s.lyrics || [];
        renderLyrics();
        armed = !!s.isPlaying;
        wasPlaying = !!s.isPlaying;
        syncVisibility();
    })();

    window.__fireflyFloatingLyrics = { el: el };
})();
<\/script>`;
}, "/src/components/features/FloatingLyrics.astro", void 0);
// src/utils/fontHelper.ts
/**
* 从 fontConfig 中收集所有实际使用的字体 CSS 变量名。
*
* 包括：
* - selected 中的非 "system" 值
* - bannerTitleFont / bannerSubtitleFont / navbarTitleFont 区域覆盖
* - codeFont 代码块字体
*
* @returns 去重后的 CSS 变量名集合（如 "--font-inter"）
*/
function collectUsedFontCssVars(config) {
	const used = /* @__PURE__ */ new Set();
	const sel = config.selected;
	if (Array.isArray(sel)) {
		for (const v of sel) if (v !== "system") used.add(v);
	} else if (sel !== "system") used.add(sel);
	if (config.bannerTitleFont) used.add(config.bannerTitleFont);
	if (config.bannerSubtitleFont) used.add(config.bannerSubtitleFont);
	if (config.navbarTitleFont) used.add(config.navbarTitleFont);
	if (config.codeFont) used.add(config.codeFont);
	return used;
}
// src/components/features/FontSetup.astro
var $$FontSetup = createComponent(($$result, $$props, $$slots) => {
	const allCssVars = fontConfig.enable ? collectUsedFontCssVars(fontConfig) : /* @__PURE__ */ new Set();
	const selectedIds = fontConfig.enable && fontConfig.selected ? Array.isArray(fontConfig.selected) ? fontConfig.selected : [fontConfig.selected] : [];
	const SYSTEM_FONT_STACK = "system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, sans-serif";
	const MONO_FONT_STACK = "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace";
	const selectedFontVars = selectedIds.filter((v) => v !== "system");
	const bodyFontFamily = selectedFontVars.length > 0 ? [...selectedFontVars.map((v) => `var(${v})`), SYSTEM_FONT_STACK].join(", ") : SYSTEM_FONT_STACK;
	const bannerTitleFontVar = fontConfig.enable ? fontConfig.bannerTitleFont || "" : "";
	const bannerSubtitleFontVar = fontConfig.enable ? fontConfig.bannerSubtitleFont || "" : "";
	const navbarTitleFontVar = fontConfig.enable ? fontConfig.navbarTitleFont || "" : "";
	const codeFontVar = fontConfig.enable ? fontConfig.codeFont || "" : "";
	const codeFontFamily = codeFontVar ? `var(${codeFontVar}, ${MONO_FONT_STACK})` : MONO_FONT_STACK;
	return renderTemplate`<!-- Astro Font API: 自动下载、缓存并生成优化的 @font-face -->${Array.from(allCssVars).map((cssVar) => renderTemplate`${renderComponent($$result, "Font", $$Font, {
		"cssVariable": cssVar,
		"preload": selectedFontVars.includes(cssVar)
	})}`)}<!-- 区域字体 CSS 变量 + body 字体 --><!-- --font-code 无条件输出，即使关闭自定义字体，行内代码和代码块也要保持等宽字体 --><style>${unescapeHTML(`
  :root {
    --font-code: ${codeFontFamily};
    ${bannerTitleFontVar ? `--font-banner-title: var(${bannerTitleFontVar}, inherit);` : ""}
    ${bannerSubtitleFontVar ? `--font-banner-subtitle: var(${bannerSubtitleFontVar}, inherit);` : ""}
    ${navbarTitleFontVar ? `--font-navbar-title: var(${navbarTitleFontVar}, inherit);` : ""}
  }

  ${fontConfig.enable && (bannerTitleFontVar || bannerSubtitleFontVar || navbarTitleFontVar || selectedFontVars.length > 0) ? `body {
      font-family: ${bodyFontFamily};
    }` : ""}
`)}</style>${renderScript($$result, "/src/components/features/FontSetup.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/FontSetup.astro", void 0);
// src/components/features/GithubCardManager.astro
var $$GithubCardManager = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "/src/components/features/GithubCardManager.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/GithubCardManager.astro", void 0);
// src/components/features/MusicManager.astro
var $$MusicManager = createComponent(($$result, $$props, $$slots) => {
	const config = musicPlayerConfig;
	const localPlaylist = config.mode === "local" && config.local?.playlist ? config.local.playlist.map((song) => {
		const isFullUrl = (path) => /^https?:\/\//.test(path);
		return {
			name: song.name,
			artist: song.artist,
			url: isFullUrl(song.url) ? song.url : url(song.url),
			pic: song.cover ? isFullUrl(song.cover) ? song.cover : url(song.cover) : void 0,
			lrc: song.lrc ? isFullUrl(song.lrc) ? song.lrc : url(song.lrc) : void 0
		};
	}) : [];
	const managerConfigStr = JSON.stringify({
		siteTitle: siteConfig.title,
		mode: config.mode,
		meting: config.meting,
		localPlaylist,
		volume: config.volume ?? .7,
		playMode: config.playMode ?? "list",
		showLyrics: config.showLyrics ?? true,
		i18n: {
			noPlaying: i18n(I18nKey.musicNoPlaying),
			lyrics: i18n(I18nKey.musicLyrics),
			volume: i18n(I18nKey.musicVolume),
			playMode: i18n(I18nKey.musicPlayMode),
			prev: i18n(I18nKey.musicPrev),
			next: i18n(I18nKey.musicNext),
			playlist: i18n(I18nKey.musicPlaylist),
			noLyrics: i18n(I18nKey.musicNoLyrics),
			loadingLyrics: i18n(I18nKey.musicLoadingLyrics),
			failedLyrics: i18n(I18nKey.musicFailedLyrics),
			noSongs: i18n(I18nKey.musicNoSongs),
			error: i18n(I18nKey.musicError),
			play: i18n(I18nKey.musicPlay),
			pause: i18n(I18nKey.musicPause),
			progress: i18n(I18nKey.musicProgress),
			noCover: i18n(I18nKey.musicNoCover)
		}
	});
	return renderTemplate`<script data-swup-ignore-script>(function(){${defineScriptVars({ managerConfigStr })}
(function () {
    // Singleton guard – only create once
    if (window.__fireflyMusic) return;

    var config = JSON.parse(managerConfigStr);

    // ── Helpers ──────────────────────────────────────────────
    function formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';
        var min = Math.floor(seconds / 60);
        var sec = Math.floor(seconds % 60);
        return min + ':' + (sec < 10 ? '0' : '') + sec;
    }

    function parseLRC(lrc) {
        if (!lrc) return [];
        var lines = lrc.split('\\n');
        var result = [];
        var timeReg = /\\[(\\d{2}):(\\d{2})\\.(\\d{2,3})\\]/g;
        lines.forEach(function (line) {
            var matches = Array.from(line.matchAll(timeReg));
            if (matches.length > 0) {
                var text = line.replace(timeReg, '').trim();
                if (text) {
                    matches.forEach(function (match) {
                        var m = parseInt(match[1]);
                        var s = parseInt(match[2]);
                        var ms = parseInt(match[3]);
                        var time = m * 60 + s + ms / (match[3].length === 3 ? 1000 : 100);
                        result.push({ time: time, text: text });
                    });
                }
            }
        });
        return result.sort(function (a, b) { return a.time - b.time; });
    }

    // ── Audio element (persistent, attached to body) ────────
    var audio = document.createElement('audio');
    audio.crossOrigin = 'anonymous';
    audio.style.display = 'none';
    audio.preload = 'none'; // 阻止浏览器预加载和自动恢复播放
    document.body.appendChild(audio);
    audio.pause(); // 确保不自动播放

    // ── State ────────────────────────────────────────────────
    var loadVersion = 0; // incremented on each loadTrack to discard stale play() results
    var state = {
        playlist: [],
        currentIndex: 0,
        isPlaying: false,
        playMode: 0, // 0: list, 1: one, 2: random
        volume: localStorage.getItem('music-player-volume') !== null
            ? parseFloat(localStorage.getItem('music-player-volume'))
            : (config.volume || 0.7),
        isMuted: false,
        lyrics: [],
        currentLrcIndex: -1,
        initialized: false,
        initializing: false,
        error: null
    };

    // Map config playMode string to number
    if (config.playMode === 'random') state.playMode = 2;
    else if (config.playMode === 'one') state.playMode = 1;
    else state.playMode = 0;

    // ── Event helpers ────────────────────────────────────────
    function emit(name, detail) {
        window.dispatchEvent(new CustomEvent(name, { detail: detail || {} }));
    }

    // ── Media Session & Play State helpers ───────────────────
    function getAbsoluteUrl(url) {
        if (!url) return "";
        try {
            return new URL(url, window.location.href).href;
        } catch (e) {
            return url;
        }
    }

    function updateMediaSessionPlaybackState(playbackState) {
        if ("mediaSession" in navigator) {
            try {
                navigator.mediaSession.playbackState = playbackState;
            } catch (e) {
                // Ignore
            }
        }
    }

    function updateMediaSessionMetadata(track) {
        if (!("mediaSession" in navigator) || !window.MediaMetadata) return;
        if (!track) {
            navigator.mediaSession.metadata = null;
            return;
        }
        var artwork = [];
        if (track.pic) {
            var picUrl = getAbsoluteUrl(track.pic);
            artwork = [
                { src: picUrl, sizes: "96x96" },
                { src: picUrl, sizes: "128x128" },
                { src: picUrl, sizes: "192x192" },
                { src: picUrl, sizes: "256x256" },
                { src: picUrl, sizes: "384x384" },
                { src: picUrl, sizes: "512x512" }
            ];
        }
        try {
            navigator.mediaSession.metadata = new MediaMetadata({
                title: track.name || "",
                artist: track.artist || "",
                album: config.siteTitle || "Firefly Music",
                artwork: artwork
            });
        } catch (e) {
            console.warn("Failed to set MediaMetadata:", e);
        }
    }

    var lastPositionUpdate = 0;
    function updateMediaSessionPositionState(force) {
        if (!("mediaSession" in navigator) || !("setPositionState" in navigator.mediaSession)) return;
        var now = Date.now();
        if (!force && now - lastPositionUpdate < 1000) return;
        lastPositionUpdate = now;
        if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration) && audio.duration > 0) {
            try {
                navigator.mediaSession.setPositionState({
                    duration: audio.duration,
                    playbackRate: audio.playbackRate || 1,
                    position: Math.min(Math.max(0, audio.currentTime), audio.duration)
                });
            } catch (e) {
                // Ignore
            }
        }
    }

    function emitPlayState(isPlaying, force) {
        if (!force && state.isPlaying === isPlaying) return;
        state.isPlaying = isPlaying;
        if (isPlaying) {
            state.error = null;
            updateMediaSessionPlaybackState("playing");
        } else {
            updateMediaSessionPlaybackState("paused");
        }
        updateMediaSessionPositionState(true);
        emit("fm:play-state", { isPlaying: isPlaying });
    }

    function setupMediaSession() {
        if (!("mediaSession" in navigator)) return;
        if (!state.playlist || state.playlist.length === 0) return;

        var actions = [
            ["play", function () {
                if (!state.playlist || state.playlist.length === 0) return;
                if (audio.paused) {
                    audio.play().catch(function (e) {
                        if (e.name === "AbortError") return;
                        console.warn("Playback failed:", e);
                    });
                }
            }],
            ["pause", function () {
                if (!audio.paused) {
                    audio.pause();
                }
            }],
            ["previoustrack", function () {
                playPrev();
            }],
            ["nexttrack", function () {
                playNext(false);
            }],
            ["seekto", function (details) {
                if (details && details.seekTime !== undefined && details.seekTime !== null && !isNaN(details.seekTime)) {
                    seekToTime(details.seekTime);
                }
            }],
            ["seekbackward", function (details) {
                var offset = (details && details.seekOffset) || 10;
                seekToTime(audio.currentTime - offset);
            }],
            ["seekforward", function (details) {
                var offset = (details && details.seekOffset) || 10;
                seekToTime(audio.currentTime + offset);
            }],
            ["stop", function () {
                audio.pause();
                audio.currentTime = 0;
            }]
        ];

        actions.forEach(function (pair) {
            try {
                navigator.mediaSession.setActionHandler(pair[0], pair[1]);
            } catch (e) {
                // Ignore unsupported actions in current browser
            }
        });
    }

    // ── Meting fetch ─────────────────────────────────────────
    async function fetchMetingData() {
        if (!config.meting) return;
        var m = config.meting;
        var apis = [m.api].concat(m.fallbackApis || []);

        for (var i = 0; i < apis.length; i++) {
            var baseApi = apis[i];
            if (!baseApi) continue;
            try {
                var fetchUrl = baseApi
                    .replace(':server', m.server)
                    .replace(':type', m.type)
                    .replace(':id', m.id)
                    .replace(':r', Math.random());
                if (m.auth) fetchUrl += '&auth=' + m.auth;

                var res = await fetch(fetchUrl);
                if (!res.ok) throw new Error('HTTP ' + res.status);
                var data = await res.json();

                if (Array.isArray(data) && data.length > 0) {
                    state.playlist = data.map(function (item) {
                        return {
                            name: item.title || item.name || 'Unknown',
                            artist: item.author || item.artist || 'Unknown',
                            url: item.url,
                            pic: item.pic || item.cover || '',
                            lrc: item.lrc
                        };
                    });
                    return;
                }
            } catch (e) {
                console.warn('Meting API failed for ' + baseApi, e);
            }
        }
        throw new Error('All Meting APIs failed');
    }

    // ── Lyrics ───────────────────────────────────────────────
    function loadLyrics(track) {
        // 记录本次歌词请求对应的加载版本；切歌后旧请求才返回时必须丢弃，
        // 否则上一首的歌词会覆盖当前曲目（并广播到所有视图）。
        var ver = loadVersion;
        state.lyrics = [];
        state.currentLrcIndex = -1;

        if (!track.lrc) {
            emit('fm:lyrics', { lyrics: [], status: 'none' });
            return;
        }

        var isLrcUrl = /^(https?:)?\\/\\//.test(track.lrc)
            || track.lrc.startsWith('/')
            || /\\.(lrc|txt)(\\?|#|$)/i.test(track.lrc);

        if (isLrcUrl) {
            emit('fm:lyrics', { lyrics: [], status: 'loading' });
            fetch(track.lrc)
                .then(function (r) { return r.text(); })
                .then(function (text) {
                    if (ver !== loadVersion) return; // 已切歌，丢弃过期响应
                    state.lyrics = parseLRC(text);
                    emit('fm:lyrics', { lyrics: state.lyrics, status: 'loaded' });
                })
                .catch(function () {
                    if (ver !== loadVersion) return;
                    state.lyrics = [];
                    emit('fm:lyrics', { lyrics: [], status: 'failed' });
                });
        } else {
            state.lyrics = parseLRC(track.lrc);
            emit('fm:lyrics', { lyrics: state.lyrics, status: state.lyrics.length > 0 ? 'loaded' : 'none' });
        }
    }

    var currentTrackUrls = [];
    var currentTrackUrlIndex = 0;
    var errorSkipTimeout = null;

    function tryPlayCurrentTrackUrl(autoPlay, ver) {
        if (ver !== loadVersion) return;
        var playUrl = currentTrackUrls[currentTrackUrlIndex];
        audio.src = playUrl;

        if (autoPlay) {
            audio.play().then(function () {
                if (ver !== loadVersion) return; // stale, discard
                emitPlayState(true, true);
            }).catch(function (e) {
                if (ver !== loadVersion) return; // stale, discard
                if (e.name === 'AbortError') return; // interrupted by new load
                console.warn('Autoplay blocked:', e);
                emitPlayState(false, true);
            });
        } else {
            emitPlayState(false, true);
        }
    }

    // ── Track loading ────────────────────────────────────────
    function loadTrack(index, autoPlay) {
        if (index < 0 || index >= state.playlist.length) return;
        state.currentIndex = index;
        var track = state.playlist[index];
        var ver = ++loadVersion;

        if (errorSkipTimeout) {
            clearTimeout(errorSkipTimeout);
            errorSkipTimeout = null;
        }

        currentTrackUrls = [track.url];
        currentTrackUrlIndex = 0;

        var matchId = track.url.match(/[?&]id=([^&]+)/);
        var matchServer = track.url.match(/[?&]server=([^&]+)/);
        if (matchId && matchServer && config.meting && config.meting.fallbackApis) {
            config.meting.fallbackApis.forEach(function (fallback) {
                var fallbackUrl = fallback
                    .replace(':server', matchServer[1])
                    .replace(':type', 'url')
                    .replace(':id', matchId[1]);
                if (currentTrackUrls.indexOf(fallbackUrl) === -1) {
                    currentTrackUrls.push(fallbackUrl);
                }
            });
        }

        loadLyrics(track);

        updateMediaSessionMetadata(track);

        emit('fm:track', { index: index, track: track, autoPlay: !!autoPlay });

        tryPlayCurrentTrackUrl(autoPlay, ver);
    }

    // ── Playback controls ────────────────────────────────────
    function togglePlay() {
        if (!state.playlist || state.playlist.length === 0) return;
        if (audio.paused) {
            audio.play().then(function () {
                emitPlayState(true);
            }).catch(function (e) {
                if (e.name === 'AbortError') return;
                console.warn('Playback failed:', e);
            });
        } else {
            audio.pause();
            emitPlayState(false);
        }
    }

    function playNext(auto) {
        if (state.playlist.length === 0) return;
        if (state.playMode === 1 && auto) {
            audio.currentTime = 0;
            audio.play().catch(function (e) {
                if (e.name === 'AbortError') return;
                console.warn('Playback failed:', e);
            });
            return;
        }
        var nextIndex;
        if (state.playMode === 2) {
            nextIndex = Math.floor(Math.random() * state.playlist.length);
        } else {
            nextIndex = (state.currentIndex + 1) % state.playlist.length;
        }
        loadTrack(nextIndex, true);
    }

    function playPrev() {
        if (state.playlist.length === 0) return;
        var prevIndex;
        if (state.playMode === 2) {
            prevIndex = Math.floor(Math.random() * state.playlist.length);
        } else {
            prevIndex = (state.currentIndex - 1 + state.playlist.length) % state.playlist.length;
        }
        loadTrack(prevIndex, true);
    }

    function setPlayMode(mode) {
        state.playMode = mode;
        emit('fm:mode', { playMode: mode });
    }

    function cyclePlayMode() {
        setPlayMode((state.playMode + 1) % 3);
    }

    function setVolume(val) {
        val = Math.max(0, Math.min(1, val));
        state.volume = val;
        state.isMuted = false;
        audio.volume = val;
        audio.muted = false;
        localStorage.setItem('music-player-volume', val.toString());
        emit('fm:volume', { volume: val, isMuted: false });
    }

    function toggleMute() {
        state.isMuted = !state.isMuted;
        audio.muted = state.isMuted;
        emit('fm:volume', { volume: state.volume, isMuted: state.isMuted });
    }

    function seek(percent) {
        if (!audio.duration) return;
        audio.currentTime = Math.max(0, Math.min(1, percent)) * audio.duration;
        updateMediaSessionPositionState(true);
    }

    function seekToTime(time) {
        if (!audio.duration) return;
        audio.currentTime = Math.max(0, Math.min(time, audio.duration));
        updateMediaSessionPositionState(true);
    }

    function playTrackByIndex(index) {
        if (index === state.currentIndex && !audio.paused) {
            togglePlay();
        } else {
            loadTrack(index, true);
        }
    }

    // ── Audio events → broadcast ─────────────────────────────
    audio.addEventListener('play', function () {
        emitPlayState(true, true);
    });

    audio.addEventListener('pause', function () {
        emitPlayState(false, true);
    });

    audio.addEventListener('volumechange', function () {
        state.volume = audio.volume;
        state.isMuted = audio.muted;
        emit('fm:volume', { volume: state.volume, isMuted: state.isMuted });
    });

    audio.addEventListener('loadedmetadata', function () {
        updateMediaSessionPositionState(true);
    });

    audio.addEventListener('seeked', function () {
        updateMediaSessionPositionState(true);
    });

    audio.addEventListener('timeupdate', function () {
        if (isNaN(audio.duration)) return;
        var ct = audio.currentTime;
        var dur = audio.duration;
        var pct = (ct / dur) * 100;

        emit('fm:time', {
            currentTime: ct,
            duration: dur,
            progress: pct,
            currentTimeStr: formatTime(ct),
            durationStr: formatTime(dur)
        });

        updateMediaSessionPositionState(false);

        // Lyrics sync
        if (state.lyrics.length > 0) {
            var idx = -1;
            for (var i = 0; i < state.lyrics.length; i++) {
                if (ct >= state.lyrics[i].time) idx = i;
                else break;
            }
            if (idx !== state.currentLrcIndex) {
                state.currentLrcIndex = idx;
                emit('fm:lrc-index', { index: idx });
            }
        }
    });

    audio.addEventListener('ended', function () {
        playNext(true);
    });

    audio.addEventListener('error', function () {
        emitPlayState(false, true);
        var ver = loadVersion;
        if (currentTrackUrlIndex < currentTrackUrls.length - 1) {
            currentTrackUrlIndex++;
            console.warn('Playback failed, trying fallback URL: ' + currentTrackUrls[currentTrackUrlIndex]);
            tryPlayCurrentTrackUrl(true, ver);
        } else {
            state.error = 'Audio playback error';
            emit('fm:error', { message: '播放失败，即将自动跳过...' });

            if (errorSkipTimeout) clearTimeout(errorSkipTimeout);
            errorSkipTimeout = setTimeout(function () {
                if (ver === loadVersion) {
                    playNext(true);
                }
            }, 2000);
        }
    });

    // ── Init (idempotent) ────────────────────────────────────
    async function init() {
        if (state.initialized || state.initializing) return;
        state.initializing = true;

        try {
            if (config.mode === 'meting' && config.meting) {
                await fetchMetingData();
            } else if (config.mode === 'local') {
                state.playlist = config.localPlaylist || [];
            }

            if (state.playlist.length > 0) {
                // Apply volume
                audio.volume = state.volume;

                var startIndex = 0;
                if (state.playMode === 2) {
                    startIndex = Math.floor(Math.random() * state.playlist.length);
                }

                state.initialized = true;

                emit('fm:init', {
                    playlist: state.playlist,
                    playMode: state.playMode,
                    volume: state.volume,
                    isMuted: state.isMuted
                });

                loadTrack(startIndex, false);
                setupMediaSession();
            } else {
                state.initialized = true;
                emit('fm:init', {
                    playlist: [],
                    playMode: state.playMode,
                    volume: state.volume,
                    isMuted: state.isMuted
                });
                emit('fm:error', { message: config.i18n.noSongs });
            }
        } catch (e) {
            console.error('Music Manager init error:', e);
            state.initialized = true;
            emit('fm:init', {
                playlist: [],
                playMode: state.playMode,
                volume: state.volume,
                isMuted: state.isMuted
            });
            emit('fm:error', { message: config.i18n.error });
        } finally {
            state.initializing = false;
        }
    }

    // ── Public API ───────────────────────────────────────────
    window.__fireflyMusic = {
        init: init,
        getState: function () {
            var track = state.playlist[state.currentIndex] || null;
            var isPlaying = !audio.paused;
            state.isPlaying = isPlaying;
            return {
                playlist: state.playlist,
                currentIndex: state.currentIndex,
                track: track,
                isPlaying: isPlaying,
                playMode: state.playMode,
                volume: state.volume,
                isMuted: state.isMuted,
                currentTime: audio.currentTime,
                duration: audio.duration || 0,
                progress: audio.duration ? (audio.currentTime / audio.duration) * 100 : 0,
                currentTimeStr: formatTime(audio.currentTime),
                durationStr: formatTime(audio.duration),
                lyrics: state.lyrics,
                currentLrcIndex: state.currentLrcIndex,
                initialized: state.initialized,
                error: state.error,
                config: config
            };
        },
        togglePlay: togglePlay,
        playNext: function () { playNext(false); },
        playPrev: playPrev,
        cyclePlayMode: cyclePlayMode,
        setVolume: setVolume,
        toggleMute: toggleMute,
        seek: seek,
        seekToTime: seekToTime,
        playTrackByIndex: playTrackByIndex,
        loadTrack: loadTrack
    };
})();
})();<\/script>`;
}, "/src/components/features/MusicManager.astro", void 0);
// src/components/features/MusicPlayerView.astro
var $$MusicPlayerView = createComponent(($$result, $$props, $$slots) => {
	const viewConfigStr = JSON.stringify({
		showLyrics: musicPlayerConfig.showLyrics ?? true,
		i18n: {
			noPlaying: i18n(I18nKey.musicNoPlaying),
			lyrics: i18n(I18nKey.musicLyrics),
			noLyrics: i18n(I18nKey.musicNoLyrics),
			loadingLyrics: i18n(I18nKey.musicLoadingLyrics),
			failedLyrics: i18n(I18nKey.musicFailedLyrics),
			noSongs: i18n(I18nKey.musicNoSongs),
			error: i18n(I18nKey.musicError),
			play: i18n(I18nKey.musicPlay),
			pause: i18n(I18nKey.musicPause),
			noCover: i18n(I18nKey.musicNoCover),
			music: i18n(I18nKey.music)
		}
	});
	return renderTemplate`<!-- 播放列表条目模板：所有 widget 共用一份 --><template id="playlist-item-template" data-astro-cid-xfxzjgof>${templateEnter($$result)}${maybeRenderHead($$result)}<div class="playlist-item flex items-center gap-3 p-2 rounded-lg cursor-pointer hover:bg-neutral-50 dark:hover:bg-white/5 transition-colors group" data-astro-cid-xfxzjgof><div class="w-8 h-8 rounded-md overflow-hidden shrink-0 relative bg-neutral-200 dark:bg-neutral-700" data-astro-cid-xfxzjgof><img src="" class="item-cover w-full h-full object-cover" loading="lazy" alt="" data-astro-cid-xfxzjgof><!-- Active Indicator overlay with animated equalizer / play icon --><div class="item-active-overlay absolute inset-0 bg-(--accent-fill)/20 hidden items-center justify-center" data-astro-cid-xfxzjgof><div class="eq-bars flex items-end gap-[2px] h-3.5" data-astro-cid-xfxzjgof><span class="eq-bar w-[3px] bg-(--accent-fill) rounded-sm" data-astro-cid-xfxzjgof></span><span class="eq-bar w-[3px] bg-(--accent-fill) rounded-sm" data-astro-cid-xfxzjgof></span><span class="eq-bar w-[3px] bg-(--accent-fill) rounded-sm" data-astro-cid-xfxzjgof></span></div><svg class="eq-play-icon text-(--primary) hidden" width="14" height="14" viewBox="0 0 24 24" fill="currentColor" data-astro-cid-xfxzjgof><path d="M8 5v14l11-7z" data-astro-cid-xfxzjgof></path></svg></div></div><div class="flex-1 min-w-0" data-astro-cid-xfxzjgof><div class="item-title text-xs font-bold text-neutral-700 dark:text-neutral-200 truncate group-hover:text-(--primary) transition-colors" data-astro-cid-xfxzjgof></div><div class="item-artist text-[10px] text-neutral-400 truncate" data-astro-cid-xfxzjgof></div></div></div>${templateExit($$result)}</template><script>(function(){${defineScriptVars({ viewConfigStr })}
(function () {
    var cfg = JSON.parse(viewConfigStr);

    var mgr = window.__fireflyMusic;
    if (!mgr) return;

    function formatTime(seconds) {
        if (!seconds || isNaN(seconds)) return '0:00';
        var min = Math.floor(seconds / 60);
        var sec = Math.floor(seconds % 60);
        return min + ':' + (sec < 10 ? '0' : '') + sec;
    }

    var initScheduled = false;
    function scheduleInit() {
        if (initScheduled) return;
        initScheduled = true;

        var fired = false;
        function go() {
            if (fired) return;
            fired = true;
            document.removeEventListener('pointerdown', go, true);
            document.removeEventListener('keydown', go, true);
            mgr.init();
        }
        document.addEventListener('pointerdown', go, true);
        document.addEventListener('keydown', go, true);

        function afterLoad() {
            if (window.requestIdleCallback) window.requestIdleCallback(go, { timeout: 2000 });
            else setTimeout(go, 800);
        }
        if (document.readyState === 'complete') afterLoad();
        else window.addEventListener('load', afterLoad, { once: true });
    }

    function initWidget(widget) {
        var root = widget.closest('widget-layout') || widget;
        // ── UI element refs ──────────────────────────────────────
        var ui = {
            widget: widget,
            loading: widget.querySelector('.music-loading'),
            cover: widget.querySelector('.music-cover'),
            title: widget.querySelector('.music-title'),
            artist: widget.querySelector('.music-artist'),
            progressBar: widget.querySelector('.progress-bar'),
            progressThumb: widget.querySelector('.progress-thumb'),
            progressContainer: widget.querySelector('.progress-container'),
            currentTime: widget.querySelector('.current-time'),
            totalTime: widget.querySelector('.total-time'),
            btnPlay: widget.querySelector('.btn-play'),
            iconPlay: widget.querySelector('.icon-play'),
            iconPause: widget.querySelector('.icon-pause'),
            btnPrev: widget.querySelector('.btn-prev'),
            btnNext: widget.querySelector('.btn-next'),
            btnRepeat: widget.querySelector('.btn-repeat'),
            iconRepeat: widget.querySelector('.icon-repeat'),
            iconRepeatOne: widget.querySelector('.icon-repeat-one'),
            iconShuffle: widget.querySelector('.icon-shuffle'),
            btnMute: widget.querySelector('.btn-mute'),
            iconVolHigh: widget.querySelector('.icon-vol-high'),
            iconVolMute: widget.querySelector('.icon-vol-mute'),
            volContainer: widget.querySelector('.vol-container'),
            volBar: widget.querySelector('.vol-bar'),
            volThumb: widget.querySelector('.vol-thumb'),
            btnLrc: root.querySelector('.btn-lrc-toggle'),
            iconLrcOn: root.querySelector('.icon-lrc-on'),
            iconLrcOff: root.querySelector('.icon-lrc-off'),
            lrcDrawer: widget.querySelector('.lrc-drawer'),
            lrcContainer: widget.querySelector('.lrc-container'),
            btnDrawer: widget.querySelector('.btn-drawer-toggle'),
            playlistDrawer: widget.querySelector('.playlist-drawer'),
            playlistContainer: widget.querySelector('.playlist-container'),
            itemTemplate: document.getElementById('playlist-item-template')
        };

        // Verify critical elements
        var _critical = [ui.btnPlay, ui.btnRepeat, ui.btnMute, ui.volContainer,
            ui.btnDrawer, ui.lrcDrawer, ui.lrcContainer,
            ui.progressContainer, ui.btnNext, ui.btnPrev, ui.loading,
            ui.cover, ui.title, ui.artist, ui.playlistContainer, ui.itemTemplate];
        if (_critical.some(function(el) { return !el; })) return;

        // ── Local state (drawers, user scrolling, virtual scroll) ──
        var ITEM_H = 42;
        var OVERSCAN = 8;
        var local = {
            isUserScrolling: false,
            scrollTimeout: null,
            currentLrcIndex: -1,
            isDraggingProgress: false,
            progressPointerId: null,
            isDraggingVolume: false,
            vs: {
                playlist: [],
                currentIndex: -1,
                renderedStart: -1,
                renderedEnd: -1,
                renderedEls: {},
                scrollRaf: 0,
                drawerOpen: false
            }
        };

        // ── UI update functions ──────────────────────────────────
        function setLoading(bool) {
            if (bool) {
                ui.loading.classList.remove('opacity-0', 'pointer-events-none');
            } else {
                ui.loading.classList.add('opacity-0', 'pointer-events-none');
            }
        }

        function updatePlayStateUI(isPlaying) {
            if (isPlaying) {
                ui.btnPlay.classList.add('bg-(--accent-fill)', 'text-white', 'hover:brightness-110');
                ui.btnPlay.classList.remove('bg-(--btn-regular-bg)', 'hover:bg-(--btn-regular-bg-hover)', 'active:bg-(--btn-regular-bg-active)', 'text-(--primary)');
                ui.iconPlay.classList.add('hidden');
                ui.iconPause.classList.remove('hidden');
                ui.cover.style.animationPlayState = 'running';
                ui.btnPlay.setAttribute('aria-label', cfg.i18n.pause);
                ui.btnPlay.title = cfg.i18n.pause;
            } else {
                ui.btnPlay.classList.remove('bg-(--accent-fill)', 'text-white', 'hover:brightness-110');
                ui.btnPlay.classList.add('bg-(--btn-regular-bg)', 'hover:bg-(--btn-regular-bg-hover)', 'active:bg-(--btn-regular-bg-active)', 'text-(--primary)');
                ui.iconPlay.classList.remove('hidden');
                ui.iconPause.classList.add('hidden');
                ui.cover.style.animationPlayState = 'paused';
                ui.btnPlay.setAttribute('aria-label', cfg.i18n.play);
                ui.btnPlay.title = cfg.i18n.play;
            }
            // Toggle eq-bars / play icon in playlist
            var activeItems = ui.playlistContainer.querySelectorAll('.playlist-item[aria-current="true"]');
            activeItems.forEach(function (item) {
                var eqBars = item.querySelector('.eq-bars');
                var playIcon = item.querySelector('.eq-play-icon');
                if (isPlaying) {
                    eqBars.classList.remove('hidden');
                    eqBars.classList.add('flex');
                    playIcon.classList.add('hidden');
                } else {
                    eqBars.classList.add('hidden');
                    eqBars.classList.remove('flex');
                    playIcon.classList.remove('hidden');
                }
            });
        }

        function updateModeUI(playMode) {
            var primaryColor = 'text-(--primary)';
            if (playMode === 0) {
                ui.btnRepeat.className = 'p-2 active:scale-95 transition-colors text-neutral-300 dark:text-neutral-600 hover:text-(--primary)';
                ui.iconRepeat.classList.remove('hidden');
                ui.iconRepeatOne.classList.add('hidden');
                ui.iconShuffle.classList.add('hidden');
            } else if (playMode === 1) {
                ui.btnRepeat.className = 'p-2 active:scale-95 transition-colors ' + primaryColor;
                ui.iconRepeat.classList.add('hidden');
                ui.iconRepeatOne.classList.remove('hidden');
                ui.iconShuffle.classList.add('hidden');
            } else {
                ui.btnRepeat.className = 'p-2 active:scale-95 transition-colors ' + primaryColor;
                ui.iconRepeat.classList.add('hidden');
                ui.iconRepeatOne.classList.add('hidden');
                ui.iconShuffle.classList.remove('hidden');
            }
        }

        function updateVolumeUI(volume, isMuted) {
            var pct = isMuted ? 0 : volume * 100;
            ui.volBar.style.width = pct + '%';
            if (ui.volThumb) {
                ui.volThumb.style.left = pct + '%';
            }
            ui.volContainer.setAttribute('aria-valuenow', Math.round(pct).toString());
            if (isMuted || volume === 0) {
                ui.iconVolHigh.classList.add('hidden');
                ui.iconVolMute.classList.remove('hidden');
            } else {
                ui.iconVolHigh.classList.remove('hidden');
                ui.iconVolMute.classList.add('hidden');
            }
        }

        function updateTrackUI(track) {
            if (!track) return;
            ui.title.innerText = track.name;
            ui.title.title = track.name;
            ui.artist.innerText = track.artist;
            ui.artist.title = track.artist;

            if (track.pic) {
                ui.cover.classList.add('opacity-0');
                ui.cover.src = track.pic;
                ui.cover.alt = track.name + ' - ' + track.artist;
            } else {
                ui.cover.src = '';
                ui.cover.classList.add('opacity-0');
                ui.cover.alt = cfg.i18n.noCover;
            }

            // Reset cover rotation
            ui.cover.classList.remove('animate-spin-slow');
            void ui.cover.offsetWidth;
            ui.cover.classList.add('animate-spin-slow');
            var isPlaying = mgr.getState().isPlaying;
            ui.cover.style.animationPlayState = isPlaying ? "running" : "paused";

            // Reset progress
            ui.progressBar.style.width = '0%';
            ui.progressThumb.style.left = '0%';
            ui.progressContainer.setAttribute('aria-valuenow', '0');
            ui.currentTime.innerText = '0:00';
            ui.totalTime.innerText = '0:00';
        }

        // ── Virtual scroll helpers (absolute-position based) ──────
        var PRIMARY_COLOR = getComputedStyle(document.documentElement).getPropertyValue('--primary').trim() || '#6366f1';

        function vsApplyActiveStyle(el, isActive) {
            var overlay = el.querySelector('.item-active-overlay');
            var title = el.querySelector('.item-title');
            var eqBars = el.querySelector('.eq-bars');
            var playIcon = el.querySelector('.eq-play-icon');
            var isPlaying = mgr.getState().isPlaying;
            if (isActive) {
                el.classList.add('bg-neutral-100', 'dark:bg-white/10');
                el.setAttribute('aria-current', 'true');
                overlay.classList.remove('hidden');
                overlay.classList.add('flex');
                title.style.color = PRIMARY_COLOR;
                if (isPlaying) {
                    eqBars.classList.remove('hidden');
                    eqBars.classList.add('flex');
                    playIcon.classList.add('hidden');
                } else {
                    eqBars.classList.add('hidden');
                    eqBars.classList.remove('flex');
                    playIcon.classList.remove('hidden');
                }
            } else {
                el.classList.remove('bg-neutral-100', 'dark:bg-white/10');
                el.removeAttribute('aria-current');
                overlay.classList.add('hidden');
                overlay.classList.remove('flex');
                title.style.color = '';
            }
        }

        function vsCreateItemEl(idx) {
            var vs = local.vs;
            var track = vs.playlist[idx];
            var clone = ui.itemTemplate.content.cloneNode(true);
            var itemEl = clone.querySelector('.playlist-item');
            var img = clone.querySelector('.item-cover');
            var title = clone.querySelector('.item-title');
            var artist = clone.querySelector('.item-artist');

            img.src = track.pic || '';
            img.alt = track.name + ' - ' + track.artist;
            title.innerText = track.name;
            artist.innerText = track.artist;

            itemEl.dataset.index = idx;
            itemEl.setAttribute('role', 'option');
            itemEl.setAttribute('aria-label', track.name + ' - ' + track.artist);
            itemEl.onclick = function () { mgr.playTrackByIndex(idx); };

            // Absolute positioning for virtual scroll
            itemEl.style.position = 'absolute';
            itemEl.style.left = '0';
            itemEl.style.right = '0';
            itemEl.style.top = (idx * ITEM_H) + 'px';
            itemEl.style.height = ITEM_H + 'px';

            if (idx === vs.currentIndex) {
                vsApplyActiveStyle(itemEl, true);
            }
            return clone;
        }

        function vsCommitRange() {
            var vs = local.vs;
            if (vs.playlist.length === 0 || !vs.drawerOpen) return;

            var container = ui.playlistContainer;
            var scrollTop = container.scrollTop;
            var viewHeight = container.clientHeight;
            var start = Math.max(0, Math.floor(scrollTop / ITEM_H) - OVERSCAN);
            var end = Math.min(vs.playlist.length, Math.ceil((scrollTop + viewHeight) / ITEM_H) + OVERSCAN);

            if (start === vs.renderedStart && end === vs.renderedEnd) return;

            if (vs.renderedStart === -1) {
                // First render: batch via fragment
                var frag = document.createDocumentFragment();
                for (var i = start; i < end; i++) {
                    frag.appendChild(vsCreateItemEl(i));
                }
                container.appendChild(frag);
            } else {
                // Incremental: remove out-of-range, add new items
                var oldEls = vs.renderedEls;
                for (var ri = vs.renderedStart; ri < vs.renderedEnd; ri++) {
                    if (ri < start || ri >= end) {
                        if (oldEls[ri]) { oldEls[ri].remove(); delete oldEls[ri]; }
                    }
                }
                for (var ai = start; ai < end; ai++) {
                    if (!oldEls[ai]) {
                        var newEl = vsCreateItemEl(ai);
                        var inserted = false;
                        for (var ni = ai + 1; ni < end; ni++) {
                            if (oldEls[ni]) {
                                container.insertBefore(newEl, oldEls[ni]);
                                inserted = true;
                                break;
                            }
                        }
                        if (!inserted) container.appendChild(newEl);
                        oldEls[ai] = newEl;
                    }
                }
            }

            // Rebuild reference map
            vs.renderedEls = {};
            var children = container.children;
            for (var ci = 0; ci < children.length; ci++) {
                var idx = parseInt(children[ci].dataset.index);
                if (!isNaN(idx)) vs.renderedEls[idx] = children[ci];
            }

            vs.renderedStart = start;
            vs.renderedEnd = end;
        }

        function vsRequestUpdate() {
            var vs = local.vs;
            if (vs.scrollRaf) return;
            vs.scrollRaf = requestAnimationFrame(function () {
                vs.scrollRaf = 0;
                vsCommitRange();
            });
        }

        function vsSetContainerHeight() {
            ui.playlistContainer.style.height = (local.vs.playlist.length * ITEM_H) + 'px';
        }

        function renderPlaylist(playlist, currentIndex) {
            var vs = local.vs;
            vs.playlist = playlist;
            vs.currentIndex = currentIndex;
            vs.renderedStart = -1;
            vs.renderedEnd = -1;
            vs.renderedEls = {};
            vs.drawerOpen = ui.playlistDrawer.style.gridTemplateRows === '1fr';
            ui.playlistContainer.innerHTML = '';
            if (vs.drawerOpen) {
                vsSetContainerHeight();
                vsCommitRange();
            }
        }

        function updatePlaylistActiveUI(currentIndex) {
            var vs = local.vs;
            var oldIndex = vs.currentIndex;
            vs.currentIndex = currentIndex;

            if (vs.renderedEls[oldIndex]) {
                vsApplyActiveStyle(vs.renderedEls[oldIndex], false);
            }

            if (currentIndex >= 0 && currentIndex < vs.playlist.length) {
                if (currentIndex < vs.renderedStart || currentIndex >= vs.renderedEnd) {
                    ui.playlistContainer.scrollTop = currentIndex * ITEM_H;
                    vsCommitRange();
                }
                if (vs.renderedEls[currentIndex]) {
                    vsApplyActiveStyle(vs.renderedEls[currentIndex], true);
                }
            }
        }

        function renderLyricsUI(lyrics, status) {
            local.currentLrcIndex = -1;
            ui.lrcContainer.innerHTML = '';
            if (status === 'loading') {
                ui.lrcContainer.innerHTML = '<div class="text-neutral-400 text-sm py-10">' + cfg.i18n.loadingLyrics + '</div>';
                return;
            }
            if (status === 'failed') {
                ui.lrcContainer.innerHTML = '<div class="text-neutral-400 text-sm py-10">' + cfg.i18n.failedLyrics + '</div>';
                return;
            }
            if (!lyrics || lyrics.length === 0) {
                ui.lrcContainer.innerHTML = '<div class="text-neutral-400 text-sm py-10" role="option">' + cfg.i18n.noLyrics + '</div>';
                return;
            }
            lyrics.forEach(function (line, index) {
                var lineEl = document.createElement('div');
                lineEl.className = 'lrc-line transition-all duration-300 text-sm text-neutral-400 py-1 cursor-pointer hover:text-(--primary) flex flex-col items-center justify-center leading-snug';

                // 智能识别括号内的中文翻译（如 "人はみんな幸福を願い (人们都祈求幸福)"），拆为上下双行
                var match = line.text.match(/^(.*?)\\s*[(（](.+?)[)）]\\s*$/);
                if (match && match[1] && match[2]) {
                    var origSpan = document.createElement('span');
                    origSpan.className = 'lrc-orig transition-all duration-300';
                    origSpan.innerText = match[1].trim();

                    var transSpan = document.createElement('span');
                    transSpan.className = 'lrc-trans text-xs opacity-70 font-normal mt-0.5 tracking-wide transition-all duration-300';
                    transSpan.innerText = match[2].trim();

                    lineEl.appendChild(origSpan);
                    lineEl.appendChild(transSpan);
                } else {
                    lineEl.innerText = line.text;
                }

                lineEl.dataset.index = index;
                lineEl.setAttribute('role', 'option');
                lineEl.setAttribute('aria-label', line.text);
                lineEl.onclick = function () {
                    mgr.seekToTime(line.time);
                };
                ui.lrcContainer.appendChild(lineEl);
            });
        }

        function updateLrcHighlight(index) {
            if (index === local.currentLrcIndex) return;
            local.currentLrcIndex = index;

            var lines = ui.lrcContainer.querySelectorAll('.lrc-line');
            lines.forEach(function (line, i) {
                var trans = line.querySelector('.lrc-trans');
                if (i === index) {
                    line.classList.add('text-(--primary)', 'font-bold', 'text-base');
                    line.classList.remove('text-neutral-400', 'text-sm');
                    if (trans) {
                        trans.classList.remove('opacity-70');
                        trans.classList.add('opacity-90');
                    }
                } else {
                    line.classList.remove('text-(--primary)', 'font-bold', 'text-base');
                    line.classList.add('text-neutral-400', 'text-sm');
                    if (trans) {
                        trans.classList.remove('opacity-90');
                        trans.classList.add('opacity-70');
                    }
                }
            });

            // Auto-scroll unless user is scrolling
            if (index !== -1 && !local.isUserScrolling) {
                var line = ui.lrcContainer.querySelector('.lrc-line[data-index="' + index + '"]');
                if (line) {
                    var containerHeight = ui.lrcContainer.clientHeight;
                    var lineOffset = line.offsetTop;
                    var lineHeight = line.offsetHeight;
                    var targetScroll = lineOffset - (containerHeight / 2) + (lineHeight / 2);
                    ui.lrcContainer.scrollTo({ top: targetScroll, behavior: 'smooth' });
                }
            }
        }

        // ── Full sync from manager state (for late-mount) ────────
        function syncAll() {
            var s = mgr.getState();
            if (!s.initialized) return;

            // Loading off
            setLoading(false);

            if (s.playlist.length === 0) {
                ui.title.innerText = s.error || cfg.i18n.noSongs;
                return;
            }

            renderPlaylist(s.playlist, s.currentIndex);
            if (s.track) updateTrackUI(s.track);
            updatePlayStateUI(s.isPlaying);
            updateModeUI(s.playMode);
            updateVolumeUI(s.volume, s.isMuted);

            // Progress
            if (s.duration > 0) {
                ui.progressBar.style.width = s.progress + '%';
                ui.progressThumb.style.left = s.progress + '%';
                ui.progressContainer.setAttribute('aria-valuenow', Math.round(s.progress).toString());
                ui.currentTime.innerText = s.currentTimeStr;
                ui.totalTime.innerText = s.durationStr;
            }

            // Lyrics
            renderLyricsUI(s.lyrics, s.lyrics.length > 0 ? 'loaded' : 'none');
            if (s.currentLrcIndex >= 0) updateLrcHighlight(s.currentLrcIndex);

            // Cover image: if already set, show it
            if (s.track && s.track.pic && ui.cover.src && ui.cover.complete && ui.cover.naturalWidth > 0) {
                ui.cover.classList.remove('opacity-0');
            }
            // Update cover animation state to match play state
            ui.cover.style.animationPlayState = s.isPlaying ? 'running' : 'paused';
        }

        // ── Event listeners (fm:* from manager) ──────────────────
        var handlers = {};

        function on(name, fn) {
            handlers[name] = fn;
            window.addEventListener(name, fn);
        }

        on('fm:init', function (e) {
            var d = e.detail;
            setLoading(false);
            if (d.playlist.length > 0) {
                renderPlaylist(d.playlist, 0);
                updateModeUI(d.playMode);
                updateVolumeUI(d.volume, d.isMuted);
            } else {
                ui.title.innerText = cfg.i18n.noSongs;
            }
        });

        on('fm:track', function (e) {
            var d = e.detail;
            if (local.isDraggingProgress) {
                local.isDraggingProgress = false;
                try {
                    if (local.progressPointerId !== null) {
                        ui.progressContainer.releasePointerCapture(local.progressPointerId);
                    }
                } catch (err) {}
                local.progressPointerId = null;
                ui.progressBar.style.transition = '';
                ui.progressThumb.style.transition = '';
                if (ui.progressThumb) {
                    ui.progressThumb.classList.remove('scale-100');
                }
            }
            updateTrackUI(d.track);
            updatePlaylistActiveUI(d.index);
            if (d.autoPlay || mgr.getState().isPlaying) {
                updatePlayStateUI(true);
            }
        });

        on('fm:play-state', function (e) {
            updatePlayStateUI(e.detail.isPlaying);
        });

        on('fm:time', function (e) {
            var d = e.detail;
            if (!local.isDraggingProgress) {
                ui.progressBar.style.width = d.progress + '%';
                ui.progressThumb.style.left = d.progress + '%';
                ui.progressContainer.setAttribute('aria-valuenow', Math.round(d.progress).toString());
                ui.currentTime.innerText = d.currentTimeStr;
            }
            ui.totalTime.innerText = d.durationStr;
        });

        on('fm:volume', function (e) {
            updateVolumeUI(e.detail.volume, e.detail.isMuted);
        });

        on('fm:mode', function (e) {
            updateModeUI(e.detail.playMode);
        });

        on('fm:lyrics', function (e) {
            renderLyricsUI(e.detail.lyrics, e.detail.status);
        });

        on('fm:lrc-index', function (e) {
            updateLrcHighlight(e.detail.index);
        });

        on('fm:error', function (e) {
            ui.title.innerText = e.detail.message || cfg.i18n.error;
        });

        // ── Drawer helpers ──────────────────────────────────────
        function openLyricsDrawer() {
            if (!ui.lrcDrawer) return;
            // Close playlist if open
            if (ui.playlistDrawer) {
                ui.playlistDrawer.style.gridTemplateRows = '0fr';
                ui.playlistDrawer.classList.remove('opacity-100');
                ui.playlistDrawer.classList.add('opacity-0');
                if (ui.btnDrawer) {
                    ui.btnDrawer.classList.remove('text-(--primary)');
                    ui.btnDrawer.classList.add('text-neutral-400');
                }
                local.vs.drawerOpen = false;
            }

            ui.lrcDrawer.style.gridTemplateRows = '1fr';
            ui.lrcDrawer.classList.add('opacity-100');
            ui.lrcDrawer.classList.remove('opacity-0');
            if (ui.btnLrc) {
                ui.btnLrc.classList.add('text-(--primary)');
                ui.btnLrc.classList.remove('text-neutral-400');
                if (ui.iconLrcOn) ui.iconLrcOn.classList.remove('hidden');
                if (ui.iconLrcOff) ui.iconLrcOff.classList.add('hidden');
            }
        }

        function closeLyricsDrawer() {
            if (!ui.lrcDrawer) return;
            ui.lrcDrawer.style.gridTemplateRows = '0fr';
            ui.lrcDrawer.classList.remove('opacity-100');
            ui.lrcDrawer.classList.add('opacity-0');
            if (ui.btnLrc) {
                ui.btnLrc.classList.remove('text-(--primary)');
                ui.btnLrc.classList.add('text-neutral-400');
                if (ui.iconLrcOn) ui.iconLrcOn.classList.add('hidden');
                if (ui.iconLrcOff) ui.iconLrcOff.classList.remove('hidden');
            }
        }

        // ── Button click delegates ───────────────────────────────
        ui.btnPlay.addEventListener('click', function (e) {
            if (e.detail > 0) ui.btnPlay.blur();
            var st = mgr.getState();
            // 进入网站首次点击播放时，左侧播放器自动展开展歌词
            if (cfg.showLyrics && ui.btnLrc && !st.isPlaying && !window.__fireflyHasAutoOpenedLyrics) {
                window.__fireflyHasAutoOpenedLyrics = true;
                openLyricsDrawer();
            }
            mgr.togglePlay();
        });
        ui.btnNext.addEventListener("click", function (e) {
            if (e.detail > 0) ui.btnNext.blur();
            mgr.playNext();
        });
        ui.btnPrev.addEventListener("click", function (e) {
            if (e.detail > 0) ui.btnPrev.blur();
            mgr.playPrev();
        });
        ui.btnRepeat.addEventListener("click", function (e) {
            if (e.detail > 0) ui.btnRepeat.blur();
            mgr.cyclePlayMode();
        });
        ui.btnMute.addEventListener("click", function (e) {
            if (e.detail > 0) ui.btnMute.blur();
            mgr.toggleMute();
        });

        // ── Volume Bar Drag & Click ──────────────────────────────
        function getVolumePercent(e) {
            var rect = ui.volContainer.getBoundingClientRect();
            if (!rect.width) return 0;
            var x = e.clientX - rect.left;
            return Math.max(0, Math.min(1, x / rect.width));
        }

        function onVolumePointerDown(e) {
            if (e.button !== 0) return;
            local.isDraggingVolume = true;
            try {
                ui.volContainer.setPointerCapture(e.pointerId);
            } catch (err) {}
            if (ui.volThumb) {
                ui.volThumb.classList.add("scale-100");
                ui.volThumb.style.transition = "none";
            }
            ui.volBar.style.transition = "none";
            var val = getVolumePercent(e);
            mgr.setVolume(val);
        }

        function onVolumePointerMove(e) {
            if (!local.isDraggingVolume) return;
            var val = getVolumePercent(e);
            mgr.setVolume(val);
        }

        function onVolumePointerUp(e) {
            if (!local.isDraggingVolume) return;
            local.isDraggingVolume = false;
            try {
                ui.volContainer.releasePointerCapture(e.pointerId);
            } catch (err) {}
            if (ui.volThumb) {
                ui.volThumb.classList.remove("scale-100");
                ui.volThumb.style.transition = "";
            }
            ui.volBar.style.transition = "";
            var val = getVolumePercent(e);
            mgr.setVolume(val);
        }

        function onVolumePointerCancel(e) {
            if (!local.isDraggingVolume) return;
            local.isDraggingVolume = false;
            try {
                ui.volContainer.releasePointerCapture(e.pointerId);
            } catch (err) {}
            if (ui.volThumb) {
                ui.volThumb.classList.remove("scale-100");
                ui.volThumb.style.transition = "";
            }
            ui.volBar.style.transition = "";
            var s = mgr.getState();
            updateVolumeUI(s.volume, s.isMuted);
        }

        ui.volContainer.addEventListener("pointerdown", onVolumePointerDown);
        ui.volContainer.addEventListener("pointermove", onVolumePointerMove);
        ui.volContainer.addEventListener("pointerup", onVolumePointerUp);
        ui.volContainer.addEventListener("pointercancel", onVolumePointerCancel);

        // ── Progress Bar Drag & Click ────────────────────────────
        function getProgressPercent(e) {
            var rect = ui.progressContainer.getBoundingClientRect();
            if (!rect.width) return 0;
            var clickX = e.clientX - rect.left;
            return Math.min(Math.max(clickX / rect.width, 0), 1);
        }

        function updateProgressVisual(percent) {
            var pct = (percent * 100) + "%";
            ui.progressBar.style.width = pct;
            ui.progressThumb.style.left = pct;
            ui.progressContainer.setAttribute("aria-valuenow", Math.round(percent * 100).toString());
            var dur = mgr.getState().duration;
            if (dur > 0) {
                ui.currentTime.innerText = formatTime(percent * dur);
            }
        }

        function onProgressPointerDown(e) {
            if (e.button !== 0) return;
            local.isDraggingProgress = true;
            local.progressPointerId = e.pointerId;
            try {
                ui.progressContainer.setPointerCapture(e.pointerId);
            } catch (err) {}
            ui.progressBar.style.transition = "none";
            ui.progressThumb.style.transition = "none";
            ui.progressThumb.classList.add("scale-100");

            var percent = getProgressPercent(e);
            updateProgressVisual(percent);
        }

        function onProgressPointerMove(e) {
            if (!local.isDraggingProgress) return;
            var percent = getProgressPercent(e);
            updateProgressVisual(percent);
        }

        function onProgressPointerCancel(e) {
            if (!local.isDraggingProgress) return;
            local.isDraggingProgress = false;
            try {
                ui.progressContainer.releasePointerCapture(e.pointerId);
            } catch (err) {}
            local.progressPointerId = null;
            ui.progressBar.style.transition = "";
            ui.progressThumb.style.transition = "";
            if (ui.progressThumb) {
                ui.progressThumb.classList.remove("scale-100");
            }
            var s = mgr.getState();
            if (s.duration > 0) {
                updateProgressVisual(s.progress / 100);
            }
        }

        function onProgressPointerUp(e) {
            if (!local.isDraggingProgress) return;
            local.isDraggingProgress = false;
            local.progressPointerId = null;
            try {
                ui.progressContainer.releasePointerCapture(e.pointerId);
            } catch (err) {}
            ui.progressBar.style.transition = "";
            ui.progressThumb.style.transition = "";
            ui.progressThumb.classList.remove("scale-100");

            var percent = getProgressPercent(e);
            updateProgressVisual(percent);
            mgr.seek(percent);
        }

        ui.progressContainer.addEventListener("pointerdown", onProgressPointerDown);
        ui.progressContainer.addEventListener("pointermove", onProgressPointerMove);
        ui.progressContainer.addEventListener("pointerup", onProgressPointerUp);
        ui.progressContainer.addEventListener("pointercancel", onProgressPointerCancel);

        // ── Drawer logic (local state) ───────────────────────────
        if (ui.btnLrc) {
            ui.btnLrc.addEventListener("click", function (e) {
                if (e.detail > 0) ui.btnLrc.blur();
                var isOpen = ui.lrcDrawer.style.gridTemplateRows === "1fr";
                if (isOpen) {
                    closeLyricsDrawer();
                } else {
                    openLyricsDrawer();
                }
            });
        }

        ui.btnDrawer.addEventListener("click", function (e) {
            if (e.detail > 0) ui.btnDrawer.blur();
            var isOpen = ui.playlistDrawer.style.gridTemplateRows === "1fr";
            if (isOpen) {
                ui.playlistDrawer.style.gridTemplateRows = '0fr';
                ui.playlistDrawer.classList.remove('opacity-100');
                ui.playlistDrawer.classList.add('opacity-0');
                ui.btnDrawer.classList.add('text-neutral-400');
                ui.btnDrawer.classList.remove('text-(--primary)');
                local.vs.drawerOpen = false;
            } else {
                // Close lyrics if open
                closeLyricsDrawer();

                ui.playlistDrawer.style.gridTemplateRows = '1fr';
                ui.playlistDrawer.classList.add('opacity-100');
                ui.playlistDrawer.classList.remove('opacity-0');
                ui.btnDrawer.classList.remove('text-neutral-400');
                ui.btnDrawer.classList.add('text-(--primary)');
                local.vs.drawerOpen = true;

                // Render playlist after drawer transition settles
                if (local.vs.playlist.length > 0) {
                    requestAnimationFrame(function () {
                        vsSetContainerHeight();
                        vsCommitRange();
                    });
                }
            }
        });

        // ── Playlist virtual scroll listener ──────────────────────
        ui.playlistContainer.addEventListener('scroll', function () {
            vsRequestUpdate();
        });

        // ── Lyrics user scroll detection ─────────────────────────
        function resetScrollTimeout() {
            clearTimeout(local.scrollTimeout);
            local.scrollTimeout = setTimeout(function () {
                local.isUserScrolling = false;
                // Snap back to current lyric
                var s = mgr.getState();
                if (s.currentLrcIndex >= 0) {
                    var line = ui.lrcContainer.querySelector('.lrc-line[data-index="' + s.currentLrcIndex + '"]');
                    if (line) {
                        var containerHeight = ui.lrcContainer.clientHeight;
                        var lineOffset = line.offsetTop;
                        var lineHeight = line.offsetHeight;
                        var targetScroll = lineOffset - (containerHeight / 2) + (lineHeight / 2);
                        ui.lrcContainer.scrollTo({ top: targetScroll, behavior: 'auto' });
                    }
                }
            }, 3000);
        }

        ui.lrcContainer.addEventListener('wheel', function () {
            local.isUserScrolling = true;
            resetScrollTimeout();
        });
        ui.lrcContainer.addEventListener('touchstart', function () {
            local.isUserScrolling = true;
            resetScrollTimeout();
        });

        // ── Cover image events ───────────────────────────────────
        ui.cover.addEventListener('load', function () {
            ui.cover.classList.remove('opacity-0');
        });
        ui.cover.addEventListener('error', function () {
            ui.cover.classList.add('opacity-0');
        });

        // ── Cleanup on DOM removal ───────────────────────────────
        var observer = new MutationObserver(function (mutations) {
            for (var i = 0; i < mutations.length; i++) {
                var removed = mutations[i].removedNodes;
                for (var j = 0; j < removed.length; j++) {
                    if (removed[j] === widget || (removed[j].contains && removed[j].contains(widget))) {
                        // Widget removed from DOM – clean up event listeners
                        Object.keys(handlers).forEach(function (name) {
                            window.removeEventListener(name, handlers[name]);
                        });
                        observer.disconnect();
                        clearTimeout(local.scrollTimeout);
                        return;
                    }
                }
            }
        });
        if (widget.parentNode) {
            observer.observe(widget.parentNode, { childList: true });
        }

        // ── Init: either sync existing state or trigger init ─────
        var currentState = mgr.getState();
        if (currentState.initialized) {
            // Manager already initialized (late mount) – sync all UI
            syncAll();
        } else {
            // First widget to mount – show loading and trigger init
            setLoading(true);
            scheduleInit();
        }
    }

    // 每个 widget 只初始化一次。导航栏那份 widget 在 swup 容器之外、DOM 不会被
    // 替换，而本脚本每次导航都会被重跑；侧栏 widget 会被整体替换，新 DOM 上没有
    // 这个标记，因此仍会正常重新初始化（旧实例由内部的 MutationObserver 清理）。
    function initAll() {
        var widgets = document.querySelectorAll('.music-player-widget');
        for (var i = 0; i < widgets.length; i++) {
            var w = widgets[i];
            if (w.dataset.musicInit === '1') continue;
            w.dataset.musicInit = '1';
            initWidget(w);
        }
    }

    initAll();
})();
})();<\/script>`;
}, "/src/components/features/MusicPlayerView.astro", void 0);
// src/components/features/SakuraEffect.astro
var $$SakuraEffect = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "/src/components/features/SakuraEffect.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/SakuraEffect.astro", void 0);
// src/components/features/WavesEffect.astro
var $$WavesEffect = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderScript($$result, "/src/components/features/WavesEffect.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/features/WavesEffect.astro", void 0);
// src/components/layout/ConfigCarrier.astro
var $$ConfigCarrier = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<!-- 全局配置载体 --><div id="config-carrier"${addAttribute(siteConfig.themeColor.hue, "data-hue")}${addAttribute(backgroundWallpaper.mode, "data-wallpaper-mode")}></div>`;
}, "/src/components/layout/ConfigCarrier.astro", void 0);
// src/components/layout/BrowserChrome.astro
var $$BrowserChrome = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`<!-- 仅同步浏览器主题信息，不在网页内部绘制状态栏或渐变覆盖层。 -->${renderScript($$result, "/src/components/layout/BrowserChrome.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/components/layout/BrowserChrome.astro", void 0);
// src/constants/icon.ts
var defaultFavicons = [
	{
		src: "/favicon/Hikari-32x32.webp",
		theme: "light",
		sizes: "32x32"
	},
	{
		src: "/favicon/Hikari-128x128.webp",
		theme: "light",
		sizes: "128x128"
	},
	{
		src: "/favicon/Hikari-apple-touch-icon.webp",
		theme: "light",
		sizes: "180x180"
	},
	{
		src: "/favicon/Hikari-android-chrome-192x192.webp",
		theme: "light",
		sizes: "192x192"
	},
	{
		src: "/favicon/Tairitsu-32x32.webp",
		theme: "dark",
		sizes: "32x32"
	},
	{
		src: "/favicon/Tairitsu-128x128.webp",
		theme: "dark",
		sizes: "128x128"
	},
	{
		src: "/favicon/Tairitsu-apple-touch-icon.webp",
		theme: "dark",
		sizes: "180x180"
	},
	{
		src: "/favicon/Tairitsu-chrome-192x192.webp",
		theme: "dark",
		sizes: "192x192"
	}
];
// src/utils/schema-image.ts
var projectImages = /* #__PURE__ */ Object.assign({
	"/src/assets/images/DesktopWallpaper/d1.webp": () => import("./d1_kXYQ8DS2.mjs").then((m) => m["default"]),
	"/src/assets/images/DesktopWallpaper/d2.webp": () => import("./d2_CuDgsv5e.mjs").then((m) => m["default"]),
	"/src/assets/images/DesktopWallpaper/d3.webp": () => import("./d3_DzZWMqHG.mjs").then((m) => m["default"]),
	"/src/assets/images/DesktopWallpaper/d4.webp": () => import("./d4_iHRi5Wo4.mjs").then((m) => m["default"]),
	"/src/assets/images/DesktopWallpaper/d5.webp": () => import("./d5_z2En6cXb.mjs").then((m) => m["default"]),
	"/src/assets/images/DesktopWallpaper/d6.webp": () => import("./d6_BALEnuyb.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m1.webp": () => import("./m1_DYa9XuX2.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m2.webp": () => import("./m2_iWKxnMyu.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m3.webp": () => import("./m3_DOqabHIu.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m4.webp": () => import("./m4_DrNM8Osw.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m5.webp": () => import("./m5_B5j3WgKm.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m6.webp": () => import("./m6_BgA2y66t.mjs").then((m) => m["default"]),
	"/src/assets/images/MobileWallpaper/m7.webp": () => import("./m7_DRx6BXr-.mjs").then((m) => m["default"]),
	"/src/assets/images/avatar.webp": () => import("./avatar_CDYTO4gT.mjs").then((m) => m["default"]),
	"/src/assets/images/logo/Hikari-64x64.webp": () => import("./Hikari-64x64_B1kNY3Wo.mjs").then((m) => m["default"]),
	"/src/assets/images/logo/Tairitsu-64x64.webp": () => import("./Tairitsu-64x64_BYCz9NrJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/endminf-hd.webp": () => import("./endminf-hd_DH2IBFsd.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/endminf-sd.webp": () => import("./endminf-sd_DWZZ6Zfo.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/endminf-still.webp": () => import("./endminf-still__PLXsHUO.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/endminf.png": () => import("./endminf_1fksEyGW.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/rossi-hd.webp": () => import("./rossi-hd_BJdopj2p.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/rossi-sd.webp": () => import("./rossi-sd_DZflywDh.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/rossi-still.webp": () => import("./rossi-still_CpfbEAQd.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/rossi.png": () => import("./rossi_CYxlrEcN.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/si-hd.webp": () => import("./si-hd_CeuBud32.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/si-sd.webp": () => import("./si-sd_OTqcgvWE.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/si-still.webp": () => import("./si-still_BlkpkYAs.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/si.png": () => import("./si_3J820GK5.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/typhos-hd.webp": () => import("./typhos-hd_CxSndbif.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/typhos-sd.webp": () => import("./typhos-sd_D4bSttOo.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/typhos-still.webp": () => import("./typhos-still_3vjGJS6x.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/typhos.png": () => import("./typhos_BGhCXp1L.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/zhuang-hd.webp": () => import("./zhuang-hd_oYgpWisN.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/zhuang-sd.webp": () => import("./zhuang-sd_CxJbmcuO.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/zhuang-still.webp": () => import("./zhuang-still_GUetp_IC.mjs").then((m) => m["default"]),
	"/src/assets/studio-actors/zhuang.png": () => import("./zhuang_DzP5RjS2.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/bg_mission_select_cell.webp": () => import("./bg_mission_select_cell_BZb-ASL7.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_common_logo.webp": () => import("./deco_common_logo_C5Kahr89.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_barcode_icon.png": () => import("./deco_mail_barcode_icon_CfwFDIr7.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture12.png": () => import("./deco_mail_texture12_CcF0PhVz.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture14.png": () => import("./deco_mail_texture14_BmfLJY_2.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture16_1.png": () => import("./deco_mail_texture16_1_nYpw8Uk1.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture17.png": () => import("./deco_mail_texture17_CRsZKHpE.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture18.png": () => import("./deco_mail_texture18_CrxW9fOn.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mail_texture_comma.png": () => import("./deco_mail_texture_comma_CCFfGz4r.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mission_bg_dot.webp": () => import("./deco_mission_bg_dot_DebUPBvj.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/deco_mission_end.png": () => import("./deco_mission_end_BcT6vBr8.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/mail_icon02.png": () => import("./mail_icon02_CspJau5Z.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/mail_icon05.png": () => import("./mail_icon05_BmsS8GSx.mjs").then((m) => m["default"]),
	"/src/assets/studio-archive/mail_tab_icon_mail.png": () => import("./mail_tab_icon_mail_BfgVeW33.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/伊冯 · Win-Win!.webp": () => import("./_____Win-Win__CjDdJ17z.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/余烬 · 不落坚城.webp": () => import("./__________DbgpVdxR.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/初始连接.webp": () => import("./_____BB8jbMpi.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/别礼 · 初绽霜花.webp": () => import("./__________DSZEqam2.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/协议行进.webp": () => import("./_____xQWvH8Be.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/卡缪 · 破影.webp": () => import("./________Co4zwZDV.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/启程.webp": () => import("./___CFhGi5zP.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/回音回环.webp": () => import("./_____BmWJIjcG.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/小刻 · 秘密基地.webp": () => import("./__________CIuuwwho.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/山水墨成.webp": () => import("./_____CQQUSl6O.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/庄方宜 · 大局已定.webp": () => import("./___________BWTvzjEP.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/弭弗 · 开怀.webp": () => import("./________CGfb8H_l.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/提弗洛斯 · 冰原深处的一瞥.webp": () => import("./_______________CZYvA9e-.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/明河 · 携光.webp": () => import("./________CXEREQwy.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/根源苦楚.webp": () => import("./_____CGfd22kM.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/梦时曜夜.webp": () => import("./_____BhMOJkIX.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/梨诺 · 笞心习作.webp": () => import("./__________DoRcLZ24.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/汤汤 · 当家令如山.webp": () => import("./___________BZvfm9qo.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/洁尔佩塔 · 世界翻转.webp": () => import("./____________C2rtrJTg.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/洛茜 · 笔尖的世界.webp": () => import("./___________DZNKR8Ep.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/祀 · 不浊.webp": () => import("./_______wgACAsXG.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/自有意气向云流.webp": () => import("./________CIAMY-GY.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/艾尔黛拉 · 心愿.webp": () => import("./__________CMKhu04y.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/苍山藏器.webp": () => import("./_____Bn-jBbEV.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/莱万汀 · 熔火之邀.webp": () => import("./___________BAaF7cDL.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/蜜境蘑城.webp": () => import("./_____BXRsMhXO.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/行至武陵.webp": () => import("./_____DVM4Gc9J.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/诀 · 化剑.webp": () => import("./_______BfRNB2RQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/陵水大观.webp": () => import("./_____BIVzw6IS.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/骏卫 · 将军.webp": () => import("./________B11n01xh.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/黎风 · 少年心.webp": () => import("./_________CaDXa7wo.mjs").then((m) => m["default"]),
	"/src/assets/studio-card-art/默认主题.webp": () => import("./_____CK8mKoGk.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/Background.webp": () => import("./Background_o_aoBkOx.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/bg_loading_default_1.webp": () => import("./bg_loading_default_1_Cpfz1uLO.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/bg_loading_default_1_bg.png": () => import("./bg_loading_default_1_bg_DNjTwkrh.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/bg_loading_map01_lv001_1.webp": () => import("./bg_loading_map01_lv001_1_DBhai_k3.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/bg_loading_map01_lv001_1_bg.png": () => import("./bg_loading_map01_lv001_1_bg_BJ6kVyv3.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/cs_loading_icon.png": () => import("./cs_loading_icon_kHpLfiDZ.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/deco_loading_txtlo.png": () => import("./deco_loading_txtlo_DiLdiw62.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/emoji_u1f416.svg": () => import("./emoji_u1f416_BrjWEAkm.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/grain.svg": () => import("./grain_B0DOUcQz.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_exit.png": () => import("./login_btn_exit_CV0DdeS3.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_logout.png": () => import("./login_btn_logout_BWYx830f.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_notice.png": () => import("./login_btn_notice_CURCSUac.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_qr.png": () => import("./login_btn_qr_Dda_XPvd.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_repair.png": () => import("./login_btn_repair_BQ23NdnY.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_setting.png": () => import("./login_btn_setting_CeDrMmmC.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_start.png": () => import("./login_btn_start_CxJGCy8g.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_btn_user.png": () => import("./login_btn_user_BdDZm2Lh.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_cross_deco.png": () => import("./login_cross_deco_Bh1WROWJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_cross_deco01.png": () => import("./login_cross_deco01_Cl9QYF3X.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco.png": () => import("./login_deco_D4ALmhit.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch01.png": () => import("./login_deco_glitch01_1hb7-HQB.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch02.png": () => import("./login_deco_glitch02_53Rk6BWO.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch03.png": () => import("./login_deco_glitch03_kWso2AI5.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch05.png": () => import("./login_deco_glitch05_EoDTvyzc.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch06.png": () => import("./login_deco_glitch06_BhlNU2P2.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch08.png": () => import("./login_deco_glitch08_CcuM8cqf.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch10.png": () => import("./login_deco_glitch10_4Q81aE2y.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_glitch12.png": () => import("./login_deco_glitch12_DItqYRRV.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_line.png": () => import("./login_deco_line_D6UYI6or.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_deco_line01.png": () => import("./login_deco_line01_VlKrF7nY.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_loading_icon.png": () => import("./login_loading_icon_3eIdEcg6.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_logo01.png": () => import("./login_logo01_MdEW3pVm.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_serverbtn_icon.png": () => import("./login_serverbtn_icon_BZicV-IQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_studio_logocn.png": () => import("./login_studio_logocn_IubQSCmI.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_test_deco.png": () => import("./login_test_deco_CsEfRnBn.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/login_test_deco01.png": () => import("./login_test_deco01_DF258fHe.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/loging_popup_bg_deco02.png": () => import("./loging_popup_bg_deco02_nHG9sB7i.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/loging_popup_bg_deco03.png": () => import("./loging_popup_bg_deco03_t9e9VofJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/loging_popup_btn_icon.png": () => import("./loging_popup_btn_icon_ThzkHy_v.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/loging_popup_btn_icon01.png": () => import("./loging_popup_btn_icon01_C6p_NHpO.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/stand.webp": () => import("./stand_BqDKATT5.mjs").then((m) => m["default"]),
	"/src/assets/studio-entry/walk.webp": () => import("./walk_LNLa9Nwp.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/deco_friend_cell_quotation_mark.webp": () => import("./deco_friend_cell_quotation_mark_BUJlQZLX.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/deco_friend_char_border.webp": () => import("./deco_friend_char_border_DSujgyJ7.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/deco_friend_char_point.webp": () => import("./deco_friend_char_point_CtLKYAZZ.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/deco_friend_list_no_users_line.webp": () => import("./deco_friend_list_no_users_line_CdiFNaHx.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/friend_tab_friend_add_icon.webp": () => import("./friend_tab_friend_add_icon_B7kRlRrz.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/friend_tab_friend_list_icon.webp": () => import("./friend_tab_friend_list_icon_DrfLo3W9.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/icon_friend_add_friend.webp": () => import("./icon_friend_add_friend_BfdvgV_K.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/icon_friend_list_no_users.webp": () => import("./icon_friend_list_no_users_MgMnwkiN.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/icon_friend_paste_btn.webp": () => import("./icon_friend_paste_btn_TF78cIwG.mjs").then((m) => m["default"]),
	"/src/assets/studio-friends/icon_friend_title_number.webp": () => import("./icon_friend_title_number_LAOseWtQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/deco_04.png": () => import("./deco_04_B_BMKHYq.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/deco_inring01_1.png": () => import("./deco_inring01_1_CoGB5gK3.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_main_loop_bg.png": () => import("./ui_main_loop_bg_KJRzKVqz.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_main_menu_bg.png": () => import("./ui_main_menu_bg__Dr1iILW.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_main_menu_loop_bg01.png": () => import("./ui_main_menu_loop_bg01_Co-8c6LH.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_mid_ring.png": () => import("./ui_mid_ring_CoLijYyq.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_out1_ring.png": () => import("./ui_out1_ring_BSXfIX7Q.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_out2_ring.png": () => import("./ui_out2_ring_BJ3Pb7Ib.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_out_ring.png": () => import("./ui_out_ring_DsQOBLOe.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_plus_fx.png": () => import("./ui_plus_fx_DoCqz4sU.mjs").then((m) => m["default"]),
	"/src/assets/studio-orbit/ui_triangle_fx.png": () => import("./ui_triangle_fx_-K7sABql.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/伊冯·潜能一·潮流对谈.webp": () => import("./____________BPxPx0ql.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/伊冯·潜能三·自拍邀请.webp": () => import("./____________DvmpBrsS.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/伊冯·潜能五·Win-Win!.webp": () => import("./_______Win-Win__XyoaG0uh.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/余烬·潜能一·誓言未竟.webp": () => import("./____________CbqQ42ra.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/余烬·潜能三·无边征程.webp": () => import("./____________YpdAyBt0.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/余烬·潜能五·不落坚城.webp": () => import("./____________CEGwWZvd.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/佩丽卡·潜能一·启明.webp": () => import("./___________DvOzYFWJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/佩丽卡·潜能一·引领者.webp": () => import("./____________Bh022btU.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/佩丽卡·潜能三·协议.webp": () => import("./___________S1E92r1F.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/佩丽卡·潜能五·未来.webp": () => import("./___________obltGmyz.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/别礼·潜能一·含羞草.webp": () => import("./___________C1p8gbwX.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/别礼·潜能三·凝华.webp": () => import("./__________Bbe2DQmo.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/别礼·潜能五·初绽霜花.webp": () => import("./____________eOLFtgua.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡契尔·潜能一·时刻坚守.webp": () => import("./_____________C69f_4ID.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡契尔·潜能三·战前准备.webp": () => import("./_____________DexYxqfH.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡契尔·潜能五·坚实后盾.webp": () => import("./_____________DmZlVRv1.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡缪·潜能一·永恒回归.webp": () => import("./____________mgGUYcmD.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡缪·潜能三·仰视开端.webp": () => import("./____________skzXXA98.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/卡缪·潜能五·破影.webp": () => import("./__________DRu7xZcz.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/噗切娜·潜能一·嗷呜！.webp": () => import("./____________DH9A92ZT.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/噗切娜·潜能三·大菲林.webp": () => import("./____________CsOT066y.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/噗切娜·潜能五·美梦时刻.webp": () => import("./_____________ChR9VnBZ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/埃特拉·潜能一·间歇性思考者.webp": () => import("./_______________Bk68ObbP.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/埃特拉·潜能三·分享欲.webp": () => import("./____________W6YbCxNe.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/埃特拉·潜能五·秘密时间.webp": () => import("./_____________DqXNL3kJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/大潘·潜能一·旅行伊始.webp": () => import("./____________BS8BVFF-.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/大潘·潜能三·宴坐空山.webp": () => import("./____________Cz-ssNuz.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/大潘·潜能五·人间百味.webp": () => import("./____________Ydf1H-1x.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/安塔尔·潜能一·志趣.webp": () => import("./___________Cc3zu1IO.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/安塔尔·潜能三·潜心.webp": () => import("./___________BGA_2YVP.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/安塔尔·潜能五·造极.webp": () => import("./___________oXynye0M.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/小刻·潜能一·惊喜？.webp": () => import("./___________HTnT-0A5.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/小刻·潜能三·入职快照.webp": () => import("./____________C11z1dPz.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/小刻·潜能五·秘密基地.webp": () => import("./____________rnbef5lF.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/庄方宜·潜能一·总相宜.webp": () => import("./____________4MML_4Xz.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/庄方宜·潜能三·雨停的瞬间.webp": () => import("./______________BoN4WbgD.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/庄方宜·潜能五·大局已定.webp": () => import("./_____________DmevwPNJ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弧光·潜能一·向晚.webp": () => import("./__________H_5sFGhx.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弧光·潜能三·不息.webp": () => import("./__________cj2yzsDI.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弧光·潜能五·弧月旋刃.webp": () => import("./____________B-XHwfsC.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弭弗·潜能一·小酌.webp": () => import("./__________DzylZ6BV.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弭弗·潜能三·得闲.webp": () => import("./__________DcvafowS.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/弭弗·潜能五·开怀.webp": () => import("./__________Dtmj-AOt.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/提弗洛斯·潜能一·冬日暖阳.webp": () => import("./______________BcxX1AMX.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/提弗洛斯·潜能三·小猎手.webp": () => import("./_____________DIcJRa3e.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/提弗洛斯·潜能五·冰原深处的一瞥.webp": () => import("./_________________D0IMsrma.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/明河·潜能一·照野.webp": () => import("./__________Dcp0IoO1.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/明河·潜能三·宿云.webp": () => import("./__________BOGpmz2A.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/明河·潜能五·携光.webp": () => import("./__________Cv4Orezy.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/昼雪·潜能一·休整间隙.webp": () => import("./____________vkY6PZdN.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/昼雪·潜能三·晴雪天气.webp": () => import("./____________erS3fDv-.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/昼雪·潜能五·雪中滑翔.webp": () => import("./____________DYxpgaBS.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/梨诺·潜能一·开演日.webp": () => import("./___________B2ndb4ZT.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/梨诺·潜能三·晨星眺望之处.webp": () => import("./______________BZcGyXNX.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/梨诺·潜能五·笞心习作.webp": () => import("./____________CboVp7NU.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/汤汤·潜能一·白水鉴心.webp": () => import("./____________XWSCTrGe.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/汤汤·潜能三·折筠.webp": () => import("./__________DlJ_Rl0U.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/汤汤·潜能五·当家令如山.webp": () => import("./_____________-qizmP6m.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洁尔佩塔·潜能一·静候心音.webp": () => import("./______________Cd6_hOjZ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洁尔佩塔·潜能三·云端驻足.webp": () => import("./______________KHuV1dcg.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洁尔佩塔·潜能五·世界翻转.webp": () => import("./______________ANimDYYQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洛茜·潜能一·掌心的宝物.webp": () => import("./_____________D5xNuG1x.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洛茜·潜能三·无限的未来.webp": () => import("./_____________zrH9SY-Y.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/洛茜·潜能五·笔尖的世界.webp": () => import("./_____________BrhsZWDj.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/狼卫·潜能一·狩猎时间到.webp": () => import("./_____________95yXJ4cq.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/狼卫·潜能三·今日不设防.webp": () => import("./_____________Baty2a-A.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/狼卫·潜能五·掠食者一瞥.webp": () => import("./_____________In6MEpv_.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/祀·潜能一·自在.webp": () => import("./_________DGaxIIBk.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/祀·潜能三·驻墨间.webp": () => import("./__________Pfdn9SFL.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/祀·潜能五·不浊.webp": () => import("./_________DdR0zUtY.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/秋栗·潜能一·前来报到.webp": () => import("./____________CptxomFd.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/秋栗·潜能三·年轻的理想.webp": () => import("./_____________AxjwUd2t.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/秋栗·潜能五·明日新星.webp": () => import("./____________DPL5nxqK.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（女）·潜能一·记忆网纸.webp": () => import("./________________8OCo4pOX.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（女）·潜能三·象限.webp": () => import("./______________Ckky-o8O.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（女）·潜能五·掌握.webp": () => import("./______________25Xuq3vw.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（男）·潜能一·记忆网纸.webp": () => import("./________________B7lfc3pL.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（男）·潜能三·象限.webp": () => import("./______________Oin0CqKm.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/管理员（男）·潜能五·掌握.webp": () => import("./______________riQz-YMw.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/米米诺·潜能一.webp": () => import("./________CwhgEIit.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/米米诺·潜能三.webp": () => import("./________BsU7JZEY.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/米米诺·潜能五.webp": () => import("./________FToU9vnk.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾尔黛拉·潜能一·游戏开始.webp": () => import("./______________C3bmPzyf.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾尔黛拉·潜能三·无边遐思.webp": () => import("./______________CIcszZYe.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾尔黛拉·潜能五·心愿.webp": () => import("./____________32f8QWEQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾维文娜·潜能一·找到你咯.webp": () => import("./______________BUhWrHvI.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾维文娜·潜能三·在想我么？.webp": () => import("./_______________x6O3VA_A.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/艾维文娜·潜能五·未知邀约.webp": () => import("./______________61MQwaBB.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/莱万汀·潜能一·火与剑.webp": () => import("./____________Be153fJM.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/莱万汀·潜能三·1538°C.webp": () => import("./________1538_C_DqDIrM0W.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/莱万汀·潜能五·熔火之邀.webp": () => import("./_____________DJ5uFaX1.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/萤石·潜能一·小麻烦.webp": () => import("./___________BLq07p0m.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/萤石·潜能三·行动派.webp": () => import("./___________BLJaHmW9.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/萤石·潜能五·规则边缘.webp": () => import("./____________Bl_mxOxV.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/诀·潜能一·问蝶.webp": () => import("./_________vqGvoI7_.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/诀·潜能三·归枝.webp": () => import("./_________3P5jROL5.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/诀·潜能五·化剑.webp": () => import("./_________B9b-bS47.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/赛希·潜能一·求知欲.webp": () => import("./___________D7-6oVAY.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/赛希·潜能三·虔诚.webp": () => import("./__________9l_zU3TD.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/赛希·潜能五·凝望真理.webp": () => import("./____________Cw9pFGdw.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/阿列什·潜能一·钓友.webp": () => import("./___________DCXkhAm7.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/阿列什·潜能三·沉浮.webp": () => import("./___________34qVBgAk.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/阿列什·潜能五·挥竿日.webp": () => import("./____________GMqmJ5TX.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/陈千语·潜能一·侠迹.webp": () => import("./___________D9r3daxU.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/陈千语·潜能三·剑语.webp": () => import("./___________Cb6oaPts.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/陈千语·潜能五·龙腾.webp": () => import("./___________DkXYKG94.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/骏卫·潜能一·后翼易位.webp": () => import("./____________U4tUfWC1.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/骏卫·潜能三·王与骑士.webp": () => import("./____________ByEJoI_e.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/骏卫·潜能五·将军.webp": () => import("./__________lfri4B_n.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/黎风·潜能一·证果.webp": () => import("./__________gb2lSdLp.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/黎风·潜能三·寻道.webp": () => import("./__________DDrlmZND.mjs").then((m) => m["default"]),
	"/src/assets/studio-potential/黎风·潜能五·少年心.webp": () => import("./___________B5NRo7tB.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_common_r2_p2_02.png": () => import("./bg_common_r2_p2_02_-cbhMEJ8.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_common_shadow_r10_p2_02.png": () => import("./bg_common_shadow_r10_p2_02_BjK_PN9r.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_common_shadow_r31_p2.png": () => import("./bg_common_shadow_r31_p2_DmYNYvnL.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_common_shadow_r32_p2.png": () => import("./bg_common_shadow_r32_p2_CuVDqVDN.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_common_shadow_r4_p2.png": () => import("./bg_common_shadow_r4_p2_V0Y9r058.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/bg_setting_dropdown.png": () => import("./bg_setting_dropdown_u76l51yt.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_btn_contour_lines.png": () => import("./deco_btn_contour_lines_D44ILGSm.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_btnline.png": () => import("./deco_btnline_Bz0mc35Q.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_hub_img_07.png": () => import("./deco_hub_img_07_TrvW4hSp.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_settings_bg_contour.png": () => import("./deco_settings_bg_contour_BA9EPypz.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_settings_mask_texture.png": () => import("./deco_settings_mask_texture_ZMXMnRfU.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_settings_texture.png": () => import("./deco_settings_texture_CwAD_fON.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/deco_settings_texture02.png": () => import("./deco_settings_texture02_BHm5TvPf.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_settings_account.png": () => import("./icon_settings_account_BgMLPZnR.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_settings_controller.png": () => import("./icon_settings_controller_BWKznHVO.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_settings_video.png": () => import("./icon_settings_video_DuARg4ni.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_suffix_cancel.png": () => import("./icon_suffix_cancel_DOB2oSlG.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_suffix_confirm.png": () => import("./icon_suffix_confirm_lnw87GTf.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/icon_suffix_interactive.png": () => import("./icon_suffix_interactive_yVCnNM7B.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/pc_tab_bg.png": () => import("./pc_tab_bg_B4hZQvu2.mjs").then((m) => m["default"]),
	"/src/assets/studio-settings/tab_slc_pc_03.png": () => import("./tab_slc_pc_03_BBfZevkQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/bg_potential_photo.png": () => import("./bg_potential_photo_DpEz6lX6.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/bg_roundbtnlv3.png": () => import("./bg_roundbtnlv3_D8UdxRkQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/btn_common_return.png": () => import("./btn_common_return_XaleoGSy.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/btn_racingdungeonentry_arrow.png": () => import("./btn_racingdungeonentry_arrow_CEwQ5JX5.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/close_btn_bg.png": () => import("./close_btn_bg_BOAQdaej.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/deco_potential_flip.png": () => import("./deco_potential_flip_C3dFfVHp.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/icon_Potential_switch.png": () => import("./icon_Potential_switch_ptT70mka.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/icon_suffix_confirm.png": () => import("./icon_suffix_confirm_2sIsD9fh.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/potential_picture_deco1.png": () => import("./potential_picture_deco1_CUJJKv4i.mjs").then((m) => m["default"]),
	"/src/assets/studio-viewer/potential_picture_deco2.png": () => import("./potential_picture_deco2_BmAJphKH.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/adventurebook_icon.png": () => import("./adventurebook_icon_jiW8XZ8C.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/btn_hubdata.png": () => import("./btn_hubdata_Bd96JVU-.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/btn_techtree.png": () => import("./btn_techtree_BdZ6Sa_A.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/button_bg01.png": () => import("./button_bg01_BdrZuLSx.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/card.png": () => import("./card_VkM_4Nk6.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/checkin_icon.png": () => import("./checkin_icon_Z3dXS4N0.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/close_btn_bg.png": () => import("./close_btn_bg_BUp6MNRV.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/common_head_border_line.png": () => import("./common_head_border_line_6g4Uhs6b.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/common_head_shadow_bg.png": () => import("./common_head_shadow_bg_CIdHzgty.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_adventure_halo_arrow.png": () => import("./deco_adventure_halo_arrow_BkoZOlTk.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_assembly07.png": () => import("./deco_assembly07_CVDoG6Ix.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_botton_ring.png": () => import("./deco_botton_ring_5-5XDr-y.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_btn01.png": () => import("./deco_btn01_DH8XFLr-.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_btn02.png": () => import("./deco_btn02_B59BVWij.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_common_logo_bg.png": () => import("./deco_common_logo_bg_cA4KmtWl.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_friend_card_head_01.png": () => import("./deco_friend_card_head_01_CUctlnUQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_friend_card_head_02.png": () => import("./deco_friend_card_head_02_DcyT1sJo.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_play_head.png": () => import("./deco_play_head_Dy7pWcoQ.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_play_right.png": () => import("./deco_play_right_DhveCZO7.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/deco_play_right_shadow.png": () => import("./deco_play_right_shadow_CM34mmhv.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/icon_equipmake.png": () => import("./icon_equipmake_C1X3dACW.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/icon_right.png": () => import("./icon_right_CEXk4Htw.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/icon_user_avatar_frame_endfield_1.png": () => import("./icon_user_avatar_frame_endfield_1_BEGJCK5w.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/item_ap.png": () => import("./item_ap_Ctzi_3Kb.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/map_icon.png": () => import("./map_icon_BEsvBMRS.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/mission_icon.png": () => import("./mission_icon_B9VFRHMc.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/quit_icon.png": () => import("./quit_icon_dkRTT84_.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/quit_icon_bg.png": () => import("./quit_icon_bg_BT6uXJjh.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/rightbutton_bg01.png": () => import("./rightbutton_bg01_Dco7XMi5.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/rightbutton_bg02.png": () => import("./rightbutton_bg02_BEBI8Y21.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/rightbutton_bg03.png": () => import("./rightbutton_bg03_BST1Jt3O.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/rightbutton_bg04.png": () => import("./rightbutton_bg04_HdwZPaB8.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/sns_icon.png": () => import("./sns_icon_DKUfMmyF.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/storage_icon.png": () => import("./storage_icon_BgspMU_m.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/ui_main_menu_banner_bloom.png": () => import("./ui_main_menu_banner_bloom_DjljhBc3.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/ui_main_menu_friend_btn.png": () => import("./ui_main_menu_friend_btn_oKxTpbWg.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/ui_main_menu_logo_bloom.png": () => import("./ui_main_menu_logo_bloom_C57w2ueL.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/ui_main_menu_logo_icon.png": () => import("./ui_main_menu_logo_icon_C3JcReiE.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/ui_main_menu_option_btn.png": () => import("./ui_main_menu_option_btn_D8cbZMa6.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/watchfactory_bg.png": () => import("./watchfactory_bg_Cy_M01zT.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/watchfactory_r_bg.png": () => import("./watchfactory_r_bg_r6Jkk6tu.mjs").then((m) => m["default"]),
	"/src/assets/studio-watch/wiki_icon.png": () => import("./wiki_icon_CbfM7jaO.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/bg_wiki_equip_btn_select.png": () => import("./bg_wiki_equip_btn_select_Cz--lgp6.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/close_btn_bg_shadeless.png": () => import("./close_btn_bg_shadeless_DObtO9pM.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_8.png": () => import("./deco_wiki_8_WbU5F93d.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg01.png": () => import("./deco_wiki_bg01_Bo6jp3dH.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg04_ring.png": () => import("./deco_wiki_bg04_ring_BPs3ObS9.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg06.png": () => import("./deco_wiki_bg06_BsvQIHFI.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg07_logo.png": () => import("./deco_wiki_bg07_logo_CIMxk-7h.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg09_map.png": () => import("./deco_wiki_bg09_map_38f1KR-c.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_bg_6.png": () => import("./deco_wiki_bg_6_BPdDcnBz.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_group_17.png": () => import("./deco_wiki_group_17_DOzDuTnb.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_icon_6.png": () => import("./deco_wiki_icon_6_DI7_oYU9.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/deco_wiki_left_bg.png": () => import("./deco_wiki_left_bg_ZLp2N8vH.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/wiki_arrows.png": () => import("./wiki_arrows_CoTdnGcM.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/wiki_folder.png": () => import("./wiki_folder_CyCeW9nw.mjs").then((m) => m["default"]),
	"/src/assets/studio-wiki/wiki_magnifying_glass.png": () => import("./wiki_magnifying_glass_D7G_XX1U.mjs").then((m) => m["default"]),
	"/src/content/posts/SegTree/image-1.webp": () => import("./image-1_kSGvEocv.mjs").then((m) => m["default"]),
	"/src/content/posts/SegTree/image-2.webp": () => import("./image-2_C_gCyL2f.mjs").then((m) => m["default"]),
	"/src/content/posts/SegTree/image-3.webp": () => import("./image-3_CY8xaaLl.mjs").then((m) => m["default"]),
	"/src/content/posts/SegTree/image.webp": () => import("./image_duq4uxkQ.mjs").then((m) => m["default"])
});
async function loadLocalImage(src, basePath) {
	const rel = src.replace(/^\.\//, "");
	const key = `/src/${path.normalize(path.join(basePath || "", rel)).replace(/\\/g, "/")}`;
	const loader = projectImages[key];
	if (!loader) {
		console.error(`[schema-image] 图片资源未找到: ${key}（src="${src}", basePath="${basePath}"）`);
		return null;
	}
	return loader();
}
/**
* 把文章封面 / 头像等图片源解析为绝对 URL + 宽高（用于 Article image / Person.image 的 ImageObject）。
* - public(/...)、远程、data: 直接返回（无宽高信息）；
* - src 内相对路径：用源图 img.src（Astro 已复制的源资产真实 URL），不再额外 getImage 生成优化图，
*   避免多产出未使用的源副产物/优化变体。
*/
async function toAbsoluteImageInfo(src, basePath, base) {
	if (!src) return null;
	if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("//") || src.startsWith("data:")) return { url: src };
	if (src.startsWith("/")) return { url: new URL(url(src), base).toString() };
	return getLocalImageInfo(src, basePath, base);
}
/**
* 把文章封面 / 头像等图片源解析为绝对 URL。
* - public(/...)、远程、data: 直接按原样解析（与主题渲染一致，无需优化）；
* - src 内相对路径：用源图 img.src 的真实 URL。
*/
async function toAbsoluteImageUrl(src, basePath, base) {
	return (await toAbsoluteImageInfo(src, basePath, base))?.url ?? null;
}
async function getLocalImageInfo(src, basePath, base) {
	const img = await loadLocalImage(src, basePath);
	if (!img) return null;
	return {
		url: new URL(url(img.src), base).toString(),
		width: img.width,
		height: img.height
	};
}
/**
* 作者头像绝对 URL（Person.image / ProfilePage 用）。
* 固定用 profileConfig.avatar + basePath=""（相对 src/）。
*/
async function getAuthorAvatarUrl() {
	return toAbsoluteImageUrl(profileConfig.avatar, "", siteConfig.site_url);
}
function parseSizes(sizes) {
	if (!sizes) return null;
	const m = sizes.match(/^(\d+)x(\d+)$/);
	return m ? {
		width: Number(m[1]),
		height: Number(m[2])
	} : null;
}
async function getFaviconAsLogo() {
	const candidates = [...siteConfig.favicon || [], ...defaultFavicons];
	if (candidates.length === 0) return null;
	const areas = candidates.map((f) => {
		const d = parseSizes(f.sizes);
		return {
			f,
			w: d?.width ?? 0,
			h: d?.height ?? 0,
			raster: /\.(png|jpe?g|gif|webp)$/i.test(f.src)
		};
	});
	const rasters = areas.filter((c) => c.raster);
	rasters.sort((a, b) => b.w * b.h - a.w * a.h);
	const favicon = rasters[0]?.f || [...areas].sort((a, b) => b.w * b.h - a.w * a.h)[0]?.f || candidates[0];
	if (!favicon) return null;
	let logoUrl;
	if (/^https?:|^\/\//.test(favicon.src) || favicon.src.startsWith("data:")) logoUrl = favicon.src;
	else if (favicon.src.startsWith("/")) logoUrl = new URL(url(favicon.src), siteConfig.site_url).toString();
	else logoUrl = await toAbsoluteImageUrl(favicon.src, "", siteConfig.site_url);
	if (!logoUrl) return null;
	const dims = parseSizes(favicon.sizes);
	return {
		url: logoUrl,
		...dims ? {
			width: dims.width,
			height: dims.height
		} : {}
	};
}
var _siteLogoPromise;
/**
* 站点 publisher 的 logo（Organization.logo）。
* 优先用 siteConfig.navbar.logo（主题真实 logo，image / url 类型）；
* 若 navbar 用图标库 icon（无图片 URL）或未配置，则回退到站点 favicon。
*/
function getSiteLogo() {
	if (!_siteLogoPromise) _siteLogoPromise = computeSiteLogo();
	return _siteLogoPromise;
}
async function computeSiteLogo() {
	const logo = siteConfig.navbar?.logo;
	if (logo) {
		if (logo.type === "url") return { url: logo.value };
		if (logo.type === "image") {
			const info = await getLocalImageInfo(logo.value, "", siteConfig.site_url);
			return info ? {
				url: info.url,
				width: info.width,
				height: info.height
			} : null;
		}
	}
	return getFaviconAsLogo();
}
// src/utils/schema-utils.ts
/**
* 把 src 解析成绝对 URL 字符串。
* - http/https、协议相对（//）、data: 原样返回；
* - 以 `/` 开头的 public 路径先经 url()（BASE_URL 感知）得到相对源路径，再对 base 求绝对；
* - src 为空、或非 `/` 开头的 src 相对资源（会被 Astro 优化并哈希，本函数无法解析）返回 null。
* 仅适用于"按原样可访问"的来源（public / 远程 / data）；src 内图片请用 schema-image 的 toAbsoluteImageUrl。
*/
function toAbsoluteUrl(src, base) {
	if (!src) return null;
	if (src.startsWith("http://") || src.startsWith("https://") || src.startsWith("//") || src.startsWith("data:")) return src;
	if (!src.startsWith("/")) {
		console.warn(`[schema-utils] toAbsoluteUrl 收到 src 相对路径 "${src}"，无法解析成可访问 URL，已跳过；请改用 toAbsoluteImageUrl`);
		return null;
	}
	const baseUrl = base instanceof URL ? base : new URL(base);
	return new URL(url(src), baseUrl).toString();
}
function buildBreadcrumbList(items) {
	return {
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url
		}))
	};
}
function filterAbsoluteLinks(links) {
	return (links ?? []).map((l) => l?.url).filter((u) => !!u && (u.startsWith("http://") || u.startsWith("https://") || u.startsWith("//")));
}
function resolveSiteRoot(site) {
	const baseUrl = site instanceof URL ? site : new URL(site);
	return new URL(url("/"), baseUrl).toString();
}
function buildPersonEntity(opts) {
	const siteUrl = resolveSiteRoot(opts.site);
	const sameAs = filterAbsoluteLinks(opts.profileConfig.links);
	return {
		"@type": "Person",
		"@id": `${siteUrl}#person`,
		name: opts.profileConfig.name,
		url: opts.authorUrl,
		...opts.avatarUrl ? { image: opts.avatarUrl } : {},
		...opts.description ? { description: opts.description } : {},
		...sameAs.length ? { sameAs } : {}
	};
}
/**
* 作者简介页（/about/）结构化数据：ProfilePage + mainEntity Person。
*/
function buildProfilePage(opts) {
	return {
		"@context": "https://schema.org",
		"@type": "ProfilePage",
		mainEntity: buildPersonEntity(opts)
	};
}
/**
* 站点发布者（publisher）实体：Organization。
* 带稳定 @id（${siteRoot}#organization），BlogPosting.publisher 用它引用，便于跨页合并实体。
*/
function buildPublisherEntity(opts) {
	const siteUrl = resolveSiteRoot(opts.site);
	const logo = opts.logo ?? null;
	return {
		"@type": "Organization",
		"@id": `${siteUrl}#organization`,
		name: opts.siteConfig.title,
		url: siteUrl,
		...logo ? { logo: {
			"@type": "ImageObject",
			url: logo.url,
			contentUrl: logo.url,
			...logo.width ? { width: logo.width } : {},
			...logo.height ? { height: logo.height } : {}
		} } : {}
	};
}
/**
* 站点级 @graph：WebSite + Person（作者） + Organization（发布者）。仅首页注入。
* 个人博客用 Person 表示作者，头像作为其 image（而非 Organization 的 logo）。
* avatarUrl 需由调用方先经 getAuthorAvatarUrl 解析成真实存在的绝对 URL。
*/
function buildSiteGraph(opts) {
	const siteUrl = resolveSiteRoot(opts.site);
	const person = buildPersonEntity({
		site: siteUrl,
		profileConfig: opts.profileConfig,
		authorUrl: opts.authorUrl,
		avatarUrl: opts.avatarUrl,
		description: opts.profileConfig.bio
	});
	const publisher = buildPublisherEntity({
		site: siteUrl,
		siteConfig: opts.siteConfig,
		logo: opts.logo
	});
	const searchTarget = `${new URL(getSearchUrl(""), siteUrl).toString()}{search_term_string}`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebSite",
				"@id": `${siteUrl}#website`,
				url: siteUrl,
				name: opts.siteConfig.title,
				description: opts.siteConfig.description,
				inLanguage: opts.lang,
				publisher: { "@id": `${siteUrl}#person` },
				potentialAction: {
					"@type": "SearchAction",
					target: {
						"@type": "EntryPoint",
						urlTemplate: searchTarget
					},
					"query-input": "required name=search_term_string"
				}
			},
			person,
			publisher
		]
	};
}
// src/layouts/Layout.astro
createAstro("https://blog.GuFengQwQ.top");
var $$Layout = createComponent(async ($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	let { title, description, lang, setOGTypeArticle, postSlug, postCoverImage, ogImageWidth: propsOgImageWidth, ogImageHeight: propsOgImageHeight, ogImageAlt: propsOgImageAlt, hasWallpaper = false } = Astro.props;
	const isHomePageCheck = isHomePage(Astro.url.pathname);
	const configHue = siteConfig.themeColor.hue;
	const configLightHue = siteConfig.themeColor.lightHue ?? configHue;
	const shouldShowTopHighlight = (backgroundWallpaper.banner?.navbar?.transparentMode || "semi") === "semifull";
	const fullscreenLayout = backgroundWallpaper.fullscreen?.layout ?? "classic";
	const navbarPanelBlur = Math.max(backgroundWallpaper.banner?.navbar?.blur ?? 20, 2);
	let pageTitle;
	if (title) pageTitle = `${title} - ${siteConfig.title}`;
	else pageTitle = siteConfig.subtitle ? `${siteConfig.title} - ${siteConfig.subtitle}` : siteConfig.title;
	const favicons = siteConfig.favicon.length > 0 ? siteConfig.favicon : defaultFavicons;
	const appleTouchIcon = favicons.find((f) => /\.(webp|png)$/i.test(f.src)) ?? favicons[0];
	if (!lang) lang = `${siteConfig.lang}`;
	const siteLang = lang.replace("_", "-");
	const avatarUrl = await getAuthorAvatarUrl();
	const aboutUrl = toAbsoluteUrl("/about/", siteConfig.site_url) ?? siteConfig.site_url;
	const siteLogo = await getSiteLogo();
	const canonicalUrl = getCanonicalUrl(Astro.url);
	let ogImageUrl;
	let ogImageWidth;
	let ogImageHeight;
	if (siteConfig.post.generateOgImages && postSlug) {
		ogImageUrl = new URL(`/og/${postSlug}.webp`, Astro.site).toString();
		ogImageWidth = 1200;
		ogImageHeight = 630;
	} else if (postCoverImage) {
		ogImageUrl = postCoverImage;
		ogImageWidth = propsOgImageWidth;
		ogImageHeight = propsOgImageHeight;
	} else if (siteLogo?.url) {
		ogImageUrl = siteLogo.url;
		ogImageWidth = siteLogo.width;
		ogImageHeight = siteLogo.height;
	}
	const ogImageAlt = propsOgImageAlt ?? pageTitle;
	const $$definedVars = defineStyleVars([{
		configHue,
		"page-width": `${siteConfig.pageWidth ?? 100}rem`,
		"navbar-panel-blur": `${navbarPanelBlur}px`,
		"banner-height-home": `65vh`,
		"banner-height-non-home": `max(45vh, 380px)`,
		"banner-height": `35vh`
	}]);
	return renderTemplate`<html${addAttribute(siteLang, "lang")} class="bg-(--page-bg) text-[14px] md:text-[16px]"${addAttribute(backgroundWallpaper.mode, "data-wallpaper-mode")}${addAttribute(fullscreenLayout, "data-fullscreen-layout")}${addAttribute(hasWallpaper ? "" : void 0, "data-has-wallpaper")}${addAttribute(siteConfig.tagStyle ?? "pill", "data-tag-style")}${addAttribute(siteConfig.categoryStyle ?? "rectangle", "data-category-style")}${addAttribute($$definedVars, "style")} data-astro-cid-ju4pidww><head><meta charset="UTF-8"><style>
			@layer properties, theme, base, components, utilities;
		</style>${analyticsConfig?.googleAnalyticsId && renderTemplate`${renderComponent($$result, "GoogleAnalytics", $$GoogleAnalytics, {
		"analyticsId": analyticsConfig.googleAnalyticsId,
		"data-astro-cid-ju4pidww": true
	})}`}${analyticsConfig?.microsoftClarityId && renderTemplate`${renderComponent($$result, "MicrosoftClarity", $$MicrosoftClarity, {
		"clarityId": analyticsConfig.microsoftClarityId,
		"data-astro-cid-ju4pidww": true
	})}`}${analyticsConfig?.umamiAnalytics?.websiteId && renderTemplate`${renderComponent($$result, "UmamiAnalytics", $$UmamiAnalytics, {
		"websiteId": analyticsConfig.umamiAnalytics.websiteId,
		"scriptUrl": analyticsConfig.umamiAnalytics.scriptUrl,
		"replaysScriptUrl": analyticsConfig.umamiAnalytics.replaysScriptUrl,
		"trackOutboundLinks": analyticsConfig.umamiAnalytics.trackOutboundLinks,
		"collectWebVitals": analyticsConfig.umamiAnalytics.collectWebVitals,
		"replays": analyticsConfig.umamiAnalytics.replays,
		"data-astro-cid-ju4pidww": true
	})}`}${analyticsConfig?.la51Analytics?.Id && renderTemplate`${renderComponent($$result, "La51Analytics", $$La51Analytics, {
		"analyticsId": analyticsConfig.la51Analytics.Id,
		"sdkUrl": analyticsConfig.la51Analytics?.sdkUrl,
		"ck": analyticsConfig.la51Analytics?.ck,
		"autoTrack": analyticsConfig.la51Analytics?.autoTrack,
		"hashMode": analyticsConfig.la51Analytics?.hashMode,
		"screenRecord": analyticsConfig.la51Analytics?.screenRecord,
		"data-astro-cid-ju4pidww": true
	})}`}<title>${pageTitle}</title><meta name="description"${addAttribute(description || siteConfig.description || pageTitle, "content")}>${siteConfig.keywords && siteConfig.keywords.length > 0 && renderTemplate`<meta name="keywords"${addAttribute(siteConfig.keywords.join(", "), "content")}>`}<meta name="author"${addAttribute(profileConfig.name, "content")}><link rel="canonical"${addAttribute(canonicalUrl, "href")}><meta property="og:site_name"${addAttribute(siteConfig.title, "content")}><meta property="og:locale"${addAttribute(getOgLocale(lang), "content")}><meta property="og:url"${addAttribute(canonicalUrl, "content")}><meta property="og:title"${addAttribute(pageTitle, "content")}><meta property="og:description"${addAttribute(description || siteConfig.description || pageTitle, "content")}>${ogImageUrl && renderTemplate`<meta property="og:image"${addAttribute(ogImageUrl, "content")}>`}${ogImageUrl && ogImageWidth && renderTemplate`<meta property="og:image:width"${addAttribute(String(ogImageWidth), "content")}>`}${ogImageUrl && ogImageHeight && renderTemplate`<meta property="og:image:height"${addAttribute(String(ogImageHeight), "content")}>`}${ogImageUrl && renderTemplate`<meta property="og:image:alt"${addAttribute(ogImageAlt, "content")}>`}${ogImageUrl && renderTemplate`<meta name="twitter:image"${addAttribute(ogImageUrl, "content")}>`}${ogImageUrl && renderTemplate`<meta name="twitter:image:alt"${addAttribute(ogImageAlt, "content")}>`}${setOGTypeArticle ? renderTemplate`<meta property="og:type" content="article">` : renderTemplate`<meta property="og:type" content="website">`}<meta name="twitter:card" content="summary_large_image"><meta name="twitter:url"${addAttribute(canonicalUrl, "content")}><meta name="twitter:title"${addAttribute(pageTitle, "content")}><meta name="twitter:description"${addAttribute(description || siteConfig.description || pageTitle, "content")}>${isHomePageCheck && renderTemplate`<script type="application/ld+json">${unescapeHTML(JSON.stringify(buildSiteGraph({
		site: siteConfig.site_url,
		siteConfig,
		profileConfig,
		lang: siteLang,
		authorUrl: aboutUrl,
		avatarUrl,
		logo: siteLogo
	})).replace(/</g, "\\u003c"))}<\/script>`}<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="generator"${addAttribute(Astro.generator, "content")}><meta name="theme-color" content="#f7f7f7">${favicons.map((favicon) => renderTemplate`<link rel="icon"${addAttribute(favicon.src.startsWith("/") ? url(favicon.src) : favicon.src, "href")}${addAttribute(favicon.sizes, "sizes")}${addAttribute(favicon.theme && `(prefers-color-scheme: ${favicon.theme})`, "media")}>`)}${appleTouchIcon && renderTemplate`<link rel="apple-touch-icon"${addAttribute(appleTouchIcon.src.startsWith("/") ? url(appleTouchIcon.src) : appleTouchIcon.src, "href")}${addAttribute(appleTouchIcon.sizes, "sizes")}>`}<!-- 为特定域名的图片添加 referrerpolicy 以解决 403 问题 --><!-- 注：静态图片（ImageWrapper 组件、Markdown 正文图）已在构建期加好 referrerpolicy；
         此脚本仅作为运行时兜底，处理动态注入的图片（解密内容、第三方评论/统计部件等）。 -->${siteConfig.imageOptimization?.noReferrerDomains && siteConfig.imageOptimization.noReferrerDomains.length > 0 && renderTemplate`<script>(function(){${defineScriptVars({ noReferrerDomains: JSON.stringify(siteConfig.imageOptimization.noReferrerDomains) })}
        (function() {
          const domains = JSON.parse(noReferrerDomains);

          // 域名匹配函数，支持通配符
          function matchesDomain(urlStr, patterns) {
            try {
              const urlObj = new URL(urlStr);
              const hostname = urlObj.hostname;

              return patterns.some(function(pattern) {
                const regexPattern = pattern.replace(/\\./g, '\\\\.').replace(/\\*/g, '.*');
                const regex = new RegExp('^' + regexPattern + '$');
                return regex.test(hostname);
              });
            } catch (e) {
              return false;
            }
          }

          // 处理单个图片元素
          function processImage(img) {
            if (!img.src || img.hasAttribute('referrerpolicy')) return;

            if (matchesDomain(img.src, domains)) {
              img.setAttribute('referrerpolicy', 'no-referrer');
            }
          }

          // 兜底扫描一次当前页面（构建期已处理的图片会因已有属性而快速跳过）
          document.querySelectorAll('img').forEach(processImage);

          // 使用 MutationObserver 监听动态加载/注入的图片
          const observer = new MutationObserver(function(mutations) {
            mutations.forEach(function(mutation) {
              mutation.addedNodes.forEach(function(node) {
                if (node.nodeName === 'IMG') {
                  processImage(node);
                }
                if (node.querySelectorAll) {
                  node.querySelectorAll('img').forEach(processImage);
                }
              });
            });
          });

          observer.observe(document.documentElement, {
            childList: true,
            subtree: true
          });
        })();
      })();<\/script>`}<!-- Set the theme before the page is rendered to avoid a flash --><script>(function(){${defineScriptVars({
		PAGE_WIDTH: 100,
		configHue,
		configLightHue,
		defaultMode: siteConfig.themeColor.defaultMode ?? "light",
		displayDefaults: {
			hue: configHue,
			lightHue: configLightHue,
			themeMode: siteConfig.themeColor.defaultMode,
			cardBorder: siteConfig.card.border,
			cardFollowTheme: siteConfig.card.followTheme,
			defaultLayout: siteConfig.postListLayout.defaultMode,
			mobileLayout: siteConfig.postListLayout.mobileDefaultMode
		},
		defaultWallpaperMode: backgroundWallpaper.mode,
		isWallpaperSwitchable: displaySettingsConfig.wallpaperModeSwitchable,
		isFullscreenLayoutSwitchable: displaySettingsConfig.fullscreenLayoutSwitchable,
		darkTheme: expressiveCodeConfig.darkTheme,
		lightTheme: expressiveCodeConfig.lightTheme,
		baseUrl: "/",
		cardTransparentOpacity: backgroundWallpaper.overlay?.cardOpacity ?? .6,
		fullscreenLayout
	})}
      if (displayDefaults) window.__fireflyDisplay = displayDefaults;
      // 主题初始化 - 与setting-utils.ts保持一致
      const LIGHT_MODE = "light";
      const DARK_MODE = "dark";
      const SYSTEM_MODE = "system";

      // 获取存储的主题，如果没有则使用默认值
      const theme = localStorage.getItem("theme") || defaultMode;

      // 获取系统主题
      function getSystemTheme() {
        return window.matchMedia("(prefers-color-scheme: dark)").matches
          ? DARK_MODE
          : LIGHT_MODE;
      }

      // 解析主题（如果是system模式，则获取系统主题）
      function resolveTheme(themeValue) {
        if (themeValue === SYSTEM_MODE) {
          return getSystemTheme();
        }
        return themeValue;
      }

      const resolvedTheme = resolveTheme(theme);
      const isDark = resolvedTheme === DARK_MODE;

      // 应用主题
      if (isDark) {
        document.documentElement.classList.add("dark");
      } else {
        document.documentElement.classList.remove("dark");
      }

      // Set the theme for Expressive Code
      document.documentElement.setAttribute(
        "data-theme",
        isDark ? darkTheme : lightTheme
      );

      // 两套色相分别保存。原有 hue 偏好继续用于夜间。
      document.documentElement.style.setProperty("--dark-hue", localStorage.getItem("hue") || configHue);
      document.documentElement.style.setProperty("--light-hue", localStorage.getItem("lightHue") || configLightHue);
      // 首帧先匹配深浅背景，BrowserChrome 随后同步实际计算后的主题底色。
      const browserThemeMeta = document.querySelector('meta[name="theme-color"]');
      if (browserThemeMeta) browserThemeMeta.setAttribute("content", isDark ? "#121212" : "#f7f7f7");

      // 设置卡片透明度（全屏透明模式下使用），优先使用用户自定义值
      const storedCardOpacity = localStorage.getItem("overlayCardOpacity");
      const parsedCardOpacity = storedCardOpacity === null ? NaN : Number.parseFloat(storedCardOpacity);
      const resolvedCardOpacity = Number.isFinite(parsedCardOpacity)
        ? Math.min(1, Math.max(0, parsedCardOpacity))
        : cardTransparentOpacity;
      document.documentElement.style.setProperty("--card-transparent-opacity", String(resolvedCardOpacity));

      // 仅在允许切换时使用设置面板保存的运行时选择；否则配置值始终生效
      const storedFullscreenLayout = isFullscreenLayoutSwitchable
        ? localStorage.getItem("fullscreenLayout")
        : null;
      if (!isFullscreenLayoutSwitchable) {
        localStorage.removeItem("fullscreenLayout");
      }
      const resolvedFullscreenLayout =
        storedFullscreenLayout === "hero" || storedFullscreenLayout === "classic"
          ? storedFullscreenLayout
          : fullscreenLayout;
      document.documentElement.setAttribute(
        "data-fullscreen-layout",
        resolvedFullscreenLayout,
      );

      // 内容定位已由 --content-top 纯 CSS 决定（layout-base.css），无需 --banner-height-extend 变量/计算

      // 初始化壁纸模式 - 在页面渲染前同步应用（其余布局由 CSS 属性选择器接管）
      const wallpaperMode = isWallpaperSwitchable
        ? localStorage.getItem("wallpaperMode") || defaultWallpaperMode
        : defaultWallpaperMode;

      // 设置data-wallpaper-mode属性
      document.documentElement.setAttribute(
        "data-wallpaper-mode",
        wallpaperMode
      );

      // 初始化期间禁用 content-panel/wrapper 过渡，避免加载时布局/变量变化产生内容移动动画；
      // load 后移除（仅首次设置，swup 切页重跑脚本时不再重复）。布局已由 CSS 接管，无需 rAF 校正
      if (!window.__fireflyLayoutTransitionGuard) {
        window.__fireflyLayoutTransitionGuard = true;
        document.documentElement.setAttribute("data-layout-init", "");
        const removeLayoutInit = () =>
          document.documentElement.removeAttribute("data-layout-init");
        if (document.readyState === "complete") {
          requestAnimationFrame(removeLayoutInit);
        } else {
          window.addEventListener("load", removeLayoutInit, { once: true });
        }
      }

      // 初始化水波纹动画状态 - 在 html 元素上设置属性，CSS 会立即生效
      (function applyWavesEnabled() {
        const wavesEnabled = localStorage.getItem("wavesEnabled");
        if (wavesEnabled !== null) {
          document.documentElement.setAttribute("data-waves-enabled", wavesEnabled);
        }
      })();

      // 初始化渐变过渡状态 - 在 html 元素上设置属性，CSS 会立即生效
      (function applyGradientEnabled() {
        const gradientEnabled = localStorage.getItem("gradientEnabled");
        if (gradientEnabled !== null) {
          document.documentElement.setAttribute("data-gradient-enabled", gradientEnabled);
        }
      })();

      // 初始化横幅标题显示状态 - 在 html 元素上设置属性，CSS 会立即生效
      (function applyBannerTitleEnabled() {
        const bannerTitleEnabled = localStorage.getItem("bannerTitleEnabled");
        if (bannerTitleEnabled !== null) {
          document.documentElement.setAttribute("data-banner-title-enabled", bannerTitleEnabled);
        }
      })();
    })();<\/script><!-- defines global css variables. This will be applied to <html> <body> and some other elements idk why -->${renderSlot($$result, $$slots["head"])}<link rel="alternate" type="application/rss+xml"${addAttribute(profileConfig.name, "title")}${addAttribute(`${Astro.site}rss.xml`, "href")}><link rel="alternate" type="application/atom+xml"${addAttribute(profileConfig.name, "title")}${addAttribute(`${Astro.site}atom.xml`, "href")}><!-- Font Setup (Astro Font API) -->${renderComponent($$result, "FontSetup", $$FontSetup, { "data-astro-cid-ju4pidww": true })}${renderHead($$result)}</head><body${addAttribute(["min-h-screen", [{
		"is-home": isHomePageCheck,
		"sticky-navbar": navbarMode === "fixed",
		"dynamic-navbar": navbarMode === "dynamic"
	}]], "class:list")}${addAttribute($$definedVars, "style")} data-astro-cid-ju4pidww>${renderComponent($$result, "BrowserChrome", $$BrowserChrome, { "data-astro-cid-ju4pidww": true })}<!-- 首帧前按运行时壁纸模式翻转卡片透明类（布局已由 data-wallpaper-mode 属性规则接管） --><script>
      (function () {
        const wm = document.documentElement.getAttribute("data-wallpaper-mode");
        if (!wm) return;
        document.body.classList.toggle(
          "wallpaper-transparent",
          wm === "overlay" ||
            (wm === "fullscreen" &&
              document.documentElement.getAttribute("data-fullscreen-layout") === "hero"),
        );
      })();
    <\/script><div id="progress-bar"${addAttribute($$definedVars, "style")} data-astro-cid-ju4pidww></div><script>(function(){${defineScriptVars({
		defaultBorder: siteConfig.card?.border ?? false,
		defaultFollowTheme: siteConfig.card?.followTheme ?? false
	})}
      (function() {
        var stored = localStorage.getItem("cardBorderEnabled");
        var border = stored !== null ? stored === "true" : defaultBorder;
        if (border) document.documentElement.classList.add("enable-card-border");
        else document.documentElement.classList.remove("enable-card-border");

        stored = localStorage.getItem("cardFollowThemeEnabled");
        var follow = stored !== null ? stored === "true" : defaultFollowTheme;
        if (follow) document.body.classList.add("card-follow-theme-hue");
        else document.body.classList.remove("card-follow-theme-hue");
      })();
    })();<\/script><!-- 页面顶部渐变高光效果 - 只在full和semifull模式下显示 -->${shouldShowTopHighlight && renderTemplate`<div class="top-gradient-highlight"${addAttribute($$definedVars, "style")} data-astro-cid-ju4pidww></div>`}${renderComponent($$result, "ConfigCarrier", $$ConfigCarrier, { "data-astro-cid-ju4pidww": true })}${renderComponent($$result, "MusicManager", $$MusicManager, { "data-astro-cid-ju4pidww": true })}${renderSlot($$result, $$slots["default"])}<!-- 播放器视图脚本：必须在 <slot /> 之后（解析到它时所有 widget 的 DOM 要已存在），
         且在 MusicManager 之后（swup 重跑按文档顺序，window.__fireflyMusic 得先就位） -->${(musicPlayerConfig.showFloatingPlayer || musicPlayerConfig.showInNavbar || musicPlayerConfig.showInSidebar !== false) && renderTemplate`${renderComponent($$result, "MusicPlayerView", $$MusicPlayerView, { "data-astro-cid-ju4pidww": true })}`}<!-- 悬浮歌词：底部居中三行歌词条，移动端时为一行，播放时出现，可点右侧 X 关闭 -->${musicPlayerConfig.showFloatingLyrics !== false && renderTemplate`${renderComponent($$result, "FloatingLyrics", $$FloatingLyrics, { "data-astro-cid-ju4pidww": true })}`}<!-- Sakura Effect -->${renderComponent($$result, "SakuraEffect", $$SakuraEffect, { "data-astro-cid-ju4pidww": true })}<!-- Water Waves Effect -->${renderComponent($$result, "WavesEffect", $$WavesEffect, { "data-astro-cid-ju4pidww": true })}<!-- Fancybox Manager -->${renderComponent($$result, "FancyboxManager", $$FancyboxManager, { "data-astro-cid-ju4pidww": true })}<!-- Tab 代码块交互 -->${renderComponent($$result, "CodeGroupManager", $$CodeGroupManager, { "data-astro-cid-ju4pidww": true })}<!-- GitHub 卡片客户端实时补全（forks/stars） -->${renderComponent($$result, "GithubCardManager", $$GithubCardManager, { "data-astro-cid-ju4pidww": true })}</body></html>${renderScript($$result, "/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts")}`;
}, "/src/layouts/Layout.astro", void 0);
export { renderScript as C, backgroundWallpaper as S, WALLPAPER_FULLSCREEN as _, buildPublisherEntity as a, expressiveCodeConfig as b, getSiteLogo as c, isHomePage as d, DARK_MODE as f, WALLPAPER_BANNER as g, SYSTEM_MODE as h, buildProfilePage as i, toAbsoluteImageInfo as l, LIGHT_MODE as m, buildBreadcrumbList as n, toAbsoluteUrl as o, DEFAULT_THEME as p, buildPersonEntity as r, getAuthorAvatarUrl as s, $$Layout as t, getBackgroundImages as u, WALLPAPER_OVERLAY as v, dynamicConfig as x, musicPlayerConfig as y };
