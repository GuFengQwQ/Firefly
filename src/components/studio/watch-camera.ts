// DDDuoDuo/EndfieldHUD 97cab14, WatchSource/Scene (runtime-root-camera,
// WatchPanel_PC/Content, watch_in01). DOM coordinates = Unity (x, -y, -z).
type Rotation = [x: number, y: number, z: number, w: number];
type Key = [time: number, value: number, slope: number];
const NEUTRAL: Rotation = [0, 0, 0, 1];
const OPEN_MS = 750;
const TILT_MS = 500;
const PITCH: Key[] = [
	[-1, -1, 0.304928839],
	[-0.510316074, -0.850681245, 0.504885018],
	[0.509774148, 0.864305913, 0.979005158],
	[1, 1, 0.276799113],
];
const YAW: Key[] = [
	[-1, -1, 0.05619042],
	[-0.399841189, -0.966276824, 0.129703999],
	[0, 0.005836278, 2.619273424],
	[0.344794214, 0.973776579, 0.124966837],
	[1, 1, 0.040023182],
];

// WatchNode quaternion keys at 60 Hz from 250 ms to 750 ms: x, w, dx/dt, dw/dt.
const OPEN_ROTATION = [
	[0.300705791, 0.953716934, 0.0602906421, -0.0190436672],
	[0.301710635, 0.953399539, 0.0469448753, -0.0148433316],
	[0.302270621, 0.953222156, 0.0180816483, -0.00572919333],
	[0.302313358, 0.953208566, -0.0157517064, 0.00499069272],
	[0.301745564, 0.953388512, -0.0561046116, 0.0177347511],
	[0.300443202, 0.953799725, -0.105256051, 0.0331002213],
	[0.298237026, 0.954491854, -0.166757271, 0.051993683],
	[0.294884622, 0.955532849, -0.24645099, 0.0758438706],
	[0.290021986, 0.957019985, -0.35474062, 0.107080847],
	[0.283059925, 0.959102213, -0.512533903, 0.150353789],
	[0.272937506, 0.962031782, -0.769859493, 0.216098249],
	[0.25739792, 0.966305494, -1.29332483, 0.335992873],
	[0.229826644, 0.973231554, -3.25967646, 0.677115917],
	[0.148741946, 0.988876045, -4.825984, 0.731634498],
	[0.0689603835, 0.99761939, -3.24279737, 0.308924139],
	[0.0406486578, 0.999173522, -1.33818614, 0.0625205636],
	[0.0243542232, 0.999703407, -0.812079728, 0.0220281091],
	[0.0135793593, 0.999907792, -0.548779249, 0.00834704284],
	[0.00606159819, 0.999981642, -0.385627329, 0.00275910157],
	[0.000725126709, 0.999999762, -0.272837907, 0.000413060596],
	[-0.0030329905, 0.99999541, -0.189401865, -0.000461340416],
	[-0.00558826281, 0.999984384, -0.124751344, -0.000638366328],
	[-0.00719136465, 0.999974132, -0.0729257166, -0.000495315064],
	[-0.00801911764, 0.999967873, -0.0302922837, -0.000232458333],
	[-0.00820110645, 0.999966383, 0.00550236134, 0.0000429153806],
	[-0.00783570576, 0.999969304, 0.0360563286, 0.000273585581],
	[-0.00699923001, 0.999975502, 0.0624949448, 0.000423789432],
	[-0.00575254299, 0.99998343, 0.0856287628, 0.00047743367],
	[-0.00414494053, 0.999991417, 0.106107995, 0.000423789432],
	[-0.00221561315, 0.999997556, 0.124348089, 0.000257492065],
	[0, 1, 0.132936433, 0.000146627048],
];

function hermite(a: number, b: number, m: number, n: number, t: number) {
	const s = 1 - t;
	return (
		a * s * s * (1 + 2 * t) + b * t * t * (1 + 2 * s) + t * s * (s * m - t * n)
	);
}

function sample(keys: Key[], time: number) {
	const i = keys.findIndex(([t]) => t >= time);
	if (i <= 0) return keys[i === 0 ? 0 : keys.length - 1][1];
	const [start, a, m] = keys[i - 1];
	const [end, b, n] = keys[i];
	const dt = end - start;
	return hermite(a, b, m * dt, n * dt, (time - start) / dt);
}

function tilt(x: number, y: number): Rotation {
	// Desktop gain 1.25. Unity applies X, then Y, on the world canvas.
	const halfDegree = (1.25 * Math.PI) / 360;
	const pitch = -2 * halfDegree * sample(PITCH, -y);
	const yaw = -3 * halfDegree * sample(YAW, x);
	const sx = Math.sin(pitch);
	const sy = Math.sin(yaw);
	const cx = Math.cos(pitch);
	const cy = Math.cos(yaw);
	return [sx * cy, sy * cx, -sy * sx, cx * cy];
}

// Local rigid transforms in CSS matrix3d column order.
function pose([x, y, z, w]: Rotation, tx = 0, ty = 0, tz = 0) {
	const k = 2 / (x * x + y * y + z * z + w * w);
	// biome-ignore format: keep each column together
	return [
		1-k*(y*y+z*z), k*(x*y+z*w), k*(x*z-y*w), 0,
		k*(x*y-z*w), 1-k*(x*x+z*z), k*(y*z+x*w), 0,
		k*(x*z+y*w), k*(y*z-x*w), 1-k*(x*x+y*y), 0,
		tx, ty, tz, 1,
	];
}

function multiply(a: number[], b: number[]) {
	return b.map((_, index) => {
		const row = index % 4;
		const col = index - row;
		return (
			a[row] * b[col] +
			a[row + 4] * b[col + 1] +
			a[row + 8] * b[col + 2] +
			a[row + 12] * b[col + 3]
		);
	});
}

const CONTENT = pose(
	[0.190960556, -0.00356866, -0.024030505, 0.981297016],
	30,
	13,
	296,
);
const CANVAS = pose(NEUTRAL, 0, 0, 200);
const SETTLED = multiply(CONTENT, CANVAS);
// The original widens vertical FOV on narrow displays to keep horizontal
// coverage. In design pixels this is one focal length and a uniform fit.
const FOCAL = 675 / Math.tan((15.381799698 * Math.PI) / 360);

/** A point on the projected dial axis at any layer depth z equals
 * (x * z, y * z, z). Solve in homogeneous coordinates so every ring stays
 * centered on the map reticle, even as the camera tilts. */
export function dialAxis(m: number[]): [number, number] {
	const px = m[12] / m[15];
	const py = m[13] / m[15];
	const a = m[0] - px * m[3];
	const b = m[4] - px * m[7];
	const c = m[1] - py * m[3];
	const d = m[5] - py * m[7];
	const dx = px * m[11] - m[8];
	const dy = py * m[11] - m[9];
	const det = a * d - b * c;
	return [(dx * d - b * dy) / det, (a * dy - dx * c) / det];
}

function opening(ms: number) {
	if (ms >= OPEN_MS) return SETTLED;
	const frame = Math.max(0, (ms - 250) * 0.06);
	const i = Math.floor(frame);
	const a = OPEN_ROTATION[i];
	const b = OPEN_ROTATION[i + 1];
	const x = hermite(a[0], b[0], a[2] / 60, b[2] / 60, frame - i);
	const w = hermite(a[1], b[1], a[3] / 60, b[3] / 60, frame - i);

	// Weighted z curve. Invert its Bezier time control points (0,.5563,0,1).
	let lo = 0;
	let hi = 1;
	for (let j = 0; j < 24; j++) {
		const t = (lo + hi) / 2;
		const u = 1 - t;
		if (t * t * t + 3 * u * u * t * 0.556278944 < ms / OPEN_MS) lo = t;
		else hi = t;
	}
	const z = hermite(
		200,
		0,
		3 * 0.75 * 0.556278944 * 0.926332891,
		3 * 0.75 * 2.419485092,
		lo,
	);
	return multiply(CONTENT, multiply(pose([x, 0, 0, w], 0, 0, -z), CANVAS));
}

/** All timestamps are elapsed milliseconds since the dial mounted. */
export class WatchCamera {
	private from = NEUTRAL;
	private to = NEUTRAL;
	private start = -TILT_MS;
	private opened = false;

	private rotation(ms: number): Rotation {
		const t = (ms - this.start) / TILT_MS;
		if (t >= 1) return this.to;
		if (t <= 0) return this.from;
		const dot = this.from.reduce((s, v, i) => s + v * this.to[i], 0);
		// All possible targets are within 10 degrees of one another.
		if (dot >= 1 - 1e-12) return this.to;
		const angle = Math.acos(dot);
		const f = t * (2 - t);
		const a = Math.sin((1 - f) * angle) / Math.sin(angle);
		const b = Math.sin(f * angle) / Math.sin(angle);
		return this.from.map((v, i) => v * a + this.to[i] * b) as Rotation;
	}

	/** Normalized pointer, (-1,-1) at top left. Omit it to recenter. */
	aim(ms: number, pointer?: [number, number]): void {
		const target = pointer ? tilt(...pointer) : NEUTRAL;
		if (this.to.every((value, i) => value === target[i])) return;
		this.from = this.rotation(ms);
		this.to = target;
		this.start = ms;
	}

	moving(ms: number): boolean {
		return !this.opened || ms < this.start + TILT_MS;
	}

	matrix(ms: number, width: number, height: number, reduced = false): number[] {
		if (reduced) {
			this.from = this.to = NEUTRAL;
			this.start = -TILT_MS;
		}
		if (reduced || ms >= OPEN_MS) this.opened = true;
		const world = multiply(
			pose(this.rotation(ms)),
			this.opened ? SETTLED : opening(ms),
		);
		const fit = Math.min(width / 2400, height / 1350);
		return world.map((v, i) =>
			i % 4 === 3 ? v - world[i - 1] / FOCAL : v * fit,
		);
	}
}

/** Svelte action on a centered 1920×1080 preserve-3d canvas. */
export function watchCamera(
	node: HTMLElement,
	initiallyPaused = false,
): {
	update(value: boolean): void;
	destroy(): void;
} {
	let paused = initiallyPaused;
	const stage = node.parentElement ?? document.documentElement;
	const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
	const camera = new WatchCamera();
	const start = performance.now();
	let bounds = stage.getBoundingClientRect();
	let frame = 0;
	let pointer: [number, number] | undefined;

	function request() {
		if (!paused && !frame) frame = window.requestAnimationFrame(draw);
	}
	function draw(time: number) {
		frame = 0;
		const { left, top, width, height } = bounds;
		if (!width || !height) return;
		const ms = Math.max(0, time - start);
		if (!motion.matches)
			camera.aim(
				ms,
				pointer && [
					((pointer[0] - left) * 2) / width - 1,
					((pointer[1] - top) * 2) / height - 1,
				],
			);
		const matrix = camera.matrix(ms, width, height, motion.matches);
		const [rayX, rayY] = dialAxis(matrix);
		node.style.setProperty("--axis-x", String(rayX));
		node.style.setProperty("--axis-y", String(rayY));
		const projection = `matrix3d(${matrix.join(",")})`;
		node.style.transform = projection;
		// Keep the module on its own compositing layer. A transparent
		// full-screen dialog intersecting the 3D scene breaks depth sorting.
		stage.style.setProperty("--projection", projection);
		if (camera.moving(ms)) request();
	}
	// Frame documents have their own client coordinates. Keep the screen-to-
	// viewport offset from the parent so moving over the Markdown editor or
	// preview drives the same camera without measuring a tilted bounding box.
	let origin: [number, number] | undefined;
	function move(event: PointerEvent) {
		if (paused || motion.matches || event.pointerType === "touch") return;
		if (!event.view || event.view === window) {
			origin = [event.screenX - event.clientX, event.screenY - event.clientY];
			pointer = [event.clientX, event.clientY];
		} else if (origin) {
			pointer = [event.screenX - origin[0], event.screenY - origin[1]];
		} else {
			const child = event.view?.frameElement;
			if (!child) return;
			const rect = child.getBoundingClientRect();
			pointer = [
				rect.left + (event.clientX * rect.width) / child.clientWidth,
				rect.top + (event.clientY * rect.height) / child.clientHeight,
			];
		}
		request();
	}
	function followFrame(event: Event) {
		const frame = event.target;
		if (frame instanceof HTMLIFrameElement && frame.closest(".ff-editor"))
			frame.contentDocument?.addEventListener("pointermove", move, {
				passive: true,
			});
	}
	function blur() {
		// Focusing a child frame blurs the window without leaving the page.
		if (!document.hasFocus()) reset();
	}
	function reset() {
		origin = undefined;
		pointer = undefined;
		request();
	}
	const resize = new ResizeObserver(() => {
		bounds = stage.getBoundingClientRect();
		origin = undefined;
		request();
	});
	resize.observe(stage);
	stage.addEventListener("load", followFrame, true);
	window.addEventListener("pointermove", move, { passive: true });
	window.addEventListener("blur", blur);
	document.documentElement.addEventListener("pointerleave", reset);
	motion.addEventListener("change", reset);
	draw(start);
	return {
		update(value) {
			paused = value;
			if (paused) {
				window.cancelAnimationFrame(frame);
				frame = 0;
			} else reset();
		},
		destroy() {
			window.cancelAnimationFrame(frame);
			resize.disconnect();
			stage.removeEventListener("load", followFrame, true);
			window.removeEventListener("pointermove", move);
			window.removeEventListener("blur", blur);
			document.documentElement.removeEventListener("pointerleave", reset);
			motion.removeEventListener("change", reset);
		},
	};
}
