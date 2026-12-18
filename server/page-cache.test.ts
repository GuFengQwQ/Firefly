import assert from "node:assert/strict";
import { once } from "node:events";
import { type TestContext, test } from "node:test";
import express, { type RequestHandler } from "express";
import { createPageCache } from "./page-cache.ts";

async function setup(
	t: TestContext,
	render: RequestHandler,
	options?: Parameters<typeof createPageCache>[1],
	wrongHost = false,
) {
	const app = express();
	app.disable("x-powered-by");
	const server = app.listen(0, "127.0.0.1");
	await once(server, "listening");
	t.after(async () => {
		server.closeAllConnections();
		await new Promise<void>((resolve) => server.close(() => resolve()));
	});
	const address = server.address();
	assert.ok(address && typeof address === "object");
	const origin = new URL(`http://127.0.0.1:${address.port}`);
	const cache = createPageCache(
		wrongHost ? new URL("https://example.org") : origin,
		options,
	);
	app.use("/api/admin", cache.invalidate, (req, res) => {
		res.status(req.query.fail ? 409 : 200).json({ ok: !req.query.fail });
	});
	app.use(cache.pages, render);
	async function page(path = "/", init?: RequestInit) {
		const response = await fetch(origin.origin + path, {
			redirect: "manual",
			...init,
		});
		return {
			text: await response.text(),
			cache: response.headers.get("x-page-cache"),
			headers: response.headers,
			status: response.status,
		};
	}
	return page;
}

test("anonymous Astro streams are replayed byte-for-byte and keyed by exact canonical path", async (t) => {
	let renders = 0;
	const page = await setup(t, (req, res) => {
		renders++;
		res.writeHead(200, {
			"Content-Type": "text/html",
			Link: `<${req.path}>; rel=canonical`,
		});
		const bytes = Buffer.from("算法");
		res.write(bytes.subarray(0, 1));
		res.write(bytes.subarray(1));
		res.end(req.path);
	});
	for (const path of [
		"/",
		"/2/",
		"/11/",
		"/posts/a/b/",
		"/posts/%E7%AE%97%E6%B3%95/",
		"/series/",
		"/tags/",
		"/archive/",
		"/categories/",
	]) {
		const miss = await page(path);
		const before = renders;
		const hit = await page(path);
		assert.equal(miss.cache, "MISS");
		assert.equal(hit.cache, "HIT");
		assert.equal(renders, before);
		assert.equal(hit.text, `算法${path}`);
		assert.equal(hit.text, miss.text);
		assert.equal(hit.headers.get("link"), miss.headers.get("link"));
		assert.equal(hit.headers.get("content-type"), "text/html");
	}
});

test("non-public, ambiguous and credentialed requests neither fill nor hit public pages", async (t) => {
	let count = 0;
	const render: RequestHandler = (_req, res) => res.send(String(++count));
	const otherHost = await setup(t, render, {}, true);
	assert.equal((await otherHost()).cache, null);
	const page = await setup(t, render);
	for (const path of [
		"/?q=1",
		"/archive/?tag=code",
		"/posts/a/?x=/",
		"/posts/a%2Fb/",
		"/posts/%61/",
		"/posts/%xy/",
		"/posts//",
		"/posts/a",
		"/1/",
		"/friends/",
		"/admin/",
		"/studio-preview/",
		"/api/public/search",
		"/uploads/avatar.webp",
	]) {
		assert.equal((await page(path)).cache, null, path);
	}
	const original = await page();
	for (const headers of [
		{ cookie: "signed-in=true" },
		{ authorization: "demo" },
		{ range: "bytes=0-20" },
		{ "x-forwarded-host": "other.test" },
		{ "x-forwarded-proto": "https" },
		{ forwarded: "host=other.test" },
		{ "cache-control": "no-store" },
		{ "if-none-match": '"a"' },
	] as Record<string, string>[]) {
		const bypassed = await page("/", { headers });
		assert.equal(bypassed.cache, null);
		assert.notEqual(bypassed.text, original.text);
	}
	for (const method of ["HEAD", "POST"])
		assert.equal((await page("/", { method })).cache, null);
	assert.equal((await page()).text, original.text);
});

test("private, varied, non-HTML, redirected and failed responses are never replayed", async (t) => {
	let status = 200;
	let headers: Record<string, string> = {};
	let render = 0;
	const page = await setup(t, (_req, res) => {
		res.writeHead(status, { "Content-Type": "text/html", ...headers });
		res.end(String(++render));
	});
	for (headers of [
		{ "Set-Cookie": "key=value" },
		{ Vary: "Accept-Language" },
		{ "Cache-Control": "private" },
		{ "Cache-Control": "no-store" },
		{ "Content-Type": "application/json" },
		{ "Content-Encoding": "identity" },
		{ "Content-Range": "bytes 0-1/2" },
	]) {
		assert.notEqual((await page()).text, (await page()).text);
	}
	headers = {};
	for (status of [301, 404, 500])
		assert.notEqual((await page()).text, (await page()).text);
});

test("only successful publication, series and settings writes clear all affected pages", async (t) => {
	let renders = 0;
	const page = await setup(t, (_req, res) => res.send(String(++renders)));
	const before = await page();
	await page("/api/admin/posts/1?fail=1", { method: "PUT" });
	await page("/api/admin/comments/1", { method: "DELETE" });
	await page("/api/admin/settings");
	assert.equal((await page()).text, before.text);
	for (const [method, path] of [
		["POST", "/posts"],
		["PUT", "/posts/1"],
		["DELETE", "/posts/1"],
		["POST", "/posts/1/move"],
		["PATCH", "/series/3"],
		["PUT", "/settings"],
	]) {
		const old = await page("/posts/demo/");
		assert.equal((await page()).cache, "HIT");
		await page(`/api/admin${path}`, { method });
		assert.equal((await page()).cache, "MISS");
		assert.notEqual((await page("/posts/demo/")).text, old.text);
	}
});

test("parallel cold requests share one render, but an invalidated render cannot refill the cache", async (t) => {
	const start = Promise.withResolvers<void>();
	const finish = Promise.withResolvers<void>();
	let count = 0;
	const page = await setup(t, async (req, res) => {
		const id = ++count;
		res.type("html").write(`render ${id}`);
		if (req.path === "/" && id === 1) {
			start.resolve();
			await finish.promise;
		} else {
			await new Promise((resolve) => setTimeout(resolve, 20));
		}
		res.end(" done");
	});
	const old = page();
	await start.promise;
	await page("/api/admin/posts/1", { method: "DELETE" });
	const hits = await Promise.all(Array.from({ length: 6 }, () => page()));
	assert.equal(count, 2);
	assert.ok(hits.every(({ text }) => text === "render 2 done"));
	finish.resolve();
	assert.equal((await old).text, "render 1 done");
	assert.equal((await page()).text, "render 2 done");
});

test("LRU count, byte budget, per-page ceiling and TTL limit memory and staleness", async (t) => {
	const render: RequestHandler = (req, res) => res.send(req.path);
	for (const options of [{ maxEntries: 2 }, { maxBytes: 10 }]) {
		const page = await setup(t, render, options);
		await page("/");
		await page("/2/");
		await page("/");
		await page("/series/");
		assert.equal((await page()).cache, "HIT");
		assert.equal((await page("/2/")).cache, "MISS");
	}
	const oversized = await setup(t, render, { maxPageBytes: 4 });
	assert.equal((await oversized("/series/")).text, "/series/");
	assert.equal((await oversized("/series/")).cache, "MISS");
	const expired = await setup(t, render, { ttlMs: 0 });
	await expired();
	assert.equal((await expired()).cache, "MISS");
});

test("an interrupted stream is discarded and the next complete response can be cached", async (t) => {
	let interrupted = true;
	const page = await setup(t, (_req, res) => {
		if (interrupted) {
			interrupted = false;
			res.type("html").write("partial");
			res.destroy();
			return;
		}
		res.send("complete");
	});
	await assert.rejects(page());
	assert.equal((await page()).text, "complete");
	assert.equal((await page()).cache, "HIT");
});
