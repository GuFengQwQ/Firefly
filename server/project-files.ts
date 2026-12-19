import { constants, createWriteStream } from "node:fs";
import {
	type FileHandle,
	lstat,
	open,
	readdir,
	realpath,
} from "node:fs/promises";
import { basename, extname, join, relative, resolve, sep } from "node:path";
import { pipeline } from "node:stream/promises";
import {
	type FileMedia,
	mediaAccept,
} from "../src/components/studio/media-types.ts";
import { galleryConfig } from "../src/config/galleryConfig.ts";
import { HttpError, type StudioContext } from "./context.ts";
import { type RepositoryImage, repositoryImages } from "./media-sources.ts";

const previewSize = 32 * 1024;
const textTypes = new Set(mediaAccept.text.split(","));
const attachmentTypes = new Set([
	...mediaAccept.files.split(","),
	...textTypes,
]);
const imageTypes = new Map([
	[".png", "image/png"],
	[".apng", "image/png"],
	[".jpeg", "image/jpeg"],
	[".jpg", "image/jpeg"],
	[".gif", "image/gif"],
	[".webp", "image/webp"],
	[".avif", "image/avif"],
	[".bmp", "image/bmp"],
	[".ico", "image/x-icon"],
]);
const protectedAlbums = new Set(
	galleryConfig.albums
		.filter((album) => album.password)
		.map((album) => album.id.toLowerCase()),
);
const privateNames =
	/(?:^|[._-])(?:env|dotenv|secrets?|passwords?|passwd|credentials?|api[-_]?keys?|tokens?|authorized_keys|known_hosts|id_(?:rsa|dsa|ecdsa|ed25519)|service[-_]?account|keystore|pem|key|pfx|p12|p8|pkcs12|ppk|jks|sqlite\d*|db\d*|bak)(?:$|[._-])/i;
const privateConfig =
	/^(?:(?:site|gallery|comment)config|auth|config[.-]local)(?:[.-]|$)/i;
const excluded =
	/^(?:dist|node_modules|logs?|backups?|private|credentials|database|uploads|cache|tmp|temp|test-results|playwright-report)$/i;

function missing(): never {
	throw new HttpError(404, "项目文件或目录不存在");
}

// A path is always relative to the running release. Apply the same component
// policy to listings, shortcuts and direct requests, including Windows aliases.
function allowed(name: string) {
	return (
		!!name &&
		!/^[.\s]|[.\s]$|[<>:"/\\|?*\p{Cc}\p{Cf}]/u.test(name) &&
		!excluded.test(name) &&
		!privateNames.test(name) &&
		!privateConfig.test(name) &&
		!/^(?:con|nul|aux|prn|com\d|lpt\d)(?:\.|$)/i.test(name)
	);
}

function queryPath(value: unknown, directory = false) {
	if (directory && (value === undefined || value === "")) return "";
	if (typeof value !== "string" || !value || value.length > 4096)
		throw new HttpError(400, "请提供项目相对路径");
	if (!value.split("/").every(allowed)) missing();
	return value;
}

function child(folder: string, name: string) {
	return folder ? `${folder}/${name}` : name;
}

function imageType(path: string) {
	return imageTypes.get(extname(path).toLowerCase());
}

function eligible(path: string) {
	return (
		!!imageType(path) ||
		(/^public\/(?:files|attachments)\//.test(path) &&
			attachmentTypes.has(extname(path).toLowerCase()))
	);
}

// SVG and HTML are not project media. Check bitmap headers before including
// an item in navigation or opening it for download or import.
function isBitmap(type: string, header: string) {
	switch (type) {
		case "image/png":
			return header.startsWith("\x89PNG\r\n\x1a\n");
		case "image/jpeg":
			return header.startsWith("\xff\xd8\xff");
		case "image/gif":
			return /^GIF8[79]a/.test(header);
		case "image/webp":
			return /^RIFF[\s\S]{4}WEBP/.test(header);
		case "image/avif":
			return /^.{4}ftypavi[fs]/s.test(header);
		case "image/bmp":
			return header.startsWith("BM");
		case "image/x-icon":
			return header.startsWith("\0\0\x01\0");
		default:
			return false;
	}
}

async function prefix(handle: FileHandle, bytes: number) {
	const { buffer, bytesRead } = await handle.read(
		Buffer.alloc(bytes),
		0,
		bytes,
		0,
	);
	return buffer.subarray(0, bytesRead);
}

function textPreview(data: Buffer, truncated: boolean) {
	try {
		// A multibyte character at the cutoff belongs to the unshown suffix.
		const text = new TextDecoder("utf-8", { fatal: true }).decode(data, {
			stream: truncated,
		});
		if (!text.includes("\0")) return { text, truncated };
	} catch {
		// Unknown encodings and binary data are still available for download.
	}
	throw new HttpError(415, "此文件仅提供下载");
}

export function installProjectFiles(
	{ admin, dataDir }: StudioContext,
	repository: Iterable<RepositoryImage> = repositoryImages().values(),
	publicDetails?: (source: RepositoryImage) => FileMedia,
) {
	const root = process.cwd();
	const pathFromRoot = (file: string) =>
		relative(root, file).split(sep).join("/");
	const storage = pathFromRoot(resolve(dataDir)).toLowerCase();
	const gallery = new Map<string, RepositoryImage>();
	for (const source of repository) {
		gallery.set(pathFromRoot(source.path), source);
	}

	function visible(path: string) {
		const key = path.toLowerCase();
		if (
			!storage ||
			key === storage ||
			key.startsWith(`${storage}/`) ||
			key === "data" ||
			key.startsWith("data/")
		)
			return false;
		const album = /^public\/gallery(?:-previews)?\/([^/]+)/.exec(key);
		return !album || !protectedAlbums.has(album[1]);
	}

	// Do not follow links even if their targets are still under the root.
	// The canonical check also rejects alternate filename spellings on Windows.
	async function locate(path: string, directory: boolean) {
		if (!visible(path)) missing();
		let current = root;
		const parts = path ? path.split("/") : [];
		for (const [index, name] of parts.entries()) {
			current = join(current, name);
			const info = await lstat(current).catch(missing);
			if (directory || index < parts.length - 1) {
				if (!info.isDirectory()) missing();
			} else if (!info.isFile() || info.nlink !== 1) missing();
		}
		if (pathFromRoot(await realpath(current).catch(missing)) !== path)
			missing();
		return current;
	}

	function projectItem(folder: string, name: string, size: number): FileMedia {
		const id = child(folder, name);
		const source = gallery.get(id);
		if (source && publicDetails)
			return { ...publicDetails(source), id, name, folder };
		const url = `/api/admin/media/project/file?path=${encodeURIComponent(id)}`;
		const bitmap = !!imageType(name);
		return {
			id,
			folder,
			name,
			kind: bitmap ? "images" : "files",
			size,
			originalSize: size,
			width: null,
			height: null,
			readonly: true,
			url,
			thumb: bitmap ? url : null,
			markdown: "",
		};
	}

	async function list(path: string) {
		const dir = await locate(path, true);
		const entries = await readdir(dir, { withFileTypes: true }).catch(missing);
		return entries.filter(
			(entry) =>
				(entry.isDirectory() || entry.isFile()) &&
				allowed(entry.name) &&
				visible(child(path, entry.name)),
		);
	}

	async function openFile(value: unknown) {
		const path = queryPath(value);
		if (!eligible(path)) missing();
		const target = await locate(path, false);
		const handle = await open(
			target,
			constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0),
		).catch(missing);
		try {
			// Verify the descriptor, then use that same open file for all reads.
			const info = await handle.stat();
			const current = await lstat(target).catch(missing);
			if (
				!info.isFile() ||
				info.nlink !== 1 ||
				info.ino !== current.ino ||
				info.dev !== current.dev ||
				pathFromRoot(await realpath(target).catch(missing)) !== path
			)
				missing();
			const type = imageType(path);
			if (
				type &&
				!isBitmap(type, (await prefix(handle, 16)).toString("latin1"))
			)
				missing();
			return { path, handle, size: info.size };
		} catch (error) {
			await handle.close();
			throw error;
		}
	}

	admin.get("/media/project/preview", async (req, res) => {
		const { path, handle, size } = await openFile(req.query.path);
		try {
			if (!textTypes.has(extname(path).toLowerCase()))
				throw new HttpError(415, "此文件仅提供下载");
			res.json(
				textPreview(await prefix(handle, previewSize), size > previewSize),
			);
		} finally {
			await handle.close();
		}
	});

	admin.get("/media/project/file", async (req, res) => {
		const { path, handle, size } = await openFile(req.query.path);
		try {
			res.set({
				"Cache-Control": "private, no-store",
				"X-Content-Type-Options": "nosniff",
				"Content-Security-Policy": "default-src 'none'; sandbox",
				"Cross-Origin-Resource-Policy": "same-origin",
				"Content-Length": String(size),
			});
			const type = imageType(path);
			if (type) res.type(type);
			else res.attachment(basename(path)).type("application/octet-stream");
			if (req.method === "HEAD" || !size) res.end();
			else
				await pipeline(
					handle.createReadStream({ start: 0, end: size - 1 }),
					res,
				);
		} finally {
			await handle.close();
		}
	});

	// Build the two navigation views together. Only retain folders with media
	// below them. The cache is never used as authorization to read a file.
	async function indexProject() {
		const folders = new Map<
			string,
			{ folders: string[]; files: { name: string; size: number }[] }
		>();
		const paths: string[] = [];
		async function walk(path: string): Promise<boolean> {
			const entries = await list(path).catch(() => []);
			const children: string[] = [];
			const files: { name: string; size: number }[] = [];
			const candidates: string[] = [];
			for (const entry of entries) {
				const id = child(path, entry.name);
				if (entry.isDirectory()) {
					if (await walk(id)) children.push(entry.name);
				} else if (eligible(id)) candidates.push(id);
			}
			// Limit the number of open descriptors even in the artwork folders.
			for (let i = 0; i < candidates.length; i += 8)
				await Promise.all(
					candidates.slice(i, i + 8).map(async (id) => {
						const opened = await openFile(id).catch(() => null);
						if (!opened) return;
						await opened.handle.close();
						files.push({ name: basename(id), size: opened.size });
					}),
				);
			if (path && !children.length && !files.length) return false;
			if (files.some(({ name }) => !gallery.has(child(path, name))))
				paths.push(path);
			files.sort((a, b) => a.name.localeCompare(b.name, "zh-CN"));
			folders.set(path, { folders: children.sort(), files });
			return true;
		}
		await walk("");
		return { folders, paths: paths.sort() };
	}

	let cache:
		| { expires: number; pending: ReturnType<typeof indexProject> }
		| undefined;
	function index() {
		if (!cache || cache.expires < Date.now())
			cache = {
				expires:
					process.env.NODE_ENV === "production"
						? Number.POSITIVE_INFINITY
						: Date.now() + 60_000,
				pending: indexProject(),
			};
		return cache.pending;
	}
	admin.get("/media/project", async (req, res) => {
		const path = queryPath(req.query.path, true);
		const listing = (await index()).folders.get(path);
		if (!listing) missing();
		await locate(path, true);
		res.json({
			path,
			folders: listing.folders,
			items: listing.files.map(({ name, size }) =>
				projectItem(path, name, size),
			),
		});
	});
	admin.get("/media/shortcuts", async (_req, res) => {
		res.json({ paths: (await index()).paths });
	});

	// Only the authenticated media import handler supplies the new temporary
	// path. It owns type validation, image conversion, publication and cleanup.
	return async (value: unknown, temp: string, maxBytes: number) => {
		const { path, handle, size } = await openFile(value);
		try {
			if (!size) throw new HttpError(400, "文件不能为空");
			if (size > maxBytes) throw new HttpError(507, "磁盘可用空间不足");
			const output = createWriteStream(temp, { flags: "wx", mode: 0o600 });
			await pipeline(
				handle.createReadStream({ start: 0, end: size - 1 }),
				output,
			);
			if (output.bytesWritten !== size)
				throw new HttpError(409, "项目文件已更改，请重新选择");
			return { originalname: basename(path), size, path: temp };
		} finally {
			await handle.close();
		}
	};
}
