<script lang="ts">
import { onMount, tick } from "svelte";

type CommentItem = {
	id: number;
	author: string;
	body: string;
	createdAt: string;
};
const { path }: { path: string } = $props();
const endpoint = "/api/public/comments";
const abort = new AbortController();
let author = $state("");
let body = $state("");
let editor = $state<HTMLTextAreaElement>();
let items = $state<CommentItem[]>([]);
let enabled = $state<boolean>();
let more = $state(false);
let loading = $state(true);
let submitting = $state(false);
let message = $state("");
let error = $state("");

async function request(url: string, init?: RequestInit) {
	const res = await fetch(url, {
		...init,
		signal: abort.signal,
		cache: "no-store",
	});
	const data = await res.json().catch(() => null);
	if (!res.ok || !data) throw new Error(data?.error || "请求失败，请稍后再试");
	return data;
}

async function load(append = false) {
	loading = true;
	error = "";
	try {
		const query = new URLSearchParams({ path });
		const last = items.at(-1);
		if (append && last) query.set("before", String(last.id));
		const data = await request(`${endpoint}?${query}`);
		enabled = data.enabled;
		items = append ? [...items, ...data.items] : data.items;
		more = data.more;
	} catch {
		error = "暂时无法加载评论";
	} finally {
		loading = false;
	}
}

async function submit(event: SubmitEvent) {
	event.preventDefault();
	if (submitting || loading || !enabled) return;
	submitting = true;
	message = "";
	try {
		const data = await request(endpoint, {
			method: "POST",
			headers: { "Content-Type": "application/json" },
			body: JSON.stringify({ path, author, body }),
		});
		body = "";
		message = data.visible ? "评论已发布" : "评论已提交，等待审核";
		if (data.visible) await load();
	} catch (err) {
		message = err instanceof Error ? err.message : "发送失败，请重试";
	} finally {
		submitting = false;
	}
}

async function addTemplate() {
	const prefix = body.trim() ? `${body.trim()}\n\n` : "";
	body = `${prefix}站点名称：\n站点链接：https://\n头像链接：\n站点描述：`;
	await tick();
	const start = prefix.length + "站点名称：".length;
	editor?.focus();
	editor?.setSelectionRange(start, start);
}

onMount(() => {
	void load();
	return () => abort.abort();
});
</script>

<div class="discussion">
	{#if enabled}
		<form onsubmit={submit}>
			<div class="row">
				<input aria-label="昵称" placeholder="昵称" autocomplete="nickname" maxlength="40" required bind:value={author} />
				{#if path === "/friends/"}
					<button type="button" onclick={addTemplate} disabled={submitting || body.length > 1950 || body.includes("站点链接：")}>插入友链模板</button>
				{/if}
			</div>
			<textarea aria-label="评论内容" placeholder={path === "/friends/" ? "想交换友链？插入模板后填好站点名称和链接即可，头像和描述选填。" : "写下你的想法…"} rows={path === "/friends/" ? 5 : 4} maxlength="2000" required bind:this={editor} bind:value={body} readonly={submitting}></textarea>
			<div class="row">
				<small>{body.length} / 2000</small>
				<button class="send" type="submit" disabled={submitting || loading || !author.trim() || !body.trim()}>{submitting ? "提交中…" : "发表评论"}</button>
			</div>
		</form>
	{:else if enabled === false}
		<p>博主已关闭新评论</p>
	{/if}
	<p role="status">{message}</p>
	{#each items as item (item.id)}
		<article id={"comment-" + item.id}>
			<div class="row">
				<strong dir="auto">{item.author}</strong>
				<time datetime={item.createdAt}>{new Date(item.createdAt).toLocaleString("zh-CN", { dateStyle:"medium", timeStyle:"short" })}</time>
			</div>
			<p dir="auto">{item.body}</p>
		</article>
	{/each}
	{#if loading}
		<small>正在加载评论…</small>
	{:else if error}
		<div class="row"><span>{error}</span><button onclick={() => load()}>重试</button></div>
	{:else if more}
		<button disabled={submitting} onclick={() => load(true)}>加载更早的评论</button>
	{:else if !items.length && enabled && !message}
		<small>还没有评论，欢迎留言。</small>
	{/if}
</div>

<style>
	.discussion { color: var(--btn-content); overflow-wrap: anywhere; }
	form { margin-bottom: 1rem; }
	.row { display: flex; align-items: center; justify-content: space-between; gap: .65rem; flex-wrap: wrap; }
	input, textarea { border: 1px solid var(--meta-divider); border-radius: .875rem; padding: .7rem 1rem; background: var(--card-bg); }
	input { flex: 1; min-width: 8rem; max-width: 18rem; width: 100%; }
	textarea { display: block; width: 100%; margin: .8rem 0; resize: vertical; line-height: 1.7; }
	:is(textarea,input,button):focus-visible { outline: 2px solid var(--theme-accent); outline-offset: 2px; }
	button { background: var(--btn-regular-bg); border-radius: .875rem; padding: .7rem 1rem; font-size: .875rem; font-weight: 600; cursor: pointer; transition: background-color .2s; }
	button:hover:enabled { background: var(--btn-regular-bg-hover); }
	button.send { background: var(--primary); color: var(--card-bg); padding-inline: 1.4rem; }
	button.send:hover:enabled { background: var(--deep-text); }
	button:disabled { opacity: .5; cursor: default; }
	article { border-top: 1px solid var(--line-divider); padding-block: 1.2rem; }
	article p { margin-top: .5rem; white-space: pre-wrap; line-height: 1.7; }
	time, small, [role=status] { color: var(--content-meta); font-size: .83rem; }
	[role=status]:not(:empty) { margin-bottom: 1rem; }
</style>
