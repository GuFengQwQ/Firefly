<script lang="ts">
import {
	ArrowUpRight,
	Copy,
	Download,
	FileText,
	FolderInput,
	History,
	Layers,
	Pencil,
	Pin,
	Plus,
	RotateCcw,
	Search,
	Trash2,
	X,
} from "lucide-svelte";
import { onMount } from "svelte";
import { postPath } from "../../utils/post-path";
import { api, type Post, toast } from "./client";
import EditorPreview from "./EditorPreview.svelte";
import { downloadMarkdown } from "./editor-files";
import RemoveDialog from "./RemoveDialog.svelte";
import SeriesDialog from "./SeriesDialog.svelte";
import { blogUrl } from "./urls";
import "./social.css";

const tabs = ["全部", "已发布", "草稿"];
let tab = $state(0);
let query = $state("");
let items = $state.raw<Post[]>([]);
let loading = $state(true);
let error = $state("");
let busy = $state(false);
let selected = $state.raw<Post>();
let versions = $state.raw<Post[]>([]);
let index = $state(0);
let confirmRestore = $state(false);
let historyError = $state("");
let revisions: HTMLDialogElement;
let removal: RemoveDialog;
let series: SeriesDialog;
const draftCount = $derived(items.filter((item) => item.draft).length);
const counts = $derived([items.length, items.length - draftCount, draftCount]);
const version = $derived(versions[index]);
const needle = $derived(query.trim().toLowerCase());
const results = $derived(
	items.filter(
		(item) =>
			(!tab || item.draft === (tab === 2)) &&
			(!needle ||
				[
					item.title,
					postPath(item.slug),
					item.category,
					item.series,
					...item.tags,
				]
					.join(" ")
					.toLowerCase()
					.includes(needle)),
	),
);
const date = (iso: string) =>
	new Date(iso).toLocaleString("zh-CN", { hour12: false });

async function load() {
	error = "";
	loading = true;
	try {
		items = await api<Post[]>("/posts");
	} catch (e) {
		error = e instanceof Error ? e.message : "无法加载文章";
	} finally {
		loading = false;
	}
}

function initialTab() {
	tab = window.location.hash === "#drafts" ? 2 : 0;
}

onMount(() => {
	initialTab();
	void load();
	window.addEventListener("hashchange", initialTab);
	return () => window.removeEventListener("hashchange", initialTab);
});

async function copy(item: Post) {
	try {
		await navigator.clipboard.writeText(blogUrl(postPath(item.slug)));
		toast("已复制文章链接");
	} catch {
		toast("无法复制，请检查浏览器剪贴板权限", "error");
	}
}

async function remove(item: Post) {
	busy = true;
	try {
		await api(`/posts/${item.id}`, { method: "DELETE" });
		items = items.filter((candidate) => candidate.id !== item.id);
		toast("文章已删除");
	} catch (e) {
		toast(e instanceof Error ? e.message : "删除失败", "error");
	} finally {
		busy = false;
	}
}

async function viewHistory(item: Post) {
	selected = item;
	versions = [];
	index = 0;
	historyError = "";
	confirmRestore = false;
	busy = true;
	revisions.showModal();
	try {
		versions = await api<Post[]>(`/posts/${item.id}/history`);
	} catch (e) {
		historyError = e instanceof Error ? e.message : "版本记录加载失败";
	} finally {
		busy = false;
	}
}

async function restore() {
	if (!selected || !version || busy) return;
	busy = true;
	historyError = "";
	try {
		const { draft, slug, updated, id } = selected;
		const restored = await api<Post>(`/posts/${id}`, {
			method: "PUT",
			body: JSON.stringify({
				...version,
				seriesOrder: version.seriesOrder ?? null,
				draft,
				slug,
				updated,
			}),
		});
		items = [restored, ...items.filter((item) => item.id !== id)];
		revisions.close();
		toast("文章已恢复为所选版本");
	} catch (e) {
		historyError = e instanceof Error ? e.message : "恢复失败";
	} finally {
		busy = false;
	}
}
</script>

<div class="stack">
	<div class="toolbar">
		<label class="social-search article-search">
			<Search size={18}/>
			<input type="search" placeholder="搜索标题、路径、分类、标签" aria-label="搜索文章" bind:value={query} />
		</label>
		<button class="btn" disabled={busy || loading || !!error} onclick={() => series.open()}><Layers size={16}/>管理系列</button>
		<a class="btn primary" href="#editor"><Plus size={18}/>写文章</a>
	</div>
	{#if error}
		<div class="panel row" role="alert">{error}<button class="btn" onclick={load}>重新加载</button></div>
	{:else if loading}
		<div class="empty" role="status">正在加载文章…</div>
	{:else}
		<div class="row filters">
			{#each tabs as label,i}
				<button class="btn" class:primary={i === tab} aria-pressed={i === tab} onclick={() => tab = i}>
					{label} <span>{counts[i]}</span>
				</button>
			{/each}
		</div>
		<div class="panel social-list">
			{#each results as item (item.id)}
				<article>
					<div class="cover" aria-hidden="true">
						<FileText size={26}/>
						{#if item.image && item.image !== "api"}
							{#key item.image}
								<img src={item.image} alt="" loading="lazy" referrerpolicy="no-referrer" onerror={(e) => { e.currentTarget.setAttribute("hidden", ""); }}/>
							{/key}
						{/if}
					</div>
					<div class="social-content">
						<div class="row">
							<a href={"#editor/" + item.id}><strong>{item.title}</strong></a>
							{#if item.pinned}<Pin size={16} aria-label="置顶"/>{/if}
							{#if item.draft}<span class="badge">草稿</span>{/if}
						</div>
						<small class="muted">{item.category || "未分类"} · 更新于 <time datetime={item.updated}>{date(item.updated)}</time></small>
						{#if item.series}<button class="series-link" title="管理系列" disabled={busy} onclick={() => series.open(undefined,item.series)}><Layers size={13}/>{item.series}</button>{/if}
						{#if item.tags.length}
							<div class="row">{#each item.tags as tag}<span class="badge">{tag}</span>{/each}</div>
						{/if}
					</div>
					<div class="social-actions">
						<a class="btn" href={"#editor/" + item.id}><Pencil size={16}/>编辑</a>
						<button class="btn" title="移动文章" aria-label={"移动文章 " + item.title} disabled={busy} onclick={() => series.open(item)}><FolderInput size={16}/></button>
						{#if !item.draft}
							<a class="btn" href={blogUrl(postPath(item.slug))} target="_blank" rel="noopener noreferrer" title="查看文章" aria-label={"查看文章 " + item.title}>
								<ArrowUpRight size={17}/>
							</a>
							<button class="btn" title="复制链接" aria-label={"复制链接 " + item.title} onclick={() => copy(item)}><Copy size={16}/></button>
						{/if}
						<button class="btn" title="历史版本" aria-label={"历史版本 " + item.title} disabled={busy} onclick={() => viewHistory(item)}><History size={17}/></button>
						<button class="btn danger" title="删除文章" aria-label={"删除文章 " + item.title} disabled={busy}
							onclick={() => removal.confirmRemoval("删除「" + item.title + "」及其历史版本？", () => remove(item))}>
							<Trash2 size={16}/>
						</button>
					</div>
				</article>
			{:else}
				<div class="empty">{needle ? "没有匹配的文章。" : tab === 2 ? "还没有草稿。" : "暂无文章，写下第一篇吧。"}</div>
			{/each}
		</div>
	{/if}
</div>

<RemoveDialog bind:this={removal}/>
<SeriesDialog bind:this={series} {items} reload={load}/>
<dialog class="social-dialog" bind:this={revisions} aria-labelledby="revisions-title"
	oncancel={(event) => { if (busy && confirmRestore) event.preventDefault(); }}
	onclose={() => { selected = undefined; versions = []; }}>
	<div class="stack">
		<div class="toolbar">
			<h2 id="revisions-title">历史版本</h2>
			<button class="btn" aria-label="关闭" disabled={busy && confirmRestore} onclick={() => revisions.close()}><X size={18}/></button>
		</div>
		{#if historyError}<div role="alert">{historyError}</div>{/if}
		{#if selected && version}
			<label class="field">最近保存的 {versions.length} 个旧版本
				<select bind:value={index} disabled={busy} onchange={() => confirmRestore = false}>
					{#each versions as record, i}<option value={i}>{date(record.updated)} · {record.draft ? "草稿" : "已发布"}</option>{/each}
				</select>
			</label>
			<div>
				<strong>{version.title}</strong>
				<div class="muted">{[version.category, version.series, ...version.tags].filter(Boolean).join(" · ")}</div>
			</div>
			<div class="document">
				{#key version.updated}<EditorPreview body={version.body} slug={selected.slug}/>{/key}
			</div>
			{#if confirmRestore}
				<div role="alert">
					将保留当前链接，恢复所选版本的内容和文章信息。{selected.draft ? "文章仍为草稿。" : "恢复后会立即公开所选版本，包括此前的草稿内容。"}
				</div>
				<div class="social-actions">
					<button class="btn" disabled={busy} onclick={() => confirmRestore = false}>取消</button>
					<button class="btn primary" disabled={busy} onclick={restore}>{busy ? "恢复中…" : "确认恢复"}</button>
				</div>
			{:else}
				<div class="social-actions">
					<button class="btn" onclick={() => downloadMarkdown(version)}><Download size={16}/>导出 Markdown</button>
					<button class="btn primary" onclick={() => confirmRestore = true}><RotateCcw size={16}/>恢复此版本</button>
				</div>
			{/if}
		{:else if !historyError}
			<div role="status" class="empty">{busy ? "正在加载历史版本…" : "暂无历史版本。每次修改后会保留最近 15 个旧版本。"}</div>
		{/if}
	</div>
</dialog>

<style>
	.filters span { font-variant-numeric: tabular-nums; opacity: .8; }
	.cover { display: grid; place-items: center; width: 104px; aspect-ratio: 1.4; background: var(--soft); color: var(--muted); position: relative; overflow: hidden; border-radius: var(--radius); }
	.cover img { position: absolute; width: 100%; height: 100%; object-fit: cover; }
	.social-list .social-actions a.btn { gap: 8px; text-decoration: none; }
	.social-content :global(svg) { color: var(--accent); }
	.social-content a { min-width: 0; max-width: 100%; }
	.social-content strong { overflow-wrap: anywhere; }
	.social-content .badge { white-space: normal; max-width: 100%; }
	.series-link { display: inline-flex; align-items: center; gap: 5px; width: fit-content; text-align: left; font-size: .88em; overflow-wrap: anywhere; }
	.series-link:hover { text-decoration: underline; }
	:global(.watch-module) .social-list article .social-content { flex-basis: 175px; }
	:global(html[data-device="mobile"]) .article-search { flex-basis: 100%; }
	.document { height: clamp(210px, 40dvh, 550px); border: 1px solid var(--line); overflow: hidden; border-radius: var(--radius); }
	dialog.social-dialog { width: min(52rem, 94vw); }
	:global(html[data-device="mobile"]) .cover { display: none; }
	:global(html[data-device="mobile"]) .social-list.panel { padding-block: 0; }
	:global(html[data-device="mobile"]) .filters { gap: 4px; }
	:global(html[data-device="mobile"]) .filters .btn { padding-inline: 12px; }
	:global(html[data-device="mobile"]) .social-actions { gap: 4px; }
	:global(html[data-device="mobile"]) .social-actions .btn { padding-inline: 10px; }
	:global(html[data-device="mobile"]) .social-content { flex-basis: 100%; }
	:global(html[data-device="mobile"]) dialog.social-dialog { padding: 17px; }
</style>
