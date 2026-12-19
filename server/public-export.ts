import { lstatSync } from "node:fs";
import { join } from "node:path";
import type { DatabaseSync } from "node:sqlite";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { SKIP, visit } from "unist-util-visit";
import { exportMarkdown } from "../src/components/studio/editor-files.ts";
import { blogOrigin } from "../src/components/studio/urls.ts";
import { galleryConfig } from "../src/config/galleryConfig.ts";
import type { GalleryAlbum } from "../src/types/galleryConfig.ts";
import { postPath, slugPattern } from "../src/utils/post-path.ts";
import type { StudioContext } from "./context.ts";

export interface PublicExport {
	version: 1;
	posts: { slug: string; markdown: string }[];
	images: string[];
}

const parser = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkMath)
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(rehypeRaw);

const protectedAlbums = new Set(
	galleryConfig.albums
		.filter((album: GalleryAlbum) => album.password)
		.map((album: GalleryAlbum) => album.id),
);
const reserved =
	/名片|潜能|^(?:studio|endfield|arknights|game|明日方舟|终末地|游戏|private|encrypted|friends$|ui$|firefly-2026$|avatar$|logo$|effects$|favicon$|(?:mobile|desktop)(?:wallpaper)?$)/i;
const upload = /^([a-f\d]{8}-(?:[a-f\d]{4}-){3}[a-f\d]{12})\.webp$/;

function safePart(part: string) {
	return (
		!!part &&
		part.trim() === part &&
		Buffer.byteLength(part) <= 255 &&
		!reserved.test(part.normalize("NFKC")) &&
		!protectedAlbums.has(part) &&
		!/^\.|[. ]$|[\\/:*?"<>|%#\p{C}]|^(?:con|prn|aux|nul|com\d|lpt\d)(?:\.|$)/iu.test(
			part,
		)
	);
}

function imagePath(value: string, base: URL) {
	if (!value || value.includes("\\") || !URL.canParse(value, base)) return;
	const url = new URL(value, base);
	if (url.origin !== base.origin && url.origin !== blogOrigin) return;
	if (url.username || url.password) return;
	try {
		const parts = url.pathname.slice(1).split("/").map(decodeURIComponent);
		if (
			parts.every(safePart) &&
			/\.(?:avif|gif|jpe?g|png|webp)$/i.test(parts.at(-1) ?? "")
		)
			return parts;
	} catch {
		// Invalid percent encoding is never a local file name.
	}
}

// Check only explicitly referenced paths. Don't enumerate the media library
// or follow symbolic links from a publicly named folder into another tree.
function file(root: string, parts: string[]) {
	let path = root;
	for (const [index, part] of parts.entries()) {
		path = join(path, part);
		const entry = lstatSync(path, { throwIfNoEntry: false });
		if (index === parts.length - 1) return entry?.isFile() ?? false;
		if (!entry?.isDirectory()) return false;
	}
	return false;
}

function imageIndex(db: DatabaseSync, dataDir: string, root: string) {
	const has = db.prepare(
		"SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",
	);
	const hidden =
		has.get("media_private") &&
		db.prepare("SELECT 1 FROM media_private WHERE id=?");
	const media =
		has.get("media") &&
		db.prepare("SELECT folder FROM media WHERE id=? AND kind='images'");
	const images = new Set<string>();
	function available(parts: string[]) {
		const [route, name, leaf] = parts;
		if (
			route === "gallery" &&
			parts.length === 3 &&
			/^[\p{L}\p{N}_-][\p{L}\p{N} _-]{0,39}$/u.test(name)
		)
			return (
				file(root, ["public", ...parts]) ||
				file(root, ["dist", "client", ...parts]) ||
				(name === "SegTree" &&
					/^image(?:-[1-3])?\.webp$/.test(leaf) &&
					file(dataDir, ["post-assets", leaf]))
			);
		if (parts.length !== 2) return false;
		if (route === "post-assets") return file(dataDir, parts);
		const id = route === "uploads" && upload.exec(name)?.[1];
		if (!id || hidden?.get(id)) return false;
		const folder = media?.get(id)?.folder;
		if (!media) return file(dataDir, parts);
		if (typeof folder !== "string") return false;
		const folders = folder.split("/");
		return (
			folders.every(safePart) &&
			(file(dataDir, parts) ||
				file(dataDir, ["uploads", "images", ...folders, name]))
		);
	}
	function add(value: string, base: URL) {
		const parts = imagePath(value, base);
		if (!parts) return;
		const path = `/${parts.map(encodeURIComponent).join("/")}`;
		if (path.length <= 2048 && !images.has(path) && available(parts))
			images.add(path);
	}
	return { images, add };
}

// Preserve source formatting and literal examples in code fences. Only strip
// the source ranges of private notes, hidden markup and unused definitions.
function publicBody(source: string, picture: (value: string) => void) {
	const tree = parser.parse(source);
	const html = parser.runSync(tree);
	const removed: [number, number][] = [];
	const visibleLinks = new Set<number>();
	function omit(position?: {
		start: { offset?: number };
		end: { offset?: number };
	}) {
		if (position?.start.offset != null && position.end.offset != null)
			removed.push([position.start.offset, position.end.offset]);
	}
	visit(html, (node) => {
		if (node.type === "comment") omit(node.position);
		if (node.type !== "element") return;
		const p = node.properties;
		if (
			/^(?:script|style|template|iframe|object|embed|noscript|form|input|meta|link|base|head|title)$/i.test(
				node.tagName,
			) ||
			p.hidden ||
			p.ariaHidden === "true" ||
			/(?:display\s*:\s*none|visibility\s*:\s*hidden|opacity\s*:\s*0\b)/i.test(
				String(p.style),
			)
		) {
			omit(node.position);
			return SKIP;
		}
		if (
			(node.tagName === "a" || node.tagName === "img") &&
			node.position?.start.offset != null
		)
			visibleLinks.add(node.position.start.offset);
		if (node.tagName === "img" && typeof p.src === "string") picture(p.src);
		if (node.tagName === "a" && typeof p.href === "string") picture(p.href);
	});
	const used = new Set<string>();
	const footnotes = new Set<string>();
	visit(tree, (node) => {
		if (!visibleLinks.has(node.position?.start.offset ?? -1)) return;
		if (node.type === "footnoteReference") footnotes.add(node.identifier);
		if (node.type === "linkReference" || node.type === "imageReference")
			used.add(node.identifier);
	});
	visit(tree, (node) => {
		if (
			(node.type === "definition" && !used.delete(node.identifier)) ||
			(node.type === "footnoteDefinition" && !footnotes.delete(node.identifier))
		)
			omit(node.position);
	});
	let result = "";
	let offset = 0;
	for (const [start, end] of removed.sort(([a], [b]) => a - b)) {
		if (start > offset) result += source.slice(offset, start);
		offset = Math.max(offset, end);
	}
	return result + source.slice(offset);
}

export function publicExport(
	db: DatabaseSync,
	dataDir: string,
	root = process.cwd(),
): PublicExport {
	const { add, images } = imageIndex(db, dataDir, root);
	const posts: PublicExport["posts"] = [];
	const origin = process.env.FIREFLY_ORIGIN || blogOrigin;
	const rows = db.prepare(
		"SELECT slug,title,published,updated,pinned,body,meta FROM posts WHERE draft=0 ORDER BY slug COLLATE BINARY",
	);
	for (const row of rows.iterate()) {
		const slug = String(row.slug);
		if (!slugPattern.test(slug) || slug.length > 180) continue;
		const meta = JSON.parse(String(row.meta)) as Record<string, unknown>;
		if (!meta || meta.password || meta.private || meta.hidden) continue;
		const text = (key: string) =>
			typeof meta[key] === "string" ? meta[key] : "";
		const base = new URL(postPath(text("assetRoot") || slug), origin);
		const image = text("image");
		add(image, base);
		const body = publicBody(String(row.body), (value) => add(value, base));
		// Never spread SQLite metadata into a public file. The attachment root,
		// internal IDs and future admin-only fields do not belong in YAML.
		const markdown = exportMarkdown({
			id: 0,
			slug,
			body,
			title: String(row.title),
			published: String(row.published),
			updated: String(row.updated),
			pinned: Boolean(row.pinned),
			draft: false,
			description: text("description"),
			category: text("category"),
			image,
			series: text("series"),
			seriesOrder:
				typeof meta.seriesOrder === "number" ? meta.seriesOrder : undefined,
			tags: Array.isArray(meta.tags)
				? meta.tags.filter((tag): tag is string => typeof tag === "string")
				: [],
		});
		posts.push({ slug, markdown });
	}
	return { version: 1, posts, images: [...images].sort() };
}

export function installPublicExport({ app, db, dataDir }: StudioContext): void {
	// Reuse the parsed output until either this connection or another writer
	// changes the database. In particular, unpublishing invalidates it at once.
	const revision = db.prepare(
		"SELECT total_changes() AS local, data_version AS external FROM pragma_data_version",
	);
	let cache: { key: string; payload: PublicExport } | undefined;
	app.get("/api/public/export", (_req, res) => {
		const key = JSON.stringify(revision.get());
		if (cache?.key !== key) cache = { key, payload: publicExport(db, dataDir) };
		res.set("Cache-Control", "no-store").json(cache.payload);
	});
}
