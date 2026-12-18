<script lang="ts">
import { X } from "lucide-svelte";
import { onMount } from "svelte";

let {
	title,
	initialFolder,
	onSelect,
	onClose,
}: {
	title: string;
	initialFolder?: string;
	onSelect: (url: string) => void;
	onClose: () => void;
} = $props();

let library: HTMLDialogElement;
onMount(() => library.showModal());
</script>

<dialog class="background-library" aria-label={title} bind:this={library} onclose={onClose}>
	<div class="toolbar">
		<h2>{title}</h2>
		<button type="button" class="btn" aria-label="关闭图库" onclick={() => library.close()}><X size={18}/></button>
	</div>
	{#await import("./Media.svelte")}
		<p>正在加载图库…</p>
	{:then media}
		<media.default mode="images" {initialFolder} onPick={item => { onSelect(item.url); library.close(); }}/>
	{:catch e}
		<p role="alert">图库加载失败。{e.message}</p>
	{/await}
</dialog>

<style>
	.background-library { margin:auto; width:min(1000px,94vw); max-height:88dvh; padding:20px; background:#222; color:var(--ink); border:0; border-top:3px solid #fff118 }
	.background-library::backdrop { background:#101011af; backdrop-filter:blur(5px) }
	.background-library > .toolbar { margin-bottom:14px }
	:global([data-device=mobile]) .background-library { background:var(--panel); border-radius:24px; border:0; padding:14px }
	:global([data-device=mobile]) h2 { font-size:1.2rem }
</style>
