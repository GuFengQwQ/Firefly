import account from "@/assets/studio-settings/icon_settings_account.png?url";
import controls from "@/assets/studio-settings/icon_settings_controller.png?url";
import display from "@/assets/studio-settings/icon_settings_video.png?url";
import book from "@/assets/studio-watch/adventurebook_icon.png?url";
import map from "@/assets/studio-watch/map_icon.png?url";
import chat from "@/assets/studio-watch/sns_icon.png?url";
import storage from "@/assets/studio-watch/storage_icon.png?url";
import friends from "@/assets/studio-watch/ui_main_menu_friend_btn.png?url";
import archive from "@/assets/studio-watch/wiki_icon.png?url";
import type { Settings } from "./client";

type Keys<T> = {
	[K in keyof Settings]: Settings[K] extends T ? K : never;
}[keyof Settings];

type TextKey = {
	[K in keyof Settings]: string extends Settings[K] ? K : never;
}[keyof Settings];
type ChoiceKey = Exclude<Keys<string>, TextKey>;

type TextOptions = {
	required?: boolean | ((data: Settings) => boolean);
	rows?: number;
	placeholder?: string;
	hint?: string;
};

type Control = { title: string; hint?: string } & (
	| ({ kind: "text"; key: TextKey; max?: number } & TextOptions)
	| { kind: "toggle"; key: Keys<boolean> }
	| {
			kind: "number";
			key: Keys<number>;
			min: number;
			max: number;
			slider: boolean;
	  }
	| { kind: "select"; key: ChoiceKey; options: [string, string][] }
);

function text(
	key: TextKey,
	title: string,
	max: number | undefined,
	options: TextOptions = {},
): Control {
	return { kind: "text", key, title, max, ...options };
}

function toggle(key: Keys<boolean>, title: string, hint?: string): Control {
	return { kind: "toggle", key, title, hint };
}

function numeric(
	key: Keys<number>,
	title: string,
	min: number,
	max: number,
	hint?: string,
	slider = false,
): Control {
	return { kind: "number", key, title, min, max, hint, slider };
}

function select<K extends ChoiceKey>(
	key: K,
	title: string,
	labels: Record<Settings[K], string>,
	hint?: string,
): Control {
	return {
		kind: "select",
		key,
		title,
		hint,
		options: Object.entries<string>(labels),
	};
}

type Category = {
	title: string;
	icon: string;
	groups: { heading: string; fields: Control[] }[];
};

const required = { required: true };
const path = "站内 / 路径或 HTTPS 地址";
const wallpaper = {
	rows: 2,
	placeholder: path,
	hint: "每行一张。留空使用主题壁纸。",
};
const layout = { list: "单列列表", grid: "网格" };

// Group fields together for rendering, validation and per-category resets.
export const categories: Category[] = [
	{
		title: "站点信息",
		icon: account,
		groups: [
			{
				heading: "站点信息",
				fields: [
					text("title", "站点标题", 80, required),
					text("subtitle", "导航栏标题与副标题", 64, required),
					text("description", "站点描述", 300, { rows: 2, required: true }),
					text("keywords", "站点关键词", 400, { placeholder: "用逗号分隔" }),
					toggle("showSiteStats", "侧栏站点统计"),
					text("siteStartDate", "建站日期", 10, required),
				],
			},
			{
				heading: "个人资料",
				fields: [
					text("authorName", "作者名称", 60, required),
					text("bio", "个人签名", 150),
					text("avatar", "个人头像", 2048, {
						placeholder: path,
						hint: "留空使用主题头像。",
					}),
				],
			},
		],
	},
	{
		title: "主题布局",
		icon: controls,
		groups: [
			{
				heading: "主题配色",
				fields: [
					select(
						"themeMode",
						"默认显示模式",
						{
							system: "跟随系统",
							light: "浅色",
							dark: "深色",
						},
						"访客自行选择过外观时，优先使用访客的设置。",
					),
					numeric("lightHue", "浅色模式色相", 0, 360, undefined, true),
					numeric("hue", "深色模式色相", 0, 360, undefined, true),
					toggle("cardFollowTheme", "卡片跟随主题色"),
					toggle("cardBorder", "显示卡片边框"),
				],
			},
			{
				heading: "页面布局",
				fields: [
					numeric("pageWidth", "页面宽度（rem）", 64, 140),
					toggle("navbarFull", "导航栏全宽"),
					toggle("navbarFollowTheme", "导航栏跟随主题色"),
					select("menuAlign", "导航菜单对齐", {
						left: "左对齐",
						center: "居中",
					}),
					select("sidebarPosition", "侧栏位置", {
						left: "左侧",
						right: "右侧",
						both: "两侧",
					}),
					toggle("hideSidebarOnPost", "文章页隐藏侧栏"),
				],
			},
		],
	},
	{
		title: "首页与公告",
		icon: map,
		groups: [
			{
				heading: "首页横幅",
				fields: [
					text("bannerTitle", "首页横幅标题", 60, {
						placeholder: "留空隐藏标题",
					}),
					text("bannerSubtitles", "横幅副标题", 600, {
						placeholder: "每行一句",
						rows: 3,
					}),
					toggle("typewriter", "副标题打字动效"),
					toggle("bannerLinks", "显示个人链接"),
				],
			},
			{
				heading: "博客壁纸",
				fields: [
					text("desktopWallpaper", "桌面端壁纸", undefined, wallpaper),
					text("mobileWallpaper", "移动端壁纸", undefined, wallpaper),
				],
			},
			{
				heading: "侧栏公告",
				fields: [
					toggle("announcementEnabled", "显示公告"),
					text("announcementTitle", "公告标题", 60),
					text("announcementContent", "公告内容", 1000, {
						rows: 3,
						required: (data) => data.announcementEnabled,
					}),
					text("announcementLink", "公告链接", 2048, { placeholder: path }),
					text("announcementLinkText", "链接文字", 60, {
						required: (data) => !!data.announcementLink.trim(),
					}),
				],
			},
		],
	},
	{
		title: "文章列表",
		icon: archive,
		groups: [
			{
				heading: "文章列表",
				fields: [
					numeric("postsPerPage", "每页文章数", 1, 50),
					select("defaultLayout", "桌面端默认布局", layout),
					select(
						"mobileLayout",
						"移动端默认布局",
						layout,
						"窗口宽度小于 380 像素时固定为网格。",
					),
					select("coverPosition", "列表封面位置", {
						left: "左侧",
						right: "右侧",
					}),
					numeric(
						"descriptionLines",
						"简介行数",
						0,
						10,
						"设为 0 时显示完整简介。",
					),
					select("feedMode", "RSS 与 Atom 订阅内容", {
						full: "全文",
						summary: "摘要",
					}),
				],
			},
			{
				heading: "分类与归档",
				fields: [
					toggle("categoryBar", "显示分类导航"),
					select("categoryStyle", "分类按钮样式", {
						rectangle: "矩形",
						pill: "胶囊",
					}),
					select("tagStyle", "标签样式", {
						pill: "胶囊",
						"pill-gray": "灰色胶囊",
						rectangle: "矩形",
					}),
					toggle("foldArticle", "归档页折叠往年文章"),
				],
			},
		],
	},
	{
		title: "文章阅读",
		icon: book,
		groups: [
			{
				heading: "文章封面",
				fields: [
					toggle("showCover", "文章页显示封面"),
					toggle("coverOverlay", "标题叠加在封面上"),
					toggle("coverLoading", "显示封面加载动画"),
				],
			},
			{
				heading: "文末信息",
				fields: [
					toggle("showLastModified", "显示上次编辑时间"),
					numeric(
						"outdatedThreshold",
						"过期天数",
						1,
						3650,
						"仅在超过此天数后显示上次编辑时间。",
					),
					toggle("share", "显示分享按钮"),
					toggle("postNavigation", "显示上一篇和下一篇"),
					toggle("relatedPosts", "推荐相关文章"),
					toggle("randomPosts", "推荐随机文章"),
				],
			},
			{
				heading: "版权许可",
				fields: [
					toggle("licenseEnabled", "显示许可协议"),
					text("licenseName", "协议名称", 80, required),
					text("licenseUrl", "协议链接", 2048, {
						required: true,
						placeholder: path,
					}),
				],
			},
		],
	},
	{
		title: "友链与页面",
		icon: friends,
		groups: [
			{
				heading: "友情链接",
				fields: [
					toggle("friendsEnabled", "启用友链页"),
					text("friendsTitle", "友链页标题", 60, required),
					text("friendsDescription", "友链页简介", 150, { rows: 2 }),
					toggle("friendsRandomize", "随机排列同权重友链"),
					toggle("friendsComments", "显示友链页评论"),
				],
			},
			{
				heading: "其他页面",
				fields: [
					toggle("guestbookEnabled", "启用留言板"),
					toggle("bilibiliEnabled", "启用哔哩哔哩页面"),
					text("bilibiliUid", "哔哩哔哩 UID", 20, {
						required: (data) => data.bilibiliEnabled,
						placeholder: "仅填写数字",
					}),
				],
			},
		],
	},
	{
		title: "评论审核",
		icon: chat,
		groups: [
			{
				heading: "评论审核",
				fields: [
					toggle("commentsEnabled", "允许新评论"),
					toggle("moderateAll", "新评论审核后再展示"),
					text("spamKeywords", "广告关键词", 2000, {
						rows: 4,
						placeholder: "每行一个，或用逗号分隔",
						hint: "命中的评论会标为疑似广告，等待复核。",
					}),
				],
			},
		],
	},
	{
		title: "图片压缩",
		icon: storage,
		groups: [
			{
				heading: "图片压缩",
				fields: [
					numeric(
						"imageMaxEdge",
						"最长边（像素）",
						640,
						4096,
						"较小的图片会保留原尺寸。",
					),
					numeric(
						"imageQuality",
						"WebP 质量",
						40,
						95,
						"数值越高，画质越清晰。仅影响新上传的图片。",
						true,
					),
				],
			},
		],
	},
	{ title: "后台外观", icon: display, groups: [] },
];
