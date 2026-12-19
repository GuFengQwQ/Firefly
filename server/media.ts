import { randomUUID } from "node:crypto";
import {
	existsSync,
	lstatSync,
	mkdirSync,
	readdirSync,
	statSync,
	unlinkSync,
} from "node:fs";
import { open, rename, statfs, unlink } from "node:fs/promises";
import { basename, dirname, extname, join } from "node:path";
import type { Request, Response } from "express";
import multer from "multer";
import sharp from "sharp";
import {
	artworkFolders,
	type FileMedia,
	type MediaKind,
	mediaAccept,
} from "../src/components/studio/media-types.ts";
import potentialText from "../src/data/studio-potential.json" with {
	type: "json",
};
import { HttpError, type StudioContext } from "./context.ts";
import {
	imageFiles,
	type RepositoryImage,
	repositoryImages,
	safeFolder,
} from "./media-sources.ts";
import { installProjectFiles } from "./project-files.ts";

const defaults = { images: "articles", files: "attachments" };
const pinned = [defaults.images, ...Object.values(artworkFolders)];
function folderRank(folder: string) {
	const index = pinned.indexOf(folder);
	return index < 0 ? pinned.length : index;
}
const diskReserve = 128 * 1024 ** 2;
const textTypes = mediaAccept.text.split(",");
const fileTypes = [...textTypes, ...mediaAccept.files.split(",")];
const imageTypes = mediaAccept.images.split(",");

type MediaRow = Omit<FileMedia, "url" | "thumb" | "readonly" | "markdown">;

function parseKind(kind: unknown): MediaKind {
	if (kind === "images" || kind === "files") return kind;
	throw new HttpError(400, "请选择图片或附件");
}

function parseFolder(name: unknown) {
	if (
		typeof name !== "string" ||
		!safeFolder.test(name.trim()) ||
		/^(con|prn|aux|nul|com\d|lpt\d)$/i.test(name.trim())
	)
		throw new HttpError(
			400,
			"文件夹名限 1 到 40 个字符，可使用中英文、数字、空格、短横线和下划线",
		);
	return name.trim();
}

function folderPath(input: unknown) {
	if (
		typeof input !== "string" ||
		input.length > 512 ||
		input.split("/").length > 16
	)
		throw new HttpError(400, "目录路径过长或无效");
	return input.split("/").map(parseFolder).join("/");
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

function originalDetails({ folder, name, size }: RepositoryImage) {
	const url =
		"/gallery/" +
		encodeURIComponent(folder) +
		"/" +
		encodeURIComponent(name).replaceAll("(", "%28").replaceAll(")", "%29");
	const item = mediaDetails(
		{
			id: url,
			kind: "images",
			folder,
			name,
			size,
			originalSize: size,
			width: null,
			height: null,
		},
		url,
	);
	if (folder === artworkFolders.potential && Object.hasOwn(potentialText, name))
		item.description = potentialText[name as keyof typeof potentialText];
	if (
		existsSync(join("dist/client/gallery-previews", folder, `${name}.webp`))
	) {
		item.thumb = `${url.replace("/gallery/", "/gallery-previews/")}.webp`;
	}
	return item;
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
	tempName: string,
) {
	// Check both the declared request length and the actual file stream. A
	// reverse proxy may forward the body in chunks, without Content-Length.
	const { availableBytes: remaining } = await uploadSpace(dest);
	if (req.aborted || res.destroyed) throw new HttpError(400, "上传已取消");
	if (!remaining || Number(req.headers["content-length"]) > remaining)
		throw insufficientSpace();
	const upload = multer({
		storage: multer.diskStorage({
			destination: dest,
			filename: (_req, _file, done) => done(null, tempName),
		}),
		defParamCharset: "utf8",
		limits: { fields: 0, files: 1, parts: 1, fileSize: remaining },
		fileFilter(_req, file, done) {
			try {
				file.originalname = parseName(file.originalname, kind);
			} catch (error) {
				return done(error as Error);
			}
			done(null, true);
		},
	}).single("file");
	await new Promise<void>((resolve, reject) => {
		upload(req, res, (error) => {
			if (!error) return resolve();
			if (error instanceof HttpError) return reject(error);
			if (["LIMIT_FILE_SIZE", "ENOSPC", "EDQUOT"].includes(error.code))
				return reject(insufficientSpace());
			reject(new HttpError(400, "每次请选择一个有效文件"));
		});
	});
	if (!req.file?.size) throw new HttpError(400, "文件不能为空");
	return req.file;
}

async function uploadSpace(dest: string) {
	const space = await statfs(dest);
	const totalBytes = Math.min(
		Number.MAX_SAFE_INTEGER - 1,
		space.blocks * space.bsize,
	);
	return {
		totalBytes,
		usedBytes: Math.max(0, totalBytes - space.bavail * space.bsize),
		availableBytes: Math.max(
			0,
			Math.min(totalBytes, space.bavail * space.bsize - diskReserve),
		),
	};
}

function insufficientSpace() {
	return new HttpError(507, "磁盘空间不足，请清理空间并为系统预留 128 MiB");
}

export function installMedia(ctx: StudioContext) {
	const { app, admin, db, dataDir, settings } = ctx;
	const storage = join(dataDir, "uploads");
	mkdirSync(storage, { recursive: true, mode: 0o700 });
	if (!lstatSync(storage).isDirectory()) throw new Error("上传目录不可用");

	// Resolve only registered media folders under persistent storage. Never
	// follow a junction or symlink from there into a release or another volume.
	function directory(kind: MediaKind, folder: string, create: boolean) {
		let dir = storage;
		for (const part of [parseKind(kind), ...folderPath(folder).split("/")]) {
			dir = join(dir, part);
			let entry = lstatSync(dir, { throwIfNoEntry: false });
			if (!entry && create) {
				mkdirSync(dir, { mode: 0o700 });
				entry = lstatSync(dir);
			}
			if (!entry?.isDirectory()) throw new HttpError(404, "媒体目录不可用");
		}
		return dir;
	}

	// Files uploaded before nested folders were introduced stay in place.
	function storedFile(item: MediaRow, name: string) {
		let file = join(storage, name);
		if (!lstatSync(file, { throwIfNoEntry: false }))
			file = join(directory(item.kind, item.folder, false), name);
		if (!lstatSync(file, { throwIfNoEntry: false })?.isFile())
			throw new HttpError(404, "文件不存在");
		return file;
	}
	// Recover stale, uncommitted files left by an abrupt process shutdown.
	for (const entry of readdirSync(storage, { withFileTypes: true })) {
		if (
			!entry.isFile() ||
			!/^\.upload-[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}\.part$/.test(
				entry.name,
			)
		)
			continue;
		const path = join(storage, entry.name);
		if (Date.now() - statSync(path).mtimeMs > 24 * 3600_000) unlinkSync(path);
	}
	sharp.concurrency(1);
	sharp.cache({ memory: 16, files: 0, items: 16 });
	db.exec(
		"CREATE TABLE IF NOT EXISTS media_folders (kind TEXT, name TEXT, PRIMARY KEY(kind,name));" +
			"CREATE TABLE IF NOT EXISTS media (id TEXT PRIMARY KEY, kind TEXT, folder TEXT, name TEXT, " +
			"size INTEGER, originalSize INTEGER, width INTEGER, height INTEGER, " +
			"FOREIGN KEY(kind,folder) REFERENCES media_folders(kind,name));" +
			"CREATE TABLE IF NOT EXISTS media_private (id TEXT PRIMARY KEY REFERENCES media(id) ON DELETE CASCADE);" +
			"CREATE INDEX IF NOT EXISTS media_folder ON media(kind,folder)",
	);
	const addFolder = db.prepare(
		"INSERT OR IGNORE INTO media_folders(kind,name) VALUES (?,?)",
	);
	const repository = repositoryImages();
	const copyProject = installProjectFiles(
		ctx,
		repository.values(),
		originalDetails,
	);
	const originals = [...repository.values()].map(originalDetails);
	for (const [kind, folder] of Object.entries(defaults))
		addFolder.run(kind, folder);
	for (const folder of new Set(originals.map((item) => item.folder)))
		addFolder.run("images", folder);

	// Posts are imported after the media routes are installed. Only include
	// the original SegTree diagrams already linked from published Markdown.
	const diagramName = /^image(?:-[1-3])?\.webp$/;
	function diagrams(requested?: string) {
		if (requested !== undefined && !diagramName.test(requested)) return [];
		const files = imageFiles(dataDir, "post-assets", "SegTree");
		if (
			!files.length ||
			!db
				.prepare(
					"SELECT 1 FROM sqlite_master WHERE type='table' AND name='posts'",
				)
				.get()
		)
			return [];
		const linked = db.prepare(
			"SELECT 1 FROM posts WHERE draft=0 AND (instr(body, ?) OR instr(body, ?)) LIMIT 1",
		);
		return files.filter(
			({ name }) =>
				(!requested || name === requested) &&
				diagramName.test(name) &&
				!repository.has(`SegTree/${name}`) &&
				linked.get(`](/post-assets/${name})`, `](/gallery/SegTree/${name})`),
		);
	}

	// The path used by sendFile always comes from a verified index entry,
	// never from a request parameter. Keep gallery URLs stable across builds.
	app.get("/gallery/:folder/:name", (req, res, next) => {
		const { folder, name } = req.params;
		const source =
			repository.get(`${folder}/${name}`) ??
			(folder === "SegTree" ? diagrams(name)[0] : undefined);
		if (!source) return next();
		res.set("X-Content-Type-Options", "nosniff");
		res.sendFile(source.path, { maxAge: "1h" });
	});

	function folderFor(kind: MediaKind, input: unknown) {
		const folder = folderPath(input ?? defaults[kind]);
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
		const parent =
			req.body?.parent == null ? "" : folderFor(kind, req.body.parent);
		const name = parseFolder(req.body?.folder);
		const folder = folderPath(parent ? `${parent}/${name}` : name);
		directory(kind, folder, true);
		if (!addFolder.run(kind, folder).changes)
			throw new HttpError(409, "此文件夹已存在");
		res.status(201).json({ folder });
	});

	admin.get("/media", async (req, res) => {
		const kind = parseKind(req.query.kind);
		const imported = kind === "images" ? diagrams().map(originalDetails) : [];
		if (imported.length) addFolder.run("images", "SegTree");
		const folder = folderFor(kind, req.query.folder);
		const folders = db
			.prepare(
				"SELECT f.name, COUNT(m.id) AS count FROM media_folders f " +
					"LEFT JOIN media m ON f.kind=m.kind AND f.name=m.folder WHERE f.kind=? " +
					"GROUP BY f.name ORDER BY f.name = ? DESC, f.name COLLATE NOCASE",
			)
			.all(kind, defaults[kind]) as { name: string; count: number }[];
		const rows = db
			.prepare(
				"SELECT * FROM media WHERE kind=? AND folder=? ORDER BY rowid DESC",
			)
			.all(kind, folder) as MediaRow[];
		const items = rows.map((row) => mediaDetails(row));
		if (kind === "images") {
			folders.sort((a, b) => folderRank(a.name) - folderRank(b.name));
			for (const original of [...originals, ...imported]) {
				const match = folders.find((f) => f.name === original.folder);
				if (match) match.count++;
				if (original.folder === folder) items.push(original);
			}
		}
		res.json({
			folder,
			folders,
			items,
			...(await uploadSpace(storage)),
		});
	});

	// Only one upload/decoder at a time on the small host. Stage on the same
	// volume so even a multi-GiB attachment is published by a single rename.
	let busy = false;
	admin.post("/media", async (req, res) => {
		const kind = parseKind(req.query.kind);
		const folder = folderFor(kind, req.query.folder);
		if (busy) throw new HttpError(429, "正在处理上一个文件，请稍后重试");
		const id = randomUUID();
		const target = join(directory(kind, folder, true), id);
		const tempName = `.upload-${id}.part`;
		let item: FileMedia;
		busy = true;
		try {
			// Only an explicit authenticated POST can turn a private project
			// resource into a public copy. Use the same staging/decoder as uploads.
			const fromProject = req.is("application/json");
			if (fromProject) {
				if (typeof req.body?.source !== "string")
					throw new HttpError(400, "请选择项目文件");
				parseName(basename(req.body.source), kind);
			}
			const file = fromProject
				? await copyProject(
						req.body.source,
						join(storage, tempName),
						(await uploadSpace(storage)).availableBytes,
					)
				: await receiveFile(req, res, kind, storage, tempName);
			if (!file.size) throw new HttpError(400, "文件不能为空");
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
			if (res.destroyed) throw new HttpError(400, "上传已取消");
			item = mediaDetails({
				id,
				kind,
				folder,
				name,
				originalSize: file.size,
				...info,
			});
			db.exec("BEGIN IMMEDIATE");
			try {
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
				if (
					fromProject &&
					/^(?:src\/assets\/studio-|public\/studio-cards\/)/i.test(
						req.body.source,
					)
				)
					db.prepare("INSERT INTO media_private(id) VALUES (?)").run(id);
				db.exec("COMMIT");
			} catch (error) {
				db.exec("ROLLBACK");
				throw error;
			}
		} catch (error) {
			// Multer also cleans up on abort. Include the predetermined path here
			// for filesystem errors where it never returned a file descriptor.
			await Promise.allSettled(
				[
					join(storage, tempName),
					`${target}.bin`,
					`${target}.webp`,
					`${target}.thumb.webp`,
				].map((path) => unlink(path)),
			);
			if (req.aborted || res.destroyed) return;
			throw error;
		} finally {
			busy = false;
		}
		res.status(201).json(item);
	});

	admin.get("/media/:id/preview", async (req, res) => {
		const item = getItem(req.params.id);
		if (
			item.kind !== "files" ||
			!textTypes.includes(extname(item.name).toLowerCase())
		)
			throw new HttpError(415, "此文件仅提供下载");
		const prefix = await readPrefix(
			storedFile(item, `${item.id}.bin`),
			32 * 1024,
		);
		res.json({
			text: prefix.toString("utf8"),
			truncated: item.size > prefix.length,
		});
	});

	admin.delete("/media/:id", async (req, res) => {
		const item = getItem(req.params.id);
		const target = storedFile(
			item,
			item.id + (item.kind === "images" ? ".webp" : ".bin"),
		);
		await unlink(target);
		db.prepare("DELETE FROM media WHERE id=?").run(item.id);
		if (item.kind === "images")
			await unlink(join(dirname(target), `${item.id}.thumb.webp`)).catch(
				() => {},
			);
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
		res.sendFile(storedFile(item, req.params.name), {
			dotfiles: "allow",
			maxAge: "1h",
		});
	});
}
