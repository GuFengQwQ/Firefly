export type MediaKind = "images" | "files";

export interface FileMedia {
	id: string;
	kind: MediaKind;
	folder: string;
	name: string;
	url: string;
	thumb: string | null;
	size: number;
	originalSize: number;
	width: number | null;
	height: number | null;
	readonly: boolean;
	markdown: string;
}

export interface MediaListing {
	folders: { name: string; count: number }[];
	folder: string;
	items: FileMedia[];
	availableBytes?: number;
}

export const mediaAccept = {
	images: ".png,.jpg,.jpeg,.gif,.webp,.avif",
	files:
		".pdf,.zip,.rar,.7z,.tar,.gz,.xz,.bz2,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.mp3,.mp4,.webm,.ogg,.wav,.flac",
	text: ".txt,.md,.log,.c,.cpp,.cc,.h,.hpp,.cs,.java,.go,.rs,.py,.ts,.js,.css,.diff,.patch,.sh,.sql,.csv,.json,.xml,.ini,.toml,.yaml,.yml,.conf,.tex,.in,.out",
};
