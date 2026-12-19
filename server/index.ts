import { mkdirSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import express, { type ErrorRequestHandler } from "express";
import { installAppearance } from "./appearance.ts";
import { secureApi } from "./auth.ts";
import { HttpError, type StudioContext } from "./context.ts";
import { installMedia } from "./media.ts";
import { origins } from "./origins.ts";
import { createPageCache } from "./page-cache.ts";
import { installPosts } from "./posts.ts";
import { installPublicExport } from "./public-export.ts";
import { installSearch } from "./search.ts";
import { installSettings } from "./settings.ts";
import { installSocial, listPublicFriends } from "./social.ts";
import { isLocal, turnstile } from "./turnstile.ts";

const app = express();
const admin = express.Router();
const port = Number(process.env.PORT || 4321);
const host = process.env.FIREFLY_HOST || "127.0.0.1";
const origin = new URL(
	process.env.FIREFLY_ORIGIN || "http://127.0.0.1:" + port,
);
const dataDir = resolve(process.env.FIREFLY_DATA || ".firefly");
if (isLocal(origin) && !["localhost", "127.0.0.1", "::1"].includes(host))
	throw new Error("对外监听前请先配置 FIREFLY_ORIGIN 与正式的控制台域名。");
const { consoleUrl, route } = origins(origin, process.env.CONSOLE_ORIGIN);
const challenge = turnstile(
	consoleUrl,
	process.env.TURNSTILE_SITE_KEY,
	process.env.TURNSTILE_SECRET_KEY,
);
delete process.env.TURNSTILE_SECRET_KEY;
process.umask(0o077);
app.disable("x-powered-by");
if (process.env.FIREFLY_PROXY === "1") app.set("trust proxy", 1);
app.use((_req, res, next) => {
	res.set({
		"X-Content-Type-Options": "nosniff",
		"Referrer-Policy": "strict-origin-when-cross-origin",
		"X-Frame-Options": "SAMEORIGIN",
	});
	next();
});
const release = basename(process.cwd());
app.get("/api/health", (_req, res) => {
	res.set("Cache-Control", "no-store");
	if (/^[0-9a-f]{40}$/.test(release)) res.set("X-Release", release);
	res.json({ ok: true });
});
app.use(route);
// Bound the time spent receiving JSON independently of authenticated media streams.
app.use("/api", (req, _res, next) => {
	if (!req.complete && req.is("application/json")) {
		const timer = setTimeout(() => req.destroy(), 60_000).unref();
		req.once("close", () => clearTimeout(timer));
	}
	next();
});
app.use("/api/public", express.json({ limit: "16kb", inflate: false }));
app.use("/api/admin/login", express.json({ limit: "12kb", inflate: false }));
secureApi(
	app,
	admin,
	origin,
	process.env.FIREFLY_PASSWORD || "",
	process.env.FIREFLY_USERNAME,
	consoleUrl,
	challenge,
	process.env.FIREFLY_EXTRA_ADMINS,
);
delete process.env.FIREFLY_PASSWORD;
delete process.env.FIREFLY_EXTRA_ADMINS;
admin.use(express.json({ limit: "3mb", inflate: false }));
const pageCache = createPageCache(origin);
admin.use(pageCache.invalidate);

mkdirSync(dataDir, { recursive: true });
const db = new DatabaseSync(join(dataDir, "studio.sqlite"));
db.exec(
	"PRAGMA journal_mode=WAL; PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA cache_size=-4096",
);
const settings = installSettings({ db, admin, dataDir });
const ctx: StudioContext = {
	app,
	admin,
	db,
	dataDir,
	settings,
	publicPosts: () => catalog.publicPosts(),
};
installAppearance(ctx);
installSocial(ctx);
const scanWallpapers = installMedia(ctx);
function checkWallpapers() {
	try {
		scanWallpapers();
	} catch (error) {
		console.error("Wallpaper scan failed", error);
	}
}
checkWallpapers();
const wallpaperTimer = setInterval(checkWallpapers, 5 * 60_000).unref();
const catalog = await installPosts(ctx);
installPublicExport(ctx);
installSearch(app, catalog.posts);
globalThis.__firefly = {
	...catalog,
	settings,
	friends: () => listPublicFriends(db),
};

app.use("/api/admin", (_req, res) =>
	res.status(404).json({ error: "接口不存在" }),
);
app.use("/api/public", (_req, res) =>
	res.status(404).json({ error: "接口不存在" }),
);
app.use(express.static(resolve("dist/client"), { redirect: false }));
app.get("/admin", (req, res, next) =>
	req.path === "/admin" ? res.redirect("/admin/") : next(),
);
const entry = "../dist/server/entry.mjs";
const { handler } = await import(entry);
app.use(pageCache.pages);
app.use(handler);
const errorHandler: ErrorRequestHandler = (error, _req, res, next) => {
	if (res.headersSent) return next(error);
	if (error instanceof HttpError) {
		res.status(error.status).json({ error: error.message });
	} else if (error?.name === "MulterError" || error.status === 413) {
		res.status(413).json({ error: "文件或请求过大，请检查上传限制" });
	} else if (error.status >= 400 && error.status < 500) {
		res.status(error.status).json({ error: "请求不符合要求" });
	} else {
		console.error(error);
		res.status(500).json({ error: "服务暂时不可用，请稍后重试" });
	}
};
app.use(errorHandler);
const server = app.listen(port, host, () =>
	console.log(
		"Console - GuFengQwQ · " +
			(isLocal(origin) ? origin.origin + "/admin/" : consoleUrl.href),
	),
);
// Slow uploads can make progress for longer than Node’s default request deadline.
// Keep the header deadline and close inactive sockets, including stalled uploads.
server.requestTimeout = 0;
server.headersTimeout = 15_000;
server.setTimeout(120_000);
for (const signal of ["SIGTERM", "SIGINT"]) {
	process.once(signal, () =>
		server.close(() => {
			clearInterval(wallpaperTimer);
			db.close();
			process.exit(0);
		}),
	);
}
