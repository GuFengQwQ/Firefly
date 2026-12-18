<script lang="ts">
import { Cpu, HardDrive, MemoryStick, RefreshCw } from "lucide-svelte";
import { type Status, size } from "./client";

let { stats, refresh }: { stats: Status; refresh: () => Promise<void> } =
	$props();
let updating = $state(false);
let resources = $derived([
	{ icon: Cpu, name: "处理器", detail: stats.cores + " 核", value: stats.cpu },
	{
		icon: MemoryStick,
		name: "内存",
		detail: size(stats.memUsed) + " / " + size(stats.memTotal),
		value: Math.round((stats.memUsed / stats.memTotal) * 100),
	},
	{
		icon: HardDrive,
		name: "数据盘",
		detail: size(stats.diskUsed) + " / " + size(stats.diskTotal),
		value: Math.round((stats.diskUsed / stats.diskTotal) * 100),
	},
]);
let metrics = $derived([
	["已发布", stats.posts, "posts"],
	["草稿", stats.drafts, "drafts"],
	["待审核", stats.pending, "comments"],
	["疑似广告", stats.spam, "comments"],
	["公开评论", stats.comments, "comments"],
	["友链", stats.friends, "friends"],
	["上传文件", stats.media, "files"],
]);
</script>
<div class="stack system-panel">
	<div class="toolbar"><span>{stats.platform}　·　Node.js {stats.version}</span><button class="btn" disabled={updating} onclick={async()=>{updating=true;await refresh();updating=false}}><RefreshCw size={16}/>刷新</button></div>
	<section class="gauges">
		{#each resources as item}
			{@const Icon = item.icon}
			<div class="panel stack">
				<div class="row"><Icon size={19}/>{item.name}</div>
				<div class="toolbar"><b>{item.value}%</b><small>{item.detail}</small></div>
				<div class="track"><div style:width={item.value+"%"}></div></div>
			</div>
		{/each}
	</section>
	<div class="toolbar muted"><span>服务已运行 {Math.floor(stats.uptime/86400)} 天 {Math.floor(stats.uptime/3600)%24} 小时 {Math.floor(stats.uptime/60)%60} 分</span>主进程占用 {size(stats.rss)} · 15 秒刷新</div>
	<div class="panel metrics">
		{#each metrics as item}
			<a class="toolbar metric" href={"#"+item[2]}>{item[0]}<strong>{item[1]}</strong></a>
		{/each}
	</div>
</div>
<style>
	.gauges{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}
	:global([data-device="mobile"]) .gauges{grid-template-columns:1fr;gap:8px}
	.gauges b{font-size:36px}
	.track{border-radius:20px;height:8px;background:var(--soft);overflow:hidden}
	.track div{height:100%;background:var(--accent);transition:width .35s}
	.metric{padding-block:14px}
	.metric+.metric{border-top:1px solid var(--line)}
	.metric:hover{color:var(--accent)}
</style>
