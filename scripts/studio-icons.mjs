import { globSync, readFileSync } from "node:fs";

// astro-icon otherwise embeds every installed Iconify pack in the Node SSR
// module. Scan the actual template and configuration, including hidden pages,
// to avoid parsing tens of megabytes of unused SVG paths per server start.
export function studioIcons() {
	const pkg = JSON.parse(readFileSync("package.json", "utf8"));
	const packs = new Map(
		Object.keys({ ...pkg.dependencies, ...pkg.devDependencies })
			.filter((key) => key.startsWith("@iconify-json/"))
			.map((key) => [key.split("/")[1], new Set()]),
	);
	for (const file of globSync("src/**/*.{astro,svelte,ts,js,mjs,mdx,json}")) {
		const source = readFileSync(file, "utf8");
		for (const [, pack, name] of source.matchAll(
			/\b([a-z0-9-]+):([a-z0-9-]+)/g,
		)) {
			packs.get(pack)?.add(name);
		}
	}
	const include = {};
	for (const [pack, names] of packs) {
		const { icons, aliases = {} } = JSON.parse(
			readFileSync(`node_modules/@iconify-json/${pack}/icons.json`, "utf8"),
		);
		for (const name of names) {
			if (!Object.hasOwn(icons, name) && !Object.hasOwn(aliases, name)) {
				throw new Error(`Unknown Iconify icon: ${pack}:${name}`);
			}
			// Iconify adds the original when asked for an alias. Listing both
			// trips astro-icon's count check even though neither is missing.
			if (aliases[name]) names.delete(aliases[name].parent);
		}
		include[pack] = names.size ? [...names].sort() : ["*"];
	}
	return include;
}
