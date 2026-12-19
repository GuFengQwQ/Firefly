import type { DatabaseSync } from "node:sqlite";
import { fromHtml } from "hast-util-from-html";
import rehypeRaw from "rehype-raw";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";
import { EXIT, SKIP, visit } from "unist-util-visit";
import {
	blogOrigin,
	blogUrl,
	consoleOrigin,
} from "../src/components/studio/urls.ts";
import { postPath, slugPattern } from "../src/utils/post-path.ts";

type Reference = { label: string; url?: string };
type Match = (value: unknown, base?: string) => boolean;

// Drafts don't have rendered HTML. Resolve reference links and raw HTML
// without starting the publishing worker or fetching any external resources.
const markdown = unified()
	.use(remarkParse)
	.use(remarkGfm)
	.use(remarkMath)
	.use(remarkRehype, { allowDangerousHtml: true })
	.use(rehypeRaw);

function record(raw: unknown): Record<string, unknown> {
	if (typeof raw !== "string") return {};
	try {
		const value = JSON.parse(raw);
		if (value && typeof value === "object") return value;
	} catch {
		// A legacy row may lack valid metadata. Its body can still be checked.
	}
	return {};
}

function matcher(paths: Set<string>): Match {
	const origins = new Set([blogOrigin, consoleOrigin]);
	for (const configured of [
		process.env.FIREFLY_ORIGIN,
		process.env.CONSOLE_ORIGIN,
	])
		if (configured && URL.canParse(configured))
			origins.add(new URL(configured).origin);
	return (value, base = blogOrigin) => {
		if (typeof value !== "string" || !value || !URL.canParse(value, base))
			return false;
		const url = new URL(value, base);
		if (!origins.has(url.origin) || url.username || url.password) return false;
		try {
			return paths.has(decodeURI(url.pathname));
		} catch {
			return false;
		}
	};
}

function articleUses(
	source: string,
	html: unknown,
	base: string,
	matches: Match,
) {
	const tree =
		typeof html === "string" && html
			? fromHtml(html, { fragment: true })
			: markdown.runSync(markdown.parse(source));
	let found = false;
	visit(tree, (node, _index, parent) => {
		if (node.type === "text") {
			if (parent?.type === "element" && parent.tagName === "a") return;
			if (textUses(node.value, matches)) {
				found = true;
				return EXIT;
			}
		}
		if (node.type !== "element") return;
		if (/^(?:pre|code|script|style|template)$/.test(node.tagName)) return SKIP;
		const { src, href, poster } = node.properties;
		if (matches(src, base) || matches(href, base) || matches(poster, base)) {
			found = true;
			return EXIT;
		}
	});
	return found;
}

// Public comments and notices are plain text. Take complete URL tokens so
// another site's /uploads/... and links in its query string don't match.
function textUses(value: unknown, matches: Match) {
	if (typeof value !== "string") return false;
	const urls =
		/(?:^|[\s"'(<[：:（【，、])((?:https?:\/\/|\/)[^\s<>"'()[\]（），。；！【】、]+)/giu;
	for (const match of value.matchAll(urls))
		if (matches(match[1].replace(/[.,;!]+$/, ""))) return true;
	return false;
}

export function mediaReferences(db: DatabaseSync, url: string): Reference[] {
	const target = /^\/uploads\/([a-zA-Z0-9_-]+)\.(bin|(?:thumb\.)?webp)$/.exec(
		url,
	);
	if (!target) return [];
	const [, id, extension] = target;
	const matches = matcher(
		new Set(
			extension === "bin"
				? [url]
				: [`/uploads/${id}.webp`, `/uploads/${id}.thumb.webp`],
		),
	);
	const result: Reference[] = [];
	const has = db.prepare(
		"SELECT 1 FROM sqlite_master WHERE type='table' AND name=?",
	);
	const column = db.prepare("SELECT 1 FROM pragma_table_info(?) WHERE name=?");
	const posts = has.get("posts");
	const hasSlug = posts && column.get("posts", "slug");

	// Filter in SQLite before parsing. Only current documents can reference a
	// live file. Historical revisions are not displayed on the site.
	if (posts) {
		// Small installations can have just body and draft. Keep partial
		// records identifiable, but never invent a page URL for them.
		const fields = [
			column.get("posts", "id") ? "id" : "rowid AS id",
			"draft",
			"body",
		];
		const filters = ["instr(body,$id)"];
		if (hasSlug) fields.push("slug");
		if (column.get("posts", "meta")) {
			fields.push("meta");
			filters.push("instr(meta,$id)");
		}
		if (column.get("posts", "rendered")) {
			fields.push("rendered");
			filters.push("(draft=0 AND instr(rendered,$id))");
		}
		const rows = db.prepare(
			`SELECT ${fields.join(",")} FROM posts WHERE ${filters.join(" OR ")} ORDER BY draft,id`,
		);
		for (const row of rows.iterate({ $id: id })) {
			const meta = record(row.meta);
			const slug = String(row.slug ?? "");
			const assetRoot =
				typeof meta.assetRoot === "string" && slugPattern.test(meta.assetRoot)
					? meta.assetRoot
					: slug;
			const html = row.draft ? null : record(row.rendered).html;
			const source = String(row.body);
			const cover = matches(meta.image);
			const body =
				(typeof html === "string" && html ? html : source).includes(id) &&
				articleUses(source, html, blogUrl(postPath(assetRoot)), matches);
			if (!body && !cover) continue;
			const where = body && cover ? "正文和封面" : body ? "正文" : "封面";
			const draft = Boolean(row.draft);
			const label = `${draft ? "草稿" : "文章"} #${row.id}（${where}）`;
			if (!slugPattern.test(slug)) result.push({ label });
			else
				result.push({
					label,
					url: draft
						? `${consoleOrigin}/#editor/${row.id}`
						: blogUrl(postPath(slug)),
				});
		}
	}

	const settings = has.get("settings")
		? record(db.prepare("SELECT value FROM settings WHERE id=1").get()?.value)
		: {};
	const settingsUrl = `${consoleOrigin}/#settings`;
	for (const [key, label] of Object.entries({
		avatar: "个人头像",
		desktopWallpaper: "桌面端壁纸",
		mobileWallpaper: "移动端壁纸",
		announcementLink: "公告链接",
		licenseUrl: "协议链接",
	})) {
		const value = settings[key];
		if (
			typeof value === "string" &&
			value.split(/\r?\n/).some((item) => matches(item.trim()))
		)
			result.push({ label: `站点设置 · ${label}`, url: settingsUrl });
	}
	if (textUses(settings.announcementContent, matches))
		result.push({ label: "站点设置 · 公告内容", url: settingsUrl });
	if (has.get("studio_display")) {
		const display = record(
			db.prepare("SELECT value FROM studio_display WHERE id=1").get()?.value,
		);
		if (matches(display.wallpaper))
			result.push({ label: "后台外观 · 背景壁纸", url: settingsUrl });
	}

	const friendsEnabled = settings.friendsEnabled !== false;
	if (has.get("friends")) {
		const rows = db.prepare(
			"SELECT id,enabled,imgurl,siteurl FROM friends WHERE instr(imgurl,$id) OR instr(siteurl,$id) ORDER BY id",
		);
		for (const row of rows.iterate({ $id: id })) {
			const avatar = matches(row.imgurl);
			if (!avatar && !matches(row.siteurl)) continue;
			const label = `友链 #${row.id}（${avatar ? "头像" : "站点链接"}）`;
			result.push(
				row.enabled && friendsEnabled
					? { label, url: blogUrl("/friends/") }
					: { label: `${label} · 未展示` },
			);
		}
	}

	if (has.get("comments")) {
		const rows = column.get("comments", "friend")
			? db.prepare(
					"SELECT id,status,path,body,friend FROM comments WHERE instr(body,$id) OR instr(friend,$id) ORDER BY id",
				)
			: db.prepare(
					"SELECT id,status,path,body FROM comments WHERE instr(body,$id) ORDER BY id",
				);
		const published =
			hasSlug && db.prepare("SELECT 1 FROM posts WHERE draft=0 AND slug=?");
		// LocalComments initially loads the newest 20 items. Older anchors
		// do not exist until a visitor manually loads more comments.
		const offPage = db.prepare(
			"SELECT 1 FROM comments WHERE path=? AND status='visible' AND id>? LIMIT 1 OFFSET 19",
		);
		for (const row of rows.iterate({ $id: id })) {
			const friend = record(row.friend);
			if (
				!textUses(row.body, matches) &&
				!matches(friend.imgurl) &&
				!matches(friend.siteurl)
			)
				continue;
			const path = String(row.path);
			const slug = /^\/posts\/(.+)\/$/.exec(path)?.[1];
			const visible =
				row.status === "visible" &&
				((path === "/friends/" &&
					friendsEnabled &&
					settings.friendsComments !== false) ||
					(path === "/guestbook/" && settings.guestbookEnabled === true) ||
					(slug && slugPattern.test(slug) && published?.get(slug)));
			const label = `评论 #${row.id}`;
			result.push(
				visible && !offPage.get(path, row.id)
					? { label, url: blogUrl(`${path}#comment-${row.id}`) }
					: { label: `评论管理 · ${label}` },
			);
		}
	}
	return result;
}
