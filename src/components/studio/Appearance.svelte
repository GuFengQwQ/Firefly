<script lang="ts">
import {
	Check,
	ChevronRight,
	Images,
	RotateCcw,
	X,
	ZoomIn,
} from "lucide-svelte";
import { onDestroy, onMount } from "svelte";
import { get } from "svelte/store";
import ArtViewer from "./ArtViewer.svelte";
import {
	automaticQuality,
	backdrop,
	customLogin,
	login as loginChoice,
	reducedMotion,
	saveDisplay,
	savedDisplay,
	setLogin,
	setReduced,
} from "./appearance";
import CardArt from "./CardArt.svelte";
import CardPicker from "./CardPicker.svelte";
import ConfigSlider from "./ConfigSlider.svelte";
import ConfigSwitch from "./ConfigSwitch.svelte";
import { api, toast } from "./client";
import {
	adjustments,
	type Display,
	defaults,
	type LoginDisplay,
	operators,
	qualities,
} from "./display";
import ImageLibrary from "./ImageLibrary.svelte";
import { changeSound, desktopAudio, levels, sound } from "./login-audio";
import { artworkFolders } from "./media-types";
import { friendCard, namecard } from "./namecards";
import type { Friend } from "./social";
import Wallpaper from "./Wallpaper.svelte";

let { login = false }: { login?: boolean } = $props();
const portraits = import.meta.glob<string>("../../assets/studio-actors/*.png", {
	eager: true,
	query: "?url",
	import: "default",
});
const actors = Object.keys(operators) as Array<keyof typeof operators>;
const sliders = Object.keys(adjustments) as Array<keyof typeof adjustments>;
let draft = $state<Display>({ ...get(savedDisplay) });
let friends = $state<Friend[]>([]);
let friendError = $state(false);
let target = $state(0);
let edits = $state<Record<number, string>>({});
let selector = $state<"profile" | "friend">();
let viewing = $state<"profile" | "friend" | "wallpaper">();
const profile = $derived(namecard(draft.profileCard));
const friend = $derived(friends.find((item) => item.id === target));
const custom = $derived(
	friend ? (edits[target] ?? friend.card) : draft.friendCard,
);
const sample = $derived(friendCard(target, custom, draft.friendCard));
let current = $derived(login ? $loginChoice : draft);
let change = $derived(
	Object.keys(edits).length > 0 ||
		Object.keys(draft).some(
			(key) =>
				draft[key as keyof Display] !== $savedDisplay[key as keyof Display],
		),
);
let busy = $state(false);
let picking = $state(false);
let failed = $state(false);

async function loadFriends() {
	friendError = false;
	try {
		friends = (await api<{ items: Friend[] }>("/friends")).items;
	} catch {
		friendError = true;
	}
}

onMount(() => {
	if (!login) void loadFriends();
});

function selectCard(id: string, kind = selector) {
	if (kind === "profile") draft.profileCard = id;
	else if (!friend) draft.friendCard = id;
	else if (friend.card === id) delete edits[target];
	else edits[target] = id;
}

function choose(part: Partial<LoginDisplay>) {
	if (login) {
		sound(part.quality ? "dropdown-close" : "common");
		setLogin({ ...$loginChoice, ...part });
	} else Object.assign(draft, part);
}

function selectBackground(url: string) {
	failed = false;
	draft.wallpaper = url;
}

async function save() {
	busy = true;
	try {
		const changes = { ...edits };
		await saveDisplay(draft, changes);
		for (const item of friends) {
			if (item.id in changes) item.card = changes[item.id];
		}
		edits = {};
		toast("已保存后台外观");
	} catch (e) {
		toast((e as Error).message, "error");
	} finally {
		busy = false;
	}
}

$effect(() => {
	if (!login) backdrop.set({ ...draft });
});

onDestroy(() => {
	if (!login) backdrop.set(get(savedDisplay));
});
</script>

<div class="display-options" class:login-options={login}>
	<div class="display-columns">
	<section class="display-group">
	<h2 class="config-heading">登录干员</h2>
	<div class="operator-list" role="group" aria-label="登录干员">
		{#each actors as actor}
			<button type="button" aria-pressed={current.actor === actor} onclick={() => choose({actor})}>
				<img width="76" height="76" src={portraits["../../assets/studio-actors/"+actor+".png"]} alt="" />
				<span>{operators[actor]}</span>
				{#if current.actor === actor}<i><Check size={13} strokeWidth={3.5}/></i>{/if}
			</button>
		{/each}
	</div>
	<div class="config-item">
		<span>动画清晰度</span>
		<select aria-label="动画清晰度" value={current.quality} onpointerdown={()=>{if(login)sound("dropdown-open")}} onchange={e => choose({quality:e.currentTarget.value as LoginDisplay["quality"]})}>
			<option value="auto">自动 · {qualities[automaticQuality]}</option>
			<option value="hd">高清</option>
			<option value="sd">标准</option>
		</select>
	</div>
	{#if login}
		<div class="config-item">
			<span>减少登录动效</span>
			<ConfigSwitch title="减少登录动效" checked={$reducedMotion} change={(v)=>{sound("common");setReduced(v)}}/>
		</div>
		<div class="login-note">
			<span>{$customLogin?"使用此浏览器的偏好":"跟随后台默认设置"}</span>
			{#if $customLogin}<button type="button" onclick={() => setLogin(null)}>恢复默认</button>{/if}
		</div>
	{:else if $customLogin}
		<div class="login-note">
			<span>此浏览器已单独选择{operators[$loginChoice.actor]} · {qualities[$loginChoice.quality]}</span>
			<button type="button" onclick={() => setLogin(null)}>跟随后台</button>
		</div>
	{/if}
	{#if !login && desktopAudio}
		<h2 class="config-heading">声音</h2>
		<div class="config-item">
			<span>开启声音<small>仅此浏览器，即时生效</small></span>
			<ConfigSwitch title="开启声音" checked={!$levels.muted} change={(v)=>changeSound({muted:!v})}/>
		</div>
		{#each ["effects","music"] as key}
			{@const channel = key === "music" ? "music" : "effects"}
			{@const title = channel === "music" ? "登录音乐" : "操作音效"}
			<div class="config-item adjustment">
				<span>{title}</span>
				<ConfigSlider {title} min={0} max={100} unit="%" bind:value={()=> $levels[channel], (v)=>changeSound({[channel]:v,muted:false})} />
			</div>
		{/each}
	{/if}
	</section>
	{#if !login}
	<section class="display-group">
		<h2 class="config-heading">名片</h2>
		<div class="config-item card-selection">
			<span>个人名片<small>{profile.operator ? profile.operator+" · " : ""}{profile.name}</small></span>
			<button type="button" data-sound="popup-open" aria-label="选择个人名片" disabled={busy} onclick={()=>selector="profile"}>
				<img src={profile.image} alt={profile.name} /><ChevronRight size={18}/>
			</button>
			<button class="zoom" type="button" aria-label="预览个人名片" title="预览个人名片" aria-haspopup="dialog"
				data-sound="popup-open" disabled={busy} onclick={()=>viewing="profile"}><ZoomIn size={18}/></button>
		</div>
		<div class="config-item card-target">
			<span>好友名片</span>
			<select aria-label="设置好友名片的对象" bind:value={target}>
				<option value={0}>默认名片</option>
				{#each friends as item (item.id)}
					<option value={item.id}>{item.title}{item.id in edits ? " ＊" : ""}</option>
				{/each}
			</select>
			{#if friendError}<button type="button" class="config-button" onclick={loadFriends}>重新加载友链</button>{/if}
		</div>
		<div class="config-item card-selection" class:changed={!!friend && target in edits}>
			<span>{custom ? sample.name : friend ? "跟随默认" : "自动分配"}<small>{friend ? "只应用于当前好友" : "用于未单独指定的好友"}</small></span>
			<button type="button" data-sound="popup-open" aria-label="选择好友名片" disabled={busy} onclick={()=>selector="friend"}>
				<img src={sample.banner} alt={sample.name} /><ChevronRight size={18}/>
			</button>
			<button class="zoom" type="button" aria-label="预览好友横幅" title="预览好友横幅" aria-haspopup="dialog"
				data-sound="popup-open" disabled={busy} onclick={()=>viewing="friend"}><ZoomIn size={18}/></button>
		</div>
		<h2 class="config-heading">桌面表盘背景</h2>
		<div class="config-item background-picker">
			{#if draft.wallpaper}
				<button class="sample" type="button" aria-label="预览表盘背景原图" title="预览表盘背景原图"
					aria-haspopup="dialog" data-sound="popup-open" onclick={()=>viewing="wallpaper"}>
					<Wallpaper display={draft} preview onerror={()=>failed=true}/>
					<span><ZoomIn size={17}/></span>
				</button>
			{:else}
				<span class="sample" aria-hidden="true"></span>
			{/if}
			<button class="config-button" type="button" onclick={()=>picking=true}><Images size={15}/>从图库选择</button>
			{#if draft.wallpaper}<button class="clear" type="button" aria-label="恢复默认背景" title="恢复默认背景" onclick={()=>selectBackground("")}><X size={16}/></button>{/if}
		</div>
		{#if failed}<p role="alert">图片无法加载，请重新选择背景。</p>{/if}
		{#if draft.wallpaper}
			{#each sliders as key}
				{@const [label,min,max,unit] = adjustments[key]}
				<div class="config-item adjustment">
					<span>{label}</span>
					<ConfigSlider title={label} {min} {max} {unit} bind:value={draft[key]}/>
				</div>
			{/each}
		{/if}
	</section>
	{/if}
	</div>
	{#if !login}
		<div class="display-actions" class:clean={!change}>
			{#if !change}<span class="reset-hint">恢复「后台外观」默认设置</span>{/if}
			<button type="button" class="config-button reset" disabled={busy} onclick={()=>{draft={...defaults};failed=false;edits={};target=0}}><RotateCcw size={14}/>恢复默认</button>
			<button type="button" class="config-button save save-display" disabled={!change || busy} onclick={save}><Check size={16}/>{busy?"保存中…":"保存外观"}</button>
		</div>
		{#if picking}
			<ImageLibrary title="选择表盘背景" initialFolder={artworkFolders.cards} onSelect={selectBackground} onClose={()=>picking=false}/>
		{/if}
		{#if selector}
			<CardPicker title={selector==="profile"?"选择个人名片":"选择好友名片"}
				value={selector==="profile"?draft.profileCard:custom}
				reset={selector==="profile"?defaults.profileCard:""}
				fallback={friend ? friendCard(target,"",draft.friendCard).id : ""}
				banner={selector==="friend"} onselectcard={selectCard} onclose={()=>selector=undefined}/>
		{/if}
		{#if viewing === "wallpaper"}
			<ArtViewer items={[{src:draft.wallpaper,name:"桌面表盘背景"}]} index={0} onclose={()=>viewing=undefined}/>
		{:else if viewing}
			<CardArt card={viewing === "profile" ? profile : sample} banner={viewing === "friend"}
				onselectcard={(id: string)=>selectCard(id,viewing === "profile" ? "profile" : "friend")} onclose={()=>viewing=undefined}/>
		{/if}
	{/if}
</div>

<style>
.display-options{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;container-type:inline-size}
.operator-list{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:clamp(3px,1.3cqi,12px);padding-block:2px 5px}
.operator-list button{position:relative;display:grid;justify-items:center;background:repeating-linear-gradient(135deg,#fff1 0 1px,transparent 1px 4px),linear-gradient(#535354,#29292b);border-radius:2px;color:white;overflow:hidden;transition:background-color .18s}
.operator-list img{object-fit:contain;width:100%;max-width:105px;height:auto;transition:scale .2s ease,filter .2s ease;transform-origin:50% 86%;filter:saturate(.62)}
.operator-list span{font-size:clamp(10px,2.7cqi,13px);position:relative;font-weight:600;width:100%;line-height:2;background:#212124ee}
.operator-list i{position:absolute;right:0;top:0;background:#fff118;color:#151515;padding:2px}
.operator-list button:hover img,.operator-list button[aria-pressed=true] img{scale:1.075;filter:none}
.operator-list button[aria-pressed=true]{outline:2px solid #fff118;outline-offset:-1px}
.operator-list button[aria-pressed=true] span{background:#fff118;color:#121212}
.display-group,.display-columns{display:grid;grid-template-columns:minmax(0,1fr);gap:6px;align-content:start}
.display-columns{gap:12px}
@container (min-width:800px){
	.display-columns{grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:24px}
	.display-group{gap:9px}
}
.login-options .display-group{gap:13px}
.login-options .operator-list img{max-width:124px}
.login-options .operator-list span{font-size:clamp(10px,2.7cqi,16px)}
.login-options .login-note{font-size:14px;color:#59595c}
.login-options select option{background:white;color:#171717}
.login-options h2{font-size:18px;font-weight:700}
.login-options .config-item,.login-note{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:17px}
.login-options select{color:#191919;background:#eeecee;border:1px solid #ccc;width:max(26%,145px);border-radius:30px;min-height:34px;font-size:.94em;padding:4px 12px}
.login-note{color:var(--muted);font-size:12px;min-height:22px}
.login-note button{text-decoration:underline;text-underline-offset:3px}
.background-picker .sample{flex:0 1 46%;max-width:215px;margin-right:auto;position:relative;overflow:hidden;isolation:isolate;min-width:0;aspect-ratio:2;background:radial-gradient(ellipse at 50% 45%,#393935,#181818);border:1px solid #ffffff24}
.clear{display:grid;place-items:center;width:29px;height:29px;border-radius:50%;background:var(--soft)}
.display-actions{position:sticky;bottom:0;display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:9px 4px;background:linear-gradient(90deg,transparent,#1c1c1df7 54%);z-index:1}
.display-options .config-button{display:inline-flex;gap:5px;align-items:center;justify-content:center}
.card-selection button:not(.zoom){display:flex;align-items:center;justify-content:flex-end;gap:.5em;max-width:49%;min-height:44px}
.card-selection .zoom,.background-picker .sample span{display:grid;place-items:center;border-radius:50%;background:#111b;color:white}
.card-selection .zoom{flex:none;width:2em;height:2em;min-width:30px;min-height:30px;background:var(--soft);color:var(--ink)}
.card-selection .zoom,.background-picker button.sample{cursor:zoom-in}
.background-picker .sample span{position:absolute;right:4px;bottom:4px;padding:5px}
.card-selection .zoom:hover,.background-picker .sample:hover span{background:var(--accent);color:var(--on-accent)}
:global([data-device=mobile]) .card-selection .zoom{width:44px;height:44px}
.card-selection img{display:block;min-width:0;width:auto;max-width:calc(100% - 1.6em);max-height:4.2em}
.card-selection button:hover img{outline:2px solid var(--accent);outline-offset:2px}
.card-target select{overflow:hidden;text-overflow:ellipsis}
.display-options .save-display:enabled{background:#fff118;color:#121212}
.adjustment :global(output){min-width:46px;text-align:right;font-variant-numeric:tabular-nums}
:global([data-device=mobile]) .display-actions{background:var(--panel)}
:global([data-device=mobile]) .operator-list button{border-radius:12px}
:global([data-device=mobile]) .operator-list button[aria-pressed=true] span,:global([data-device=mobile]) .save-display:enabled{background:var(--accent);color:var(--on-accent)}
:global([data-device=mobile]) .operator-list button[aria-pressed=true]{outline-color:var(--accent)}
@media(prefers-reduced-motion:reduce){.operator-list img{transition:none}}
</style>
