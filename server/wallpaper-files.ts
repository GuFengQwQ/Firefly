import type { DatabaseSync } from "node:sqlite";
import type {
	FileMedia,
	MediaKind,
} from "../src/components/studio/media-types.ts";
import { HttpError } from "./context.ts";

// The source images and their /gallery URLs keep their original names.
// Only the writable library uses the short directory names.
const collections = [
	{ folder: "desktop", source: "DesktopWallpaper", prefix: "d" },
	{ folder: "mobile", source: "MobileWallpaper", prefix: "m" },
] as const;

export function libraryFolder(kind: MediaKind, path: string) {
	if (kind === "images") {
		for (const { folder, source } of collections) {
			if (path === source || path.startsWith(source + "/"))
				return folder + path.slice(source.length);
		}
	}
	return path;
}

export function legacyFolder(kind: MediaKind, path: string) {
	if (kind === "images") {
		for (const { folder, source } of collections) {
			if (path === folder || path.startsWith(folder + "/"))
				return source + path.slice(folder.length);
		}
	}
	return path;
}

export function isWallpaper(kind: MediaKind, path: string) {
	return kind === "images" && (path === "desktop" || path === "mobile");
}

type WallpaperRow = { id: string; name: string; folder: string };
const numbered = /^[dm](\d+)(?:-(.+))?\.webp$/i;

export function wallpaperFiles(db: DatabaseSync, originals: FileMedia[]) {
	const find = db.prepare(
		"SELECT id, name, folder FROM media WHERE kind='images' AND folder IN (?,?) ORDER BY rowid",
	);
	const update = db.prepare("UPDATE media SET name=? WHERE id=?");
	const groups = collections.map(({ folder, source, prefix }) => {
		const reserved = new Set<number>();
		for (const item of originals) {
			if (item.folder !== folder) continue;
			const match = numbered.exec(item.name);
			if (match) reserved.add(Number(match[1]));
		}
		return { folder, source, prefix, reserved };
	});

	// Called inside the same transaction as the upload, move, rename or
	// delete. Only labels change. A URL always identifies one immutable UUID.
	function renumber(
		folder: string,
		edit?: { id: string; append?: boolean; name?: string },
	) {
		const group = groups.find((g) => g.folder === folder);
		if (!group) return;
		const rows = find.all(group.folder, group.source) as WallpaperRow[];
		const files = rows.map(({ name, id }) => {
			const change = edit?.id === id ? edit : undefined;
			const match = numbered.exec(name);
			const rank =
				change?.append || !match ? Number.POSITIVE_INFINITY : Number(match[1]);
			const stem = change?.name?.slice(0, -5);
			const label =
				stem === undefined
					? change?.append
						? ""
						: match?.[2]
					: stem.replace(/^[dm]\d+(?:-|$)/i, "");
			return { id, name, rank, label };
		});
		files.sort((a, b) => a.rank - b.rank);
		let n = 0;
		for (const file of files) {
			do {
				n++;
			} while (group.reserved.has(n));
			const name =
				group.prefix + n + (file.label ? "-" + file.label : "") + ".webp";
			if (Buffer.byteLength(name) > 200)
				throw new HttpError(400, "壁纸名称过长");
			if (file.name !== name) update.run(name, file.id);
		}
	}
	return {
		renumber,
		rows: () =>
			groups.flatMap((g) => find.all(g.folder, g.source) as WallpaperRow[]),
	};
}
