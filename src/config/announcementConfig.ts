import type { AnnouncementConfig } from "../types/announcementConfig";

export const announcementConfig: AnnouncementConfig = {
	// 公告标题，留空则走i18n默认标题
	get title() {
		return globalThis.__firefly?.settings().announcementTitle ?? "";
	},

	// 公告内容
	get content() {
		return (
			globalThis.__firefly?.settings().announcementContent ??
			"欢迎来到我的博客！这是一则示例公告。"
		);
	},

	// 是否允许用户关闭公告
	closable: true,

	link: {
		// 启用链接
		get enable() {
			return Boolean(this.url);
		},
		// 链接文本
		get text() {
			return (
				globalThis.__firefly?.settings().announcementLinkText ?? "了解更多"
			);
		},
		// 链接 URL
		get url() {
			return globalThis.__firefly?.settings().announcementLink ?? "/about/";
		},
		// 内部链接
		get external() {
			return /^https:/i.test(this.url);
		},
	},
};
