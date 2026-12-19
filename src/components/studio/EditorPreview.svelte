<script lang="ts">
import { Link2, Link2Off, Moon, RefreshCw, Sun } from "lucide-svelte";
import { onDestroy, onMount } from "svelte";
import ArtViewer from "./ArtViewer.svelte";
import type { PreviewJob, PreviewPost } from "./browser-markdown";
import { api } from "./client";
import { DiagramPreview } from "./editor-diagrams";
import { MAX_BODY } from "./editor-files";
import { PreviewQueue } from "./editor-queue";
import { linkProgress } from "./editor-scroll";

let {
	body,
	slug,
	assetRoot,
	source,
	dark: editorDark,
}: { body: string; slug: string; assetRoot?: string; source?: HTMLElement; dark?: boolean } =
	$props();
const markdown = new PreviewQueue<PreviewJob, string>(
	() =>
		new Worker(new URL("./editor-worker.ts", import.meta.url), {
			type: "module",
		}),
);
const diagrams = new DiagramPreview();
let frame: HTMLIFrameElement;
let page = $state.raw<Document | null>(null);
let html = $state("");
let pending = $state(false);
let error = $state("");
let diagramError = $state("");
let linksError = $state("");
const usesWiki = $derived(body.includes("[[") && body.includes("]]"));
let links = $state.raw<PreviewPost[]>();
let reload = $state(0);
// History has a standalone preview. While writing, both frames follow the editor.
let historyDark = $state(false);
const dark = $derived(editorDark ?? historyDark);
let shellError = $state(false);
let gallery = $state.raw<{
	items: { src: string; name: string }[];
	index: number;
} | null>(null);
const syncKey = "firefly:editor:scroll-sync";
let synced = $state(true);
const progress = $derived(
	synced && source && page ? linkProgress(source, page.documentElement) : null,
);

onMount(() => {
	try {
		synced = localStorage.getItem(syncKey) !== "off";
	} catch {
		// The editor also works when browser storage is blocked.
	}
});

onDestroy(() => {
	markdown.destroy();
	diagrams.destroy();
});

function toggleSync() {
	synced = !synced;
	try {
		localStorage.setItem(syncKey, synced ? "on" : "off");
	} catch {
		// Keep the current choice for this preview.
	}
}

$effect(() => {
	void body;
	progress?.edited();
});

$effect(() => {
	const editor = source;
	const doc = page;
	const root = doc?.querySelector(".studio-body");
	const sync = progress;
	if (!sync || !editor || !doc || !root) return;
	editor.addEventListener("scroll", sync.fromSource, { passive: true });
	// The iframe's scrolling element is <html>, but viewport scroll events
	// are dispatched on the iframe document itself.
	doc.addEventListener("scroll", sync.fromPreview, { passive: true });
	// A scroll can make CodeMirror render a new set of lines. Defer writes
	// out of the observer's layout pass and coalesce both panes' resizes.
	let pendingResize = 0;
	const resize = new ResizeObserver(() => {
		cancelAnimationFrame(pendingResize);
		pendingResize = requestAnimationFrame(sync.refresh);
	});
	resize.observe(root);
	resize.observe(frame);
	resize.observe(editor);
	const content = editor.querySelector(".cm-content");
	if (content) resize.observe(content);
	sync.refresh();
	return () => {
		editor.removeEventListener("scroll", sync.fromSource);
		doc.removeEventListener("scroll", sync.fromPreview);
		resize.disconnect();
		cancelAnimationFrame(pendingResize);
	};
});

// Fetch metadata only for wiki cards. Neither the document nor individual
// link targets leave the browser during preview.
$effect(() => {
	void reload;
	linksError = "";
	if (!usesWiki || links) return;
	const request = new AbortController();
	api<PreviewPost[]>("/post-links", { signal: request.signal })
		.then((items) => {
			if (!request.signal.aborted) links = items;
		})
		.catch(() => {
			if (!request.signal.aborted) linksError = "站内文章卡片暂不可用";
		});
	return () => request.abort();
});

$effect(() => {
	void reload;
	markdown.cancel();
	error = "";
	pending = false;
	if (!body.trim()) {
		html = "";
		return;
	}
	if (
		body.length > MAX_BODY ||
		(body.length > MAX_BODY / 3 &&
			new TextEncoder().encode(body).length > MAX_BODY)
	) {
		error = "Markdown 正文不能超过 1 MiB";
		return;
	}
	pending = true;
	markdown.submit(
		{
			source: body,
			slug: slug || "preview",
			assetRoot,
			posts: usesWiki ? links : undefined,
		},
		(reply) => {
			pending = false;
			if ("error" in reply) error = reply.error;
			else html = reply.value;
		},
		body.length < 8192 ? 40 : 100,
	);
});

function retry() {
	markdown.destroy();
	diagrams.destroy();
	if (shellError) frame.src = "/studio-preview/";
	reload++;
}

// The iframe is a separate realm, so avoid instanceof checks against the
// parent window. Capture image loads to include diagrams rendered later.
function enablePicture(image: HTMLImageElement) {
	if (
		image.tagName !== "IMG" ||
		!image.naturalWidth ||
		Math.max(image.width, image.height) <= 36 ||
		!image.closest(".studio-body") ||
		image.closest(
			"a, button, summary, [role=button], [role=link], [usemap], .katex, math, .emoji, spoiler, .spoiler, .expressive-code",
		)
	)
		return;
	image.dataset.enlarge = "";
	image.setAttribute("role", "button");
	image.setAttribute("aria-label", `放大查看${image.alt || "插图"}`);
	image.tabIndex = 0;
	image.style.cursor = "zoom-in";
}

function viewPicture(target: Element) {
	const image = target.closest<HTMLImageElement>("img[data-enlarge]");
	if (!image) return false;
	const pictures = Array.from(
		image.ownerDocument.querySelectorAll<HTMLImageElement>("img[data-enlarge]"),
	).filter((item) => item.getClientRects().length && item.naturalWidth);
	const index = pictures.indexOf(image);
	if (index < 0) return false;
	gallery = {
		index,
		items: pictures.map((item, i) => ({
			src: item.currentSrc || item.src,
			name: item.alt || item.title || `插图 ${i + 1}`,
		})),
	};
	return true;
}

function onLoad() {
	const doc = frame.contentDocument;
	if (!doc?.querySelector(".studio-body")) {
		page = null;
		shellError = true;
		return;
	}
	shellError = false;
	page = doc;
	doc.addEventListener(
		"load",
		(event) => enablePicture(event.target as HTMLImageElement),
		true,
	);
	// Handle the template's tabs from the parent. The frame never runs scripts.
	doc.addEventListener("click", (event) => {
		const target = event.target as Element;
		if (viewPicture(target)) return;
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
		if (
			(event.key === "Enter" || event.key === " ") &&
			viewPicture(event.target as Element)
		) {
			event.preventDefault();
			return;
		}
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
}

$effect(() => {
	void reload;
	const root = page?.querySelector(".studio-body");
	if (!page || !root) return;
	const previous = page.documentElement.scrollTop;
	const content = page.createElement("template");
	content.innerHTML = html;
	content.content
		.querySelectorAll("meta,base,link,script,iframe,object,embed,form")
		.forEach((el) => {
			el.remove();
		});
	diagramError = "";
	diagrams.render(content.content, dark, (message) => {
		diagramError = message;
	});
	root.replaceChildren(content.content);
	root.querySelectorAll("img").forEach(enablePicture);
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
	element.scrollTop = previous;
});
</script>

<div class="preview">
	<div class="head">
		<span title="Markdown 在本机浏览器中渲染">{pending ? "渲染中…" : "实时预览"}<small aria-hidden="true">PREVIEW</small></span>
		{#if source}
			<button type="button" class="sync" aria-pressed={synced} title={synced ? "关闭编辑与预览的同步滚动" : "按编辑区进度同步滚动"} onclick={toggleSync}>
				{#if synced}<Link2 size={16}/>{:else}<Link2Off size={16}/>{/if}
				同步滚动
			</button>
		{/if}
		{#if editorDark === undefined}
			<button type="button" aria-label={dark ? "切换为浅色预览" : "切换为深色预览"} onclick={() => historyDark = !historyDark}>
				{#if dark}<Sun size={17}/>{:else}<Moon size={17}/>{/if}
			</button>
		{/if}
	</div>
	{#if error || diagramError || linksError || shellError}
		<div class="warning" role="alert">
			{shellError ? "预览样式加载失败" : error || diagramError || linksError}
			<button type="button" aria-label="重试预览" onclick={retry}>
				<RefreshCw size={16} />
			</button>
		</div>
	{/if}
	<iframe title="文章实时预览" src="/studio-preview/" sandbox="allow-same-origin" bind:this={frame} onload={onLoad}></iframe>
	{#if gallery}
		<ArtViewer items={gallery.items} index={gallery.index} onclose={() => gallery = null}/>
	{/if}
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
