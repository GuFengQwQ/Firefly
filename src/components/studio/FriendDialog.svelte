<script lang="ts">
import { ClipboardPaste, X } from "lucide-svelte";
import { tick } from "svelte";
import { api, toast } from "./client";
import {
	type Candidate,
	type Comment,
	errorMessage,
	type Friend,
} from "./social";

const { onsaved }: { onsaved: () => void } = $props();
let dialog: HTMLDialogElement;
let pasteOpen = $state(false);
let nameInput: HTMLInputElement;
let editing = $state<number>();
let commentId = $state<number>();
let title = $state("");
let siteurl = $state("");
let imgurl = $state("");
let description = $state("");
let tags = $state("");
let weight = $state(10);
let enabled = $state(true);
let source = $state("");
let error = $state("");
let parseError = $state("");
let busy = $state(false);

function fill(friend?: Candidate | null) {
	title = friend?.title ?? "";
	siteurl = friend?.siteurl ?? "";
	imgurl = friend?.imgurl ?? "";
	description = friend?.desc ?? "";
	tags = friend?.tags?.join("，") ?? "";
}

export async function open(friend?: Friend, comment?: Comment) {
	editing = friend?.id;
	commentId = comment?.id;
	fill(friend ?? comment?.friend);
	weight = friend?.weight ?? 10;
	enabled = friend?.enabled ?? true;
	error = parseError = source = "";
	pasteOpen = false;
	await tick();
	dialog.showModal();
	dialog.scrollTop = 0;
}

async function parse() {
	error = parseError = "";
	busy = true;
	try {
		const { friend } = await api<{ friend: Candidate | null }>(
			"/friends/parse",
			{
				method: "POST",
				body: JSON.stringify({ body: source }),
			},
		);
		if (!friend) {
			parseError = "未能识别，请检查站点名称和链接，或手动填写。";
			return;
		}
		fill(friend);
		pasteOpen = false;
		nameInput.focus();
	} catch (err) {
		parseError = errorMessage(err);
	} finally {
		busy = false;
	}
}

async function save(event: SubmitEvent) {
	event.preventDefault();
	if (busy) return;
	error = "";
	busy = true;
	try {
		await api(editing ? `/friends/${editing}` : "/friends", {
			method: editing ? "PATCH" : "POST",
			body: JSON.stringify({
				title: title.trim(),
				siteurl: siteurl.trim(),
				imgurl: imgurl.trim(),
				desc: description.trim(),
				tags: tags
					.split(/[,，]/)
					.map((tag) => tag.trim())
					.filter(Boolean),
				weight,
				enabled,
				commentId,
			}),
		});
		dialog.close();
		toast(editing ? "友链已更新" : "已添加友链", "success");
		onsaved();
	} catch (err) {
		error = errorMessage(err);
	} finally {
		busy = false;
	}
}
</script>

<dialog class="social-dialog" bind:this={dialog} aria-labelledby="friend-heading" oncancel={(e) => { if (busy) e.preventDefault(); }}>
	<form class="stack" onsubmit={save}>
		<div class="toolbar">
			<h2 id="friend-heading">{editing ? "编辑友链" : commentId ? "从评论添加友链" : "新建友链"}</h2>
			<button type="button" class="btn" aria-label="关闭" onclick={() => dialog.close()} disabled={busy}><X size={18} /></button>
		</div>
		{#if commentId}
			<small class="muted">来自评论 #{commentId}，添加友链不会改变评论的公开状态。</small>
		{:else if !editing}
			<details bind:open={pasteOpen}>
				<summary>粘贴申请，自动填写</summary>
				<textarea rows="4" maxlength="4000" bind:value={source} aria-label="友链申请原文" placeholder={"站点名称：小枫的小站\n站点链接：https://blog.gufengqwq.top/\n站点描述：我的技术笔记\n头像链接：https://example.com/avatar.png"}></textarea>
				<button class="btn" type="button" disabled={busy || !source.trim()} onclick={parse}><ClipboardPaste size={16} />识别并填入</button>
				{#if parseError}<p role="alert">{parseError}</p>{/if}
			</details>
		{/if}
		<label class="field">站点名称<input bind:this={nameInput} required maxlength="80" bind:value={title} /></label>
		<label class="field">站点链接<input required type="url" maxlength="2048" placeholder="https://" bind:value={siteurl} /></label>
		<label class="field">头像链接<input maxlength="2048" placeholder="图片网址或站内路径（可选）" bind:value={imgurl} /></label>
		<label class="field">站点描述<input maxlength="240" placeholder="一句话介绍（可选）" bind:value={description} /></label>
		<div class="options">
			<label class="field">标签<input bind:value={tags} placeholder="用逗号分隔" /></label>
			<label class="field">权重（大者在前）<input required type="number" min="-9999" max="9999" bind:value={weight} /></label>
		</div>
		<label class="publish"><input type="checkbox" bind:checked={enabled} />在友链页展示</label>
		{#if error}<div role="alert">{error}</div>{/if}
		<div class="social-actions">
			<button class="btn" type="button" disabled={busy} onclick={() => dialog.close()}>取消</button>
			<button class="btn primary" disabled={busy}>{editing ? "保存修改" : "添加友链"}</button>
		</div>
	</form>
</dialog>

<style>
	details {
		background: var(--soft);
		padding: 12px 16px;
		border-radius: var(--radius);
	}
	summary { cursor: pointer; font-weight: 600; }
	textarea { display: block; width: 100%; margin: 10px 0; }
	.options {
		display: grid;
		grid-template-columns: minmax(0, 1fr) 10rem;
		gap: 12px;
	}
	:global(html[data-device="mobile"]) .options { grid-template-columns: minmax(0, 1fr) 8.5rem; }
	:global(html[data-device="mobile"]) .social-actions {
		width: 100%;
		position: sticky;
		bottom: -20px;
		padding-block: 12px 20px;
		margin-block: -12px -20px;
		background: var(--bg);
	}
	.publish { display: inline-flex; align-items: center; gap: 10px; cursor: pointer; }
	.publish input { width: 20px; height: 20px; accent-color: var(--accent); }
</style>
