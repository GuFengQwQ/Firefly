// src/config/profileConfig.ts
var profileConfig = {
	get avatar() {
		return globalThis.__firefly?.settings().avatar || "assets/images/avatar.webp";
	},
	get name() {
		return globalThis.__firefly?.settings().authorName ?? "笨比小枫";
	},
	get bio() {
		return globalThis.__firefly?.settings().bio ?? "希望大家都可以天天开心";
	},
	links: [
		{
			name: "GitHub",
			icon: "fa7-brands:github",
			url: "https://github.com/GuFengQwQ",
			showName: true
		},
		{
			name: "Gmail",
			icon: "thesvg-color:gmail",
			url: "mailto:gufengqwq@gmail.com",
			showName: true
		},
		{
			name: "bilibili",
			icon: "thesvg-color:bilibili",
			url: "https://space.bilibili.com/408272116",
			showName: true
		},
		{
			name: "RSS订阅",
			icon: "fa7-solid:rss",
			url: "/rss/",
			showName: true
		}
	]
};
export { profileConfig as t };
