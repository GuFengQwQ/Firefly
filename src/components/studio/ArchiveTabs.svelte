<script lang="ts" generics="T">
import type { Snippet } from "svelte";

let { label, options, active, onselect, children }: {
	label: string;
	options: readonly T[];
	active: number;
	onselect: (index: number) => void;
	children: Snippet<[T, number]>;
} = $props();

let tabs: HTMLDivElement;
const buttons: HTMLButtonElement[] = [];

function select(index: number) {
	const next = (index + options.length) % options.length;
	onselect(next);
	buttons[next]?.focus({ preventScroll: true });
}

function shortcut(event: KeyboardEvent) {
	if (
		event.defaultPrevented ||
		event.isComposing ||
		event.repeat ||
		event.ctrlKey ||
		event.metaKey ||
		event.altKey ||
		event.shiftKey ||
		document.querySelector("dialog[open]") ||
		(event.target instanceof Element &&
			event.target.closest("input,select,textarea,[contenteditable],[role=textbox]"))
	)
		return;
	const key = event.key.toLowerCase();
	const inTabs = event.target instanceof Node && tabs.contains(event.target);
	if (key === "q" || (inTabs && key === "arrowleft")) select(active - 1);
	else if (key === "e" || (inTabs && key === "arrowright")) select(active + 1);
	else if (inTabs && key === "home") select(0);
	else if (inTabs && key === "end") select(options.length - 1);
	else return;
	event.preventDefault();
}
</script>

<svelte:window onkeydown={shortcut}/>

<div class="desk-filters" role="group" aria-label={label}>
	<button type="button" class="desk-key" aria-label="上一分类" aria-keyshortcuts="Q" onclick={() => select(active - 1)}>Q</button>
	<div class="desk-tabs" bind:this={tabs}>
		{#each options as option, i}
			<button type="button" bind:this={buttons[i]} aria-pressed={i === active} onclick={() => onselect(i)}>
				{@render children(option, i)}
			</button>
		{/each}
	</div>
	<button type="button" class="desk-key" aria-label="下一分类" aria-keyshortcuts="E" onclick={() => select(active + 1)}>E</button>
</div>
