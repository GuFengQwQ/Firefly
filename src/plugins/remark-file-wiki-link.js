/**
 * remark-wiki-link — Obsidian 风格 Wiki Link 插件
 * @author CuteLeaf <xiaye@msn.com>
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import matter from "gray-matter";
import { remarkWikiLink } from "./remark-wiki-link.js";

const POSTS_DIR = fileURLToPath(new URL("../content/posts/", import.meta.url));
const MARKDOWN_EXTENSION = /\.(?:md|mdx|markdown)$/i;
const frontmatterCache = new Map();

/**
 * 由文章文件的绝对路径反推 content path。
 */
function toContentPath(filePath) {
	return path
		.relative(POSTS_DIR, filePath)
		.replaceAll("\\", "/")
		.replace(MARKDOWN_EXTENSION, "");
}

function readMetaFile(filePath) {
	let stats;
	try {
		stats = statSync(filePath);
	} catch {
		return null;
	}
	if (!stats.isFile()) {
		return null;
	}

	const cached = frontmatterCache.get(filePath);
	if (cached && cached.mtimeMs === stats.mtimeMs) {
		return cached.meta;
	}

	let data;
	try {
		data = matter(readFileSync(filePath, "utf8")).data ?? {};
	} catch {
		return null;
	}

	const meta = { filePath, data, contentPath: toContentPath(filePath) };
	frontmatterCache.set(filePath, { mtimeMs: stats.mtimeMs, meta });
	return meta;
}

function collectPostMetas() {
	const metas = [];
	const stack = [POSTS_DIR];

	while (stack.length > 0) {
		const dir = stack.pop();
		let entries;
		try {
			entries = readdirSync(dir, { withFileTypes: true });
		} catch {
			// 目录读不到就跳过；注意这里只包住 readdirSync，
			// 避免把下面的逻辑错误一起吞掉
			continue;
		}

		for (const entry of entries) {
			const fullPath = path.join(dir, entry.name);
			if (entry.isDirectory()) {
				stack.push(fullPath);
				continue;
			}
			if (!MARKDOWN_EXTENSION.test(entry.name)) {
				continue;
			}
			const meta = readMetaFile(fullPath);
			if (meta) {
				metas.push(meta);
			}
		}
	}

	return metas;
}

function findMetaBySlug(metas, target) {
	return (
		metas.find(
			(meta) =>
				typeof meta.data.slug === "string" && meta.data.slug.trim() === target,
		) ?? null
	);
}

/**
 * 按裸文件名匹配，兼容 Obsidian「尽可能简短的形式」链接格式。
 * 只在全站唯一时接受，重名时要求写出更长的路径。
 */
function findMetaByBaseName(metas, target) {
	if (target.includes("/")) {
		return null;
	}

	const matches = metas.filter(
		(meta) =>
			path.basename(meta.filePath).replace(MARKDOWN_EXTENSION, "") === target,
	);

	if (matches.length === 1) {
		return matches[0];
	}
	if (matches.length > 1) {
		console.warn(
			`[remark-wiki-link] "[[${target}]]" 匹配到多个同名文件，已跳过：${matches
				.map((meta) => toContentPath(meta.filePath))
				.join(", ")}。请改写为更长的路径。`,
		);
	}

	return null;
}

function readPostMeta(contentPath) {
	const metas = collectPostMetas();

	// 1. frontmatter slug —— 它就是 Astro 的 entry.id，优先级最高
	const bySlug = findMetaBySlug(metas, contentPath);
	if (bySlug) {
		return bySlug;
	}

	// 2. 文件路径精确匹配
	const candidates = [
		`${contentPath}.md`,
		`${contentPath}.mdx`,
		`${contentPath}.markdown`,
		`${contentPath}/index.md`,
		`${contentPath}/index.mdx`,
	];

	for (const candidate of candidates) {
		const meta = readMetaFile(path.join(POSTS_DIR, candidate));
		if (meta) {
			return meta;
		}
	}

	// 3. 裸文件名兜底
	return findMetaByBaseName(metas, contentPath);
}

function localCover(meta, image, currentDir) {
	if (!currentDir) return null;
	const absolutePath = path.resolve(path.dirname(meta.filePath), image);
	try {
		if (!statSync(absolutePath).isFile()) {
			return null;
		}
	} catch {
		return null;
	}

	const relativePath = path
		.relative(currentDir, absolutePath)
		.replaceAll("\\", "/");
	const coverUrl = relativePath.startsWith(".")
		? relativePath
		: `./${relativePath}`;

	// 走 Astro 图片管线，width:640 生成小尺寸缩略图
	return {
		type: "image",
		url: coverUrl,
		alt: "",
		data: { hProperties: { width: 480 } },
	};
}

// Keep filesystem and frontmatter parsing out of the browser preview bundle.
export function remarkFileWikiLink() {
	return remarkWikiLink({
		readPostMeta,
		localCover: (meta, image, file) =>
			localCover(meta, image, file?.path ? path.dirname(file.path) : null),
	});
}
