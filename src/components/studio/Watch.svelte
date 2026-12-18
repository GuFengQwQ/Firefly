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
	// Let nested tools consume Escape first, then restore before the
	// window-level handler would return to the map.
	document.addEventListener("keydown", restoreWithEscape);
	return () => document.removeEventListener("keydown", restoreWithEscape);
});
</script>

<main class="watch-screen" class:focused={expanded} class:with-panel={!home}>
    <Wallpaper display={$backdrop}/>
    <div class="instrument" use:watchCamera={expanded} inert={expanded}>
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
        <div class="watch-controls">
            <WatchKeys {stats} {view}/>
            <WatchProfile {stats} {logout} {online}/>
        </div>
    </div>
    <div class="hud-plane">
        <section class="dial-pane" data-page={view} class:expanded aria-label={home?"地图":menu[view].name}>
            <div class="dial-head">
                {#if !expanded}<small>HUD &nbsp;/&nbsp; {home?"MAP":menu[view].en.toUpperCase()}</small>{/if}
                <div>
                    <h1>
                        {#if expanded}<i aria-hidden="true">//</i>{/if}
                        {home?"MAP":view==="editor" && id?"编辑文章":menu[view].name}
                        {#if expanded}<small aria-hidden="true">{menu[view].en.toUpperCase()}</small>{/if}
                    </h1>
                    {#if home}
                        <span>{String(pins).padStart(2,"0")} PINS</span>
                    {:else}
                        <button title={expanded?"还原 (Esc)":"放大面板"} aria-label={expanded?"还原":"放大面板"} aria-expanded={expanded} bind:this={expandButton} onclick={()=>expanded=!expanded}>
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
    <footer class="watch-hint" hidden={expanded}>
        {#if home}<a href={blogUrl("/")} target="_blank" rel="noreferrer">GuFengQwQ &nbsp; / &nbsp; 打开博客 ↗</a>
        {:else}<button onclick={close}>ESC &nbsp; / &nbsp; {expanded?"还原面板":"返回表盘"}</button>{/if}
    </footer>
</main>
