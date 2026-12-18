<script lang="ts">
import { Moon, RefreshCw, Sun } from "lucide-svelte";
import { api } from "./client";

let { body, slug }: { body: string; slug: string } = $props();
let frame: HTMLIFrameElement;
let page = $state.raw<Document | null>(null);
let html = $state("");
let pending = $state(false);
let error = $state("");
let reload = $state(0);
let dark = $state(false);
let shellError = $state(false);

$effect(() => {
	const source = JSON.stringify({ body, slug });
	void reload;
	error = "";
	pending = Boolean(body.trim());
	if (!body.trim()) {
		html = "";
		return;
	}
	const request = new AbortController();
	const timer = window.setTimeout(async () => {
		try {
			const data = await api<{ html: string }>("/preview", {
				method: "POST",
				body: source,
				signal: request.signal,
			});
			if (!request.signal.aborted) html = data.html;
		} catch (reason) {
			if (!request.signal.aborted)
				error = reason instanceof Error ? reason.message : "渲染失败";
		} finally {
			if (!request.signal.aborted) pending = false;
		}
	}, 420);
	return () => {
		clearTimeout(timer);
		request.abort();
	};
});

function onLoad() {
	const doc = frame.contentDocument;
	if (!doc?.querySelector(".studio-body")) {
		shellError = true;
		return;
	}
	shellError = false;
	page = doc;
	// Handle the template's tabs from the parent. The frame never runs scripts.
	doc.addEventListener("click", (event) => {
		const target = event.target as Element;
		if (target.closest("a")) event.preventDefault();
		const tab = target.closest(".rcg-tab");
		const group = tab?.closest(".rehype-code-group");
		if (!group) return;
		const panels = group.querySelectorAll<HTMLElement>(".rcg-block");
		group.querySelectorAll<HTMLElement>(".rcg-tab").forEach((candidate, i) => {
			candidate.classList.toggle("active", candidate === tab);
			candidate.setAttribute("aria-selected", String(candidate === tab));
			candidate.tabIndex = candidate === tab ? 0 : -1;
			if (panels[i]) {
				panels[i].classList.toggle("active", candidate === tab);
				panels[i].hidden = candidate !== tab;
			}
		});
	});
	doc.addEventListener("keydown", (event) => {
		const button = (event.target as Element).closest<HTMLElement>(".rcg-tab");
		if (!button?.parentElement) return;
		const tabs = Array.from(
			button.parentElement.querySelectorAll<HTMLElement>(".rcg-tab"),
		);
		const i = tabs.indexOf(button);
		const next = {
			ArrowLeft: i - 1,
			ArrowRight: i + 1,
			Home: 0,
			End: tabs.length - 1,
		}[event.key];
		if (next === undefined) return;
		event.preventDefault();
		const target = tabs[(next + tabs.length) % tabs.length];
		target.focus();
		target.click();
	});
	dark = document.documentElement.dataset.device === "desktop";
}

$effect(() => {
	const root = page?.querySelector(".studio-body");
	if (!page || !root) return;
	const previous = page.documentElement.scrollTop;
	const content = page.createElement("template");
	content.innerHTML = html;
	content.content
		.querySelectorAll("meta,base,link,script,iframe,object,embed")
		.forEach((el) => {
			el.remove();
		});
	root.replaceChildren(content.content);
	root.querySelectorAll(".rehype-code-group").forEach((group) => {
		group.setAttribute("data-rcg-enhanced", "");
		const tabs = group.querySelectorAll(".rcg-tab");
		group.querySelectorAll<HTMLElement>(".rcg-block").forEach((panel, i) => {
			panel.hidden = tabs[i]?.getAttribute("aria-selected") !== "true";
		});
	});
	const element = page.documentElement;
	element.classList.toggle("dark", dark);
	element.dataset.theme = dark ? element.dataset.dark : element.dataset.light;
	root
		.querySelectorAll<HTMLImageElement>(".plantuml-image")
		.forEach((image) => {
			const source = dark ? image.dataset.darkSrc : image.dataset.lightSrc;
			if (source) image.src = source;
		});
	element.scrollTop = previous;
});
</script>

<div class="preview">
	<div class="head">
		<span>{pending ? "渲染中…" : "实时预览"}</span>
		<button type="button" aria-label={dark ? "切换为浅色预览" : "切换为深色预览"} onclick={() => dark = !dark}>
			{#if dark}<Sun size={17}/>{:else}<Moon size={17}/>{/if}
		</button>
	</div>
	{#if error || shellError}
		<div class="warning" role="alert">
			{shellError ? "预览样式加载失败" : error}
			<button type="button" aria-label="重试预览" onclick={() => { if (shellError) frame.src = "/studio-preview/"; reload++; }}>
				<RefreshCw size={16} />
			</button>
		</div>
	{/if}
	<iframe title="文章实时预览" src="/studio-preview/" sandbox="allow-same-origin" bind:this={frame} onload={onLoad}></iframe>
</div>

<style>
	.preview { display: flex; flex-direction: column; height: 100%; min-width: 0; }
	.head, .warning { display:flex; align-items:center; justify-content:space-between; min-height:38px; font-size:13px; padding-inline: 15px 6px; color:var(--muted); border-bottom:1px solid var(--line); }
	.warning { color:var(--danger); max-height:100px; overflow:auto; overflow-wrap:anywhere; }
	button { border:0; background:transparent; color:inherit; padding:8px; cursor:pointer; display:inline-flex; align-items:center; justify-content:center; }
	button:hover { color:var(--accent); }
	iframe { display:block; border:0; flex:1; min-height:0; width:100%; color-scheme:light; }
	:global(html[data-device="mobile"]) button { min-width:44px; min-height:44px; }
</style>
