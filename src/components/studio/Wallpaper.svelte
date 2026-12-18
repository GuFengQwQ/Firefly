<script lang="ts">
import type { Display } from "./display";

let {
	display,
	preview = false,
	onerror,
}: {
	display: Display;
	preview?: boolean;
	onerror?: () => void;
} = $props();
let broken = $state("");
let blur = $derived(preview ? display.blur / 8 : display.blur);
</script>

{#if display.wallpaper && display.wallpaper !== broken}
	<div class="watch-wallpaper" aria-hidden="true">
		<img src={display.wallpaper} alt="" decoding="async"
			style:object-position={"50% "+display.position+"%"}
			style:filter={`brightness(${display.brightness}%) saturate(${display.saturation}%) blur(${blur}px)`}
			style:inset={-blur*2+"px"} style:width={`calc(100% + ${4*blur}px)`} style:height={`calc(100% + ${4*blur}px)`}
			onerror={()=>{broken=display.wallpaper;onerror?.()}} />
		<div style:opacity={display.vignette/100}></div>
	</div>
{/if}

<style>
.watch-wallpaper,.watch-wallpaper div{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.watch-wallpaper div{background:radial-gradient(ellipse 70% 74% at center,transparent 24%,#090a0bc4 80%,#000)}
.watch-wallpaper img{max-width:none;position:absolute;object-fit:cover}
</style>
