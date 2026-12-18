<script lang="ts">
import { onMount } from "svelte";
import avatar from "@/assets/images/avatar.webp";
import frame from "@/assets/studio-watch/icon_user_avatar_frame_endfield_1.png?url";
import meter from "@/assets/studio-watch/item_ap.png?url";
import power from "@/assets/studio-watch/quit_icon.png?url";
import logo from "@/assets/studio-watch/ui_main_menu_logo_icon.png?url";
import { backdrop } from "./appearance";
import type { Status } from "./client";
import { namecard } from "./namecards";
import { blogUrl } from "./urls";

let {
	stats,
	logout,
	online,
}: { stats: Status; logout: () => void; online: boolean } = $props();
let now = $state(new Date());
const card = $derived(namecard($backdrop.profileCard));
const time = new Intl.DateTimeFormat("en-GB", {
	hour: "2-digit",
	minute: "2-digit",
	second: "2-digit",
	hourCycle: "h23",
});
const day = new Intl.DateTimeFormat("en-US", { weekday: "short" });
const date = new Intl.DateTimeFormat("en-US", {
	month: "short",
	day: "numeric",
});
let disk = $derived(
	stats.diskTotal
		? Math.round(100 * (1 - stats.diskUsed / stats.diskTotal))
		: 0,
);
let ram = $derived(Math.round((100 * stats.memUsed) / stats.memTotal));
onMount(() => {
	const timer = setInterval(() => (now = new Date()), 1000);
	return () => clearInterval(timer);
});
</script>

<a class="watch-name" href={blogUrl("/")} target="_blank" rel="noreferrer">
    <b>GuFengQwQ</b>
    <span>· CONSOLE</span>
</a>
<a class="telemetry" href="#status" aria-label="服务器资源">
    <span>DISK <strong>{disk}%</strong> FREE</span>
    <span>RAM <strong>{ram}%</strong> PRESSURE</span>
</a>
<span class="watch-usage"><img alt="理智" src={meter}/>325/799</span>
<a class="watch-clock" href="#status" aria-label="查看运行状态">
    <time datetime={now.toISOString()}>
        <span>{day.format(now).toUpperCase()} <b>{date.format(now)}</b></span>
        <strong>{time.format(now)}</strong>
        <i style:--sec={now.getSeconds()*100/60+"%"}></i>
        <small>LOCAL TIME <b class:disconnected={!online}>{online?"ONLINE":"OFFLINE"}</b></small>
    </time>
</a>
<button class="watch-power" onclick={logout} title="退出登录" aria-label="退出登录"><img alt="" src={power}/></button>
<a class="watch-card" href="#settings" title="站点设置" style:--card-theme={card.color}>
    <div class="card-art" role="img" aria-label={card.name} data-card={card.id} style:--art={'url("'+card.image+'")'}></div>
    <div class="portrait">
        <img alt="" src={avatar.src}/>
        <img alt="" src={frame}/>
    </div>
    <b>GuFengQwQ</b>
    <strong aria-label="等级 120">120</strong>
    <span>Authority <em>MAX</em></span>
    <small>UID <span>▸ &nbsp; ADMINISTRATOR &nbsp; ◂</span></small>
</a>
<a class="watch-logo" href="#home" aria-label="返回地图"><img src={logo} alt="ENDFIELD"/></a>

<style>
a,button,.watch-usage{position:absolute;top:50%;left:50%;display:block;font-family:Arial,"Microsoft YaHei UI",sans-serif}
a:hover,button:hover{filter:brightness(1.15) drop-shadow(0 0 8px #ffda4266)}
.watch-name{transform:translate3d(-377px,-511px,55px)}
.watch-name b{font-size:34px;font-weight:800}
.watch-name span{display:block;color:#a8a7a3;font-size:13px;margin-top:7px;font-weight:600;letter-spacing:.5px}
.telemetry{transform:translate3d(-582px,-404px,93px);width:183px;display:grid;justify-items:end;gap:8px;font:700 11.5px Arial;color:#ddd}
.telemetry span{position:relative;background:#111e;border:1px solid #ffffff25;line-height:24px;padding:0 36px;text-align:center;white-space:nowrap;border-radius:3px}
.telemetry span:last-child{translate:-16px}
.telemetry span:before{content:"";position:absolute;inset:0 auto 0 0;width:10px;background:repeating-linear-gradient(-45deg,#ffa329 0 4px,transparent 4px 9px)}
.telemetry span:after{content:"×";position:absolute;right:7px;color:#999}
.telemetry strong{color:#edad72}
.watch-usage{pointer-events:none;display:flex;align-items:center;justify-content:flex-end;height:49px;width:268px;padding:0 18px 0 80px;background:#efefef23;border-radius:30px;font-weight:600;font-size:28px;transform:translate3d(101px,-506px,58px);white-space:nowrap}
.watch-usage img{position:absolute;left:8px;top:-9px;width:81px;filter:drop-shadow(0 0 9px #fff8)}
.watch-clock{width:340px;height:122px;transform:translate3d(619.21px,-326.95px,81px) translate(-50%,-50%) scale(1.1);border:1.5px solid #ffe84bc9;padding:6px;border-radius:17px}
.watch-clock:after{position:absolute;content:"";height:3px;width:308px;top:131px;left:14px;background:repeating-linear-gradient(90deg,#fff8 0 49px,transparent 49px 64px)}
time{position:relative;display:block;height:100%;padding:6px 14px;color:white;background:#0e0e0ec7;border:1px solid #b3b3b359;border-radius:12px;overflow:hidden}
time span{display:block;color:#181713;background:#ffdc51;height:18px;line-height:18px;font-size:14px;font-weight:700;padding:0 7px;border-radius:0 7px 0 0}
time span b{font-size:12px}
time strong{display:block;font:bold 49px/1.16 Arial;letter-spacing:2px;font-variant-numeric:tabular-nums}
time i{position:absolute;right:14px;top:44px;width:86px;height:18px;overflow:hidden;background:repeating-linear-gradient(70deg,#8883 0 4px,transparent 4px 9px)}
time i:after{position:absolute;content:"";height:100%;width:6px;left:clamp(0px,var(--sec),80px);background:#ffe14b;box-shadow:0 0 9px #ffe553aa;transition:left .3s}
time small{display:flex;justify-content:space-between;border-top:1px solid #fff4;color:#aaa;font-size:12px;padding-top:4px}
time small b{color:#fb724b;position:static}
time small b:before{content:"■";margin-right:7px}
time small b.disconnected{background:none;position:static;padding:0;translate:none;box-shadow:none;color:#ffc339}
.watch-card{--card-theme:#96dca9;width:412px;height:158px;transform:translate3d(-455px,401px,96px) translate(-50%,-50%);text-shadow:0 1px 5px #000}
.card-art{position:absolute;inset:0;background:
    url("@/assets/studio-watch/deco_adventure_halo_arrow.png") 364px 86px/11px 11px no-repeat,
    url("@/assets/studio-watch/icon_right.png") 331px 76px/32px 32px no-repeat,
    url("@/assets/studio-watch/deco_play_right.png") 282px 66px/104px 51px no-repeat,
    url("@/assets/studio-watch/deco_play_right_shadow.png") 287px 57px/111px 77px no-repeat,
    url("@/assets/studio-watch/deco_play_head.png") 47px 128px/48px 7px no-repeat,
    url("@/assets/studio-watch/deco_friend_card_head_02.png") 32px 93px/75px 29px no-repeat,
    url("@/assets/studio-watch/deco_friend_card_head_01.png") 30px 69px/76px 52px no-repeat,
    var(--art) center/100% 100% no-repeat}
.portrait{position:absolute;top:73.18px;left:81px;display:grid;place-items:center;width:0;height:0}
.portrait img,.portrait:after,.portrait:before{position:absolute}
.portrait img:first-child{width:76.16px;height:76.16px;object-fit:cover}
.portrait img+img{width:109.2px;height:109.2px;margin-left:.46px}
.portrait:before{content:"";width:107.52px;height:106.4px;background:url("@/assets/studio-watch/common_head_shadow_bg.png") center/100% 100%}
.portrait:after{content:"";width:22px;height:35px;left:-50px;background:url("@/assets/studio-watch/common_head_border_line.png") center/100% 100%}
.watch-card>b{position:absolute;left:140px;top:32px;font-size:20px}
.watch-card>strong{position:absolute;left:140px;top:69px;font-size:35px;font-weight:500}
.watch-card>span{position:absolute;top:76px;left:240px;font-size:13px;text-align:right;line-height:1.02}
.watch-card>span em{display:block;font-style:normal;font-size:14px;color:var(--card-theme)}
.watch-card>small{position:absolute;top:109px;left:140px;width:188px;border-top:3px solid var(--card-theme);font:bold 14px/24px Arial;color:white;white-space:nowrap}
.watch-card>small span{font-size:9px;color:#efd460;background:#000b;padding:2px 7px;vertical-align:top}
.watch-power{width:50.71px;height:50.71px;transform:translate3d(-690.1px,378.3px,80px) translate(-50%,-50%);background:#8b251b;border-radius:7px;display:grid;place-items:center}
.watch-power:before{content:"";inset:0;position:absolute;background:url("@/assets/studio-watch/quit_icon_bg.png") center/100% 100%;opacity:.18}
.watch-power img{width:47.85px;height:49.64px}
.watch-logo{transform:translate3d(0,498.93px,23.06px) translate(-50%,-50%);width:162.63px;height:35.24px}
.watch-logo img{width:100%;height:100%}
.watch-logo:after{position:absolute;inset:-9px -10px;content:"";background:url("@/assets/studio-watch/ui_main_menu_logo_bloom.png") center/100% 100%}
</style>
