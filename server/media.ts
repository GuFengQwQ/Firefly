import { randomUUID } from "node:crypto";
import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { open, rename, statfs, unlink } from "node:fs/promises";
import { extname, join } from "node:path";
import type { Request, Response } from "express";
import multer from "multer";
import sharp from "sharp";
import {
	type FileMedia,
	type MediaKind,
	mediaAccept,
} from "../src/components/studio/media-types.ts";
import { HttpError, type StudioContext } from "./context.ts";

const defaults = { images: "articles", files: "attachments" };
const limits = { images: 20, files: 32 };
const MiB = 1024 ** 2;
const textTypes = mediaAccept.text.split(",");
const fileTypes = [...textTypes, ...mediaAccept.files.split(",")];
const imageTypes = mediaAccept.images.split(",");
const safeFolder = /^[\p{L}\p{N}_-][\p{L}\p{N}_ -]{0,39}$/u;

type MediaRow = Omit<FileMedia, "url" | "thumb" | "readonly" | "markdown">;

function parseKind(kind: unknown): MediaKind {
	if (kind === "images" || kind === "files") return kind;
	throw new HttpError(400, "请选择图片或附件");
}

function parseFolder(name: unknown) {
	if (typeof name !== "string" || !safeFolder.test(name.trim()))
		throw new HttpError(
			400,
			"文件夹名限 1 到 40 个字符，可使用中英文、数字、空格、短横线和下划线",
		);
	return name.trim();
}

function parseName(original: string, kind: MediaKind) {
	const name = original.normalize("NFC").trim();
	if (
		!name ||
		Buffer.byteLength(name) > 200 ||
		/[\p{Cc}\p{Cf}<>:"/\\|?*]/u.test(name)
	)
		throw new HttpError(400, "文件名过长或含不支持的字符");
	const allowed = kind === "images" ? imageTypes : fileTypes;
	if (!allowed.includes(extname(name).toLowerCase()))
		throw new HttpError(415, "不支持此格式，请选择其他文件或打包为 ZIP 附件");
	return name;
}

function mediaDetails(row: MediaRow, original?: string): FileMedia {
	const image = row.kind === "images";
	const url = original ?? `/uploads/${row.id}${image ? ".webp" : ".bin"}`;
	const label = (
		image ? row.name.slice(0, -extname(row.name).length) : row.name
	).replace(/[\\[\]<>*_&]/g, "\\$&");
	return {
		...row,
		readonly: !!original,
		url,
		thumb: image ? (original ?? `/uploads/${row.id}.thumb.webp`) : null,
		markdown: `${image ? "!" : ""}[${label}](${url})`,
	};
}

// Repository assets stay in place across deployments. Never derive a disk path
// from a folder or filename supplied by a client.
function scanGallery() {
	const gallery = ["dist/client/gallery", "public/gallery"].find((dir) =>
		existsSync(dir),
	);
	const originals: FileMedia[] = [];
	if (!gallery) return originals;
	for (const dir of readdirSync(gallery, { withFileTypes: true })) {
		if (!dir.isDirectory() || !safeFolder.test(dir.name)) continue;
		const base = join(gallery, dir.name);
		for (const file of readdirSync(base, { withFileTypes: true })) {
			if (
				!file.isFile() ||
				!imageTypes.includes(extname(file.name).toLowerCase())
			)
				continue;
			const size = statSync(join(base, file.name)).size;
			const url =
				"/gallery/" +
				encodeURIComponent(dir.name) +
				"/" +
				encodeURIComponent(file.name)
					.replaceAll("(", "%28")
					.replaceAll(")", "%29");
			const item = mediaDetails(
				{
					id: url,
					kind: "images",
					folder: dir.name,
					name: file.name,
					size,
					originalSize: size,
					width: null,
					height: null,
				},
				url,
			);
			if (
				existsSync(
					join("dist/client/gallery-previews", dir.name, `${file.name}.webp`),
				)
			)
				item.thumb = `${url.replace("/gallery/", "/gallery-previews/")}.webp`;
			originals.push(item);
		}
	}
	return originals;
}

async function readPrefix(path: string, length: number) {
	const file = await open(path, "r");
	try {
		const { buffer, bytesRead } = await file.read(
			Buffer.alloc(length),
			0,
			length,
			0,
		);
		return buffer.subarray(0, bytesRead);
	} finally {
		await file.close();
	}
}

async function convertImage(
	path: string,
	target: string,
	maxEdge: number,
	quality: number,
) {
	// Reject disguised SVG/PDF before a decoder sees them. Bound total decoded
	// pixels including animation frames, then generate the thumbnail from WebP.
	const signature = (await readPrefix(path, 16)).toString("latin1");
	if (
		!signature.startsWith("\x89PNG\r\n\x1a\n") &&
		!/^(\xff\xd8\xff|GIF8[79]a|RIFF[\s\S]{4}WEBP|[\s\S]{4}ftypavi[fs])/.test(
			signature,
		)
	)
		throw new HttpError(415, "请选择有效的 JPEG、PNG、WebP、GIF 或 AVIF 图片");
	try {
		const source = sharp(path, {
			limitInputPixels: 50_000_000,
			animated: true,
		});
		const meta = await source.metadata();
		if ((meta.pages ?? 1) === 1) source.autoOrient();
		const info = await source
			.resize(maxEdge, maxEdge, { fit: "inside", withoutEnlargement: true })
			.webp({ quality, effort: 3, smartSubsample: true })
			.toFile(`${target}.webp`);
		await sharp(`${target}.webp`)
			.resize(420, 320, { fit: "inside", withoutEnlargement: true })
			.webp({ quality: 78, effort: 2 })
			.toFile(`${target}.thumb.webp`);
		return {
			width: info.width,
			height: info.pageHeight ?? info.height,
			size: info.size,
		};
	} catch {
		throw new HttpError(
			422,
			"图片无法处理，请确认文件完整且所有帧合计不超过 5000 万像素",
		);
	}
}

async function receiveFile(
	req: Request,
	res: Response,
	kind: MediaKind,
	dest: string,
) {
	const upload = multer({
		dest,
		defParamCharset: "utf8",
		limits: { fields: 0, files: 1, parts: 1, fileSize: limits[kind] * MiB },
	}).single("file");
	await new Promise<void>((resolve, reject) => {
		upload(req, res, (error) => {
			if (!error) return resolve();
			if (error.code === "LIMIT_FILE_SIZE")
				return reject(new HttpError(413, `单个文件最大 ${limits[kind]} MiB`));
			reject(new HttpError(400, "每次请选择一个有效文件"));
		});
	});
	if (!req.file?.size) {
		if (req.file) await unlink(req.file.path);
		throw new HttpError(400, "文件不能为空");
	}
	return req.file;
}

export function installMedia({
	app,
	admin,
	db,
	dataDir,
	settings,
}: StudioContext) {
	const storage = join(dataDir, "uploads");
	mkdirSync(storage, { recursive: true, mode: 0o700 });
	sharp.concurrency(1);
	sharp.cache({ memory: 16, files: 0, items: 16 });
	db.exec(
		"CREATE TABLE IF NOT EXISTS media_folders (kind TEXT, name TEXT, PRIMARY KEY(kind,name));" +
			"CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, kind TEXT, folder TEXT, name TEXT, " +
			"size INTEGER, originalSize INTEGER, width INTEGER, height INTEGER, " +
			"FOREIGN KEY(kind,folder) REFERENCES media_folders(kind,name));" +
			"CREATE INDEX IF NOT EXISTS media_folder ON media(kind,folder)",
	);
	const addFolder = db.prepare(
		"INSERT OR IGNORE INTO media_folders(kind,name) VALUES (?,?)",
	);
	const originals = scanGallery();
	for (const [kind, folder] of Object.entries(defaults))
		addFolder.run(kind, folder);
	for (const item of originals) addFolder.run("images", item.folder);

	function folderFor(kind: MediaKind, input: unknown) {
		const folder = parseFolder(input ?? defaults[kind]);
		if (
			!db
				.prepare("SELECT 1 FROM media_folders WHERE kind=? AND name=?")
				.get(kind, folder)
		)
			throw new HttpError(404, "文件夹不存在");
		return folder;
	}

	function getItem(id: string) {
		const item = db.prepare("SELECT * FROM media WHERE id=?").get(id);
		if (!item) throw new HttpError(404, "文件不存在");
		return item as MediaRow;
	}

	admin.post("/media/folders", (req, res) => {
		const kind = parseKind(req.body?.kind);
		const folder = parseFolder(req.body?.folder);
		if (!addFolder.run(kind, folder).changes)
			throw new HttpError(409, "此文件夹已存在");
		res.status(201).json({ folder });
	});

	admin.get("/media", (req, res) => {
		const kind = parseKind(req.query.kind);
		const folder = folderFor(kind, req.query.folder);
		const folders = db
			.prepare(
				"SELECT f.name, COUNT(m.id) AS count FROM media_folders f " +
					"LEFT JOIN media m ON f.kind=m.kind AND f.name=m.folder WHERE f.kind=? " +
					"GROUP BY f.name ORDER BY f.name",
			)
			.all(kind) as { name: string; count: number }[];
		const rows = db
			.prepare(
				"SELECT * FROM media WHERE kind=? AND folder=? ORDER BY rowid DESC",
			)
			.all(kind, folder) as MediaRow[];
		const items = rows.map((row) => mediaDetails(row));
		if (kind === "images") {
			for (const original of originals) {
				const match = folders.find((f) => f.name === original.folder);
				if (match) match.count++;
				if (original.folder === folder) items.push(original);
			}
		}
		res.json({ folder, folders, items });
	});

	// Serialize uploads on the 1 GiB host. Multer streams a single file to
	// a random temporary name, outside the web root.
	let busy = false;
	admin.post("/media", async (req, res) => {
		const kind = parseKind(req.query.kind);
		const folder = folderFor(kind, req.query.folder);
		if (busy) throw new HttpError(429, "正在处理上一个文件，请稍后重试");
		busy = true;
		try {
			const space = await statfs(storage);
			if (space.bavail * space.bsize < 128 * MiB)
				throw new HttpError(507, "磁盘可用空间不足 128 MiB");
			const file = await receiveFile(req, res, kind, storage);
			const id = randomUUID();
			const target = join(storage, id);
			try {
				const name = parseName(file.originalname, kind);
				let info: Pick<MediaRow, "width" | "height" | "size"> = {
					width: null,
					height: null,
					size: file.size,
				};
				if (kind === "images") {
					const { imageMaxEdge, imageQuality } = settings();
					info = await convertImage(
						file.path,
						target,
						imageMaxEdge,
						imageQuality,
					);
					await unlink(file.path);
				} else {
					await rename(file.path, `${target}.bin`);
				}
				db.prepare(
					"INSERT INTO media(id,kind,folder,name,size,originalSize,width,height) VALUES (?,?,?,?,?,?,?,?)",
				).run(
					id,
					kind,
					folder,
					name,
					info.size,
					file.size,
					info.width,
					info.height,
				);
				res.status(201).json(
					mediaDetails({
						id,
						kind,
						folder,
						name,
						originalSize: file.size,
						...info,
					}),
				);
			} catch (error) {
				await Promise.allSettled(
					[
						file.path,
						`${target}.bin`,
						`${target}.webp`,
						`${target}.thumb.webp`,
					].map((path) => unlink(path)),
				);
				throw error;
			}
		} finally {
			busy = false;
		}
	});

	admin.get("/media/:id/preview", async (req, res) => {
		const item = getItem(req.params.id);
		if (
			item.kind !== "files" ||
			!textTypes.includes(extname(item.name).toLowerCase())
		)
			throw new HttpError(415, "此文件仅提供下载");
		const prefix = await readPrefix(join(storage, `${item.id}.bin`), 32 * 1024);
		res.json({
			text: prefix.toString("utf8"),
			truncated: item.size > prefix.length,
		});
	});

	admin.delete("/media/:id", async (req, res) => {
		const item = getItem(req.params.id);
		const target = join(storage, item.id);
		await unlink(target + (item.kind === "images" ? ".webp" : ".bin"));
		db.prepare("DELETE FROM media WHERE id=?").run(item.id);
		if (item.kind === "images")
			await unlink(`${target}.thumb.webp`).catch(() => {});
		res.json({ deleted: true });
	});

	app.get("/uploads/:name", (req, res) => {
		const match = /^([a-f\d-]{36})\.(bin|webp|thumb\.webp)$/.exec(
			req.params.name,
		);
		if (!match) throw new HttpError(404, "文件不存在");
		const item = getItem(match[1]);
		if ((match[2] === "bin") !== (item.kind === "files"))
			throw new HttpError(404, "文件不存在");
		res.set("X-Content-Type-Options", "nosniff");
		res.set("Content-Security-Policy", "default-src 'none'; sandbox");
		if (item.kind === "files")
			res.attachment(item.name).type("application/octet-stream");
		else res.type("image/webp");
		res.sendFile(req.params.name, { root: storage, maxAge: "1h" });
	});
}
