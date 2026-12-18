import { copyFile, mkdir, readdir, readFile } from "node:fs/promises";
import { join } from "node:path";
import type { DatabaseSync, SQLOutputValue } from "node:sqlite";
import express from "express";
import { slug as githubSlug } from "github-slugger";
import { parse } from "yaml";
import type { Post } from "../src/components/studio/client.ts";
import { postPath, slugPattern } from "../src/utils/post-path.ts";
import { HttpError, type StudioContext } from "./context.ts";
import { renderMarkdown } from "./markdown.ts";
import { installSeries } from "./series.ts";

type Rendered = Awaited<ReturnType<typeof renderMarkdown>>;
type Published = Post & Pick<Rendered, "words" | "minutes" | "excerpt">;
type Input = Record<string, unknown>;
const columns = "id,slug,title,published,updated,draft,pinned,meta,body";

function checkInput(value: unknown): asserts value is Input {
	if (!value || typeof value !== "object" || Array.isArray(value))
		throw new HttpError(400, "请提交文章数据");
}

function text(value: unknown, name: string, max: number) {
	if (value === undefined) return "";
	if (typeof value !== "string" || value.length > max || value.includes("\0"))
		throw new HttpError(400, `${name}必须是长度不超过 ${max} 的文本`);
	return value.trim();
}

function validateSlug(value: unknown) {
	const slug = text(value, "路径", 180);
	if (!slugPattern.test(slug))
		throw new HttpError(400, "路径仅支持文字、数字、连字符、下划线和分层斜杠");
	return slug;
}

function markdown(value: unknown) {
	if (typeof value !== "string" || value.includes("\0"))
		throw new HttpError(400, "请提供 Markdown 正文");
	if (Buffer.byteLength(value) > 1024 * 1024)
		throw new HttpError(413, "Markdown 正文不能超过 1 MiB");
	return value;
}

function date(value: unknown) {
	if (value === undefined || value === "") return new Date().toISOString();
	if (
		typeof value !== "string" ||
		!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2}(?:\.\d{1,3})?)?(?:Z|[+-]\d{2}:?\d{2})?)?$/.test(
			value,
		) ||
		!Number.isFinite(Date.parse(value)) ||
		new Date(value.slice(0, 10)).toISOString().slice(0, 10) !==
			value.slice(0, 10)
	)
		throw new HttpError(400, "发布日期无效");
	return new Date(value).toISOString();
}

function normalize(input: Input, previous?: Post): Omit<Post, "id"> {
	const data: Input = { ...previous, ...input };
	const title = text(data.title, "标题", 200);
	if (!title) throw new HttpError(400, "请填写标题");
	if (data.password) throw new HttpError(400, "暂不支持加密文章，请勿直接公开");
	const slug = validateSlug(
		text(data.slug, "路径", 180) ||
			previous?.slug ||
			githubSlug(title)
				.replace(/[^\p{L}\p{N}_-]/gu, "")
				.slice(0, 160) ||
			`post-${Date.now()}`,
	);
	const body = markdown(data.body);
	const { draft = true, pinned = false, tags = [] } = data;
	if (typeof draft !== "boolean" || typeof pinned !== "boolean")
		throw new HttpError(400, "草稿和置顶状态必须是布尔值");
	if (!draft && !body.trim()) throw new HttpError(400, "发布前请填写正文");
	if (!Array.isArray(tags) || tags.length > 50)
		throw new HttpError(400, "最多设置 50 个标签");
	const image = text(data.image, "封面链接", 2048);
	if (
		image &&
		image !== "api" &&
		!(
			/^\/(?![\\/])/.test(image) ||
			(/^https?:\/\//i.test(image) && URL.canParse(image))
		)
	)
		throw new HttpError(400, "封面请使用站内绝对路径或 HTTP(S) 地址");
	const seriesOrder = data.seriesOrder ?? undefined;
	if (
		seriesOrder !== undefined &&
		(typeof seriesOrder !== "number" || !Number.isFinite(seriesOrder))
	)
		throw new HttpError(400, "系列序号必须是数字");
	return {
		slug,
		title,
		draft,
		pinned,
		image,
		body,
		description: text(data.description, "摘要", 4000),
		category: text(data.category ?? "", "分类", 100),
		tags: [
			...new Set(tags.map((tag) => text(tag, "标签", 100)).filter(Boolean)),
		],
		series: text(data.series, "系列", 100),
		seriesOrder,
		published: date(data.published),
		updated: new Date(
			Math.max(Date.now(), previous ? Date.parse(previous.updated) + 1 : 0),
		).toISOString(),
	};
}

function toPost(row: Record<string, SQLOutputValue>): Post {
	const { assetRoot: _root, ...meta } = JSON.parse(String(row.meta));
	return {
		...meta,
		id: Number(row.id),
		slug: String(row.slug),
		title: String(row.title),
		published: String(row.published),
		updated: String(row.updated),
		body: String(row.body),
		draft: Boolean(row.draft),
		pinned: Boolean(row.pinned),
	};
}

// Keep the Markdown file's directory independent of the current page route.
// This private value is only used to resolve relative images and downloads.
function attachmentRoot(db: DatabaseSync, slug: string) {
	const root = db
		.prepare(
			"SELECT json_extract(meta,'$.assetRoot') AS root FROM posts WHERE slug=?",
		)
		.get(slug)?.root;
	return typeof root === "string" ? root : slug;
}

// Both editor saves and moves run this in the same transaction as the post
// update. A detached discussion must never become part of another article.
function relocate(db: DatabaseSync, slug: string, previous?: Post) {
	if (slug === previous?.slug) return;
	if (db.prepare("SELECT 1 FROM posts WHERE slug=?").get(slug))
		throw new HttpError(409, "该文章路径已被占用，请更换路径");
	if (
		!db
			.prepare(
				"SELECT 1 FROM sqlite_master WHERE type='table' AND name='comments'",
			)
			.get()
	)
		return;
	if (db.prepare("SELECT 1 FROM comments WHERE path=?").get(postPath(slug)))
		throw new HttpError(409, "该路径保留了旧文章的评论，请更换路径");
	if (previous)
		db.prepare("UPDATE comments SET path=? WHERE path=?").run(
			postPath(slug),
			postPath(previous.slug),
		);
}

function write(
	db: DatabaseSync,
	post: Omit<Post, "id">,
	rendered: Rendered | null,
	previous?: Post,
) {
	const { slug, title, published, updated, draft, pinned, body, ...meta } =
		post;
	const assetRoot = previous && attachmentRoot(db, previous.slug);
	const values = [
		slug,
		title,
		published,
		updated,
		Number(draft),
		Number(pinned),
		JSON.stringify(
			assetRoot && assetRoot !== slug ? { ...meta, assetRoot } : meta,
		),
		body,
		rendered ? JSON.stringify(rendered) : null,
	];
	relocate(db, slug, previous);
	if (!previous) {
		const result = db
			.prepare(
				"INSERT INTO posts (slug,title,published,updated,draft,pinned,meta,body,rendered) VALUES (?,?,?,?,?,?,?,?,?)",
			)
			.run(...values);
		return Number(result.lastInsertRowid);
	}
	// A second save may have completed while Markdown was being rendered.
	const result = db
		.prepare(
			"UPDATE posts SET slug=?,title=?,published=?,updated=?,draft=?,pinned=?,meta=?,body=?,rendered=? WHERE id=? AND updated=?",
		)
		.run(...values, previous.id, previous.updated);
	if (!result.changes) throw conflict();
	remember(db, previous);
	return previous.id;
}

function remember(db: DatabaseSync, previous: Post) {
	// Store the source only. Restore by saving a snapshot as a new revision,
	// so a restore receives the same validation and re-rendering as any edit.
	db.prepare("INSERT INTO post_history(post_id,snapshot) VALUES (?,?)").run(
		previous.id,
		JSON.stringify(previous),
	);
	db.prepare(`DELETE FROM post_history WHERE id IN (
		SELECT id FROM post_history WHERE post_id=? ORDER BY id DESC LIMIT -1 OFFSET 15
	)`).run(previous.id);
}

function conflict() {
	return new HttpError(409, "文章已在别处修改或删除，请先备份当前内容并刷新");
}

function transaction<T>(db: DatabaseSync, work: () => T): T {
	db.exec("BEGIN IMMEDIATE");
	try {
		const result = work();
		db.exec("COMMIT");
		return result;
	} catch (error) {
		db.exec("ROLLBACK");
		throw error;
	}
}

// Once-only migration of the original repository article. Keep the same
// github-slugger URL as Astro's glob loader and copy only linked local assets.
async function initialize(db: DatabaseSync, assets: string) {
	if (
		db
			.prepare(
				"SELECT 1 FROM sqlite_master WHERE type='table' AND name='posts'",
			)
			.get()
	)
		return;
	const dir = join("src", "content", "posts", "SegTree");
	const source = await readFile(join(dir, "SegTree.md"), "utf8");
	const match = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source);
	if (!match) throw new Error("SegTree.md 缺少文章信息");
	const meta = parse(match[1]);
	const slug = ["SegTree", "SegTree"].map((part) => githubSlug(part)).join("/");
	let body = source.slice(match[0].length);
	await mkdir(assets, { recursive: true });
	for (const item of await readdir(dir, { withFileTypes: true })) {
		if (!item.isFile() || !/^[\w-]+\.(webp|cpp)$/.test(item.name)) continue;
		const ref = `](/post-assets/${item.name})`;
		const next = body
			.replaceAll(`](./${item.name})`, ref)
			.replaceAll(`](${item.name})`, ref);
		if (body === next) continue;
		await copyFile(join(dir, item.name), join(assets, item.name));
		body = next;
	}
	const post = normalize({ ...meta, slug, body });
	post.updated = meta.updated ? date(meta.updated) : post.published;
	const rendered = post.draft ? null : await renderMarkdown(body, slug, []);
	transaction(db, () => {
		db.exec(`CREATE TABLE posts (
			id INTEGER PRIMARY KEY AUTOINCREMENT, slug TEXT UNIQUE NOT NULL, title TEXT NOT NULL,
			published TEXT NOT NULL, updated TEXT NOT NULL, draft INTEGER NOT NULL,
			pinned INTEGER NOT NULL, meta TEXT NOT NULL, body TEXT NOT NULL, rendered TEXT
		)`);
		write(db, post, rendered);
	});
}

export async function installPosts({ app, admin, db, dataDir }: StudioContext) {
	const assets = join(dataDir, "post-assets");
	await initialize(db, assets);
	db.exec(`CREATE TABLE IF NOT EXISTS post_history (
		id INTEGER PRIMARY KEY, post_id INTEGER NOT NULL REFERENCES posts(id) ON DELETE CASCADE,
		snapshot TEXT NOT NULL
	);
	CREATE INDEX IF NOT EXISTS history_by_post ON post_history(post_id,id DESC);`);
	app.use(
		"/post-assets",
		express.static(assets, {
			index: false,
			redirect: false,
			setHeaders(res, file) {
				res.setHeader("X-Content-Type-Options", "nosniff");
				if (file.endsWith(".cpp")) {
					res.setHeader("Content-Disposition", "attachment");
					res.setHeader("Content-Type", "text/plain; charset=utf-8");
				}
			},
		}),
	);

	// Multiple Firefly widgets read the same list per page. Keep only Markdown
	// and metadata in memory and read the larger rendered document on demand.
	const list = db.prepare(`
		SELECT ${columns}, json_extract(rendered, '$.words') AS words,
			json_extract(rendered, '$.minutes') AS minutes, json_extract(rendered, '$.excerpt') AS excerpt
		FROM posts WHERE draft=0 ORDER BY pinned DESC,published DESC,id DESC
	`);
	const content = db.prepare(
		"SELECT rendered FROM posts WHERE slug=? AND draft=0",
	);
	let cache: Published[] | undefined;
	function posts() {
		cache ??= list.all().map((row) => ({
			...toPost(row),
			words: Number(row.words),
			minutes: Number(row.minutes),
			excerpt: String(row.excerpt ?? ""),
		}));
		return cache.slice();
	}
	function rendered(slug: string): Rendered | undefined {
		const row = content.get(slug);
		return row ? JSON.parse(String(row.rendered)) : undefined;
	}
	function publicPosts() {
		return posts().map((post) => postPath(post.slug));
	}
	function find(id: string) {
		if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(Number(id)))
			throw new HttpError(400, "文章编号无效");
		const row = db.prepare(`SELECT ${columns} FROM posts WHERE id=?`).get(id);
		if (!row) throw new HttpError(404, "文章不存在");
		return toPost(row);
	}
	const { series, ensureSeries } = installSeries({
		db,
		admin,
		find,
		validateSlug,
		mutate(work) {
			const result = transaction(db, work);
			cache = undefined;
			return result;
		},
		update(id, location) {
			// A move does not rewrite the source or change publication status.
			// Record a revision and make an open editor detect the conflict.
			const previous = find(String(id));
			if (
				Object.entries(location).every(
					([key, value]) => previous[key as keyof Post] === value,
				)
			)
				return;
			const updated = new Date(
				Math.max(Date.now(), Date.parse(previous.updated) + 1),
			).toISOString();
			const { slug = previous.slug, ...meta } = location;
			if (slug !== previous.slug)
				Object.assign(meta, { assetRoot: attachmentRoot(db, previous.slug) });
			relocate(db, slug, previous);
			db.prepare(
				"UPDATE posts SET slug=?,updated=?,meta=json_patch(meta,?) WHERE id=?",
			).run(
				slug,
				updated,
				JSON.stringify(meta, (_key, value) =>
					value === undefined ? null : value,
				),
				id,
			);
			remember(db, previous);
		},
	});
	function postLinks() {
		return posts().map(
			({ slug, title, image, description, published, category, tags }) => ({
				slug,
				title,
				image,
				description,
				published,
				category,
				tags,
			}),
		);
	}
	admin.get("/post-links", (_req, res) => res.json(postLinks()));
	async function save(input: unknown, previous?: Post) {
		checkInput(input);
		if (previous && input.updated !== previous.updated) throw conflict();
		const post = normalize(input, previous);
		const result = post.draft
			? null
			: await renderMarkdown(
					post.body,
					post.slug,
					postLinks(),
					attachmentRoot(db, previous?.slug ?? post.slug),
				);
		const id = transaction(db, () => {
			ensureSeries(post.series);
			return write(db, post, result, previous);
		});
		cache = undefined;
		return { id, ...post };
	}

	admin.get("/posts", (_req, res) => {
		res.json(
			db
				.prepare(`SELECT ${columns} FROM posts ORDER BY updated DESC,id DESC`)
				.all()
				.map(toPost),
		);
	});
	admin.get("/posts/:id", (req, res) => {
		const item = find(req.params.id);
		const assetRoot = attachmentRoot(db, item.slug);
		res.json(assetRoot === item.slug ? item : { ...item, assetRoot });
	});
	admin.get("/posts/:id/history", (req, res) => {
		const { id } = find(req.params.id);
		res.json(
			db
				.prepare(
					"SELECT snapshot FROM post_history WHERE post_id=? ORDER BY id DESC",
				)
				.all(id)
				.map((row) => JSON.parse(String(row.snapshot))),
		);
	});
	admin.post("/posts", async (req, res) =>
		res.status(201).json(await save(req.body)),
	);
	admin.put("/posts/:id", async (req, res) =>
		res.json(await save(req.body, find(req.params.id))),
	);
	admin.delete("/posts/:id", (req, res) => {
		const post = find(req.params.id);
		db.prepare("DELETE FROM posts WHERE id=?").run(post.id);
		cache = undefined;
		res.json({ ok: true });
	});
	return { posts, rendered, publicPosts, series };
}
