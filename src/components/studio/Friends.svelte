<script lang="ts">
import {
	ArrowUpRight,
	Eye,
	EyeOff,
	Pencil,
	Plus,
	Search,
	Trash2,
} from "lucide-svelte";
import { onMount } from "svelte";
import { api, toast } from "./client";
import FriendDialog from "./FriendDialog.svelte";
import RemoveDialog from "./RemoveDialog.svelte";
import { errorMessage, type Friend } from "./social";
import { blogUrl } from "./urls";
import "./social.css";

let editor: FriendDialog;
let removal: RemoveDialog;
let items = $state<Friend[]>([]);
let query = $state("");
let loading = $state(true);
let saving = $state(false);
let error = $state("");
const results = $derived(
	items.filter((item) =>
		[item.title, item.desc, item.siteurl, ...(item.tags ?? [])]
			.join(" ")
			.toLowerCase()
			.includes(query.trim().toLowerCase()),
	),
);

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
});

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
	} catch (err) {
		toast(errorMessage(err), "error");
	} finally {
		saving = false;
	}
}
</script>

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
<FriendDialog bind:this={editor} onsaved={() => { query = ""; void load(); }} />
<RemoveDialog bind:this={removal} />

<style>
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
