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
	// Blog adaptation: center the user's GPS position and all ring planes
	// on the optical axis. The source map had a -1.13 local Y offset.
	[".watch-land", 983.69, 485.18],
	...[
		".my-position",
		".inner",
		".outer",
		".wall",
		".amber",
		".markers",
		".well",
	].map((selector) => [selector, 983.69, 485.18]),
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

const consoleTitle = "Console - GuFengQwQ";
const blog = "https://blog.gufengqwq.top";

async function checkEntry(page) {
	await expect(page).toHaveTitle(consoleTitle);
	const options = page.getByRole("navigation", { name: "登录选项" });
	await expect(options).toBeVisible();
	await expect(options.getByRole("button", { name: "刷新" })).toHaveCount(0);
	await expect(page.locator(".ef-power")).toHaveAttribute("href", `${blog}/`);
	await options.getByRole("button", { name: "公告" }).click();
	const notice = page.getByRole("dialog", { name: "站点公告" });
	await expect(notice.locator("p")).toHaveText(
		"这里是小枫的管理入口，阅读文章和发表评论无需登录，请返回博客",
	);
	await expect(notice.getByRole("link", { name: "返回博客" })).toHaveAttribute(
		"href",
		`${blog}/`,
	);
	await notice.getByRole("button", { name: "确定" }).click();
	await expect(notice).not.toBeVisible();

	await options.getByRole("button", { name: "登录" }).click();
	const login = page.getByRole("dialog", { name: "管理员登录" });
	await expect(login).toBeVisible();
	await expect(login.locator(".ef-brand")).toContainText("GuFengQwQ");
	await expect(login).not.toContainText("博客管理");
	await expect(login.getByRole("link")).toHaveCount(0);
	await expect(
		login.getByRole("button", { name: "登录", exact: true }),
	).toBeDisabled();
	await login.getByRole("button", { name: "在手机上打开后台" }).click();
	const qr = page.getByRole("dialog", { name: "在手机上打开后台" });
	await expect(qr.getByRole("img")).toHaveAttribute(
		"src",
		/^data:image\/png;base64,/,
	);
	await qr.getByRole("button", { name: "返回登录" }).click();
	await login.getByRole("button", { name: "忘记密码" }).click();
	const recovery = page.getByRole("dialog", { name: "忘记密码" });
	const pig = recovery.getByRole("img", { name: "🐖" });
	await expect(pig).toBeVisible();
	await expect(recovery.locator("p")).toHaveCount(0);
	await expect
		.poll(() => pig.evaluate((el) => el.naturalWidth))
		.toBeGreaterThan(0);
	await recovery.getByRole("button", { name: "返回登录" }).click();
	await expect(login.locator("#username")).toBeFocused();
	await expect(login.getByRole("img", { name: "🐖" })).toHaveCount(0);
	await login.getByRole("button", { name: "取消" }).click();
	await expect(login).not.toBeVisible();
}

async function drag(page, target, dy) {
	const box = await target.boundingBox();
	assert.ok(box, "drag target is visible");
	const x = box.x + box.width / 2;
	const y = box.y + box.height / 2;
	await page.mouse.move(x, y);
	await page.mouse.down();
	await page.mouse.move(x, y + dy, { steps: 5 });
	await page.mouse.up();
}

async function checkTools(page, rail) {
	const up = rail.locator(".up");
	const down = rail.locator(".down");
	const status = rail.locator('a[href="#status"]');
	const start = page.url();
	await expect(up).toBeDisabled();
	await expect(down).toBeEnabled();
	for (const path of ["/", "/archive/", "/search/", "/friends/", "/rss.xml"]) {
		await expect(rail.locator(`a[href="${blog}${path}"]`)).toHaveAttribute(
			"target",
			"_blank",
		);
	}
	await drag(page, status, -37);
	const offset = Number(await rail.getAttribute("data-offset"));
	assert.ok(offset > 0.15 && offset < 0.8, "a drag can stop between rows");
	// Observe multiple rendered frames after release. Neither snapping nor
	// residual inertial motion may move the list toward the next row.
	await page.evaluate(async () => {
		for (let i = 0; i < 8; i++)
			await new Promise((resolve) => requestAnimationFrame(resolve));
	});
	assert.equal(Number(await rail.getAttribute("data-offset")), offset);
	await drag(page, status, -260);
	await expect(rail).toHaveAttribute("data-offset", "1");
	await expect(down).toBeDisabled();
	await expect(rail.locator(".cell").last()).not.toHaveClass(/peek/);
	await drag(page, status, -80);
	await expect(rail).toHaveAttribute("data-offset", "1");
	await status.hover();
	await page.mouse.wheel(0, -100);
	await expect(rail).toHaveAttribute("data-offset", "0");
	await drag(page, status, 210);
	await expect(rail).toHaveAttribute("data-offset", "0");
	await expect(rail.locator(".cell").first()).not.toHaveClass(/peek/);
	await down.focus();
	await page.keyboard.press("ArrowDown");
	await expect(rail).toHaveAttribute("data-offset", "1");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("ArrowUp");
	await expect(rail).toHaveAttribute("data-offset", "0");
	await expect(page).toHaveURL(start);
}

async function checkSettingsDrag(page, body) {
	await body.getByRole("tab", { name: "首页与公告" }).click();
	const section = body.getByRole("tabpanel", { name: "首页与公告" });
	const row = section
		.locator(".config-item")
		.filter({ hasText: "副标题打字动效" });
	const toggle = row.getByRole("switch");
	await expect(toggle).toBeVisible();
	const original = await toggle.isChecked();
	// The label occupies the left edge. The blank center must not activate
	// the switch, even when used as the handle for vertical scrolling.
	await row.click();
	await expect(toggle).toBeChecked({ checked: original });
	await row.getByText("副标题打字动效").click({ position: { x: 10, y: 8 } });
	await expect(toggle).toBeChecked({ checked: original });
	await toggle.click();
	await expect(toggle).toBeChecked({ checked: !original });
	await toggle.click();
	const before = await section.evaluate((el) => el.scrollTop);
	await drag(page, row, -93);
	await expect
		.poll(() => section.evaluate((el) => el.scrollTop))
		.toBeGreaterThan(before + 10);
	await expect(toggle).toBeChecked({ checked: original });
}

async function checkArchiveKeys(page, body, view, expanded) {
	const tabs = body.locator(".desk-tabs button[aria-pressed]");
	const last = (await tabs.count()) - 1;
	assert.ok(last > 0);
	const initial = view === "drafts" ? last : 0;
	const previous = initial === 0 ? last : initial - 1;
	const q = body.locator('[aria-keyshortcuts="Q"]');
	const e = body.locator('[aria-keyshortcuts="E"]');
	await expect(tabs.nth(initial)).toHaveAttribute("aria-pressed", "true");
	await expect(q).toBeVisible({ visible: expanded });
	await expect(e).toBeVisible({ visible: expanded });
	await page.keyboard.down("q");
	await page.keyboard.down("q"); // Repeated keydown while held.
	await page.keyboard.up("q");
	await expect(tabs.nth(previous)).toHaveAttribute("aria-pressed", "true");
	await page.keyboard.press("e");
	await expect(tabs.nth(initial)).toHaveAttribute("aria-pressed", "true");
	if (!expanded) return;
	await e.click();
	await expect(tabs.nth(initial === last ? 0 : initial + 1)).toHaveAttribute(
		"aria-pressed",
		"true",
	);
	await q.click();
	await page.keyboard.press("Control+q");
	await expect(tabs.nth(initial)).toHaveAttribute("aria-pressed", "true");
	const search = body.getByRole("searchbox");
	await search.focus();
	await page.keyboard.type("qe");
	await expect(search).toHaveValue("qe");
	await expect(tabs.nth(initial)).toHaveAttribute("aria-pressed", "true");
	await search.fill("");
	await search.blur();
	if (view === "posts") {
		await body.getByRole("button", { name: "管理系列" }).click();
		const dialog = page.locator("dialog[open]");
		await expect(dialog).toBeVisible();
		await dialog.focus();
		await page.keyboard.press("e");
		await expect(tabs.nth(initial)).toHaveAttribute("aria-pressed", "true");
		await page.keyboard.press("Escape");
		await expect(dialog).toBeHidden();
	}
}

async function checkEditorSize(page, body, editor, preview) {
	const toggle = body
		.locator(".tools")
		.getByRole("button", { name: "编辑器字号" });
	const panel = body.getByRole("group", { name: "调整正文字号" });
	const slider = panel.getByRole("slider", { name: "正文字号" });
	const larger = panel.getByRole("button", { name: "增大字号" });
	const smaller = panel.getByRole("button", { name: "减小字号" });
	const initial = await editor.evaluate((el) =>
		Number.parseFloat(getComputedStyle(el).fontSize),
	);
	const renderedSize = await preview.evaluate(
		(el) => getComputedStyle(el).fontSize,
	);
	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-expanded", "true");
	await larger.click();
	await expect(editor).toHaveCSS("font-size", `${initial + 1}px`);
	await smaller.click();
	await expect(editor).toHaveCSS("font-size", `${initial}px`);
	await slider.press("Home");
	await expect(editor).toHaveCSS("font-size", "12px");
	await expect(smaller).toBeDisabled();
	await slider.press("End");
	await expect(editor).toHaveCSS("font-size", "28px");
	await expect(larger).toBeDisabled();
	await expect(preview).toHaveCSS("font-size", renderedSize);
	await panel.getByRole("button", { name: "恢复默认字号" }).click();
	await expect(editor).toHaveCSS("font-size", `${initial}px`);
	await page.keyboard.press("Escape");
	await expect(panel).toBeHidden();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(body).toHaveClass(/expanded/);
}

async function checkPreview(page, body) {
	const shell = body.locator(".ff-editor");
	const tools = shell.locator(".tools");
	const split = tools.getByRole("button", { name: "分栏", exact: true });
	const source = shell.frameLocator(".editor-host iframe");
	const editor = source.locator(".cm-content");
	const preview = shell.frameLocator(".preview iframe");
	const output = preview.locator(".studio-body");
	const width = () =>
		shell.locator(".writing-area").evaluate((el) => el.clientWidth);
	await expect(split).toHaveAttribute("aria-pressed", "true");
	await expect(shell.locator(".mode-bar,.modes")).toHaveCount(0);
	await expect(shell.locator(".preview iframe")).toBeVisible();
	await split.click();
	await expect(split).toHaveAttribute("aria-pressed", "false");
	await expect(shell.locator(".preview iframe")).toHaveCount(0);
	await expect(editor).toBeVisible();
	await expect.poll(width).toBeLessThanOrEqual(1300);
	await tools.getByRole("button", { name: "切换到夜间模式" }).click();
	await expect(shell).toHaveClass(/\bnight\b/);
	await expect(source.locator("html")).toHaveClass(/\bnight\b/);
	await split.click();
	await expect(split).toHaveAttribute("aria-pressed", "true");
	await expect(preview.locator("html")).toHaveClass(/\bdark\b/);
	await expect.poll(width).toBeLessThanOrEqual(1760);
	await expect.poll(width).toBeLessThan(page.viewportSize().width * 0.9);
	await tools.getByRole("button", { name: "切换到日间模式" }).click();
	await expect(shell).not.toHaveClass(/\bnight\b/);
	await expect(source.locator("html")).not.toHaveClass(/\bnight\b/);
	await expect(preview.locator("html")).not.toHaveClass(/\bdark\b/);
	await editor.focus();
	await page.keyboard.insertText("## 算法笔记");
	await page.keyboard.press("Enter");
	await page.keyboard.press("Enter");
	await page.keyboard.insertText("**本机实时渲染**");
	await expect(output.locator("h2")).toContainText("算法笔记", {
		timeout: 15000,
	});
	await expect(output.locator("strong")).toHaveText("本机实时渲染");
	await checkEditorSize(page, body, editor, output.locator("strong"));
	await editor.focus();
	await page.keyboard.press("Enter");
	await page.keyboard.press("Enter");
	await page.keyboard.insertText("$O(n^2)$");
	await expect(output.locator(".katex")).toHaveCount(1, { timeout: 15000 });
	// Cached renderer and formula assets continue to work without a network.
	await page.context().setOffline(true);
	try {
		await page.keyboard.press("Enter");
		await page.keyboard.press("Enter");
		await page.keyboard.insertText("**断网编辑** $x^2$");
		await expect(output.getByText("断网编辑")).toBeVisible();
		await expect(output.locator(".katex")).toHaveCount(2);
	} finally {
		await page.context().setOffline(false);
	}
	await page.keyboard.press("Enter");
	await page.keyboard.press("Enter");
	await page.keyboard.insertText(
		[
			"```mermaid",
			"graph TD",
			"A --> B",
			"```",
			"",
			"```plantuml",
			"@startuml",
			"Alice -> Bob: Hello",
			"@enduml",
			"```",
		].join("\n"),
	);
	for (const selector of [".mermaid-diagram", ".plantuml-diagram"]) {
		const image = output.locator(`${selector} img`);
		await expect(image).toHaveAttribute("src", /^data:image\/svg\+xml/, {
			timeout: 30000,
		});
		await expect
			.poll(() => image.evaluate((el) => el.naturalWidth))
			.toBeGreaterThan(0);
	}
	// Leave CodeMirror's shortcut scope before testing Escape on the dial.
	await split.focus();
}

async function checkPhoneEditor(phone) {
	const home = phone.locator(".mobile-hub");
	const homeTheme = () =>
		home.evaluate((el) => {
			const style = getComputedStyle(el);
			return [
				style.colorScheme,
				style.color,
				style.fontSize,
				style.getPropertyValue("--bg"),
			];
		});
	const before = await homeTheme();
	await home.getByRole("link", { name: "写文章" }).click();
	const shell = phone.locator(".ff-editor");
	const tools = shell.locator(".tools");
	const split = tools.getByRole("button", { name: "对照", exact: true });
	const preview = shell.frameLocator(".preview iframe");
	await expect(shell.locator(".editor-host .cm-content")).toBeVisible();
	await expect(
		shell.locator(".mode-bar,.modes,.editor-host iframe"),
	).toHaveCount(0);
	await expect(split).toHaveAttribute("aria-pressed", "false");
	await split.click();
	await expect(split).toHaveAttribute("aria-pressed", "true");
	await expect(preview.locator(".studio-body")).toBeAttached();
	await expect
		.poll(() =>
			shell.evaluate((el) => {
				const source = el.querySelector(".source-pane").getBoundingClientRect();
				const result = el.querySelector(".preview").getBoundingClientRect();
				return (
					result.top >= source.bottom - 1 &&
					Math.abs(result.width - source.width) < 1
				);
			}),
		)
		.toBe(true);
	await tools.getByRole("button", { name: "切换到夜间模式" }).click();
	await expect(shell).toHaveClass(/\bnight\b/);
	await expect(preview.locator("html")).toHaveClass(/\bdark\b/);
	await split.click();
	await expect(split).toHaveAttribute("aria-pressed", "false");
	await expect(shell.locator(".preview iframe")).toHaveCount(0);
	await expect(shell.locator(".cm-content")).toBeVisible();
	// Leave the editor dark. Returning home must restore the phone surface.
	await phone.evaluate(() => {
		location.hash = "home";
	});
	await expect(home).toBeVisible();
	await expect(shell).toHaveCount(0);
	assert.deepEqual(await homeTheme(), before);
}

test("desktop login, watch projection, motion, modules and fixed mobile layout", {
	timeout: 160000,
}, async (t) => {
	const username = "test-writer";
	const { origin, password } = await launchStudio(t, {
		FIREFLY_USERNAME: username,
	});
	const browser = await chromium.launch({
		executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
		args:
			process.platform === "win32" ? ["--enable-gpu", "--use-angle=d3d11"] : [],
	});
	t.after(() => browser.close());
	const errors = [];
	const previewPosts = [];
	const page = await browser.newPage({
		viewport: { width: 1920, height: 1080 },
		reducedMotion: "no-preference",
		geolocation: { latitude: 31.23, longitude: 121.46, accuracy: 24 },
		permissions: ["geolocation"],
	});
	page.setDefaultTimeout(10000);
	await page.addInitScript(() => {
		const start = AudioBufferSourceNode.prototype.start;
		window.testCues = [];
		AudioBufferSourceNode.prototype.start = function (...args) {
			const result = start.apply(this, args);
			window.testCues.push([
				this.buffer.duration,
				this.loop,
				this.context.state,
				args[0],
			]);
			return result;
		};
	});
	page.on("pageerror", (e) => errors.push(e.message));
	page.on("request", (request) => {
		if (
			request.method() === "POST" &&
			/\/preview\/?$/.test(new URL(request.url()).pathname)
		)
			previewPosts.push(request.url());
	});
	await page.goto(`${origin}/admin/`);
	await checkEntry(page);
	await expect
		.poll(() =>
			page.evaluate(() =>
				window.testCues.some(
					([seconds, loop]) => loop && Math.abs(seconds - 173.115) < 0.05,
				),
			),
		)
		.toBe(true);
	await page.getByRole("button", { name: "静音", exact: true }).click();
	await page.getByRole("button", { name: "开启登录声音", exact: true }).click();
	const walker = page.locator("#ef-walk image");
	await expect(walker).toHaveAttribute("href", /endminf-hd/);
	await page.locator(".ef-rail button").filter({ hasText: "设置" }).click();
	await page.getByLabel("登录音乐", { exact: true }).fill("42");
	await page.getByLabel("操作音效", { exact: true }).fill("76");
	await page.getByLabel("动画清晰度", { exact: true }).selectOption("sd");
	for (const [name, code] of [
		["祀", "si"],
		["庄方宜", "zhuang"],
		["洛茜", "rossi"],
		["提弗洛斯", "typhos"],
		["管理员（女）", "endminf"],
	]) {
		await page.getByRole("button", { name, exact: true }).click();
		await expect(walker).toHaveAttribute("href", new RegExp(`${code}-sd`));
	}
	await page.keyboard.press("Escape");
	await page.locator(".ef-start").click();
	await expect(page.locator("#username")).toHaveValue("");
	await page.locator("#username").fill(username);
	await page.locator("#password").fill(password);
	await page.locator("button.primary").click();
	await expect(page.locator(".ef-arrival")).toBeVisible();
	await expect(page.locator(".watch-screen")).toBeVisible();
	const cues = await page.evaluate(() => window.testCues);
	for (const clip of [0.079, 0.73, 0.692, 4.738, 8.115])
		assert.ok(
			cues.some(([seconds]) => Math.abs(seconds - clip) < 0.02),
			`Audio length ${clip}s`,
		);
	assert.ok(cues.some(([, , state]) => state === "running"));
	await expect(page).toHaveTitle(consoleTitle);
	await expect(page.locator(".my-position")).toBeVisible();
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
				const positions = await sample(page, pivots.slice(0, 9));
				return Math.max(
					...positions.map(([px, py]) => Math.hypot(px - cx, py - cy)),
				);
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

	await expect(
		page.getByRole("button", { name: /^(放大地图|缩小地图|重置视图)$/ }),
	).toHaveCount(0);
	const scale = page.locator(".geography .magnification");
	const originalScale = await scale.textContent();
	await page.locator(".geography .pan").press("=");
	await expect(scale).not.toHaveText(originalScale);
	await page.locator(".geography .pan").press("-");
	await expect(scale).toHaveText(originalScale);
	await page.locator(".watch-right .down").click();
	const rail = page.locator(".watch-right");
	await expect(rail).toHaveAttribute("data-offset", "1");
	await page.locator(".watch-right .up").click();
	await expect(rail).toHaveAttribute("data-offset", "0");
	const sanity = page.locator(".watch-usage");
	await expect(page.locator(".watch-card > strong")).toHaveText("120");
	const profile = page.locator(".watch-card .card-art");
	await expect(profile).toHaveAttribute("data-card", /0036_jsspsi$/);
	await expect(sanity).toHaveText("325/799");
	await expect(sanity).toHaveCSS("pointer-events", "none");
	const message = "谢谢分享线段树笔记。";
	const comment = await page.request.post(`${origin}/api/public/comments`, {
		headers: { Origin: origin },
		data: { path: "/friends/", author: "读者", body: message },
	});
	assert.equal(comment.status(), 201);
	const samples = [];
	page.on("request", (request) => {
		if (request.url().endsWith("/api/admin/status")) samples.push(Date.now());
	});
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
		console.log("Checking", view);
		await page.locator(`.watch-controls a[href="#${view}"]`).first().click();
		await expect(page).toHaveURL(`${origin}/admin/#${view}`);
		await expect(page).toHaveTitle(consoleTitle);
		const body = page.locator(".watch-module");
		await expect(
			body
				.locator(
					".library,.panel,.editor-host iframe,.friend-roster,.mail-desk",
				)
				.first(),
		).toBeVisible();
		const archive = ["posts", "drafts", "comments"].includes(view);
		if (archive) await checkArchiveKeys(page, body, view, false);
		if (view === "images") {
			const folders = body.getByRole("button", { name: "选择文件夹" });
			await folders.click();
			await expect(body.locator(".folder-links")).toBeVisible();
			await page.keyboard.press("Escape");
			await expect(folders).toHaveAttribute("aria-expanded", "false");
			await folders.click();
			await body.locator(".folder[title=潜能插画]").click();
			await expect(body.locator(".asset")).toHaveCount(112);
		}
		await page.locator(".dial-head button").click();
		await expect(body).toHaveClass(/expanded/);
		await expect
			.poll(() => page.locator(".dial-pane.expanded").boundingBox())
			.toEqual({ x: 0, y: 0, ...page.viewportSize() });
		assert.equal(
			await page.evaluate(() => !!document.fullscreenElement),
			false,
		);
		if (archive) await checkArchiveKeys(page, body, view, true);
		if (view === "posts" || view === "drafts") {
			const word = body.locator(".post-desk .mail-script");
			await expect(word).toBeVisible();
			await expect(word).toHaveAttribute(
				"data-word",
				view === "posts" ? "articles" : "drafts",
			);
		}
		if (view === "comments") {
			const word = body.locator(".mail-desk .mail-script");
			await expect(word).toBeVisible();
			await expect(word).toHaveAttribute("data-word", "mailbox");
			await expect(body.locator(".mail-desk")).toContainText(message);
		}
		if (view === "images" || view === "files") {
			await expect(body.locator(".upload")).not.toHaveAttribute("title");
			await expect(body.locator(".upload")).toHaveText(
				/^\s*\d+(\.\d+)?G\/\d+(\.\d+)?G\s*$/,
			);
			await expect(body.getByRole("searchbox")).not.toHaveAttribute(
				"placeholder",
			);
		}
		if (view === "images") {
			const grid = body.locator(".grid");
			const folders = body.locator(".folder-links");
			const top = (locator) => locator.evaluate((node) => node.scrollTop);
			const left = await top(folders);
			await grid.hover();
			await page.mouse.wheel(0, 560);
			await expect.poll(() => top(grid)).toBeGreaterThan(100);
			assert.equal(await top(folders), left);
			assert.equal(await top(body), 0);
			const right = await top(grid);
			await folders.evaluate((node) => {
				node.scrollTop = node.scrollHeight;
			});
			assert.ok((await top(folders)) > 0);
			assert.equal(await top(grid), right);
			await body.getByRole("searchbox").fill("祀·潜能五");
			await expect(body.locator(".asset")).toHaveCount(1);
			await expect(body.locator(".asset .open")).toBeInViewport();
			const n = await page.evaluate(() => window.testCues.length);
			await body.locator(".asset .open").click();
			const photo = page.getByRole("dialog", { name: "图片预览" });
			await expect(photo.locator("img.ready")).toBeVisible();
			await expect
				.poll(() => page.evaluate(() => window.testCues.length))
				.toBeGreaterThan(n);
			await photo.getByRole("button", { name: "翻转查看背面" }).click();
			await expect(
				photo.getByRole("region", { name: "图片说明" }),
			).toContainText("潇洒人间，不染烟尘。");
			await page.keyboard.press("Escape");
			await expect(
				photo.getByRole("button", { name: "放大查看" }),
			).toBeVisible();
			await page.keyboard.press("Escape");
			await expect(photo).toBeHidden();
			await expect(body).toHaveClass(/expanded/);
		}
		if (view === "files") {
			await body.getByRole("button", { name: "新建文件夹" }).click();
			const create = page.getByRole("dialog", { name: "新建附件文件夹" });
			await create.getByLabel("文件夹名称").fill("竞赛");
			await create.getByRole("button", { name: "创建", exact: true }).click();
			await expect(body.locator(".wiki-path .path-current")).toHaveText(
				"uploads/files/attachments/竞赛",
			);
			const crumbs = body.getByRole("navigation", { name: "文件夹路径" });
			const current = crumbs.locator('[aria-current="location"]');
			await expect(current).toHaveText("竞赛");
			await crumbs
				.getByRole("button", { name: "attachments", exact: true })
				.click();
			await expect(current).toHaveText("attachments");
			await body.locator(".subfolder[title=竞赛]").click();
			await expect(current).toHaveText("竞赛");
			const uploaded = page.waitForResponse(
				(response) =>
					response.url().includes("/api/admin/media?") &&
					response.status() === 201,
			);
			await body.locator('input[type="file"]').setInputFiles({
				name: "before.txt",
				mimeType: "text/plain",
				buffer: Buffer.from("stable link"),
			});
			const asset = await (await uploaded).json();
			async function action(name, operation) {
				await body.getByRole("button", { name: `更多操作 ${name}` }).click();
				await body.getByRole("menuitem", { name: operation }).click();
			}
			await action("before.txt", "重命名");
			const rename = page.getByRole("dialog", { name: "重命名" });
			await rename.getByLabel("新文件名").fill("after.txt");
			await rename.getByRole("button", { name: "确认重命名" }).click();
			await action("after.txt", "移动");
			const move = page.getByRole("dialog", { name: "移动" });
			await move.getByLabel("目标文件夹").selectOption("attachments");
			await move.getByRole("button", { name: "确认移动" }).click();
			await expect(body.locator(".asset")).toHaveCount(0);
			await body.getByRole("button", { name: "上一级" }).click();
			await expect(body.locator(".subfolder")).toHaveText("竞赛");
			assert.equal(
				await (await page.request.get(origin + asset.url)).text(),
				"stable link",
			);
			const confirm = page.getByRole("dialog", { name: "删除文件" });
			const remove = confirm.getByRole("button", { name: "确认删除" });
			const references = confirm.getByRole("region", { name: "文件引用" });
			await action("after.txt", "删除");
			await expect(remove).toBeEnabled();
			await expect(references).toHaveCount(0);
			await confirm.getByRole("button", { name: "取消" }).click();
			async function linkToFile(url) {
				const saved = await page.request.put(`${origin}/api/admin/settings`, {
					data: { announcementLink: url, announcementLinkText: "附件" },
					headers: { Origin: origin },
				});
				assert.equal(saved.status(), 200);
			}
			await linkToFile(asset.url);
			await action("after.txt", "删除");
			await expect(references).toContainText(asset.url);
			await expect(references).toContainText("公告链接");
			await confirm.getByRole("button", { name: "取消" }).click();
			await linkToFile("");
			await action("after.txt", "删除");
			await expect(remove).toBeEnabled();
			await expect(references).toHaveCount(0);
			await remove.click();
			await expect(body.locator(".asset")).toHaveCount(0);
			assert.equal((await page.request.get(origin + asset.url)).status(), 404);
			await body.getByRole("button", { name: "项目根目录" }).click();
			await body.locator(".subfolder[title=src]").click();
			await expect(body.locator(".subfolder[title=assets]")).toBeVisible();
			await body.locator(".subfolder[title=assets]").click();
			await body.locator(".subfolder[title=studio-potential]").click();
			await expect(body.locator(".asset")).toHaveCount(112);
			await expect(current).toHaveText("studio-potential");
			await crumbs.getByRole("button", { name: "src", exact: true }).click();
			await expect(current).toHaveText("src");
			await expect(body.locator(".subfolder[title=assets]")).toBeVisible();
		}
		if (view === "friends") {
			const application = body.locator(".switch-list");
			await application.click();
			await body.getByRole("button", { name: "返回友链列表" }).click();
			await application.click();
			await page.keyboard.press("Escape");
			await expect(application).toContainText("友链申请");
			await expect(body).toHaveClass(/expanded/);
			await body.getByRole("button", { name: "新建友链" }).click();
			const form = page.getByRole("dialog", { name: "新建友链" });
			await form.getByRole("button", { name: "返回", exact: true }).click();
			await expect(form).toBeHidden();
			await body.getByRole("button", { name: "新建友链" }).click();
			await form.getByRole("button", { name: "选择好友名片" }).click();
			const cards = page.getByRole("dialog", { name: "选择好友名片" });
			await expect(cards.locator(".choice")).toHaveCount(32);
			await cards.getByLabel("搜索名片或干员").fill("洛茜");
			await cards.locator(".choice").click();
			await cards.getByRole("button", { name: "使用名片" }).click();
			await expect(form.locator(".friend-sample")).toHaveAttribute(
				"data-card",
				/0028_wulfa$/,
			);
			if (!(await form.getByLabel("友链申请原文").isVisible()))
				await form.locator("summary").click();
			await form
				.getByLabel("友链申请原文")
				.fill("站点名称：算法笔记\n站点链接：https://example.org/notes/");
			await form.getByRole("button", { name: "识别并填入" }).click();
			await expect(form.getByLabel("站点名称", { exact: true })).toHaveValue(
				"算法笔记",
			);
			await form.getByRole("button", { name: "添加友链", exact: true }).click();
			await expect(
				body.locator(".friend-card").filter({ hasText: "算法笔记" }),
			).toHaveAttribute("data-card", /0028_wulfa$/);
		}
		if (view === "posts") {
			await body
				.getByRole("button", { name: /^移动文章 / })
				.first()
				.click();
			const move = body.locator(".series-dialog");
			await move.getByLabel("文章路径").fill("algorithms/segment-tree");
			await move.getByRole("button", { name: "确认移动" }).click();
			await expect(move).not.toBeVisible();
			assert.equal(
				(
					await page.request.get(`${origin}/posts/segtree/segtree/`, {
						maxRedirects: 0,
					})
				).status(),
				404,
			);
			assert.equal(
				(
					await page.request.get(`${origin}/posts/algorithms/segment-tree/`)
				).status(),
				200,
			);
		}
		if (view === "settings") {
			// Production can combine the global silver theme after the settings bundle.
			await expect(body.locator(".settings-panel")).toHaveCSS(
				"background-image",
				"none",
			);
			await expect(body.locator(".settings-panel")).toHaveCSS("padding", "0px");
			await checkSettingsDrag(page, body);
			await body.getByRole("tab", { name: "首页与公告" }).click();
			for (const [label, folder, n] of [
				["桌面端", "desktop", 6],
				["移动端", "mobile", 7],
			]) {
				const field = body.getByRole("textbox", {
					name: `${label}壁纸`,
					exact: true,
				});
				const before = await field.inputValue();
				assert.equal(before.split("\n").length, n);
				const show = body.getByRole("button", {
					name: `从图库选择${label}壁纸`,
				});
				await show.click();
				const choices = page.getByRole("dialog", {
					name: `选择${label}壁纸`,
				});
				await expect(
					choices.locator(".folder[aria-pressed=true]"),
				).toHaveAttribute("title", folder);
				const heading = choices.locator(".folder-info h2");
				await expect(heading).toContainText(folder);
				await expect(heading).not.toContainText(
					/示例|例如|如\s*[dm]\d+|\.webp/i,
				);
				await expect(
					choices.locator(".toggle-choice[aria-pressed=true]"),
				).toHaveCount(n);
				await choices.locator(".toggle-choice").first().click();
				await choices.locator(".folder[title=名片]").click();
				await choices.locator(".toggle-choice").first().click();
				await choices.getByRole("button", { name: /确认选择/ }).click();
				const after = await field.inputValue();
				assert.equal(after.split("\n").length, n);
				assert.ok(!after.includes(before.split("\n")[0]));
				assert.ok(decodeURIComponent(after).includes("/gallery/名片/"));
				await show.click();
				await expect(
					choices.locator(".toggle-choice[aria-pressed=true]"),
				).toHaveCount(n - 1);
				await choices
					.getByRole("button", { name: "清空", exact: true })
					.click();
				await choices.getByRole("button", { name: "关闭图库" }).click();
				await expect(field).toHaveValue(after);
			}
			await body.getByRole("button", { name: "撤销更改" }).click();
			await body.getByRole("tab", { name: "后台外观" }).click();
			await expect(body.getByLabel("动画清晰度")).toBeVisible();
			await body.getByRole("button", { name: "选择个人名片" }).click();
			const picker = page.getByRole("dialog", { name: "选择个人名片" });
			await picker.getByRole("button", { name: "干员", exact: true }).click();
			await expect(picker.locator(".choice")).toHaveCount(19);
			await picker.getByLabel("搜索名片或干员").fill("庄方宜");
			await picker.locator(".choice").click();
			await picker.getByRole("button", { name: "使用名片" }).click();
			await expect(profile).toHaveAttribute("data-card", /0030_zhuangfy$/);
			await body
				.getByLabel("设置好友名片的对象")
				.selectOption({ label: "算法笔记" });
			await body.getByRole("button", { name: "选择好友名片" }).click();
			const friendPicker = page.getByRole("dialog", { name: "选择好友名片" });
			await friendPicker
				.getByRole("button", { name: "初始连接", exact: true })
				.click();
			await friendPicker.getByRole("button", { name: "使用名片" }).click();
			await body.getByRole("button", { name: "祀", exact: true }).click();
			await body.getByRole("button", { name: "从图库选择" }).click();
			const library = body.locator(".background-library");
			const wallpaper = body.locator(".background-picker img");
			await expect(library.locator(".asset")).toHaveCount(32);
			await library.getByLabel("搜索当前文件夹").fill("不浊");
			await library.locator(".asset .primary").click();
			await expect(wallpaper).toHaveJSProperty("naturalWidth", 1920);
			assert.equal(
				decodeURIComponent(await wallpaper.getAttribute("src")),
				"/gallery/名片/祀 · 不浊.webp",
			);
			await body.getByRole("button", { name: "从图库选择" }).click();
			await library.locator(".folder[title=潜能插画]").click();
			await expect(library.locator(".asset")).toHaveCount(112);
			await library.getByLabel("搜索当前文件夹").fill("祀·潜能五");
			await library.locator(".asset .primary").click();
			await expect(wallpaper).toHaveJSProperty("naturalWidth", 2048);
			await expect(wallpaper).toHaveJSProperty("naturalHeight", 1152);
			await body.getByLabel("虚化", { exact: true }).fill("12");
			await body.getByRole("button", { name: "保存外观" }).click();
			await expect(page.getByText("已保存后台外观")).toBeVisible();
			const data = await (
				await page.request.get(origin + "/api/admin/friends")
			).json();
			assert.equal(
				data.items.find((item) => item.title === "算法笔记").card,
				"business_card_topic_normal_2",
			);
			await expect(
				page.locator(".watch-screen > .watch-wallpaper img"),
			).toHaveCSS("filter", /blur\(12px\)/);
			const saved = await (
				await page.request.get(origin + "/api/admin/appearance")
			).json();
			assert.equal(
				decodeURIComponent(saved.wallpaper),
				"/gallery/潜能插画/祀·潜能五·不浊.webp",
			);
		}
		if (view === "editor") {
			await checkPreview(page, body);
			// A full article extends a long way beyond the visible 3-D dial.
			// Its virtual scroller must stay measurable when the panel shrinks.
			await page.evaluate(() => {
				location.hash = "editor/1";
			});
			await expect(body.locator(".article-title")).not.toHaveValue("");
			await body.getByRole("button", { name: "文章设置", exact: true }).click();
			const settings = page.getByRole("dialog", { name: "文章设置" });
			await expect(settings).toBeVisible();
			await settings.getByRole("button", { name: "完成设置" }).click();
			await expect(settings).toBeHidden();
			await page.locator(".dial-head button").focus();
		}
		if (view === "status") {
			const cards = body
				.locator(".monitor-grid")
				.first()
				.locator(".monitor-card");
			await expect
				.poll(() =>
					cards.evaluateAll((items) => {
						const [a, b, c] = items.map((item) => item.getBoundingClientRect());
						return (
							Math.abs(a.y - b.y) < 1 &&
							c.y > a.bottom &&
							Math.abs(a.width - b.width) < 1 &&
							a.height >= 125
						);
					}),
				)
				.toBe(true);
			await expect(
				body.getByRole("button", { name: "刷新", exact: true }),
			).toHaveCount(0);
			samples.length = 0;
			await expect.poll(() => samples.length).toBeGreaterThanOrEqual(3);
			const elapsed = samples.at(-1) - samples.at(-3);
			assert.ok(
				elapsed > 1300 && elapsed < 3200,
				"visible status refreshes once a second",
			);
		}
		await page.keyboard.press("Escape");
		await expect(body).not.toHaveClass(/expanded/);
		if (view === "editor") {
			await page.waitForTimeout(650);
			const frame = body.frameLocator(".editor-host iframe");
			await expect(frame.locator(".cm-content")).toContainText("线段树");
			assert.equal(
				await page.evaluate(
					() =>
						getComputedStyle(document.querySelector(".instrument"))
							.transform ===
						getComputedStyle(document.querySelector(".hud-plane")).transform,
				),
				true,
			);
			const scroll = frame.locator(".cm-scroller");
			assert.ok(
				await scroll.evaluate(
					(el) =>
						el.scrollHeight > el.clientHeight && el.scrollHeight < 1_000_000,
				),
			);
		}
		await page.locator(".dismiss-pane").click();
		await expect(body).toHaveCount(0);
	}
	assert.deepEqual(
		previewPosts,
		[],
		"editing Markdown must not POST to /preview",
	);
	await checkTools(page, rail);
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.setViewportSize({ width: 620, height: 900 });
	await expect(page.locator(".watch-screen")).toBeVisible();
	await page.locator(".watch-power").click();
	await expect(page.locator(".ef-start")).toBeVisible();
	await page.locator(".ef-start").click();
	await expect(page.locator("#username")).toHaveValue(username);
	await expect(page.locator("#password")).toHaveValue("");
	await page.keyboard.press("Escape");
	await expect(walker).toHaveAttribute("href", /si-hd/);
	await page.getByRole("button", { name: "静音", exact: true }).click();
	const sounds = [];
	page.on("request", (req) => {
		if (/\.(ogg|mp3)$/.test(req.url())) sounds.push(req.url());
	});
	await page.reload();
	await expect(
		page.getByRole("button", { name: "开启登录声音", exact: true }),
	).toBeVisible();
	await page.locator(".ef-rail button").filter({ hasText: "设置" }).click();
	await expect(page.getByLabel("登录音乐", { exact: true })).toHaveValue("42");
	await expect(page.getByLabel("操作音效", { exact: true })).toHaveValue("76");
	assert.deepEqual(sounds, [], "Muted login must not download audio");
	const phone = await browser.newPage({ ...devices["iPhone 13"] });
	phone.on("pageerror", (e) => errors.push(e.message));
	const phoneAudio = [];
	phone.on("request", (request) => {
		if (
			request.resourceType() === "media" ||
			/\.(ogg|mp3|wav)(\?|$)/.test(request.url())
		)
			phoneAudio.push(request.url());
	});
	await phone.goto(`${origin}/admin/`);
	await expect(phone).toHaveTitle(consoleTitle);
	await expect(phone.locator("#username")).toHaveValue("");
	await phone.locator("#username").fill(username);
	await expect(phone.locator(".access a")).toHaveCount(0);
	await phone.locator("#password").fill(password);
	await phone.locator("button.primary").click();
	await expect(phone.locator(".mobile-hub")).toBeVisible();
	await checkPhoneEditor(phone);
	await phone.evaluate(() => {
		location.hash = "files";
	});
	const path = phone.getByRole("navigation", { name: "文件夹路径" });
	const currentFolder = path.locator('[aria-current="location"]');
	await expect(currentFolder).toHaveText("attachments");
	await phone.locator(".subfolder[title=竞赛]").click();
	await expect(currentFolder).toHaveText("竞赛");
	await path.getByRole("button", { name: "files", exact: true }).click();
	await expect(currentFolder).toHaveText("files");
	await expect(phone.locator(".subfolder[title=attachments]")).toBeVisible();
	await phone.evaluate(() => {
		location.hash = "settings";
	});
	await phone.getByRole("tab", { name: "后台外观" }).click();
	await expect(phone.getByLabel("操作音效", { exact: true })).toHaveCount(0);
	await phone.getByRole("button", { name: "选择个人名片" }).click();
	const mobileCards = phone.locator(".card-picker");
	await expect(mobileCards.locator(".choice[aria-pressed=true]")).toContainText(
		"庄方宜",
	);
	await expect(
		mobileCards.locator(".choice[aria-pressed=true]"),
	).toBeInViewport();
	assert.ok(
		await mobileCards
			.locator(".choice")
			.evaluateAll((items) =>
				items.every((item) => item.clientHeight >= item.scrollHeight - 1),
			),
	);
	await mobileCards.getByRole("button", { name: "返回", exact: true }).click();
	await phone.evaluate(() => {
		location.hash = "home";
	});
	await expect(phone.locator(".mobile-hub")).toBeVisible();
	await phone.setViewportSize({ width: 844, height: 390 });
	await expect(phone.locator(".mobile-hub")).toBeVisible();
	await expect(phone.locator(".instrument")).toHaveCount(0);
	assert.deepEqual(
		phoneAudio,
		[],
		"Phone must not request music or sound effects",
	);
	assert.deepEqual(errors, []);
});
