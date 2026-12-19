<script lang="ts">
import { ArrowLeft, ClipboardPaste, Images, ZoomIn } from "lucide-svelte";
import { tick } from "svelte";
import { savedDisplay } from "./appearance";
import CardArt from "./CardArt.svelte";
import CardPicker from "./CardPicker.svelte";
import { api, toast } from "./client";
import { friendCard } from "./namecards";
import {
	type Candidate,
	type Comment,
	errorMessage,
	type Friend,
} from "./social";
import "./friend-editor.css";

const { onsaved }: { onsaved: () => void } = $props();
const mobile = document.documentElement.dataset.device === "mobile";
let dialog: HTMLDialogElement;
let content: HTMLDivElement;
let pasteOpen = $state(false);
let nameInput: HTMLInputElement;
let editing = $state<number>();
let commentId = $state<number>();
let original = $state("");
let savedAvatar = $state("");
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
let picking = $state(false);
let viewing = $state(false);
let card = $state("");
const fallback = $derived(
	friendCard(editing ?? commentId ?? 0, "", $savedDisplay.friendCard),
);
const preview = $derived(
	friendCard(editing ?? commentId ?? 0, card, $savedDisplay.friendCard),
);

function fill(friend?: Candidate | null) {
	title = friend?.title ?? "";
	siteurl = friend?.siteurl ?? "";
	imgurl = friend?.imgurl ?? "";
	description = friend?.desc ?? "";
	tags = friend?.tags?.join("，") ?? "";
}

export async function open(friend?: Friend, comment?: Comment) {
	editing = friend?.id;
	card = friend?.card ?? "";
	picking = false;
	commentId = comment?.id;
	original = comment?.body ?? "";
	savedAvatar = friend?.imgurl ?? "";
	fill(friend ?? comment?.friend);
	weight = friend?.weight ?? 10;
	enabled = friend?.enabled ?? true;
	error = parseError = source = "";
	pasteOpen = !mobile && !comment && !friend;
	await tick();
	dialog.showModal();
	dialog.scrollTop = 0;
	content.scrollTop = 0;
	if (!mobile) nameInput.focus({ preventScroll: true });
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
				card,
			}),
		});
		dialog.close();
		toast(editing ? "友链已更新" : "已添加友链", "success");
		onsaved();
	} catch (err) {
		error = errorMessage(err);
		await tick();
		content
			.querySelector('[role="alert"]')
			?.scrollIntoView({ block: "nearest" });
	} finally {
		busy = false;
	}
}
</script>

<dialog class={mobile ? "social-dialog" : "friend-editor"} bind:this={dialog} aria-labelledby="friend-heading" oncancel={(e) => { if (busy) e.preventDefault(); }}>
	<form class:stack={mobile} onsubmit={save}>
		<div class="toolbar friend-editor-title">
			<button type="button" class="editor-back" data-sound="popup-close" onclick={() => dialog.close()} disabled={busy}><ArrowLeft size={18}/>返回</button>
			<h2 id="friend-heading">{editing ? "编辑友链" : commentId ? "从评论添加友链" : "新建友链"}</h2>
		</div>
		<div class="friend-editor-scroll" bind:this={content}>
		{#if !mobile}
			<div class="friend-sample" role="group" aria-label="名片预览" data-card={preview.id} style:--theme={preview.color} style:--banner={'url("'+preview.banner+'")'} class:unlisted={!enabled}>
				<span aria-hidden="true">
					{Array.from(title.trim())[0] || "+"}
					{#if savedAvatar && imgurl === savedAvatar}
						{#key savedAvatar}
							<img src={savedAvatar} alt="" referrerpolicy="no-referrer" onerror={(e)=>e.currentTarget.setAttribute("hidden", "")}/>
						{/key}
					{/if}
				</span>
				<div>
					<strong>{title.trim() || "站点名称"}</strong>
					<p>{description.trim() || siteurl.trim() || "站点描述"}</p>
					<small>{enabled?"已展示":"已隐藏"}</small>
				</div>
			</div>
		{/if}
		<div class="friend-fields">
		<div class="card-actions">
			<button type="button" class="friend-pick" disabled={busy} data-sound="popup-open" onclick={()=>picking=true} aria-label="选择好友名片">
				<Images size={17}/>好友名片<span>{card ? preview.name : "跟随默认"}</span>更换
			</button>
			<button type="button" class="friend-pick zoom" disabled={busy} data-sound="popup-open" onclick={()=>viewing=true}
				aria-label="预览好友横幅" title="预览好友横幅" aria-haspopup="dialog"><ZoomIn size={18}/></button>
		</div>
		{#if commentId}
			<div class="friend-source">
				<small class="muted">来自评论 #{commentId}，添加友链不会改变评论的公开状态。</small>
				{#if !mobile}<blockquote>{original}</blockquote>{/if}
			</div>
		{:else if !editing}
			<details bind:open={pasteOpen}>
				<summary>粘贴申请，自动填写</summary>
				<div class="friend-parse">
				<textarea rows="4" maxlength="4000" bind:value={source} aria-label="友链申请原文" placeholder={"站点名称：小枫的小站\n站点链接：https://blog.gufengqwq.top/\n站点描述：我的技术笔记\n头像链接：https://example.com/avatar.png"}></textarea>
				<button class="btn" type="button" disabled={busy || !source.trim()} onclick={parse}><ClipboardPaste size={16} />识别并填入</button>
				</div>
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
		</div>
		</div>
		<div class="social-actions">
			<button class="btn" type="button" disabled={busy} onclick={() => dialog.close()}>取消</button>
			<button class="btn primary" disabled={busy}>{editing ? "保存修改" : "添加友链"}</button>
		</div>
	</form>
</dialog>
{#if picking}
	<CardPicker title="选择好友名片" value={card} reset="" fallback={fallback.id} banner
		onselectcard={id=>card=id} onclose={()=>picking=false}/>
{/if}
{#if viewing}
	<CardArt card={preview} banner onselectcard={(id: string)=>card=id} onclose={()=>viewing=false}/>
{/if}

<style>
	:global(html[data-device="mobile"]) :is(.friend-fields,.friend-editor-scroll) {display:contents}
	:global(html[data-device="mobile"]) .friend-editor-title {position:sticky;top:-20px;margin-top:-20px;padding-top:20px;padding-bottom:8px;z-index:1;justify-content:flex-start;background:var(--bg)}
	.editor-back,.friend-pick {display:flex;align-items:center;justify-content:center;gap:.55em;min-height:44px}
	.card-actions {grid-column:1/-1;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:.5em}
	.friend-pick {background:var(--soft);padding:.6em 1em;border-radius:var(--radius);font-weight:600;white-space:nowrap}
	.friend-pick.zoom {cursor:zoom-in;padding:0;width:max(44px,2.8em)}
	.friend-pick span {margin-left:auto;color:var(--muted);font-weight:400;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;min-width:0}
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
