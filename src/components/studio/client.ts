export type Post = {
	id: number;
	slug: string;
	assetRoot?: string;
	title: string;
	description: string;
	body: string;
	draft: boolean;
	pinned: boolean;
	published: string;
	updated: string;
	category: string;
	tags: string[];
	image: string;
	series: string;
	seriesOrder?: number;
};

export type Settings = {
	title: string;
	subtitle: string;
	authorName: string;
	avatar: string;
	bannerTitle: string;
	bannerSubtitles: string;
	typewriter: boolean;
	bannerLinks: boolean;
	desktopWallpaper: string;
	mobileWallpaper: string;
	bio: string;
	description: string;
	keywords: string;
	siteStartDate: string;
	themeMode: "system" | "light" | "dark";
	hue: number;
	lightHue: number;
	pageWidth: number;
	cardBorder: boolean;
	cardFollowTheme: boolean;
	navbarFull: boolean;
	menuAlign: "left" | "center";
	navbarFollowTheme: boolean;
	sidebarPosition: "left" | "right" | "both";
	hideSidebarOnPost: boolean;
	showSiteStats: boolean;
	announcementEnabled: boolean;
	announcementTitle: string;
	announcementContent: string;
	announcementLink: string;
	announcementLinkText: string;
	postsPerPage: number;
	defaultLayout: "list" | "grid";
	mobileLayout: "list" | "grid";
	coverPosition: "left" | "right";
	descriptionLines: number;
	categoryBar: boolean;
	categoryStyle: "rectangle" | "pill";
	tagStyle: "pill" | "pill-gray" | "rectangle";
	foldArticle: boolean;
	showCover: boolean;
	coverOverlay: boolean;
	coverLoading: boolean;
	showLastModified: boolean;
	outdatedThreshold: number;
	share: boolean;
	postNavigation: boolean;
	relatedPosts: boolean;
	randomPosts: boolean;
	feedMode: "full" | "summary";
	licenseEnabled: boolean;
	licenseName: string;
	licenseUrl: string;
	friendsEnabled: boolean;
	friendsTitle: string;
	friendsDescription: string;
	friendsRandomize: boolean;
	friendsComments: boolean;
	guestbookEnabled: boolean;
	bilibiliEnabled: boolean;
	bilibiliUid: string;
	commentsEnabled: boolean;
	moderateAll: boolean;
	spamKeywords: string;
	imageMaxEdge: number;
	imageQuality: number;
};

export type Status = {
	title: string;
	posts: number;
	drafts: number;
	comments: number;
	pending: number;
	spam: number;
	friends: number;
	media: number;
	cpu: number;
	cores: number;
	memTotal: number;
	memUsed: number;
	diskTotal: number;
	diskUsed: number;
	rss: number;
	uptime: number;
	platform: string;
	version: string;
};

export function toast(
	message: string,
	type: "error" | "success" = "success",
): void {
	window.dispatchEvent(
		new CustomEvent("studio:toast", { detail: { message, type } }),
	);
}

export async function api<T>(path: string, init: RequestInit = {}): Promise<T> {
	const headers = new Headers(init.headers);
	headers.set("X-Firefly", "studio");
	if (typeof init.body === "string")
		headers.set("Content-Type", "application/json");
	const res = await fetch("/api/admin" + path, {
		...init,
		headers,
		cache: "no-store",
	});
	const data = res.status === 204 ? null : await res.json().catch(() => null);
	if (!res.ok) {
		if (res.status === 401 && path !== "/login")
			window.dispatchEvent(new Event("studio:locked"));
		throw new Error(data?.error || "请求失败 (" + res.status + ")");
	}
	return data as T;
}

export function size(bytes: number): string {
	const gb = bytes / 1024 ** 3;
	return gb >= 1
		? gb.toFixed(1) + " GB"
		: Math.round(bytes / 1024 ** 2) + " MB";
}
