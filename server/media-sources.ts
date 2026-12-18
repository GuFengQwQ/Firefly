import { lstatSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import { mediaAccept } from "../src/components/studio/media-types.ts";
import { backgroundWallpaper } from "../src/config/backgroundWallpaper.ts";
import { galleryConfig } from "../src/config/galleryConfig.ts";

export const safeFolder = /^[\p{L}\p{N}_-][\p{L}\p{N}_ -]{0,39}$/u;
const extensions = mediaAccept.images.split(",");
const protectedAlbums = new Set(
	galleryConfig.albums
		.filter((album) => album.password)
		.map((album) => album.id),
);

export interface RepositoryImage {
	folder: string;
	name: string;
	path: string;
	size: number;
}

// Follow only real directories. In particular, a link in a source asset
// folder must never grant the image library access to another directory.
function entries(root: string, relative: string) {
	let dir = root;
	for (const segment of relative.split("/")) {
		dir = join(dir, segment);
		if (!lstatSync(dir, { throwIfNoEntry: false })?.isDirectory()) return [];
	}
	return readdirSync(dir, { withFileTypes: true });
}

export function imageFiles(root: string, relative: string, folder: string) {
	const images: RepositoryImage[] = [];
	for (const file of entries(root, relative)) {
		const name = file.name;
		if (
			!file.isFile() ||
			name.startsWith(".") ||
			/[\\?#\p{Cc}]/u.test(name) ||
			!extensions.includes(extname(name).toLowerCase())
		)
			continue;
		const path = join(file.parentPath, name);
		images.push({ folder, name, path, size: statSync(path).size });
	}
	return images;
}

// Build and run time share this index so the thumbnail set cannot be broader
// than the public media library. Do not serve src/assets or post sources.
export function repositoryImages(root = process.cwd()) {
	const images = new Map<string, RepositoryImage>();
	function add(image: RepositoryImage) {
		const key = `${image.folder}/${image.name}`;
		if (!images.has(key)) images.set(key, image);
	}
	const publicDir = lstatSync(join(root, "public"), {
		throwIfNoEntry: false,
	})?.isDirectory()
		? "public"
		: "dist/client";
	const gallery = `${publicDir}/gallery`;
	for (const dir of entries(root, gallery)) {
		if (
			!dir.isDirectory() ||
			!safeFolder.test(dir.name) ||
			protectedAlbums.has(dir.name)
		)
			continue;
		for (const image of imageFiles(root, `${gallery}/${dir.name}`, dir.name))
			add(image);
	}
	for (const [folder, path] of [
		["favicon", "favicon"],
		["effects", "assets/images/effects"],
	]) {
		for (const image of imageFiles(root, `${publicDir}/${path}`, folder))
			add(image);
	}

	// Only the blog's configured wallpapers, current pair of logos and avatar
	// are public source assets. Ignore unreferenced files, studio-* and Pio.
	const src = backgroundWallpaper.src;
	const wallpapers =
		Array.isArray(src) || typeof src === "string"
			? [src]
			: [src.desktop, src.mobile];
	const configured = new Set(wallpapers.flat());
	for (const folder of ["DesktopWallpaper", "MobileWallpaper"]) {
		const path = `assets/images/${folder}`;
		for (const image of imageFiles(root, `src/${path}`, folder)) {
			if (configured.has(`${path}/${image.name}`)) add(image);
		}
	}
	for (const image of imageFiles(root, "src/assets/images/logo", "logo")) {
		if (/^(Hikari|Tairitsu)-64x64\.webp$/.test(image.name)) add(image);
	}
	for (const image of imageFiles(root, "src/assets/images", "avatar")) {
		if (image.name === "avatar.webp") add(image);
	}
	return images;
}
