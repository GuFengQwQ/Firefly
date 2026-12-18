import type { DatabaseSync, SQLOutputValue } from "node:sqlite";
import { validCard } from "../src/components/studio/namecards.ts";
import { dynamicConfig } from "../src/config/dynamicConfig.ts";
import {
	friendsConfig,
	friendsPageConfig,
} from "../src/config/friendsConfig.ts";
import { siteConfig } from "../src/config/siteConfig.ts";
import { sponsorConfig } from "../src/config/sponsorConfig.ts";
import type { FriendLink } from "../src/types/friendsConfig.ts";
import { HttpError, type StudioContext } from "./context.ts";
import { field, parseFriend, validateFriend } from "./friend-parser.ts";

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

function initialize(db: DatabaseSync) {
	transaction(db, () => {
		// An intentionally empty list must stay empty after a server restart.
		const seeded = db
			.prepare(
				"SELECT 1 FROM sqlite_master WHERE type='table' AND name='friends'",
			)
			.get();
		db.exec(`
			CREATE TABLE IF NOT EXISTS friends (
				id INTEGER PRIMARY KEY AUTOINCREMENT, title TEXT NOT NULL, siteurl TEXT NOT NULL UNIQUE,
				imgurl TEXT NOT NULL, desc TEXT NOT NULL, tags TEXT NOT NULL,
				weight INTEGER NOT NULL, enabled INTEGER NOT NULL
			);
			CREATE TABLE IF NOT EXISTS comments (
				id INTEGER PRIMARY KEY AUTOINCREMENT, path TEXT NOT NULL,
				author TEXT NOT NULL, body TEXT NOT NULL,
				status TEXT NOT NULL CHECK(status IN ('visible','pending','hidden','spam')),
				reason TEXT NOT NULL, createdAt TEXT NOT NULL,
				friend TEXT, friendId INTEGER REFERENCES friends(id) ON DELETE SET NULL
			);
			CREATE INDEX IF NOT EXISTS comments_page ON comments(path, status, id DESC);
			CREATE INDEX IF NOT EXISTS comments_created ON comments(createdAt);
		`);
		if (
			!db
				.prepare("PRAGMA table_info(friends)")
				.all()
				.some((column) => column.name === "card")
		) {
			db.exec("ALTER TABLE friends ADD COLUMN card TEXT NOT NULL DEFAULT ''");
		}
		if (!seeded) {
			for (const item of friendsConfig) saveFriend(db, validateFriend(item));
		}
	});
}

function saveFriend(
	db: DatabaseSync,
	friend: Required<FriendLink>,
	card: unknown = "",
	id?: number,
) {
	if (card !== "" && !validCard(card))
		throw new HttpError(400, "请选择有效的好友名片");
	const { title, siteurl, imgurl, desc, tags, weight, enabled } = friend;
	if (
		db
			.prepare("SELECT 1 FROM friends WHERE siteurl=? AND id!=?")
			.get(siteurl, id ?? 0)
	)
		throw new HttpError(409, "该网站已在友链列表中");
	const values = [
		title,
		siteurl,
		imgurl,
		desc,
		JSON.stringify(tags),
		weight,
		Number(enabled),
		card,
	];
	if (id) {
		db.prepare(
			"UPDATE friends SET title=?,siteurl=?,imgurl=?,desc=?,tags=?,weight=?,enabled=?,card=? WHERE id=?",
		).run(...values, id);
		return id;
	}
	return Number(
		db
			.prepare(
				"INSERT INTO friends (title,siteurl,imgurl,desc,tags,weight,enabled,card) VALUES (?,?,?,?,?,?,?,?)",
			)
			.run(...values).lastInsertRowid,
	);
}

type Row = Record<string, SQLOutputValue>;

function readFriend(row: Row) {
	return {
		id: Number(row.id),
		title: String(row.title),
		siteurl: String(row.siteurl),
		imgurl: String(row.imgurl),
		desc: String(row.desc),
		tags: JSON.parse(String(row.tags)) as string[],
		weight: Number(row.weight),
		enabled: Boolean(row.enabled),
	};
}

function adminFriend(row: Row) {
	return { ...readFriend(row), card: String(row.card) };
}

export function listPublicFriends(db: DatabaseSync): FriendLink[] {
	const order = friendsPageConfig.randomizeSort ? "random()" : "id";
	return db
		.prepare(
			`SELECT * FROM friends WHERE enabled=1 ORDER BY weight DESC, ${order}`,
		)
		.all()
		.map(readFriend);
}

function readComment(row: Row) {
	return { ...row, friend: row.friend ? JSON.parse(String(row.friend)) : null };
}

function status(value: unknown): string {
	if (
		typeof value !== "string" ||
		!["visible", "hidden", "pending", "spam"].includes(value)
	)
		throw new HttpError(400, "未知评论状态");
	return value;
}

function positiveInt(value: unknown, max = Number.MAX_SAFE_INTEGER): number {
	if (
		typeof value !== "number" &&
		(typeof value !== "string" || !/^\d+$/.test(value))
	)
		throw new HttpError(400, "编号或分页参数无效");
	const n = Number(value);
	if (!Number.isSafeInteger(n) || n < 1 || n > max)
		throw new HttpError(400, "编号或分页参数无效");
	return n;
}

function commentPath(value: unknown, publicPosts: () => string[]): string {
	const path = field(value, "评论页面", 512, true).replace(/\/?$/, "/");
	const { pages } = siteConfig;
	if (
		(path === "/friends/" &&
			pages.friends &&
			friendsPageConfig.showComment !== false) ||
		(path === "/guestbook/" && pages.guestbook) ||
		(path === "/dynamic/" &&
			pages.dynamic &&
			dynamicConfig.showComment !== false) ||
		(path === "/sponsor/" &&
			pages.sponsor &&
			sponsorConfig.showComment !== false) ||
		(path.startsWith("/posts/") && publicPosts().includes(path))
	)
		return path;
	throw new HttpError(404, "此页面未开放评论");
}

function messageKey(value: string) {
	return value
		.normalize("NFKC")
		.replace(/[\s\p{Cf}]/gu, "")
		.toLowerCase();
}

export function spamReason(text: string, spamKeywords: string): string {
	const compact = messageKey(text);
	const keywords = spamKeywords.split(/[,，;；\r\n]/).map(messageKey);
	if (keywords.some((word) => word && compact.includes(word)))
		return "命中站点过滤词";
	if (
		/博彩|代开发票|刷单|加(?:微信?|vx|qq)[:号]?[a-z0-9_-]{4,}|日赚\d|免费领红包|高薪兼职|buybacklinks|onlinecasino|bitcoininvestment/.test(
			compact,
		)
	)
		return "推广或引流文案";
	if (/<(?:a\s|iframe|script)\b|\[url[=\]]/i.test(text)) return "可疑广告标签";
	// A normal friend application includes two links (site + avatar).
	if ((compact.match(/https?:\/\/(?:www\.)?|www\./g)?.length ?? 0) >= 3)
		return "外链过多";
	return "";
}

// Bound memory on low-resource hosts. IPs live only in this process, never in SQLite.
function submissionLimit() {
	const recent = new Map<string, { until: number; count: number }>();
	return (ip: string) => {
		const now = Date.now();
		const entry = recent.get(ip);
		if (entry && entry.until > now) {
			if (++entry.count > 5) throw new HttpError(429, "发送太频繁，请稍后再试");
			return;
		}
		if (recent.size >= 4096) {
			for (const [key, record] of recent)
				if (record.until <= now) recent.delete(key);
			if (recent.size >= 4096) throw new HttpError(429, "请稍后再试");
		}
		recent.set(ip, { count: 1, until: now + 60000 });
	};
}

export function installSocial({
	app,
	admin,
	db,
	settings,
	publicPosts,
}: StudioContext) {
	initialize(db);
	const checkLimit = submissionLimit();
	const loadFriend = (id: number) => {
		const row = db.prepare("SELECT * FROM friends WHERE id=?").get(id);
		if (!row) throw new HttpError(404, "友链不存在");
		return adminFriend(row);
	};

	app.get("/api/public/comments", (req, res) => {
		const path = commentPath(req.query.path, publicPosts);
		const before = positiveInt(req.query.before ?? Number.MAX_SAFE_INTEGER);
		const items = db
			.prepare(
				"SELECT id,author,body,createdAt FROM comments WHERE path=? AND status='visible' AND id<? ORDER BY id DESC LIMIT 21",
			)
			.all(path, before);
		res.set("Cache-Control", "no-store").json({
			items: items.slice(0, 20),
			more: items.length > 20,
			enabled: settings().commentsEnabled,
		});
	});

	app.post("/api/public/comments", (req, res) => {
		const config = settings();
		if (!config.commentsEnabled) throw new HttpError(403, "评论已关闭");
		if (!req.is("application/json"))
			throw new HttpError(415, "请以 JSON 格式提交评论");
		checkLimit(req.ip ?? "");
		const path = commentPath(req.body?.path, publicPosts);
		const author = field(req.body.author, "昵称", 40, true);
		const body = field(req.body.body, "评论", 2000, true);
		if (/[\r\n]/.test(author) || !messageKey(author) || !messageKey(body))
			throw new HttpError(400, "请填写有效的昵称和评论");
		const friend = path === "/friends/" ? parseFriend(body) : null;
		const cutoff = new Date(Date.now() - 300000).toISOString();
		const duplicate = db
			.prepare(
				"SELECT 1 FROM comments WHERE createdAt>? AND body=? AND (author=? OR length(body)>40) LIMIT 1",
			)
			.get(cutoff, body, author);
		const reason = duplicate
			? "短时间重复发送"
			: spamReason(`${author}\n${body}`, config.spamKeywords);
		const state = reason ? "spam" : config.moderateAll ? "pending" : "visible";
		db.prepare(
			"INSERT INTO comments (path,author,body,status,reason,createdAt,friend) VALUES (?,?,?,?,?,?,?)",
		).run(
			path,
			author,
			body,
			state,
			reason,
			new Date().toISOString(),
			friend ? JSON.stringify(friend) : null,
		);
		res.status(201).json({ visible: state === "visible" });
	});

	admin.get("/comments", (req, res) => {
		const filters: string[] = [];
		const params: string[] = [];
		if (req.query.status) {
			filters.push("status=?");
			params.push(status(req.query.status));
		}
		if (req.query.friend === "1") {
			filters.push("friend IS NOT NULL AND friendId IS NULL");
			if (!req.query.status) filters.push("status IN ('visible','pending')");
		}
		if (req.query.q) {
			const q = field(req.query.q, "搜索内容", 120);
			filters.push(
				"(instr(lower(author),lower(?)) OR instr(lower(body),lower(?)) OR instr(lower(path),lower(?)))",
			);
			params.push(q, q, q);
		}
		const where = filters.length ? ` WHERE ${filters.join(" AND ")}` : "";
		const limit = positiveInt(req.query.limit ?? 50, 100);
		const offset = (positiveInt(req.query.page ?? 1, 1000000) - 1) * limit;
		const items = db
			.prepare(
				`SELECT * FROM comments${where} ORDER BY id DESC LIMIT ? OFFSET ?`,
			)
			.all(...params, limit, offset)
			.map(readComment);
		const total = db
			.prepare(`SELECT count(*) AS total FROM comments${where}`)
			.get(...params)?.total;
		res.json({ items, total });
	});

	admin.patch("/comments/:id", (req, res) => {
		const state = status(req.body?.status);
		const row = db
			.prepare("UPDATE comments SET status=?, reason=? WHERE id=? RETURNING *")
			.get(
				state,
				state === "spam" ? "手动标记" : "",
				positiveInt(req.params.id),
			);
		if (!row) throw new HttpError(404, "评论不存在");
		res.json(readComment(row));
	});

	admin.delete("/comments/:id", (req, res) => {
		if (
			!db
				.prepare("DELETE FROM comments WHERE id=?")
				.run(positiveInt(req.params.id)).changes
		)
			throw new HttpError(404, "评论不存在");
		res.json({ ok: true });
	});

	admin.get("/friends", (_req, res) => {
		const items = db
			.prepare("SELECT * FROM friends ORDER BY weight DESC, id DESC")
			.all()
			.map(adminFriend);
		res.json({ items });
	});
	admin.post("/friends/parse", (req, res) => {
		res.json({
			friend: parseFriend(field(req.body?.body, "申请内容", 4000, true)),
		});
	});
	admin.post("/friends", (req, res) => {
		const friend = validateFriend(req.body ?? {});
		const id = transaction(db, () => {
			const id = saveFriend(db, friend, req.body.card);
			if (req.body.commentId != null) {
				const updated = db
					.prepare(
						"UPDATE comments SET friendId=? WHERE id=? AND path='/friends/' AND friendId IS NULL",
					)
					.run(id, positiveInt(req.body.commentId));
				if (!updated.changes) throw new HttpError(409, "申请不存在或已处理");
			}
			return id;
		});
		res.status(201).json(loadFriend(id));
	});
	admin.patch("/friends/:id", (req, res) => {
		const id = positiveInt(req.params.id);
		const next = { ...loadFriend(id), ...req.body };
		saveFriend(db, validateFriend(next), next.card, id);
		res.json(loadFriend(id));
	});
	admin.delete("/friends/:id", (req, res) => {
		if (
			!db
				.prepare("DELETE FROM friends WHERE id=?")
				.run(positiveInt(req.params.id)).changes
		)
			throw new HttpError(404, "友链不存在");
		res.json({ ok: true });
	});
}
