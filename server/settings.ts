import { statfsSync } from "node:fs";
import { cpus, freemem, platform, totalmem } from "node:os";
import type { StatementSync } from "node:sqlite";
import type { Settings, Status } from "../src/components/studio/client.ts";
import { announcementConfig } from "../src/config/announcementConfig.ts";
import {
	backgroundWallpaper,
	themeWallpapers,
} from "../src/config/backgroundWallpaper.ts";
import { coverImageConfig } from "../src/config/coverImageConfig.ts";
import { friendsPageConfig } from "../src/config/friendsConfig.ts";
import { licenseConfig } from "../src/config/licenseConfig.ts";
import { profileConfig } from "../src/config/profileConfig.ts";
import { sidebarLayoutConfig } from "../src/config/sidebarConfig.ts";
import { siteConfig } from "../src/config/siteConfig.ts";
import { HttpError, type StudioContext } from "./context.ts";

// 在安装 SSR 钩子之前读取源码中的配置。旧数据库缺少的新字段也从这里补齐。
const banner = backgroundWallpaper.common?.homeText;
const list = siteConfig.postListLayout;
export const defaultSettings: Readonly<Settings> = Object.freeze({
	title: siteConfig.title,
	subtitle: siteConfig.subtitle,
	bannerTitle: banner?.title ?? siteConfig.title,
	bannerSubtitles: Array.isArray(banner?.subtitle)
		? banner.subtitle.join("\n")
		: (banner?.subtitle ?? ""),
	typewriter: banner?.typewriter?.enable ?? false,
	bannerLinks: banner?.linksEnable ?? true,
	// 空字符串表示沿用主题打包的图片，允许换回源码里的相对资源路径。
	desktopWallpaper: "",
	mobileWallpaper: "",
	authorName: profileConfig.name,
	avatar: "",
	bio: profileConfig.bio ?? "",
	description: siteConfig.description ?? "",
	keywords: siteConfig.keywords?.join(", ") ?? "",
	siteStartDate: siteConfig.siteStartDate ?? "2025-01-01",
	themeMode: siteConfig.themeColor.defaultMode ?? "system",
	hue: siteConfig.themeColor.hue,
	lightHue: siteConfig.themeColor.lightHue ?? siteConfig.themeColor.hue,
	pageWidth: siteConfig.pageWidth ?? 100,
	cardBorder: siteConfig.card.border,
	cardFollowTheme: siteConfig.card.followTheme ?? false,
	navbarFull: siteConfig.navbar.widthFull ?? false,
	menuAlign: siteConfig.navbar.menuAlign ?? "center",
	navbarFollowTheme: siteConfig.navbar.followTheme ?? false,
	sidebarPosition: sidebarLayoutConfig.position,
	hideSidebarOnPost: sidebarLayoutConfig.hideSidebarOnPostPage ?? false,
	showSiteStats: sidebarLayoutConfig.rightComponents.some(
		(item) => item.type === "stats" && item.enable,
	),
	announcementEnabled: sidebarLayoutConfig.leftComponents.some(
		(item) => item.type === "announcement" && item.enable,
	),
	announcementTitle: announcementConfig.title ?? "",
	announcementContent: announcementConfig.content,
	announcementLink: announcementConfig.link?.enable
		? announcementConfig.link.url
		: "",
	announcementLinkText: announcementConfig.link?.text ?? "",
	postsPerPage: siteConfig.pagination.postsPerPage,
	defaultLayout: list.defaultMode,
	mobileLayout: list.mobileDefaultMode ?? list.defaultMode,
	coverPosition: list.coverPosition ?? "right",
	descriptionLines: list.descriptionLines ?? 2,
	categoryBar: siteConfig.categoryBar ?? false,
	categoryStyle: siteConfig.categoryStyle ?? "rectangle",
	tagStyle: siteConfig.tagStyle ?? "pill",
	foldArticle: siteConfig.foldArticle ?? true,
	showCover: coverImageConfig.enableInPost,
	coverOverlay: coverImageConfig.enableInPostOverlay ?? true,
	coverLoading: coverImageConfig.showLoading ?? true,
	showLastModified: siteConfig.post.showLastModified,
	outdatedThreshold: siteConfig.post.outdatedThreshold ?? 30,
	share: siteConfig.post.share,
	postNavigation: siteConfig.post.postNavigation,
	relatedPosts: siteConfig.post.relatedPosts,
	randomPosts: siteConfig.post.randomPosts,
	feedMode: siteConfig.feed?.contentMode ?? "full",
	licenseEnabled: licenseConfig.enable,
	licenseName: licenseConfig.name,
	licenseUrl: licenseConfig.url,
	friendsEnabled: siteConfig.pages.friends,
	friendsTitle: friendsPageConfig.title ?? "友链",
	friendsDescription: friendsPageConfig.description ?? "",
	friendsRandomize: friendsPageConfig.randomizeSort ?? false,
	friendsComments: friendsPageConfig.showComment ?? true,
	guestbookEnabled: siteConfig.pages.guestbook,
	bilibiliEnabled: siteConfig.pages.bilibili,
	bilibiliUid: siteConfig.bilibili?.uid ?? "",
	commentsEnabled: true,
	moderateAll: true,
	spamKeywords: "",
	imageMaxEdge: 2400,
	imageQuality: 84,
});

// 管理端显示可预览的图库地址。数据库和 SSR 仍用空字符串表示跟随主题。
function galleryPaths(paths: readonly string[]) {
	const prefix = "assets/images/";
	return paths
		.map((path) =>
			path.startsWith(prefix)
				? `/gallery/${path.slice(prefix.length).split("/").map(encodeURIComponent).join("/")}`
				: path,
		)
		.join("\n");
}

const themePaths = {
	desktopWallpaper: galleryPaths(themeWallpapers.desktop),
	mobileWallpaper: galleryPaths(themeWallpapers.mobile),
};

function adminSettings(settings: Settings): Settings {
	return {
		...settings,
		desktopWallpaper: settings.desktopWallpaper || themePaths.desktopWallpaper,
		mobileWallpaper: settings.mobileWallpaper || themePaths.mobileWallpaper,
	};
}

function safeLink(value: string) {
	// 只允许站内绝对路径或 HTTPS，明确排除浏览器会归一为跨站链接的斜杠组合。
	if (/[\s\\<>"'\p{Cc}]/u.test(value)) return false;
	if (value.startsWith("/")) return !value.startsWith("//");
	if (!/^https:\/\/[^/]/i.test(value) || !URL.canParse(value)) return false;
	const url = new URL(value);
	return !url.username && !url.password;
}

function validate(current: Settings, input: unknown): Settings {
	if (!input || typeof input !== "object" || Array.isArray(input))
		throw new HttpError(400, "设置必须是对象");
	const values: Record<string, unknown> = { ...current, ...input };
	const text = (key: keyof Settings, max: number, optional = false) => {
		const value = values[key];
		if (
			typeof value !== "string" ||
			value.length > max ||
			(!optional && !value.trim())
		)
			throw new HttpError(
				400,
				`${key} 需要填写${optional ? "至多" : "1 到 "}${max} 个字符`,
			);
		return value.trim();
	};
	const flag = (key: keyof Settings) => {
		const value = values[key];
		if (typeof value !== "boolean")
			throw new HttpError(400, `${key} 必须为开关值`);
		return value;
	};
	const integer = (key: keyof Settings, min: number, max: number) => {
		const value = values[key];
		if (
			typeof value !== "number" ||
			!Number.isInteger(value) ||
			value < min ||
			value > max
		)
			throw new HttpError(400, `${key} 必须为 ${min} 到 ${max} 的整数`);
		return value;
	};
	const option = <T extends string>(key: keyof Settings, ...choices: T[]) => {
		const result = choices.find((value) => values[key] === value);
		if (result === undefined) throw new HttpError(400, `${key} 设置项无效`);
		return result;
	};
	const link = (key: keyof Settings, optional = false) => {
		const value = text(key, 2048, optional).replace(/^https:/i, "https:");
		if (value && !safeLink(value))
			throw new HttpError(400, `${key} 仅支持站内 / 路径或 HTTPS 链接`);
		return value;
	};
	const wallpaper = (key: "desktopWallpaper" | "mobileWallpaper") => {
		const value = values[key];
		if (typeof value !== "string")
			throw new HttpError(400, `${key} 请按行填写壁纸地址`);
		const lines = value
			.split(/\r?\n/)
			.map((line) => line.trim().replace(/^https:/i, "https:"))
			.filter(Boolean);
		if (!lines.every(safeLink))
			throw new HttpError(
				400,
				`${key} 每行一张，仅支持站内 / 路径或 HTTPS 链接`,
			);
		return lines.join("\n");
	};
	const siteStartDate = text("siteStartDate", 10);
	const date = new Date(siteStartDate);
	if (
		!/^\d{4}-\d{2}-\d{2}$/.test(siteStartDate) ||
		Number.isNaN(date.getTime()) ||
		date.toISOString().slice(0, 10) !== siteStartDate
	)
		throw new HttpError(400, "siteStartDate 请按 YYYY-MM-DD 格式填写有效日期");
	const bilibiliEnabled = flag("bilibiliEnabled");
	const bilibiliUid = text("bilibiliUid", 20, !bilibiliEnabled);
	if (bilibiliUid && !/^\d+$/.test(bilibiliUid))
		throw new HttpError(400, "bilibiliUid 只能填写数字");
	const announcementEnabled = flag("announcementEnabled");
	const announcementLink = link("announcementLink", true);

	return {
		title: text("title", 80),
		subtitle: text("subtitle", 64),
		authorName: text("authorName", 60),
		avatar: link("avatar", true),
		bannerTitle: text("bannerTitle", 60, true),
		bannerSubtitles: text("bannerSubtitles", 600, true),
		typewriter: flag("typewriter"),
		bannerLinks: flag("bannerLinks"),
		desktopWallpaper: wallpaper("desktopWallpaper"),
		mobileWallpaper: wallpaper("mobileWallpaper"),
		bio: text("bio", 150, true),
		description: text("description", 300),
		keywords: text("keywords", 400, true),
		siteStartDate,
		themeMode: option("themeMode", "system", "light", "dark"),
		hue: integer("hue", 0, 360),
		lightHue: integer("lightHue", 0, 360),
		pageWidth: integer("pageWidth", 64, 140),
		cardBorder: flag("cardBorder"),
		cardFollowTheme: flag("cardFollowTheme"),
		navbarFull: flag("navbarFull"),
		menuAlign: option("menuAlign", "left", "center"),
		navbarFollowTheme: flag("navbarFollowTheme"),
		sidebarPosition: option("sidebarPosition", "left", "right", "both"),
		hideSidebarOnPost: flag("hideSidebarOnPost"),
		showSiteStats: flag("showSiteStats"),
		announcementEnabled,
		announcementTitle: text("announcementTitle", 60, true),
		announcementContent: text(
			"announcementContent",
			1000,
			!announcementEnabled,
		),
		announcementLink,
		announcementLinkText: text("announcementLinkText", 60, !announcementLink),
		postsPerPage: integer("postsPerPage", 1, 50),
		defaultLayout: option("defaultLayout", "list", "grid"),
		mobileLayout: option("mobileLayout", "list", "grid"),
		coverPosition: option("coverPosition", "left", "right"),
		descriptionLines: integer("descriptionLines", 0, 10),
		categoryBar: flag("categoryBar"),
		categoryStyle: option("categoryStyle", "rectangle", "pill"),
		tagStyle: option("tagStyle", "pill", "pill-gray", "rectangle"),
		foldArticle: flag("foldArticle"),
		showCover: flag("showCover"),
		coverOverlay: flag("coverOverlay"),
		coverLoading: flag("coverLoading"),
		showLastModified: flag("showLastModified"),
		outdatedThreshold: integer("outdatedThreshold", 1, 3650),
		share: flag("share"),
		postNavigation: flag("postNavigation"),
		relatedPosts: flag("relatedPosts"),
		randomPosts: flag("randomPosts"),
		feedMode: option("feedMode", "full", "summary"),
		licenseEnabled: flag("licenseEnabled"),
		licenseName: text("licenseName", 80),
		licenseUrl: link("licenseUrl"),
		friendsEnabled: flag("friendsEnabled"),
		friendsTitle: text("friendsTitle", 60),
		friendsDescription: text("friendsDescription", 150, true),
		friendsRandomize: flag("friendsRandomize"),
		friendsComments: flag("friendsComments"),
		guestbookEnabled: flag("guestbookEnabled"),
		bilibiliEnabled,
		bilibiliUid,
		commentsEnabled: flag("commentsEnabled"),
		moderateAll: flag("moderateAll"),
		spamKeywords: text("spamKeywords", 2000, true),
		imageMaxEdge: integer("imageMaxEdge", 640, 4096),
		imageQuality: integer("imageQuality", 40, 95),
	};
}

export function installSettings({
	db,
	dataDir,
	admin,
}: Pick<StudioContext, "db" | "dataDir" | "admin">) {
	db.exec(
		"CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK(id=1), value TEXT NOT NULL)",
	);
	const row = db.prepare("SELECT value FROM settings WHERE id=1").get();
	let current = row
		? validate(defaultSettings, JSON.parse(String(row.value)))
		: defaultSettings;
	admin.get("/settings", (_req, res) => res.json(adminSettings(current)));
	admin.get("/settings/defaults", (_req, res) =>
		res.json(adminSettings(defaultSettings)),
	);
	admin.put("/settings", (req, res) => {
		const next = validate(current, req.body);
		// 回传默认列表时仍跟随主题。未修改的显式配置维持原样。
		for (const key of ["desktopWallpaper", "mobileWallpaper"] as const) {
			if (next[key] !== current[key] && next[key] === themePaths[key])
				next[key] = "";
		}
		db.prepare("INSERT OR REPLACE INTO settings (id, value) VALUES(1,?)").run(
			JSON.stringify(next),
		);
		current = next;
		res.json(adminSettings(current));
	});

	function cpuTimes() {
		return cpus().reduce(
			(sum, { times }) => {
				sum.idle += times.idle;
				sum.total += Object.values(times).reduce((a, b) => a + b, 0);
				return sum;
			},
			{ total: 0, idle: 0 },
		);
	}
	let last = cpuTimes();
	let usage = 0;
	const sample = () => {
		const now = cpuTimes();
		if (now.total > last.total)
			usage = Math.max(
				0,
				Math.min(
					100,
					Math.round(
						100 * (1 - (now.idle - last.idle) / (now.total - last.total)),
					),
				),
			);
		last = now;
	};
	setInterval(sample, 1000).unref();
	const cores = cpus().length;
	// Other modules register their tables after settings, before the first request.
	let totals: StatementSync | undefined;
	admin.get("/status", (_req, res) => {
		totals ??= db.prepare(`SELECT
			(SELECT COUNT(*) FROM posts WHERE draft=0) AS posts,
			(SELECT COUNT(*) FROM posts WHERE draft=1) AS drafts,
			(SELECT COUNT(*) FROM comments WHERE status='visible') AS comments,
			(SELECT COUNT(*) FROM comments WHERE status='pending') AS pending,
			(SELECT COUNT(*) FROM comments WHERE status='spam') AS spam,
			(SELECT COUNT(*) FROM friends WHERE enabled=1) AS friends,
			(SELECT COUNT(*) FROM media) AS media`);
		const counts = totals.get();
		if (!counts) throw new HttpError(503, "无法读取站点统计");
		const disk = statfsSync(dataDir);
		const snapshot: Status = {
			title: current.title,
			posts: Number(counts.posts),
			drafts: Number(counts.drafts),
			comments: Number(counts.comments),
			pending: Number(counts.pending),
			spam: Number(counts.spam),
			friends: Number(counts.friends),
			media: Number(counts.media),
			cpu: usage,
			cores,
			memTotal: totalmem(),
			memUsed: totalmem() - freemem(),
			diskTotal: disk.blocks * disk.bsize,
			diskUsed: (disk.blocks - disk.bavail) * disk.bsize,
			rss: process.memoryUsage.rss(),
			uptime: Math.floor(process.uptime()),
			platform: platform(),
			version: process.version,
		};
		res.json(snapshot);
	});
	return () => current;
}
