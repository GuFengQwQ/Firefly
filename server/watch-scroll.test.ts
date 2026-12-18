import assert from "node:assert/strict";
import { test } from "node:test";
import { WatchCamera } from "../src/components/studio/watch-camera.ts";
import {
	clampOffset,
	maxToolOffset,
	projectedY,
	toolPosition,
} from "../src/components/studio/watch-scroll.ts";

test("six tool rows are bounded and both end rows have a complete visible slot", () => {
	const pivots = [
		[615.21, -119.43, 71.61],
		[650.2, 6.97, 71.05],
		[637.76, 131.21, 71.25],
		[580.02, 253.36, 72.18],
		[503.25, 374.64, 73.43],
		[450, 495, 74],
	];
	for (const [index, pivot] of pivots.entries()) {
		const { x, y, z, clipped, inert } = toolPosition(index, 0);
		assert.deepEqual([x, y, z], pivot);
		assert.equal(clipped, index === 5);
		assert.equal(inert, index === 5);
		const end = toolPosition(index, maxToolOffset);
		assert.deepEqual(toolPosition(index, 200), end);
		assert.deepEqual(toolPosition(index, -200), toolPosition(index, 0));
		if (index === 0) {
			assert.ok(end.inert && end.top > 119.18);
		} else {
			assert.deepEqual(end, toolPosition(index - 1, 0));
			assert.ok(!end.inert && !end.clipped);
		}
	}
});

test("offset clamps at either edge and preserves fractional drag positions", () => {
	assert.equal(clampOffset(-500), 0);
	assert.equal(clampOffset(500), 1);
	assert.equal(clampOffset(0.428), 0.428);
	assert.equal(clampOffset(clampOffset(20) - 0.25), 0.75);
	assert.equal(clampOffset(clampOffset(-20) + 0.25), 0.25);
});

test("dragging moves every tile continuously without recycling rows", () => {
	for (let row = 0; row < 6; row++) {
		let prev = toolPosition(row, 0);
		for (let i = 1; i <= 1000; i++) {
			const curr = toolPosition(row, i / 1000);
			assert.ok(prev.y > curr.y && prev.y - curr.y < 0.2);
			assert.ok(Math.abs(curr.x - prev.x) < 0.2);
			assert.ok(Math.abs(curr.z - prev.z) < 0.01);
			prev = curr;
		}
	}
});

test("projected drag recovers local y at each watch tilt and screen scale", () => {
	for (const [w, h] of [
		[1920, 1080],
		[1366, 768],
		[620, 900],
		[3440, 1440],
	]) {
		for (const [x, y] of [
			[-1, 1],
			[0, 0],
			[1, -1],
		]) {
			const camera = new WatchCamera();
			camera.aim(750, [x, y]);
			const m = camera.matrix(1250, w, h);
			for (const row of [0, 1, 2, 3, 4, 5]) {
				const p = toolPosition(row, 0.375);
				const axis = (i: number) =>
					m[i] * (p.x + 59.59) + m[4 + i] * p.y + m[8 + i] * 96 + m[12 + i];
				const y = projectedY(m, axis(0) / axis(3), axis(1) / axis(3));
				assert.ok(Math.abs(y - p.y) < 1e-8);
			}
		}
	}
});
