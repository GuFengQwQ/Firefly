<script lang="ts">
import { ArrowUpRight, ChevronRight, LogOut, PenLine } from "lucide-svelte";
import avatar from "@/assets/images/avatar.webp";
import type { Status } from "./client";
import { menu, type Page } from "./menu";
import { blogUrl } from "./urls";

let { view, stats, logout }: { view: Page; stats: Status; logout: () => void } =
	$props();
const shortcuts: Page[] = ["images", "files", "friends", "settings"];
const dock: Page[] = ["home", "posts", "comments", "settings"];
</script>
{#if view==="home"}
	<main class="mobile-hub stack">
		<header class="toolbar">
			<a href={blogUrl("/")} class="row"><img src={avatar.src} alt="" width="45" height="45"/><strong>GuFengQwQ</strong><ArrowUpRight size={17}/></a>
			<button class="btn" aria-label="退出登录" onclick={logout}><LogOut size={20}/></button>
		</header>
		<h1>{stats.title}</h1>
		<div class="tiles">
			<a class="count" href="#posts"><b>{stats.posts}</b>已发布</a>
			<a class="count" href="#drafts"><b>{stats.drafts}</b>草稿</a>
			<a class="count" href="#comments"><b>{stats.pending}</b>待审核</a>
		</div>
		<a class="signal row" href="#status">
			<svg width="60" height="60" viewBox="0 0 64 64" aria-hidden="true">
				<path fill="#c5eed5" d={Array.from({length:96},(_,i)=> {
					const r=29+2.4*Math.cos(i*Math.PI/4);
					return (i?"L":"M")+(32+r*Math.cos(i*Math.PI/48))+","+(32+r*Math.sin(i*Math.PI/48));
				}).join("")+"Z"}/>
				<path d="M14 34h9l5-14 8 25 5-13h9" stroke="#145540" fill="none" stroke-width="3.3" stroke-linecap="round" stroke-linejoin="round"/>
			</svg>
			<div class="readings"><strong>运行状态</strong><small>CPU {stats.cpu}%　内存 {Math.round(stats.memUsed/stats.memTotal*100)}%</small></div>
			<ChevronRight/>
		</a>
		<section class="utility">
			{#each shortcuts as key}
				{@const Icon = menu[key].icon}
				<a href={"#"+key} class="row"><Icon size={21}/>{menu[key].name}<ChevronRight size={17}/></a>
			{/each}
		</section>
		<a href="#editor" class="btn primary write"><PenLine size={22}/> 写文章</a>
	</main>
{/if}
{#if view!=="editor"}
	<nav class="mobile-dock" aria-label="快捷导航">
		{#each dock as key}
			{@const Icon = menu[key].icon}
			<a href={"#"+key} aria-current={view===key?"page":undefined}><span><Icon size={22}/></span>{key==="home"?"首页":key==="posts"?"文章":key==="comments"?"评论":"设置"}</a>
		{/each}
	</nav>
{/if}
<style>
	.mobile-hub{gap:18px;padding:22px 18px 128px}
	.mobile-hub img{border-radius:50%}
	.mobile-hub header button{min-width:48px;min-height:48px;padding:0;background:#efe4df}
	.mobile-hub h1{font-size:clamp(29px,8vw,38px);letter-spacing:-1px;line-height:1.25;margin:6px 0;overflow-wrap:anywhere}
	.tiles{display:flex;gap:4px}
	.count{display:grid;gap:5px;flex:1;padding:20px 8px 18px;text-align:center;border-radius:9px;background:#ffdbce;color:#6d2814;font-size:14px;font-weight:550;transition:border-radius .25s}
	.count:first-child{border-radius:30px 9px 9px 30px;background:#913e23;color:#fff7f2}
	.count:last-child{border-radius:9px 30px 30px 9px;background:#ffe79b;color:#51420e}
	.count:active,.utility a:active{border-radius:40px}
	.count b{font-size:39px;line-height:1.1;font-weight:650}
	.signal{padding:15px;gap:15px;background:#dff0e6;color:#163d30;border-radius:30px}
	.readings{display:grid;gap:5px;flex:1}
	.readings small{font-size:14px}
	.utility{display:grid;gap:3px;border-radius:26px;overflow:hidden}
	.utility a{padding:18px;background:#f6eae5;border-radius:5px;font-weight:550;gap:13px;transition:border-radius .25s}
	.utility a :global(svg:last-child){margin-left:auto}
	.write{align-self:end;min-height:60px;padding-inline:27px;border-radius:22px;box-shadow:0 3px 6px #53190430;gap:11px}
	.mobile-dock{position:fixed;z-index:18;bottom:max(12px,env(safe-area-inset-bottom));left:50%;translate:-50% 0;width:min(calc(100% - 24px),416px);display:flex;align-items:center;background:#efe0dafa;box-shadow:0 3px 16px #451c1230;border-radius:50px;padding:7px 11px;backdrop-filter:blur(10px)}
	.mobile-dock a{display:grid;justify-items:center;gap:2px;font-size:12px;flex:1;font-weight:600}
	.mobile-dock span{display:grid;place-items:center;width:min(56px,15vw);height:34px;border-radius:25px;transition:background .22s,border-radius .22s}
	.mobile-dock a[aria-current] span{background:#ffc6ae;color:#662308}
	.mobile-dock a:active span{border-radius:9px;background:#fff}
	@media(max-height:520px) {
		.mobile-dock{position:static;translate:none;margin:6px auto 8px}
		.mobile-hub{padding:10px 18px 24px;gap:10px;overflow-y:auto}
		.mobile-hub h1{font-size:27px}
		.count{padding-block:10px}
		.count b{font-size:28px}
		.signal{padding:9px 15px}
	}
</style>
