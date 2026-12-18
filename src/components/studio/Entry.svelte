<script lang="ts">
import { Eye, EyeOff } from "lucide-svelte";
import { tick } from "svelte";
import panorama from "../../assets/studio-entry/Background.webp?url";
import arrival from "../../assets/studio-entry/bg_loading_map01_lv001_1.webp?url";
import loadingIcon from "../../assets/studio-entry/cs_loading_icon.png?url";
import signin from "../../assets/studio-entry/login_btn_logout.png?url";
import notice from "../../assets/studio-entry/login_btn_notice.png?url";
import fullscreen from "../../assets/studio-entry/login_btn_qr.png?url";
import refresh from "../../assets/studio-entry/login_btn_repair.png?url";
import settings from "../../assets/studio-entry/login_btn_setting.png?url";
import standing from "../../assets/studio-entry/stand.webp?url";
import walk from "../../assets/studio-entry/walk.webp?url";
import "./entry.css";

let {
	loading,
	busy,
	error,
	authenticated,
	onlogin,
	onentered,
}: {
	loading: boolean;
	busy: boolean;
	error: string;
	authenticated: boolean;
	onlogin: (password: string) => Promise<void>;
	onentered: () => void;
} = $props();

type Panel = "login" | "settings" | "site";
let panel = $state<Panel>("login");
let popup: HTMLDialogElement;
let input = $state<HTMLInputElement>();
let password = $state("");
let reveal = $state(false);
let submitted = $state(false);
let reduced = $state(
	window.matchMedia("(prefers-reduced-motion: reduce)").matches,
);
let expanded = $state(!!document.fullscreenElement);
let displayError = $state("");
const entering = $derived(authenticated && submitted && !reduced);
const title = $derived(
	panel === "login"
		? "管理员登录"
		: panel === "settings"
			? "显示设置"
			: "站点公告",
);

async function openPanel(next: Panel) {
	if (loading || authenticated) return;
	panel = next;
	await tick();
	if (!popup?.isConnected) return;
	popup.showModal();
	if (next === "login") input?.focus();
}

async function login(event: SubmitEvent) {
	event.preventDefault();
	if (busy || !password) return;
	submitted = true;
	await onlogin(password);
	if (!authenticated && popup.open) {
		input?.focus();
		input?.select();
	}
}

async function toggleFullscreen() {
	displayError = "";
	try {
		if (document.fullscreenElement) await document.exitFullscreen();
		else await document.documentElement.requestFullscreen();
	} catch {
		displayError = "浏览器未允许切换全屏";
	}
}

function keydown(event: KeyboardEvent) {
	if (
		event.defaultPrevented ||
		event.isComposing ||
		popup?.open ||
		event.repeat
	)
		return;
	if (entering && (event.key === "Escape" || event.key === "Enter")) {
		event.preventDefault();
		onentered();
	} else if (event.key === "Enter" && event.target === document.body) {
		void openPanel("login");
	}
}

// A restored session goes directly to the dial. Only a password login plays the transition.
$effect(() => {
	if (loading || !authenticated) return;
	popup?.close();
	if (!entering) {
		onentered();
		return;
	}
	const timer = setTimeout(onentered, 1850);
	return () => clearTimeout(timer);
});
</script>

<svelte:head>
    {#if !reduced && !loading && !authenticated}
        <link rel="prefetch" as="image" href={arrival} />
        <link rel="prefetch" as="image" href={loadingIcon} />
    {/if}
</svelte:head>
<svelte:window onkeydown={keydown} />
<svelte:document onfullscreenchange={() => (expanded = !!document.fullscreenElement)} />

<div class="ef-entry" class:reduced class:entering>
	<div class="ef-scene" aria-hidden="true">
		<div class="ef-floor">
			{#each Array(15) as _, i}
				<div style:--row={i / 15}></div>
			{/each}
		</div>

		<svg class="ef-walker" viewBox="470 30 320 786" fill="none">
			<defs>
				<linearGradient id="ef-sky" x2="0" y2="1">
					<stop stop-color="#2c4768" />
					<stop offset=".27" stop-color="#759bc3" />
					<stop offset=".53" stop-color="#bfd7ec" />
					<stop offset=".79" stop-color="#748ca8" />
					<stop offset="1" stop-color="#17212e" />
				</linearGradient>
				<linearGradient id="ef-horizon" x2="0" y2="1">
					<stop stop-color="white" stop-opacity="0" />
					<stop offset=".44" stop-color="white" />
					<stop offset=".75" stop-color="white" />
					<stop offset="1" stop-color="white" stop-opacity=".24" />
				</linearGradient>
				<mask id="ef-landscape-fade">
					<rect x="0" y="320" width="1830" height="476" fill="url(#ef-horizon)" />
				</mask>
				<radialGradient id="ef-flare">
					<stop stop-color="white" />
					<stop offset=".24" stop-color="#dcf6ff" stop-opacity=".62" />
					<stop offset="1" stop-color="#72c0ff" stop-opacity="0" />
				</radialGradient>
				<filter id="ef-edge" filterUnits="userSpaceOnUse" x="471" y="34" width="318" height="782" color-interpolation-filters="sRGB">
					<feTurbulence type="fractalNoise" baseFrequency=".012 .58" numOctaves="2" seed="11" result="grain" />
					<feComponentTransfer in="grain" result="scan">
						<feFuncR type="linear" slope="1.6" intercept="-.3" />
						<feFuncG type="linear" slope=".22" intercept=".39" />
					</feComponentTransfer>
					<feDisplacementMap in="SourceGraphic" in2="scan" scale="4.25" xChannelSelector="R" yChannelSelector="G" />
				</filter>
				<!-- Offline projection of 11 skinned meshes. The walk cycle has
                     64 distinct frames at 60 Hz, followed by a duplicate of frame 0. -->
                <mask id="ef-walk" maskUnits="userSpaceOnUse" mask-type="alpha" x="470" y="30" width="320" height="786">
                    <image href={reduced ? standing : walk} x="470" y="30" width="320" height="786" />
                </mask>
			</defs>
			<g class="ef-silhouette" filter="url(#ef-edge)">
				<g mask="url(#ef-walk)">
					<rect x="470" y="30" width="320" height="786" fill="url(#ef-sky)" />
					<image class="ef-panorama" href={panorama} x="-360" y="320" width="1904" height="476" mask="url(#ef-landscape-fade)" />
					<ellipse class="ef-sun" cx="680" cy="215" rx="166" ry="169" fill="url(#ef-flare)" />
					<g class="ef-shaft">
						<g transform="rotate(24,655,241)">
							<ellipse cx="648" cy="208" rx="52" ry="210" fill="url(#ef-flare)" />
							<ellipse cx="646" cy="241" rx="17" ry="215" fill="url(#ef-flare)" />
							<ellipse cx="668" cy="265" rx="8" ry="148" fill="url(#ef-flare)" />
							<ellipse cx="689" cy="288" rx="3" ry="192" fill="url(#ef-flare)" />
						</g>
					</g>
					<ellipse class="ef-glint" cx="620" cy="308" rx="178" ry="17" fill="url(#ef-flare)" />
				</g>
			</g>
		</svg>
		<div class="ef-paper"></div>
		<div class="ef-axes"><i></i><i></i><i></i><i></i></div>
		<div class="ef-stripe">
			<div class="ef-burst ef-left"></div><div class="ef-burst ef-right"></div>
			<div class="ef-line"></div>
			<div class="ef-mark"><div></div></div>
		</div>
		<div class="ef-studio"></div>
	</div>

	{#if loading || authenticated}
		<div class="ef-wait" role="status">正在加载<i></i></div>
	{:else}
		<button class="ef-start" onclick={() => openPanel("login")}>
			<span>点击进入<i></i></span>
		</button>
		<nav class="ef-rail" aria-label="登录选项">
			<button onclick={() => openPanel("site")}>公告<i><img src={notice} alt="" /></i></button>
			<button onclick={() => openPanel("settings")}>设置<i><img src={settings} alt="" /></i></button>
			<button onclick={() => location.reload()}>刷新<i><img src={refresh} alt="" /></i></button>
			{#if document.fullscreenEnabled}
				<button onclick={toggleFullscreen}>{expanded ? "窗口" : "全屏"}<i><img src={fullscreen} alt="" /></i></button>
			{/if}
			<button onclick={() => openPanel("login")}>登录<i><img src={signin} alt="" /></i></button>
		</nav>
		<a class="ef-power" href="/" aria-label="返回博客" title="返回博客"></a>
		<button class="ef-server" onclick={() => openPanel("site")}>博客管理<i></i></button>
		{#if error || displayError}
			<p class="ef-error" role="alert">{error || displayError}</p>
		{/if}
	{/if}
	<div class="ef-host">Firefly Studio · {location.hostname || "博客管理"}</div>

	<dialog class="ef-popup" aria-label={title} bind:this={popup}
		oncancel={(event) => {if (busy) event.preventDefault();}}
		onclose={() => {password = ""; reveal = false;}}>
		<header>{title}<small>FIREFLY STUDIO</small></header>
		{#if panel === "login"}
			<form onsubmit={login}>
				<label for="password">博客管理密码</label>
				<div class="ef-key">
					<input id="password" name="password" autocomplete="current-password"
						bind:this={input} bind:value={password} type={reveal ? "text" : "password"}
						disabled={busy} required />
					<button type="button" onclick={() => (reveal = !reveal)}
						aria-label={reveal ? "隐藏密码" : "显示密码"}>
						{#if reveal}<EyeOff size={20} />{:else}<Eye size={20} />{/if}
					</button>
				</div>
				{#if error}<p role="alert">{error}</p>{/if}
				<footer>
					<button class="ef-cancel" type="button" disabled={busy} onclick={() => popup.close()}>取消</button>
					<button class="primary" type="submit" disabled={busy}>{busy ? "登录中…" : "登录"}</button>
				</footer>
			</form>
		{:else}
			{#if panel === "settings"}
				<label class="ef-option"><input type="checkbox" bind:checked={reduced} /> 减少登录界面动效</label>
			{:else}
				<p>{location.hostname} · Firefly Studio</p>
				<p>这里是站长的博客管理入口。阅读文章和发表评论无需登录。</p>
			{/if}
			<footer>
				{#if panel === "site"}<a href="/">返回博客</a>{/if}
				<button class="primary" onclick={() => popup.close()}>确定</button>
			</footer>
		{/if}
	</dialog>
	{#if entering}
		<button class="ef-arrival" aria-label="跳过加载动画" onclick={() => onentered()}>
			<span class="ef-arrival-brand"></span>
			<span class="ef-tip">
				<strong>Firefly Studio</strong>
				<span>在表盘上选择功能，按 Esc 返回。</span>
			</span>
			<span class="ef-progress">LOADING…</span>
		</button>
	{/if}
</div>
