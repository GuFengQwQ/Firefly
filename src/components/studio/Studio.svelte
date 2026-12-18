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
	Volume2,
	VolumeX,
	X,
} from "lucide-svelte";
import { onMount, untrack } from "svelte";
import avatar from "@/assets/images/avatar.webp";
import { clearDisplay, loadDisplay, loadLogin } from "./appearance";
import { api, type Post, type Status, toast } from "./client";
import { installControlSounds } from "./control-sounds";
import { installDragScroll } from "./drag-scroll";
import Entry from "./Entry.svelte";
import {
	beginLoginAudio, changeSound, closeLoginAudio, finishLoginAudio, levels, sound,
} from "./login-audio";
import Mobile from "./Mobile.svelte";
import Monitor from "./Monitor.svelte";
import { menu, type Page, pages } from "./menu";
import Turnstile from "./Turnstile.svelte";
import { blogUrl } from "./urls";
import Watch from "./Watch.svelte";

const mobile = document.documentElement.dataset.device === "mobile";
let stats = $state<Status>();
let loading = $state(true);
let entered = $state(false);
let online = $state(true);
const accountKey = "console.lastAccount";
let username = $state("");
try {
	username = localStorage.getItem(accountKey) ?? "";
} catch { /* Username autofill still works with storage blocked. */ }
let password = $state("");
let siteKey = $state<string>();
let mobileToken = $state<string>();
let challengeVersion = $state(0);
let reveal = $state(false);
let busy = $state(false);
let error = $state("");
let view = $state<Page>("home");
let id = $state<number>();
let message = $state("");
let warning = $state(false);
let noticeTimer: ReturnType<typeof setTimeout>;

let loginEpoch = 0;

// A restored session never starts the score or fetches any audio.
const atLogin = $derived(!loading && !stats);
$effect(() => {
	if (atLogin) untrack(beginLoginAudio);
});
const atConsole = $derived(!!stats && !loading && (mobile || entered));
$effect(() => {
	if (atConsole) return installControlSounds();
});

let displayRequest: AbortController | undefined;
let refreshing: Promise<void> | undefined;

function refresh() {
	const request = loginEpoch;
	refreshing ??= poll().finally(() => {
		if (request === loginEpoch) refreshing = undefined;
	});
	return refreshing;
}

async function poll() {
	const epoch = loginEpoch;
	try {
		const snapshot = await api<Status>("/status");
		if (epoch !== loginEpoch) return;
		stats = snapshot;
		online = true;
		error = "";
	} catch (e) {
		if (epoch !== loginEpoch) return;
		online = false;
		if (!stats) error = (e as Error).message;
	} finally {
		loading = false;
	}
}

function route() {
	const [page, value] = location.hash.slice(1).split("/");
	view = pages.includes(page as Page) ? (page as Page) : "home";
	id = view === "editor" && /^\d+$/.test(value) ? Number(value) : undefined;
	if (stats) void refresh();
	window.scrollTo(0, 0);
}

function lock() {
	loginEpoch++;
	refreshing = undefined;
	displayRequest?.abort();
	clearDisplay();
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

async function enter() {
	displayRequest?.abort();
	displayRequest = new AbortController();
	const signal = displayRequest.signal;
	await Promise.all([
		refresh(),
		loadDisplay(signal).catch(() => {
			if (!signal.aborted) toast("后台外观读取失败，请刷新重试", "error");
		}),
	]);
}

async function submitPassword(
	value: string,
	account = username,
	token?: string,
) {
	if (busy || (siteKey && !token)) return;
	sound("common");
	error = "";
	busy = true;
	try {
		await api("/login", {
			method: "POST",
			body: JSON.stringify({
				username: account.trim(),
				password: value,
				token,
			}),
		});
		username = account.trim();
		try { localStorage.setItem(accountKey, username); } catch { /* Optional. */ }
		password = "";
		loginEpoch++;
		refreshing = undefined;
		await enter();
		if (stats) finishLoginAudio();
	} catch (e) {
		sound("cancel");
		error = (e as Error).message;
	} finally {
		if (mobile && siteKey) {
			mobileToken = undefined;
			challengeVersion++;
		}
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
		!(e.target as Element)?.closest(
			"input,textarea,select,[contenteditable=true]",
		)
	) {
		e.preventDefault();
		location.hash = "home";
	}
}

onMount(() => {
	const stopDrag = installDragScroll();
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
	void api<{ authenticated: boolean; siteKey?: string }>("/session")
		.then(async (session) => {
			siteKey = session.siteKey;
			if (session.authenticated) await enter();
			else if (!mobile) await loadLogin().catch(() => {});
		})
		.catch((reason) => {
			error = reason.message;
		})
		.finally(() => {
			loading = false;
		});
	const visible = () => {
		if (stats && !document.hidden) void refresh();
	};
	let idleSeconds = 0;
	const interval = setInterval(() => {
		if (view === "status" || view === "home" || ++idleSeconds >= 15) {
			idleSeconds = 0;
			visible();
		}
	}, 1000);
	document.addEventListener("visibilitychange", visible);
	return () => {
		closeLoginAudio();
		clearTimeout(noticeTimer);
		clearInterval(interval);
		stopDrag();
		displayRequest?.abort();
		document.removeEventListener("visibilitychange", visible);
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
	<Entry {siteKey} {loading} {busy} {error} bind:username onlogin={submitPassword} authenticated={!!stats} onentered={()=>entered=true}/>
{:else if loading}
	<div class="gate"><RefreshCw class="spinner" /> 连接管理服务</div>
{:else if !stats}
	<main class="gate">
		<div class="gate-art" aria-hidden="true"></div>
		<form class="access stack" onsubmit={(event)=>{event.preventDefault();void submitPassword(password, username, mobileToken)}}>
			<div class="row"><img src={avatar.src} width="50" height="50" alt="" /><div><b>GuFengQwQ</b><div class="micro">CONSOLE</div></div>
				<button type="button" class="mobile-sound" aria-label={$levels.muted?"开启登录声音":"静音"} onclick={()=>{changeSound({muted:!$levels.muted});sound("common")}}>
					{#if $levels.muted}<VolumeX size={20}/>{:else}<Volume2 size={20}/>{/if}
				</button>
			</div>
			<h1>管理登录</h1>
			<label class="field" for="username">管理账号</label>
			<input id="username" name="username" maxlength="64" required autocomplete="username" bind:value={username} />
			<label class="field" for="password">管理密码</label>
			<div class="pass row"><KeyRound size={18}/><input id="password" name="password" type={reveal?"text":"password"} autocomplete="current-password" required bind:value={password}/>
				<button type="button" aria-label={reveal?"隐藏密码":"显示密码"} onclick={()=>reveal=!reveal}>{#if reveal}<EyeOff size={19}/>{:else}<Eye size={19}/>{/if}</button></div>
			{#if siteKey}
				{#key challengeVersion}
					<Turnstile {siteKey} onToken={(value) => mobileToken = value} />
				{/key}
			{/if}
			{#if error}<div role="alert" class="row"><CircleAlert size={17}/>{error}</div>{/if}
			<button class="btn primary" disabled={busy || (!!siteKey && !mobileToken)}>{busy?"验证中…":"进入后台"}<ArrowRight size={19}/></button>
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
						<a href={blogUrl("/")} class="row blog-link" target="_blank" rel="noreferrer">博客 <ArrowUpRight size={16}/></a>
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
