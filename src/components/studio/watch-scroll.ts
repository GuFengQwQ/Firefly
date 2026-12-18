// RightBottomNode centers (x, y, z), including one position above the
// viewport. The six rows have five complete visible slots.
const rows = [
	[534, -246, 72.93],
	[615.21, -119.43, 71.61],
	[650.2, 6.97, 71.05],
	[637.76, 131.21, 71.25],
	[580.02, 253.36, 72.18],
	[503.25, 374.64, 73.43],
	[450, 495, 74],
];
export const maxToolOffset = 1;

type ToolPosition = {
	x: number;
	y: number;
	z: number;
	top: number;
	bottom: number;
	clipped: boolean;
	inert: boolean;
};

export function clampOffset(position: number): number {
	return Math.min(maxToolOffset, Math.max(0, position));
}

// Interpolate along the original curve, keeping the rows in source order.
export function toolPosition(row: number, offset: number): ToolPosition {
	const slot = row + 1 - clampOffset(offset);
	const segment = Math.min(Math.floor(slot), rows.length - 2);
	const before = Math.max(0, segment - 1);
	const after = Math.min(rows.length - 1, segment + 2);
	const t = slot - segment;
	const u = 1 - t;
	const [x, y, z] = rows[segment].map((start, axis) => {
		const end = rows[segment + 1][axis];
		const m = (end - rows[before][axis]) / (segment + 1 - before);
		const n = (rows[after][axis] - start) / (after - segment);
		return (
			start * u * u * (1 + 2 * t) +
			end * t * t * (1 + 2 * u) +
			t * u * (u * m - t * n)
		);
	});
	// Viewport node 402 has center y=145.43, height 654.65. The front
	// face and the shadow each own their mask to preserve the depth gap.
	const top = -181.895 + 59.59 - y;
	const bottom = 472.755 + 59.59 - y;
	return {
		x,
		y,
		z,
		top,
		bottom,
		clipped: top > 0 || bottom < 119.18,
		inert: top > 59.59 || bottom < 59.59,
	};
}

// Solve the two homogeneous screen equations on the moving button plane.
// x and y are CSS pixels relative to the camera's transform origin.
export function projectedY(
	m: ArrayLike<number>,
	x: number,
	y: number,
	z = 96,
): number {
	const a = m[0] - x * m[3];
	const b = m[4] - x * m[7];
	const c = m[1] - y * m[3];
	const d = m[5] - y * m[7];
	const w = m[15] + z * m[11];
	const det = a * d - b * c;
	if (Math.abs(det) < 1e-8) return 0;
	return (
		(a * (y * w - m[13] - z * m[9]) - c * (x * w - m[12] - z * m[8])) / det
	);
}

export function toolScroll(
	node: HTMLElement,
	update: (offset: number, dragging: boolean) => void,
): { destroy(): void } {
	const camera = node.closest<HTMLElement>(".instrument");
	const reduced = matchMedia("(prefers-reduced-motion: reduce)");
	const events = new AbortController();
	const options = { signal: events.signal };
	let position = 0;
	let target: number | undefined;
	let frame = 0;
	let suppressClick = false;
	let drag:
		| {
				id: number;
				x: number;
				y: number;
				start: number;

				moved: boolean;
		  }
		| undefined;

	function paint(value: number) {
		position = clampOffset(value);
		update(position, !!drag?.moved);
	}
	function stop() {
		cancelAnimationFrame(frame);
		target = undefined;
	}
	function step(delta: number) {
		if (drag) return;
		const start = position;
		const current = target ?? position;
		const end = clampOffset(current + delta);
		if (end === current) return;
		stop();
		if (reduced.matches || start === end) return paint(end);
		const began = performance.now();
		target = end;
		function animate(now: number) {
			const t = Math.max(0, Math.min(1, (now - began) / 260));
			paint(end + (start - end) * (1 - t) ** 3);
			if (t < 1) frame = requestAnimationFrame(animate);
			else target = undefined;
		}
		frame = requestAnimationFrame(animate);
	}
	function localY(e: PointerEvent) {
		if (!camera?.style.transform) return e.clientY;
		const m = new DOMMatrixReadOnly(camera.style.transform);
		return projectedY(
			m.toFloat64Array(),
			e.clientX - innerWidth / 2,
			e.clientY - innerHeight / 2,
		);
	}
	function press(e: PointerEvent) {
		suppressClick = false;
		if (
			drag ||
			!e.isPrimary ||
			e.button !== 0 ||
			e.ctrlKey ||
			e.metaKey ||
			e.altKey ||
			e.shiftKey ||
			!(e.target instanceof Element) ||
			e.target.closest(".arrow")
		)
			return;
		stop();
		drag = {
			id: e.pointerId,
			x: e.clientX,
			y: e.clientY,
			start: localY(e),

			moved: false,
		};
		// Keep ordinary links/buttons as click targets until the threshold.
		e.target.setPointerCapture(e.pointerId);
	}
	function move(e: PointerEvent) {
		if (!drag || drag.id !== e.pointerId) return;
		if (!drag.moved) {
			if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
			drag.moved = true;
			suppressClick = true;
			node.setPointerCapture(e.pointerId);
		}
		const y = localY(e);
		// Measure each movement from the clamped position. Reversing at
		// either stop responds immediately, even after a very long drag.
		paint(position + (drag.start - y) / 124);
		drag.start = y;
	}
	function release(e: PointerEvent) {
		if (!drag || drag.id !== e.pointerId) return;
		const moved = drag.moved;
		drag = undefined;
		if (moved) paint(position);
	}
	function cancel() {
		stop();
		drag = undefined;
		paint(position);
	}
	node.addEventListener("pointerdown", press, options);
	node.addEventListener("pointermove", move, options);
	node.addEventListener("pointerup", release, options);
	node.addEventListener("pointercancel", cancel, options);
	node.addEventListener("dragstart", (e) => e.preventDefault(), options);
	node.addEventListener(
		"click",
		(e) => {
			if (suppressClick && e.detail) {
				suppressClick = false;
				e.preventDefault();
				e.stopImmediatePropagation();
				return;
			}
			const arrow = e.target instanceof Element && e.target.closest(".arrow");
			if (arrow) step(arrow.classList.contains("up") ? -1 : 1);
		},
		{ ...options, capture: true },
	);
	node.addEventListener(
		"wheel",
		(e) => {
			if (e.ctrlKey || !e.deltaY) return;
			e.preventDefault();
			const delta =
				e.deltaMode === 0 && Math.abs(e.deltaY) < 50
					? e.deltaY / 100
					: Math.sign(e.deltaY);
			step(delta);
		},
		{ ...options, passive: false },
	);
	node.addEventListener(
		"keydown",
		(e) => {
			if (
				!["ArrowDown", "ArrowUp"].includes(e.key) ||
				e.altKey ||
				e.metaKey ||
				e.ctrlKey ||
				e.isComposing
			)
				return;
			e.preventDefault();
			const up = e.key === "ArrowUp";
			node
				.querySelector<HTMLButtonElement>(up ? ".up" : ".down")
				?.focus({ preventScroll: true });
			step(up ? -1 : 1);
		},
		options,
	);
	window.addEventListener("blur", cancel, options);
	reduced.addEventListener("change", cancel, options);
	return {
		destroy() {
			stop();
			events.abort();
		},
	};
}
