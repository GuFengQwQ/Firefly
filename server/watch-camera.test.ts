import assert from "node:assert/strict";
import { test } from "node:test";
import {
	dialAxis,
	WatchCamera,
} from "../src/components/studio/watch-camera.ts";

// Independent fixtures from WatchPanel_PC, watch_in01 and runtime-root-camera.
// Canvas coordinates are relative to its center. Divide by homogeneous w,
// as the browser does when applying the CSS transform to every child layer.
function checkPoint(
	m: number[],
	[x, y, z]: [number, number, number],
	[screenX, screenY]: [number, number],
	width = 1920,
	height = 1080,
) {
	const row = (i: number) => x * m[i] + y * m[i + 4] + z * m[i + 8] + m[i + 12];
	assert.ok(row(3) > 0);
	const px = width / 2 + row(0) / row(3);
	const py = height / 2 + row(1) / row(3);
	assert.ok(Math.abs(px - screenX) < 0.002, `x=${px}, expected ${screenX}`);
	assert.ok(Math.abs(py - screenY) < 0.002, `y=${py}, expected ${screenY}`);
}

test("watch projection keeps the content pivot, perspective and child depths", () => {
	const camera = new WatchCamera();
	const m = camera.matrix(750, 1920, 1080);
	checkPoint(m, [0, 0, 0], [983.69287, 485.18341]);
	checkPoint(m, [0, 0, -46], [984.12407, 500.80817]);
	checkPoint(m, [-960, -540, 0], [148.93181, 103.1763]);
	checkPoint(m, [960, 540, 0], [1895.95686, 902.65776]);
	checkPoint(m, [400, -120, 114], [1335.85893, 329.04032]);
	checkPoint(
		camera.matrix(800, 2560, 1080),
		[400, -120, 114],
		[1655.85893, 329.04032],
		2560,
		1080,
	);
	checkPoint(
		camera.matrix(900, 1366, 1024),
		[400, -120, 114],
		[950.40797, 361.91098],
		1366,
		1024,
	);
});

test("opening follows watch_in01 including the rebound and settles at 750 ms", () => {
	const camera = new WatchCamera();
	for (const [ms, x, y] of [
		[0, 1883.3979, 694.56277],
		[250, 1902.13705, 662.48349],
		[400, 1916.48385, 657.22163],
		[459, 1914.38603, 752.0698],
		[530, 1896.90476, 894.40573],
		[650, 1894.4993, 908.18677],
		[750, 1895.95686, 902.65776],
	]) {
		checkPoint(camera.matrix(ms, 1920, 1080), [960, 540, 0], [x, y]);
		assert.equal(camera.moving(ms), ms < 750);
	}
});

test("gyro samples both non-linear axes and clamps at the viewport edges", () => {
	const camera = new WatchCamera();
	camera.aim(750, [-1, -1]);
	const tl = camera.matrix(1250, 1920, 1080);
	checkPoint(tl, [0, 0, 0], [1011.63882, 503.82933]);
	checkPoint(tl, [-500, 200, 80], [570.70934, 673.48852]);
	camera.aim(1250, [1.2, 1.3]);
	const br = camera.matrix(1750, 1920, 1080);
	checkPoint(br, [0, 0, 0], [955.95421, 466.68568]);
	checkPoint(br, [-500, 200, 80], [500.06943, 621.8051]);
	camera.aim(1800, [0.12, -0.215]);
	checkPoint(
		camera.matrix(2300, 1920, 1080),
		[400, -120, 114],
		[1323.94729, 336.9093],
	);
});

test("retargeting preserves the current pose and repeated events do not restart easing", () => {
	const camera = new WatchCamera();
	const rest = camera.matrix(1000, 1920, 1080);
	camera.aim(1000, [1, 1]);
	camera.aim(1100, [1, 1]);
	const half = camera.matrix(1250, 1920, 1080);
	checkPoint(half, [0, 0, 0], [962.86922, 471.29804]);
	camera.aim(1250, [-1, -1]);
	assert.deepEqual(camera.matrix(1250, 1920, 1080), half);
	assert.equal(camera.moving(1749), true);
	assert.equal(camera.moving(1750), false);
	camera.aim(1750);
	assert.deepEqual(camera.matrix(2250, 1920, 1080), rest);
});

test("reduced motion cancels opening and gyro, restoring a stable projection", () => {
	const camera = new WatchCamera();
	camera.aim(100, [1, 1]);
	const rest = new WatchCamera().matrix(750, 1920, 1080);
	assert.deepEqual(camera.matrix(150, 1920, 1080, true), rest);
	assert.equal(camera.moving(150), false);
	assert.deepEqual(camera.matrix(250, 1920, 1080), rest);
});

test("Every ring origin projects onto the map center throughout camera motion", () => {
	const camera = new WatchCamera();
	for (const [width, height] of [
		[1440, 900],
		[1920, 1080],
		[790, 1056],
	]) {
		let ms = 750;
		for (const [x, y] of [
			[0, 0],
			[1, -1],
			[-1, 1],
			[1, 1],
			[-1, -1],
		]) {
			camera.aim(ms, [x, y]);
			for (const step of [0, 125, 325, 500]) {
				const m = camera.matrix(ms + step, width, height);
				const [dx, dy] = dialAxis(m);
				for (const z of [-122, -100, 0, 2, 4, 14, 44, 50]) {
					function project(i: number) {
						return (m[i] * dx + m[i + 4] * dy + m[i + 8]) * z + m[i + 12];
					}
					assert.ok(Math.abs(project(0) / project(3) - m[12] / m[15]) < 1e-6);
					assert.ok(Math.abs(project(1) / project(3) - m[13] / m[15]) < 1e-6);
				}
			}
			ms += 500;
		}
	}
});
