<script lang="ts">
import {
	Archive,
	ArrowUpRight,
	Clock3,
	Cpu,
	FileCheck2,
	FilePenLine,
	Files,
	HardDrive,
	Link2,
	MemoryStick,
	MessageSquareText,
	RefreshCw,
	Server,
	ShieldAlert,
} from "lucide-svelte";
import { type Status, size } from "./client";
import "./monitor.css";

let { stats, refresh }: { stats: Status; refresh: () => Promise<void> } =
	$props();
let updating = $state(false);

async function update() {
	updating = true;
	try {
		await refresh();
	} finally {
		updating = false;
	}
}

function capacity(used: number, total: number) {
	if (total <= 0) return { value: null, detail: "容量未知" };
	const percent = (used / total) * 100;
	return {
		value: percent < 1 ? Math.round(percent * 10) / 10 : Math.round(percent),
		detail: `${size(used)} / ${size(total)}`,
	};
}

const resources = $derived([
	{
		icon: Cpu,
		name: "处理器",
		label: "CPU",
		detail: `${stats.cores} 核`,
		value: stats.cpu,
	},
	{
		icon: MemoryStick,
		name: "内存",
		label: "MEMORY",
		...capacity(stats.memUsed, stats.memTotal),
	},
	{
		icon: HardDrive,
		name: "数据盘",
		label: "DISK",
		...capacity(stats.diskUsed, stats.diskTotal),
	},
	{
		icon: Server,
		name: "主进程内存",
		label: "RSS",
		...capacity(stats.rss, stats.memTotal),
	},
]);
const metrics = $derived([
	{
		name: "全部文章",
		label: "POSTS",
		value: stats.posts + stats.drafts,
		unit: "篇",
		link: "posts",
		icon: Archive,
	},
	{
		name: "草稿",
		label: "DRAFTS",
		value: stats.drafts,
		unit: "篇",
		link: "drafts",
		icon: FilePenLine,
	},
	{
		name: "已发布",
		label: "PUBLISHED",
		value: stats.posts,
		unit: "篇",
		link: "posts",
		icon: FileCheck2,
	},
	{
		name: "公开评论",
		label: "COMMENTS",
		value: stats.comments,
		unit: "条",
		link: "comments",
		icon: MessageSquareText,
	},
	{
		name: "待审核",
		label: "PENDING",
		value: stats.pending,
		unit: "条",
		link: "comments",
		icon: Clock3,
	},
	{
		name: "疑似广告",
		label: "SPAM",
		value: stats.spam,
		unit: "条",
		link: "comments",
		icon: ShieldAlert,
	},
	{
		name: "友链",
		label: "FRIENDS",
		value: stats.friends,
		unit: "个",
		link: "friends",
		icon: Link2,
	},
	{
		name: "上传文件",
		label: "UPLOADS",
		value: stats.media,
		unit: "个",
		link: "files",
		icon: Files,
	},
]);
</script>

<div class="system-panel">
	<section aria-label="服务器">
		<header>
			<h2>服务器</h2>
			<span>{stats.platform}　Node.js {stats.version}</span>
			<span>服务已运行 {Math.floor(stats.uptime / 86400)} 天 {Math.floor(stats.uptime / 3600) % 24} 时 {Math.floor(stats.uptime / 60) % 60} 分</span>
			<button type="button" disabled={updating} onclick={update}>
				<RefreshCw size="1.1em" aria-hidden="true"/>刷新
			</button>
		</header>
		<div class="monitor-grid">
			{#each resources as item (item.label)}
				{@const Icon = item.icon}
				<article class="panel monitor-card">
					<h3>
						<Icon size="1.25em" aria-hidden="true"/>
						{item.name}<small>{item.label}</small>
					</h3>
					<div class="monitor-reading">
						<strong>{item.value ?? "—"}<small>%</small></strong>
						<span>{item.detail}</span>
					</div>
					<div class="monitor-rail" aria-hidden="true">
						<div style:width={(item.value ?? 0) + "%"}></div>
					</div>
				</article>
			{/each}
		</div>
	</section>
	<section aria-label="站点统计">
		<header>
			<h2>站点统计</h2>
			<span>{stats.title}</span>
		</header>
		<div class="monitor-grid">
			{#each metrics as item (item.label)}
				{@const Icon = item.icon}
				<a class="panel monitor-card" href={"#" + item.link}>
					<h3>
						<Icon size="1.25em" aria-hidden="true"/>
						{item.name}<small>{item.label}</small>
					</h3>
					<div class="monitor-reading">
						<strong>{item.value}<small>{item.unit}</small></strong>
						<ArrowUpRight size="1.55em" aria-hidden="true"/>
					</div>
				</a>
			{/each}
		</div>
	</section>
</div>
