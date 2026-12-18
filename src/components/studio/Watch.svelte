<script lang="ts">
import { ArrowDown, Maximize, Minimize, X } from "lucide-svelte";
import { onMount, type Snippet } from "svelte";
import { backdrop } from "./appearance";
import type { Status } from "./client";
import { menu, type Page } from "./menu";
import Terrain from "./Terrain.svelte";
import { blogUrl } from "./urls";
import Wallpaper from "./Wallpaper.svelte";
import WatchKeys from "./WatchKeys.svelte";
import WatchOrbit from "./WatchOrbit.svelte";
import WatchProfile from "./WatchProfile.svelte";
import { watchCamera } from "./watch-camera";
import { lines } from "./watch-lines";
import "./watch.css";
import "./watch-panels.css";

let {
	stats,
	online,
	logout,
	view,
	id,
	children,
}: {
	stats: Status;
	online: boolean;
	logout: () => void;
	view: Page;
	id?: number;
	children: Snippet;
} = $props();
let width = $state(window.innerWidth);
let height = $state(window.innerHeight);
let pins = $state(7);
let expanded = $state(false);
let home = $derived(view === "home");
let moduleBody = $state<HTMLElement>();
let expandButton = $state<HTMLButtonElement>();

$effect(() => {
	if (view && moduleBody) moduleBody.scrollTop = 0;
	if (home) expanded = false;
});

function close() {
	if (expanded) {
		expanded = false;
		expandButton?.focus({ preventScroll: true });
	} else location.hash = "home";
}

onMount(() => {
	function restoreWithEscape(event: KeyboardEvent) {
		if (
			event.key !== "Escape" ||
			!expanded ||
			event.defaultPrevented ||
			event.isComposing ||
			document.querySelector("dialog[open]") ||
			(event.target as Element)?.closest(
				"input,textarea,select,[contenteditable=true]",
			)
		)
			return;
		event.preventDefault();
		close();
	}
	window.addEventListener("keydown", restoreWithEscape, true);
	return () => window.removeEventListener("keydown", restoreWithEscape, true);
});
</script>

<svelte:window bind:innerWidth={width} bind:innerHeight={height}/>
<main class="watch-screen" class:focused={expanded} class:with-panel={!home}>
    <Wallpaper display={$backdrop}/>
    <div class="instrument" use:watchCamera>
        <WatchOrbit layer="back"/>
        <div class="watch-land" inert={!home}>
            <Terrain {stats} onpins={(n)=>pins=n}/>
        </div>
        <WatchOrbit layer="front"/>
        <div class="watch-traces" aria-hidden="true">
            {#each lines as wire,i}
                {#each wire as run}
                    <i class:yellow={i>=4} style:transform={run.transform} style:width={run.width+"px"}></i>
                {/each}
            {/each}
        </div>
        <div class="watch-controls" inert={expanded}>
            <WatchKeys {stats} {view}/>
            <WatchProfile {stats} {logout} {online}/>
        </div>
    </div>
    {#if expanded}<button class="projection-mask" aria-label="收起放大面板" onclick={close}></button>{/if}
    <div class="hud-plane" style:--fit={Math.min(width/1250,height/814)}>
        <section class="dial-pane" class:expanded aria-label={home?"地图":menu[view].name}>
            <div class="dial-head">
                <small>HUD &nbsp;/&nbsp; {home?"MAP":menu[view].en.toUpperCase()}</small>
                <div>
                    <h1>{home?"MAP":view==="editor" && id?"编辑文章":menu[view].name}</h1>
                    {#if home}
                        <span>{String(pins).padStart(2,"0")} PINS</span>
                    {:else}
                        <button title={expanded?"还原":"放大面板"} aria-label={expanded?"还原":"放大面板"} bind:this={expandButton} onclick={()=>expanded=!expanded}>
                            {#if expanded}<Minimize size={16}/>{:else}<Maximize size={16}/>{/if}
                        </button>
                        <a href="#home" title="返回表盘" aria-label="返回表盘"><X size={18}/></a>
                    {/if}
                </div>
            </div>
            {#if !home}
                {#key view}
                    <div bind:this={moduleBody} class="watch-module" class:expanded>
                        {@render children()}
                    </div>
                    {#key expanded}
                        <div class="projection-scan" aria-hidden="true"><i></i><i></i></div>
                    {/key}
                {/key}
                {#if !expanded}<a class="dismiss-pane" href="#home" aria-label="收起面板"><ArrowDown size={17} strokeWidth={3.5}/></a>{/if}
            {/if}
        </section>
    </div>
    <footer class="watch-hint">
        {#if home}<a href={blogUrl("/")} target="_blank" rel="noreferrer">GuFengQwQ &nbsp; / &nbsp; 打开博客 ↗</a>
        {:else}<button onclick={close}>ESC &nbsp; / &nbsp; {expanded?"还原面板":"返回表盘"}</button>{/if}
    </footer>
</main>