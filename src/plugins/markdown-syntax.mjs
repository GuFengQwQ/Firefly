import rehypeAutolinkHeadings from "rehype-autolink-headings";
import rehypeCallouts from "rehype-callouts";
import remarkPackageManagers from "rehype-code-group/package-managers";
import remarkCodeGroup from "rehype-code-group/remark";
import rehypeComponents from "rehype-components"; /* Render the custom directive content */
import rehypeSlug from "rehype-slug";
import remarkAdmonitionToBlockquoteCallout from "remark-admonition-to-blockquote-callout";
import remarkDirective from "remark-directive"; /* Handle directives */
import remarkMath from "remark-math";
import remarkSectionize from "remark-sectionize";
import { siteConfig } from "../config/siteConfig";
import { GithubCardComponent } from "./rehype-component-github-card.mjs";
import rehypeExternalLinks from "./rehype-external-links.mjs";
import rehypeFigure from "./rehype-figure.mjs";
import rehypeImageReferrerPolicy from "./rehype-image-referrerpolicy.mjs";
import { parseDirectiveNode } from "./remark-directive-rehype.js";
import { remarkImageGrid } from "./remark-image-grid.js";
import { remarkWikiLink } from "./remark-wiki-link.js";

/**
 * @returns {Required<Pick<import("@astrojs/markdown-remark").AstroMarkdownOptions, "remarkPlugins" | "rehypePlugins">>}
 */
export function markdownSyntax({
	studio,
	readingTime,
	excerpt,
	wiki = remarkWikiLink,
	math,
	groups,
	diagramMarkers = [],
	diagramRenderers = [],
	email,
}) {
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
			...(readingTime ? [readingTime] : []),
			wiki,
			remarkImageGrid,
			...(excerpt ? [excerpt] : []),
			remarkDirective,
			remarkSectionize,
			parseDirectiveNode,
			...diagramMarkers,
		],
		rehypePlugins: [
			math,
			[rehypeCallouts, { theme, aliases }],
			rehypeSlug,
			groups,
			...diagramRenderers,
			rehypeFigure,
			[
				rehypeImageReferrerPolicy,
				{ domains: siteConfig.imageOptimization?.noReferrerDomains || [] },
			],
			[rehypeExternalLinks, { siteUrl: siteConfig.site_url }],
			...(email ? [email] : []),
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
