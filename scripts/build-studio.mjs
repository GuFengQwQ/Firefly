import { spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import {
	existsSync,
	globSync,
	mkdirSync,
	readFileSync,
	writeFileSync,
} from "node:fs";
import { basename, extname, join } from "node:path";
import sharp from "sharp";
import subsetFont from "subset-font";
import { mediaAccept } from "../src/components/studio/media-types.ts";

// Unlike the static build, SSR has no complete HTML tree to inspect. Keep
// the large display fonts small while leaving MiSans body text unrestricted.
const fontDir = "node_modules/.cache/firefly";
mkdirSync(fontDir, { recursive: true });
const chars = new Set(
	Array.from({ length: 95 }, (_, i) => String.fromCharCode(i + 32)),
);
for (const path of globSync("src/{content,config,i18n}/**/*.{md,ts}")) {
	for (const char of readFileSync(path, "utf8"))
		if (char > "~") chars.add(char);
}
const text = [...chars].sort().join("");
for (const path of globSync(
	"public/assets/fonts/{MapleMono*,Consolas-*}.ttf",
)) {
	const font = readFileSync(path);
	if (font.subarray(0, 3).toString() === "BZh") continue;
	const target = join(fontDir, basename(path) + ".woff2");
	const hash = createHash("sha256").update(text).update(font).digest("hex");
	if (
		existsSync(target) &&
		existsSync(target + ".hash") &&
		readFileSync(target + ".hash", "utf8") === hash
	)
		continue;
	writeFileSync(
		target,
		await subsetFont(font, text, { targetFormat: "woff2" }),
	);
	writeFileSync(target + ".hash", hash);
}

const result = spawnSync(
	process.execPath,
	["node_modules/astro/bin/astro.mjs", "build", "--force"],
	{
		stdio: "inherit",
		env: { ...process.env, FIREFLY_DYNAMIC: "1" },
	},
);
if (result.error) throw result.error;
process.exitCode = result.status ?? 1;

// The editor's sandbox only needs a blank document and the blog styles.
// Remove the navigation bundle that Astro injects into every route.
if (result.status === 0) {
	const admin = "dist/client/admin/index.html";
	// Swup's history handling belongs to the public blog. The management
	// pages navigate with the hash router, including browser back/forward.
	const page = readFileSync(admin, "utf8");
	writeFileSync(
		admin,
		page.replace(
			/<script type="module" src="\/_astro\/page\.[^"]+\.js"><\/script>/g,
			"",
		),
	);
	const shell = "dist/client/studio-preview/index.html";
	const html = readFileSync(shell, "utf8");
	writeFileSync(shell, html.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ""));
}

// Precompute repository previews at build time. Full-size article covers can
// cost hundreds of MiB to decode on the phone or the production server.
const gallery = "dist/client/gallery";
if (result.status === 0 && existsSync(gallery)) {
	const extensions = mediaAccept.images.split(",");
	for (const file of globSync("*/*", { cwd: gallery, withFileTypes: true })) {
		if (
			!file.isFile() ||
			!extensions.includes(extname(file.name).toLowerCase())
		)
			continue;
		const dest = join(
			"dist/client/gallery-previews",
			basename(file.parentPath),
		);
		mkdirSync(dest, { recursive: true });
		try {
			await sharp(join(file.parentPath, file.name))
				.autoOrient()
				.resize(420, 320, { fit: "inside", withoutEnlargement: true })
				.webp({ quality: 78, effort: 2 })
				.toFile(join(dest, `${file.name}.webp`));
		} catch (error) {
			console.warn("无法生成预览，将使用原图", file.name, error.message);
		}
	}
}
