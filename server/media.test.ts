import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import sharp from "sharp";
import type {
	FileMedia,
	MediaListing,
} from "../src/components/studio/media-types.ts";
import { HttpError } from "./context.ts";
import { installMedia } from "./media.ts";

async function setup(t: TestContext) {
	const dataDir = await mkdtemp(join(tmpdir(), "firefly-media-"));
	const db = new DatabaseSync(":memory:");
	const app = express();
	const admin = express.Router();
	app.use(express.json());
	app.use("/api/admin", admin);
	installMedia({
		app,
		admin,
		db,
		dataDir,
		publicPosts: () => [],
		settings: () => ({
			title: "",
			subtitle: "",
			bannerTitle: "",
			bio: "",
			description: "",
			spamKeywords: "",
			commentsEnabled: false,
			moderateAll: false,
			imageQuality: 82,
			imageMaxEdge: 1024,
		}),
	});
	const errors: ErrorRequestHandler = (err, _req, res, _next) => {
		res
			.status(err instanceof HttpError ? err.status : 500)
			.json({ error: err.message });
	};
	app.use(errors);
	const server = app.listen(0, "127.0.0.1");
	await once(server, "listening");
	t.after(async () => {
		await new Promise<void>((resolve) => server.close(() => resolve()));
		db.close();
		await rm(dataDir, { recursive: true, force: true });
	});
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const request = (path: string, init?: RequestInit) =>
		fetch(`http://127.0.0.1:${address.port}${path}`, init);
	const media = (suffix: string, init?: RequestInit) =>
		request(`/api/admin/media${suffix}`, init);
	const upload = (query: string, name: string, data: Blob) => {
		const body = new FormData();
		body.append("file", data, name);
		return media(`?kind=${query}`, { method: "POST", body });
	};
	const folder = (name: string) =>
		media("/folders", {
			method: "POST",
			body: JSON.stringify({ kind: "images", folder: name }),
			headers: { "Content-Type": "application/json" },
		});
	const stored = () => readdir(join(dataDir, "uploads"));
	return { request, media, upload, folder, stored };
}

test("image folders keep gallery assets read-only and resize uploads with settings", async (t) => {
	const { request, media, upload, folder, stored } = await setup(t);
	const gallery: MediaListing = await (await media("?kind=images")).json();
	assert.equal(gallery.folder, "articles");
	for (const item of gallery.items) {
		assert.equal(item.readonly, true);
		assert.match(item.url, /^\/gallery\/articles\//);
		assert.equal(
			(await media(`/${encodeURIComponent(item.id)}`, { method: "DELETE" }))
				.status,
			404,
		);
	}
	assert.equal((await folder("算法图解")).status, 201);
	assert.equal((await folder("算法图解")).status, 409);
	const png = await sharp({
		create: { width: 2048, height: 1024, channels: 3, background: "#1c355a" },
	})
		.png()
		.toBuffer();
	const response = await upload(
		"images&folder=算法图解",
		"树[01].png",
		new Blob([new Uint8Array(png)]),
	);
	assert.equal(response.status, 201);
	const image: FileMedia = await response.json();
	assert.equal(image.name, "树[01].png");
	assert.equal(image.markdown, `![树\\[01\\]](${image.url})`);
	assert.equal(image.width, 1024);
	assert.equal(image.height, 512);
	assert.ok(image.originalSize > image.size);
	const full = await request(image.url);
	assert.equal(full.headers.get("content-type"), "image/webp");
	assert.equal(
		(await sharp(Buffer.from(await full.arrayBuffer())).metadata()).width,
		1024,
	);
	assert.ok(image.thumb);
	const thumb = await request(image.thumb);
	assert.equal(
		(await sharp(Buffer.from(await thumb.arrayBuffer())).metadata()).width,
		420,
	);
	const listed: MediaListing = await (
		await media("?kind=images&folder=算法图解")
	).json();
	assert.deepEqual(listed.items, [image]);
	assert.equal((await media(`/${image.id}`, { method: "DELETE" })).status, 200);
	assert.equal((await request(image.url)).status, 404);
	assert.deepEqual(await stored(), []);
});

test("attachment previews are plain text and public URLs force downloads", async (t) => {
	const { media, upload, request } = await setup(t);
	const code = `<script>alert(1)</script>\n${"x".repeat(65536)}`;
	const item: FileMedia = await (
		await upload("files", "线段树.cpp", new Blob([code]))
	).json();
	assert.equal(item.name, "线段树.cpp");
	assert.equal(item.markdown, `[线段树.cpp](${item.url})`);
	const result = await (await media(`/${item.id}/preview`)).json();
	assert.equal(result.text.length, 32768);
	assert.equal(result.truncated, true);
	const download = await request(item.url);
	assert.match(
		download.headers.get("content-disposition") ?? "",
		/^attachment;/,
	);
	assert.equal(
		download.headers.get("content-type"),
		"application/octet-stream",
	);
	assert.equal(download.headers.get("x-content-type-options"), "nosniff");
	assert.equal(await download.text(), code);
	assert.equal((await request(item.url.replace(".bin", ".webp"))).status, 404);
});

test("GIF frames survive conversion without upscaling and thumbnails are static", async (t) => {
	const { request, upload } = await setup(t);
	const pixels = Buffer.alloc(48 * 32 * 3 * 2);
	pixels.fill(255, pixels.length / 2);
	const gif = await sharp(pixels, {
		raw: { width: 48, height: 64, channels: 3, pageHeight: 32 },
	})
		.gif({ delay: [80, 80] })
		.toBuffer();
	const response = await upload(
		"images",
		"demo.gif",
		new Blob([new Uint8Array(gif)]),
	);
	assert.equal(response.status, 201);
	const item: FileMedia = await response.json();
	assert.equal(item.width, 48);
	assert.equal(item.height, 32);
	assert.ok(item.thumb);
	const pages = async (path: string) => {
		const data = await (await request(path)).arrayBuffer();
		return (
			(await sharp(Buffer.from(data), { animated: true }).metadata()).pages ?? 1
		);
	};
	assert.equal(await pages(item.url), 2);
	assert.equal(await pages(item.thumb), 1);
});

test("reject paths, invalid images, unsupported files and clean temporary data", async (t) => {
	const { upload, folder, stored, media } = await setup(t);
	assert.equal((await folder("../tmp")).status, 400);
	assert.equal((await media("?kind=images&folder=../test")).status, 400);
	assert.equal((await media("?kind=files&folder=articles")).status, 404);
	assert.equal(
		(await upload("images", "demo.png", new Blob(["<svg />"]))).status,
		415,
	);
	assert.equal(
		(await upload("files", "demo.html", new Blob(["<html>"]))).status,
		415,
	);
	assert.equal((await upload("files", "blank.txt", new Blob([]))).status, 400);
	assert.equal(
		(await upload("images", "corrupt.gif", new Blob(["GIF89a-not-a-gif"])))
			.status,
		422,
	);
	assert.deepEqual(await stored(), []);
});
