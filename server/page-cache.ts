import type { Request, RequestHandler, Response } from "express";
import { slugPattern } from "../src/utils/post-path.ts";

const MiB = 1024 ** 2;
const listPage = /^\/(?:[2-9]|[1-9]\d+|archive|categories|tags|series)\/$/;
const mutation = /^\/(?:posts|series|settings)(?:\/|$)/i;

function anonymousPage(req: Request, origin: URL) {
	const { headers, url } = req;
	if (
		req.method !== "GET" ||
		url !== req.originalUrl ||
		url.length > 2048 ||
		headers.host?.toLowerCase() !== origin.host ||
		(headers["x-forwarded-host"] ?? origin.host) !== origin.host ||
		(headers["x-forwarded-proto"] ?? origin.protocol.slice(0, -1)) !==
			origin.protocol.slice(0, -1) ||
		[
			"authorization",
			"cookie",
			"forwarded",
			"range",
			"transfer-encoding",
			"content-length",
			"pragma",
			"cache-control",
		].some((name) => name in headers) ||
		Object.keys(headers).some((name) => name.startsWith("if-"))
	)
		return false;
	if (url === "/" || listPage.test(url)) return true;
	if (!url.startsWith("/posts/") || !url.endsWith("/")) return false;
	try {
		// Require the canonical encoding of each slug segment. This excludes
		// queries, encoded slashes, dot segments and malformed escape sequences.
		const encoded = url.slice(7, -1);
		const slug = decodeURIComponent(encoded);
		return (
			slugPattern.test(slug) &&
			slug.split("/").map(encodeURIComponent).join("/") === encoded
		);
	} catch {
		return false;
	}
}

// Reject unknown headers (including Set-Cookie, Vary, Cache-Control and
// Content-Encoding). Caddy negotiates compression after this middleware.
const replayable = new Set([
	"content-type",
	"content-language",
	"etag",
	"last-modified",
	"link",
	"x-robots-tag",
	"x-content-type-options",
	"referrer-policy",
	"x-frame-options",
	"x-powered-by",
]);

function publicHeaders(res: Response, size: number) {
	const type = res.getHeader("content-type");
	const length = res.getHeader("content-length");
	if (
		res.statusCode !== 200 ||
		typeof type !== "string" ||
		!/^text\/html(?:\s*;|$)/i.test(type) ||
		(length !== undefined && Number(length) !== size)
	)
		return;
	const headers = res.getHeaders();
	delete headers["x-page-cache"];
	delete headers["content-length"];
	if (Object.keys(headers).every((key) => replayable.has(key))) return headers;
}

interface Page {
	headers: ReturnType<Response["getHeaders"]>;
	body: Buffer;
	expires: number;
}

export function createPageCache(
	origin: URL,
	{
		maxBytes = 16 * MiB,
		maxPageBytes = 2 * MiB,
		maxEntries = 64,
		ttlMs = 300_000,
	} = {},
): { pages: RequestHandler; invalidate: RequestHandler } {
	const stored = new Map<string, Page>();
	const pending = new Map<
		string,
		{ done: Promise<void>; cancel: () => void }
	>();
	let used = 0;

	// Install on the authenticated router before its write handlers. They
	// commit synchronously before res.json(), even if the editor disconnected.
	const invalidate: RequestHandler = (req, res, next) => {
		if (
			mutation.test(req.path) &&
			/^(POST|PATCH|PUT|DELETE)$/.test(req.method)
		) {
			const end = res.end;
			res.end = (...args: unknown[]) => {
				if (res.statusCode >= 200 && res.statusCode < 300) {
					stored.clear();
					used = 0;
					for (const fill of pending.values()) fill.cancel();
				}
				return Reflect.apply(end, res, args);
			};
		}
		next();
	};

	// Install immediately before Astro, after origin checks, APIs and assets.
	const pages: RequestHandler = async (req, res, next) => {
		if (
			!anonymousPage(req, origin) ||
			res.getHeaderNames().some((name) => !replayable.has(name))
		)
			return next();
		const key = req.url;
		const filling = pending.get(key);
		if (filling) await filling.done;
		if (res.destroyed) return;
		const page = stored.get(key);
		if (page) {
			stored.delete(key);
			if (page.expires > Date.now()) {
				stored.set(key, page);
				for (const [name, value] of Object.entries(page.headers))
					if (value !== undefined) res.setHeader(name, value);
				res.set("X-Page-Cache", "HIT");
				res.set("Cache-Control", "no-cache");
				res.end(page.body);
				return;
			}
			used -= page.body.length;
		}
		// Bound memory while renders overlap, as well as the completed LRU.
		if (filling || pending.size >= 4) return next();
		const { promise: done, resolve } = Promise.withResolvers<void>();
		const chunks: Buffer[] = [];
		let size = 0;
		let active = true;
		const cancel = () => {
			if (!active) return;
			active = false;
			pending.delete(key);
			clearTimeout(timeout);
			chunks.length = 0;
			resolve();
		};
		const timeout = setTimeout(cancel, 1500).unref();
		pending.set(key, { done, cancel });
		res.set("X-Page-Cache", "MISS");

		// Tee Astro's stream without delaying the first visitor or changing
		// write() backpressure and callbacks. Never store a partial response.
		function capture(chunk?: unknown, encoding?: unknown) {
			if (!active || chunk == null || typeof chunk === "function") return;
			if (typeof chunk !== "string" && !(chunk instanceof Uint8Array))
				return cancel();
			const codec =
				typeof encoding === "string" && Buffer.isEncoding(encoding)
					? encoding
					: "utf8";
			size +=
				typeof chunk === "string"
					? Buffer.byteLength(chunk, codec)
					: chunk.byteLength;
			if (size > Math.min(maxPageBytes, maxBytes) || chunks.length >= 2048)
				return cancel();
			chunks.push(
				typeof chunk === "string"
					? Buffer.from(chunk, codec)
					: Buffer.from(chunk),
			);
		}
		const { write, end } = res;
		res.write = (...args: unknown[]) => {
			capture(...args);
			return Reflect.apply(write, res, args);
		};
		res.end = (...args: unknown[]) => {
			capture(...args);
			return Reflect.apply(end, res, args);
		};
		res.once("close", cancel);
		res.once("error", cancel);
		res.once("finish", () => {
			if (!active) return;
			const headers = publicHeaders(res, size);
			if (headers && size) {
				const body = Buffer.concat(chunks, size);
				stored.set(key, { headers, body, expires: Date.now() + ttlMs });
				used += size;
				for (const [oldest, evicted] of stored) {
					if (used <= maxBytes && stored.size <= maxEntries) break;
					stored.delete(oldest);
					used -= evicted.body.length;
				}
			}
			cancel();
		});
		next();
	};
	return { pages, invalidate };
}
