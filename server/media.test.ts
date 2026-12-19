import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import {
	mkdir,
	mkdtemp,
	readdir,
	readFile,
	rm,
	symlink,
	utimes,
	writeFile,
} from "node:fs/promises";
import { request as httpRequest, type IncomingMessage } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import sharp from "sharp";
import { defaults } from "../src/components/studio/display.ts";
import type {
	FileMedia,
	MediaKind,
	MediaListing,
} from "../src/components/studio/media-types.ts";
import { namecards } from "../src/components/studio/namecards.ts";
import { blogUrl } from "../src/components/studio/urls.ts";
import potentialText from "../src/data/studio-potential.json" with {
	type: "json",
};
import { parseDisplay } from "./appearance.ts";
import { HttpError } from "./context.ts";
import { installMedia } from "./media.ts";
import { repositoryImages } from "./media-sources.ts";
import { defaultSettings } from "./settings.ts";

async function setup(t: TestContext, prepare?: (dir: string) => Promise<void>) {
	const dataDir = await mkdtemp(join(tmpdir(), "firefly-media-"));
	if (prepare) {
		const dir = join(dataDir, "uploads");
		await mkdir(dir);
		await prepare(dir);
	}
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
			...defaultSettings,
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
		server.closeAllConnections();
		await new Promise<void>((resolve) => server.close(() => resolve()));
		db.close();
		await rm(dataDir, { recursive: true, force: true });
	});
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const base = `http://127.0.0.1:${address.port}`;
	const request = (path: string, init?: RequestInit) =>
		fetch(base + path, init);
	const media = (suffix: string, init?: RequestInit) =>
		request(`/api/admin/media${suffix}`, init);
	const upload = (query: string, name: string, data: Blob) => {
		const body = new FormData();
		body.append("file", data, name);
		return media(`?kind=${query}`, { method: "POST", body });
	};
	const folder = (name: string, parent?: string, kind: MediaKind = "images") =>
		media("/folders", {
			method: "POST",
			body: JSON.stringify({ kind, folder: name, parent }),
			headers: { "Content-Type": "application/json" },
		});
	const stored = async () => {
		const entries = await readdir(join(dataDir, "uploads"), {
			recursive: true,
			withFileTypes: true,
		});
		return entries.filter((file) => file.isFile()).map((file) => file.name);
	};
	const begin = (headers: Record<string, string> = {}) =>
		httpRequest(`${base}/api/admin/media?kind=files`, {
			method: "POST",
			headers: {
				"Content-Type": "multipart/form-data; boundary=test-data",
				...headers,
			},
		});
	return { request, media, upload, folder, stored, begin, db, dataDir };
}

test("repository skips private albums, unlisted sources and game interface assets", async (t) => {
	const root = await mkdtemp(join(tmpdir(), "media-sources-"));
	t.after(() => rm(root, { recursive: true, force: true }));
	for (const path of [
		"dist/client/gallery/猫/玩具.webp",
		"dist/client/gallery/encrypted-test/secret.jpg",
		"dist/client/gallery/猫/.private.webp",
		"dist/client/gallery/猫/card.svg",
		"dist/client/favicon/site.ico",
		"dist/client/favicon/logo.png",
		"dist/client/pio/models/avatar.png",
		"dist/client/studio-cards/normal_1-thumb.webp",
		"dist/client/studio-cards/unlisted.webp",
		"src/assets/images/DesktopWallpaper/d2.webp",
		"src/assets/images/DesktopWallpaper/unused.webp",
		"src/assets/images/temporary.webp",
		"src/assets/studio-watch/card.png",
		"src/content/posts/draft/secret.webp",
	]) {
		await mkdir(join(root, path, ".."), { recursive: true });
		await writeFile(join(root, path), "fixture");
	}
	assert.deepEqual([...repositoryImages(root).keys()].sort(), [
		"DesktopWallpaper/d2.webp",
		"favicon/logo.png",
		"猫/玩具.webp",
	]);
});

test("the gallery offers every card variant and potential illustration as a full-size wallpaper", async (t) => {
	const { media, request } = await setup(t);
	const names = namecards.map((card) =>
		card.operator
			? `${card.operator} · ${card.name}.webp`
			: `${card.name}.webp`,
	);
	for (const folder of ["名片", "好友名片", "表盘名片", "潜能插画"]) {
		const listing: MediaListing = await (
			await media(`?kind=images&folder=${encodeURIComponent(folder)}`)
		).json();
		const files = listing.items.map((item) => item.name);
		if (folder === "潜能插画") {
			assert.equal(files.length, 112);
			assert.ok(files.includes("管理员（女）·潜能一·记忆网纸.webp"));
			assert.ok(files.includes("祀·潜能五·不浊.webp"));
			const descriptions = Object.fromEntries(
				listing.items
					.filter((item) => item.description?.trim())
					.map((item) => [item.name, item.description]),
			);
			assert.equal(Object.keys(descriptions).length, 109);
			assert.deepEqual(descriptions, potentialText);
			assert.equal(descriptions["祀·潜能五·不浊.webp"], "潇洒人间，不染烟尘。");
			for (const name of files) {
				const info = await sharp(
					join("src/assets/studio-potential", name),
				).metadata();
				assert.deepEqual([info.width, info.height], [2048, 1152], name);
			}
		} else {
			assert.deepEqual(files.sort(), names.toSorted());
			assert.ok(listing.items.every((item) => item.description === undefined));
		}
		for (const item of listing.items) {
			assert.ok(item.readonly);
			assert.equal(
				decodeURIComponent(item.url),
				`/gallery/${folder}/${item.name}`,
			);
			assert.equal(
				parseDisplay({ ...defaults, wallpaper: item.url }).wallpaper,
				item.url,
			);
		}
		const sample = listing.items.find((image) => image.name.includes("不浊"));
		assert.ok(sample);
		const response = await request(sample.url);
		assert.equal(response.status, 200);
		const metadata = await sharp(await response.arrayBuffer()).metadata();
		assert.equal(metadata.format, "webp");
		if (folder === "名片" || folder === "潜能插画")
			assert.ok(metadata.width >= 1920);
	}
});

test("all bundled media groups provide read-only images with stable public URLs", async (t) => {
	const { media, request } = await setup(t);
	const groups = {
		articles: "SegTree.webp",
		friends: "Rouming.webp",
		DesktopWallpaper: "d1.webp",
		MobileWallpaper: "m7.webp",
		logo: "Hikari-64x64.webp",
		avatar: "avatar.webp",
		effects: "sakura.webp",
		favicon: "Tairitsu-64x64.webp",
	};
	for (const [folder, name] of Object.entries(groups)) {
		const listing: MediaListing = await (
			await media(`?kind=images&folder=${folder}`)
		).json();
		assert.equal(listing.folder, folder);
		assert.equal(
			listing.folders.find((f) => f.name === folder)?.count,
			listing.items.length,
		);
		assert.ok(listing.items.every((item) => item.readonly));
		const item = listing.items.find((image) => image.name === name);
		assert.ok(item);
		assert.equal(item.url, `/gallery/${folder}/${name}`);
		assert.equal(blogUrl(item.url), `https://blog.gufengqwq.top${item.url}`);
		assert.equal(
			parseDisplay({ ...defaults, wallpaper: item.url }).wallpaper,
			item.url,
		);
		const image = await request(item.url, { method: "HEAD" });
		assert.equal(image.status, 200);
		assert.equal(image.headers.get("content-type"), "image/webp");
		assert.equal(Number(image.headers.get("content-length")), item.size);
	}
	for (const url of [
		"/gallery/studio-watch/card.png",
		"/gallery/DesktopWallpaper/%2E%2E%2Favatar.webp",
		"/gallery/logo/unknown.webp",
	]) {
		assert.equal((await request(url)).status, 404);
	}
});

test("SegTree only exposes imported diagrams still referenced by a public article", async (t) => {
	const { db, dataDir, media, request } = await setup(t);
	const dir = join(dataDir, "post-assets");
	await mkdir(dir);
	for (const name of [
		"image.webp",
		"image-1.webp",
		"image-2.webp",
		"private.webp",
	])
		await writeFile(join(dir, name), "fixture");
	db.exec("CREATE TABLE posts(body TEXT, draft INTEGER)");
	const insert = db.prepare("INSERT INTO posts VALUES (?,?)");
	insert.run("![visible](/post-assets/image.webp)", 0);
	insert.run("![private](/post-assets/image-1.webp)", 1);
	const listing: MediaListing = await (
		await media("?kind=images&folder=SegTree")
	).json();
	assert.deepEqual(
		listing.items.map((item) => item.name),
		["image.webp"],
	);
	assert.equal((await request("/gallery/SegTree/image.webp")).status, 200);
	assert.equal((await request("/gallery/SegTree/image-1.webp")).status, 404);
	db.exec(
		"UPDATE posts SET body='![alias](/gallery/SegTree/image.webp)' WHERE draft=0",
	);
	assert.equal((await request("/gallery/SegTree/image.webp")).status, 200);
	db.exec("UPDATE posts SET draft=1");
	assert.equal((await request("/gallery/SegTree/image.webp")).status, 404);
});

const multipartFile =
	'--test-data\r\nContent-Disposition: form-data; name="file"; filename="archive.zip"\r\nContent-Type: application/zip\r\n\r\n';

test("startup cleanup only removes old partial files from the uploader", async (t) => {
	const fresh = `.upload-${randomUUID()}.part`;
	const { stored } = await setup(t, async (dir) => {
		await writeFile(join(dir, fresh), "uploading");
		const old = new Date(Date.now() - 48 * 3600_000);
		for (const name of [
			`.upload-${randomUUID()}.part`,
			"backup.part",
			`${randomUUID()}.bin`,
		]) {
			const path = join(dir, name);
			await writeFile(path, "older file");
			await utimes(path, old, old);
		}
	});
	const files = await stored();
	assert.equal(files.length, 3);
	assert.ok(
		files.includes(fresh) &&
			files.includes("backup.part") &&
			files.some((name) => name.endsWith(".bin")),
	);
});

test("chunked attachment larger than the old proxy limit streams to disk and supports ranged downloads", async (t) => {
	const { request, begin, stored, media } = await setup(t);
	const stream = begin();
	const response = once(stream, "response");
	stream.write(multipartFile);
	const block = Buffer.alloc(1024 * 1024, 0x41);
	for (let i = 0; i < 40; i++) {
		if (!stream.write(block)) await once(stream, "drain");
	}
	stream.end("end\r\n--test-data--\r\n");
	const [reply] = (await response) as [IncomingMessage];
	assert.equal(reply.statusCode, 201);
	let body = "";
	for await (const part of reply) body += part;
	const item: FileMedia = JSON.parse(body);
	assert.equal(item.size, 40 * block.length + 3);
	assert.deepEqual(await stored(), [`${item.id}.bin`]);
	const tail = await request(item.url, { headers: { Range: "bytes=-5" } });
	assert.equal(tail.status, 206);
	assert.equal(await tail.text(), "AAend");
	assert.equal((await media(`/${item.id}`, { method: "DELETE" })).status, 200);
	assert.deepEqual(await stored(), []);
});

test("disconnect removes incomplete data without publishing or blocking the next upload", async (t) => {
	const { begin, stored, media, upload } = await setup(t);
	const interrupted = begin();
	interrupted.on("error", () => {});
	t.after(() => {
		interrupted.destroy();
	});
	interrupted.write(multipartFile);
	interrupted.write(Buffer.alloc(256 * 1024));
	await t.waitFor(async () =>
		assert.match((await stored())[0] || "", /\.part$/),
	);
	interrupted.destroy();
	await t.waitFor(async () => assert.deepEqual(await stored(), []));
	const listing: MediaListing = await (await media("?kind=files")).json();
	assert.deepEqual(listing.items, []);
	assert.equal(
		(await upload("files", "again.txt", new Blob(["ok"]))).status,
		201,
	);
});

test("reject a declared request larger than available disk space before reading the body", async (t) => {
	const { begin, media, stored } = await setup(t);
	const listing: MediaListing = await (await media("?kind=files")).json();
	assert.ok(
		typeof listing.availableBytes === "number" &&
			typeof listing.totalBytes === "number" &&
			typeof listing.usedBytes === "number" &&
			Number.isSafeInteger(listing.usedBytes) &&
			listing.usedBytes >= 0 &&
			listing.usedBytes <= listing.totalBytes &&
			listing.availableBytes >= 0 &&
			listing.availableBytes <= listing.totalBytes &&
			listing.totalBytes < Number.MAX_SAFE_INTEGER,
	);
	assert.equal(
		listing.availableBytes,
		Math.max(0, listing.totalBytes - listing.usedBytes - 128 * 1024 ** 2),
	);
	const stream = begin({
		"Content-Length": String(Number.MAX_SAFE_INTEGER),
	});
	t.after(() => {
		stream.destroy();
	});
	const response = once(stream, "response", {
		signal: AbortSignal.timeout(3000),
	});
	stream.flushHeaders();
	const [reply] = (await response) as [IncomingMessage];
	assert.equal(reply.statusCode, 507);
	reply.resume();
	assert.deepEqual(await stored(), []);
});

test("nested folders keep attachments and images separate with stable public URLs", async (t) => {
	const { dataDir, folder, media, request, stored, upload } = await setup(t);
	const storage = join(dataDir, "uploads");
	const path = "归档/算法 01/图论";
	const attachment = new Blob(["shortest path"]);
	const png = await sharp({
		create: { width: 16, height: 12, channels: 3, background: "#122030" },
	})
		.png()
		.toBuffer();
	const image = new Blob([new Uint8Array(png)]);
	for (const kind of ["files", "images"] as const) {
		assert.equal((await folder("归档", undefined, kind)).status, 201);
		assert.equal((await folder("算法 01", "归档", kind)).status, 201);
		const created = await folder("图论", "归档/算法 01", kind);
		assert.equal(created.status, 201);
		assert.deepEqual(await created.json(), { folder: path });
		assert.equal((await folder("图论", "归档/算法 01", kind)).status, 409);
		assert.equal((await folder("图论", "归档", kind)).status, 201);
		const query = `${kind}&folder=${encodeURIComponent(path)}`;
		const response =
			kind === "files"
				? await upload(query, "笔记.txt", attachment)
				: await upload(query, "示例.png", image);
		assert.equal(response.status, 201);
		const item: FileMedia = await response.json();
		assert.equal(item.folder, path);
		const listing: MediaListing = await (await media(`?kind=${query}`)).json();
		assert.equal(listing.folder, path);
		assert.deepEqual(listing.items, [item]);
		for (const name of ["归档", "归档/算法 01", "归档/图论", path]) {
			assert.equal(
				listing.folders.find((f) => f.name === name)?.count,
				name === path ? 1 : 0,
			);
		}
		const file = `${item.id}.${kind === "files" ? "bin" : "webp"}`;
		const dir = join(storage, kind, path);
		assert.equal(item.url, `/uploads/${file}`);
		assert.equal(
			(await request(`/uploads/${kind}/${path}/${file}`)).status,
			404,
		);
		const full = await request(item.url);
		assert.equal(full.status, 200);
		assert.deepEqual(
			Buffer.from(await full.arrayBuffer()),
			await readFile(join(dir, file)),
		);
		if (kind === "images") {
			const preview = `${item.id}.thumb.webp`;
			assert.equal(item.thumb, `/uploads/${preview}`);
			const thumb = await request(item.thumb);
			assert.equal(thumb.status, 200);
			assert.deepEqual(
				Buffer.from(await thumb.arrayBuffer()),
				await readFile(join(dir, preview)),
			);
		} else {
			assert.deepEqual(await (await media(`/${item.id}/preview`)).json(), {
				text: "shortest path",
				truncated: false,
			});
		}
		assert.equal(
			(await media(`/${item.id}`, { method: "DELETE" })).status,
			200,
		);
		assert.equal((await request(item.url)).status, 404);
		if (item.thumb) assert.equal((await request(item.thumb)).status, 404);
		assert.deepEqual(await stored(), []);
	}
});

test("folder names are single segments and parents must exist within the selected kind", async (t) => {
	const { folder, media, upload, stored } = await setup(t);
	assert.equal((await folder("图解", "找不到")).status, 404);
	assert.equal((await folder("图解", "attachments")).status, 404);
	assert.equal((await folder("图解", "articles", "files")).status, 404);
	for (const name of [
		"图/解",
		"图\\解",
		"",
		".",
		"..",
		"aux",
		"COM1",
		"x".repeat(41),
	]) {
		assert.equal((await folder(name, "articles")).status, 400, name);
	}
	for (const parent of [
		"articles/..",
		"/articles",
		"articles/",
		"articles//图",
		"articles\\图",
		"articles/./图",
		"articles/NUL",
		Array(13).fill("x".repeat(40)).join("/"),
	]) {
		assert.equal((await folder("图解", parent)).status, 400, parent);
		assert.equal(
			(await media(`?kind=images&folder=${encodeURIComponent(parent)}`)).status,
			400,
		);
	}
	let path = "attachments";
	for (let depth = 2; depth <= 16; depth++) {
		assert.equal((await folder("a", path, "files")).status, 201);
		path += "/a";
	}
	assert.equal((await folder("a", path, "files")).status, 400);
	assert.equal(
		(await upload("files&folder=attachments%2F..", "test.txt", new Blob(["x"])))
			.status,
		400,
	);
	assert.equal(
		(
			await upload(
				"files&folder=attachments%2Funknown",
				"test.txt",
				new Blob(["x"]),
			)
		).status,
		404,
	);
	assert.deepEqual(await stored(), []);
});

test("media operations do not follow a directory link outside uploads", async (t) => {
	const { dataDir, folder, upload } = await setup(t);
	const outside = join(dataDir, "outside");
	const files = join(dataDir, "uploads", "files");
	await mkdir(outside);
	await mkdir(files, { recursive: true });
	await symlink(
		outside,
		join(files, "attachments"),
		process.platform === "win32" ? "junction" : "dir",
	);
	assert.equal((await folder("archive", "attachments", "files")).status, 404);
	assert.equal((await upload("files", "log.txt", new Blob(["x"]))).status, 404);
	assert.deepEqual(await readdir(outside), []);
});

test("legacy flat uploads can still be downloaded, previewed and deleted", async (t) => {
	const { dataDir, db, media, request, stored } = await setup(t);
	const storage = join(dataDir, "uploads");
	const file = randomUUID();
	const image = randomUUID();
	const insert = db.prepare(
		"INSERT INTO media (id,kind,folder,name,size,originalSize) VALUES (?,?,?,?,?,?)",
	);
	insert.run(file, "files", "attachments", "note.txt", 4, 4);
	insert.run(image, "images", "articles", "cover.webp", 5, 5);
	await writeFile(join(storage, `${file}.bin`), "note");
	await writeFile(join(storage, `${image}.webp`), "cover");
	await writeFile(join(storage, `${image}.thumb.webp`), "thumb");
	for (const [name, expected] of [
		[`${file}.bin`, "note"],
		[`${image}.webp`, "cover"],
		[`${image}.thumb.webp`, "thumb"],
	]) {
		const res = await request(`/uploads/${name}`);
		assert.equal(res.status, 200);
		assert.equal(await res.text(), expected);
	}
	assert.deepEqual(await (await media(`/${file}/preview`)).json(), {
		text: "note",
		truncated: false,
	});
	for (const id of [file, image]) {
		assert.equal((await media(`/${id}`, { method: "DELETE" })).status, 200);
	}
	assert.deepEqual(await stored(), []);
});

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
