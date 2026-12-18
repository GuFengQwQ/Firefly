import type { Post, Settings } from "./components/studio/client";
import type { FriendLink } from "./types/friendsConfig";

declare global {
	interface Window {
		__fireflyDisplay?: Pick<
			Settings,
			| "hue"
			| "lightHue"
			| "themeMode"
			| "cardBorder"
			| "cardFollowTheme"
			| "defaultLayout"
			| "mobileLayout"
		>;
	}
	interface ImportMetaEnv {
		readonly FIREFLY_DYNAMIC?: string;
	}
	var __firefly:
		| undefined
		| {
				posts(): (Post & {
					words?: number;
					minutes?: number;
					excerpt?: string;
				})[];
				rendered(slug: string):
					| {
							html: string;
							headings: { depth: number; slug: string; text: string }[];
							excerpt?: string;
							words: number;
							minutes: number;
					  }
					| undefined;
				friends(): FriendLink[];
				series(): { id: number; name: string }[];
				settings(): Settings;
		  };
}
