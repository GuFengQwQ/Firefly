<script lang="ts">
import {
	ArrowDownNarrowWide,
	ArrowLeft,
	ArrowUpNarrowWide,
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	Eye,
	EyeOff,
	Globe2,
	Pencil,
	Plus,
	Search,
	Trash2,
	ZoomIn,
} from "lucide-svelte";
import { onMount } from "svelte";
import ArtViewer from "./ArtViewer.svelte";
import { savedDisplay } from "./appearance";
import { api, toast } from "./client";
import FriendDialog from "./FriendDialog.svelte";
import { friendCard } from "./namecards";
import RemoveDialog from "./RemoveDialog.svelte";
import { type Comment, errorMessage, type Friend } from "./social";
import { blogUrl } from "./urls";
import "./social.css";
import "./friend-roster.css";

const mobile = document.documentElement.dataset.device === "mobile";
let editor: FriendDialog;
let removal: RemoveDialog;
let items = $state<Friend[]>([]);
let query = $state("");
let loading = $state(true);
let saving = $state(false);
let error = $state("");
let sort = $state("weight");
let reversed = $state(false);
let reviewing = $state(false);
let viewing = $state<{
	items: { src: string; name: string; detail: string }[];
	index: number;
}>();
let applications = $state<Comment[]>([]);
let total = $state(0);
let page = $state(1);
let applicationError = $state("");
let fetching = $state(false);
let request = 0;
const limit = 20;
const visible = $derived(items.filter((item) => item.enabled).length);
const results = $derived(
	items.filter((item) =>
		[item.title, item.desc, item.siteurl, ...(item.tags ?? [])]
			.join(" ")
			.toLowerCase()
			.includes(query.trim().toLowerCase()),
	),
);
const ordered = $derived.by(() => {
	const sorted = [...results];
	if (sort === "name")
		sorted.sort((a, b) => a.title.localeCompare(b.title, "zh-CN"));
	if (sort === "added") sorted.sort((a, b) => b.id - a.id);
	if (sort === "enabled")
		sorted.sort((a, b) => Number(b.enabled) - Number(a.enabled));
	return reversed ? sorted.reverse() : sorted;
});

function viewBanner(id: number) {
	const list = reviewing
		? applications.flatMap(({ id, friend }) =>
				friend ? [{ id, title: friend.title, card: "" }] : [],
			)
		: mobile
			? results
			: ordered;
	viewing = {
		index: list.findIndex((item) => item.id === id),
		items: list.map((item) => {
			const art = friendCard(item.id, item.card, $savedDisplay.friendCard);
			return { src: art.banner, name: item.title, detail: art.name };
		}),
	};
}

async function requests(next = page): Promise<void> {
	const active = ++request;
	applicationError = "";
	fetching = true;
	try {
		const data = await api<{ items: Comment[]; total: number }>(
			`/comments?friend=1&limit=${limit}&page=${next}`,
		);
		if (request !== active) return;
		const last = Math.max(1, Math.ceil(data.total / limit));
		if (next > last) return requests(last);
		applications = data.items;
		total = data.total;
		page = next;
	} catch (err) {
		if (request === active) applicationError = errorMessage(err);
	} finally {
		if (request === active) fetching = false;
	}
}

async function load() {
	error = "";
	loading = true;
	try {
		items = (await api<{ items: Friend[] }>("/friends")).items;
	} catch (err) {
		error = errorMessage(err);
	} finally {
		loading = false;
	}
}

onMount(() => {
	void load();
	if (!mobile) void requests();
	const back = (event: KeyboardEvent) => {
		if (
			reviewing &&
			event.key === "Escape" &&
			!event.defaultPrevented &&
			!event.isComposing &&
			!document.querySelector("dialog[open]")
		) {
			event.preventDefault();
			reviewing = false;
		}
	};
	window.addEventListener("keydown", back, true);
	return () => window.removeEventListener("keydown", back, true);
});

function saved() {
	query = "";
	void load();
	if (!mobile) void requests();
}

async function change(friend: Friend, action: "toggle" | "delete") {
	if (saving) return;
	saving = true;
	try {
		const remove = action === "delete";
		await api(
			`/friends/${friend.id}`,
			remove
				? { method: "DELETE" }
				: {
						method: "PATCH",
						body: JSON.stringify({ enabled: !friend.enabled }),
					},
		);
		toast(
			remove ? "友链已删除" : friend.enabled ? "友链已隐藏" : "友链已展示",
			"success",
		);
		await load();
		if (remove && !mobile) void requests();
	} catch (err) {
		toast(errorMessage(err), "error");
	} finally {
		saving = false;
	}
}
</script>

{#snippet bannerTitle(id: number, title: string)}
	<div class="banner-title">
		<h3 {title}>{title}</h3>
		<button type="button" data-sound="popup-open" aria-haspopup="dialog" title="预览好友横幅"
			aria-label={`预览${title}的好友横幅`} onclick={()=>viewBanner(id)}><ZoomIn size="1.1em"/></button>
	</div>
{/snippet}

{#if mobile}
<div class="stack">
	<div class="toolbar">
		<label class="social-search">
			<Search size={18} />
			<input type="search" aria-label="搜索友链" placeholder="搜索站点或标签" bind:value={query} />
		</label>
		<button class="btn primary" disabled={saving} onclick={() => editor.open()}><Plus size={18} />新建友链</button>
	</div>
	{#if error}
		<div class="panel row" role="alert">{error}<button class="btn" onclick={load}>重新加载</button></div>
	{:else if loading && !items.length}
		<div class="empty" role="status">正在加载友链…</div>
	{:else}
		<div class="toolbar">
			<small class="muted" aria-live="polite">
				{#if query.trim()}
					匹配 {results.length} 个站点
				{:else}
					已展示 {items.filter((item) => item.enabled).length} 个站点，共 {items.length} 个
				{/if}
			</small>
			<a href={blogUrl("/friends/")} target="_blank" rel="noopener noreferrer" class="public-link">查看友链页<ArrowUpRight size={16} /></a>
		</div>
		<div class="panel social-list" aria-busy={loading}>
			{#each results as item (item.id)}
				<article>
					<div class="face" aria-hidden="true">
						{Array.from(item.title)[0]}
						{#key item.imgurl}
							{#if item.imgurl}
								<img src={item.imgurl} alt="" loading="lazy" referrerpolicy="no-referrer" onerror={(e) => e.currentTarget.setAttribute("hidden", "")} />
							{/if}
						{/key}
					</div>
					<div class="social-content">
						<div class="row">
							<strong>{item.title}</strong>
							{#if !item.enabled}<span class="badge">已隐藏</span>{/if}
						</div>
						<a class="site" href={item.siteurl} target="_blank" rel="noopener noreferrer">{item.siteurl}<ArrowUpRight size={15} /></a>
						{#if item.desc}<p>{item.desc}</p>{/if}
						<div class="row">
							<small class="muted">权重 {item.weight}</small>
							{#each item.tags ?? [] as tag}<span class="badge">{tag}</span>{/each}
						</div>
					</div>
					<div class="social-actions">
						<button class="btn" type="button" aria-label={`预览${item.title}的好友横幅`} aria-haspopup="dialog"
							onclick={() => viewBanner(item.id)}><ZoomIn size={16}/></button>
						<button class="btn" onclick={() => editor.open(item)} disabled={saving}><Pencil size={16} />编辑</button>
						<button class="btn" onclick={() => change(item, "toggle")} disabled={saving}>
							{#if item.enabled}<EyeOff size={16} />隐藏{:else}<Eye size={16} />展示{/if}
						</button>
						<button class="btn danger" aria-label="删除友链 {item.title}" title="删除友链" disabled={saving}
							onclick={() => removal.confirmRemoval(`删除友链「${item.title}」？`, () => change(item, "delete"))}>
							<Trash2 size={16} />
						</button>
					</div>
				</article>
			{:else}
				<div class="empty">{query.trim() ? "没有匹配的站点。" : "还没有友链。新建时可以直接粘贴申请内容。"}</div>
			{/each}
		</div>
	{/if}
</div>
{:else}
<section class="friend-roster" aria-label="友链管理">
	<header>
		{#if reviewing}
			<button type="button" class="roster-back" data-sound="popup-close" onclick={()=>reviewing=false}><ArrowLeft size={18}/>返回友链列表</button>
		{/if}
		<h2><i aria-hidden="true"></i>{reviewing ? "友链申请" : "友链列表"}</h2>
		<span class="roster-count" aria-live="polite">
			{#if reviewing}{total}
			{:else if query.trim()}匹配 {results.length}
			{:else}<span title="已展示">{visible}</span><em>/</em>{items.length}{/if}
		</span>
		{#if !reviewing}
			<label class="roster-search"><Search size={20}/><input type="search" aria-label="搜索友链" placeholder="搜索站点或标签" bind:value={query}/></label>
		{/if}
		<a class="roster-public" href={reviewing?"#comments":blogUrl("/friends/")} target={reviewing?undefined:"_blank"} rel="noopener noreferrer" aria-label={reviewing?"评论管理":"查看友链页"}>
			{reviewing?"评论管理":"查看友链页"}<ArrowUpRight size={18}/>
		</a>
	</header>
	{#key reviewing}
	<div class="roster-list" aria-busy={reviewing?fetching:loading}>
		{#if reviewing ? applicationError : error}
			<div class="roster-empty" role="alert">{reviewing?applicationError:error}<button onclick={()=>reviewing?requests():load()}>重新加载</button></div>
		{:else if reviewing ? fetching : loading && !items.length}
			<div class="roster-empty" role="status">正在加载…</div>
		{:else if reviewing}
			{#each applications as comment (comment.id)}
				{#if comment.friend}
					{@const card = friendCard(comment.id, "", $savedDisplay.friendCard)}
					<article class="friend-card application" style:--theme={card.color} style:--banner={'url("'+card.banner+'")'}>
						<div class="friend-avatar" aria-hidden="true">{Array.from(comment.friend.title)[0]}</div>
						<div class="friend-meta">
							{@render bannerTitle(comment.id, comment.friend.title)}
							<p title={comment.body}>{comment.friend.desc || comment.body}</p>
							<div><span class="friend-state">评论 #{comment.id}</span>
								<a href={comment.friend.siteurl} target="_blank" rel="noreferrer">{comment.friend.siteurl}</a>
							</div>
						</div>
						<button class="approve-friend" onclick={()=>editor.open(undefined,comment)}>添加友链</button>
					</article>
				{/if}
			{:else}
				<div class="roster-empty" role="status">暂无新的友链申请</div>
			{/each}
		{:else}
			{#each ordered as item (item.id)}
				{@const card = friendCard(item.id, item.card, $savedDisplay.friendCard)}
				<article class="friend-card" data-card={card.id} style:--theme={card.color} style:--banner={'url("'+card.banner+'")'} class:unlisted={!item.enabled}>
					<div class="friend-avatar" aria-hidden="true">
						{Array.from(item.title)[0]}
						{#key item.imgurl}
							{#if item.imgurl}
								<img src={item.imgurl} alt="" loading="lazy" referrerpolicy="no-referrer" onerror={(e)=>e.currentTarget.setAttribute("hidden", "")}/>
							{/if}
						{/key}
						<small>权重 {item.weight}</small>
					</div>
					<div class="friend-meta">
						{@render bannerTitle(item.id, item.title)}
						<p title={item.desc || item.siteurl}>{item.desc || item.siteurl}</p>
						<div>
							<span class="friend-state">{item.enabled?"已展示":"已隐藏"}</span>
							<a href={item.siteurl} target="_blank" rel="noreferrer" title={item.siteurl}>{item.siteurl.replace(/^https?:\/\//,"").replace(/\/$/,"")}</a>
							{#if item.tags?.length}<span class="friend-tags" title={item.tags.join(" · ")}>{item.tags.join(" · ")}</span>{/if}
						</div>
					</div>
					<div class="friend-controls">
						<a href={item.siteurl} target="_blank" rel="noreferrer"><Globe2/>访问</a>
						<button onclick={()=>editor.open(item)} disabled={saving}><Pencil/>编辑</button>
						<button onclick={()=>change(item,"toggle")} disabled={saving}>
							{#if item.enabled}<EyeOff/>隐藏{:else}<Eye/>展示{/if}
						</button>
						<button class="remove" aria-label="删除友链 {item.title}" disabled={saving}
							onclick={()=>removal.confirmRemoval(`删除友链「${item.title}」？`,()=>change(item,"delete"))}>
							<Trash2/>删除
						</button>
					</div>
				</article>
			{:else}
				<div class="roster-empty" role="status">{query.trim()?"没有匹配的站点":"暂无友链"}</div>
			{/each}
		{/if}
	</div>
	{/key}
	<footer>
		{#if reviewing}
			{#if total>limit}
				<div class="roster-sort">
					<button aria-label="上一页" disabled={page<=1 || fetching} onclick={()=>requests(page-1)}><ChevronLeft/></button>
					{page} / {Math.ceil(total/limit)}
					<button aria-label="下一页" disabled={page*limit>=total || fetching} onclick={()=>requests(page+1)}><ChevronRight/></button>
				</div>
			{/if}
		{:else}
			<div class="roster-sort">
				<select aria-label="友链排序" bind:value={sort}>
					<option value="weight">按权重</option><option value="added">按添加时间</option>
					<option value="name">按站点名称</option><option value="enabled">按展示状态</option>
				</select>
				<button aria-label="反转排序" aria-pressed={reversed} onclick={()=>reversed=!reversed}>
					{#if reversed}<ArrowUpNarrowWide/>{:else}<ArrowDownNarrowWide/>{/if}
				</button>
			</div>
		{/if}
		<button class="roster-action switch-list" onclick={()=>{ reviewing=!reviewing; if (reviewing) void requests(1); }}>
			{reviewing?"友链列表":"友链申请"}{#if total && !reviewing}<b>{total}</b>{/if}
		</button>
		<button class="roster-action add-friend" disabled={saving} onclick={()=>editor.open()}>新建友链</button>
	</footer>
</section>
{/if}
<FriendDialog bind:this={editor} onsaved={saved} />
<RemoveDialog bind:this={removal} />
{#if viewing}
	<ArtViewer items={viewing.items} index={viewing.index} onclose={()=>viewing=undefined}/>
{/if}

<style>
	.friend-meta .banner-title { margin:0; gap:.55em }
	.banner-title button {
		display:grid; place-items:center; cursor:zoom-in; flex:none;
		width:max(24px,1.7em); aspect-ratio:1; border-radius:50%;
		background:#15151599; color:white;
	}
	.banner-title button:hover { background:var(--yellow); color:#191919 }
	.public-link, .site { color: var(--muted); font-size: 0.84rem; }
	.public-link { display: inline-flex; align-items: center; gap: 4px; text-decoration: none; }
	.public-link:hover { color: var(--ink); }
	.face {
		position: relative;
		display: grid;
		place-items: center;
		width: 64px;
		aspect-ratio: 1;
		overflow: hidden;
		background: var(--soft);
		font-weight: 800;
		font-size: 1.6rem;
	}
	.face img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
	:global(html[data-device="mobile"]) .face {
		border-radius: 50%;
		width: 48px;
		align-self: flex-start;
	}
</style>
