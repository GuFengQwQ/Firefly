import { lstatSync, readdirSync, statSync } from "node:fs";
import { extname, join } from "node:path";
import {
	artworkFolders,
	mediaAccept,
} from "../src/components/studio/media-types.ts";
import { namecards } from "../src/components/studio/namecards.ts";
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

	// Only include configured wallpapers, current logos and the avatar from
	// the blog's source image tree.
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

	// Only the two artwork directories and the named card variants are
	// reusable gallery assets. Keep UI textures and picker thumbnails out.
	for (const [folder, path] of [
		[artworkFolders.cards, "src/assets/studio-card-art"],
		[artworkFolders.potential, "src/assets/studio-potential"],
	]) {
		// Unicode order keeps each operator's 一、三、五 together on all hosts.
		const art = imageFiles(root, path, folder);
		art.sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
		for (const image of art) add(image);
	}
	const cards = new Map(
		imageFiles(root, `${publicDir}/studio-cards`, artworkFolders.faces).map(
			(image) => [`/studio-cards/${image.name}`, image],
		),
	);
	for (const card of namecards) {
		const name = `${card.operator ? `${card.operator} · ` : ""}${card.name}.webp`;
		const face = cards.get(card.image);
		const banner = cards.get(card.banner);
		if (face) add({ ...face, name });
		if (banner) add({ ...banner, name, folder: artworkFolders.banners });
	}
	return images;
}
