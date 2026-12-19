<script lang="ts">
import { Download, Maximize, Minus, Plus } from "lucide-svelte";
import { onMount, untrack } from "svelte";

interface Artwork {
	src: string;
	name: string;
	detail?: string;
	author?: string;
	description?: string;
	download?: string;
	chosen?: boolean;
}

let { items, index, onclose, onselect, selectLabel = "使用图片" }: {
	items: readonly Artwork[];
	index: number;
	onclose: () => void;
	onselect?: (index: number) => void;
	selectLabel?: string;
} = $props();

let dialog: HTMLDialogElement;
let backButton: HTMLButtonElement;
let current = $state(untrack(() => Math.max(0, Math.min(index, items.length - 1))));
const item = $derived(items[current]);
let flipped = $state(false);
let full = $state(false);
let closing = $state(false);
let idle = $state(false);
let idleTimer: ReturnType<typeof setTimeout>;
let tiltX = $state(0);
let tiltY = $state(0);
let attempt = $state(0);
let loaded = $state("");
let failed = $state("");
let width = $state(0);
let height = $state(0);
const ready = $derived(!!item?.src && item.src === loaded);
const error = $derived(!item?.src || item.src === failed);
const meta = $derived([item?.detail, item?.author].filter(Boolean).join("　/　"));

let zoom = $state(1);
let panX = $state(0);
let panY = $state(0);

function reset() {
	zoom = 1;
	panX = panY = 0;
}

function navigate(delta: number) {
	if (flipped || !items[current + delta]) return;
	reset();
	loaded = failed = "";
	current += delta;
}

function enlarge(open: boolean) {
	if (open && !ready) return;
	full = open;
	tiltX = tiltY = 0;
	reset();
}

function showTools() {
	if (!full) return;
	idle = false;
	clearTimeout(idleTimer);
	idleTimer = setTimeout(() => idle = true, 2300);
}

$effect(() => {
	if (full) showTools();
	return () => clearTimeout(idleTimer);
});

function back() {
	if (flipped) flipped = false;
	else if (full) enlarge(false);
	else if (matchMedia("(prefers-reduced-motion: reduce)").matches) dialog.close();
	else if (!closing) {
		closing = true;
		setTimeout(() => dialog?.close(), 167);
	}
}

function flip() {
	backButton.focus({ preventScroll: true });
	tiltX = tiltY = 0;
	flipped = true;
}

function tilt(e: PointerEvent) {
	if (full) return showTools();
	if (flipped || e.pointerType !== "mouse" || e.buttons) return;
	tiltX = 5 - 10 * e.clientY / dialog.clientHeight;
	tiltY = 10 * e.clientX / dialog.clientWidth - 5;
}

function choose() {
	if (!ready) return;
	onselect?.(current);
	dialog.close();
}

// Fit the original image to the viewport. Pan only when there is actual
// overflow, keeping the point under the pointer stationary during zoom.
function zoomTo(scale: number, x = 0, y = 0, dx = 0, dy = 0) {
	if (!ready) return;
	const w = dialog.clientWidth;
	const h = dialog.clientHeight;
	const value = Math.min(8, Math.max(1, scale));
	const fit = Math.min(1, w / width, h / height) * value;
	const bound = (v: number, overflow: number) => {
		const limit = Math.max(0, overflow / 2);
		return Math.min(limit, Math.max(-limit, v));
	};
	panX = bound(x + (panX - x) * value / zoom + dx, width * fit - w);
	panY = bound(y + (panY - y) * value / zoom + dy, height * fit - h);
	zoom = value;
	full = true;
}

function wheel(e: WheelEvent) {
	if (e.ctrlKey || e.metaKey) return;
	e.preventDefault();
	if (!full && e.deltaY > 0) return;
	const step = Math.max(-0.4, Math.min(0.4, e.deltaY * (e.deltaMode ? 0.05 : 0.002)));
	zoomTo(zoom * Math.exp(-step), e.clientX - dialog.clientWidth / 2, e.clientY - dialog.clientHeight / 2);
}

const points = new Map<number, PointerEvent>();
let start: PointerEvent | undefined;
let dragged = false;

function press(e: PointerEvent) {
	if (e.button !== 0 || points.size >= 2) return;
	(e.currentTarget as Element).setPointerCapture(e.pointerId);
	points.set(e.pointerId, e);
	dragged = points.size > 1;
	start = dragged || zoom > 1 ? undefined : e;
}

function move(e: PointerEvent) {
	const prev = points.get(e.pointerId);
	if (!prev) return;
	points.set(e.pointerId, e);
	const dx = e.clientX - prev.clientX;
	const dy = e.clientY - prev.clientY;
	if (points.size === 2) {
		const second = [...points.values()].find(p => p !== e)!;
		const distance = (p: PointerEvent) => Math.hypot(p.clientX - second.clientX, p.clientY - second.clientY);
		zoomTo(zoom * distance(e) / Math.max(1, distance(prev)),
			(prev.clientX + second.clientX - dialog.clientWidth) / 2,
			(prev.clientY + second.clientY - dialog.clientHeight) / 2, dx / 2, dy / 2);
	} else if (zoom > 1) {
		dragged = true;
		zoomTo(zoom, 0, 0, dx, dy);
	} else if (start && Math.hypot(e.clientX - start.clientX, e.clientY - start.clientY) > 6) {
		dragged = true;
	}
}

function release(e: PointerEvent) {
	if (!points.delete(e.pointerId)) return;
	if (e.type === "pointerup" && start && zoom === 1) {
		const dx = e.clientX - start.clientX;
		const dy = e.clientY - start.clientY;
		if (Math.abs(dx) > Math.max(40, dialog.clientWidth / 24, Math.abs(dy) * 1.4)) {
			dragged = true;
			navigate(dx > 0 ? -1 : 1);
		}
	}
	start = undefined;
}

function activate(e: MouseEvent) {
	if (e.detail && dragged) return;
	if (full && idle) return showTools();
	if (error && item?.src) {
		failed = "";
		attempt++;
	} else if (zoom > 1) reset();
	else enlarge(!full);
}

function keyboard(e: KeyboardEvent) {
	if (!dialog.open || e.altKey || e.metaKey || e.ctrlKey || e.isComposing) return;
	if (full) showTools();
	const key = e.key.toLowerCase();
	if (key === "escape") {
		if (!e.repeat) back();
	} else if (flipped) return;
	else if (key === "arrowleft" || key === "a") navigate(-1);
	else if (key === "arrowright" || key === "d") navigate(1);
	else if (key === "+" || key === "=") zoomTo(zoom * 1.25);
	else if (key === "-") zoomTo(zoom / 1.25);
	else if (key === "0") reset();
	else if (key === "f" && !e.repeat) enlarge(!full);
	else return;
	e.preventDefault();
	e.stopPropagation();
}

onMount(() => {
	dialog.showModal();
	dialog.focus({ preventScroll: true });
	window.addEventListener("keydown", keyboard, true);
	return () => window.removeEventListener("keydown", keyboard, true);
});
</script>

<svelte:window onresize={reset} />

<dialog class="art-viewer" class:flipped class:full class:closing class:idle={full && idle}
	bind:this={dialog} aria-label="图片预览" {onclose}
	onpointermove={tilt} onpointerleave={() => { tiltX = tiltY = 0; }}
	oncancel={e => { if (flipped || full) { e.preventDefault(); back(); } }}>
	<button type="button" class="dismiss" class:returning={flipped || full} bind:this={backButton}
		aria-label={flipped ? "返回正面" : full ? "退出沉浸预览" : "关闭预览"}
		onclick={back} data-sound="popup-close"></button>
	{#if item}
		<div class="photo" style:--pitch={`${tiltX}deg`} style:--yaw={`${tiltY}deg`}>
			<div class="paper">
				<div class="front" inert={flipped}>
					<button type="button" class="stage" class:panning={zoom > 1}
						aria-label={error ? "重试加载" : zoom > 1 ? "还原缩放" : full ? "收起大图" : "沉浸预览"}
						aria-keyshortcuts="F" onwheel={wheel} onpointerdown={press} onpointermove={move}
						onpointerup={release} onpointercancel={release} onlostpointercapture={release} onclick={activate}>
						{#key `${current}:${attempt}:${item.src}`}
							{#if item.src && !error}
								<img src={item.src} alt={item.name} draggable="false" decoding="async" referrerpolicy="no-referrer"
									class:ready
									style:transform={`translate3d(${panX}px,${panY}px,0) scale(${zoom})`}
									onload={e => {
										if (!(e.currentTarget instanceof HTMLImageElement) || !e.currentTarget.isConnected) return;
										width = e.currentTarget.naturalWidth;
										height = e.currentTarget.naturalHeight;
										loaded = e.currentTarget.getAttribute("src") || "";
									}}
									onerror={e => {
										if (e.currentTarget instanceof HTMLImageElement && e.currentTarget.isConnected)
											failed = e.currentTarget.getAttribute("src") || "";
									}} />
							{/if}
						{/key}
						{#if !ready}
							<span role="status">{error ? "图片加载失败，点按重试" : "正在加载…"}</span>
						{/if}
					</button>
					{#if !full}
						<div class="caption">
							<div class="info" aria-live="polite">
								<strong title={item.name}><span>{item.name}</span></strong>
								{#if meta}<small title={meta}><span>{meta}</span></small>{/if}
							</div>
							{#if item.download && ready}
								<a href={item.src} download={item.download} aria-label="下载原图" title="下载原图"><Download/></a>
							{/if}
							<button type="button" title="沉浸预览 (F)" aria-label="放大查看" disabled={!ready}
								onclick={() => enlarge(true)}><Maximize/></button>
							<button type="button" class="flip" aria-label="翻转查看背面" title="翻转查看背面"
								onclick={flip}></button>
							{#if onselect}
								<button type="button" class="choose" data-sound="confirm" disabled={!ready}
									onclick={choose}>{item.chosen === undefined ? selectLabel : item.chosen ? "取消选择" : "选择壁纸"}</button>
							{/if}
						</div>
					{/if}
				</div>
				<div class="reverse" inert={!flipped}>
					<!-- svelte-ignore a11y_no_noninteractive_tabindex (The reverse is a keyboard-scrollable text region.) -->
					<div class="message" role="region" aria-label="图片说明" tabindex={flipped ? 0 : -1}>
						{item.description || [item.name, meta, ready && `${width} × ${height}`].filter(Boolean).join("\n")}
					</div>
				</div>
			</div>
		</div>
		{#if items.length > 1 && !flipped}
			<button type="button" class="arrow prev" aria-label="上一张" disabled={current === 0}
				aria-keyshortcuts="ArrowLeft A" onclick={() => navigate(-1)}></button>
			<button type="button" class="arrow next" aria-label="下一张" disabled={current === items.length - 1}
				aria-keyshortcuts="ArrowRight D" onclick={() => navigate(1)}></button>
		{/if}
		{#if full && ready}
			<div class="tools">
				<button type="button" aria-label="缩小" disabled={zoom === 1} onclick={() => zoomTo(zoom / 1.25)}><Minus/></button>
				<button type="button" aria-label="还原缩放" onclick={reset}>{Math.round(zoom * 100)}%</button>
				<button type="button" aria-label="放大" disabled={zoom === 8} onclick={() => zoomTo(zoom * 1.25)}><Plus/></button>
			</div>
		{/if}
	{:else}
		<p role="alert">暂无图片</p>
	{/if}
</dialog>

<style>
/* CharInfoPhotoPanel uses a 2400 × 1350 canvas. One em is ten design pixels. */
dialog.art-viewer {
	position: fixed; inset: 0; margin: 0; padding: 0; border: 0;
	width: 100%; height: 100%; max-width: none; max-height: none;
	overflow: hidden; overscroll-behavior: contain; user-select: none;
	font: 500 min(.416667vw, .740741dvh)/1.25 "Console SC", "Microsoft YaHei UI", sans-serif;
	background: transparent; color: white; text-align: left; letter-spacing: 0;
}
dialog.art-viewer[open] { display: grid; place-items: center; animation: none; perspective: 300em; }
.art-viewer::backdrop { background: #000000a6; backdrop-filter: blur(13px); animation: appear 167ms ease-in-out; }
dialog.art-viewer.closing[open], .art-viewer.closing::backdrop { opacity: 0; transition: opacity 167ms ease-in-out; pointer-events: none; }
.art-viewer p { font-size: 18px; }
.art-viewer :is(button, a) {
	display: grid; place-items: center; padding: 0; border: 0; min-width: 0;
	background: none; font: inherit; color: inherit; cursor: pointer;
}
.art-viewer :is(button, a):focus-visible { outline: 2px solid #ffdf42; outline-offset: 2px; }
.art-viewer button:disabled { opacity: .35; cursor: default; }
.art-viewer .dismiss {
	position: absolute; top: max(1.4em,env(safe-area-inset-top)); right: max(1.9em,env(safe-area-inset-right));
	width: max(14em,56px); height: max(8em,50px); z-index: 3; animation: appear 167ms ease-in-out;
	background: url("../../assets/studio-viewer/close_btn_bg.png") center/max(7.8em,50px) auto no-repeat;
}
.art-viewer .dismiss.returning { background-image: url("../../assets/studio-viewer/btn_common_return.png"); }
.photo {
	width: 156.8em; height: 108.4em; animation: appear 417ms ease-in-out;
	transform: rotateX(var(--pitch)) rotateY(var(--yaw)); transition: transform .3s ease-out;
	transform-style: preserve-3d;
}
.paper { position: relative; height: 100%; transform-style: preserve-3d; transition: transform .333s cubic-bezier(.333,0,.667,1); }
.flipped .paper { transform: rotateY(-180deg); }
.front, .reverse { position: absolute; inset: 0; backface-visibility: hidden; }
.front::before {
	content: ""; position: absolute; inset: 0; pointer-events: none;
	border: solid transparent; border-width: 4.6em 0 20.2em;
	border-image: url("../../assets/studio-viewer/bg_potential_photo.png") 46 0 202 fill stretch;
}
.reverse {
	transform: rotateY(180deg);
	background: url("../../assets/studio-viewer/deco_potential_flip.png") center/99.81% 99.63% no-repeat;
}
.message {
	position: absolute; left: 22.66%; top: 43.38%; width: 55.88%; max-height: 27.12%;
	color: #323232; font-size: 3.6em; line-height: 1.52; overflow-wrap: anywhere;
	white-space: pre-line; user-select: text; overflow: auto; scrollbar-width: thin;
}
.art-viewer .stage {
	position: absolute; top: 3em; left: 2.8em; width: 150.8em; height: 86.6em;
	overflow: hidden; background: #1a1a1a; cursor: zoom-in; touch-action: none;
}
.stage img {
	/* Fit both axes using the source aspect ratio, including small originals. */
	display: block; position: absolute; inset: 0; margin: auto;
	width: auto; height: auto; max-width: 100%; max-height: 100%;
	object-fit: contain; pointer-events: none; opacity: 0; transition: opacity .22s ease-out;
}
.stage img.ready { opacity: 1; }
.stage span { font-size: max(2.7em, 14px); pointer-events: none; }
.caption {
	position: absolute; right: 5.2em; left: 4.6em; bottom: .9em; height: 15.8em;
	display: flex; align-items: center; color: #202020;
}
.info { min-width: 0; margin-right: auto; display: grid; grid-template-columns: minmax(0,1fr); gap: .9em; padding: 0 2em .8em 0; }
.info strong, .info small { display: flex; align-items: center; gap: .6em; min-width: 0; font: inherit; }
.info strong::before, .info small::before {
	content: ""; flex: none; width: 4.6em; height: 4.6em;
	background: url("../../assets/studio-viewer/potential_picture_deco1.png") center/contain no-repeat;
}
.info small::before { background-image: url("../../assets/studio-viewer/potential_picture_deco2.png"); filter: brightness(.44); }
.info span { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.info strong span { color: #000; font-size: max(3.2em,16px); border-bottom: .0625em solid #47474778; }
.info strong::after { content: ""; align-self: flex-end; width: 1.5em; height: .4em; background: #47474778; }
.info small span { font-size: max(2.6em,13px); color: #707070; }
.caption :is(a, button) { width: max(8.6em,44px); height: max(10em,44px); flex: none; }
.caption :global(svg) { width: max(3.9em,18px); height: auto; }
.caption .flip::before, .caption .flip::after {
	content: ""; grid-area: 1/1; width: max(6.8em,32px); aspect-ratio: 1;
	background: url("../../assets/studio-viewer/bg_roundbtnlv3.png") center/contain no-repeat;
	filter: brightness(.22);
}
.caption .flip::after { z-index: 1; background-image: url("../../assets/studio-viewer/icon_Potential_switch.png"); background-size: 53%; filter: none; }
.caption .choose {
	width: auto; min-width: 10em; height: 2.1em; margin-left: .38em; padding: 0 .25em 0 .9em;
	display: flex; align-items: center; justify-content: space-between; gap: .5em;
	font-size: max(2.6em,13px); font-weight: 600; color: #eee; white-space: nowrap;
	background: #292929; border: 1px solid #3e3e3e; border-radius: 2em; box-shadow: 0 .08em .18em #0006;
}
.caption .choose::after { content: ""; width: 1.9em; aspect-ratio: 1; background: url("../../assets/studio-viewer/icon_suffix_confirm.png") center/contain no-repeat; }
.art-viewer .arrow {
	z-index: 2; position: absolute; top: 50%; transform: translateY(-50%);
	width: max(17.6em,44px); height: max(40em,80px); animation: appear 250ms 167ms ease-in-out backwards;
}
.prev { left: 0; }
.next { right: 0; }
.arrow::before {
	content: ""; width: 5.1em; height: 10.1em;
	background: url("../../assets/studio-viewer/btn_racingdungeonentry_arrow.png") center/contain no-repeat;
}
.art-viewer .arrow:disabled { opacity: .5; filter: brightness(.78); }
.next::before { transform: scaleX(-1); }
.art-viewer.full { background: #0b0b0b; }
.full .photo { width: 100%; height: 100%; transform: none; transition: none; }
.full .front::before, .full .reverse { display: none; }
.full .stage { inset: 0; width: 100%; height: 100%; cursor: zoom-out; background: transparent; }
.full .stage.panning { cursor: grab; }
.full .stage.panning:active { cursor: grabbing; }
.full .arrow { filter: drop-shadow(0 1px 4px #0009); }
.tools {
	position: absolute; bottom: max(4em,env(safe-area-inset-bottom)); display: flex;
	background: #111c; border-radius: 40px; padding: 0 6px; font: 500 15px Consolas, monospace;
}
.tools button { width: 48px; height: 44px; }
.tools :global(svg) { width: 18px; }
.full :is(.tools,.dismiss,.arrow) { transition: opacity .18s ease; }
.full.idle :is(.tools,.dismiss,.arrow):not(:focus-visible):not(:has(:focus-visible)) { opacity: 0; pointer-events: none; }
.art-viewer.full.idle .stage { cursor: none; }
@media (hover: hover) {
	.arrow:enabled:hover::before { filter: drop-shadow(0 0 5px #fff9); }
	.dismiss:hover { transform: scale(1.08); }
	.caption :is(button:enabled, a):hover { color: #6e6e6e; }
	.caption .choose:enabled:hover { background: #454545; color: white; }
	.flip:hover::before { filter: brightness(.39); }
	.tools button:hover { color: #ffef36; }
}
@media (max-aspect-ratio: 3/2) { dialog.art-viewer { font-size: .5vw; } }
@media (min-width: 951px) and (min-height: 581px) {
	.prev { left: 2.5em; }
	.next { right: 2.5em; }
	.caption { left: 4.38em; right: 5.86em; bottom: 3.32em; height: 12.64em; }
	.caption > * { font-size: .8em; }
	.caption :is(a,button) { font-size: .8em; }
	.caption .choose { font-size: max(2.08em,13px); }
}
@media (max-width: 950px), (max-height: 580px) {
	dialog.art-viewer { font-size: min(.525vw, .79dvh); }
	.info small::before, .info strong::before, .info strong::after { display: none; }
	.caption .choose { min-width: auto; height: 34px; }
	.message { font-size: max(3.6em,14px); }
}
@media (max-width: 700px) and (max-aspect-ratio: 6/5) {
	dialog.art-viewer { font-size: min(.61vw, .69dvh); }
	.art-viewer .arrow { width: 52px; height: 52px; top: auto; bottom: max(10px, env(safe-area-inset-bottom)); transform: none; }
	.arrow::before { width: 14px; height: 28px; }
	.caption { left: 0; right: 0; height: 60px; bottom: -59px; padding-inline: 10px; background: #f1f1ef; }
	.info { position: absolute; bottom: 62px; left: 3em; right: 3em; padding: 0; height: 14em; align-content: center; }
	.info strong span { border-bottom: 0; }
	.info small { display: none; }
	.caption .choose { margin-left: auto; line-height: 1; padding-inline: 14px; height: 44px; }
	.caption .choose::after { display: none; }
	.message { left: 16%; width: 68%; top: 36%; max-height: 36%; }
	.tools { bottom: max(14px,env(safe-area-inset-bottom)); }
}
@keyframes appear { from { opacity: 0; } }
@media (prefers-reduced-motion: reduce) {
	.art-viewer::backdrop, .art-viewer .arrow, .art-viewer .dismiss, .photo { animation: none; }
	.photo, .paper, .stage img, .full :is(.tools,.dismiss,.arrow) { transition: none; }
	.photo { transform: none; }
}
</style>
