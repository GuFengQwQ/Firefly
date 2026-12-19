<script lang="ts">
import { Check, Images, RotateCcw, Undo2, ZoomIn } from "lucide-svelte";
import { onMount, tick } from "svelte";
import Appearance from "./Appearance.svelte";
import ArtViewer from "./ArtViewer.svelte";
import ConfigSlider from "./ConfigSlider.svelte";
import ConfigSwitch from "./ConfigSwitch.svelte";
import { api, type Settings, toast } from "./client";
import ImageLibrary from "./ImageLibrary.svelte";
import { categories } from "./setting-fields";
import "./settings.css";

const mobile = document.documentElement.dataset.device === "mobile";
const fields = categories.map((tab) =>
	tab.groups.flatMap((group) => group.fields),
);
const appearance = categories.length - 1;
let tabs: HTMLDivElement;
let settings = $state<Settings>();
let saved = $state<Settings>();
let action = $state<"save" | "reset">();
let error = $state("");
let section = $state(0);
let visitedAppearance = $state(false);
let wallpapers = $state<{ src: string; name: string }[]>();
let picture = $state<{
	key: "avatar" | "desktopWallpaper" | "mobileWallpaper";
	title: string;
}>();
const edits = $derived(
	fields.map((items) =>
		items.filter(({ key }) => settings?.[key] !== saved?.[key]),
	),
);
const pending = $derived(edits.flat().length);

function previewWallpapers(value: string, name: string) {
	const items = [];
	for (const line of value.split(/\r?\n/)) {
		const src = line.trim();
		if (!src) continue;
		// These are unsaved values. Accept the same URLs as the settings API.
		if (
			/[\s\\<>"'\p{Cc}]/u.test(src) ||
			!/^(?:\/(?!\/)|https:\/\/[^/])/i.test(src) ||
			!URL.canParse(src, location.origin)
		)
			return toast("请填写有效的站内路径或 HTTPS 图片地址", "error");
		const url = new URL(src, location.origin);
		if (url.username || url.password)
			return toast("图片地址不能包含用户名和密码", "error");
		items.push({ src, name });
	}
	if (items.length) wallpapers = items;
}

function selectImage(url: string) {
	if (!settings || !picture) return;
	const { key } = picture;
	if (key === "avatar") {
		settings.avatar = url;
		return;
	}
	const lines = settings[key]
		.split(/\r?\n/)
		.map((line) => line.trim())
		.filter(Boolean);
	if (lines.includes(url)) return toast("壁纸列表中已有这张图片");
	settings[key] = [...lines, url].join("\n");
}

async function load() {
	error = "";
	try {
		saved = await api<Settings>("/settings");
		settings = { ...saved };
	} catch (reason) {
		error = reason instanceof Error ? reason.message : "无法加载设置";
	}
}

onMount(() => {
	void load();
});

async function open(index: number, focus = false) {
	section = (index + categories.length) % categories.length;
	if (section === appearance) visitedAppearance = true;
	await tick();
	const current = tabs?.querySelector<HTMLButtonElement>(
		'[aria-selected="true"]',
	);
	if (focus) current?.focus({ preventScroll: true });
	if (mobile && current) {
		current.scrollIntoView({ block: "nearest", inline: "center" });
		const top = tabs.closest<HTMLElement>(".main-area");
		if (top?.scrollTop) top.scrollTop = 0;
		if (window.scrollY > 0) window.scrollTo(0, 0);
	}
}

function shortcut(event: KeyboardEvent) {
	if (
		event.defaultPrevented ||
		event.isComposing ||
		event.ctrlKey ||
		event.metaKey ||
		event.altKey ||
		document.querySelector("dialog[open]") ||
		(event.target as Element)?.closest?.(
			"input,select,textarea,[contenteditable=true]",
		)
	)
		return;
	const inTabs = event.target instanceof Node && tabs?.contains(event.target);
	const key = event.key.toLowerCase();
	if (inTabs && key === "home") void open(0, true);
	else if (inTabs && key === "end") void open(appearance, true);
	else if ((!mobile && key === "q") || (inTabs && key === "arrowleft"))
		void open(section - 1, true);
	else if ((!mobile && key === "e") || (inTabs && key === "arrowright"))
		void open(section + 1, true);
	else return;
	event.preventDefault();
}

async function defaults() {
	if (!settings || action) return;
	const index = section;
	action = "reset";
	try {
		const original = await api<Settings>("/settings/defaults");
		for (const { key } of fields[index])
			Object.assign(settings, { [key]: original[key] });
		toast(`「${categories[index].title}」已恢复默认值，保存后生效`);
	} catch (reason) {
		toast(reason instanceof Error ? reason.message : "无法读取默认值", "error");
	} finally {
		action = undefined;
	}
}

async function save(event: SubmitEvent) {
	event.preventDefault();
	if (!settings || !pending || action) return;
	// Hidden tabs can contain required fields. Reveal the first invalid control
	// before requesting the browser's native validation message.
	const form = event.currentTarget as HTMLFormElement;
	const invalid = form.querySelector<HTMLInputElement | HTMLTextAreaElement>(
		"input:invalid, textarea:invalid",
	);
	if (invalid) {
		await open(
			fields.findIndex((items) =>
				items.some((item) => item.key === invalid.name),
			),
		);
		invalid.reportValidity();
		return;
	}
	action = "save";
	try {
		const patch = Object.fromEntries(
			edits.flat().map(({ key }) => [key, settings?.[key]]),
		);
		saved = await api<Settings>("/settings", {
			method: "PUT",
			body: JSON.stringify(patch),
		});
		settings = { ...saved };
		toast("设置已保存");
	} catch (reason) {
		const message = reason instanceof Error ? reason.message : "保存失败";
		const field = fields
			.flat()
			.find((item) => message.startsWith(`${item.key} `));
		if (field) {
			await open(fields.findIndex((items) => items.includes(field)));
			action = undefined;
			await tick();
			form.querySelector<HTMLElement>(`[name="${field.key}"]`)?.focus();
		}
		toast(field ? message.replace(field.key, field.title) : message, "error");
	} finally {
		action = undefined;
	}
}
</script>

<svelte:window onkeydown={shortcut}/>

<div class="settings-panel panel">
	<div class="config-strip">
		{#if !mobile}
			<button type="button" class="config-key" aria-label="上一分类" aria-keyshortcuts="Q" onclick={() => open(section - 1)}>Q</button>
		{/if}
		<div class="config-tabs" bind:this={tabs} role="tablist" aria-label="设置分类">
			{#each categories as tab, index}
				<button type="button" role="tab" id={"pref-tab-" + index} aria-controls={"pref-pane-" + index}
					aria-selected={section === index} tabindex={section === index ? 0 : -1} aria-label={tab.title}
					class:changed={edits[index].length > 0} onclick={() => open(index)}>
					<img src={tab.icon} alt=""/>
					<span>{tab.title}</span>
				</button>
			{/each}
		</div>
		{#if !mobile}
			<button type="button" class="config-key" aria-label="下一分类" aria-keyshortcuts="E" onclick={() => open(section + 1)}>E</button>
		{/if}
	</div>
	<form onsubmit={save} hidden={section === appearance} novalidate>
		{#if error}
			<div role="alert" class="row">{error}<button type="button" class="config-button" onclick={load}>重新加载</button></div>
		{:else if settings && saved}
			{@const data = settings}
			{#each categories.slice(0, appearance) as tab, index}
				<div class="config-page" role="tabpanel" aria-labelledby={"pref-tab-" + index}
					id={"pref-pane-" + index} hidden={section !== index}>
					<fieldset disabled={!!action}>
						{#each tab.groups as group}
							<h2 class="config-heading">{group.heading}</h2>
							{#each group.fields as field}
								{@const name = field.key}
								{@const id = `pref-${name}`}
								{@const imageKey = name === "avatar" || name === "desktopWallpaper" || name === "mobileWallpaper" ? name : undefined}
								<div class="config-item" class:changed={data[name] !== saved[name]} class:picture={!!imageKey}>
									<span>{field.title}
										{#if field.hint}<small>{field.hint}</small>{/if}
									</span>
									{#if field.kind === "toggle"}
										<ConfigSwitch {id} {name} title={field.title} checked={data[field.key]}
											change={(checked: boolean) => data[field.key] = checked} />
									{:else if field.kind === "select"}
										<select {id} {name} aria-label={field.title} value={data[field.key]}
											onchange={event => Object.assign(data, { [field.key]: event.currentTarget.value })}>
											{#each field.options as [value, label]}
												<option {value}>{label}</option>
											{/each}
										</select>
									{:else if field.kind === "number"}
										{#if field.slider}
											{@const hue = name === "hue" || name === "lightHue"}
											<ConfigSlider {id} {name} title={field.title} min={field.min} max={field.max}
												unit={hue ? "°" : ""} bind:value={data[field.key]}/>
										{:else}
											<input {id} type="number" {name} aria-label={field.title} required min={field.min} max={field.max} bind:value={data[field.key]}/>
										{/if}
									{:else}
										{@const required = typeof field.required === "function" ? field.required(data) : !!field.required}
										{#if field.rows}
											<textarea {id} {name} {required} aria-label={field.title} rows={field.rows} maxlength={field.max}
												bind:value={data[field.key]} placeholder={field.placeholder}></textarea>
										{:else if field.key === "siteStartDate"}
											<input {id} type="date" {name} {required} aria-label={field.title} max="9999-12-31" bind:value={data.siteStartDate}/>
										{:else}
											<input {id} {name} {required} aria-label={field.title} maxlength={field.max} bind:value={data[field.key]}
												pattern={name === "bilibiliUid" ? "[0-9]+" : undefined}
												inputmode={name === "bilibiliUid" ? "numeric" : undefined} placeholder={field.placeholder}/>
										{/if}
									{/if}
									{#if imageKey}
										<div class="picture-actions">
											<button type="button" class="config-button" title="从图库选择" aria-label={`从图库选择${field.title}`}
												onclick={() => picture = { key: imageKey, title: field.title }}>
												<Images size={16}/><span>图库</span>
											</button>
											{#if imageKey !== "avatar" && data[imageKey].trim()}
												<button type="button" class="picture-preview" aria-label={`预览${field.title}`} title="预览壁纸"
													aria-haspopup="dialog" data-sound="popup-open" onclick={()=>previewWallpapers(data[imageKey],field.title)}>
													<ZoomIn size={18}/>
												</button>
											{/if}
										</div>
									{/if}
								</div>
							{/each}
						{/each}
					</fieldset>
				</div>
			{/each}
			<footer class="config-actions" class:clean={!pending}>
				<button type="button" class="config-button reset" disabled={!!action} onclick={defaults} title="恢复当前分类的默认值">
					<RotateCcw size={15}/>{action === "reset" ? "读取中…" : "本页默认"}
				</button>
				<span role="status">
					{#if pending}
						{pending} 项待保存
					{:else}
						<span class="saved">已保存</span>
						<span class="reset-hint">恢复「{categories[section].title}」默认设置</span>
					{/if}
				</span>
				<button type="button" class="config-button undo" disabled={!pending || !!action} title="撤销所有未保存的站点设置"
					onclick={() => { if (saved) settings = { ...saved }; }}>
					<Undo2 size={16}/>撤销更改
				</button>
				<button type="submit" class="config-button save" disabled={!pending || !!action}>
					<Check size={16}/>{action === "save" ? "保存中…" : "保存设置"}
				</button>
			</footer>
		{:else}
			<div class="empty" role="status">正在加载设置…</div>
		{/if}
	</form>
	{#if picture}
		<ImageLibrary title={`选择${picture.title}`} onSelect={selectImage} onClose={() => picture = undefined}/>
	{/if}
	{#if wallpapers}
		<ArtViewer items={wallpapers} index={0} onclose={()=>wallpapers=undefined}/>
	{/if}
	<div class="config-page" role="tabpanel" aria-labelledby={"pref-tab-" + appearance}
		id={"pref-pane-" + appearance} hidden={section !== appearance}>
		{#if visitedAppearance}<Appearance />{/if}
	</div>
</div>
