<script lang="ts" module>
interface TurnstileClient {
	render: (
		node: HTMLElement,
		options: {
			sitekey: string;
			action: string;
			size: "compact" | "flexible";
			theme: "light";
			callback: (token: string) => void;
			"error-callback": () => boolean;
			"expired-callback": () => void;
			"timeout-callback": () => void;
		},
	) => string;
	remove: (id: string) => void;
}
let pending: Promise<TurnstileClient> | undefined;

function client() {
	if (pending) return pending;
	pending = new Promise<TurnstileClient>((resolve, reject) => {
		const script = document.createElement("script");
		const timeout = window.setTimeout(fail, 15000);
		function fail() {
			clearTimeout(timeout);
			script.onload = script.onerror = null;
			script.remove();
			pending = undefined;
			reject(new Error("验证服务加载失败"));
		}
		script.async = true;
		script.src =
			"https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
		script.onerror = fail;
		script.onload = () => {
			const api = (window as Window & { turnstile?: TurnstileClient })
				.turnstile;
			if (!api) return fail();
			clearTimeout(timeout);
			resolve(api);
		};
		document.head.append(script);
	});
	return pending;
}
</script>

<script lang="ts">
import { onMount } from "svelte";

let {siteKey, onToken}: {siteKey: string; onToken: (token: string | undefined) => void} = $props();
let mount: HTMLDivElement;
let failed = $state(false);
let generation = 0;
let dispose: (() => void) | undefined;

async function start() {
	const current = ++generation;
	dispose?.();
	dispose = undefined;
	onToken(undefined);
	failed = false;
	const expire = () => {
		if (generation === current) onToken(undefined);
	};
	const retry = () => {
		if (generation === current) {
			expire();
			failed = true;
		}
		return true;
	};
	try {
		const api = await client();
		if (generation !== current) return;
		const id = api.render(mount, {
			sitekey:siteKey,
			action:"login",
			size: mount.clientWidth < 300 ? "compact":"flexible",
			theme:"light",
			callback(token) {
				if (generation !== current) return;
				failed = false;
				onToken(token);
			},
			"expired-callback":expire,
			"timeout-callback":retry,
			"error-callback":retry,
		});
		dispose=()=>api.remove(id);
	} catch {
		retry();
	}
}

onMount(()=>{
	void start();
	return ()=>{
		generation++;
		dispose?.();
	};
});
</script>

<div class="verification">
	<div bind:this={mount}></div>
	{#if failed}
		<div role="alert">验证未完成 <button type="button" onclick={start}>重新验证</button></div>
	{/if}
</div>
<style>
.verification{width:100%;max-width:420px;min-width:0;margin-inline:auto;font-size:14px}
.verification>div:first-child{display:flex;justify-content:center;min-height:65px}
.verification button{text-decoration:underline;text-underline-offset:3px}
</style>
