import type { FriendLink, FriendsPageConfig } from "../types/friendsConfig";

// 可以在src/content/spec/friends.md中编写友链页面下方的自定义内容

// 友链页面配置
export const friendsPageConfig: FriendsPageConfig = {
	// 页面标题，如果留空则使用 i18n 中的翻译
	get title() {
		return globalThis.__firefly?.settings().friendsTitle ?? "友链";
	},

	// 页面描述文本，如果留空则使用 i18n 中的翻译
	get description() {
		return (
			globalThis.__firefly?.settings().friendsDescription ?? "小枫的朋友们"
		);
	},

	// 是否显示底部自定义内容（friends.mdx 中的内容）
	showCustomContent: false,

	// 是否显示评论区，需要先在commentConfig.ts启用评论系统
	get showComment() {
		return globalThis.__firefly?.settings().friendsComments ?? true;
	},

	// 是否开启随机排序配置，如果开启，就会忽略权重，构建时进行一次随机排序
	get randomizeSort() {
		return globalThis.__firefly?.settings().friendsRandomize ?? true;
	},
};

// 友链配置
export const friendsConfig: FriendLink[] = [
	{
		title: "夏夜流萤",
		imgurl:
			"https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
		desc: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
		siteurl: "https://blog.cuteleaf.cn",
		tags: ["Blog"],
		weight: 10, // 权重，数字越大排序越靠前
		enabled: false, // 是否启用
	},
	{
		title: "Symb0x67",
		imgurl: "/gallery/friends/Symb0x76.webp",
		desc: "6767",
		siteurl: "https://blog.symb0x76.top",
		tags: [],
		weight: 10,
		enabled: true,
	},
	{
		title: "废江流",
		imgurl: "/gallery/friends/Rouming.webp",
		desc: "pig will die",
		siteurl: "https://blog.rouming-fei.top/",
		tags: [],
		weight: 10,
		enabled: true,
	},
	{
		title: "y11han's icu",
		imgurl:
			"https://pub-48617792005b4ba3acf721d0626eae2f.r2.dev/shiro/backgrounds/bg-1.png",
		desc: "分享病情的地方",
		siteurl: "https://blog.y11han.top/",
		tags: [],
		weight: 10,
		enabled: true,
	},
];

// 获取启用的友链并进行排序
export const getEnabledFriends = (): FriendLink[] => {
	const friends = friendsConfig.filter((friend) => friend.enabled);

	if (friendsPageConfig.randomizeSort) {
		return friends.sort(() => Math.random() - 0.5);
	}

	return friends.sort((a, b) => b.weight - a.weight);
};
