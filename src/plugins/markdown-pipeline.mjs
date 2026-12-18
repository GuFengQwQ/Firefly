import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { pluginLanguageLogo } from "ec-lang-logo"; /* Language Logo */
import { pluginCollapsible } from "expressive-code-collapsible"; /* Collapsible */
import { pluginLanguageBadge } from "expressive-code-language-badge"; /* Language Badge */
import "katex/dist/contrib/mhchem.mjs"; // 加载 mhchem 扩展
import rehypeCodeGroup from "rehype-code-group"; /* Tab 代码块 */
import { fullEmojiResolver } from "rehype-code-group/emoji";
import rehypeKatex from "rehype-katex";
import { expressiveCodeConfig, mermaidConfig, plantumlConfig } from "../config";
import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";
import { markdownSyntax } from "./markdown-syntax.mjs";
import { rehypeDiagramPanZoom } from "./rehype-diagram-panzoom.mjs";
import rehypeEmailProtection from "./rehype-email-protection.mjs";
import { rehypeMermaid } from "./rehype-mermaid.mjs";
import { rehypePlantuml } from "./rehype-plantuml.mjs";
import { remarkExcerpt } from "./remark-excerpt.js";
import { remarkFileWikiLink } from "./remark-file-wiki-link.js";
import { remarkMermaid } from "./remark-mermaid.js";
import { remarkPlantuml } from "./remark-plantuml.js";
import { remarkReadingTime } from "./remark-reading-time.mjs";

// Shared by Astro at build time and the author-only Node renderer. Return fresh
// plugin lists because Astro augments them with its own asset handlers.
export function codeOptions() {
	return {
		themes: [expressiveCodeConfig.darkTheme, expressiveCodeConfig.lightTheme],
		useDarkModeMediaQuery: false,
		themeCssSelector: (theme) => `[data-theme='${theme.name}']`,
		plugins: [
			// pluginLanguageBadge 配置 - 从expressiveCodeConfig读取设置
			...(expressiveCodeConfig.pluginLanguageBadge?.enable === true
				? [pluginLanguageBadge()]
				: []),
			// pluginLanguageLogo 配置 - 从expressiveCodeConfig读取设置
			...(expressiveCodeConfig.pluginLanguageLogo?.enable === true
				? [
						pluginLanguageLogo({
							color: expressiveCodeConfig.pluginLanguageLogo.color ?? "mono",
							excludedLangs:
								expressiveCodeConfig.pluginLanguageLogo.excludedLangs ?? [],
						}),
					]
				: []),
			pluginCollapsibleSections(),
			pluginLineNumbers(),
			// pluginCollapsible 配置 - 从expressiveCodeConfig读取设置，使用i18n文本
			...(expressiveCodeConfig.pluginCollapsible?.enable === true
				? [
						pluginCollapsible({
							lineThreshold:
								expressiveCodeConfig.pluginCollapsible.lineThreshold || 15,
							previewLines:
								expressiveCodeConfig.pluginCollapsible.previewLines || 8,
							defaultCollapsed:
								expressiveCodeConfig.pluginCollapsible.defaultCollapsed ?? true,
							expandButtonText: i18n(I18nKey.codeCollapsibleShowMore),
							collapseButtonText: i18n(I18nKey.codeCollapsibleShowLess),
							expandedAnnouncement: i18n(I18nKey.codeCollapsibleExpanded),
							collapsedAnnouncement: i18n(I18nKey.codeCollapsibleCollapsed),
						}),
					]
				: []),
		],
		defaultProps: {
			wrap: false,
			overridesByLang: {
				shellsession: {
					showLineNumbers: false,
				},
			},
		},
		styleOverrides: {
			borderRadius: "0.75rem",
			codeFontSize: "0.875rem",
			codeFontFamily:
				"var(--font-code, ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace)",
			codeLineHeight: "1.5rem",
			frames: {},
			textMarkers: {
				delHue: 0,
				insHue: 180,
				markHue: 250,
			},
			languageBadge: {
				fontSize: "0.75rem",
				fontWeight: "bold",
				borderRadius: "0.25rem",
				opacity: "1",
				borderWidth: "0px",
				borderColor: "transparent",
			},
		},
		frames: {
			// 保留原生复制按钮，外观由 src/styles/expressive-code.css 覆盖成主题风格
			showCopyToClipboardButton: true,
		},
	};
}

export function markdownOptions({ studio = false } = {}) {
	return markdownSyntax({
		studio,
		readingTime: remarkReadingTime,
		excerpt: remarkExcerpt,
		wiki: remarkFileWikiLink,
		math: rehypeKatex,
		groups: [
			rehypeCodeGroup,
			{ assets: "none", labelResolver: fullEmojiResolver },
		],
		diagramMarkers: [remarkMermaid, [remarkPlantuml, plantumlConfig]],
		diagramRenderers: [
			[rehypeMermaid, mermaidConfig],
			rehypePlantuml,
			rehypeDiagramPanZoom,
		],
		email: [rehypeEmailProtection, { method: "base64" }],
	});
}
