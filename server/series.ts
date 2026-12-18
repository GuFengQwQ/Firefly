import type { DatabaseSync } from "node:sqlite";
import type { Router } from "express";
import type { Post } from "../src/components/studio/client.ts";
import {
	compareSeriesArticles,
	type SeriesGroup,
} from "../src/utils/series.ts";
import { HttpError } from "./context.ts";

type Location = Pick<Post, "slug" | "series" | "category" | "seriesOrder">;
type Article = Pick<Post, "id" | "title" | "published" | "seriesOrder">;
type Options = {
	db: DatabaseSync;
	admin: Router;
	find: (id: string) => Post;
	validateSlug: (value: unknown) => string;
	update: (id: number, location: Partial<Location>) => void;
	mutate: <T>(work: () => T) => T;
};

function indexOfPosition(position: unknown, max: number) {
	if (
		typeof position !== "number" ||
		!Number.isInteger(position) ||
		position < 1 ||
		position > max
	)
		throw new HttpError(400, "位置无效，请刷新列表后重试");
	return position - 1;
}

function validateText(value: unknown) {
	if (typeof value !== "string" || value.length > 100 || value.includes("\0"))
		throw new HttpError(400, "名称须为不超过 100 字的文本");
	return value.trim();
}

export function installSeries({
	db,
	admin,
	find,
	validateSlug,
	update,
	mutate,
}: Options) {
	db.exec(`CREATE TABLE IF NOT EXISTS post_series (
		id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL UNIQUE, position INTEGER NOT NULL
	)`);
	const append = db.prepare(
		"INSERT INTO post_series(name,position) SELECT ?,COALESCE(MAX(position),0)+1 FROM post_series",
	);
	const lookup = db.prepare("SELECT id FROM post_series WHERE name=?");
	function ensureSeries(name: string) {
		if (name && !lookup.get(name)) append.run(name);
	}
	// Keep pre-existing series without rewriting posts or publishing empty groups.
	const initial = db
		.prepare(`SELECT json_extract(meta,'$.series') AS name
		FROM posts WHERE json_extract(meta,'$.series') <> ''
		GROUP BY name ORDER BY SUM(draft=0) DESC, name`)
		.all();
	mutate(() => {
		for (const row of initial) ensureSeries(String(row.name));
	});

	function series(): SeriesGroup[] {
		return db
			.prepare("SELECT id,name FROM post_series ORDER BY position,id")
			.all()
			.map((row) => ({ id: Number(row.id), name: String(row.name) }));
	}
	function group(id: number) {
		const current = series().find((item) => item.id === id);
		if (!current) throw new HttpError(404, "该系列已不存在，请刷新列表");
		return current;
	}
	function nameFor(value: unknown, id?: number) {
		const name = validateText(value);
		if (!name) throw new HttpError(400, "请输入系列名称");
		const existing = lookup.get(name);
		if (existing && existing.id !== id)
			throw new HttpError(409, "已存在同名系列");
		return name;
	}
	const inGroup =
		db.prepare(`SELECT id,title,published,json_extract(meta,'$.seriesOrder') AS ordinal
		FROM posts WHERE json_extract(meta,'$.series')=? ORDER BY pinned DESC,published DESC,id DESC`);
	function articles(name: string): Article[] {
		return inGroup
			.all(name)
			.map((row) => ({
				id: Number(row.id),
				title: String(row.title),
				published: String(row.published),
				seriesOrder: row.ordinal == null ? undefined : Number(row.ordinal),
			}))
			.sort(compareSeriesArticles);
	}

	admin.get("/series", (_req, res) => res.json(series()));
	admin.post("/series", (req, res) => {
		const name = nameFor(req.body?.name);
		const id = Number(append.run(name).lastInsertRowid);
		res.status(201).json({ id, name });
	});
	admin.patch("/series/:id", (req, res) => {
		const current = group(Number(req.params.id));
		const { name, position } = req.body ?? {};
		if (name === undefined && position === undefined)
			throw new HttpError(400, "请提供系列名称或位置");
		mutate(() => {
			if (name !== undefined) {
				const next = nameFor(name, current.id);
				if (next !== current.name) {
					db.prepare("UPDATE post_series SET name=? WHERE id=?").run(
						next,
						current.id,
					);
					for (const post of articles(current.name))
						update(post.id, { series: next });
				}
			}
			if (position !== undefined) {
				const order = series().filter((g) => g.id !== current.id);
				order.splice(indexOfPosition(position, order.length + 1), 0, current);
				const set = db.prepare("UPDATE post_series SET position=? WHERE id=?");
				order.forEach((item, i) => {
					set.run(i + 1, item.id);
				});
			}
		});
		res.json(group(current.id));
	});
	admin.delete("/series/:id", (req, res) => {
		const current = group(Number(req.params.id));
		mutate(() => {
			for (const post of articles(current.name))
				update(post.id, { series: "", seriesOrder: undefined });
			db.prepare("DELETE FROM post_series WHERE id=?").run(current.id);
		});
		res.json({ ok: true });
	});

	admin.post("/posts/:id/move", (req, res) => {
		const post = find(req.params.id);
		if (req.body?.updated !== post.updated)
			throw new HttpError(409, "文章已变更，请刷新后再移动");
		const { seriesId, position } = req.body;
		const slug =
			req.body.slug === undefined ? post.slug : validateSlug(req.body.slug);
		const category = validateText(req.body.category ?? post.category);
		mutate(() => {
			// An address or category change must not renumber siblings, even if
			// their original seriesOrder values were sparse or set by hand.
			if (seriesId === undefined) {
				update(post.id, { slug, category });
				return;
			}
			const target = seriesId === null ? "" : group(seriesId).name;
			const members = target ? articles(target) : [];
			if (
				target === post.series &&
				(!target ||
					position === members.findIndex((item) => item.id === post.id) + 1)
			) {
				update(post.id, { slug, category });
				return;
			}
			if (target) {
				const peers = members.filter((item) => item.id !== post.id);
				const index = indexOfPosition(position, peers.length + 1);
				peers.splice(index, 0, post);
				peers.forEach((item, i) => {
					if (item.id === post.id)
						update(post.id, {
							slug,
							category,
							series: target,
							seriesOrder: i + 1,
						});
					else if (item.seriesOrder !== i + 1)
						update(item.id, { seriesOrder: i + 1 });
				});
			} else {
				update(post.id, { slug, category, series: "", seriesOrder: undefined });
			}
			if (post.series && post.series !== target) {
				articles(post.series).forEach((item, i) => {
					if (item.seriesOrder !== i + 1)
						update(item.id, { seriesOrder: i + 1 });
				});
			}
		});
		res.json(find(req.params.id));
	});
	return { series, ensureSeries };
}
