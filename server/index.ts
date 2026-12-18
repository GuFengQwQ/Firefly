import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { DatabaseSync } from "node:sqlite";
import express, { type ErrorRequestHandler } from "express";
import { secureApi } from "./auth.ts";
import { HttpError, type StudioContext } from "./context.ts";
import { installMedia } from "./media.ts";
import { installPosts } from "./posts.ts";
import { installSearch } from "./search.ts";
import { installSettings } from "./settings.ts";
import { installSocial, listPublicFriends } from "./social.ts";

const app = express();
const admin = express.Router();
const port = Number(process.env.PORT || 4321);
const host = process.env.FIREFLY_HOST || "127.0.0.1";
const origin = new URL(
	process.env.FIREFLY_ORIGIN || "http://127.0.0.1:" + port,
);
const dataDir = resolve(process.env.FIREFLY_DATA || ".firefly");
if (
	origin.protocol !== "https:" &&
	!["localhost", "127.0.0.1"].includes(origin.hostname)
) {
	throw new Error("外部域名必须使用 HTTPS");
}
process.umask(0o077);
app.disable("x-powered-by");
if (process.env.FIREFLY_PROXY === "1") app.set("trust proxy", 1);
app.use((req, res, next) => {
	res.set({
		"X-Content-Type-Options": "nosniff",
		"Referrer-Policy": "strict-origin-when-cross-origin",
		"X-Frame-Options": "SAMEORIGIN",
	});
	if (req.path.startsWith("/admin"))
		res.set({
			"X-Frame-Options": "DENY",
			"Cache-Control": "no-store",
			"Content-Security-Policy":
				"default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https:; frame-src 'self'; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'",
		});
	next();
});
app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use((req, _res, next) => {
	if (req.headers.host?.toLowerCase() !== origin.host)
		throw new HttpError(400, "请使用配置的站点地址访问");
	next();
});
app.use("/api/public", express.json({ limit: "16kb" }));
app.use("/api/admin/login", express.json({ limit: "4kb" }));
secureApi(app, admin, origin, process.env.FIREFLY_PASSWORD || "");
delete process.env.FIREFLY_PASSWORD;
admin.use(express.json({ limit: "3mb" }));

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
installSocial(ctx);
installMedia(ctx);
const catalog = await installPosts(ctx);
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
	console.log("Firefly Studio · " + origin.origin + "/admin/"),
);
for (const signal of ["SIGTERM", "SIGINT"]) {
	process.once(signal, () =>
		server.close(() => {
			db.close();
			process.exit(0);
		}),
	);
}
