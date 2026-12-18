import assert from "node:assert/strict";
import { test } from "node:test";
import { dragPosition } from "../src/components/studio/drag-scroll.ts";

test("drag follows the pointer in scaled panels and unscaled documents", () => {
	assert.equal(dragPosition(0, 68, 0.8, 1200), 85);
	assert.equal(dragPosition(130, -36, 1.5, 1200), 106);
	assert.equal(dragPosition(20, 110, 1, 1200), 130);
});

test("a drag reverses immediately after either scroll stop", () => {
	const bottom = dragPosition(98, 150, 1, 100);
	assert.equal(bottom, 100);
	assert.equal(dragPosition(bottom, -2, 1, 100), 98);
	const top = dragPosition(2, -150, 1, 100);
	assert.equal(top, 0);
	assert.equal(dragPosition(top, 2, 1, 100), 2);
});

test("fractional movements accumulate without rounding at every mouse event", () => {
	const increments = Array.from({ length: 20 }, () => 0.5);
	const pos = increments.reduce((p, d) => dragPosition(p, d, 2, 100), 20);
	assert.equal(pos, 25);
	assert.equal(pos, dragPosition(20, 10, 2, 100));
});
