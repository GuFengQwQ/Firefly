<script lang="ts">
import {
	ArrowUpRight,
	ChevronLeft,
	ChevronRight,
	Eye,
	EyeOff,
	Link2,
	MessageSquareText,
	RefreshCw,
	Search,
	ShieldAlert,
	Trash2,
} from "lucide-svelte";
import { onMount } from "svelte";
import ArchiveTabs from "./ArchiveTabs.svelte";
import ArchiveWord from "./ArchiveWord.svelte";
import { api, toast } from "./client";
import FriendDialog from "./FriendDialog.svelte";
import RemoveDialog from "./RemoveDialog.svelte";
import {
	type Comment,
	type CommentStatus,
	errorMessage,
	statuses,
} from "./social";
import { blogUrl } from "./urls";
import "./social.css";
import "./archive-desk.css";

const mobile = document.documentElement.dataset.device === "mobile";
const filters = Object.entries({ all: "全部", ...statuses, friend: "友链申请" });
const date = new Intl.DateTimeFormat("zh-CN", {
	dateStyle: "medium",
	timeStyle: "short",
});
const limit = 20;
let editor: FriendDialog;
let removal: RemoveDialog;
let toolbar = $state<HTMLDivElement>();
let filter = $state("all");
let query = $state("");
let page = $state(1);
let total = $state(0);
let items = $state<Comment[]>([]);
let currentId = $state<number>();
const current = $derived(
	items.find((item) => item.id === currentId) ?? items[0],
);
let loading = $state(true);
let saving = $state(false);
let error = $state("");
let request = 0;
let timer: ReturnType<typeof setTimeout>;

async function load(nextPage = page) {
	clearTimeout(timer);
	const id = ++request;
	loading = true;
	error = "";
	const params = new URLSearchParams({
		page: String(nextPage),
		limit: String(limit),
	});
	if (filter === "friend") params.set("friend", "1");
	else if (filter !== "all") params.set("status", filter);
	if (query.trim()) params.set("q", query.trim());
	try {
		const result = await api<{ items: Comment[]; total: number }>(
			`/comments?${params}`,
		);
		if (id !== request) return;
		const last = Math.max(1, Math.ceil(result.total / limit));
		if (nextPage > last) return load(last);
		// When moderation removes the selected row, keep reading at its position.
		if (
			currentId !== undefined &&
			!result.items.some((item) => item.id === currentId)
		) {
			const oldIndex = items.findIndex((item) => item.id === currentId);
			currentId = result.items[Math.min(oldIndex, result.items.length - 1)]?.id;
		}
		items = result.items;
		total = result.total;
		page = nextPage;
	} catch (err) {
		if (id === request) error = errorMessage(err);
	} finally {
		if (id === request) loading = false;
	}
}

onMount(() => {
	void load();
	return () => clearTimeout(timer);
});

function search() {
	clearTimeout(timer);
	request++;
	loading = true;
	currentId = undefined;
	timer = setTimeout(() => load(1), 300);
}

async function moderate(item: Comment, status: CommentStatus | "delete") {
	if (saving) return;
	saving = true;
	try {
		await api(
			`/comments/${item.id}`,
			status === "delete"
				? { method: "DELETE" }
				: { method: "PATCH", body: JSON.stringify({ status }) },
		);
		toast(
			status === "delete"
				? "评论已删除"
				: status === "spam"
					? "已标记为广告"
					: `评论${statuses[status]}`,
			"success",
		);
		await load();
	} catch (err) {
		toast(errorMessage(err), "error");
	} finally {
		saving = false;
	}
}

function turnPage(number: number) {
	if (mobile) toolbar?.scrollIntoView({ block: "start" });
	currentId = undefined;
	void load(number);
}
</script>

{#snippet emptyText()}
	{#if loading}
		正在加载评论…
	{:else if query.trim()}
		没有匹配的评论。
	{:else if filter === "friend"}
		暂无待添加的友链。访客在友链页提交的申请会显示在这里。
	{:else if filter === "all"}
		暂无评论。访客在文章和友链页的留言会显示在这里。
	{:else}
		当前筛选下没有评论。
	{/if}
{/snippet}

{#if mobile}
<div class="stack">
	<div class="toolbar" bind:this={toolbar}>
		<label class="social-search">
			<Search size={18} />
			<input type="search" aria-label="搜索评论" maxlength="120" placeholder="搜索昵称或评论内容" bind:value={query} oninput={search} />
		</label>
		<div class="row">
			<small class="muted" aria-live="polite">{loading ? "读取中…" : error ? "" : `共 ${total} 条`}</small>
			<button class="btn" aria-label="刷新评论" title="刷新评论" onclick={() => load()} disabled={loading || saving}><RefreshCw size={16} /></button>
		</div>
	</div>
	<div class="filters" role="group" aria-label="筛选评论">
		{#each filters as [key, label]}
			<button class="btn" class:primary={filter === key} aria-pressed={filter === key} onclick={() => { filter = key; void load(1); }}>
				{#if key === "friend"}<Link2 size={16} />{/if}{label}
			</button>
		{/each}
	</div>
	{#if error}
		<div class="panel row" role="alert">{error}<button class="btn" onclick={() => load()}>重新加载</button></div>
	{:else}
		<div class="panel social-list" aria-busy={loading}>
			{#each items as item (item.id)}
				<article>
					<div class="social-content">
						<div class="row">
							<strong>{item.author}</strong>
							<span class="badge" class:flagged={item.status === "pending" || item.status === "spam"}>{statuses[item.status]}</span>
							{#if item.friendId}<span class="badge">已添加友链</span>{/if}
							<small class="muted">#{item.id}</small>
							<time datetime={item.createdAt}>{date.format(new Date(item.createdAt))}</time>
						</div>
						<p dir="auto">{item.body}</p>
						<div class="row details">
							<a href={blogUrl(item.path)} target="_blank" rel="noopener noreferrer">
								{item.path === "/friends/" ? "友链页" : item.path}<ArrowUpRight size={14} />
							</a>
							{#if item.reason && item.status === "spam"}<span><ShieldAlert size={15} />{item.reason}</span>{/if}
						</div>
					</div>
					<div class="social-actions">
						{#if item.friend && !item.friendId}
							<button class="btn primary" disabled={saving || loading} onclick={() => editor.open(undefined, item)}>
								<Link2 size={16} />添加友链
							</button>
						{/if}
						{#if item.status !== "visible"}
							<button class="btn" disabled={saving || loading} onclick={() => moderate(item, "visible")}><Eye size={16} />公开</button>
						{/if}
						{#if item.status !== "hidden" && item.status !== "spam"}
							<button class="btn" disabled={saving || loading} onclick={() => moderate(item, "hidden")}><EyeOff size={16} />隐藏</button>
						{/if}
						{#if item.status !== "spam"}
							<button class="btn" disabled={saving || loading} onclick={() => moderate(item, "spam")}><ShieldAlert size={16} />标为广告</button>
						{/if}
						<button class="btn danger" aria-label="删除评论 #{item.id}" title="删除评论" disabled={saving || loading}
							onclick={() => removal.confirmRemoval(`删除 ${item.author} 的评论 #${item.id}？`, () => moderate(item, "delete"))}>
							<Trash2 size={16} />
						</button>
					</div>
				</article>
			{:else}
				<div class="empty comments-empty">
					<MessageSquareText size={32} />
					{@render emptyText()}
				</div>
			{/each}
		</div>
		{#if total > limit}
			<nav class="row pagination" aria-label="评论翻页">
				<button class="btn" aria-label="上一页" disabled={page <= 1 || loading} onclick={() => turnPage(page - 1)}><ChevronLeft size={18} /></button>
				{page} / {Math.ceil(total / limit)}
				<button class="btn" aria-label="下一页" disabled={page * limit >= total || loading} onclick={() => turnPage(page + 1)}><ChevronRight size={18} /></button>
			</nav>
		{/if}
	{/if}
</div>
{:else}
<section class="archive-desk mail-desk" aria-label="评论管理">
	<header class="desk-strip">
		<ArchiveTabs label="筛选评论" options={filters} active={filters.findIndex(([key]) => key === filter)}
			onselect={i => { filter = filters[i][0]; turnPage(1); }}>
			{#snippet children([key, label])}
				{#if key === "friend"}<Link2/>{/if}{label}
			{/snippet}
		</ArchiveTabs>
		<label class="desk-query">
			<Search size={18}/>
			<input type="search" aria-label="搜索评论" maxlength="120" placeholder="搜索昵称或评论内容" bind:value={query} oninput={search}/>
		</label>
		<button class="desk-command refresh" aria-label="刷新评论" title="刷新评论" onclick={()=>load()} disabled={loading || saving}><RefreshCw/></button>
	</header>
	<div class="desk-sheets">
		<aside class="desk-index">
			<div class="index-label" aria-live="polite"><i></i>收件箱<b>{loading?"…":total}</b><ArchiveWord word="mailbox"/></div>
			{#key filter+"-"+page+"-"+query.trim()}
			<div class="index-rows" aria-busy={loading}>
				{#each items as item (item.id)}
					<button class="index-entry" data-status={item.status} aria-pressed={current?.id===item.id} title={item.author+" · "+item.body.slice(0,80)} onclick={()=>currentId=item.id}>
						<span class="index-icon" aria-hidden="true">{#if item.friend}<Link2/>{/if}</span>
						<span class="index-line">
							<strong>{item.author}</strong>
							<small>{item.body}</small>
						</span>
						<span class="index-state">{statuses[item.status]}</span>
					</button>
				{/each}
			</div>
			{/key}
			{#if total>limit}
				<nav class="index-pages" aria-label="评论翻页">
					<button aria-label="上一页" disabled={page<=1 || loading} onclick={()=>turnPage(page-1)}><ChevronLeft/></button>
					{page} / {Math.ceil(total/limit)}
					<button aria-label="下一页" disabled={page*limit>=total || loading} onclick={()=>turnPage(page+1)}><ChevronRight/></button>
				</nav>
			{/if}
		</aside>
		<article class="panel desk-paper">
			{#if error}
				<div class="desk-message" role="alert">{error}<button onclick={()=>load()}>重新加载</button></div>
			{:else if current}
				{@const item=current}
				{#key item.id}
				<div class="paper-scroll">
					<header class="paper-title">
						<div class="paper-code"><span data-status={item.status}>{statuses[item.status]}</span>
							{#if item.friendId}<Link2/>已添加友链{:else if item.friend}<Link2/>友链申请{/if}
							<small>#{String(item.id).padStart(4,"0")}</small>
						</div>
						<h2>{item.author}</h2>
						<div class="paper-meta">
							<a href={blogUrl(item.path)} target="_blank" rel="noopener noreferrer">{item.path==="/friends/"?"友链页":item.path}<ArrowUpRight/></a>
							<time datetime={item.createdAt}>{date.format(new Date(item.createdAt))}</time>
						</div>
					</header>
					<div class="paper-text">
						{#if item.reason && item.status==="spam"}
							<div class="spam-note"><ShieldAlert/>{item.reason}</div>
						{/if}
						<p dir="auto">{item.body}</p>
					</div>
				</div>
				<footer class="paper-tools">
					<button class="erase" aria-label={"删除评论 #"+item.id} title="删除评论" disabled={saving || loading}
						onclick={()=>removal.confirmRemoval("删除 "+item.author+" 的评论 #"+item.id+"？",()=>moderate(item,"delete"))}><Trash2/></button>
					{#if item.status!=="spam"}
						<button disabled={saving || loading} onclick={()=>moderate(item,"spam")}><ShieldAlert/>标为广告</button>
					{/if}
					{#if item.status!=="hidden" && item.status!=="spam"}
						<button disabled={saving || loading} onclick={()=>moderate(item,"hidden")}><EyeOff/>隐藏</button>
					{/if}
					{#if item.status!=="visible"}
						<button class:highlighted={!item.friend || !!item.friendId} disabled={saving || loading} onclick={()=>moderate(item,"visible")}><Eye/>公开</button>
					{/if}
					{#if item.friend && !item.friendId}
						<button class="highlighted" disabled={saving || loading} onclick={()=>editor.open(undefined,item)}><Link2/>添加友链</button>
					{/if}
				</footer>
				{/key}
			{:else}
				<div class="desk-message" role="status"><MessageSquareText/>{@render emptyText()}</div>
			{/if}
		</article>
	</div>
</section>
{/if}
<FriendDialog bind:this={editor} onsaved={() => void load()} />
<RemoveDialog bind:this={removal} />

<style>
	.filters { display: flex; gap: 6px; flex-wrap: wrap; }
	.pagination { justify-content: center; }
	.comments-empty { display: grid; justify-items: center; gap: 14px; }
	.flagged.badge { background: var(--accent); color: var(--on-accent); }
	p { white-space: pre-wrap; }
	.social-list time, .details { font-size: 0.8rem; color: var(--muted); }
	.details span { display: inline-flex; align-items: center; gap: 6px; }
	:global(html[data-device="mobile"]) .filters { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); }
	:global(html[data-device="mobile"]) .filters button { padding-inline: 5px; min-height: 44px; }
	:global(html[data-device="mobile"]) .filters :global(svg) { display: none; }
	:global(html[data-device="mobile"]) .social-actions { gap: 5px; }
	:global(html[data-device="mobile"]) .social-actions .btn {
		padding-inline: 7px;
		justify-content: center;
	}
	:global(html[data-device="mobile"]) .social-actions .btn:not(.danger) { flex-grow: 1; }
	:global(html[data-device="mobile"]) .social-actions .btn.primary { flex-basis: 100%; }
	:global(html[data-device="mobile"]) .social-actions .btn:not(.danger, .primary) :global(svg) { display: none; }
</style>
