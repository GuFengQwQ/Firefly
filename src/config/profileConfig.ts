import type { ProfileConfig } from "../types/profileConfig";

export const profileConfig: ProfileConfig = {
	// 头像
	// 图片路径支持三种格式：
	// 1. public 目录（以 "/" 开头，不优化）："/assets/images/avatar.webp"
	// 2. src 目录（不以 "/" 开头，自动优化但会增加构建时间，推荐）："assets/images/avatar.webp"
	// 3. 远程 URL："https://example.com/avatar.jpg"
	get avatar() {
		return (
			globalThis.__firefly?.settings().avatar || "assets/images/avatar.webp"
		);
	},

	// 名字
	get name() {
		return globalThis.__firefly?.settings().authorName ?? "笨比小枫";
	},

	// 个人签名
	get bio() {
		return globalThis.__firefly?.settings().bio ?? "希望大家都可以天天开心";
	},

	// 链接配置
	// 已经预装的图标集：fa7-brands，fa7-regular，fa7-solid，material-symbols，simple-icons
	// 访问https://icones.js.org/ 获取图标代码，
	// 如果想使用尚未包含相应的图标集，则需要安装它
	// `pnpm add @iconify-json/<icon-set-name>`
	// showName: true 时显示图标和名称，false 时只显示图标
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/GuFengQwQ",
			showName: true,
		},
		// {
		// 	name: "126mail",
		// 	icon: "material-symbols:mail",
		// 	url: "mailto:jmx18367898050@126.com",
		// 	showName: true,
		// },
		{
			name: "Gmail",
			icon: "thesvg-color:gmail",
			url: "mailto:gufengqwq@gmail.com",
			showName: true,
		},
		{
			name: "bilibili",
			icon: "thesvg-color:bilibili",
			url: "https://space.bilibili.com/408272116",
			showName: true,
		},
		{
			name: "RSS订阅",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: true,
		},
		// {
		// 	name: "Atom订阅",
		// 	icon: "fa7-solid:atom",
		// 	url: "/atom/",
		// 	showName: true,
		// },
	],
};
