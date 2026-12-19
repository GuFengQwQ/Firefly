import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { once } from "node:events";
import {
	link,
	mkdir,
	mkdtemp,
	readFile,
	rm,
	symlink,
	writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import sharp from "sharp";
import type { FileMedia } from "../src/components/studio/media-types.ts";
import { secureApi } from "./auth.ts";
import { HttpError } from "./context.ts";
import { installMedia } from "./media.ts";
import { installProjectFiles } from "./project-files.ts";
import { defaultSettings } from "./settings.ts";

const image = Buffer.from(
	"iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=",
	"base64",
);
const privatePaths = [
	".git/config",
	".env.studio",
	"app.env",
	".firefly/studio.sqlite",
	"database.sqlite-wal",
	"node_modules/lib/data.png",
	"storage/note.txt",
	"src/config/galleryConfig.ts",
	"src/config/siteConfig.ts",
	"src/config/commentConfig.ts",
	"public/gallery/encrypted-test/picture.png",
	"dist/client/gallery/encrypted-test/picture.png",
	"src/credentials.json",
	"key.pem",
	"logs/debug.log",
	"README.md",
	"package.json",
	"server/index.ts",
	"src/config/fontConfig.ts",
	"src/编辑/page.astro",
	"src/icons/vector.svg",
	"src/编辑/other.zip",
	"dist/client/thumb.png",
	"storage/never.png",
	"data/private.png",
	"public/files/.env",
	"public/attachments/cert.pem",
	"public/files/not-a-file.html",
	"public/files/credentials.json",
	"public/files/studio.sqlite",
	"public/files/secret.txt",
	"public/attachments2/source.txt",
	"public/avatar.json",
];

async function setup(t: TestContext) {
	const tmp = await mkdtemp(join(tmpdir(), "project-files-"));
	const root = join(tmp, "release");
	const dataDir = join(root, "storage");
	const files = {
		"src/编辑/标题 #1.png": image,
		"src/assets/images/avatar.webp": await sharp(image).webp().toBuffer(),
		"src/assets/images/extra.png": image,
		"public/files/子目录/long.txt": "前".repeat(14_000),
		"public/attachments/empty.txt": "",
		"public/attachments/source.txt": "正文",
		"public/attachments/binary.zip": Buffer.from([0, 1, 2]),
		"public/attachments/binary.txt": Buffer.from([0, 1, 2]),
		"src/编辑/not-an-image.jpg": "<html></html>",
		"public/gallery/articles/cover.png": image,
		"docs/video/deep/image.png": image,
		"docs/video/deep/banner.png": image,
	};
	for (const [path, value] of Object.entries(files)) {
		const filename = join(root, path);
		await mkdir(dirname(filename), { recursive: true });
		await writeFile(filename, value);
	}
	for (const path of privatePaths) {
		await mkdir(dirname(join(root, path)), { recursive: true });
		await writeFile(
			join(root, path),
			path.endsWith(".png") ? image : "fixture",
		);
	}
	await symlink(tmp, join(root, "external"), "junction");
	await symlink(join(root, "src"), join(root, "internal"), "junction");
	await link(join(root, "app.env"), join(root, "public/files/other.txt"));
	if (process.platform !== "win32")
		await symlink(join(root, "app.env"), join(root, "public/files/alias.txt"));

	const app = express();
	const admin = express.Router();
	const db = new DatabaseSync(":memory:");
	const password = randomUUID();
	const origin = new URL("http://localhost/");
	app.use(express.json());
	secureApi(app, admin, origin, password);
	// Capture the fixture as the release root at installation only.
	const previous = process.cwd();
	const install = () => {
		process.chdir(root);
		try {
			const ctx = {
				app,
				admin,
				db,
				dataDir,
				settings: () => defaultSettings,
				publicPosts: () => [],
			};
			installMedia(ctx);
			// Exercise staging failures separately, without mounting duplicate routes.
			return installProjectFiles({ ...ctx, admin: express.Router() }, []);
		} finally {
			process.chdir(previous);
		}
	};
	const copy = install();
	const errors: ErrorRequestHandler = (error, _req, res, _next) => {
		res
			.status(error instanceof HttpError ? error.status : 500)
			.json({ error: error.message });
	};
	app.use(errors);
	const server = app.listen(0, "127.0.0.1");
	await once(server, "listening");
	t.after(async () => {
		server.closeAllConnections();
		await new Promise<void>((done) => server.close(() => done()));
		db.close();
		await rm(tmp, { recursive: true, force: true });
	});
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const base = `http://127.0.0.1:${address.port}`;
	const signed = await fetch(`${base}/api/admin/login`, {
		method: "POST",
		headers: { origin: origin.origin, "Content-Type": "application/json" },
		body: JSON.stringify({ username: "admin", password }),
	});
	const cookie = signed.headers.get("set-cookie")?.split(";")[0];
	assert.ok(cookie);
	const request = (suffix: string, path?: string, method = "GET") =>
		fetch(
			base +
				"/api/admin/media/" +
				suffix +
				(path === undefined ? "" : `?path=${encodeURIComponent(path)}`),
			{ method, headers: { cookie } },
		);
	const project = async (
		path?: string,
	): Promise<{ path: string; folders: string[]; items: FileMedia[] }> => {
		const result = await request("project", path);
		assert.equal(result.status, 200);
		return result.json();
	};
	return {
		root,
		base,
		request,
		project,
		copy,
		publish: (source: string, kind: string) =>
			fetch(`${base}/api/admin/media?kind=${kind}`, {
				method: "POST",
				headers: {
					cookie,
					origin: origin.origin,
					"Content-Type": "application/json",
				},
				body: JSON.stringify({ source }),
			}),
		temp: join(dataDir, "copy.part"),
	};
}

test("project navigation is authenticated, relative and independent of public gallery aliases", async (t) => {
	const { base, request, project } = await setup(t);
	const start = await project();
	assert.equal(start.path, "");
	assert.deepEqual(start.folders, ["docs", "public", "src"]);
	assert.deepEqual(start.items, []);
	assert.deepEqual((await project("src")).folders, ["assets", "编辑"]);
	assert.deepEqual((await project("docs/video")).folders, ["deep"]);
	assert.deepEqual((await project("public/files")).folders, ["子目录"]);
	assert.deepEqual((await project("public/files")).items, []);
	assert.deepEqual((await project("public")).folders, [
		"attachments",
		"files",
		"gallery",
	]);
	const folder = await project("src/编辑");
	assert.equal(folder.items.length, 1);
	const [graphic] = folder.items;
	assert.ok(graphic?.readonly);
	assert.equal(graphic.kind, "images");
	assert.equal(graphic.id, "src/编辑/标题 #1.png");
	assert.equal(graphic.folder, folder.path);
	assert.equal(
		graphic.url,
		`/api/admin/media/project/file?path=${encodeURIComponent(graphic.id)}`,
	);
	assert.equal(graphic.thumb, graphic.url);
	assert.equal(graphic.markdown, "");
	const [publicItem] = (await project("public/gallery/articles")).items;
	assert.equal(publicItem.id, "public/gallery/articles/cover.png");
	assert.equal(publicItem.markdown, "![cover](/gallery/articles/cover.png)");
	assert.equal(publicItem.url, "/gallery/articles/cover.png");
	const mixed = await project("src/assets/images");
	assert.equal(mixed.items.length, 2);
	assert.ok(mixed.items.find((item) => item.name === "avatar.webp")?.markdown);
	assert.equal(
		mixed.items.find((item) => item.name === "extra.png")?.markdown,
		"",
	);
	for (const endpoint of [
		"project",
		"project/file",
		"project/preview",
		"shortcuts",
	])
		assert.equal(
			(await fetch(`${base}/api/admin/media/${endpoint}?path=README.md`))
				.status,
			401,
		);
	const calls = await Promise.all([request("shortcuts"), request("shortcuts")]);
	for (const res of calls)
		assert.deepEqual(await res.json(), {
			paths: [
				"docs/video/deep",
				"public/attachments",
				"public/files/子目录",
				"src/assets/images",
				"src/编辑",
			],
		});
});

test("publishing a private bitmap yields insertable Markdown and public WebP without exposing sources", async (t) => {
	const { base, publish, project, root } = await setup(t);
	const [source] = (await project("src/编辑")).items;
	assert.equal(source.markdown, "");
	assert.equal((await fetch(base + source.url)).status, 401);
	for (const name of ["package.json", "server/index.ts"]) {
		assert.equal((await publish(name, "files")).status, 404);
	}
	const response = await publish(source.id, "images");
	assert.equal(response.status, 201);
	const item: FileMedia = await response.json();
	assert.equal(item.markdown, `![标题 #1](${item.url})`);
	assert.equal(item.readonly, false);
	assert.equal(item.width, 1);
	assert.equal(item.height, 1);
	for (const path of [item.url, item.thumb]) {
		assert.ok(path);
		const result = await fetch(base + path);
		assert.equal(result.status, 200);
		assert.equal(result.headers.get("content-type"), "image/webp");
		assert.equal(
			(await sharp(Buffer.from(await result.arrayBuffer())).metadata()).format,
			"webp",
		);
	}
	assert.deepEqual(await readFile(join(root, source.id)), image);
});

test("hidden, linked, absolute, invalid and private paths are excluded from every project read", async (t) => {
	const { root, request, copy, temp } = await setup(t);
	for (const path of [
		...privatePaths,
		"public/files/alias.txt",
		"internal/编辑/标题 #1.png",
		"public/files/other.txt",
		"external/release/src/编辑/标题 #1.png",
		"../image.png",
		"src//编辑/标题 #1.png",
		"./src/编辑/标题 #1.png",
		"src\\编辑\\标题 #1.png",
		"README.md:stream.png",
		"C:/folder.png",
		join(root, "src/编辑/标题 #1.png"),
		"src/编辑/not-an-image.jpg",
		"public/files/../../package.json",
	]) {
		for (const endpoint of ["project/file", "project/preview"])
			assert.equal((await request(endpoint, path)).status, 404, path);
		await assert.rejects(copy(path, temp, 1000), { status: 404 });
	}
	for (const path of [
		"internal",
		"external",
		"node_modules",
		"storage",
		".git",
		"..",
		"README.md",
		"dist",
		"dist/client",
		"server",
		"src/config",
		"src/icons",
	])
		assert.equal((await request("project", path)).status, 404);
	assert.equal((await request("project/file", "")).status, 400);
	assert.equal((await request("project/preview", "src")).status, 404);
	assert.equal((await request("project?path=docs&path=src")).status, 400);
});

test("project reads stream attachments, inline only bitmaps and bound UTF-8 preview size", async (t) => {
	const { request } = await setup(t);
	const png = await request("project/file", "src/编辑/标题 #1.png");
	assert.equal(png.headers.get("content-type"), "image/png");
	assert.equal(png.headers.get("content-disposition"), null);
	assert.match(png.headers.get("cache-control") ?? "", /no-store/);
	assert.deepEqual(Buffer.from(await png.arrayBuffer()), image);
	for (const path of [
		"public/attachments/source.txt",
		"public/attachments/binary.zip",
		"public/files/子目录/long.txt",
	]) {
		const download = await request("project/file", path, "HEAD");
		assert.equal(download.status, 200);
		assert.match(
			download.headers.get("content-disposition") ?? "",
			/^attachment/,
		);
		assert.match(
			download.headers.get("content-type") ?? "",
			/^application\/octet-stream/,
		);
		assert.equal(download.headers.get("x-content-type-options"), "nosniff");
		assert.match(
			download.headers.get("content-security-policy") ?? "",
			/sandbox/,
		);
	}
	const preview = await request(
		"project/preview",
		"public/files/子目录/long.txt",
	);
	assert.deepEqual(await preview.json(), {
		text: "前".repeat(Math.floor(32768 / 3)),
		truncated: true,
	});
	assert.equal(
		(await request("project/preview", "public/attachments/binary.txt")).status,
		415,
	);
	assert.equal(
		(await request("project/preview", "public/attachments/binary.zip")).status,
		415,
	);
	assert.equal(
		(await request("project/preview", "src/编辑/标题 #1.png")).status,
		415,
	);
});

test("confirmed import copies project bytes once and never mutates the source", async (t) => {
	const { copy, temp, root } = await setup(t);
	const id = "public/attachments/source.txt";
	await assert.rejects(copy(id, temp, 5), { status: 507 });
	await assert.rejects(copy("public/attachments/empty.txt", temp, 12), {
		status: 400,
	});
	assert.deepEqual(await copy(id, temp, 6), {
		originalname: "source.txt",
		size: 6,
		path: temp,
	});
	assert.equal(await readFile(temp, "utf8"), "正文");
	await assert.rejects(copy(id, temp, 6), { code: "EEXIST" });
	assert.equal(await readFile(join(root, id), "utf8"), "正文");
	const png = "src/编辑/标题 #1.png";
	const saved = await copy(png, `${temp}.png`, image.length);
	assert.equal(saved.originalname, "标题 #1.png");
	assert.deepEqual(await readFile(saved.path), image);
	assert.equal((await sharp(saved.path).metadata()).width, 1);
	assert.deepEqual(await readFile(join(root, png)), image);
});
