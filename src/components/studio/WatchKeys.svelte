<script lang="ts">
import {
	ChevronsDown,
	ChevronsUp,
	Expand,
	Image,
	Radio,
	Shrink,
	SquareArrowOutUpRight,
} from "lucide-svelte";
import book from "@/assets/studio-watch/adventurebook_icon.png?url";
import graph from "@/assets/studio-watch/btn_hubdata.png?url";
import tree from "@/assets/studio-watch/btn_techtree.png?url";
import drafts from "@/assets/studio-watch/checkin_icon.png?url";
import system from "@/assets/studio-watch/icon_equipmake.png?url";
import map from "@/assets/studio-watch/map_icon.png?url";
import write from "@/assets/studio-watch/mission_icon.png?url";
import button1 from "@/assets/studio-watch/rightbutton_bg01.png?url";
import button2 from "@/assets/studio-watch/rightbutton_bg02.png?url";
import button3 from "@/assets/studio-watch/rightbutton_bg03.png?url";
import button4 from "@/assets/studio-watch/rightbutton_bg04.png?url";
import chat from "@/assets/studio-watch/sns_icon.png?url";
import storage from "@/assets/studio-watch/storage_icon.png?url";
import friend from "@/assets/studio-watch/ui_main_menu_friend_btn.png?url";
import settings from "@/assets/studio-watch/ui_main_menu_option_btn.png?url";
import leftArc from "@/assets/studio-watch/watchfactory_bg.png?url";
import rightArc from "@/assets/studio-watch/watchfactory_r_bg.png?url";
import archive from "@/assets/studio-watch/wiki_icon.png?url";
import { type Status, toast } from "./client";
import type { Page } from "./menu";
import { menu } from "./menu";
import { blogUrl } from "./urls";
import { maxToolOffset, toolPosition, toolScroll } from "./watch-scroll";

let { stats, view }: { stats: Status; view: Page } = $props();
// Shadow pivots, sizes and glyph offsets from canvas_watch/LeftBottomNode.
// Front faces sit a second transform above the translucent base.
const left = [
	{
		page: "editor",
		icon: write,
		base: button1,
		x: -588.55,
		y: -218.41,
		w: 290.88,
		h: 162.96,
		gx: 2,
		gy: -14,
		ty: 32.59,
	},
	{
		page: "posts",
		icon: archive,
		base: button2,
		x: -645.5,
		y: -54.13,
		w: 234.81,
		h: 164.71,
		gx: 2,
		gy: -14,
		ty: 32.59,
	},
	{
		page: "comments",
		icon: chat,
		base: button3,
		x: -652.94,
		y: 112.77,
		w: 240.06,
		h: 168.22,
		gx: 2,
		gy: -14,
		ty: 32.59,
	},
	{
		page: "friends",
		icon: friend,
		base: button4,
		x: -610.01,
		y: 257.34,
		w: 261.97,
		h: 127.04,
		gx: 2,
		gy: -13,
		ty: 30,
	},
] as const;
let fullscreen = $state(!!document.fullscreenElement);
const right = [
	{ href: "#drafts", name: "草稿箱", icon: drafts },
	{ href: "#files", name: "文件上传", icon: storage },
	{ href: "#images", name: "图片上传", symbol: Image },
	{ href: "#settings", name: "站点设置", icon: settings },
	{ href: "#status", name: "运行状态", icon: system },
	{ href: "#home", name: "地图", icon: map },
	{ href: "/", name: "博客首页", symbol: SquareArrowOutUpRight },
	{ href: "/archive/", name: "文章归档", icon: book },
	{ href: "/search/", name: "站内搜索", icon: archive },
	{ href: "/friends/", name: "查看友链", icon: friend },
	{ href: "/rss.xml", name: "RSS", symbol: Radio },
	{ href: "fullscreen", name: "全屏", symbol: Expand },
];
let offset = $state(0);
let dragging = $state(false);

function displayTools(position: number, moving: boolean) {
	offset = position;
	dragging = moving;
}

async function toggleFullscreen() {
	try {
		if (document.fullscreenElement) await document.exitFullscreen();
		else await document.documentElement.requestFullscreen();
	} catch {
		toast("当前浏览器不支持切换全屏", "error");
	}
}
</script>
<svelte:document onfullscreenchange={()=>fullscreen=!!document.fullscreenElement}/>

<nav class="watch-left" aria-label="内容管理">
    {#each left as tile,i}
        <a href={"#"+tile.page} aria-current={view===tile.page?"page":undefined}
            style:--frame={[31,33,35,40][i]} style:width={tile.w+"px"} style:height={tile.h+"px"}
            style:transform={"translate3d("+tile.x+"px,"+tile.y+"px,80px) translate(-50%,-50%)"}>
            <img class="base" src={tile.base} alt=""/>
            <span class="face">
                <img class="glass" src={tile.base} alt=""/>
                <img class="symbol" src={tile.icon} alt="" style:translate={tile.gx+"px "+tile.gy+"px"}/>
                <b style:translate={tile.gx+"px "+tile.ty+"px"}>{menu[tile.page].name}</b>
                {#if i===2&&stats.pending}<small>{stats.pending}</small>{/if}
            </span>
        </a>
    {/each}
</nav>
<nav class="watch-right" aria-label="工具" use:toolScroll={displayTools} class:dragging data-offset={offset}>
    <span class="scroll-surface" aria-hidden="true"></span>
    <button class="arrow up" type="button" aria-label="上一排" aria-disabled={offset===0}><ChevronsUp size={39} strokeWidth={4}/></button>
    {#each right as tile,i}
        {@const pos=toolPosition(Math.floor(i/2),offset)}
        {@const outside=tile.href.startsWith("/")}
        <div class="cell" style:--frame={[32,33,35,37,37,39][Math.floor(i/2)]} inert={pos.inert} class:peek={pos.clipped}
            style:--trim-top={pos.top+"px"} style:--trim-bottom={pos.bottom+"px"}
            style:transform={"translate3d("+(pos.x+(i%2?59.59:-59.59))+"px,"+pos.y+"px,"+pos.z+"px) translate(-50%,-50%)"}>
            {#snippet face()}
                <span class="base"></span>
                <span class="face">
                    <span class="glass"></span>
                    {#if tile.icon}<img class="symbol" src={tile.icon} alt=""/>
                    {:else if tile.symbol}
                        {@const Glyph=tile.href==="fullscreen"&&fullscreen?Shrink:tile.symbol}
                        <Glyph size={44} strokeWidth={3.2}/>
                    {/if}
                    <b>{tile.href==="fullscreen"&&fullscreen?"退出全屏":tile.name}</b>
                </span>
            {/snippet}
            {#if tile.href==="fullscreen"}
                <button onclick={toggleFullscreen}>{@render face()}</button>
            {:else}
                <a href={outside?blogUrl(tile.href):tile.href} draggable="false" target={outside?"_blank":undefined} rel="noreferrer"
                    aria-current={tile.href==="#"+view&&view!=="home"?"page":undefined}>
                    {@render face()}
                </a>
            {/if}
        </div>
    {/each}
    <button class="arrow down" type="button" aria-label="下一排" aria-disabled={offset===maxToolOffset}><ChevronsDown size={39} strokeWidth={4}/></button>
</nav>

<svg width="0" height="0" aria-hidden="true">
    <filter id="arc-gold" color-interpolation-filters="sRGB">
        <feColorMatrix values=".98 0 0 0 0 0 .855 0 0 0 0 0 .153 0 0 0 0 0 1 0"/>
    </filter>
</svg>
<nav class="watch-arcs" aria-label="资源管理">
    <a href="#images"><img class="arc-glass" src={leftArc} alt=""/><img src={tree} alt=""/><b>媒体库</b></a>
    <a href="#status"><img class="arc-glass" src={rightArc} alt=""/><img src={graph} alt=""/><b>运行状态</b></a>
</nav>

<style>
nav{position:absolute;inset:0;transform-style:preserve-3d;pointer-events:none}
nav a,nav button,.cell{position:absolute;left:50%;top:50%;color:#1b1b1b;transform-style:preserve-3d;outline:none}
.base,.face,.glass{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.base{opacity:.392}
.face{display:grid;place-items:center;transition:transform .167s cubic-bezier(.2,.85,.3,1),color .15s;transform:translate3d(-3.24px,-2.1px,26.28px)}
.glass{opacity:.91;filter:brightness(1.12);transition:filter .18s,opacity .18s}
.watch-left a:nth-child(-n+2) .glass{background: url("@/assets/studio-watch/deco_btn01.png") center/92% 89% no-repeat;background-blend-mode:multiply}
.watch-left a:nth-child(2) .glass{background-image:url("@/assets/studio-watch/deco_btn02.png")}
.symbol,b,.face :global(svg){position:absolute;pointer-events:none}
.symbol{width:66px;height:66px;object-fit:contain;filter:brightness(.11)}
.watch-left a:last-child .symbol{width:58px;height:58px}
b{font-size:22.78px;font-weight:600;white-space:nowrap;line-height:1.15}
small{position:absolute;right:27px;top:12px;font:700 17px Arial;background:#bd452d;color:white;padding:2px 7px;border-radius:3px}
:is(a,button):is(:hover,:focus-visible,[aria-current]) .glass{opacity:1;filter:brightness(1.28) drop-shadow(0 0 2px #fff) drop-shadow(0 0 14px #ffdc3488)}
:is(a,button):is(:hover,:focus-visible,[aria-current]) b{color:#735f10}
.watch-left a:is(:hover,:focus-visible) .face{transform:translate3d(-3.24px,-2.1px,31px)}
.watch-right {touch-action:none;user-select:none}
.scroll-surface {
    position:absolute;left:50%;top:50%;width:500px;height:680px;
    transform:translate3d(310px,-196px,60px);
    clip-path:polygon(32% 0,88% 0,100% 30%,98% 51%,81% 78%,61% 100%,0 100%,27% 74%,40% 51%,42% 25%);
    pointer-events:auto;cursor:grab;
}
.watch-right.dragging :is(.cell,.cell a,.cell button,.scroll-surface) {cursor:grabbing}
.cell{width:119.18px;height:119.18px}
.cell.peek :is(.base,.face) {
    --fade-in:clamp(0px,calc(2 * var(--trim-top)),20px);
    --fade-out:clamp(0px,calc(2 * (119.18px - var(--trim-bottom))),38px);
    mask-image:linear-gradient(transparent var(--trim-top),black calc(var(--trim-top) + var(--fade-in)),black calc(var(--trim-bottom) - var(--fade-out)),transparent var(--trim-bottom));
}
.watch-right.dragging .cell :is(a,button) .face {transform:translate3d(5px,-.5px,25px);transition:none}
.watch-right.dragging .cell :is(a,button):not([aria-current]) .glass{opacity:.84;filter:brightness(.925)}
.watch-right.dragging .cell :is(a,button):not([aria-current]) b{color:inherit}
.cell :is(button,a){inset:0;width:100%;height:100%}
.cell .face{transform:translate3d(5px,-.5px,25px)}
.cell .face b{translate:0 31px;font-size:18px}
.cell .symbol,.cell .face :global(svg){translate:0 -14.92px}
.cell .symbol{width:63px;height:63px}
.cell:nth-of-type(1) .symbol,.cell:nth-of-type(2) .symbol {width:51px;height:51px}
.cell:nth-of-type(4) .symbol,.cell:nth-of-type(10) .symbol {width:56px;height:56px}
.cell:nth-of-type(6) .symbol {width:67px;height:67px}
.cell .base,.cell .glass{background:url("@/assets/studio-watch/button_bg01.png") center/100% 100% no-repeat}
.cell .glass{opacity:.84;filter:brightness(.925)}
.cell :is(a,button):is(:hover,:focus-visible) .face{transform:translate3d(5px,-.5px,29px)}
:is(.cell,.watch-left) :is(button,a):active .face{transition-duration:.017s;transform:translateZ(6px)}
.arrow{width:320px;height:46px;color:white;display:grid;place-items:center;transform:translate3d(444px,-219px,95px);text-shadow:0 0 10px #fff}
.arrow:before{content:"";height:2px;width:100%;background:linear-gradient(90deg,#fff2,#fffd,#fff2);position:absolute}
.arrow :global(svg){filter:drop-shadow(0 0 4px #111)}
.arrow.down{transform:translate3d(329px,454px,95px)}
.arrow[aria-disabled=true]{opacity:.24;cursor:default}
.arrow[aria-disabled=false]:is(:hover,:focus-visible){color:#ffe553}
.watch-arcs a{width:297.43px;height:110px;transform:translate3d(-154.75px,399.8px,24px) translate(-50%,-50%);display:grid;place-items:center;color:white}
.watch-arcs a+a{transform:translate3d(150.33px,400px,24px) translate(-50%,-50%)}
.watch-arcs:before,.watch-arcs:after{content:"";position:absolute;left:50%;top:50%;pointer-events:none}
.watch-arcs:before{width:596px;height:111px;background:url("@/assets/studio-watch/deco_botton_ring.png") center/100% 100%;transform:translate3d(-50%,344px,-6px);opacity:.7}
.watch-arcs:after{width:749px;height:259px;transform:translate3d(-49%,266px,9.6px);background:url("@/assets/studio-watch/ui_main_menu_banner_bloom.png") center/100% 100%;opacity:.68}
.arc-glass{width:100%;height:100%;position:absolute;filter:url(#arc-gold);transition:filter .2s}
.watch-arcs a:is(:hover,:focus-visible) .arc-glass{filter:url(#arc-gold) brightness(1.18) drop-shadow(0 0 13px #efc800)}
.watch-arcs img+img{position:absolute;width:65px;height:60px;transform:translate3d(-16px,-12px,10px)}
.watch-arcs a+a img+img{transform:translate3d(22px,-15px,10px)}
.watch-arcs b{transform:translate3d(65px,-8px,10px);text-shadow:1px 1px 4px #18171360;font-size:19px}
.watch-arcs a+a b{transform:translate3d(-64px,-8px,10px)}
</style>