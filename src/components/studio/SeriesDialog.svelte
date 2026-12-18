<script lang="ts">
import {
	ArrowDown,
	ArrowUp,
	ArrowUpRight,
	FolderInput,
	Pencil,
	Plus,
	Trash2,
	X,
} from "lucide-svelte";
import { postPath, slugPattern } from "../../utils/post-path";
import { compareSeriesArticles, type SeriesGroup } from "../../utils/series";
import { api, type Post, toast } from "./client";
import { blogUrl } from "./urls";

let { items, reload }: { items: Post[]; reload: () => Promise<void> } =
	$props();
let dialog: HTMLDialogElement;
let groups = $state.raw<SeriesGroup[]>([]);
let moving = $state.raw<Post>();
let active = $state(0);
let candidate = $state(0);
let destination = $state(0);
let position = $state(1);
let slug = $state("");
let category = $state("");
let title = $state("");
let mode = $state<"list" | "rename" | "delete">("list");
let busy = $state(false);
let error = $state("");

const selected = $derived(groups.find((group) => group.id === active));
const address = $derived(slug.trim());
const changed = $derived(moving && address !== moving.slug);
const pathError = $derived(
	!slugPattern.test(address)
		? "用 / 分隔目录，名称只支持文字、数字、连字符和下划线。"
		: changed && items.some((item) => item.slug === address)
			? "该路径已被其他文章或草稿占用。"
			: "",
);
const target = $derived(groups.find((group) => group.id === destination));
const categories = $derived([
	...new Set(items.map((item) => item.category).filter(Boolean)),
]);
const members = $derived(
	items
		.filter((post) => post.series === selected?.name)
		.sort(compareSeriesArticles),
);
const available = $derived(
	items.filter((item) => item.series !== selected?.name),
);
const peers = $derived(
	items
		.filter((post) => post.series === target?.name && post.id !== moving?.id)
		.sort(compareSeriesArticles),
);

function inspect(id: number) {
	active = id;
	candidate = 0;
	mode = "list";
	error = title = "";
}

function startMove(item: Post) {
	mode = "list";
	moving = item;
	slug = item.slug;
	category = item.category;
	destination = groups.find((group) => group.name === item.series)?.id ?? 0;
	position =
		items
			.filter((post) => post.series === item.series)
			.sort(compareSeriesArticles)
			.findIndex((post) => post.id === item.id) + 1;
	title = error = "";
}

async function run(action: () => Promise<void>) {
	if (busy) return;
	busy = true;
	error = "";
	try {
		await action();
	} catch (e) {
		error = e instanceof Error ? e.message : "操作失败，请重试";
	} finally {
		busy = false;
	}
}

export async function open(item?: Post, name?: string) {
	groups = [];
	inspect(0);
	moving = undefined;
	dialog.showModal();
	dialog.scrollTop = 0;
	await run(async () => {
		groups = await api<SeriesGroup[]>("/series");
		if (item) startMove(item);
		else
			inspect(
				(groups.find((group) => group.name === name) ?? groups[0])?.id ?? 0,
			);
	});
}

function createOrRename(event: SubmitEvent) {
	event.preventDefault();
	const editing = mode === "rename";
	void run(async () => {
		const group = await api<SeriesGroup>(
			editing ? `/series/${active}` : "/series",
			{
				method: editing ? "PATCH" : "POST",
				body: JSON.stringify({ name: title.trim() }),
			},
		);
		groups = editing
			? groups.map((g) => (g.id === group.id ? group : g))
			: [...groups, group];
		if (editing) await reload();
		inspect(group.id);
		if (moving) {
			destination = group.id;
			position = 1;
		}
		toast(editing ? "系列名称已更新" : "系列已创建");
	});
}

function changeGroup(index: number, step: number) {
	const group = groups[index];
	void run(async () => {
		await api(`/series/${group.id}`, {
			method: "PATCH",
			body: JSON.stringify({ position: index + step + 1 }),
		});
		const reordered = groups.slice();
		reordered.splice(index, 1);
		reordered.splice(index + step, 0, group);
		groups = reordered;
	});
}

function removeGroup() {
	void run(async () => {
		await api(`/series/${active}`, { method: "DELETE" });
		groups = groups.filter((g) => g.id !== active);
		inspect(groups[0]?.id ?? 0);
		await reload();
		toast("系列已删除，文章已保留");
	});
}

function move(item: Post, id: number, order: number, newCategory: string) {
	void run(async () => {
		await api(`/posts/${item.id}/move`, {
			method: "POST",
			body: JSON.stringify({
				updated: item.updated,
				slug: moving ? address : undefined,
				seriesId: id || null,
				position: order,
				category: newCategory,
			}),
		});
		await reload();
		candidate = 0;
		if (moving) dialog.close();
		toast(moving ? "文章位置已更新" : "顺序已更新");
	});
}
</script>

<dialog class="social-dialog series-dialog" bind:this={dialog} aria-labelledby="group-title"
	oncancel={(event)=>{if(busy)event.preventDefault();}}>
	<div class="stack">
		<div class="toolbar">
			<h2 id="group-title">{moving ? "移动文章" : "管理系列"}</h2>
			<button class="btn" aria-label="关闭" disabled={busy} onclick={()=>dialog.close()}><X size={17}/></button>
		</div>
		{#if error}<div role="alert">{error}</div>{/if}
		{#if moving}
			<strong>{moving.title}</strong>
			<form class="stack" onsubmit={(e)=>{e.preventDefault(); if(moving) move(moving,destination,position,category);}}>
				<label class="field">文章路径
					<input maxlength="180" required placeholder="例如 infra/caddy" spellcheck="false" autocapitalize="none" autocomplete="off" aria-describedby="move-url" aria-invalid={!!pathError} bind:value={slug}/>
				</label>
				<div id="move-url" class="destination" aria-live="polite">
					{#if pathError}
						<small class="danger">{pathError}</small>
					{:else}
						<small class="muted">{blogUrl(postPath(address))}</small>
						{#if changed}
							<small class="notice">旧网址将直接返回 404，不会跳转。已有评论随文章迁移。</small>
						{/if}
					{/if}
				</div>
				<label class="field">分类
					<input list="article-categories" placeholder="输入新分类，留空为未分类" maxlength="100" bind:value={category}/>
					<datalist id="article-categories">{#each categories as name}<option value={name}></option>{/each}</datalist>
				</label>
				<label class="field">目标系列
					<select bind:value={destination} onchange={()=>position=1}>
						<option value={0}>不属于任何系列</option>
						{#each groups as group}<option value={group.id}>{group.name}</option>{/each}
					</select>
				</label>
				{#if target}
					<label class="field">系列内位置
						<select bind:value={position}>
							{#each peers as post,i}<option value={i+1}>第 {i+1} 篇 · 在《{post.title}》之前</option>{/each}
							<option value={peers.length+1}>第 {peers.length+1} 篇 · 末尾</option>
						</select>
					</label>
				{/if}
				<small class="muted">发布状态保持不变。系列内的顺序包括草稿。</small>
				<button class="btn primary" disabled={busy || !!pathError}><FolderInput size={16}/>确认移动</button>
			</form>
		{:else}
			<div class="toolbar">
				<small class="muted">访客只会看到含有已发布文章的系列。</small>
				<a class="row" href={blogUrl("/series/")} target="_blank" rel="noopener noreferrer">查看系列页<ArrowUpRight size={14}/></a>
			</div>
		{/if}
		{#if mode!=="delete"}
			<form class="name-row" onsubmit={createOrRename}>
				<input placeholder={mode==="rename" ? "新的系列名称":"新系列名称"} aria-label="系列名称" maxlength="100" required bind:value={title}/>
				<button class="btn" disabled={busy || !title.trim()}>
					{#if mode==="rename"}保存名称{:else}<Plus size={16}/>新建系列{/if}
				</button>
				{#if mode==="rename"}<button type="button" class="btn" onclick={()=>inspect(active)} disabled={busy}>取消</button>{/if}
			</form>
		{/if}
		{#if !moving}
			{#if mode==="delete" && selected}
				<div role="alert">删除「{selected.name}」？其中的 {members.length} 篇文章将移出系列，文章和评论都会保留。</div>
				<div class="social-actions">
					<button class="btn" disabled={busy} onclick={()=>inspect(active)}>取消</button>
					<button class="btn danger" disabled={busy} onclick={removeGroup}>确认删除系列</button>
				</div>
			{:else if !groups.length}
				<div class="empty">{busy?"正在读取系列…":"还没有系列。新建后即可移动文章。"}</div>
			{:else}
				<div class="groups">
					{#each groups as group,i (group.id)}
						<div class="group-line" class:current={active===group.id}>
							<button class="label" disabled={busy} aria-pressed={active===group.id} onclick={()=>inspect(group.id)}>{group.name}</button>
							<button class="btn" disabled={busy || i===0} title="上移系列" aria-label={"上移系列 "+group.name} onclick={()=>changeGroup(i,-1)}><ArrowUp size={16}/></button>
							<button class="btn" disabled={busy || i===groups.length-1} title="下移系列" aria-label={"下移系列 "+group.name} onclick={()=>changeGroup(i,1)}><ArrowDown size={16}/></button>
						</div>
					{/each}
				</div>
				{#if selected}
					<div class="toolbar">
						<strong>{selected.name} · {members.length} 篇</strong>
						<div class="row">
							<button class="btn" disabled={busy} onclick={()=>{mode="rename";title=selected?.name??"";}}><Pencil size={15}/>重命名</button>
							<button class="btn danger" disabled={busy} onclick={()=>mode="delete"}><Trash2 size={15}/>删除系列</button>
						</div>
					</div>
					{#if available.length}
						<form class="member-row" onsubmit={(event)=>{
							event.preventDefault();
							const item=available.find(entry=>entry.id===candidate);
							if(item) move(item,active,members.length+1,item.category);
						}}>
							<select aria-label="选择加入系列的文章" bind:value={candidate}>
								<option value={0}>选择要移入的文章</option>
								{#each available as post (post.id)}
									<option value={post.id}>{post.title} · {post.series || "未加入系列"}{post.draft ? " · 草稿":""}</option>
								{/each}
							</select>
							<button class="btn primary" disabled={busy || !candidate}><Plus size={16}/>移入系列</button>
						</form>
					{/if}
					<div class="groups">
						{#each members as item,i (item.id)}
							<div class="group-line">
								<span class="label">{i+1}. {item.title} {item.draft?"（草稿）":""}</span>
								<button class="btn" disabled={busy || i===0} title="上移文章" aria-label={"上移文章 "+item.title} onclick={()=>move(item,active,i,item.category)}><ArrowUp size={16}/></button>
								<button class="btn" disabled={busy || i===members.length-1} title="下移文章" aria-label={"下移文章 "+item.title} onclick={()=>move(item,active,i+2,item.category)}><ArrowDown size={16}/></button>
								<button class="btn" disabled={busy} title="移动文章" aria-label={"移动文章 "+item.title} onclick={()=>startMove(item)}><FolderInput size={16}/></button>
							</div>
						{:else}<small class="muted">该系列还没有文章。</small>{/each}
					</div>
				{/if}
			{/if}
		{/if}
	</div>
</dialog>

<style>
	.series-dialog { width:min(37rem,94vw); }
	.destination { display:grid;gap:4px;overflow-wrap:anywhere; }
	.notice { font-weight:650; }
	.groups { display:grid;gap:5px;max-height:30dvh;overflow:auto; }
	.group-line, .name-row, .member-row { display:flex;gap:5px;align-items:center; }
	.group-line { background:var(--soft);padding:5px 7px 5px 12px;border-radius:var(--radius); }
	.label, .name-row input, .member-row select { flex:1;min-width:0;text-align:left;overflow-wrap:anywhere; }
	button.label { min-height:35px;font-weight:650; }
	.current { background:var(--accent);color:var(--on-accent); }
	:global(.watch-module) .group-line .btn { padding:6px 9px; }
	:global(html[data-device="mobile"]) .group-line .btn { padding:6px 12px; }
	:global(html[data-device="mobile"]) .name-row {flex-wrap:wrap;}
</style>
