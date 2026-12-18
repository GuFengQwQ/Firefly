<script lang="ts">
import {
	ArrowLeft,
	ArrowRight,
	ArrowUpRight,
	CircleAlert,
	Eye,
	EyeOff,
	KeyRound,
	RefreshCw,
	X,
} from "lucide-svelte";
import { onMount } from "svelte";
import avatar from "@/assets/images/avatar.webp";
import { api, type Post, type Status, toast } from "./client";
import Entry from "./Entry.svelte";
import Mobile from "./Mobile.svelte";
import Monitor from "./Monitor.svelte";
import { menu, type Page, pages } from "./menu";
import Watch from "./Watch.svelte";

const mobile = document.documentElement.dataset.device === "mobile";
let stats = $state<Status>();
let loading = $state(true);
let entered = $state(false);
let online = $state(true);
let password = $state("");
let reveal = $state(false);
let busy = $state(false);
let error = $state("");
let view = $state<Page>("home");
let id = $state<number>();
let message = $state("");
let warning = $state(false);
let noticeTimer: ReturnType<typeof setTimeout>;

let loginEpoch = 0;

async function refresh() {
	const epoch = loginEpoch;
	try {
		const snapshot = await api<Status>("/status");
		if (epoch !== loginEpoch) return;
		stats = snapshot;
		online = true;
		error = "";
	} catch (e) {
		online = false;
		if (epoch === loginEpoch && !stats) error = (e as Error).message;
	} finally {
		loading = false;
	}
}

function route() {
	const [page, value] = location.hash.slice(1).split("/");
	view = pages.includes(page as Page) ? (page as Page) : "home";
	id = view === "editor" && /^\d+$/.test(value) ? Number(value) : undefined;
	document.title = `${menu[view].name} · Firefly Studio`;
	if (stats) void refresh();
	window.scrollTo(0, 0);
}

function lock() {
	loginEpoch++;
	if (stats) error = "登录已过期，请重新登录";
	stats = undefined;
	entered = false;
	password = "";
}

async function logout() {
	try {
		await api("/logout", { method: "POST" });
		lock();
		error = "";
		location.hash = "home";
	} catch (e) {
		toast((e as Error).message, "error");
	}
}

async function submitPassword(value: string) {
	if (busy) return;
	error = "";
	busy = true;
	try {
		await api("/login", {
			method: "POST",
			body: JSON.stringify({ password: value }),
		});
		password = "";
		loginEpoch++;
		await refresh();
	} catch (e) {
		error = (e as Error).message;
	} finally {
		busy = false;
	}
}

function saved(post: Post) {
	history.replaceState(null, "", `#editor/${post.id}`);
	void refresh();
}

function keydown(e: KeyboardEvent) {
	if (
		!stats ||
		e.defaultPrevented ||
		e.isComposing ||
		document.querySelector("dialog[open]")
	)
		return;
	if (
		e.key === "Escape" &&
		view !== "home" &&
		!(e.target as Element)?.closest("input,textarea,[contenteditable=true]")
	)
		location.hash = "home";
}

onMount(() => {
	const announce = (event: Event) => {
		const detail = (event as CustomEvent).detail;
		message = detail.message;
		warning = detail.type === "error";
		clearTimeout(noticeTimer);
		noticeTimer = setTimeout(() => (message = ""), 3500);
	};
	window.addEventListener("studio:locked", lock);
	window.addEventListener("studio:toast", announce);
	route();
	void api<{ authenticated: boolean }>("/session")
		.then(async (session) => {
			if (session.authenticated) await refresh();
		})
		.catch((reason) => {
			error = reason.message;
		})
		.finally(() => {
			loading = false;
		});
	const interval = setInterval(() => {
		if (stats && !document.hidden) void refresh();
	}, 15000);
	return () => {
		clearTimeout(noticeTimer);
		clearInterval(interval);
		window.removeEventListener("studio:locked", lock);
		window.removeEventListener("studio:toast", announce);
	};
});
</script>

{#snippet panel(stats: Status)}
	{#key view}
		{#if view === "status"}
			<Monitor {stats} {refresh}/>
		{:else if view === "editor"}
			{#await import("./Editor.svelte")}
				<div class="empty">正在加载编辑器…</div>
			{:then mod}
				{#key id}<mod.default {id} onsaved={saved}/>{/key}
			{:catch err}
				<p role="alert">编辑器加载失败。{err.message}</p>
			{/await}
		{:else if view === "images" || view === "files"}
			{#await import("./Media.svelte")}
				<div class="empty">正在加载媒体库…</div>
			{:then mod}
				<mod.default mode={view}/>
			{:catch err}
				<p role="alert">媒体库加载失败。{err.message}</p>
			{/await}
		{:else if view !== "home"}
			{@const component = view === "settings" ? import("./Settings.svelte") : view === "friends" ? import("./Friends.svelte") : view === "comments" ? import("./Comments.svelte") : import("./Posts.svelte")}
			{#await component}
				<div class="empty">正在加载…</div>
			{:then mod}
				<mod.default/>
			{:catch err}
				<p role="alert">页面加载失败，请刷新重试。{err.message}</p>
			{/await}
		{/if}
	{/key}
{/snippet}

<svelte:window onhashchange={route} onkeydown={keydown} />
{#if !mobile && (!entered || !stats)}
	<Entry {loading} {busy} {error} onlogin={submitPassword} authenticated={!!stats} onentered={()=>entered=true}/>
{:else if loading}
	<div class="gate"><RefreshCw class="spinner" /> 连接管理服务</div>
{:else if !stats}
	<main class="gate">
		<div class="gate-art" aria-hidden="true"></div>
		<form class="access stack" onsubmit={(event)=>{event.preventDefault();void submitPassword(password)}}>
			<div class="row"><img src={avatar.src} width="50" height="50" alt="" /><div><b>FIREFLY</b><div class="micro">BLOG STUDIO</div></div></div>
			<h1>管理登录</h1>
			<label class="field" for="password">管理密码</label>
			<div class="pass row"><KeyRound size={18}/><input id="password" name="password" type={reveal?"text":"password"} autocomplete="current-password" required bind:value={password}/>
				<button type="button" aria-label={reveal?"隐藏密码":"显示密码"} onclick={()=>reveal=!reveal}>{#if reveal}<EyeOff size={19}/>{:else}<Eye size={19}/>{/if}</button></div>
			{#if error}<div role="alert" class="row"><CircleAlert size={17}/>{error}</div>{/if}
			<button class="btn primary" disabled={busy}>{busy?"验证中…":"进入后台"}<ArrowRight size={19}/></button>
			<a href="/" class="row muted"><ArrowLeft size={16}/>返回博客</a>
		</form>
	</main>
{:else}
	{#if !online}<button class="offline" onclick={refresh}>连接已断开，点此重试</button>{/if}
	{#if !mobile}
		<Watch {stats} {logout} {online} {view} {id}>{@render panel(stats)}</Watch>
	{:else}
		<div class="workspace" class:phone={mobile}>
			<main class="main-area" class:mobile-home={view==="home"} class:wide={view==="editor"}>
				{#if view !== "home"}
					<header class="view-head">
						<a href="#home" aria-label="主页"><ArrowLeft/></a>
						<h1>{view==="editor" && id ? "编辑文章":menu[view].name}</h1>
						<a href="/" class="row blog-link" target="_blank" rel="noreferrer">博客 <ArrowUpRight size={16}/></a>
					</header>
				{/if}
				{@render panel(stats)}
			</main>
			<Mobile {view} {stats} {logout}/>
		</div>
	{/if}
{/if}
{#if message}
	<div role="status" class="snack row" class:warning>{message}<button onclick={()=>message=""} aria-label="关闭"><X size={17}/></button></div>
{/if}
