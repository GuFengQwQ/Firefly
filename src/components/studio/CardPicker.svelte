<script lang="ts">
import { ArrowLeft, Check, RotateCcw, Search, ZoomIn } from "lucide-svelte";
import { onMount, tick } from "svelte";
import CardArt from "./CardArt.svelte";
import { namecard, namecards } from "./namecards";

let {
	title,
	value,
	fallback,
	reset,
	banner = false,
	onselectcard,
	onclose,
}: {
	title: string;
	value: string;
	fallback: string;
	reset: string;
	banner?: boolean;
	onselectcard: (id: string) => void;
	onclose: () => void;
} = $props();

const groups = ["全部", "干员", "通行证", "常规", "渠道"];
let dialog: HTMLDialogElement;
let grid: HTMLDivElement;
let query = $state("");
let group = $state("全部");
let selected = $state("");
let viewing = $state(false);
const preview = $derived(namecard(selected || fallback));
const matches = $derived(
	namecards.filter(
		(item) =>
			(group === "全部" || group === item.group) &&
			[item.operator, item.name, item.group]
				.join(" ")
				.toLowerCase()
				.includes(query.trim().toLowerCase()),
	),
);

function apply(id: string) {
	onselectcard(id);
	dialog.close();
}

onMount(async () => {
	selected = value;
	dialog.showModal();
	await tick();
	const active = grid.querySelector<HTMLElement>('[aria-pressed="true"]');
	if (active)
		grid.scrollTop =
			active.offsetTop - (grid.clientHeight - active.clientHeight) / 2;
});
</script>

<dialog class="card-picker" bind:this={dialog} aria-label={title} {onclose}>
	<header>
		<button type="button" data-sound="popup-close" onclick={() => dialog.close()}><ArrowLeft size={20}/>返回</button>
		<h2>{title}</h2>
		<span>{matches.length} / {namecards.length}</span>
	</header>
	<div class="picker-body">
		<div class="catalog">
			<div class="filters-bar">
				<div role="group" aria-label="名片分类">
					{#each groups as tab}
						<button type="button" aria-pressed={group===tab} onclick={()=>{group=tab; grid.scrollTop=0}}>{tab}</button>
					{/each}
				</div>
				<label><Search size={17}/><input type="search" aria-label="搜索名片或干员" placeholder="搜索名片或干员"
					bind:value={query} oninput={()=>grid.scrollTop=0}/></label>
			</div>
			<div class="cards" bind:this={grid}>
				{#each matches as item (item.id)}
					<button type="button" class="choice" data-card={item.id} aria-pressed={selected===item.id}
						onclick={()=>selected=item.id}>
						<img src={item.thumb} width="266" height="102" alt="" loading="lazy" decoding="async" draggable="false"/>
						<span>{item.name}{#if item.operator}<small>{item.operator}</small>{/if}</span>
						{#if selected===item.id}<i><Check size={16} strokeWidth={3}/></i>{/if}
					</button>
				{:else}
					<p role="status">没有匹配的名片</p>
				{/each}
			</div>
		</div>
		<aside>
			<button type="button" class="preview-image" class:banner style:--theme={preview.color}
				aria-label={banner ? "预览好友横幅" : "预览个人名片"} aria-haspopup="dialog" title="查看大图"
				data-sound="popup-open" onclick={()=>viewing=true}>
				<img src={banner ? preview.banner : preview.image} alt={preview.name} draggable="false" />
				<span><ZoomIn size={17}/></span>
			</button>
			<div class="caption" aria-live="polite">
				<small>{preview.operator || preview.group}{selected === value && value ? "　/　当前使用" : ""}</small>
				<strong>{preview.name}</strong>
			</div>
		</aside>
	</div>
	<footer>
		<button type="button" data-sound="confirm" onclick={()=>apply(reset)}><RotateCcw size={17}/>{reset ? "恢复默认" : fallback ? "跟随默认" : "自动分配"}</button>
		<button type="button" class="preview-compact" aria-label={banner ? "预览好友横幅" : "预览个人名片"}
			aria-haspopup="dialog" data-sound="popup-open" onclick={()=>viewing=true}><ZoomIn size={17}/>大图</button>
		<button type="button" data-sound="confirm" class="apply" disabled={!selected} onclick={()=>apply(selected)}>使用名片<Check size={20}/></button>
	</footer>
</dialog>
{#if viewing}
	<CardArt card={preview} {banner} choices={matches} onselectcard={apply} onclose={()=>viewing=false}/>
{/if}

<style>
.card-picker {
	--highlight:#ffe64b;--surface:#e7e7e5;--text:#28282a;
	width:min(93vw,84em);height:min(88dvh,48em);max-height:none;max-width:none;
	margin:auto;padding:0;border:0;background:var(--surface);color:var(--text);
	font:500 clamp(14px,min(1.16vw,1.9vh),22px)/1.35 "Console SC","Microsoft YaHei UI",sans-serif;
}
.card-picker[open]{display:grid;grid-template-rows:auto minmax(0,1fr) auto}
.card-picker::backdrop{background:#090b0dba;backdrop-filter:blur(5px)}
header,footer,.filters-bar,.filters-bar div,label,header button,footer button{display:flex;align-items:center}
header{background:#242426;color:#eee;gap:1.3em;padding-right:1.5em}
header button {align-self:stretch;padding:0 1.5em;background:var(--highlight);gap:.45em;color:var(--text)}
header h2{font-size:1.28em;font-weight:600;padding:.8em 0}
header span{margin-left:auto;font:600 1em Consolas,monospace}
.picker-body{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:1.4em;padding:1.3em 1.5em;min-height:0;background:radial-gradient(#0001 .7px,transparent 1px) 0 0/6px 6px}
.catalog{display:grid;grid-template-rows:auto minmax(0,1fr);min-height:0;gap:1em}
.filters-bar{justify-content:space-between;gap:.65em;flex-wrap:wrap}
.filters-bar div{gap:.2em}
.filters-bar button{padding:.55em .8em;font-weight:600;background:#0000000b}
.filters-bar button[aria-pressed=true]{background:#2a2a2b;color:#fff;box-shadow:inset 0 -.2em var(--highlight)}
label{position:relative;width:13em}
label :global(svg){position:absolute;left:.8em}
.card-picker .filters-bar input[type=search]{background:#0001;border:none;padding:.55em 1em .55em 2.35em;width:100%;color:inherit;border-radius:2em;font-size:.98em;min-height:2.55em}
.filters-bar input::placeholder{color:#636365}
.cards{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));grid-auto-rows:max-content;align-content:start;gap:.85em;overflow:auto;padding:3px .65em 3px 3px;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#555 #0001}
.cards p{grid-column:1/-1;text-align:center;padding:2em}
.choice{position:relative;background:#313133;color:white;min-width:0;height:max-content;text-align:left}
.choice img{width:100%;height:auto;display:block}
.choice span{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:.15em;font-size:.93em;padding:.4em .7em}
.choice small{font-weight:400;opacity:.85}
.choice i{position:absolute;top:0;right:0;padding:.15em .3em;display:grid;background:var(--highlight)}
.choice[aria-pressed=true]{color:#191919;background:var(--highlight);outline:2px solid #29292b}
.choice:hover{outline:2px solid #414144;outline-offset:1px}
.card-picker :is(button,input):focus-visible{outline:2px solid #93830c;outline-offset:1px}
aside{display:grid;align-content:center;gap:1.7em;min-height:0;padding:1.5em;overflow:auto;
	background:url("../../assets/studio-settings/deco_settings_bg_contour.png") left top / 100% auto no-repeat,#272729;background-blend-mode:overlay;color:#eee}
.preview-image{position:relative;cursor:zoom-in;min-width:0;aspect-ratio:532/204;border-bottom:.23em solid var(--theme);background:#1a1a1c}
.preview-image span{position:absolute;bottom:4px;right:4px;padding:5px;display:grid;border-radius:50%;background:#161616c9;color:#fff}
.preview-image:hover span{background:var(--highlight);color:var(--text)}
.preview-image.banner{aspect-ratio:1380/312}
.preview-image img{display:block;width:100%;height:100%;object-fit:contain}
.caption{display:grid;gap:.5em;padding-left:1em;border-left:.22em solid var(--highlight)}
.caption small{color:#ccc}.caption strong{font-size:1.48em}
footer{justify-content:space-between;padding:1em 1.5em;background:#d7d7d5;border-top:1px solid #0002}
footer button{justify-content:center;gap:.6em;min-width:10em;padding:.68em 1.3em;border-radius:3em;background:#353537;color:white;font-weight:600}
footer button.apply{background:var(--highlight);color:#191919;min-width:15em;justify-content:space-between}
footer button.apply::before{content:"";flex:1;height:.27em;background:repeating-linear-gradient(-55deg,#2226 0 2px,transparent 2px 4px)}
header button:hover,footer button:hover{filter:brightness(1.1)}
footer .preview-compact{display:none}
@media(max-height:470px){footer .preview-compact{display:flex}}
@media(max-width:1000px){.cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(max-width:760px),(max-height:470px){
	.picker-body{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);gap:.8em;padding:.8em}
	aside{grid-row:1;display:flex;align-items:center;padding:.6em;gap:1em}
	.preview-image{width:42%;flex:none;max-width:14em}
	.caption{font-size:.82em}
	.filters-bar{gap:.4em}.filters-bar button{padding:.55em .65em}
	.catalog{gap:.45em}.cards{gap:.6em;padding-right:3px}
	footer{padding:.8em}footer button,footer button.apply{min-width:0;padding:.7em 1.1em}
	header{gap:.8em;padding-right:.85em}header h2{font-size:1.12em}header button{padding-inline:1em}
}
@media(max-height:470px){aside{display:none}.picker-body{grid-template-rows:minmax(0,1fr)}.cards{grid-template-columns:repeat(4,minmax(0,1fr))}}
:global([data-device=mobile]) .card-picker{--highlight:var(--accent);--surface:var(--bg);--text:var(--ink);border-radius:26px;max-width:620px;height:94dvh}
:global([data-device=mobile]) :is(header,footer){background:var(--soft);color:var(--ink)}
:global([data-device=mobile]) .picker-body{background:none}
:global([data-device=mobile]) :is(header button,footer button.apply,.choice[aria-pressed=true],.filters-bar button[aria-pressed=true]){background:var(--accent);color:var(--on-accent)}
:global([data-device=mobile]) :is(.choice,.filters-bar button,aside){border-radius:14px;overflow:hidden}
:global([data-device=mobile]) .filters-bar div{width:100%;justify-content:space-between}
:global([data-device=mobile]) .filters-bar button{padding-inline:.5em}
:global([data-device=mobile]) label{width:100%}
:global([data-device=mobile]) button{min-height:44px}
:global([data-device=mobile]) footer .apply::before{display:none}
</style>
