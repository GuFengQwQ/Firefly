<script lang="ts">
import {
	Clipboard,
	Download,
	FileCode,
	FileText,
	Folder,
	FolderOpen,
	FolderPlus,
	ImagePlus,
	Link,
	Plus,
	Search,
	Trash2,
	Upload,
	X,
} from "lucide-svelte";
import { tick } from "svelte";
import { api, toast } from "./client";
import {
	type FileMedia,
	type MediaKind,
	type MediaListing,
	mediaAccept,
} from "./media-types";
import { blogUrl } from "./urls";

const {
	mode,
	initialFolder,
	onPick,
}: { mode: MediaKind; initialFolder?: string; onPick?: (item: FileMedia) => void } = $props();
const images = $derived(mode === "images");
const accept = $derived(
	images ? mediaAccept.images : `${mediaAccept.files},${mediaAccept.text}`,
);
let data = $state<MediaListing>({ folders: [], items: [], folder: "" });
let query = $state("");
const items = $derived(
	data.items.filter((item) =>
		item.name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase()),
	),
);
let listError = $state("");
let loading = $state(false);
let uploading = $state("");
let dragging = $state(false);
let progress = $state(0);
let uploadSize = $state(0);
let transfer: XMLHttpRequest | undefined;
let failures = $state<string[]>([]);
let createDialog: HTMLDialogElement;
let previewDialog: HTMLDialogElement;
let picker = $state<HTMLInputElement>();
let folderList: HTMLDivElement;
let name = $state("");
let error = $state("");
let saving = $state(false);
let selected = $state<FileMedia>();
let previewText = $state("");
let removing = $state(false);
let requestId = 0;

function formatBytes(bytes: number) {
	if (bytes < 1024) return `${bytes} B`;
	if (bytes < 1024 ** 2) return `${(bytes / 1024).toFixed(1)} KiB`;
	if (bytes >= 1024 ** 4) return `${(bytes / 1024 ** 4).toFixed(2)} TiB`;
	if (bytes >= 1024 ** 3) return `${(bytes / 1024 ** 3).toFixed(2)} GiB`;
	return `${(bytes / 1024 ** 2).toFixed(2)} MiB`;
}

function message(err: unknown) {
	return err instanceof Error ? err.message : "操作失败，请重试";
}

function path(kind: MediaKind, folder?: string) {
	return `/media?kind=${kind}${folder ? `&folder=${encodeURIComponent(folder)}` : ""}`;
}

async function load(kind: MediaKind, folder?: string) {
	const request = ++requestId;
	loading = true;
	listError = query = "";
	try {
		const next = await api<MediaListing>(path(kind, folder));
		if (request === requestId) data = next;
	} catch (err) {
		if (request === requestId) listError = message(err);
	} finally {
		if (request === requestId) loading = false;
	}
}

function chooseFolder(folder: string) {
	failures = [];
	void load(mode, folder);
}

$effect(() => {
	data = { folders: [], items: [], folder: "" };
	failures = [];
	void load(mode, initialFolder);
});

async function createFolder(event: SubmitEvent) {
	event.preventDefault();
	if (!name.trim() || saving) return;
	error = "";
	saving = true;
	try {
		const result = await api<{ folder: string }>("/media/folders", {
			method: "POST",
			body: JSON.stringify({ kind: mode, folder: name.trim() }),
		});
		createDialog.close();
		await load(mode, result.folder);
		await tick();
		if (folderList?.closest(".watch-module")) {
			folderList
				.querySelector('[aria-pressed="true"]')
				?.scrollIntoView({ block: "nearest", inline: "nearest" });
		}
	} catch (err) {
		error = message(err);
	} finally {
		saving = false;
	}
}

// XHR reports actual upload progress without materializing the File in JS.
function sendFile(endpoint: string, file: File) {
	return new Promise<void>((resolve, reject) => {
		const xhr = new XMLHttpRequest();
		transfer = xhr;
		xhr.open("POST", `/api/admin${endpoint}`);
		xhr.setRequestHeader("X-Firefly", "studio");
		xhr.responseType = "json";
		xhr.upload.onprogress = (event) => {
			if (event.lengthComputable) progress = event.loaded / event.total;
		};
		xhr.upload.onload = () => {
			progress = 1;
		};
		xhr.onabort = () => reject(new DOMException("上传已取消", "AbortError"));
		xhr.onerror = () => reject(new Error("连接中断，请检查网络后重试"));
		xhr.onload = () => {
			if (xhr.status === 201 && xhr.response?.id) return resolve();
			if (xhr.status === 401) window.dispatchEvent(new Event("studio:locked"));
			const fallback =
				xhr.status === 413
					? "代理拒绝了文件，请检查代理的请求大小设置"
					: `上传失败 (${xhr.status})`;
			reject(new Error(xhr.response?.error || fallback));
		};
		const body = new FormData();
		body.append("file", file);
		xhr.send(body);
	});
}

async function upload(files: File[]) {
	dragging = false;
	if (!files.length || uploading || loading || !data.folder) return;
	const kind = mode;
	const folder = data.folder;
	failures = [];
	let succeeded = 0;
	let cancelled = false;
	for (const [index, file] of files.entries()) {
		uploading = `${index + 1} / ${files.length}  ${file.name}`;
		progress = 0;
		uploadSize = file.size;
		try {
			await sendFile(path(kind, folder), file);
			succeeded++;
		} catch (err) {
			if (err instanceof DOMException && err.name === "AbortError") {
				cancelled = true;
				break;
			}
			failures.push(`${file.name} · ${message(err)}`);
			if (transfer?.status === 401) break;
		} finally {
			transfer = undefined;
		}
	}
	uploading = "";
	if (cancelled)
		toast(
			succeeded
				? `已取消后续上传，保留已完成的 ${succeeded} 个文件`
				: "已取消上传",
		);
	else if (succeeded)
		toast(`已上传 ${succeeded} 个文件到 ${folder}`, "success");
	if (succeeded && mode === kind) await load(mode, folder);
}

async function copy(item: FileMedia, markdown: boolean) {
	const text = markdown ? item.markdown : blogUrl(item.url);
	try {
		await navigator.clipboard.writeText(text);
		toast(markdown ? "已复制 Markdown" : "已复制链接", "success");
	} catch {
		window.prompt("复制以下内容", text);
	}
}

async function preview(item: FileMedia) {
	selected = item;
	error = previewText = "";
	removing = false;
	previewDialog.showModal();
	if (
		item.kind !== "files" ||
		!mediaAccept.text
			.split(",")
			.includes(item.name.slice(item.name.lastIndexOf(".")).toLowerCase())
	)
		return;
	previewText = "读取中…";
	try {
		const result = await api<{ text: string; truncated: boolean }>(
			`/media/${item.id}/preview`,
		);
		if (selected?.id === item.id)
			previewText =
				result.text + (result.truncated ? "\n\n… 仅显示前 32 KiB" : "");
	} catch (err) {
		if (selected?.id === item.id) previewText = message(err);
	}
}

async function remove(item: FileMedia) {
	if (saving || item.readonly) return;
	saving = true;
	error = "";
	try {
		await api(`/media/${item.id}`, { method: "DELETE" });
		previewDialog.close();
		toast(`已删除 ${item.name}`, "success");
		await load(mode, data.folder);
	} catch (err) {
		error = message(err);
	} finally {
		saving = false;
	}
}
</script>

<div class="library" class:picker={!!onPick}>
	<nav class="folders panel" class:many={data.folders.length > 3} aria-label="媒体文件夹">
		<div class="toolbar">
			<strong>文件夹 · {data.folders.length}</strong>
			<button type="button" class="btn" disabled={!!uploading} title="新建文件夹" aria-label="新建文件夹"
				onclick={() => { name = error = ""; createDialog.showModal(); }}>
				<FolderPlus size={18} />
			</button>
		</div>
		{#if data.folders.length > 3}
			<label class="folder-picker">
				<FolderOpen size={18} />
				<span>{data.folders.length} 个文件夹</span>
				<select aria-label="选择文件夹" value={data.folder} disabled={!!uploading}
					onchange={(event) => chooseFolder(event.currentTarget.value)}>
					{#each data.folders as folder (folder.name)}
						<option value={folder.name}>{folder.name} · {folder.count}</option>
					{/each}
				</select>
			</label>
		{/if}
		<div class="folder-links" bind:this={folderList}>
			{#each data.folders as folder (folder.name)}
				{@const active = folder.name === data.folder}
				<button type="button" class="folder" title={folder.name} aria-pressed={active} disabled={!!uploading}
					onclick={() => chooseFolder(folder.name)}>
					{#if active}<FolderOpen size={18} />{:else}<Folder size={18} />{/if}
					<span>{folder.name}</span>
					<small>{folder.count}</small>
				</button>
			{/each}
		</div>
	</nav>
	<section class="stack contents" aria-label={images ? "图片列表" : "文件列表"}>
		{#if listError}
			<div class="panel stack" role="alert">
				{listError}
				<button type="button" class="btn" onclick={() => load(mode)}>重试</button>
			</div>
		{:else if loading || !data.folder}
			<p class="empty">正在读取文件夹…</p>
		{:else}
			<div class="toolbar">
				<h2 title={data.folder}>{data.folder} <small class="muted">· {data.items.length} {images ? "张" : "个文件"}</small></h2>
				<label class="search">
					<Search size={16} />
					<input type="search" bind:value={query} placeholder="搜索当前文件夹" aria-label="搜索当前文件夹" />
				</label>
			</div>
			<input hidden type="file" {accept} multiple bind:this={picker}
				onchange={(e) => { void upload(Array.from(e.currentTarget.files ?? [])); e.currentTarget.value = ""; }} />
			{#if uploading}
				<div class="transfer panel">
					<strong title={uploading}>{uploading}</strong>
					<small class="muted">
						{#if progress === 1}
							{images ? "正在处理图片…" : "正在保存文件…"}
						{:else}
							{Math.floor(progress * 100)}% · {formatBytes(Math.floor(progress * uploadSize))} / {formatBytes(uploadSize)}
						{/if}
					</small>
					<progress aria-label="当前文件上传进度" value={progress} max="1"></progress>
					<button type="button" class="btn danger" onclick={() => transfer?.abort()}>取消上传</button>
				</div>
			{:else}
				<button type="button" class="upload" class:dragging
					ondragover={(e) => { e.preventDefault(); dragging = true; }}
					ondragleave={() => { dragging = false; }}
					ondrop={(e) => { e.preventDefault(); void upload(Array.from(e.dataTransfer?.files ?? [])); }}
					onclick={() => picker?.click()}>
					{#if images}<ImagePlus size={25} />{:else}<Upload size={25} />{/if}
					<strong>{images ? "上传图片" : "上传文件"}</strong>
					<small>
						<span class="desktop-hint">可拖入多个文件 · </span>
						<span class="limit">{images ? "所有帧合计 ≤ 5000 万像素，自动转为 WebP" : "支持代码、文档、压缩包等"}{#if data.availableBytes != null} · 可用 {formatBytes(data.availableBytes)}{/if}</span>
						<span>上传后持链接即可访问</span>
					</small>
				</button>
			{/if}
			{#if failures.length}<div class="errors" role="alert">{failures.join("\n")}</div>{/if}
			{#if items.length}
				<div class="grid" class:files={!images}>
					{#each items as item (item.id)}
						<article class="asset panel">
							<button type="button" class="open" aria-label={"预览 " + item.name} onclick={() => preview(item)}>
								{#if item.thumb}
									<img src={item.thumb} loading="lazy" alt={item.name} />
								{:else}
									<FileText size={30} />
								{/if}
								<span class="meta">
									<strong title={item.name}>{item.name}</strong>
									<small class="muted">{formatBytes(item.size)}
										{#if item.width} · {item.width} × {item.height}{/if}
										{#if item.readonly} · 仓库只读{/if}
									</small>
								</span>
							</button>
							<div class="media-actions">
								{#if onPick}
									<button type="button" class="btn primary" onclick={() => onPick(item)}><Plus size={16} />选择</button>
								{:else}
									<button type="button" class="btn" onclick={() => copy(item, true)} aria-label={"复制 Markdown · " + item.name}>
										<Clipboard size={16} />Markdown
									</button>
									<button type="button" class="btn" title="复制链接" aria-label={"复制链接 · " + item.name} onclick={() => copy(item, false)}>
										<Link size={16} />
									</button>
									{#if !item.readonly}
										<button type="button" class="btn danger" title="删除" aria-label={"删除 " + item.name}
											onclick={() => { void preview(item); removing = true; }}>
											<Trash2 size={16} />
										</button>
									{/if}
								{/if}
							</div>
						</article>
					{/each}
				</div>
			{:else}
				<p class="empty">{query ? "未找到匹配的文件" : "此文件夹还没有内容"}</p>
			{/if}
		{/if}
	</section>
</div>

<dialog class="media-dialog create silver" bind:this={createDialog} aria-labelledby="folder-label">
	<form class="stack" onsubmit={createFolder}>
		<h2 id="folder-label">{images ? "新建图片文件夹" : "新建附件文件夹"}</h2>
		<label class="field">文件夹名称
			<input required maxlength="40" bind:value={name} placeholder={images ? "如 文章配图" : "如 竞赛代码"} />
		</label>
		{#if error}<p class="errors" role="alert">{error}</p>{/if}
		<div class="media-actions">
			<button type="button" class="btn" onclick={() => createDialog.close()}>取消</button>
			<button type="submit" class="btn primary" disabled={!name.trim() || saving}>创建</button>
		</div>
	</form>
</dialog>

<dialog class="media-dialog silver" bind:this={previewDialog} aria-label="文件预览">
	{#if selected}
		{@const item = selected}
		<div class="stack">
			<div class="toolbar">
				<h2>{item.name}</h2>
				<button type="button" class="btn" aria-label="关闭预览" onclick={() => previewDialog.close()}><X size={18} /></button>
			</div>
			{#if removing}
				<p>删除后，引用它的文章将无法显示或下载该文件。此操作无法撤销。</p>
				<div class="media-actions">
					<button type="button" class="btn" onclick={() => previewDialog.close()}>取消</button>
					<button type="button" class="btn danger" disabled={saving} onclick={() => remove(item)}>确认删除</button>
				</div>
			{:else}
				{#if item.kind === "images"}
					<img class="full" src={item.url} alt={item.name} />
				{:else if previewText}
					<pre>{previewText}</pre>
				{:else}
					<p class="muted"><FileCode size={32} /> 此格式请下载后查看。</p>
				{/if}
				<small class="muted">
					{item.folder} / {#if item.width}{item.width} × {item.height} · WebP · {/if}
					{#if item.originalSize !== item.size}{formatBytes(item.originalSize)} → {/if}{formatBytes(item.size)}
				</small>
				<div class="media-actions">
					<a class="btn" href={item.url} download><Download size={16} />下载</a>
					<button type="button" class="btn" onclick={() => copy(item, false)}>复制链接</button>
					{#if onPick}
						<button type="button" class="btn primary" onclick={() => { previewDialog.close(); onPick(item); }}>选择</button>
					{:else}
						<button type="button" class="btn primary" onclick={() => copy(item, true)}>复制 Markdown</button>
					{/if}
				</div>
			{/if}
			{#if error}<p class="errors" role="alert">{error}</p>{/if}
		</div>
	{/if}
</dialog>

<style>
	.library {
		display: grid;
		grid-template-columns: minmax(165px, 19%) minmax(0, 1fr);
		align-items: start;
		gap: 20px;
	}
	.folders { padding: 12px; min-width: 0; }
	.folders .toolbar { margin-bottom: 10px; padding-left: 8px; }
	.folder-links { display: grid; gap: 4px; max-height: 65dvh; overflow: auto; }
	.folder-picker {
		display: none;
		align-items: center;
		flex: 1;
		min-width: 0;
		gap: 8px;
		font-size: 13px;
		white-space: nowrap;
	}
	.folder-picker select { flex: 1; min-width: 0; }
	.folder, .upload, .open {
		color: var(--ink);
		border: none;
		cursor: pointer;
		background: transparent;
		font: inherit;
		text-align: left;
		min-width: 0;
	}
	.folder {
		display: flex;
		align-items: center;
		gap: 9px;
		padding: 12px;
		border-radius: var(--radius);
	}
	.folder span { overflow-wrap: anywhere; text-align: left; flex: 1; }
	.folder small { font-variant-numeric: tabular-nums; }
	.folder:hover, .open:hover { background: var(--soft); }
	.folder[aria-pressed="true"] { background: var(--accent); color: var(--on-accent); font-weight: 700; }
	.contents { min-width: 0; }
	.toolbar h2 { overflow-wrap: anywhere; font-size: 1.1rem; margin: 0; }
	.search { position: relative; display: flex; align-items: center; color: var(--muted); max-width: 100%; }
	.search :global(svg) { position: absolute; left: 14px; }
	.search input { width: 100%; padding-left: 38px; }
	.upload {
		display: flex;
		gap: 10px;
		align-items: center;
		justify-content: center;
		flex-wrap: wrap;
		width: 100%;
		min-height: 98px;
		padding: 16px;
		border: 1px dashed var(--line);
		border-radius: var(--radius);
		background: var(--panel);
	}
	.upload > :global(*) { pointer-events: none; }
	.upload strong { overflow-wrap: anywhere; }
	.upload :global(svg) { color: var(--accent); }
	.upload small { color: var(--muted); }
	.upload small span:last-child::before { content: " · "; }
	.upload:hover, .upload.dragging { border-color: var(--accent); background: var(--soft); }
	.transfer {
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		gap: 5px 12px;
		align-items: center;
	}
	.transfer strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.transfer small { font-variant-numeric: tabular-nums; }
	.transfer progress { width: 100%; height: 9px; accent-color: var(--accent); }
	.transfer button { grid-column: 2; grid-row: 1 / 4; }
	.errors { color: var(--danger); white-space: pre-wrap; overflow-wrap: anywhere; }
	.grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(min(234px, 100%), 1fr)); gap: 14px; }
	.asset { overflow: hidden; padding: 0; display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
	.open { display: grid; width: 100%; padding: 0; }
	.open img { width: 100%; aspect-ratio: 16 / 10; object-fit: contain; background: var(--soft); }
	.meta { display: grid; gap: 5px; min-width: 0; padding: 14px; }
	.meta strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.media-actions { display: flex; flex-wrap: wrap; gap: 6px; justify-content: end; }
	.asset .media-actions { padding: 0 14px 14px; }
	.asset .media-actions button { padding-inline: 10px; }
	.asset .media-actions button:first-child { flex: 1; }
	.grid.files { grid-template-columns: 1fr; gap: 8px; }
	.files .asset { flex-direction: row; align-items: center; flex-wrap: wrap; }
	.files .open { grid-template-columns: auto 1fr; align-items: center; flex: 1 1 190px; padding-left: 14px; }
	.files .media-actions { padding: 8px 14px; }
	.media-dialog { width: min(90vw, 760px); border: 1px solid var(--line); background: var(--bg); color: var(--ink); padding: 22px; border-radius: var(--radius); }
	.media-dialog.create { width: min(90vw, 420px); }
	.media-dialog::backdrop { background: rgb(0 0 0 / 62%); backdrop-filter: blur(5px); }
	.full { width: 100%; max-height: 56dvh; object-fit: contain; }
	pre { font-size: 0.9rem; padding: 16px; overflow: auto; max-height: 50dvh; background: var(--soft); }
	.picker, :global(html[data-device="mobile"]) .library { grid-template-columns: minmax(0, 1fr); gap: 12px; }
	.picker .folders, :global(html[data-device="mobile"]) .folders { display: flex; align-items: center; gap: 8px; padding: 0; border: 0; background: none; }
	.picker .folders .toolbar, :global(html[data-device="mobile"]) .folders .toolbar { margin: 0; padding: 0; }
	.picker .folders strong, :global(html[data-device="mobile"]) .folders strong, :global(html[data-device="mobile"]) .desktop-hint { display: none; }
	.picker .folder-links, :global(html[data-device="mobile"]) .folder-links { display: flex; overflow-x: auto; }
	:global(html[data-device="mobile"]) .folders.many .folder-links { display: none; }
	:global(html[data-device="mobile"]) .folder-picker { display: flex; }
	:global(html[data-device="mobile"]) .folder-picker :global(svg) { display: none; }
	.picker .folder, :global(html[data-device="mobile"]) .folder { flex: none; white-space: nowrap; border: 1px solid var(--line); }
	:global(html[data-device="mobile"]) .folder { border-radius: 16px; }
	:global(html[data-device="mobile"]) .folder[aria-pressed="true"] { border-radius: 32px; }
	:global(html[data-device="mobile"]) .search { width: 100%; }
	:global(html[data-device="mobile"]) .upload { flex-direction: column; border: none; background: var(--soft); text-align: center; }
	:global(html[data-device="mobile"]) .upload small span:last-child { display: block; margin-top: 5px; }
	:global(html[data-device="mobile"]) .upload small span:last-child::before { content: none; }
	:global(html[data-device="mobile"]) .asset.panel { padding: 0; }
	:global(html[data-device="mobile"]) .asset .media-actions button { min-height: 46px; min-width: 46px; }
	:global(html[data-device="mobile"]) .files .media-actions { flex: auto; padding-top: 0; padding-bottom: 14px; }

	/* Desktop uses the space available inside the dial or picker, independent
	   of the browser's viewport and of the separate mobile layout. */
	:global(.watch-module) {
		.library {
			container: media-library / inline-size;
			width: 100%;
			grid-template-columns: auto minmax(0, 1fr);
			gap: 5px;
		}
		.library .folders,
		.library .contents { grid-column: 1 / -1; }
		.library .folders.panel {
			display: flex;
			gap: 4px;
			align-items: center;
			padding: 0;
			background: transparent;
			border: 0;
			box-shadow: none;
		}
		.library .folders .toolbar { margin: 0; padding: 0; order: 1; }
		.library .folders.many .folder-links { display: none; }
		.library .folder-picker {
			display: flex;
			color: #171815;
			background: var(--silver);
			clip-path: var(--notch);
			min-height: 35px;
			padding: 3px 10px;
			font-weight: 650;
		}
		.library .folder-picker select { min-height: 28px; padding-block: 3px; color: var(--accent); }
		.folders .toolbar strong { display: none; }
		.folders .toolbar .btn { width: 36px; min-height: 35px; padding: 0; }
		.library .folder-links {
			display: flex;
			flex: 1;
			min-width: 0;
			gap: 4px;
			overflow: auto;
			scrollbar-width: thin;
			scrollbar-color: var(--accent) #222;
		}
		.library .folder {
			flex: 1 0 auto;
			gap: 7px;
			max-width: 100%;
			padding: 6px 10px;
			min-height: 35px;
			background: var(--silver);
			clip-path: var(--notch);
			border: 0;
			color: #171815;
			font-size: 14px;
			font-weight: 650;
		}
		.folder span,
		.contents .toolbar h2 {
			overflow: hidden;
			text-overflow: ellipsis;
			white-space: nowrap;
		}
		.folder small {
			background: #191919;
			color: #fff;
			font: 700 12px/1.4 Consolas, monospace;
			padding: 1px 6px;
		}
		.library .folder[aria-pressed="true"] {
			background: linear-gradient(#fff080, var(--accent) 65%, #efc643);
		}
		.folder[aria-pressed="true"] small { color: var(--accent); }
		.library .folder:hover,
		.library .folder:focus-visible { background: #fff7c6; box-shadow: inset 0 -3px var(--accent); }
		.library .contents { gap: 5px; }
		.contents > .toolbar {
			flex-wrap: nowrap;
			padding: 3px 4px 3px 10px;
			background: #141414dc;
			border-left: 3px solid var(--accent);
			color: #fff;
		}
		.contents .toolbar h2 { font-size: 15px; }
		.contents .toolbar small { color: #ccc; font-size: 12px; font-weight: 500; }
		.contents .search { width: 38%; min-width: min(145px, 50%); color: #ddd; }
		.contents .search :global(svg) { left: 8px; }
		.contents .search input[type=search] {
			height: 28px;
			min-height: 28px;
			background: #333;
			color: white;
			padding: 1px 8px 1px 30px;
			border: 1px solid #ffffff30;
			font-size: 13px;
		}
		.search input::placeholder { color: #ddd; }
		.contents .upload {
			display: grid;
			grid-template-columns: auto auto minmax(0, 1fr);
			padding: 5px 10px;
			gap: 8px;
			min-height: 40px;
			background: var(--silver);
			clip-path: var(--notch);
			border: none;
			border-radius: 2px;
			color: #181818;
		}
		.contents .upload :global(svg) { width: 20px; color: currentColor; }
		.contents .upload strong { white-space: nowrap; font-size: 14px; }
		.contents .upload small {
			display: flex;
			flex-wrap: wrap;
			border-left: 1px solid #0004;
			padding-left: 9px;
			color: #383836;
			font-size: 12px;
			line-height: 1.35;
		}
		.upload .limit { order: -1; flex: 0 0 100%; }
		.upload .desktop-hint { white-space: pre; }
		.upload small span:last-child::before { content: none; }
		.contents .upload:hover,
		.contents .upload.dragging { background: var(--accent); }
		.contents .transfer.panel { padding: 6px 11px; gap: 2px 12px; clip-path: var(--notch); }
		.transfer progress { accent-color: #171817; }
		.library .grid { grid-template-columns: minmax(0, 1fr); gap: 4px; }
		.grid .asset.panel {
			display: flex;
			flex-flow: row nowrap;
			align-items: center;
			padding: 0;
			min-height: 55px;
			clip-path: var(--notch);
			border: none;
			border-radius: 2px;
			transition: box-shadow .15s;
		}
		.grid .asset.panel:hover,
		.grid .asset.panel:focus-within {
			box-shadow: inset 3px 0 var(--accent), inset 0 0 0 2px var(--accent);
		}
		.grid .open {
			flex: 1;
			grid-template-columns: auto minmax(0, 1fr);
			align-items: center;
			padding: 4px 0 4px 5px;
		}
		.grid .open img {
			width: 74px;
			height: 46px;
			background: #252524;
		}
		.grid .open :global(svg) { margin-inline: 6px 0; }
		.grid .meta {
			gap: 2px;
			padding: 7px 10px 2px;
			background: var(--bar-mark) left 10px top 1px / 46px 3px no-repeat;
		}
		.grid .meta strong { font-size: 14px; }
		.grid .meta small { font-size: 12px; }
		.grid .asset .media-actions { flex: none; gap: 4px; padding: 0 8px 0 0; }
		.asset .media-actions .btn {
			padding: 4px 7px;
			background: #20201f;
			color: #fff;
			border: 0;
			border-radius: 2px;
			min-height: 30px;
		}
		.asset .media-actions .danger { background: #472824; color: #ffd1c7; }
		.asset .media-actions .btn:is(.primary, :hover, :focus-visible) {
			background: var(--accent);
			color: #141414;
		}
		.contents .empty {
			padding: 24px 12px;
			background: #141414aa;
			color: #ecece8;
			border-block: 1px solid #fff3;
		}
		.media-dialog.silver {
			border: 4px solid #181919;
			box-shadow: 0 -3px var(--accent), 0 14px 64px #0008;
			padding: 18px;
		}
		.media-dialog .stack { gap: 14px; }
		.media-dialog pre { background: #171817; color: #fff; }
		.media-dialog .full { background: #252524; }
		@container media-library (min-width: 720px) {
			.library .folders.panel {
				grid-column: 1;
				width: clamp(168px, 20cqw, 245px);
				margin-right: 8px;
				flex-direction: column;
				align-items: stretch;
			}
			.library .folders .toolbar {
				order: 0;
				padding-left: 12px;
				margin-bottom: 3px;
				min-height: 40px;
				color: white;
				background: #121212;
			}
			.folders .toolbar strong { display: block; }
			.library .folder-picker { display: none; }
			.library .folder-links, .library .folders.many .folder-links { display: flex; flex: auto; flex-direction: column; max-height: 80dvh; }
			.library .folder { min-height: 46px; }
			.library .contents { grid-column: 2; gap: 8px; }
			.contents > .toolbar { min-height: 40px; }
			.contents .toolbar h2 { font-size: 17px; }
			.contents .search { max-width: 275px; }
			.contents .upload { min-height: 56px; gap: 12px; padding: 10px 18px; }
			.contents .upload small { font-size: 13px; padding-left: 14px; }
			.upload .limit { order: 0; flex: 0 1 auto; }
			.upload small span:last-child::before { content: " · "; white-space: pre; }
			.library .grid:not(.files) {
				grid-template-columns: repeat(auto-fill, minmax(235px, 1fr));
				gap: 10px;
			}
			.grid:not(.files) .asset.panel { flex-direction: column; align-items: stretch; }
			.grid:not(.files) .open { grid-template-columns: minmax(0, 1fr); padding: 5px; }
			.grid:not(.files) .open img { width: 100%; height: auto; aspect-ratio: 16 / 9; }
			.grid:not(.files) .meta { padding: 9px 6px 6px; background: none; }
			.grid:not(.files) .asset .media-actions { padding: 0 10px 10px; }
		}
	}
</style>
