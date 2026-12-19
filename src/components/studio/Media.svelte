<script lang="ts">
import {
	ArrowUp,
	ArrowUpRight,
	Check,
	ChevronDown,
	Clipboard,
	Download,
	Ellipsis,
	FileArchive,
	FileAudio,
	FileCode,
	FileText,
	FileVideo,
	Folder,
	FolderOpen,
	FolderPlus,
	FolderSymlink,
	HardDrive,
	ImagePlus,
	Link,
	Pencil,
	Plus,
	Search,
	Trash2,
	Upload,
	X,
} from "lucide-svelte";
import { tick } from "svelte";
import ArtViewer from "./ArtViewer.svelte";
import { api, toast } from "./client";
import {
	type FileMedia,
	type MediaKind,
	type MediaListing,
	type ProjectListing,
	artworkFolders,
	mediaAccept,
} from "./media-types";
import { blogOrigin, blogUrl, consoleOrigin } from "./urls";
import "./media-wiki.css";

const mobile = document.documentElement.dataset.device === "mobile";
const {
	mode,
	initialFolder,
	onPick,
	selection,
}: {
	mode: MediaKind;
	initialFolder?: string;
	onPick?: (item: FileMedia) => void;
	selection?: (url: string) => number | undefined;
} = $props();
let library = $state<MediaKind>("images");
const images = $derived(library === "images");
const accept = $derived(
	images ? mediaAccept.images : `${mediaAccept.files},${mediaAccept.text}`,
);
let data = $state<MediaListing>({ folders: [], items: [], folder: "" });
let project = $state.raw<ProjectListing>();
let shortcuts = $state<string[]>([]);
let shortcutError = $state("");
const isRoot = $derived(project?.path === "");
const rootPath = $derived(project?.path ?? (data.folder ? `uploads/${library}/${data.folder}` : ""));
const trail = $derived(rootPath ? rootPath.split("/") : []);
const currentName = $derived(trail.at(-1) ?? (isRoot ? "项目根目录" : ""));
const other = $derived(images ? "files" : "images");
const activeMedia = $derived(project?.items ?? data.items);
let query = $state("");
function matches(name: string) {
	return name.toLocaleLowerCase().includes(query.trim().toLocaleLowerCase());
}
const items = $derived(activeMedia.filter((item) => matches(item.name)));
const children = $derived(
	(project ? project.folders : data.folders.flatMap(({name}) => {
		if (!name.startsWith(data.folder + "/")) return [];
		const child = name.slice(data.folder.length + 1);
		return child.includes("/") ? [] : [child];
	})).filter(matches),
);
const mounts = $derived(project?.path === "uploads" ? ([library, other] as MediaKind[]).filter(k =>
	(!onPick || k === mode) && matches(k === "images" ? "images 图片库" : "files 自定义文件")) : []);
let pathBar = $state<HTMLDivElement>();
let pathWidth = $state(0);
let clippedStart = $state(false);
let clippedEnd = $state(false);

function updatePathEdges() {
	if (!pathBar) return;
	const { scrollLeft, scrollWidth, clientWidth } = pathBar;
	clippedStart = scrollLeft > 1;
	clippedEnd = scrollWidth - clientWidth - scrollLeft > 1;
}

// Reveal the current folder after navigation or resizing the dial. The rest
// of the path remains scrollable without moving the grid or the folder list.
$effect(() => {
	if (!pathBar || !pathWidth) return;
	pathBar.scrollLeft = rootPath ? pathBar.scrollWidth : 0;
	updatePathEdges();
});
let viewer = $state.raw<{ files: FileMedia[]; index: number }>();
let parent = $state("");
let publishDialog: HTMLDialogElement;
let publishItem = $state<FileMedia>();
let publishTarget = $state("");
let publishFolders = $state<string[]>([]);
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
let navigation: HTMLElement;
let folderButton = $state<HTMLButtonElement>();
let folderOpen = $state(false);
let fileList = $state<HTMLDivElement>();
let name = $state("");
let error = $state("");
let saving = $state(false);
let selected = $state<FileMedia>();
let previewText = $state("");
let removing = $state(false);
type Reference = { label: string; url?: string };
let references = $state.raw<Reference[]>();
let referenceError = $state("");
let referenceRequest = 0;
let requestId = 0;
let menuId = $state("");
let menuButton: HTMLButtonElement | undefined;
let menu = $state<HTMLDivElement>();
let editDialog: HTMLDialogElement;
let editItem = $state<FileMedia>();
let editing = $state<"重命名" | "移动">("重命名");
let fileName = $state("");
let destination = $state("");
const destinations = $derived(data.folders.filter(f => f.name !== data.folder));
const nextName = $derived.by(() => {
	const value = fileName.trim();
	if (!value || !editItem || value.includes(".")) return value;
	return value + editItem.name.slice(editItem.name.lastIndexOf("."));
});
const numbering = $derived(
	images && !project && (data.folder === "desktop" || data.folder === "mobile"),
);

function gigabytes(bytes: number) {
	return (bytes / 1024 ** 3).toLocaleString("en-US", {
		maximumFractionDigits: 1,
		useGrouping: false,
	}) + "G";
}

function fileIcon(name: string) {
	if (/\.(zip|rar|7z|tar|gz|xz|bz2)$/i.test(name)) return FileArchive;
	if (/\.(mp4|webm|mov)$/i.test(name)) return FileVideo;
	if (/\.(mp3|wav|ogg|flac)$/i.test(name)) return FileAudio;
	if (/\.(c|cpp|cc|h|hpp|py|rs|go|java|js|ts|sh|json|yml|yaml|toml|xml|css|diff|patch)$/i.test(name)) return FileCode;
	return FileText;
}

// Keep this disclosure on the same transformed plane as the watch.
async function toggleFolders(open: boolean) {
	folderOpen = open;
	await tick();
	if (open) {
		const active = folderList.querySelector<HTMLButtonElement>('[aria-pressed="true"]');
		active?.focus({ preventScroll: true });
		active?.scrollIntoView({ block: "nearest" });
	} else {
		folderButton?.focus({ preventScroll: true });
	}
}

function dismissMenus(event: Event) {
	if (!(event.target instanceof Node)) return;
	if (menuId && !menu?.contains(event.target) && !menuButton?.contains(event.target))
		closeMenu();
	if (!folderOpen) return;
	if (!navigation.contains(event.target) && !folderButton?.contains(event.target))
		folderOpen = false;
}

function closeMenu(restoreFocus = false) {
	menuId = "";
	if (restoreFocus) menuButton?.focus({ preventScroll: true });
	menuButton = undefined;
}

async function openMenu(item: FileMedia, button: HTMLButtonElement, last = false) {
	if (menuId === item.id) return closeMenu(true);
	menuButton = button;
	menuId = item.id;
	await tick();
	if (!menu) return;
	const buttons = menu.querySelectorAll("button");
	buttons[last ? buttons.length - 1 : 0]?.focus({ preventScroll: true });
	menu.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function menuKey(event: KeyboardEvent) {
	if (menuId && menu) {
		if (event.key === "Tab" || event.key === "Escape") {
			if (event.key === "Escape") event.preventDefault();
			closeMenu(true);
			return;
		}
		const actions = [...menu.querySelectorAll("button")];
		const active = actions.indexOf(document.activeElement as HTMLButtonElement);
		let next: number;
		switch (event.key) {
			case "Home": next = 0; break;
			case "End": next = actions.length - 1; break;
			case "ArrowUp": case "ArrowLeft": next = active - 1; break;
			case "ArrowDown": case "ArrowRight": next = (active + 1) % actions.length; break;
			default: return;
		}
		event.preventDefault();
		actions.at(next)?.focus();
		return;
	}
	if (!folderOpen) return;
	if (event.key === "Escape") {
		event.preventDefault();
		void toggleFolders(false);
	} else if (event.key === "ArrowUp" || event.key === "ArrowDown") {
		event.preventDefault();
		const buttons = [...folderList.querySelectorAll("button")];
		const next = buttons.indexOf(document.activeElement as HTMLButtonElement) + (event.key === "ArrowUp" ? -1 : 1);
		buttons.at(next % buttons.length)?.focus();
	}
}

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
	closeMenu();
	const request = ++requestId;
	loading = true;
	listError = query = "";
	try {
		const next = await api<MediaListing>(path(kind, folder));
		if (request === requestId) {
			data = next;
			library = kind;
			project = undefined;
		}
	} catch (err) {
		if (request === requestId) listError = message(err);
	} finally {
		if (request === requestId) loading = false;
	}
}

function chooseFolder(folder?: string, kind = library) {
	if (folderOpen) void toggleFolders(false);
	failures = [];
	void load(kind, folder);
}

async function browse(dir: string) {
	closeMenu();
	if (folderOpen) void toggleFolders(false);
	const request = ++requestId;
	loading = true;
	failures = [];
	listError = query = "";
	try {
		let result: ProjectListing;
		if (dir === "uploads") {
			result = {path: dir, folders: [], items: []};
		} else if (dir === "uploads/images" || dir === "uploads/files") {
			const kind = dir === "uploads/images" ? "images" : "files";
			const next = await api<MediaListing>(path(kind));
			if (request !== requestId) return;
			data = next;
			library = kind;
			result = {path: dir, folders: next.folders.map(f=>f.name).filter(n=>!n.includes("/")), items: []};
		} else {
			result = await api<ProjectListing>("/media/project?path=" + encodeURIComponent(dir));
			if (!dir) result.folders.unshift("uploads");
		}
		if (request === requestId) project = result;
	} catch (err) {
		if (request === requestId) listError = message(err);
	} finally {
		if (request === requestId) loading = false;
	}
}

function openAncestor(depth: number) {
	// uploads/<kind> is a virtual mount. Only folders below it are writable.
	if (!project && depth > 2) chooseFolder(trail.slice(2, depth).join("/"));
	else void browse(trail.slice(0, depth).join("/"));
}

function goInto(child: string) {
	if (project?.path === "uploads/" + library) chooseFolder(child);
	else if (project) void browse([project.path, child].filter(Boolean).join("/"));
	else chooseFolder(data.folder + "/" + child);
}

function chooseLink(value: string) {
	if (value.startsWith("p:")) void browse(value.slice(2));
	else if (value === "switch") chooseFolder(undefined, other);
	else chooseFolder(value.slice(2));
}

async function discover() {
	shortcutError = "";
	try {
		shortcuts = (await api<{paths:string[]}>("/media/shortcuts")).paths;
	} catch (err) {
		shortcutError = message(err);
	}
}

$effect(() => {
	data = { folders: [], items: [], folder: "" };
	failures = [];
	void load(mode, initialFolder);
	void discover();
});

function newDirectory() {
	folderOpen = false;
	parent = project ? "" : data.folder;
	name = error = "";
	createDialog.showModal();
}

async function createFolder(event: SubmitEvent) {
	event.preventDefault();
	if (!name.trim() || saving) return;
	error = "";
	saving = true;
	try {
		const result = await api<{ folder: string }>("/media/folders", {
			method: "POST",
			body: JSON.stringify({ kind: library, folder: name.trim(), parent: parent || undefined }),
		});
		createDialog.close();
		await load(library, result.folder);
		await tick();
		if (folderList?.closest(".watch-module")) {
			const active = folderList.querySelector<HTMLElement>('[aria-pressed="true"]');
			active?.scrollIntoView({ block: "nearest", inline: "nearest" });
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
	if (!files.length || uploading || loading || !data.folder || project) return;
	const kind = library;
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
	if (succeeded && library === kind) await load(kind, folder);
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

function referenceUrl(url?: string) {
	if (!url) return;
	try {
		const link = new URL(url, blogOrigin);
		if (link.origin === blogOrigin || link.origin === consoleOrigin) return link;
	} catch {
		// Keep the label even if an old reference no longer has a valid link.
	}
}

async function checkReferences(item: FileMedia) {
	const request = ++referenceRequest;
	references = undefined;
	referenceError = "";
	try {
		const response = await api<{ references: Reference[] }>(`/media/${item.id}/references`);
		if (!Array.isArray(response?.references)) throw new Error("无法读取引用信息");
		if (request === referenceRequest) references = response.references;
	} catch (err) {
		if (request === referenceRequest) referenceError = message(err);
	}
}

async function preview(item: FileMedia, removeOnly = false) {
	if (!removeOnly && item.kind === "images") {
		const selectable = item.markdown || canImport(item);
		const files = items.filter(file => file.kind === "images" &&
			(!onPick || !!(file.markdown || canImport(file)) === !!selectable));
		viewer = { files, index: files.findIndex(file => file.id === item.id) };
		return;
	}
	selected = item;
	error = previewText = "";
	removing = removeOnly;
	previewDialog.showModal();
	if (removing) return checkReferences(item);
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
			project ? "/media/project/preview?path=" + encodeURIComponent(item.id) : `/media/${item.id}/preview`,
		);
		if (selected?.id === item.id)
			previewText =
				result.text + (result.truncated ? "\n\n… 仅显示前 32 KiB" : "");
	} catch (err) {
		if (selected?.id === item.id) previewText = message(err);
	}
}

async function manage(item: FileMedia, action: "重命名" | "移动" | "删除") {
	closeMenu(true);
	if (project || item.readonly || saving) return;
	if (action === "删除") return preview(item, true);
	editing = action;
	editItem = item;
	fileName = item.name;
	destination = error = "";
	await tick();
	editDialog.showModal();
	const input = editDialog.querySelector("input");
	if (input) {
		const prefix = numbering ? item.name.match(/^[dm]\d+-/)?.[0].length : 0;
		input.setSelectionRange(prefix || 0, item.name.lastIndexOf("."));
	}
}

async function saveEdit(event: SubmitEvent) {
	event.preventDefault();
	const item = editItem;
	if (!item || project || item.readonly || saving) return;
	const rename = editing === "重命名";
	if (rename ? !nextName || nextName === item.name : !destination) return;
	saving = true;
	error = "";
	try {
		const result = await api<FileMedia>(`/media/${item.id}`, {
			method: "PATCH",
			body: JSON.stringify(rename ? { name: nextName } : { folder: destination }),
		});
		editDialog.close();
		toast(rename ? `已重命名为 ${result.name}` : `已移动到 ${result.folder}`, "success");
		await load(library, data.folder);
	} catch (err) {
		error = message(err);
	} finally {
		saving = false;
	}
}

async function remove(item: FileMedia) {
	if (saving || project || item.readonly || !references) return;
	saving = true;
	error = "";
	try {
		await api(`/media/${item.id}`, { method: "DELETE" });
		previewDialog.close();
		toast(`已删除 ${item.name}`, "success");
		await load(library, data.folder);
	} catch (err) {
		error = message(err);
	} finally {
		saving = false;
	}
}

function canImport(item: FileMedia) {
	if (onPick && item.kind !== mode) return false;
	const types = item.kind === "images" ? mediaAccept.images : mediaAccept.text + "," + mediaAccept.files;
	return types.split(",").includes(item.name.slice(item.name.lastIndexOf(".")).toLowerCase());
}

async function useFile(item: FileMedia) {
	if (item.markdown) return onPick?.(item);
	error = publishTarget = "";
	publishItem = item;
	publishFolders = [];
	publishDialog.showModal();
	try {
		const listing = item.kind === library ? data : await api<MediaListing>(path(item.kind));
		if (publishItem?.id !== item.id) return;
		publishFolders = listing.folders.map(folder => folder.name);
		publishTarget = listing.folder;
	} catch (err) {
		error = message(err);
	}
}

async function publish() {
	if (!publishItem || !publishTarget || saving) return;
	saving = true;
	error = "";
	try {
		const item = await api<FileMedia>(path(publishItem.kind, publishTarget), {
			method: "POST",
			body: JSON.stringify({ source: publishItem.id }),
		});
		publishDialog.close();
		if (onPick) onPick(item);
		else {
			toast("已转存到 " + item.folder, "success");
			chooseFolder(item.folder, item.kind);
		}
	} catch (err) {
		error = message(err);
	} finally {
		saving = false;
	}
}

function artwork(item: FileMedia) {
	const label = item.name.replace(/\.[^.]+$/, "");
	const parts = (item.folder === artworkFolders.potential || item.folder === "src/assets/studio-potential") && item.readonly ? label.split("·") : [];
	return {
		src: item.url,
		name: parts[2] || label,
		detail: parts.length >= 3 ? parts.slice(0,2).join(" · ") : item.folder,
		description: item.description,
		chosen: selection ? !!selection(item.url) : undefined,
		download: item.name,
	};
}
</script>

<svelte:window onpointerdown={dismissMenus} onfocusin={dismissMenus} onkeydowncapture={menuKey}
	onresize={() => { folderOpen = false; closeMenu(); }} />

{#snippet search()}
	<label class="search">
		{#if mobile}<Search size={16} />{:else}<i aria-hidden="true"></i>{/if}
		<input type="search" bind:value={query} aria-label="搜索当前文件夹" oninput={() => { if(fileList) fileList.scrollTop=0; }}/>
	</label>
{/snippet}

<div class="library" class:wiki={!mobile} class:picker={!!onPick}>
	<div class="wiki-top">
		<nav class="wiki-path" aria-label="文件夹路径">
			<button type="button" class="path-root" aria-label="返回根目录" disabled={isRoot || loading || !!uploading}
				onclick={() => openAncestor(0)}>
				{#if mobile}<HardDrive size={18}/>{:else}<i aria-hidden="true"></i>{/if}
			</button>
			<div class="path-current" class:clippedStart class:clippedEnd title={rootPath || currentName}
				bind:this={pathBar} bind:clientWidth={pathWidth} onscroll={updatePathEdges}>
				{#each trail.slice(0, -1) as segment, index}
					<button type="button" disabled={loading || !!uploading}
						onclick={() => openAncestor(index + 1)}>{segment}</button><span class="path-separator" aria-hidden="true">/</span>
				{/each}<strong aria-current="location">{currentName}</strong>
			</div>
			{#if !mobile}
				<button type="button" class="folder-toggle" bind:this={folderButton}
					disabled={!!uploading || !data.folders.length} aria-label="选择文件夹" aria-expanded={folderOpen}
					onclick={() => toggleFolders(!folderOpen)}>
					<ChevronDown size={16}/>
				</button>
			{/if}
		</nav>
		{#if !mobile}{@render search()}{/if}
	</div>
	<nav class="folders panel many" bind:this={navigation} class:opened={folderOpen} aria-label="媒体文件夹">
		<div class="toolbar">
			<strong>快捷访问</strong>
			<button type="button" class="btn" disabled={!!uploading} title="新建文件夹" aria-label="新建文件夹"
				onclick={newDirectory}>
				<FolderPlus size={18} />
			</button>
		</div>
		{#if mobile}
			<label class="folder-picker">
				<FolderOpen size={18} />
				<select aria-label="选择文件夹" value={project ? "p:" + project.path : "m:" + data.folder} disabled={!!uploading}
					onchange={(event) => chooseLink(event.currentTarget.value)}>
					<option value="p:">项目根目录</option>
					{#if !onPick}<option value="switch">{images ? "自定义文件" : "图片库"}</option>{/if}
					{#if project?.path && !shortcuts.includes(project.path)}
						<option value={"p:" + project.path}>{project.path}</option>
					{/if}
					<optgroup label={images ? "图片库" : "自定义文件"}>
					{#each data.folders as folder (folder.name)}
						<option value={"m:" + folder.name}>{folder.name} · {folder.count}</option>
					{/each}
					</optgroup>
					<optgroup label="项目目录">
						{#each shortcuts as dir (dir)}<option value={"p:" + dir}>{dir}</option>{/each}
					</optgroup>
				</select>
			</label>
		{/if}
		<div class="folder-links" bind:this={folderList}>
			<button type="button" class="folder location" aria-pressed={isRoot} disabled={!!uploading} onclick={() => browse("")}>
				<HardDrive size={18}/><span>项目根目录</span><ArrowUpRight size={16}/>
			</button>
			{#if !onPick}
				<button type="button" class="folder location" disabled={!!uploading} onclick={() => chooseFolder(undefined, other)}>
					<FolderSymlink size={18}/><span>{images ? "自定义文件" : "图片库"}</span><ArrowUpRight size={16}/>
				</button>
			{/if}
			<div class="directory-label">{images ? "图片库" : "自定义文件"} <small>{data.folders.length}</small></div>
			{#each data.folders as folder (folder.name)}
				{@const active = !project && folder.name === data.folder}
				<button type="button" class="folder" title={folder.name} aria-pressed={active} disabled={!!uploading}
					onclick={() => chooseFolder(folder.name)}>
					{#if active}<FolderOpen size={18} />{:else}<Folder size={18} />{/if}
					<span>{folder.name}</span>
					<small>{folder.count}</small>
				</button>
			{/each}
			{#if shortcuts.length || shortcutError}
				<div class="directory-label">项目目录 <small>{shortcuts.length}</small></div>
				{#if shortcutError}<button type="button" class="btn" onclick={discover}>重新读取目录</button>{/if}
				{#each shortcuts as dir (dir)}
					<button type="button" class="folder source" title={dir} aria-pressed={project?.path === dir}
						disabled={!!uploading} onclick={() => browse(dir)}>
						<FolderSymlink size={18}/><span>{dir.split("/").at(-1)}<small>{dir}</small></span>
					</button>
				{/each}
			{/if}
		</div>
	</nav>
	<section class="stack contents" aria-label={project ? "项目目录" : images ? "图片列表" : "文件列表"}>
		{#if listError}
			<div class="panel stack" role="alert">
				{listError}
				<button type="button" class="btn" onclick={() => project ? browse(project.path) : load(library)}>返回文件夹</button>
			</div>
		{:else if loading || !data.folder}
			<p class="empty">正在读取文件夹…</p>
		{:else}
			<div class="toolbar folder-info">
				{#if trail.length}
					<button type="button" class="btn up" aria-label="上一级" disabled={!!uploading} onclick={() => openAncestor(trail.length - 1)}><ArrowUp size={17}/></button>
				{/if}
				<h2 title={rootPath || currentName}>{currentName}
					<small class="muted">· {project ? "项目浏览" : activeMedia.length + (images ? " 张" : " 个文件")}
						{#if numbering} · 自动编号{/if}
					</small>
				</h2>
				{#if mobile}{@render search()}{/if}
			</div>
			<input hidden type="file" {accept} multiple bind:this={picker}
				onchange={(e) => { void upload(Array.from(e.currentTarget.files ?? [])); e.currentTarget.value = ""; }} />
			{#if project}
				<button type="button" class="upload return-library" onclick={() => chooseFolder(data.folder)}>
					<FolderSymlink size={20}/><span>{images ? "图片库" : "自定义文件"}</span>
				</button>
			{:else if uploading}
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
					aria-label={images ? "上传图片" : "上传文件"}
					ondragover={(e) => { e.preventDefault(); dragging = true; }}
					ondragleave={() => { dragging = false; }}
					ondrop={(e) => { e.preventDefault(); void upload(Array.from(e.dataTransfer?.files ?? [])); }}
					onclick={() => picker?.click()}>
					{#if images}<ImagePlus size={25} />{:else}<Upload size={25} />{/if}
					{#if data.usedBytes != null && data.totalBytes != null}
						<span class="capacity">{gigabytes(data.usedBytes)}/{gigabytes(data.totalBytes)}</span>
					{/if}
				</button>
			{/if}
			{#if failures.length}<div class="errors" role="alert">{failures.join("\n")}</div>{/if}
			{#if children.length || mounts.length || items.length}
				<div class="grid" class:files={!images && !project} bind:this={fileList}>
					{#each mounts as kind (kind)}
						<button type="button" class="subfolder" onclick={() => browse("uploads/" + kind)}>
							<FolderSymlink size={26}/><span>{kind} · {kind === "images" ? "图片库" : "自定义文件"}</span>
						</button>
					{/each}
					{#each children as child (child)}
						<button type="button" class="subfolder" title={child} onclick={() => goInto(child)}>
							{#if isRoot && child === "uploads"}<FolderSymlink size={26}/>{:else}<Folder size={26}/>{/if}
							<span>{child}</span>
						</button>
					{/each}
					{#each items as item (item.id)}
						{@const number = selection?.(item.url)}
						<article class="asset panel" class:chosen={!!number}>
							{#if number}<span class="pick-count" aria-hidden="true">{number}</span>{/if}
							<button type="button" class="open" aria-label={"预览 " + item.name} onclick={() => preview(item)}>
								{#if item.thumb}
									<img src={item.thumb} loading="lazy" alt={item.name} />
								{:else}
									{@const Icon = fileIcon(item.name)}
									<span class="file-icon"><Icon size={30} /><b>{item.name.split(".").at(-1)?.toUpperCase().slice(0, 6)}</b></span>
								{/if}
								<span class="meta">
									<strong title={item.name}>{item.name}</strong>
									<small class="muted">{formatBytes(item.size)}
										{#if item.width} · {item.width} × {item.height}{/if}
										{#if item.readonly} · 只读{/if}
									</small>
								</span>
							</button>
							<div class="media-actions" class:show-menu={menuId === item.id}>
								{#if !item.markdown || (onPick && item.kind !== mode)}
									<a class="btn" href={item.url} download={item.name} aria-label={"下载 " + item.name}><Download size={16}/></a>
									{#if canImport(item)}
										<button type="button" class="btn primary" onclick={() => useFile(item)}><Plus size={16}/>{onPick ? "转存并选择" : "转存"}</button>
									{/if}
								{:else if onPick && selection}
									<button type="button" class="btn primary toggle-choice" aria-pressed={!!number}
										aria-label={"选择 " + item.name} onclick={() => onPick(item)}>
										{#if number}<Check size={16}/>已选中{:else}<Plus size={16}/>选择{/if}
									</button>
								{:else if onPick}
									<button type="button" class="btn primary" onclick={() => onPick(item)}><Plus size={16} />选择</button>
								{:else}
									<button type="button" class="btn" onclick={() => copy(item, true)} aria-label={"复制 Markdown · " + item.name}>
										<Clipboard size={16} />Markdown
									</button>
									<button type="button" class="btn" title="复制链接" aria-label={"复制链接 · " + item.name} onclick={() => copy(item, false)}>
										<Link size={16} />
									</button>
									{#if !project && !item.readonly}
										<div class="action-anchor">
											<button type="button" class="btn more" aria-label={"更多操作 " + item.name}
												title="更多操作" aria-haspopup="menu" aria-expanded={menuId === item.id}
												disabled={!!uploading || saving} onclick={e => openMenu(item, e.currentTarget)}
												onkeydown={e => {
													if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
													e.preventDefault();
													void openMenu(item, e.currentTarget, e.key === "ArrowUp");
												}}>
												{#if menuId === item.id}<X size={16}/>{:else}<Ellipsis size={18}/>{/if}
											</button>
											{#if menuId === item.id}
												<div class="file-menu" role="menu" aria-label={item.name}
													aria-orientation={mobile ? "horizontal" : "vertical"} bind:this={menu}>
													<button type="button" role="menuitem" tabindex="-1" onclick={() => manage(item,"重命名")}><Pencil size={16}/>重命名</button>
													<button type="button" role="menuitem" tabindex="-1" onclick={() => manage(item,"移动")}><FolderSymlink size={16}/>移动</button>
													<button type="button" role="menuitem" tabindex="-1" class="delete" onclick={() => manage(item,"删除")}><Trash2 size={16}/>删除</button>
												</div>
											{/if}
										</div>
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
		<label class="field">上级目录
			<select bind:value={parent}>
				<option value="">{images ? "图片库" : "自定义文件"} /</option>
				{#each data.folders as folder (folder.name)}
					<option value={folder.name}>{folder.name}</option>
				{/each}
			</select>
		</label>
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

<dialog class="media-dialog create silver manage" bind:this={editDialog} aria-label={editing}
	oncancel={e => { if (saving) e.preventDefault(); }}>
	{#if editItem}
		{@const rename = editing === "重命名"}
		<form class="stack" onsubmit={saveEdit}>
			<h2>{#if rename}<Pencil size={20}/>{:else}<FolderSymlink size={20}/>{/if}{editing}</h2>
			<p class="file-path">{editItem.folder} / {editItem.name}</p>
			{#if rename}
				<label class="field">新文件名
					<input required aria-label="新文件名" bind:value={fileName} disabled={saving} autocomplete="off" />
				</label>
				{#if numbering}
					<p class="muted">重命名时会保留原编号。</p>
				{/if}
			{:else if destinations.length}
				<label class="field">目标文件夹
					<select required aria-label="目标文件夹" bind:value={destination} disabled={saving}>
						<option value="" disabled>选择目标文件夹</option>
						{#each destinations as folder (folder.name)}
							<option value={folder.name}>{folder.name}</option>
						{/each}
					</select>
				</label>
			{:else}
				<p>暂无其他文件夹，请先新建文件夹。</p>
			{/if}
			{#if error}<p class="errors" role="alert">{error}</p>{/if}
			<div class="media-actions">
				<button type="button" class="btn" disabled={saving} onclick={() => editDialog.close()}>取消</button>
				<button type="submit" class="btn primary" disabled={saving || (rename ? !nextName || nextName === editItem.name : !destination)}>
					{saving ? "保存中…" : "确认" + editing}
				</button>
			</div>
		</form>
	{/if}
</dialog>

{#if viewer}
	{@const files = viewer.files}
	<ArtViewer items={files.map(artwork)} index={viewer.index} onclose={() => viewer = undefined}
		onselect={onPick && mode === "images" && (files[0].markdown || canImport(files[0])) ? (index: number) => void useFile(files[index]) : undefined}/>
{/if}

<dialog class="media-dialog create silver" bind:this={publishDialog} aria-label="转存项目文件"
	oncancel={event => { if (saving) event.preventDefault(); }}>
	{#if publishItem}
		<div class="stack">
			<h2>转存到{publishItem.kind === "images" ? "图片库" : "自定义文件"}</h2>
			<p>将「{publishItem.name}」复制到下方目录。任何持有新链接的人都能访问副本，项目原文件保持不变。</p>
			<label class="field">目标文件夹
				<select disabled={saving} bind:value={publishTarget}>
					{#each publishFolders as folder (folder)}<option value={folder}>{folder}</option>{/each}
				</select>
			</label>
			{#if error}<p class="errors" role="alert">{error}</p>{/if}
			<div class="media-actions">
				<button type="button" class="btn" disabled={saving} onclick={() => publishDialog.close()}>取消</button>
				<button type="button" class="btn primary" disabled={saving || !publishTarget} onclick={publish}>{saving ? "正在转存…" : onPick ? "转存并选择" : "确认转存"}</button>
			</div>
		</div>
	{/if}
</dialog>

<dialog class="media-dialog silver" bind:this={previewDialog} aria-label={removing ? "删除文件" : "文件预览"}
	oncancel={e => { if (saving) e.preventDefault(); }} onclose={() => { if (!previewDialog?.open) referenceRequest++; }}>
	{#if selected}
		{@const item = selected}
		<div class="stack">
			<div class="toolbar">
				<h2>{item.name}</h2>
				<button type="button" class="btn" disabled={saving} aria-label="关闭预览" onclick={() => previewDialog.close()}><X size={18} /></button>
			</div>
			{#if removing}
				<p>确定删除此文件吗？此操作无法撤销。</p>
				{#if referenceError}
					<div class="toolbar">
						<p class="errors" role="alert">引用检查失败，{referenceError}</p>
						<button type="button" class="btn" onclick={() => checkReferences(item)}>重新检查</button>
					</div>
				{:else if !references}
					<p class="muted" role="status">正在检查引用…</p>
				{:else if references.length}
					<section class="references" aria-label="文件引用">
						<strong>删除后，以下 {references.length} 处引用的链接将失效。</strong>
						<div class="original-url">
							<code>{blogUrl(item.url)}</code>
							<button type="button" class="btn" aria-label="复制原链接" onclick={() => copy(item, false)}>
								<Clipboard size={16}/>复制
							</button>
						</div>
						<ul>
							{#each references as reference}
								{@const url = referenceUrl(reference.url)}
								<li>
									{#if url}
										<a href={url.href} target="_blank" rel="noopener noreferrer">{reference.label}<ArrowUpRight size={15}/></a>
										<small class="muted">{url.origin}<b>{url.href.slice(url.origin.length)}</b></small>
									{:else}
										{reference.label}
									{/if}
								</li>
							{/each}
						</ul>
					</section>
				{/if}
				<div class="media-actions">
					<button type="button" class="btn" disabled={saving} onclick={() => previewDialog.close()}>取消</button>
					<button type="button" class="btn danger" disabled={saving || !references} onclick={() => remove(item)}>确认删除</button>
				</div>
			{:else}
				{#if previewText}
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
					{#if item.markdown}<button type="button" class="btn" onclick={() => copy(item, false)}>复制链接</button>{/if}
					{#if !item.markdown}
						{#if canImport(item)}
							<button type="button" class="btn primary" onclick={() => { previewDialog.close(); void useFile(item); }}>转存</button>
						{/if}
					{:else if onPick && mode === item.kind}
						<button type="button" class="btn primary" onclick={() => { previewDialog.close(); onPick(item); }}>选择</button>
					{:else if !onPick}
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
	.file-icon { display:grid; justify-items:center; gap:3px }
	.file-icon b, .capacity { font: 650 14px/1.2 Consolas, monospace; }
	.upload :global(svg) { color: var(--accent); }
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
	.library .grid .asset.chosen { position:relative; outline:2px solid var(--accent); outline-offset:-2px; }
	.pick-count { position:absolute; inset:8px 8px auto auto; pointer-events:none; font:700 14px/1 Consolas,monospace; min-width:28px; padding:7px; text-align:center; background:var(--accent);color:var(--on-accent); box-shadow:0 1px 5px #0004; }
	.library .grid .asset.chosen .media-actions .toggle-choice[aria-pressed=true] { background:var(--accent);color:var(--on-accent); }
	:global(html[data-device="mobile"]) .pick-count { border-radius:50%; }
	.open { display: grid; width: 100%; padding: 0; }
	.open img { width: 100%; aspect-ratio: 16 / 10; object-fit: contain; background: var(--soft); }
	.meta { display: grid; gap: 5px; min-width: 0; padding: 14px; }
	.meta strong { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
	.media-actions { display: flex; flex-wrap: wrap; gap: 6px; justify-content: end; }
	.asset .media-actions { padding: 0 14px 14px; }
	.asset .media-actions button { padding-inline: 10px; }
	.asset .media-actions button:first-child { flex: 1; }
	.action-anchor { display:flex; position:relative; }
	.file-menu { display:grid; }
	.file-menu button { display:flex; align-items:center; gap:.6em; white-space:nowrap; font-weight:600; }
	.file-menu .delete { color:var(--danger); }
	.grid.files { grid-template-columns: 1fr; gap: 8px; }
	.files .asset { flex-direction: row; align-items: center; flex-wrap: wrap; }
	.files .open { grid-template-columns: auto 1fr; align-items: center; flex: 1 1 190px; padding-left: 14px; }
	.files .media-actions { padding: 8px 14px; }
	.media-dialog { width: min(90vw, 760px); border: 1px solid var(--line); background: var(--bg); color: var(--ink); padding: 22px; border-radius: var(--radius); }
	.media-dialog.create { width: min(90vw, 420px); }
	.media-dialog::backdrop { background: rgb(0 0 0 / 62%); backdrop-filter: blur(5px); }
	.subfolder { display:flex; align-items:center; gap:12px; min-width:0; padding:16px; border:1px solid var(--line); border-radius:var(--radius); background:var(--panel); color:var(--ink); cursor:pointer; font-weight:650; }
	.subfolder span { min-width:0; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
	.subfolder :global(svg) { flex:none; }
	.folder-info .up { flex:none; min-width:34px; min-height:34px; padding:6px; }
	.media-dialog :is(label, select, h2, p) { min-width:0; max-width:100%; overflow-wrap:anywhere; }
	.manage h2 { display:flex; align-items:center; gap:.5em; font-size:1.25em; }
	.manage .file-path { padding:.65em .9em; background:var(--soft); border-radius:var(--radius); font-size:.94em; }
	.manage .media-actions { justify-content:space-between; }
	.manage .media-actions .primary { min-width:9em; }
	.references { display:grid; min-width:0; gap:.75em; padding:1em; border-left:3px solid var(--danger); background:var(--soft); }
	.references strong { color:var(--danger); }
	.references ul { max-height:26dvh; overflow:auto; overscroll-behavior:contain; margin:0; padding:0 0 0 1.25em; }
	.references li { padding:.25em 0; overflow-wrap:anywhere; }
	.references li small { display:block; user-select:text; margin-top:.18em; }
	.references li small b { color:var(--ink); }
	.references a { text-decoration:underline; text-underline-offset:3px; }
	.references a :global(svg) { vertical-align:middle; }
	.original-url { display:flex; align-items:center; gap:1em; }
	.original-url code { min-width:0; overflow-wrap:anywhere; user-select:text; font-size:.9em; }
	:global(html[data-device="mobile"]) .folder-info h2 { flex:1; min-width:0; overflow:hidden; text-overflow:ellipsis; white-space:nowrap; }
	:global(html[data-device="mobile"]) .folder-info :is(small,.search) { flex-basis:100%; }
	pre { font-size: 0.9rem; padding: 16px; overflow: auto; max-height: 50dvh; background: var(--soft); }
	:global(html[data-device="mobile"]) .library { grid-template-columns: minmax(0, 1fr); gap: 12px; }
	:global(html[data-device="mobile"]) .folders { display: flex; align-items: center; gap: 8px; padding: 0; border: 0; background: none; }
	:global(html[data-device="mobile"]) .folders .toolbar { margin: 0; padding: 0; }
	:global(html[data-device="mobile"]) .folders strong { display: none; }
	:global(html[data-device="mobile"]) .folder-links { display: flex; overflow-x: auto; }
	:global(html[data-device="mobile"]) .folders.many .folder-links { display: none; }
	:global(html[data-device="mobile"]) .folder-picker { display: flex; }
	:global(html[data-device="mobile"]) .folder-picker :global(svg) { display: none; }
	:global(html[data-device="mobile"]) .folder { flex: none; white-space: nowrap; border: 1px solid var(--line); border-radius: 16px; }
	:global(html[data-device="mobile"]) .folder[aria-pressed="true"] { border-radius: 32px; }
	:global(html[data-device="mobile"]) .search { width: 100%; }
	:global(html[data-device="mobile"]) .upload { border: none; background: var(--soft); text-align: center; min-height:64px; }
	:global(html[data-device="mobile"]) .asset.panel { padding: 0; }
	:global(html[data-device="mobile"]) .asset .media-actions button { min-height: 46px; min-width: 46px; }
	:global(html[data-device="mobile"]) .files .media-actions { flex: auto; padding-top: 0; padding-bottom: 14px; }
	:global(html[data-device="mobile"]) .show-menu > button { display:none; }
	:global(html[data-device="mobile"]) .show-menu .action-anchor { width:100%; flex-direction:row-reverse; gap:5px; }
	:global(html[data-device="mobile"]) .show-menu .more { flex:none; border-radius:50%; background:var(--accent); color:var(--on-accent); }
	:global(html[data-device="mobile"]) .file-menu { flex:1; grid-template-columns:repeat(3,minmax(0,1fr)); gap:3px; }
	:global(html[data-device="mobile"]) .file-menu button {
		padding:4px; flex-direction:column; gap:3px; justify-content:center; background:var(--soft); font-size:12px; border-radius:8px;
	}
	:global(html[data-device="mobile"]) .file-menu button:first-child { border-radius:24px 8px 8px 24px; }
	:global(html[data-device="mobile"]) .file-menu .delete { background:color-mix(in srgb,var(--danger) 12%,transparent); border-radius:8px 24px 24px 8px; }
	:global(html[data-device="mobile"]) .file-menu button:active { background:var(--accent); color:var(--on-accent); }
	:global(html[data-device="mobile"]) .references { border:none; border-radius:16px; }

</style>
