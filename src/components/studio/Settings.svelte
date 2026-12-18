<script lang="ts">
import { Check, Globe, Image, MessagesSquare, RotateCcw } from "lucide-svelte";
import { onMount, tick } from "svelte";
import { api, type Settings as SiteSettings, toast } from "./client";

let settings = $state<SiteSettings>();
let saved = $state<SiteSettings>();
let busy = $state(false);
let error = $state("");
const modified = $derived(JSON.stringify(settings) !== JSON.stringify(saved));
const sections = [
	{ title: "站点信息", icon: Globe },
	{ title: "评论审核", icon: MessagesSquare },
	{ title: "图片压缩", icon: Image },
];
let section = $state(0);

async function load() {
	error = "";
	try {
		saved = await api<SiteSettings>("/settings");
		settings = { ...saved };
	} catch (e) {
		error = e instanceof Error ? e.message : "无法加载设置";
	}
}

onMount(() => {
	void load();
});

async function save(event: SubmitEvent) {
	event.preventDefault();
	if (!modified || busy) return;
	// A required field can belong to a different tab in the compact dial.
	const form = event.currentTarget as HTMLFormElement;
	const invalid = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
		"input:invalid, textarea:invalid",
	);
	if (invalid) {
		const sections = Array.from(form.querySelectorAll("section"));
		section = sections.findIndex((pane) => pane.contains(invalid));
		await tick();
		invalid.reportValidity();
		return;
	}
	busy = true;
	try {
		saved = await api<SiteSettings>("/settings", {
			method: "PUT",
			body: JSON.stringify(settings),
		});
		settings = { ...saved };
		toast("设置已保存");
	} catch (e) {
		toast(e instanceof Error ? e.message : "保存失败", "error");
	} finally {
		busy = false;
	}
}
</script>

{#if error}
	<div role="alert" class="panel row">{error}<button class="btn" onclick={load}>重新加载</button></div>
{:else if settings && saved}
	{@const data = settings}
	<form onsubmit={save} class="stack preferences" novalidate>
		<div class="settings-tabs filters" role="group" aria-label="设置分类">
			{#each sections as group, index}
				{@const Icon = group.icon}
				<button class="btn" type="button" class:primary={section === index} aria-pressed={section === index} onclick={() => section = index}>
					<Icon size={16}/>{group.title}
				</button>
			{/each}
		</div>
		<fieldset class="options" disabled={busy}>
			<section class="stack panel" class:selected={section === 0}>
				<h2><Globe size={21} />站点信息</h2>
				<label class="field">站点标题
					<input bind:value={data.title} maxlength="80" required />
				</label>
				<label class="field">导航栏标题与副标题
					<input bind:value={data.subtitle} maxlength="64" required />
				</label>
				<label class="field">首页横幅标题
					<input bind:value={data.bannerTitle} maxlength="60" placeholder="留空隐藏横幅标题" />
				</label>
				<label class="field">个人签名
					<input bind:value={data.bio} maxlength="150" />
				</label>
				<label class="field">站点描述
					<textarea rows="3" bind:value={data.description} maxlength="300" required></textarea>
				</label>
			</section>
			<section class="stack panel" class:selected={section === 1}>
				<h2><MessagesSquare size={21} />评论审核</h2>
				<label class="switch">
					允许新评论
					<input type="checkbox" role="switch" bind:checked={data.commentsEnabled} />
				</label>
				<label class="switch">
					新评论审核后再展示
					<input type="checkbox" role="switch" bind:checked={data.moderateAll} />
				</label>
				<label class="field">广告关键词
					<textarea maxlength="2000" rows="3" bind:value={data.spamKeywords} placeholder="每行一个，或以逗号分隔"></textarea>
					<small class="muted">命中关键词的评论会被标为疑似广告，等待你复核。</small>
				</label>
			</section>
			<section class="stack panel photos" class:selected={section === 2}>
				<h2><Image size={21} />图片压缩</h2>
				<div class="sliders">
					<label class="field">最长边（像素）
						<input type="number" required min="640" max="4096" bind:value={data.imageMaxEdge} />
						<small class="muted">可设为 640 至 4096 像素。较小的图片会保留原尺寸。</small>
					</label>
					<label class="field">
						<span>WebP 质量 <strong>{data.imageQuality}</strong></span>
						<input type="range" min="40" max="95" bind:value={data.imageQuality} />
						<small class="muted">数值越大，画质越清晰，文件通常也越大。仅影响新上传的图片。</small>
					</label>
				</div>
			</section>
		</fieldset>
		<footer class="row">
			<span role="status" class="muted">{modified ? "有未保存的更改" : "已保存"}</span>
			<button type="button" class="btn" disabled={!modified || busy}
				onclick={() => { if (saved) settings = { ...saved }; }}>
				<RotateCcw size={16}/>撤销更改
			</button>
			<button class="btn primary" disabled={!modified || busy}><Check size={18}/>{busy ? "保存中…" : "保存设置"}</button>
		</footer>
	</form>
{:else}
	<div class="empty" role="status">正在加载设置…</div>
{/if}

<style>
	.settings-tabs { display: none; }
	.options, .sliders { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 18px; }
	.options { margin: 0; padding: 0; border: 0; min-width: 0; }
	.photos { grid-column: 1 / -1; }
	h2, .switch { display: flex; align-items: center; gap: 12px; }
	h2 { margin: 0; font-size: 1.1rem; padding-bottom: 14px; border-bottom: 1px solid var(--line); }
	h2 :global(svg), strong { color: var(--accent); }
	strong { float: right; font-variant-numeric: tabular-nums; }
	.switch { justify-content: space-between; min-height: 44px; cursor: pointer; }
	.switch input { appearance: none; cursor: pointer; margin: 0; padding: 3px; width: 48px; height: 28px; background: var(--soft); border: 1px solid var(--line); border-radius: var(--radius); }
	.switch input::before { display:block; content: ""; width: 20px; height: 20px; background: var(--muted); border-radius: inherit; transition: transform 180ms ease; }
	.switch input:checked { background: var(--accent); }
	.switch input:checked::before { transform: translateX(20px); background: var(--on-accent); }
	input[type="range"] { margin: 0; padding: 0; width: 100%; height: 42px; accent-color: var(--accent); background: transparent; border: none; }
	small { line-height: 1.6; }
	footer { justify-content: flex-end; }
	footer span { margin-right: auto; font-size: .85rem; }
	:global(html[data-device="mobile"]) .options, :global(html[data-device="mobile"]) .sliders { grid-template-columns: minmax(0, 1fr); }
	:global(html[data-device="mobile"]) footer span { width: 100%; }
	:global(html[data-device="mobile"]) .switch input { border-radius: 999px; }
</style>
