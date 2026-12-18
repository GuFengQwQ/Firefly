import { createHash, randomBytes, timingSafeEqual } from "node:crypto";
import type { Express, Request, Router } from "express";
import { HttpError } from "./context.ts";
import type { Challenge } from "./turnstile.ts";

const digest = (value: string) => createHash("sha256").update(value).digest();
const lifetime = 12 * 3600 * 1000;

export function secureApi(
	app: Express,
	admin: Router,
	origin: URL,
	password: string,
	username = "admin",
	consoleUrl = origin,
	challenge?: Challenge,
) {
	if (password.length < 14 || password.length > 1024)
		throw new Error("请设置 14 到 1024 个字符的 FIREFLY_PASSWORD。");
	if (!username.trim() || username.length > 64 || username !== username.trim())
		throw new Error(
			"请设置 1 到 64 个字符的 FIREFLY_USERNAME，首尾不得为空格。",
		);
	const secret = digest(password);
	const sessions = new Map<string, number>();
	const failures = new Map<string, { count: number; expiry: number }>();
	const secure = consoleUrl.protocol === "https:";
	const cookie = secure ? "__Host-firefly" : "firefly";
	const options = {
		httpOnly: true,
		path: "/",
		secure,
		sameSite: "strict" as const,
	};
	function session(req: Request) {
		const item = req.headers.cookie
			?.split(";")
			.map((v) => v.trim())
			.find((v) => v.startsWith(cookie + "="));
		return item?.slice(cookie.length + 1) ?? "";
	}
	app.use("/api", (req, res, next) => {
		const onConsole = /^\/admin(?:\/|$)/i.test(req.path);
		const expected = onConsole ? consoleUrl : origin;
		if (
			origin.host !== consoleUrl.host &&
			onConsole &&
			req.headers.host?.toLowerCase() !== consoleUrl.host
		)
			throw new HttpError(404, "接口不存在");
		res.set("Cache-Control", "no-store");
		if (onConsole) res.set("Cross-Origin-Resource-Policy", "same-origin");
		const write = !["GET", "HEAD"].includes(req.method);
		if (
			(write || onConsole) &&
			((write && !req.headers.origin) ||
				(req.headers.origin !== undefined &&
					req.headers.origin !== expected.origin) ||
				req.get("Sec-Fetch-Site") === "cross-site")
		)
			throw new HttpError(403, "请从本站访问接口");
		next();
	});
	admin.get("/session", (req, res) => {
		res.json({
			siteKey: challenge?.siteKey,
			authenticated: (sessions.get(session(req)) || 0) > Date.now(),
		});
	});
	admin.post("/login", async (req, res) => {
		const ip = req.ip || "local";
		const now = Date.now();
		for (const [key, value] of failures)
			if (value.expiry <= now) failures.delete(key);
		const attempt = failures.get(ip) ?? {
			count: 0,
			expiry: now + 10 * 60 * 1000,
		};
		if (attempt.count >= 6 || failures.size >= 2048)
			throw new HttpError(429, "尝试次数过多，请稍后重试");
		// Reserve an attempt before awaiting the remote check, so concurrent
		// submissions cannot all pass a stale rate-limit counter.
		attempt.count++;
		failures.set(ip, attempt);
		if (challenge) await challenge.verify(req.body?.token);
		const value = req.body?.password;
		const account =
			req.body?.username === undefined ? "admin" : req.body.username;
		if (
			typeof value !== "string" ||
			value.length > 1024 ||
			!timingSafeEqual(digest(value), secret) ||
			account !== username
		) {
			throw new HttpError(401, "管理账号或密码错误");
		}
		failures.delete(ip);
		sessions.delete(session(req));
		for (const [token, until] of sessions)
			if (until <= now) sessions.delete(token);
		const oldest = sessions.keys().next().value;
		if (sessions.size >= 12 && oldest) sessions.delete(oldest);
		const token = randomBytes(32).toString("hex");
		sessions.set(token, now + lifetime);
		res
			.cookie(cookie, token, { ...options, maxAge: lifetime })
			.json({ ok: true });
	});
	admin.use((req, _res, next) => {
		const token = session(req);
		if ((sessions.get(token) || 0) <= Date.now())
			throw new HttpError(401, "请重新登录");
		next();
	});
	admin.post("/logout", (req, res) => {
		sessions.delete(session(req));
		res.clearCookie(cookie, options).json({ ok: true });
	});
	app.use("/api/admin", admin);
}
