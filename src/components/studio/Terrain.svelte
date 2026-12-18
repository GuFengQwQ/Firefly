<script lang="ts">
import { onMount } from "svelte";
import type { Status } from "./client";
import {
	diameter,
	initial,
	loadMap,
	pad,
	paint,
	span,
	units,
	type View,
	wrap,
} from "./world-map";

let { stats, onpins }: { stats: Status; onpins?: (count: number) => void } =
	$props();
type Pin = { x: number; y: number; style: number };
const storageKey = "firefly:studio:map:v1";
const half = diameter / 2;
let canvas: HTMLCanvasElement;
let view = $state<View>({ ...initial });
let raster = $state<View>({ ...initial });
let pins = $state<Pin[]>([
	{ x: 87.6, y: -43.8, style: 0 },
	{ x: 91.1, y: -29.6, style: 0 },
	{ x: 102.8, y: -25, style: 0 },
	{ x: 116.4, y: -39.9, style: 0 },
	{ x: 121.5, y: -31.2, style: 0 },
	{ x: 108.9, y: -34.3, style: 0 },
	{ x: 114.1, y: -22.5, style: 0 },
]);
let selected = $state(-1);
let active = $derived(pins[selected]);
let ready = $state(false);
let failed = $state(false);
let data: Awaited<ReturnType<typeof loadMap>> | undefined;
let timer: ReturnType<typeof setTimeout>;
let drag:
	| { pointer: number; x: number; y: number; origin: View; moved: boolean }
	| undefined;
let ratio = $derived(units(view.zoom));
let tx = $derived(wrap(raster.x - view.x) * ratio);
let ty = $derived((raster.y - view.y) * ratio);

// The transient device fix never becomes part of the saved marker archive.
let device = $state<Pick<GeolocationCoordinates, "longitude" | "latitude">>();
let deviceX = $derived(device ? wrap(device.longitude - view.x) * ratio : 0);
let deviceY = $derived(device ? (-device.latitude - view.y) * ratio : 0);
// Reserve room for the position arrow and its bright outline at every zoom.
const deviceRadius = 34;
let deviceAtCenter = $derived(
	!!device && Math.hypot(deviceX, deviceY) <= deviceRadius,
);
let pending = $state<symbol>();
let permission: PermissionStatus | undefined;

function forgetPosition() {
	pending = undefined;
	if (!device) return;
	device = undefined;
	focus(initial.x, initial.y, initial.zoom);
}

function centerDevice() {
	if (!device) return;
	selected = -1;
	focus(device.longitude, -device.latitude, Math.max(view.zoom, initial.zoom));
}

// Only a click can trigger a permission prompt. Keep the fix in memory and
// never send it to the blog server or an external address lookup service.
function locate(automatic = false) {
	if (!automatic) {
		selected = -1;
		centerDevice();
	}
	if (pending || !window.isSecureContext || !navigator.geolocation) return;
	const attempt = Symbol();
	pending = attempt;
	const before = view;
	try {
		navigator.geolocation.getCurrentPosition(
			({ coords: { latitude, longitude } }) => {
				if (pending !== attempt) return;
				pending = undefined;
				device = { latitude, longitude };
				// Don't undo an intentional pan while waiting for a fix.
				if (before === view) centerDevice();
			},
			({ code }) => {
				if (pending !== attempt) return;
				pending = undefined;
				if (code === 1) forgetPosition();
			},
			{
				timeout: 12000,
				maximumAge: automatic ? 60000 : 0,
				enableHighAccuracy: true,
			},
		);
	} catch {
		pending = undefined;
	}
}

function changedPermission() {
	if (permission?.state === "granted") {
		if (!device) locate(true);
	} else if (device || permission?.state === "denied") forgetPosition();
}

function draw() {
	clearTimeout(timer);
	if (!data) return;
	paint(canvas, view, data);
	raster = { ...view };
	ready = true;
}

function save() {
	onpins?.(pins.length);
	try {
		localStorage.setItem(storageKey, JSON.stringify(pins));
	} catch {
		// Pin editing stays available when the browser blocks local storage.
	}
}

onMount(() => {
	let mounted = true;
	try {
		const saved = JSON.parse(localStorage.getItem(storageKey) ?? "null");
		if (
			Array.isArray(saved) &&
			saved.length <= 128 &&
			saved.every(
				(p) =>
					p &&
					Number.isFinite(p.x) &&
					Math.abs(p.x) <= 180 &&
					Number.isFinite(p.y) &&
					Math.abs(p.y) <= 90 &&
					[0, 1, 2].includes(p.style),
			)
		)
			pins = saved;
	} catch {
		// Retain the initial markers when an old archive cannot be read.
	}
	onpins?.(pins.length);
	if (window.isSecureContext && navigator.permissions?.query) {
		navigator.permissions
			.query({ name: "geolocation" })
			.then((status) => {
				if (!mounted) return;
				permission = status;
				status.addEventListener("change", changedPermission);
				changedPermission();
			})
			.catch(() => {
				/* Browsers without Permissions API support use the button. */
			});
	}
	loadMap()
		.then((layers) => {
			if (!mounted) return;
			data = layers;
			draw();
		})
		.catch(() => {
			if (mounted) failed = true;
		});
	return () => {
		mounted = false;
		pending = undefined;
		permission?.removeEventListener("change", changedPermission);
		clearTimeout(timer);
	};
});

function focus(x: number, y: number, zoom = view.zoom) {
	// Allow locations near the poles to align with the optical center too.
	const limit = 90;
	view = { x: wrap(x), y: Math.max(-limit, Math.min(limit, y)), zoom };
	// Move the existing padded bitmap throughout the gesture. Repaint only
	// when the camera comes to rest or is about to outrun the bitmap.
	clearTimeout(timer);
	const margin = ((span / 2) * view.zoom) / raster.zoom - half;
	timer = setTimeout(
		draw,
		Math.max(Math.abs(tx), Math.abs(ty)) >= margin ? 8 : 105,
	);
}

function zoom(factor: number, x = 0, y = 0) {
	const z = Math.max(1, Math.min(128, view.zoom * factor));
	if (device && Math.hypot(deviceX, deviceY) < 0.01) {
		focus(device.longitude, -device.latitude, z);
		return;
	}
	const drift = 1 / ratio - 1 / units(z);
	focus(view.x + x * drift, view.y + y * drift, z);
}

function pointerDown(event: PointerEvent) {
	if (event.button !== 0 || drag) return;
	(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId);
	drag = {
		pointer: event.pointerId,
		x: event.offsetX,
		y: event.offsetY,
		origin: { ...view },
		moved: false,
	};
}
function pointerMove(event: PointerEvent) {
	if (!drag || drag.pointer !== event.pointerId) return;
	const x = event.offsetX - drag.x;
	const y = event.offsetY - drag.y;
	if (!drag.moved && Math.abs(x) + Math.abs(y) <= 3) return;
	drag.moved = true;
	focus(drag.origin.x - x / ratio, drag.origin.y - y / ratio);
}
function pointerUp(event: PointerEvent) {
	if (!drag || drag.pointer !== event.pointerId) return;
	if (!drag.moved && event.type === "pointerup") {
		if (selected >= 0) selected = -1;
		else
			focus(
				view.x + (event.offsetX - half) / ratio,
				view.y + (event.offsetY - half) / ratio,
			);
	}
	drag = undefined;
}

function place(x = 0, y = 0) {
	// Never persist a marker at the GPS fix.
	if (device && Math.hypot(x - deviceX, y - deviceY) <= deviceRadius) return;
	const position = {
		x: wrap(view.x + x / ratio),
		y: view.y + y / ratio,
		style: 0,
	};
	if (Math.abs(position.y) > 90) return;
	const nearby = pins.findIndex(
		(p) => Math.hypot(wrap(p.x - position.x), p.y - position.y) * ratio < 5,
	);
	if (nearby >= 0) {
		selected = nearby;
		return;
	}
	if (pins.length >= 128) return;
	selected = pins.push(position) - 1;
	save();
}
function remove(index: number) {
	if (index < 0) return;
	pins.splice(index, 1);
	selected = -1;
	save();
}
function activate(index: number) {
	if (selected === index) {
		pins[index].style = (pins[index].style + 1) % 3;
		save();
	}
	selected = index;
}
function key(event: KeyboardEvent) {
	const step = 48 / ratio;
	switch (event.key) {
		case "ArrowUp":
			focus(view.x, view.y - step);
			break;
		case "ArrowDown":
			focus(view.x, view.y + step);
			break;
		case "ArrowLeft":
			focus(view.x - step, view.y);
			break;
		case "ArrowRight":
			focus(view.x + step, view.y);
			break;
		case "+":
		case "=":
			zoom(1.5);
			break;
		case "-":
			zoom(1 / 1.5);
			break;
		case "Delete":
			remove(selected);
			break;
		case "Escape":
			if (selected < 0) return;
			selected = -1;
			break;
		default:
			return;
	}
	event.preventDefault();
	event.stopPropagation();
}
</script>

<div class="geography" role="group" aria-label="离线地图">
	<canvas bind:this={canvas} width={span*1.5} height={span*1.5}
		aria-hidden="true" class:ready
		style:left={-pad+"px"} style:top={-pad+"px"}
		style:width={span+"px"} style:height={span+"px"}
		style:transform={"translate("+tx+"px,"+ty+"px) scale("+view.zoom/raster.zoom+")"}></canvas>
	<button type="button" class="pan" aria-label="拖动平移，滚轮缩放，右键添加标记。方向键可移动地图"
		onkeydown={key} onpointerdown={pointerDown} onpointermove={pointerMove} onpointerup={pointerUp}
		onpointercancel={pointerUp} onlostpointercapture={pointerUp}
		onclick={event=>{if(event.detail===0) place()}}
		oncontextmenu={event=>{event.preventDefault();place(event.offsetX-half,event.offsetY-half)}}
		onwheel={event=>{
			event.preventDefault();
			event.stopPropagation();
			const delta=event.deltaY*(event.deltaMode?16:1);
			zoom(Math.pow(1.12,Math.min(6,Math.max(-6,-delta/60))),event.offsetX-half,event.offsetY-half);
		}}
	></button>
	{#if failed}
		<button class="retry" onclick={()=>location.reload()}>地图读取失败，重新加载</button>
	{:else if ready}
		{#each pins as pin,i}
			{@const x=wrap(pin.x-view.x)*ratio}
			{@const y=(pin.y-view.y)*ratio}
			{#if Math.hypot(x,y)<half-12 && (!device || Math.hypot(x-deviceX,y-deviceY)>deviceRadius)}
				<button class="marker" class:green={pin.style===1} class:diamond={pin.style===2}
					class:chosen={i===selected} class:pulse={i>=pins.length-12 || selected===i}
					style:left={x+half+"px"} style:top={y+half+"px"}
					style:--delay={i*(-.35)+"s"}
					aria-label={"标记 "+(i+1)} aria-pressed={i===selected}
					title="选中后单击切换样式，右键移除" type="button"
					onkeydown={key} onclick={()=>activate(i)} oncontextmenu={event=>{event.preventDefault();remove(i)}}>
					<i></i>
				</button>
			{/if}
		{/each}
	{/if}
	{#if device && Math.hypot(deviceX,deviceY)<half-12}
		<div class="my-position" aria-hidden="true" style:left={deviceX+half+"px"} style:top={deviceY+half+"px"}>
			<svg viewBox="0 0 24 24"><path d="M12 1L23 23 12 18 1 23Z" fill="#fff" stroke="#171719" stroke-width="1.3"/><path d="M12 7L17 17 12 14 7 17Z" fill="#dfc532"/></svg>
		</div>
	{/if}
	<div class="reticle" class:covered={device && Math.hypot(deviceX,deviceY)<12} aria-hidden="true"></div>
	<div class="magnification" title="地图数据 © Natural Earth · WGII · 高德地图 AMap · NOAA ETOPO 2022">{view.zoom.toFixed(1)}×</div>
	<div class="column">
		<button type="button" disabled={view.zoom>=128} aria-label="放大地图" onclick={()=>zoom(1.5)}>+</button>
		<button type="button" disabled={view.zoom<=1} aria-label="缩小地图" onclick={()=>zoom(1/1.5)}>−</button>
		<button type="button" aria-label="重置视图" onclick={()=>{selected=-1;focus(device?.longitude??initial.x,device?-device.latitude:initial.y,initial.zoom)}}>
			<svg viewBox="0 0 20 20" aria-hidden="true" width="16" fill="none" stroke="currentColor" stroke-width="1.7">
				<path d="M3 8a7 7 0 1 1 1 6M2 3v6h6"/>
			</svg>
		</button>
	</div>
	<button class="place" type="button" aria-label="在地图中心放置标记"
		title={deviceAtCenter?"设备位置不会保存，移动地图后可放置标记":"在地图中心放置标记"}
		disabled={pins.length>=128 || deviceAtCenter} onkeydown={key} onclick={()=>place()}><i></i></button>
	<button class="locate" type="button" aria-label="定位到我的位置" aria-busy={!!pending} class:fixed={!!device}
		onclick={()=>locate()} onkeydown={key}>
		<svg viewBox="0 0 24 24" width="19" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true">
			<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/>
			<path d="M12 1v4 M12 19v4 M1 12h4 M19 12h4"/>
		</svg>
	</button>
	{#if active}
		<div class="coordinates">
			<span><b>PIN {String(selected+1).padStart(2,"0")}</b><br/>{Math.abs(active.y).toFixed(2)}°{active.y>0?"S":"N"} &nbsp; {Math.abs(active.x).toFixed(2)}°{active.x>0?"E":"W"}</span>
			<button type="button" aria-label="移除标记" onclick={()=>remove(selected)}>×</button>
		</div>
	{/if}
	<a class="meter" href="#status" title={"服务器监控 · "+stats.cores+" 核 · "+stats.posts+" 篇文章"}>
		<i><svg viewBox="0 0 16 16" width="12" aria-hidden="true"><path fill="currentColor" d="M8 0H13L10 6H15L5 16L7 10H2Z"/></svg></i>
		<strong>{stats.cpu}%</strong><small>CPU / {stats.cores} CORE</small>
		<strong>{Math.round(100*stats.memUsed/stats.memTotal)}%</strong>
		<span><svg viewBox="0 0 24 24" width="19" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true">
			<rect x="2" y="5" width="20" height="14" rx="1"/><path d="M5 15h14 M6 8v4m4-4v4m4-4v4m4-4v4" />
		</svg></span>
	</a>
</div>

<style>
.geography{position:relative;width:750px;height:750px;overflow:hidden;isolation:isolate;user-select:none;border-radius:50%;background:#1f1f1f;color:white;font-family:"Segoe UI","Microsoft YaHei",sans-serif}
.geography button{padding:0;border:0;display:grid;place-items:center;color:inherit;background:none;cursor:pointer}
.geography button:disabled{opacity:.4;cursor:default}
canvas{position:absolute;pointer-events:none;opacity:0;transition:opacity .17s}
canvas.ready{opacity:1}
.geography::before,.geography::after{content:"";position:absolute;inset:0;pointer-events:none}
.geography::before{z-index:1;background:radial-gradient(closest-side,transparent 52%,#1f1f1f73 74%,#1f1f1f 100%),linear-gradient(#0a0a0a80 24%,transparent 28%)}
.geography::after{inset:41px;background:radial-gradient(circle,#fff6 0 2.1px,transparent 2.6px) center / 74px 74px;opacity:.55;pointer-events:none}
.geography .pan{cursor:grab;position:absolute;inset:0;width:100%;height:100%;touch-action:none;z-index:2}
.geography .pan:active{cursor:grabbing}
.geography .pan:focus-visible{outline-offset:-70px;border-radius:50%}
.marker,.reticle,.geography .retry,.magnification,.column,.place,.meter,.coordinates{position:absolute;translate:-50% -50%;z-index:3}
.geography .marker{--tone:#ffeb49;top:0;left:0;width:32px;height:32px;border-radius:50%}
.marker::before,.marker::after,.marker i{position:absolute;content:"";border-radius:50%}
.marker::before{width:14px;height:14px;background:#343026bd;border:1.75px solid var(--tone);box-shadow:0 0 0 1px #0008}
.marker i{width:4px;height:4px;background:var(--tone)}
.marker::after{width:24px;height:24px;border:1px solid var(--tone);opacity:.5}
.marker.pulse::after{animation:signal 2.6s var(--delay) ease-out infinite}
.marker.green{--tone:#a7ec64}
.marker.diamond{--tone:white}
.marker.diamond::before{border-radius:2px;rotate:45deg}
.marker:hover,.marker:focus-visible,.marker.chosen{z-index:4;box-shadow:inset 0 0 0 1.4px #fff,0 0 12px #fff7}
@keyframes signal{from{scale:.66;opacity:.8}to{scale:1.75;opacity:0}}
.reticle{width:14px;height:14px;left:50%;top:50%;pointer-events:none;filter:drop-shadow(0 1px 1px #222);background:linear-gradient(white,white) center / 1.5px 100% no-repeat,linear-gradient(white,white) center / 100% 1.5px no-repeat}
.reticle.covered{visibility:hidden}
.my-position{position:absolute;width:26px;height:26px;translate:-50% -50%;pointer-events:none;z-index:4}
.my-position::before,.my-position::after{content:"";position:absolute;pointer-events:none}
.my-position::before{inset:-5px;border-radius:50%;border:1px solid #fff9;box-shadow:0 0 12px #ffee9380}
.my-position::after{width:10px;height:148px;bottom:50%;left:8px;background:linear-gradient(transparent,#fff8)}
.my-position svg{width:100%;position:relative;z-index:1;filter:drop-shadow(0 1px 4px #4c420e)}
.geography .locate{position:absolute;z-index:4;left:648px;top:386px;translate:-50% -50%;width:32px;height:32px;border-radius:50%;background:#222;color:#fff}
.geography .locate.fixed,.geography .locate:hover{color:#141414;background:#ffdc43}
:global([inert]) :is(.locate,.my-position){display:none}
.geography .retry{left:50%;top:50%;background:#171717;padding:8px 12px}
.magnification{top:198px;left:50%;padding:3px 7px;font-size:11px;font-weight:750;color:#ffde44;background:#131313;font-variant-numeric:tabular-nums}
.column{top:350px;left:102px;display:grid;gap:3px}
.geography .column button,.geography .place,.geography .coordinates button{width:29px;height:29px;background:#232323;border:1px solid #ffffff0c;font-size:20px;line-height:1;font-weight:500}
.geography .place{top:343px;left:648px;border-radius:50%}
.place i{background:currentColor;width:8px;height:8px;border-radius:50%}
.geography .column button:not(:disabled):hover,.geography .place:not(:disabled):hover,.geography .coordinates button:hover{background:#ffdc43;color:#171717}
.coordinates{display:flex;align-items:center;gap:9px;background:#191919f0;left:375px;top:494px;padding:6px 9px;font:600 12px/1.6 Consolas,monospace}
.coordinates b{color:#ffe24a}
.meter{top:560px;left:375px;display:flex;align-items:center;gap:7px;background:#1c1c1c;border:1px solid #ffffff18;min-width:286px;height:39px;padding:0 10px;font-variant-numeric:tabular-nums;white-space:nowrap;color:white;text-decoration:none}
.meter:hover{background:#292929;outline:1px solid #ffdc43}
.meter small{color:#adadad;font-size:11px;font-weight:600;margin-right:auto}
.meter strong{font-size:15px;line-height:1}
.meter i,.meter span{display:grid;place-items:center;width:20px;height:20px;background:#383838}
.meter span{width:27px;height:27px;border-radius:50%;border:1.5px solid #c2d960;color:#c2d960;background:transparent}
</style>
