import { createMarkdownProcessor } from "@astrojs/markdown-remark";
import rehypeExpressiveCode from "rehype-expressive-code";
import rehypeRaw from "rehype-raw";
import rehypeSanitize from "rehype-sanitize";
import {
	codeOptions,
	markdownOptions,
} from "../src/plugins/markdown-pipeline.mjs";
import {
	prepare,
	resolveAttachments,
	schema,
	wikiIndex,
} from "../src/plugins/studio-markdown.ts";
import type { MarkdownJob, RenderedMarkdown } from "./markdown.ts";

const options = markdownOptions({ studio: true });
const processor = await createMarkdownProcessor({
	...options,
	syntaxHighlight: false,
	rehypePlugins: [
		prepare,
		rehypeRaw,
		[rehypeSanitize, schema],
		resolveAttachments,
		...options.rehypePlugins,
		[rehypeExpressiveCode, codeOptions()],
	],
});

async function render({
	source,
	slug,
	posts,
	assetRoot,
}: MarkdownJob): Promise<RenderedMarkdown> {
	const { code: html, metadata } = await processor.render(source, {
		frontmatter: { slug, assetRoot, studioPosts: posts && wikiIndex(posts) },
	});
	const { words, minutes, excerpt } = metadata.frontmatter;
	return { html, headings: metadata.headings, words, minutes, excerpt };
}

process.on("disconnect", () => process.exit(0));
process.on("message", async (job: MarkdownJob) => {
	try {
		process.send?.(await render(job));
	} catch (error) {
		const reason = error instanceof Error ? error.message : "无法解析 Markdown";
		process.send?.({ error: reason.slice(0, 500) });
	}
});
