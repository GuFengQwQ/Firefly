import {
	adjustments,
	type Display,
	defaults,
	loginDisplay,
	validLoginDisplay,
} from "../src/components/studio/display.ts";
import { validCard } from "../src/components/studio/namecards.ts";
import { HttpError, type StudioContext } from "./context.ts";

// Only allow the two local image sources exposed by the media picker.
function isWallpaper(path: unknown): path is string {
	if (typeof path !== "string" || path.length > 2048) return false;
	if (!path || /^\/uploads\/[\da-f-]{36}\.webp$/.test(path)) return true;
	if (!path.startsWith("/gallery/")) return false;
	try {
		const parts = decodeURIComponent(path).split("/").slice(2);
		return (
			parts.length === 2 &&
			parts.every(
				(part) =>
					!!part && part !== "." && part !== ".." && !/[\\?#]/.test(part),
			) &&
			/\.(?:png|jpe?g|webp|avif|gif)$/i.test(parts[1])
		);
	} catch {
		return false;
	}
}

export function parseDisplay(value: Display): Display {
	if (!validLoginDisplay(value) || !isWallpaper(value.wallpaper))
		throw new HttpError(400, "请选择有效的干员、清晰度和图库背景");
	if (
		!validCard(value.profileCard) ||
		(value.friendCard !== "" && !validCard(value.friendCard))
	)
		throw new HttpError(400, "请选择有效的名片");
	const next = {
		...defaults,
		...loginDisplay(value),
		wallpaper: value.wallpaper,
		profileCard: value.profileCard,
		friendCard: value.friendCard,
	};
	for (const key of Object.keys(adjustments) as (keyof typeof adjustments)[]) {
		const [, min, max] = adjustments[key];
		const n = value[key];
		if (!Number.isInteger(n) || n < min || n > max)
			throw new HttpError(400, "背景效果参数超出范围");
		next[key] = n;
	}
	return next;
}

export function installAppearance({
	admin,
	app,
	db,
}: Pick<StudioContext, "admin" | "app" | "db">) {
	db.exec(
		"CREATE TABLE IF NOT EXISTS studio_display (id INTEGER PRIMARY KEY CHECK(id=1), value TEXT NOT NULL)",
	);
	const row = db.prepare("SELECT value FROM studio_display WHERE id=1").get();
	let current = row
		? parseDisplay({ ...defaults, ...JSON.parse(String(row.value)) })
		: defaults;
	app.get("/api/public/login-display", (_req, res) =>
		res.json(loginDisplay(current)),
	);
	admin.get("/appearance", (_req, res) => res.json(current));
	admin.put("/appearance", (req, res) => {
		const next = parseDisplay({
			profileCard: current.profileCard,
			friendCard: current.friendCard,
			...req.body,
		});
		// Individual overrides belong to the friend. Only write changed rows,
		// and commit them with the rest of the appearance form.
		const cards = req.body?.friendCards ?? {};
		if (typeof cards !== "object" || Array.isArray(cards))
			throw new HttpError(400, "好友名片格式无效");
		db.exec("BEGIN IMMEDIATE");
		try {
			for (const [key, card] of Object.entries(cards)) {
				if (
					!/^[1-9]\d*$/.test(key) ||
					!Number.isSafeInteger(+key) ||
					(card !== "" && !validCard(card))
				)
					throw new HttpError(400, "请选择有效的好友名片");
				if (
					!db.prepare("UPDATE friends SET card=? WHERE id=?").run(card, +key)
						.changes
				)
					throw new HttpError(409, "友链已删除，请重新打开设置");
			}
			db.prepare(
				"INSERT OR REPLACE INTO studio_display (id, value) VALUES(1, ?)",
			).run(JSON.stringify(next));
			db.exec("COMMIT");
		} catch (error) {
			db.exec("ROLLBACK");
			throw error;
		}
		current = next;
		res.json(current);
	});
}
