import assert from "node:assert/strict";
import { test } from "node:test";
import { defaults, loginDisplay } from "../src/components/studio/display.ts";
import { parseDisplay } from "./appearance.ts";

test("appearance only accepts validated media library paths and known operators", () => {
	const data = {
		...defaults,
		wallpaper: "/gallery/%E9%A3%8E%E6%99%AF/snow%20peak.jpg",
		actor: "si" as const,
		quality: "hd" as const,
		extra: "ignored",
	};
	const result = parseDisplay(data);
	assert.equal(result.wallpaper, data.wallpaper);
	assert.ok(!("extra" in result));
	assert.deepEqual(loginDisplay(result), { actor: "si", quality: "hd" });
	assert.doesNotThrow(() =>
		parseDisplay({
			...data,
			wallpaper: "/uploads/a5c1a863-282b-4602-a9e6-96af0bb03ca0.webp",
		}),
	);
	for (const patch of [
		{ actor: "__proto__" },
		{ profileCard: "" },
		{ friendCard: "not-a-card" },
		{ quality: "4k" },
		{ blur: 33 },
		{ brightness: 12.5 },
		{ position: -1 },
		{ saturation: Number.POSITIVE_INFINITY },
		{ vignette: 101 },
		{ wallpaper: "/uploads/hello.bin" },
		{ wallpaper: "/gallery/a/f.svg" },
		{ wallpaper: "/gallery/../t.png" },
		{ wallpaper: "/gallery/%2e%2e/t.png" },
		{ wallpaper: "/gallery/a/%2fsecret.png" },
		{ wallpaper: "//example.com/test.jpg" },
	])
		assert.throws(() =>
			parseDisplay({ ...defaults, ...patch } as typeof defaults),
		);
});
