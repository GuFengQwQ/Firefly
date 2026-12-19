<script lang="ts">
import { Eye, EyeOff, LockKeyhole, QrCode, Signal, Volume2, VolumeX, X } from "lucide-svelte";
import { tick } from "svelte";
import panorama from "../../assets/studio-entry/Background.webp?url";
import arrival from "../../assets/studio-entry/bg_loading_default_1.webp?url";
import loadingIcon from "../../assets/studio-entry/cs_loading_icon.png?url";
import pig from "../../assets/studio-entry/emoji_u1f416.svg?url";
import signin from "../../assets/studio-entry/login_btn_logout.png?url";
import notice from "../../assets/studio-entry/login_btn_notice.png?url";
import fullscreen from "../../assets/studio-entry/login_btn_qr.png?url";
import settings from "../../assets/studio-entry/login_btn_setting.png?url";
import standing from "../../assets/studio-entry/stand.webp?url";
import walk from "../../assets/studio-entry/walk.webp?url";
import Appearance from "./Appearance.svelte";
import { actorMedia, reducedMotion } from "./appearance";
import { changeSound, levels, sound } from "./login-audio";
import Turnstile from "./Turnstile.svelte";
import { blogUrl, consoleOrigin } from "./urls";
import "./entry.css";

let {
	loading,
	busy,
	error,
	authenticated,
	siteKey,
	username = $bindable(),
	onlogin,
	onentered,
}: {
	loading: boolean;
	busy: boolean;
	error: string;
	authenticated: boolean;
	siteKey?: string;
	username: string;
	onlogin: (
		password: string,
		username?: string,
		token?: string,
	) => Promise<void>;
	onentered: () => void;
} = $props();

const blogAddress = blogUrl("/");
const consoleAddress = `${consoleOrigin}/`;
// Shared projection center (630, 423). Leave a margin for the edge shader
// around the widest silhouette, 736 units across at full extension.
const frame = { x: 258, y: 30, width: 744, height: 786 };
const viewBox = [frame.x, frame.y, frame.width, frame.height].join(" ");
const labels = {
	login: "管理员登录",
	settings: "登录设置",
	site: "站点公告",
	qr: "在手机上打开后台",
	recover: "忘记密码",
};
type Panel = keyof typeof labels;
let panel = $state<Panel>("login");
let popup: HTMLDialogElement;
let opened = $state(false);
let input = $state<HTMLInputElement>();
let accountInput = $state<HTMLInputElement>();
let password = $state("");
let token = $state<string | undefined>();
let challenge = $state(0);
const disabled = $derived(
	busy || !password || !username.trim() || (!!siteKey && !token),
);
let reveal = $state(false);
let submitted = $state(false);
let expanded = $state(!!document.fullscreenElement);
let displayError = $state("");
let failedMask = $state("");
let elapsed = $state(0);
let qr = $state("");
const reduced = $derived($reducedMotion);
const mask = $derived(reduced ? $actorMedia.still : $actorMedia.walk);
const fallback = $derived(reduced ? standing : walk);
const entering = $derived(authenticated && submitted && !reduced);

function closePanel() {
	if (!authenticated && opened) {
		sound("close");
		sound("popup-close");
	}
	opened = false;
	password = "";
	reveal = false;
	token = undefined;
}

async function openPanel(next: Panel, start = false) {
	if (loading || authenticated || busy) return;
	sound(start ? "enter" : "common");
	if (!popup.open) sound("popup-open");
	if (panel !== next) token = undefined;
	panel = next;
	await tick();
	if (!popup?.isConnected) return;
	if (!popup.open) popup.showModal();
	opened = true;
	if (next === "login") (username ? input : accountInput)?.focus();
	if (next === "qr" && !qr) {
		// Only a navigation link. No session, credentials or URL parameters.
		try {
			const { toDataURL } = await import("qrcode");
			qr = await toDataURL(consoleAddress, { width: 320, margin: 2 });
		} catch {
			qr = "unavailable";
		}
	}
}

async function login(event: SubmitEvent) {
	event.preventDefault();
	if (disabled) return;
	submitted = true;
	const begin = performance.now();
	try {
		await onlogin(password, username.trim(), siteKey ? token : undefined);
	} finally {
		elapsed = Math.round(performance.now() - begin);
		await tick();
		if (!authenticated && popup?.open) {
			// Each login attempt consumes its challenge, including failed attempts.
			token = undefined;
			challenge++;
			input?.focus();
			input?.select();
		}
	}
}

async function toggleFullscreen() {
	sound("common");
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
		void openPanel("login",true);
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

		<svg class="ef-walker" {viewBox} fill="none">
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
					<rect x="-360" y="320" width="1904" height="476" fill="url(#ef-horizon)" />
				</mask>
				<radialGradient id="ef-flare">
					<stop stop-color="white" />
					<stop offset=".24" stop-color="#dcf6ff" stop-opacity=".62" />
					<stop offset="1" stop-color="#72c0ff" stop-opacity="0" />
				</radialGradient>
				<filter id="ef-edge" filterUnits="userSpaceOnUse" {...frame} color-interpolation-filters="sRGB">
					<feTurbulence type="fractalNoise" baseFrequency=".012 .58" numOctaves="2" seed="11" result="grain" />
					<feComponentTransfer in="grain" result="scan">
						<feFuncR type="linear" slope="1.6" intercept="-.3" />
						<feFuncG type="linear" slope=".22" intercept=".39" />
					</feComponentTransfer>
					<feDisplacementMap in="SourceGraphic" in2="scan" scale="4.25" xChannelSelector="R" yChannelSelector="G" />
				</filter>
				<!-- Masks have different widths but share the same camera height. -->
				<mask id="ef-walk" maskUnits="userSpaceOnUse" style="mask-type:alpha" {...frame}>
					{#if !loading && !authenticated}
						<image href={mask && mask !== failedMask ? mask : fallback}
							{...frame} preserveAspectRatio="xMidYMid meet"
							onerror={() => { failedMask = mask; }} />
					{/if}
				</mask>
			</defs>
			<g class="ef-silhouette" filter="url(#ef-edge)">
				<g mask="url(#ef-walk)">
					<rect {...frame} fill="url(#ef-sky)" />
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
		<button class="ef-start" onclick={() => openPanel("login",true)}>
			<span>点击进入<i></i></span>
		</button>
		<nav class="ef-rail" aria-label="登录选项">
			<button onclick={() => openPanel("site")}>公告<i><img src={notice} alt="" /></i></button>
			<button onclick={() => openPanel("settings")}>设置<i><img src={settings} alt="" /></i></button>
			{#if document.fullscreenEnabled}
				<button onclick={toggleFullscreen}>{expanded ? "窗口" : "全屏"}<i><img src={fullscreen} alt="" /></i></button>
			{/if}
			<button onclick={() => openPanel("login")}>登录<i><img src={signin} alt="" /></i></button>
		</nav>
		<a class="ef-power" href={blogAddress} aria-label="返回博客" title="返回博客" onclick={()=>sound("common")}></a>
		<button class="ef-sound" type="button" aria-label={$levels.muted?"开启登录声音":"静音"} title={$levels.muted?"开启登录声音":"静音"}
			onclick={()=>{changeSound({muted:!$levels.muted});sound("common")}}>
			{#if $levels.muted}<VolumeX/>{:else}<Volume2/>{/if}
		</button>
		{#if error || displayError}
			<p class="ef-error" role="alert">{error || displayError}</p>
		{/if}
	{/if}
	<div class="ef-host">GuFengQwQ · console.gufengqwq.top</div>

	<dialog class="ef-popup" class:ef-display={panel === "settings"} aria-label={labels[panel]} bind:this={popup}
		oncancel={(event) => {if (busy) event.preventDefault();}}
		onclose={closePanel}>
		<header class="ef-dialog-head">
			<span class="ef-brand">
				<svg viewBox="0 0 44 36" width="44" height="36" aria-hidden="true" fill="currentColor">
					<path d="M15 2h28l-7 7H18l-8 8-2 10h16l6-6H17l7-7h19L24 34H0l4-21Z" />
					<path fill="#ffdf00" d="M36 27h7l-7 7h-7Z" />
				</svg>
				<span>GuFengQwQ</span>
				<b>{labels[panel]}</b>
			</span>
			<button class="ef-cancel" type="button" aria-label="取消" disabled={busy} onclick={() => popup.close()}>
				<X size={27} strokeWidth={1.5} />
			</button>
		</header>
		{#if panel === "login"}
			<form class="ef-credentials" onsubmit={login}>
				<button type="button" class="ef-qr-corner" title="在手机上打开后台" aria-label="在手机上打开后台"
					disabled={busy} onclick={() => openPanel("qr")}>
					<QrCode strokeWidth={2.6} />
				</button>
				<label class="ef-key">
					<i class="ef-user"></i>
					<input id="username" name="username" autocomplete="username" maxlength="64" aria-label="管理账号"
						placeholder="请输入管理账号" bind:this={accountInput} bind:value={username} disabled={busy} required />
				</label>
				<div class="ef-key">
					<LockKeyhole aria-hidden="true" strokeWidth={2} />
					<input id="password" name="password" autocomplete="current-password" maxlength="1024"
						placeholder="请输入博客管理密码" aria-label="博客管理密码"
						bind:this={input} bind:value={password} type={reveal ? "text" : "password"}
						disabled={busy} required />
					<button type="button" onclick={() => {sound("common");reveal = !reveal}}
						aria-label={reveal ? "隐藏密码" : "显示密码"}>
						{#if reveal}<Eye size={20} />{:else}<EyeOff size={20} />{/if}
					</button>
				</div>
				{#if siteKey && opened}
					<div class="ef-challenge">
						{#key challenge}
							<Turnstile {siteKey} onToken={(value) => token = value} />
						{/key}
					</div>
				{/if}
				{#if error}<p role="alert">{error}</p>{/if}
				<button class="primary" type="submit" {disabled}>{busy ? "登录中…" : "登录"}</button>
				<div class="ef-login-links">
					<button type="button" disabled={busy} onclick={() => openPanel("recover")}>忘记密码？</button>
				</div>
			</form>
		{:else}
			<div class="ef-popup-content" class:ef-recover={panel === "recover"}>
				{#if panel === "settings"}
					<Appearance login />
					<div class="ef-mix">
						{#each ["music","effects"] as item}
							{@const channel = item==="music"?"music":"effects"}
							<label>
								<span>{channel==="music"?"登录音乐":"操作音效"}</span>
								<input type="range" min="0" max="100" value={$levels[channel]} aria-label={channel==="music"?"登录音乐":"操作音效"}
									oninput={(event)=>changeSound({[channel]:event.currentTarget.valueAsNumber,muted:false})}
									onchange={()=>{if(channel==="effects")sound("confirm")}} />
								<output>{$levels[channel]}</output>
							</label>
						{/each}
					</div>
				{:else if panel === "qr"}
					<div class="ef-qr">
						{#if qr === "unavailable"}
							<p>二维码生成失败，请在手机上打开 {consoleAddress}</p>
						{:else if qr}
							<img width="180" height="180" src={qr} alt="GuFengQwQ 博客管理后台地址" />
							<p>扫码打开小枫的后台，再输入管理账号和密码。</p>
						{:else}
							<p role="status">正在生成二维码…</p>
						{/if}
					</div>
				{:else if panel === "recover"}
					<img src={pig} width="128" height="128" alt="🐖" draggable="false" />
					<p>站长可在服务器上重置管理密码，重启后台服务后生效。</p>
				{:else}
					<p>这里是小枫的管理入口，阅读文章和发表评论无需登录，请返回博客</p>
				{/if}
				<footer class:ef-notice-actions={panel === "site"}>
					{#if panel === "site"}<a href={blogAddress}>返回博客</a>{/if}
					{#if panel === "qr" || panel === "recover"}
						<button class="primary" onclick={() => openPanel("login")}>返回登录</button>
					{:else}
						<button class="primary" onclick={() => popup.close()}>确定</button>
					{/if}
				</footer>
			</div>
		{/if}
	</dialog>
	{#if entering}
		<button class="ef-arrival" aria-label="跳过加载动画" onclick={() => onentered()}>
			<span class="ef-arrival-brand"></span>
			<span class="ef-tip">
				<i aria-hidden="true"></i>
				<strong>笨比小枫的后台</strong>
				<span>不笨喵</span>
			</span>
			<span class="ef-progress">
				<i></i>
				<span>NOW LOADING...</span>
			</span>
			<span class="ef-session" title="登录请求耗时和当前管理账号">
				<Signal aria-hidden="true" strokeWidth={3.6} />{elapsed}ms
				<span>UID: {username.trim()}</span>
			</span>
		</button>
	{/if}
</div>
