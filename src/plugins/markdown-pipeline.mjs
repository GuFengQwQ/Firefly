import { pluginCollapsibleSections } from "@expressive-code/plugin-collapsible-sections";
import { pluginLineNumbers } from "@expressive-code/plugin-line-numbers";
import { pluginLanguageLogo } from "ec-lang-logo"; /* Language Logo */
import { pluginCollapsible } from "expressive-code-collapsible"; /* Collapsible */
import { pluginLanguageBadge } from "expressive-code-language-badge"; /* Language Badge */
import "katex/dist/contrib/mhchem.mjs"; // 加载 mhchem 扩展
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeCallouts from "rehype-callouts";
import rehypeCodeGroup from "rehype-code-group"; /* Tab 代码块 */
import { fullEmojiResolver } from "rehype-code-group/emoji";
import remarkPackageManagers from "rehype-code-group/package-managers";
import remarkCodeGroup from "rehype-code-group/remark";
import rehypeComponents from "rehype-components"; /* Render the custom directive content */
import rehypeKatex from "rehype-katex";
import rehypeSlug from "rehype-slug";
import remarkAdmonitionToBlockquoteCallout from "remark-admonition-to-blockquote-callout";
import remarkDirective from "remark-directive"; /* Handle directives */
import remarkMath from "remark-math";
import remarkSectionize from "remark-sectionize";
import {
	expressiveCodeConfig,
	mermaidConfig,
	plantumlConfig,
	siteConfig,
} from "../config";
import I18nKey from "../i18n/i18nKey";
import { i18n } from "../i18n/translation";
import { GithubCardComponent } from "./rehype-component-github-card.mjs";
import { rehypeDiagramPanZoom } from "./rehype-diagram-panzoom.mjs";
import rehypeEmailProtection from "./rehype-email-protection.mjs";
import rehypeExternalLinks from "./rehype-external-links.mjs";
import rehypeFigure from "./rehype-figure.mjs";
import rehypeImageReferrerPolicy from "./rehype-image-referrerpolicy.mjs";
import { rehypeMermaid } from "./rehype-mermaid.mjs";
import { rehypePlantuml } from "./rehype-plantuml.mjs";
import { parseDirectiveNode } from "./remark-directive-rehype.js";
import { remarkExcerpt } from "./remark-excerpt.js";
import { remarkImageGrid } from "./remark-image-grid.js";
import { remarkMermaid } from "./remark-mermaid.js";
import { remarkPlantuml } from "./remark-plantuml.js";
import { remarkReadingTime } from "./remark-reading-time.mjs";
import { remarkWikiLink } from "./remark-wiki-link.js";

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

/**
 * @returns {Required<Pick<import("@astrojs/markdown-remark").AstroMarkdownOptions, "remarkPlugins" | "rehypePlugins">>}
 */
export function markdownOptions({ studio = false } = {}) {
	const { theme, enablePythonMarkdownAdmonitions } =
		siteConfig.post.rehypeCallouts;
	// The selected GitHub stylesheet only ships five colors. Map the
	// remaining Firefly directive names to their closest built-in color.
	const aliases =
		studio && theme === "github"
			? {
					note: ["info", "quote", "cite", "abstract", "summary", "tldr"],
					tip: ["success", "check", "done", "question", "help", "faq"],
					important: ["example", "todo"],
					warning: ["attention", "missing"],
					caution: ["failure", "fail", "danger", "error", "bug"],
				}
			: {};
	return {
		remarkPlugins: [
			...(studio || enablePythonMarkdownAdmonitions !== false
				? [remarkAdmonitionToBlockquoteCallout]
				: []),
			remarkPackageManagers,
			remarkCodeGroup,
			remarkMath,
			remarkReadingTime,
			remarkWikiLink,
			remarkImageGrid,
			remarkExcerpt,
			remarkDirective,
			remarkSectionize,
			parseDirectiveNode,
			remarkMermaid,
			[remarkPlantuml, plantumlConfig],
		],
		rehypePlugins: [
			rehypeKatex,
			[rehypeCallouts, { theme, aliases }],
			rehypeSlug,
			[rehypeCodeGroup, { assets: "none", labelResolver: fullEmojiResolver }],
			[rehypeMermaid, mermaidConfig],
			rehypePlantuml,
			rehypeDiagramPanZoom,
			rehypeFigure,
			[
				rehypeImageReferrerPolicy,
				{ domains: siteConfig.imageOptimization?.noReferrerDomains || [] },
			],
			[rehypeExternalLinks, { siteUrl: siteConfig.site_url }],
			[rehypeEmailProtection, { method: "base64" }], // 邮箱保护插件，支持 'base64' 或 'rot13'
			[
				rehypeComponents,
				{
					components: {
						github: GithubCardComponent,
					},
				},
			],
			[
				rehypeAutolinkHeadings,
				{
					behavior: "append",
					properties: {
						className: ["anchor"],
					},
					content: {
						type: "element",
						tagName: "span",
						properties: {
							className: ["anchor-icon"],
							"data-pagefind-ignore": true,
						},
						children: [
							{
								type: "text",
								value: "#",
							},
						],
					},
				},
			],
		],
	};
}
