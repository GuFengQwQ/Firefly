<script lang="ts">
import { startCompletion } from "@codemirror/autocomplete";
import { redo, undo } from "@codemirror/commands";
import { StateEffect } from "@codemirror/state";
import {
	EditorView,
	highlightActiveLine,
	highlightActiveLineGutter,
	tooltips,
} from "@codemirror/view";
import {
	Braces,
	Check,
	Columns2,
	Download,
	ExternalLink,
	FileInput,
	FilePenLine,
	Image,
	Minus,
	Moon,
	Paperclip,
	Plus,
	Redo2,
	RotateCcw,
	Rows2,
	Save,
	Send,
	SlidersHorizontal,
	Sun,
	Type,
	Undo2,
	X,
} from "lucide-svelte";
import { onMount, tick } from "svelte";
import { api, type Post, toast } from "./client";
import EditorPreview from "./EditorPreview.svelte";
import { createEditor } from "./editor-code";
import codeStyles from "./editor-code.css?inline";
import {
	downloadMarkdown,
	emptyPost,
	MAX_BODY,
	parseTags,
	readMarkdown,
} from "./editor-files";
import { sound } from "./login-audio";
import Media from "./Media.svelte";
import type { FileMedia, MediaKind } from "./media-types";
import { blogUrl } from "./urls";
import "./editor.css";

let { id, onsaved }: { id?: number; onsaved: (post: Post) => void } = $props();
let mobile = $state(false);
let shell = $state<HTMLDivElement>();
let maximized = $state(false);
let explicitSplit = $state<boolean>();
const split = $derived(explicitSplit ?? maximized);
let night = $state(false);
const themeLabel = $derived(night ? "切换到日间模式" : "切换到夜间模式");
let chosenSize = $state<number>();
let viewportWidth = $state(1440);
const defaultSize = $derived(mobile ? 16 : maximized
	? Math.round(Math.min(19, Math.max(16, viewportWidth * .0104)))
	: split ? 13 : 14);
const fontSize = $derived(chosenSize ?? defaultSize);
let sizing = $state(false);
let sizeButton = $state<HTMLButtonElement>();
let sizePanel = $state<HTMLDivElement>();
const themeKey = "console:editor:theme";
const sizeKey = "console:editor:font-size";

function remember(key: string, value?: string) {
	try {
		if (value === undefined) localStorage.removeItem(key);
		else localStorage.setItem(key, value);
	} catch {
		// Preferences remain available in memory when site storage is disabled.
	}
}

function changeTheme() {
	night = !night;
	remember(themeKey, night ? "night" : "day");
}

function resizeText(value?: number) {
	chosenSize = value === undefined ? undefined : Math.max(12, Math.min(28, value));
	remember(sizeKey, chosenSize?.toString());
}

async function toggleSize() {
	sizing = !sizing;
	if (sizing) {
		await tick();
		sizePanel?.querySelector("input")?.focus({ preventScroll: true });
	}
}

function closeSize(event: Event) {
	if (sizing && event.target instanceof Node && !sizePanel?.contains(event.target) && !sizeButton?.contains(event.target))
		sizing = false;
}

function sizeKeydown(event: KeyboardEvent) {
	if (!sizing || event.key !== "Escape") return;
	event.preventDefault();
	event.stopPropagation();
	sizing = false;
	sizeButton?.focus({ preventScroll: true });
}

let post = $state<Post>(emptyPost());
let assetRoot = $state<string>();
let tags = $state("");
let seriesOptions = $state<{ id: number; name: string }[]>([]);
let properties = $state<HTMLDialogElement>();
let settings = $state<{ data: Post; tags: string } | null>(null);
let editor = $state.raw<EditorView>();
let line = $state(1);
let column = $state(1);
let host = $state<HTMLDivElement>();
let sourceFrame = $state<HTMLIFrameElement>();
let fileInput = $state<HTMLInputElement>();
let title = $state<HTMLInputElement>();
let dialog = $state<HTMLDialogElement>();
let picker = $state<MediaKind | "cover" | null>(null);
let ready = $state(false);
let loadError = $state("");
let busy = $state("");
let backup = $state<Post | null>(null);
let lastBackup: string | null = null;
let backupMessage = $state("");
let saved = $state("");
let disposed = false;
const current = $derived(JSON.stringify({ ...post, tags: parseTags(tags) }));
const dirty = $derived(ready && saved !== current);
const backupKey = $derived(`firefly:editor:${post.id || "new"}`);
const words = $derived(post.body.replace(/\s/g, "").length);
const published = $derived(post.id > 0 && !post.draft);
const liveSlug = $derived(published && saved ? JSON.parse(saved).slug : "");

async function editSettings() {
	settings = { data: { ...post }, tags };
	await tick();
	properties?.showModal();
}

function applySettings() {
	if (!settings) return;
	post = settings.data;
	tags = settings.tags;
	properties?.close();
}

function message(error: unknown) {
	return error instanceof Error ? error.message : "操作失败，请重试";
}

function applyPost({ assetRoot: root, ...data }: Post) {
	// The attachment directory is managed by the server, never exported in YAML.
	if (data.id) assetRoot ??= root ?? data.slug;
	post = data;
	tags = data.tags.join(", ");
	if (editor && editor.state.doc.toString() !== data.body) {
		editor.dispatch({
			changes: { from: 0, to: editor.state.doc.length, insert: data.body },
			selection: { anchor: 0 },
			scrollIntoView: true,
		});
	}
}

// CodeMirror measures virtual lines and pointer positions in client pixels.
// Keep its layout in an empty, same-origin document so only the viewport is
// projected by the parent dial. A long scroll range never crosses the camera.
function mountSource(element: HTMLDivElement) {
	const doc = sourceFrame?.contentDocument;
	if (!doc) return element;
	const style = doc.createElement("style");
	style.textContent = `
		html, body { height: 100%; margin: 0; overflow: hidden; }
		body { container: source / inline-size; scrollbar-color: #797979 #15151711; }
		*, *::after, *::before { box-sizing: border-box; }
		${codeStyles}`;
	doc.head.append(style);
	doc.documentElement.classList.add("watch-module");
	doc.documentElement.lang = document.documentElement.lang;
	doc.body.className = "ff-editor";
	doc.body.style.fontFamily = getComputedStyle(element).fontFamily;
	doc.addEventListener("pointerdown", closeSize);
	doc.addEventListener("focusin", closeSize);
	doc.addEventListener("keydown", shortcut);
	return doc.body;
}

// Preserve the first visible line when reading away from the cursor.
// Capture it before the frame changes size and CodeMirror reflows its lines.
let readingPosition: ReturnType<EditorView["scrollSnapshot"]> | undefined;
const rememberPosition = {
	read(view: EditorView) {
		const height = view.scrollDOM.clientHeight;
		if (!height) return;
		const caret = view.coordsAtPos(view.state.selection.main.head);
		readingPosition =
			caret && caret.bottom > 0 && caret.top < height
				? undefined
				: view.scrollSnapshot();
	},
};

$effect(() => {
	const doc = sourceFrame?.contentDocument;
	if (!doc || !host || !editor) return;
	doc.documentElement.classList.toggle("night", night);
	const theme = getComputedStyle(host);
	for (const token of ["--ink", "--muted", "--line", "--accent", "--on-accent", "--carbon", "--code-tone", "--bg"])
		doc.body.style.setProperty(token, theme.getPropertyValue(token));
});

$effect(() => {
	const view = editor;
	if (!view) return;
	const doc = sourceFrame?.contentDocument;
	doc?.documentElement.classList.toggle("expanded", maximized);
	doc?.body.style.setProperty("--editor-size", `${fontSize}px`);
	// Keep the selection and undo history in the same view on every reflow.
	void split;
	view.requestMeasure();
	if (!mobile)
		view.dispatch({
			effects:
				readingPosition ??
				EditorView.scrollIntoView(view.state.selection.main.head),
		});
});

async function initialize() {
	loadError = "";
	try {
		if (id) applyPost(await api<Post>(`/posts/${id}`));
		if (disposed) return;
		saved = current;
		try {
			lastBackup = localStorage.getItem(backupKey);
			if (lastBackup && lastBackup !== current) backup = JSON.parse(lastBackup);
		} catch {
			backupMessage = "浏览器未允许本地保存";
		}
		ready = true;
		await tick();
		if (disposed || !host) return;
		editor = createEditor(mountSource(host), post.body, {
			mobile,
			onChange: (value) => {
				post.body = value;
			},
			onFile: (file) => void receiveFile(file),
		});
		if (!mobile) {
			editor.dispatch({
				effects: StateEffect.appendConfig.of([
					highlightActiveLine(),
					highlightActiveLineGutter(),
					EditorView.updateListener.of(
						({ state, selectionSet, docChanged }) => {
							if (!selectionSet && !docChanged) return;
							readingPosition = undefined;
							const head = state.selection.main.head;
							const row = state.doc.lineAt(head);
							line = row.number;
							column = head - row.from + 1;
						},
					),
					EditorView.domEventHandlers({
						scroll: (_, view) => view.requestMeasure(rememberPosition),
					}),
					EditorView.scrollMargins.of(() => ({ top: 5, bottom: 8 })),
					tooltips({ position: "absolute" }),
				]),
			});
		}
	} catch (reason) {
		loadError = message(reason);
	}
}

function writeBackup() {
	if (!ready || backup) return;
	try {
		// Don't overwrite a different tab's edits or clear them on pagehide.
		if (localStorage.getItem(backupKey) !== lastBackup) {
			if (dirty) backupMessage = "其他标签页正在暂存，请手动保存或导出";
			return;
		}
		if (dirty) {
			localStorage.setItem(backupKey, current);
			lastBackup = current;
			backupMessage = "已暂存到本机";
		} else {
			if (lastBackup) localStorage.removeItem(backupKey);
			lastBackup = null;
			backupMessage = "";
		}
	} catch {
		backupMessage = "本机暂存失败，请导出文件";
	}
}

$effect(() => {
	// Coalesce editor and metadata changes. Also flush on pagehide and unmount.
	const snapshot = current;
	if (!ready || backup) return;
	if (snapshot !== saved) backupMessage = "未保存";
	const timer = window.setTimeout(writeBackup, 550);
	return () => clearTimeout(timer);
});

function resolveBackup(restore: boolean) {
	if (restore && backup) {
		applyPost({
			...backup,
			id: post.id,
			updated: post.updated,
			draft: post.draft,
		});
	}
	backup = null;
	writeBackup();
}

$effect(() => {
	if (!settings) return;
	const request = new AbortController();
	api<typeof seriesOptions>("/series", { signal: request.signal })
		.then((items) => {
			if (!request.signal.aborted) seriesOptions = items;
		})
		.catch(() => {
			if (!request.signal.aborted)
				toast("系列列表加载失败，仍可直接输入系列名", "error");
		});
	return () => request.abort();
});

// In the dial, leave the full writing width to the source. A maximized
// editor can show both panes. Keep a manual layout choice through resize.
$effect(() => {
	const module = shell?.closest(".watch-module");
	if (!module || mobile) return;
	const measure = () => {
		maximized = module.classList.contains("expanded");
	};
	measure();
	const observer = new MutationObserver(measure);
	observer.observe(module, { attributes: true, attributeFilter: ["class"] });
	return () => observer.disconnect();
});

onMount(() => {
	mobile = document.documentElement.dataset.device === "mobile";
	try {
		night = localStorage.getItem(themeKey) === "night";
		const px = Number(localStorage.getItem(sizeKey));
		if (Number.isInteger(px) && px >= 12 && px <= 28) chosenSize = px;
	} catch {
		// Start with the layout defaults.
	}
	void initialize();
	return () => {
		disposed = true;
		writeBackup();
		editor?.destroy();
	};
});

async function save(draft: boolean) {
	if (!ready || busy || backup) return;
	if (!post.title.trim()) {
		title?.focus();
		toast("请填写文章标题", "error");
		return;
	}
	if (new TextEncoder().encode(post.body).length > MAX_BODY) {
		toast("Markdown 正文不能超过 1 MiB", "error");
		return;
	}
	if (
		published &&
		draft &&
		!confirm("转为草稿后，访客将无法打开原文章。确认继续吗？")
	)
		return;
	busy = "正在保存…";
	const key = backupKey;
	const payload = {
		...JSON.parse(current),
		seriesOrder: post.seriesOrder ?? null,
		draft,
	};
	try {
		const data = await api<Post>(post.id ? `/posts/${post.id}` : "/posts", {
			method: post.id ? "PUT" : "POST",
			body: JSON.stringify(payload),
		});
		if (disposed) return;
		applyPost(data);
		saved = current;
		backupMessage = "";
		try {
			if (lastBackup && localStorage.getItem(key) === lastBackup)
				localStorage.removeItem(key);
			lastBackup = null;
		} catch {
			/* Storage is optional. */
		}
		onsaved(data);
		toast(draft ? "草稿已保存" : "文章已发布");
	} catch (reason) {
		toast(message(reason), "error");
	} finally {
		busy = "";
	}
}

function shortcut(event: KeyboardEvent) {
	if (!ready || busy || backup || picker || event.isComposing) return;
	if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
		if (shell?.querySelector("dialog[open]:not(.article-settings)")) return;
		event.preventDefault();
		if (event.view !== window) sound("confirm");
		if (settings) applySettings();
		void save(!published);
	}
}

async function receiveFile(file: File) {
	if (busy || !ready || backup) return;
	try {
		if (/\.(?:md|markdown)$/i.test(file.name)) {
			if (file.size > MAX_BODY + 64 * 1024)
				throw new Error("文件过大，请将正文控制在 1 MiB 以内。");
			busy = "正在导入…";
			const { post: incoming, ignored } = readMarkdown(
				file.name,
				await file.text(),
			);
			if (disposed) return;
			const notes = [];
			if (post.id || dirty) notes.push("导入将替换当前标题、正文和文章设置。");
			if (ignored.length)
				notes.push(`不支持的字段将被忽略：${ignored.join("、")}。`);
			if (notes.length && !confirm(`${notes.join("\n")}\n继续导入吗？`)) return;
			if (post.id) {
				incoming.id = post.id;
				incoming.slug = post.slug;
				incoming.updated = post.updated;
				incoming.draft = post.draft;
				incoming.published ||= post.published;
			}
			applyPost(incoming);
			await editSettings();
			toast("已导入 Markdown，请核对设置和图片路径");
			return;
		}
		const kind = file.type.startsWith("image/") ? "images" : "files";
		busy = "正在上传…";
		const form = new FormData();
		form.append("file", file);
		const media = await api<FileMedia>(`/media?kind=${kind}`, {
			method: "POST",
			body: form,
		});
		if (!disposed) insertMedia(media);
	} catch (reason) {
		toast(message(reason), "error");
	} finally {
		busy = "";
	}
}

function pick(kind: typeof picker) {
	picker = kind;
	dialog?.showModal();
}

function insertMedia(item: FileMedia) {
	if (picker === "cover") {
		if (settings) settings.data.image = item.url;
	} else if (editor) {
		editor.dispatch(editor.state.replaceSelection(item.markdown), {
			scrollIntoView: true,
		});
		editor.focus();
	}
	if (dialog?.open) dialog.close();
}

function complete() {
	if (!editor) return;
	editor.focus();
	startCompletion(editor);
}
</script>

<svelte:window bind:innerWidth={viewportWidth} onkeydown={shortcut} onpagehide={writeBackup}
	onkeydowncapture={sizeKeydown} onpointerdown={closeSize} onfocusin={closeSize} />

{#snippet publication()}
	{#if published}
		<a href={blogUrl(`/posts/${liveSlug}/`)} target="_blank" rel="noopener noreferrer">已发布<ExternalLink size={14}/></a>
	{:else if post.id}
		<span>草稿</span>
	{/if}
{/snippet}

{#snippet documentActions()}
	<div class="actions toolbar" inert={Boolean(busy || backup)}>
		<div class="row transfer">
			<input hidden bind:this={fileInput} type="file" accept=".md,.markdown" onchange={(event) => {
				const file = event.currentTarget.files?.[0];
				event.currentTarget.value = "";
				if (file) void receiveFile(file);
			}} />
			<button class="btn" aria-label="导入 .md" title="导入 Markdown" onclick={() => fileInput?.click()}><FileInput size={18}/></button>
			<button class="btn" aria-label="导出" title="导出 Markdown" onclick={() => downloadMarkdown(JSON.parse(current))}><Download size={18}/></button>
		</div>
		{#if !mobile}
			<small class="editor-keys"><kbd>/</kbd> 补全语法<span>粘贴或拖入图片</span><kbd>Ctrl+S</kbd> {published ? "更新发布" : "存草稿"}</small>
		{/if}
		<div class="row">
			<button class="btn" onclick={() => save(true)}><Save size={17}/>{published ? "转为草稿" : "存草稿"}</button>
			<button class="btn primary" onclick={() => save(false)}><Send size={17}/>{published ? "更新发布" : "发布文章"}</button>
		</div>
	</div>
{/snippet}

{#if loadError}
	<div class="panel row" role="alert">{loadError}<button class="btn" onclick={initialize}>重试</button></div>
{:else if !ready}
	<div class="empty" role="status">正在读取文章…</div>
{:else}
	<div class="ff-editor" class:night style:--editor-size={`${fontSize}px`} bind:this={shell}>
		{#if backup}
			<div class="panel toolbar recovery">
				<span>本机有未保存的《{backup.title || "未命名文章"}》{backup.updated !== post.updated ? "，服务器版本已更改，请核对后再保存。" : ""}</span>
				<div class="row">
					<button class="btn" onclick={() => resolveBackup(false)}>丢弃暂存</button>
					<button class="btn primary" onclick={() => resolveBackup(true)}>恢复编辑</button>
				</div>
			</div>
		{/if}
		{#if mobile}{@render documentActions()}{/if}
		<div class="panel paper" inert={Boolean(busy || backup)}>
			<div class="title-row">
				<div class="title-field">
					{#if !mobile}
						<FilePenLine size={28} strokeWidth={1.8}/>
						<small aria-hidden="true">// TITLE{#if post.id}<b>No.{String(post.id).padStart(3, "0")}</b>{/if}</small>
					{/if}
					<input class="article-title" aria-label="文章标题" bind:this={title} bind:value={post.title} placeholder="文章标题" maxlength={200}/>
					{#if !mobile && post.id}
						<div class="publication">{@render publication()}</div>
					{/if}
				</div>
				<button class="btn edit-settings" class:tune={!settings} aria-haspopup="dialog" onclick={editSettings}>
					<SlidersHorizontal size={17}/>文章设置
				</button>
			</div>
			<div class="writing-area" class:split>
				<div class="source-pane">
					<div class="tools">
						{#if !mobile}<b class="source-title">正文<small aria-hidden="true">MARKDOWN</small></b>{/if}
						<button title="语法补全 (Ctrl+Space)" aria-label="语法补全" onclick={complete}><Braces size={17}/>语法</button>
						<button title="插入图片" aria-label="插入图片" onclick={() => pick("images")}><Image size={17}/></button>
						<button title="插入附件" aria-label="插入附件" onclick={() => pick("files")}><Paperclip size={17}/></button>
						<span class="divider"></span>
						<button class="layout-toggle" aria-pressed={split} aria-label={mobile ? "对照" : "分栏"}
							title={split ? "仅编辑" : mobile ? "上下对照" : "分栏预览"} onclick={() => explicitSplit = !split}>
							{#if mobile}<Rows2 size={17}/>{:else}<Columns2 size={17}/>{/if}
						</button>
						<button class="type-toggle" aria-label="编辑器字号" aria-expanded={sizing} title="编辑器字号" bind:this={sizeButton} onclick={toggleSize}>
							<Type size={17}/><b>{fontSize}</b>
						</button>
						<button aria-label={themeLabel} title={themeLabel} onclick={changeTheme}>
							{#if night}<Sun size={17}/>{:else}<Moon size={17}/>{/if}
						</button>
						<span class="divider"></span>
						<button title="撤销" aria-label="撤销" onclick={() => editor && undo(editor)}><Undo2 size={17}/></button>
						<button title="重做" aria-label="重做" onclick={() => editor && redo(editor)}><Redo2 size={17}/></button>
					</div>
					{#if sizing}
						<div class="size-panel" role="group" aria-label="调整正文字号" bind:this={sizePanel}>
							<button type="button" aria-label="减小字号" disabled={fontSize <= 12} onclick={() => resizeText(fontSize - 1)}><Minus size={16}/></button>
							<input type="range" min="12" max="28" step="1" value={fontSize} aria-label="正文字号" aria-valuetext={`${fontSize} 像素`}
								oninput={(event) => resizeText(event.currentTarget.valueAsNumber)}/>
							<button type="button" aria-label="增大字号" disabled={fontSize >= 28} onclick={() => resizeText(fontSize + 1)}><Plus size={16}/></button>
							<output>{fontSize}px</output>
							<button type="button" aria-label="恢复默认字号" title="恢复默认字号" onclick={() => resizeText()}><RotateCcw size={16}/></button>
						</div>
					{/if}
					<div class="editor-host" bind:this={host}>
						{#if !mobile}
							<iframe title="Markdown 编辑器" bind:this={sourceFrame}></iframe>
						{/if}
					</div>
				</div>
				{#if split}
					<EditorPreview body={post.body} slug={post.slug} {assetRoot} source={editor?.scrollDOM} dark={night}/>
					{#if !mobile && !words}
						<div class="preview-empty">
							<svg viewBox="0 0 196 134" fill="none" stroke="currentColor" aria-hidden="true">
								<path d="M47 33H124L150 59V126H47Z" stroke-width="2" stroke-dasharray="3 3"/>
								<path d="M57 23H134L160 49V116H57Z" fill="currentColor" fill-opacity=".18" stroke-width="2"/>
								<path d="M67 13H144L170 39V106H67Z" class="page-front" stroke-width="2"/>
								<path d="M144 13V39H170" stroke-width="2"/>
								<path d="M83 33H129M83 80H152M83 91H119" stroke-width="4"/>
								<path d="M83 45H152V68H83Z" fill="currentColor" fill-opacity=".2" stroke="none"/>
								<path d="M94 53H103M94 60H114M119 60H135" stroke-width="2"/>
								<path class="md-mark" d="M18 41H77L88 52V83H18Z" stroke="none"/>
								<path d="M30 73V51L40 62L50 51V73M68 50V70M60 62L68 70L76 62" class="md-ink" stroke-width="4"/>
							</svg>
							<span>输入正文后，这里会实时显示排版效果。</span>
						</div>
					{/if}
				{/if}
			</div>
		</div>
		<div class="foot">
			<small role="status">
				{#if !dirty && post.id && !busy}<Check size={15}/>{/if}
				{busy || backupMessage || (post.id ? "已保存" : "新文章")}
			</small>
			{#if mobile}
				{#if post.id}<div class="state">{@render publication()}</div>{/if}
				<small>{words.toLocaleString()} 字符</small>
			{:else}
				<small class="document-count">
					<span>行 <b>{line}</b>　列 <b>{column}</b></span>
					<b>{words.toLocaleString()}</b> 字符
				</small>
			{/if}
		</div>
		{#if !mobile}{@render documentActions()}{/if}
		<dialog class="article-settings" bind:this={properties} aria-label="文章设置" onclose={() => settings = null}>
			{#if settings}
				{@const fields = settings}
				<header>
					<SlidersHorizontal size={21}/>
					<h2>文章设置</h2>
					{#if !mobile}<small aria-hidden="true">ARTICLE SETTINGS</small>{/if}
					<button class="btn" aria-label="关闭文章设置" onclick={() => properties?.close()}><X size={20}/></button>
				</header>
				<div class="post-meta">
					<label class="field full">摘要<textarea rows="2" bind:value={fields.data.description} placeholder="文章卡片与搜索结果中的简短描述"></textarea></label>
					<label class="field">文章路径<input bind:value={fields.data.slug} maxlength={180} placeholder="留空自动生成，如 infra/caddy"/></label>
					<label class="field">发布日期<input type="date" value={fields.data.published?.slice(0, 10) ?? ""} onchange={(event) => fields.data.published = event.currentTarget.value}/></label>
					<label class="field">分类<input bind:value={fields.data.category} placeholder="填写文章分类"/></label>
					<label class="field">标签<input bind:value={fields.tags} placeholder="用逗号分隔"/></label>
					<label class="field">系列<input bind:value={fields.data.series} list="post-series" placeholder="选择或输入新系列"/></label>
					<datalist id="post-series">
						{#each seriesOptions as item (item.id)}
							<option value={item.name}></option>
						{/each}
					</datalist>
					<label class="field">系列顺序<input type="number" step="1" bind:value={fields.data.seriesOrder}/></label>
					<div class="cover full">
						<label class="field">封面<input bind:value={fields.data.image} placeholder="图片路径、网址或 api"/></label>
						<button class="btn" aria-label="选择封面" title="选择封面" onclick={() => pick("cover")}><Image size={18}/></button>
					</div>
					<label class="pin full"><input type="checkbox" bind:checked={fields.data.pinned}/>置顶文章</label>
				</div>
				<footer>
					<button class="btn" onclick={() => properties?.close()}>取消</button>
					<button class="btn primary tune" onclick={applySettings}><Check size={17}/>完成设置</button>
				</footer>
			{/if}
		</dialog>
		<dialog class="media-picker" bind:this={dialog} onclose={() => { picker = null; }} aria-label="选择媒体">
			<div class="toolbar">
				<h3>{picker === "cover" ? "选择封面" : picker === "images" ? "插入图片" : "插入附件"}</h3>
				<button class="btn" aria-label="关闭媒体选择" onclick={() => dialog?.close()}><X size={19}/></button>
			</div>
			{#if picker}<Media mode={picker === "cover" ? "images" : picker} onPick={insertMedia}/>{/if}
		</dialog>
	</div>
{/if}
