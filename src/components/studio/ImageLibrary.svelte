<script lang="ts">
import { Check, X } from "lucide-svelte";
import { onMount, untrack } from "svelte";
import { blogOrigin, consoleOrigin } from "./urls";

let {
	title,
	initialFolder,
	initialSelection,
	onSelect,
	onClose,
}: {
	title: string;
	initialFolder?: string;
	initialSelection?: string;
	onSelect: (url: string) => void;
	onClose: () => void;
} = $props();

let library: HTMLDialogElement;
onMount(() => library.showModal());

// Keep external links unchanged. Match equivalent escaped and absolute
// site URLs with the gallery's relative URLs without changing their order.
function key(value: string) {
	try {
		const url = new URL(value, location.origin);
		if ([blogOrigin, consoleOrigin, location.origin].includes(url.origin) &&
			/^\/(?:gallery|uploads)\//.test(url.pathname))
			return decodeURI(url.pathname);
	} catch {
		// Leave incomplete manual input editable in the settings field.
	}
	return value;
}

const multiple = $derived(initialSelection !== undefined);
let choices = $state(untrack(() => (initialSelection ?? "").split(/\r?\n/).map(v => v.trim()).filter(Boolean)));
const order = $derived(new Map(choices.map((url, index) => [key(url), index + 1])));

function confirm(value: string) {
	onSelect(value);
	library.close();
}

function pick(url: string) {
	if (!multiple) return confirm(url);
	const id = key(url);
	choices = order.has(id) ? choices.filter(v => key(v) !== id) : [...choices, url];
}
</script>

<dialog class="background-library" class:multiple aria-label={title} bind:this={library} onclose={onClose}>
	<div class="toolbar">
		<h2>{title}</h2>
		{#if multiple}
			<div class="selection">
				<button type="button" class="btn" disabled={!choices.length} onclick={() => choices = []}>清空</button>
				<button type="button" class="btn primary" onclick={() => confirm(choices.join("\n"))}>
					<Check size={17}/><span>确认选择</span><b aria-live="polite">{choices.length}</b>
				</button>
			</div>
		{/if}
		<button type="button" class="btn" aria-label="关闭图库" onclick={() => library.close()}><X size={18}/></button>
	</div>
	{#await import("./Media.svelte")}
		<p>正在加载图库…</p>
	{:then media}
		<media.default mode="images" {initialFolder} onPick={item => pick(item.url)}
			selection={multiple ? (url) => order.get(key(url)) : undefined}/>
	{:catch e}
		<p role="alert">图库加载失败。{e.message}</p>
	{/await}
</dialog>

<style>
	.background-library { margin:auto; width:min(1000px,94vw); max-height:88dvh; padding:20px; background:#222; color:var(--ink); border:0; border-top:3px solid #fff118 }
	.background-library::backdrop { background:#101011af; backdrop-filter:blur(5px) }
	.background-library > .toolbar { margin-bottom:14px }
	.selection { display:flex; align-items:center; gap:8px; margin-left:auto; }
	.selection b { min-width:1.6em; padding:.16em .35em; border-radius:20px; background:#0002; font-variant-numeric:tabular-nums; }
	.background-library.multiple > .toolbar { position:sticky; top:-20px; padding:10px 0; margin:-10px 0 6px; z-index:5; background:inherit; }
	:global([data-device=mobile]) .background-library.multiple > .toolbar { top:-14px; display:grid; grid-template-columns:1fr auto; gap:6px; }
	:global([data-device=mobile]) .selection { grid-column:1 / -1; grid-row:2; margin:0; }
	:global([data-device=mobile]) .selection .primary { flex:1; }
	:global([data-device=mobile]) .background-library { background:var(--panel); border-radius:24px; border:0; padding:14px }
	:global([data-device=mobile]) h2 { font-size:1.2rem }
</style>
