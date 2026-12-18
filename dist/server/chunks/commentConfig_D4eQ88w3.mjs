// src/config/commentConfig.ts
var commentConfig = {
	type: "giscus",
	twikoo: {
		envId: "https://twikoo.vercel.app",
		lang: "zh-CN",
		visitorCount: true,
		jsUrl: "https://cdn.jsdelivr.net/npm/twikoo@1.7.14/dist/twikoo.min.js",
		cssUrl: "/assets/css/twikoo-custom.css"
	},
	waline: {
		serverURL: "https://waline.vercel.app",
		lang: "zh-CN",
		emoji: [
			"https://unpkg.com/@waline/emojis@1.4.0/weibo",
			"https://unpkg.com/@waline/emojis@1.4.0/bilibili",
			"https://unpkg.com/@waline/emojis@1.4.0/bmoji"
		],
		login: "enable",
		visitorCount: true
	},
	artalk: {
		server: "https://artalk.example.com/",
		locale: "zh-CN",
		visitorCount: true
	},
	giscus: {
		repo: "GuFengQwQ/Firefly",
		repoId: "R_kgDOWQb5oA",
		category: "Announcements",
		categoryId: "DIC_kwDOWQb5oM4DNTzQ",
		mapping: "pathname",
		strict: "0",
		reactionsEnabled: "1",
		emitMetadata: "1",
		inputPosition: "top",
		lang: "zh-CN",
		loading: "lazy"
	},
	disqus: { shortname: "firefly" }
};
export { commentConfig as t };
