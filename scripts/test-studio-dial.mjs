// Test the actual built Studio against an isolated account and database.
import assert from "node:assert/strict";
import test from "node:test";
import { chromium, devices, expect } from "@playwright/test";
import { launchStudio } from "./studio-test-fixture.mjs";

// EndfieldHUD 97cab14. Neutral projection of canvas_watch node pivots at
// 1920×1080. Project the local center itself, since a tilted rectangle's
// axis-aligned bounding box has a different center.
const pivots = [
	[".instrument", 983.69, 485.18],
	[".watch-land", 983.64, 484.26],
	[".dial-pane", 981.3, 439.36],
	[".watch-clock", 1510.84, 167.75],
	[".watch-card", 575.82, 816.28],
	[".portrait", 459.05, 816.79],
	[".watch-logo", 1005.7, 903.26],
	[".watch-arcs a", 858.86, 822.36],
	[".watch-arcs a+a", 1139.32, 808.87],
	...[
		[454.01, 305.25, 448.02, 293.68],
		[402.77, 440.8, 396.43, 429.79],
		[395.03, 580.19, 388.55, 569.77],
		[433.55, 701.96, 427.2, 692.07],
	].flatMap(([x, y, fx, fy], i) => {
		const key = `.watch-left a:nth-child(${i + 1})`;
		return [
			[key, x, y],
			[`${key} .face`, fx, fy],
		];
	}),
	...[
		[1478.14, 328.73],
		[1584.5, 323.57],
		[1520.42, 430.88],
		[1627.9, 425.66],
		[1520.25, 535.2],
		[1628.88, 529.93],
		[1478.23, 641.79],
		[1588.04, 636.44],
		[1417.52, 750.7],
		[1528.54, 745.29],
	].map(([x, y], i) => [`.cell:nth-of-type(${i + 1}) .face`, x, y]),
];

async function sample(page, points = pivots) {
	return page.evaluate(
		(items) =>
			items.map(([selector]) => {
				const target = document.querySelector(selector);
				const pivot = document.createElement("i");
				pivot.style.cssText =
					"position:absolute;left:50%;top:50%;width:0;height:0;margin:0;padding:0";
				target.append(pivot);
				const { x, y } = pivot.getBoundingClientRect();
				pivot.remove();
				return [x, y];
			}),
		points,
	);
}

async function checkProjection(page, width, height) {
	await page.setViewportSize({ width, height });
	const ratio = Math.min(width / 1920, height / 1080);
	let max = 0;
	await expect
		.poll(async () => {
			const positions = await sample(page);
			const errors = positions.map(([x, y], i) => {
				const [, refX, refY] = pivots[i];
				return Math.hypot(
					x - width / 2 - (refX - 960) * ratio,
					y - height / 2 - (refY - 540) * ratio,
				);
			});
			max = Math.max(...errors);
			return max;
		})
		.toBeLessThan(0.1);
	console.log(
		`${width}×${height}, ${pivots.length} pivots, max error ${max.toFixed(3)} CSS px`,
	);
}

test("desktop login, watch projection, motion, modules and fixed mobile layout", {
	timeout: 120000,
}, async (t) => {
	const { origin, password } = await launchStudio(t);
	const browser = await chromium.launch({
		executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
	});
	t.after(() => browser.close());
	const errors = [];
	const page = await browser.newPage({
		viewport: { width: 1920, height: 1080 },
		reducedMotion: "no-preference",
	});
	page.on("pageerror", (e) => errors.push(e.message));
	await page.goto(`${origin}/admin/`);
	await page.locator(".ef-start").click();
	await page.locator("#password").fill(password);
	await page.locator("button.primary").click();
	await expect(page.locator(".ef-arrival")).toBeVisible();
	await expect(page.locator(".watch-screen")).toBeVisible();
	await expect(page.locator(".triangle")).toHaveCount(6);
	await expect(page.locator(".watch-traces i")).toHaveCount(30);
	await page.emulateMedia({ reducedMotion: "reduce" });
	// A hovered tile is deliberately lifted off its neutral plane.
	await page.mouse.move(1, 1);
	for (const [w, h] of [
		[1366, 768],
		[1440, 900],
		[2560, 1440],
		[1920, 1080],
	])
		await checkProjection(page, w, h);
	await page.mouse.move(0, 0);
	await checkProjection(page, 1920, 1080);
	await page.emulateMedia({ reducedMotion: "no-preference" });
	for (const [x, y, cx, cy] of [
		[1, 1, 1011.64, 503.83],
		[1919, 1079, 955.95, 466.69],
	]) {
		await page.mouse.move(x, y, { steps: 6 });
		await expect
			.poll(async () => {
				const [[px, py]] = await sample(page, [pivots[0]]);
				return Math.hypot(px - cx, py - cy);
			})
			.toBeLessThan(0.15);
	}
	const tracks = () =>
		page.evaluate(() =>
			[".outer", ".wings", ".markers", ".triangle"].map(
				(s) => getComputedStyle(document.querySelector(s)).transform,
			),
		);
	const start = await tracks();
	await expect
		.poll(async () => (await tracks()).every((m, i) => m !== start[i]))
		.toBe(true);

	await page.getByLabel("放大地图", { exact: true }).click();
	await page.getByLabel("重置视图", { exact: true }).click();
	await page.locator(".watch-right .down").click();
	await expect(page.locator(".cell.hidden")).toHaveCount(2);
	await page.locator(".watch-right .up").click();
	for (const view of [
		"posts",
		"comments",
		"friends",
		"settings",
		"status",
		"images",
		"files",
		"drafts",
		"editor",
	]) {
		await page.locator(`.watch-controls a[href="#${view}"]`).first().click();
		await expect(page).toHaveURL(`${origin}/admin/#${view}`);
		const body = page.locator(".watch-module");
		await expect(body.locator(".panel,.cm-content").first()).toBeVisible();
		await page.locator(".dial-head button").click();
		await expect(body).toHaveClass(/expanded/);
		await page.keyboard.press("Escape");
		await expect(body).not.toHaveClass(/expanded/);
		await page.locator(".dismiss-pane").click();
		await expect(body).toHaveCount(0);
	}
	await page.setViewportSize({ width: 620, height: 900 });
	await expect(page.locator(".watch-screen")).toBeVisible();
	await page.locator(".watch-power").click();
	await expect(page.locator(".ef-start")).toBeVisible();
	const phone = await browser.newPage({ ...devices["iPhone 13"] });
	await phone.goto(`${origin}/admin/`);
	await phone.locator("#password").fill(password);
	await phone.locator("button.primary").click();
	await expect(phone.locator(".mobile-hub")).toBeVisible();
	await phone.setViewportSize({ width: 844, height: 390 });
	await expect(phone.locator(".mobile-hub")).toBeVisible();
	await expect(phone.locator(".instrument")).toHaveCount(0);
	assert.deepEqual(errors, []);
});
