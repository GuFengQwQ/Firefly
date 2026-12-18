import { parse, stringify } from "yaml";
import type { Post } from "./client";

export const MAX_BODY: number = 1024 ** 2;

export function emptyPost(): Post {
	return {
		id: 0,
		title: "",
		slug: "",
		published: "",
		updated: "",
		description: "",
		image: "",
		body: "",
		tags: [],
		category: "",
		series: "",
		draft: true,
		pinned: false,
	};
}

export function parseTags(text: string): string[] {
	return [
		...new Set(
			text
				.split(/[,，]/)
				.map((s) => s.trim())
				.filter(Boolean),
		),
	];
}

export function readMarkdown(
	name: string,
	raw: string,
): { post: Post; ignored: string[] } {
	const text = raw.replace(/^\uFEFF/, "").replace(/\r\n?/g, "\n");
	const match = /^---[ \t]*\n([\s\S]*?)^---[ \t]*(?:\n|$)/m.exec(text);
	if (/^---[ \t]*\n/.test(text) && !match)
		throw new Error("请用单独一行 --- 结束 YAML 头部。");
	const header = match?.index === 0 ? match : null;
	const meta = header ? (parse(header[1], { maxAliasCount: 0 }) ?? {}) : {};
	if (typeof meta !== "object" || Array.isArray(meta))
		throw new Error("YAML 头部应是键值对。");
	if (meta.password != null && meta.password !== "")
		throw new Error("这篇文章设有密码。为避免内容外泄，暂不导入加密文章。");

	const textField = (key: string) => {
		const value = meta[key];
		return typeof value === "string" || typeof value === "number"
			? String(value).trim()
			: "";
	};
	const body = text.slice(header?.[0].length ?? 0);
	if (new TextEncoder().encode(body).length > MAX_BODY)
		throw new Error("Markdown 正文不能超过 1 MiB。");
	const filename = name.replace(/\.(?:markdown|md)$/i, "");
	const image = textField("image");
	const published = textField("published");
	if (published && Number.isNaN(Date.parse(published)))
		throw new Error("发布日期无效，请使用 YYYY-MM-DD 或 ISO 日期。");
	const ignored = Object.keys(meta).filter(
		(key) => !Object.hasOwn(emptyPost(), key) && key !== "seriesOrder",
	);
	const post: Post = {
		...emptyPost(),
		body,
		title: textField("title") || body.match(/^#\s+([^\n]+)/m)?.[1] || filename,
		slug:
			textField("slug") ||
			(/^[\p{L}\p{N}_-]+$/u.test(filename) ? filename : ""),
		description: textField("description"),
		published,
		category: textField("category"),
		series: textField("series"),
		seriesOrder:
			typeof meta.seriesOrder === "number" ? meta.seriesOrder : undefined,
		image,
		tags: Array.isArray(meta.tags)
			? meta.tags.map(String)
			: parseTags(textField("tags")),
		pinned: meta.pinned === true,
	};
	return { post, ignored };
}

export function exportMarkdown(post: Post): string {
	const { id: _id, body, ...frontmatter } = post;
	const data = Object.fromEntries(
		Object.entries(frontmatter).filter(
			([, value]) => value !== "" && value != null,
		),
	);
	if (!data.published) data.published = new Date().toISOString();
	return `---\n${stringify(data, { lineWidth: 0 })}---\n${body}`;
}

export function downloadMarkdown(post: Post): void {
	const url = URL.createObjectURL(
		new Blob([exportMarkdown(post)], {
			type: "text/markdown;charset=utf-8",
		}),
	);
	const link = document.createElement("a");
	link.href = url;
	link.download =
		(post.slug || post.title || "article").replace(/[\\/:*?"<>|]/g, "-") +
		".md";
	link.click();
	window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
