<script lang="ts">
import {
	ArrowUpRight,
	Copy,
	Download,
	Expand,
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
import ArchiveTabs from "./ArchiveTabs.svelte";
import ArchiveWord from "./ArchiveWord.svelte";
import ArtViewer from "./ArtViewer.svelte";
import { api, type Post, toast } from "./client";
import EditorPreview from "./EditorPreview.svelte";
import { downloadMarkdown } from "./editor-files";
import RemoveDialog from "./RemoveDialog.svelte";
import SeriesDialog from "./SeriesDialog.svelte";
import { blogUrl } from "./urls";
import "./social.css";
import "./archive-desk.css";

const mobile = document.documentElement.dataset.device === "mobile";
const tabs = ["全部", "已发布", "草稿"];
let currentId = $state<number>();
let picture = $state(false);
let failed = $state("");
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
const current = $derived(
	results.find((item) => item.id === currentId) ?? results[0],
);
const covers = $derived(
	results
		.filter((item) => item.image && item.image !== "api")
		.map((item) => ({
			src: item.image,
			name: item.title,
			detail: postPath(item.slug),
		})),
);
const coverIndex = $derived(
	covers.findIndex((image) => image.detail === postPath(current?.slug ?? "")),
);
const excerpt = $derived.by(() => {
	if (!current || current.description) return "";
	// The list response includes the raw Markdown. Only read its opening lines.
	const { body } = current;
	const opening = body.slice(0, 340).trim();
	return opening && body.length > 340 ? `${opening}…` : opening;
});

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
		if (current?.id === item.id) {
			const i = results.indexOf(item);
			currentId = (results[i + 1] ?? results[i - 1])?.id;
		}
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

{#if mobile}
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
{:else}
<section class="archive-desk post-desk" aria-label="文章档案">
	<header class="desk-strip">
		<ArchiveTabs label="筛选文章" options={tabs} active={tab} onselect={i => { tab = i; currentId = undefined; }}>
			{#snippet children(label, i)}
				{label}<small>{counts[i]}</small>
			{/snippet}
		</ArchiveTabs>
		<label class="desk-query">
			<Search size={18}/>
			<input type="search" placeholder="搜索标题、路径、分类、标签" aria-label="搜索文章" bind:value={query} oninput={()=>currentId=undefined}/>
		</label>
		<button class="desk-command" disabled={busy || loading || !!error} onclick={()=>series.open()}><Layers/>管理系列</button>
		<a class="desk-command highlighted" href="#editor" title="写文章或导入 Markdown"><Plus/>写文章</a>
	</header>
	<div class="desk-sheets">
		<aside class="desk-index">
			<div class="index-label"><i></i>{tab===2?"草稿箱":"文章列表"}<b>{results.length}</b><ArchiveWord word={tab === 2 ? "drafts" : "articles"}/></div>
			{#key tab+"-"+needle}
			<div class="index-rows" aria-busy={loading}>
				{#each results as item (item.id)}
					<button class="index-entry" aria-pressed={current?.id===item.id} title={item.title} onclick={()=>currentId=item.id}>
						<span class="index-icon">
							<FileText/>
							{#if item.image && item.image!=="api"}
								{#key item.image}<img src={item.image} loading="lazy" alt="" referrerpolicy="no-referrer" onerror={(e)=>e.currentTarget.setAttribute("hidden","")}/>{/key}
							{/if}
						</span>
						<span class="index-line">
							<strong>{item.title}</strong>
							<small>{item.category || "未分类"} · <time datetime={item.updated}>{date(item.updated).split(" ")[0]}</time></small>
						</span>
						{#if item.pinned}<Pin class="index-pin" aria-label="置顶"/>{/if}
						{#if item.draft}<span class="index-state">草稿</span>{/if}
					</button>
				{/each}
			</div>
			{/key}
		</aside>
		<article class="panel desk-paper">
			{#if error}
				<div class="desk-message" role="alert">{error}<button onclick={load}>重新加载</button></div>
			{:else if loading}
				<div class="desk-message" role="status">正在加载文章…</div>
			{:else if current}
				{@const item=current}
				{#key item.id}
				<div class="paper-scroll">
					<header class="paper-title">
						<div class="paper-code"><span>{item.draft?"草稿":"已发布"}</span>{#if item.pinned}<Pin size={15}/>置顶{/if}<small>#{String(item.id).padStart(4,"0")}</small></div>
						<h2><a href={"#editor/"+item.id}>{item.title}</a></h2>
						<div class="paper-meta"><span>{item.category || "未分类"}</span><time datetime={item.updated}>更新于 {date(item.updated)}</time></div>
					</header>
					<div class="paper-text">
						{#if coverIndex>=0 && item.image!==failed}
							<button class="paper-cover" aria-label={"预览封面 "+item.title} onclick={()=>picture=true}>
								<img src={item.image} alt="" referrerpolicy="no-referrer" onerror={()=>failed=item.image}/>
								<Expand size={18}/>
							</button>
						{/if}
						{#if item.description}
							<p>{item.description}</p>
						{:else if excerpt}
							<div class="paper-excerpt">
								<h3>正文节选</h3>
								<p>{excerpt}</p>
							</div>
						{/if}
						<dl class="paper-info">
							{#if item.series}
								<div><dt>系列</dt><dd><button title="管理系列" disabled={busy} onclick={()=>series.open(undefined,item.series)}><Layers/>{item.series}</button></dd></div>
							{/if}
							{#if item.tags.length}
								<div><dt>标签</dt><dd>{#each item.tags as tag}<span>{tag}</span>{/each}</dd></div>
							{/if}
							<div><dt>路径</dt><dd>
								{#if item.draft}{postPath(item.slug)}
								{:else}<a href={blogUrl(postPath(item.slug))} target="_blank" rel="noopener noreferrer" aria-label={"查看文章 "+item.title}>{postPath(item.slug)}<ArrowUpRight/></a>{/if}
							</dd></div>
							{#if !item.draft && item.published}
								<div><dt>发布</dt><dd><time datetime={item.published}>{date(item.published)}</time></dd></div>
							{/if}
							<div><dt>原文</dt><dd><button onclick={()=>downloadMarkdown(item)}><Download/>导出 Markdown</button></dd></div>
						</dl>
					</div>
				</div>
				<footer class="paper-tools">
					<button class="erase" title="删除文章" aria-label={"删除文章 "+item.title} disabled={busy}
						onclick={()=>removal.confirmRemoval("删除「"+item.title+"」及其历史版本？",()=>remove(item))}><Trash2/></button>
					<button title="移动文章" aria-label={"移动文章 "+item.title} disabled={busy} onclick={()=>series.open(item)}><FolderInput/>移动</button>
					<button title="历史版本" aria-label={"历史版本 "+item.title} disabled={busy} onclick={()=>viewHistory(item)}><History/>历史版本</button>
					{#if !item.draft}<button title="复制链接" aria-label={"复制链接 "+item.title} onclick={()=>copy(item)}><Copy/>复制链接</button>{/if}
					<a class="highlighted" href={"#editor/"+item.id}><Pencil/>编辑</a>
				</footer>
				{/key}
			{:else}
				<div class="desk-message" role="status"><FileText/>{needle?"没有匹配的文章。":tab===2?"还没有草稿。":"暂无文章，写下第一篇吧。"}</div>
			{/if}
		</article>
	</div>
</section>
{#if picture && coverIndex >= 0}
	<ArtViewer items={covers} index={coverIndex} onclose={()=>picture=false}/>
{/if}
{/if}

<RemoveDialog bind:this={removal}/>
<SeriesDialog bind:this={series} {items} reload={load}/>
<dialog class="social-dialog archive-revisions" bind:this={revisions} aria-labelledby="revisions-title"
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
