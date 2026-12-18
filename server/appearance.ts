import {
	adjustments,
	type Display,
	defaults,
	loginDisplay,
	validLoginDisplay,
} from "../src/components/studio/display.ts";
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
	const next = {
		...defaults,
		...loginDisplay(value),
		wallpaper: value.wallpaper,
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
		const next = parseDisplay(req.body);
		db.prepare(
			"INSERT OR REPLACE INTO studio_display (id, value) VALUES(1, ?)",
		).run(JSON.stringify(next));
		current = next;
		res.json(current);
	});
}
