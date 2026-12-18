<script lang="ts">
let {
	id,
	name,
	title,
	min,
	max,
	unit = "",
	value = $bindable(),
}: {
	id?: string;
	name?: string;
	title: string;
	min: number;
	max: number;
	unit?: string;
	value: number;
} = $props();
</script>

<span class="config-slider" style:--progress={((value - min) / (max - min)) * 100 + "%"}>
	<input type="range" {id} {name} aria-label={title} {min} {max} step="1" bind:value />
</span>
<output for={id}>{value}{unit}</output>
