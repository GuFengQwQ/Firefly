// EndfieldHUD's EHUDCTY1 and EHUDMAP1 data formats. See assets/studio-map/SOURCES.md.
// World coordinates are degrees east and south, relative to Greenwich and the equator.
import countries from "../../assets/studio-map/Countries.bin?url";
import terrain from "../../assets/studio-map/Terrain.bin?url";

type Feature = {
	path: Path2D;
	id: number;
	left: number;
	right: number;
	top: number;
	bottom: number;
};

export type View = { x: number; y: number; zoom: number };
export const pad = 100;
export const diameter = 750;
export const span: number = diameter + 2 * pad;
export const initial: View = { x: 104, y: -33.6, zoom: 5.5 };
// The 440-unit map viewport is projected inside an 860-unit backdrop.
const boxUnit = (1.14 * 1920 * 1.15) / 1470;
const degreesToPixels = (440 * boxUnit * diameter) / (860 * 360);
export const units = (zoom: number): number => zoom * degreesToPixels;
export const wrap = (longitude: number): number =>
	longitude - 360 * Math.floor((longitude + 180) / 360);

async function read(url: string, countries: boolean) {
	const response = await fetch(url);
	if (!response.ok) throw new Error("地图加载失败");
	const raw = new DataView(await response.arrayBuffer());
	if (
		new TextDecoder().decode(new Uint8Array(raw.buffer, 0, 8)) !==
		(countries ? "EHUDCTY1" : "EHUDMAP1")
	)
		throw new Error("地图数据版本不匹配");
	let pos = 8;
	const byte = () => raw.getUint8(pos++);
	function u32() {
		const word = raw.getUint32(pos, true);
		pos += 4;
		return word;
	}
	function u16() {
		const word = raw.getUint16(pos, true);
		pos += 2;
		return word;
	}
	const value = countries ? u32 : u16;
	const scale = 180 / (countries ? 16777215 : 65535);
	const features: Feature[] = [];
	const groups = u32();
	for (let id = 0; id < groups; id++) {
		let lines: number;
		let fills = 0;
		let elevation = 0;
		if (countries) {
			// Skip the short country code and the UTF-8 country name.
			const code = byte();
			pos += code;
			const name = u16();
			pos += name;
			lines = u32();
		} else {
			elevation = u32() | 0;
			lines = u32();
			fills = u32();
		}
		for (let i = 0; i < lines + fills; i++) {
			const feature: Feature = {
				id,
				path: new Path2D(),
				left: Number.POSITIVE_INFINITY,
				right: Number.NEGATIVE_INFINITY,
				top: Number.POSITIVE_INFINITY,
				bottom: Number.NEGATIVE_INFINITY,
			};
			const rings = countries ? u32() : 1;
			for (let j = 0; j < rings; j++) {
				const closed = countries || byte();
				const n = u32();
				// The coastline is already represented in the country data.
				if (!countries && (i >= lines || elevation === 0)) {
					pos += n * 4;
					continue;
				}
				for (let k = 0; k < n; k++) {
					const x = value() * scale * 2 - 180;
					const y = value() * scale - 90;
					feature.left = Math.min(feature.left, x);
					feature.right = Math.max(feature.right, x);
					feature.top = Math.min(feature.top, y);
					feature.bottom = Math.max(feature.bottom, y);
					if (k) feature.path.lineTo(x, y);
					else feature.path.moveTo(x, y);
				}
				if (closed) feature.path.closePath();
			}
			if (feature.right > feature.left) features.push(feature);
		}
	}
	if (pos !== raw.byteLength) throw new Error("地图数据读取失败");
	return features;
}

let cache: Promise<[Feature[], Feature[]]> | undefined;
export function loadMap(): Promise<[Feature[], Feature[]]> {
	cache ??= Promise.all([read(countries, true), read(terrain, false)]).catch(
		(error) => {
			cache = undefined;
			throw error;
		},
	);
	return cache;
}

export function paint(
	canvas: HTMLCanvasElement,
	camera: View,
	[faces, contours]: [Feature[], Feature[]],
): void {
	const context = canvas.getContext("2d", { alpha: false });
	if (!context) return;
	const s = units(camera.zoom);
	const radius = span / 2;
	const density = canvas.width / span;
	const near = radius / s;
	const ctx = context;
	ctx.resetTransform();
	const active = faces.find(
		(f) =>
			f.left <= camera.x &&
			f.right >= camera.x &&
			f.top <= camera.y &&
			f.bottom >= camera.y &&
			ctx.isPointInPath(f.path, camera.x, camera.y, "evenodd"),
	)?.id;
	ctx.scale(density, density);
	ctx.fillStyle = "#1f1f1f";
	ctx.fillRect(0, 0, span, span);
	ctx.lineJoin = "round";

	function plate(path: Path2D, highlight: boolean) {
		ctx.save();
		ctx.translate(3.5 / s, 12.5 / s);
		ctx.fillStyle = "#0007";
		ctx.fill(path, "evenodd");
		ctx.restore();
		const ramp = highlight
			? ["#807b22", "#908729", "#a29a2d", "#b3ab32"]
			: ["#303032", "#39393a", "#434345", "#4d4d4f"];
		for (let j = 0; j < 4; j++) {
			ctx.save();
			const depth = ((4 - j) * 2.3) / s;
			ctx.translate(depth * 0.35, depth);
			ctx.fillStyle = ramp[j];
			ctx.fill(path, "evenodd");
			ctx.restore();
		}
		ctx.fillStyle = highlight ? "#d3cb40" : "#6e6e70";
		ctx.fill(path, "evenodd");
		ctx.lineWidth = (highlight ? 1.9 : 1.3) / s;
		ctx.strokeStyle = highlight ? "#fff889" : "#d4d4d4";
		ctx.stroke(path);
	}

	const land = new Path2D();
	const lines = new Path2D();
	for (let turn = -1; turn <= 1; turn++) {
		const x = camera.x - turn * 360;
		if (Math.abs(x) > 180 + near) continue;
		const transform = new DOMMatrix([
			s,
			0,
			0,
			s,
			radius - x * s,
			radius - camera.y * s,
		]);
		const visible = (f: Feature) =>
			f.left <= x + near &&
			f.right >= x - near &&
			f.top <= camera.y + near &&
			f.bottom >= camera.y - near &&
			Math.max(f.right - f.left, f.bottom - f.top) * s > 0.4;
		const pieces = faces.filter(visible);
		ctx.save();
		ctx.transform(s, 0, 0, s, transform.e, transform.f);
		for (const selected of [false, true]) {
			for (const part of pieces) {
				if ((part.id === active) !== selected) continue;
				plate(part.path, selected);
				land.addPath(part.path, transform);
			}
		}
		ctx.restore();
		for (const line of contours)
			if (visible(line)) lines.addPath(line.path, transform);
	}

	ctx.save();
	ctx.clip(land, "evenodd");
	ctx.strokeStyle = "#ffffff2e";
	ctx.lineWidth = 1.65;
	ctx.beginPath();
	const spacing = (4.5 * boxUnit * diameter) / 860;
	const shift = ((camera.x - camera.y) * s) % spacing;
	for (let i = -span; i <= span + spacing; i += spacing) {
		ctx.moveTo(i - shift, 0);
		ctx.lineTo(i + span - shift, span);
	}
	ctx.stroke();
	ctx.restore();
	ctx.strokeStyle = "#b8c7cc42";
	ctx.lineWidth = 0.56;
	ctx.stroke(lines);
	ctx.strokeStyle = "#fff1";
	ctx.lineWidth = 0.6;
	ctx.beginPath();
	for (let i = -180; i <= 180; i += 30) {
		const x = radius + wrap(i - camera.x) * s;
		ctx.moveTo(x, 0);
		ctx.lineTo(x, span);
		if (Math.abs(i) < 90) {
			const y = radius + (i - camera.y) * s;
			ctx.moveTo(0, y);
			ctx.lineTo(span, y);
		}
	}
	ctx.stroke();
}
