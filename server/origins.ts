import type { RequestHandler } from "express";
import { consoleOrigin } from "../src/components/studio/urls.ts";
import { HttpError } from "./context.ts";
import { isLocal } from "./turnstile.ts";

export function origins(
	blog: URL,
	configured?: string,
): { consoleUrl: URL; route: RequestHandler } {
	const local = isLocal(blog);
	const consoleUrl = local ? blog : new URL(configured || consoleOrigin);
	for (const url of [blog, consoleUrl]) {
		if (
			url.username ||
			url.password ||
			url.pathname !== "/" ||
			url.search ||
			url.hash ||
			(url.protocol !== "https:" && !(local && url.protocol === "http:"))
		)
			throw new Error("请使用不含路径、查询或凭据的 HTTPS 站点地址。");
	}
	if (!local && (blog.host === consoleUrl.host || isLocal(consoleUrl)))
		throw new Error("请配置独立的公网控制台域名。");

	const route: RequestHandler = (req, res, next) => {
		const host = req.headers.host?.toLowerCase();
		if (host !== blog.host && host !== consoleUrl.host)
			throw new HttpError(400, "请使用配置的站点地址访问");
		const path = req.path;
		const consoleRequest = !local && host === consoleUrl.host;
		const adminPage = /^\/admin(?:\/|$)/i.test(path);
		const shell = consoleRequest && path === "/";
		if (!local && !consoleRequest) {
			if (adminPage && ["GET", "HEAD"].includes(req.method)) {
				res.redirect(302, consoleUrl.href);
				return;
			}
			if (
				/^\/(?:api\/admin|studio-preview|studio-cards|api\/public\/login-display)(?:\/|$)/i.test(
					path,
				)
			)
				throw new HttpError(404, "页面不存在");
		}
		if (consoleRequest) {
			res.set("X-Robots-Tag", "noindex, nofollow");
			if (adminPage && ["GET", "HEAD"].includes(req.method)) {
				res.redirect(302, "/");
				return;
			}
			if (
				!shell &&
				!/^\/(?:api\/admin|api\/public\/(?:login-display|export)|studio-preview|studio-cards|_astro|favicon|fonts|assets|images|uploads|gallery|gallery-previews|post-assets)(?:\/|$)/.test(
					path,
				)
			)
				throw new HttpError(404, "页面不存在");
		}
		if (shell || adminPage) {
			res.set({
				"X-Frame-Options": "DENY",
				"Cache-Control": "no-store",
				"Content-Security-Policy":
					"default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval' https://challenges.cloudflare.com; style-src 'self' 'unsafe-inline'; img-src 'self' blob: data: https:; connect-src 'self'; worker-src 'self'; frame-src 'self' https://challenges.cloudflare.com; frame-ancestors 'none'; base-uri 'none'; object-src 'none'; form-action 'self'",
			});
			if (shell) req.url = "/admin/index.html";
		}
		next();
	};
	return { consoleUrl, route };
}
