import {
	Activity,
	Archive,
	FilePenLine,
	Files,
	GalleryHorizontalEnd,
	House,
	MessagesSquare,
	NotebookPen,
	Settings2,
	UsersRound,
} from "lucide-svelte";

export type Page =
	| "home"
	| "editor"
	| "posts"
	| "drafts"
	| "images"
	| "files"
	| "comments"
	| "friends"
	| "status"
	| "settings";
export const menu: Record<
	Page,
	{ name: string; en: string; icon: typeof House }
> = {
	home: { name: "主页", en: "Home", icon: House },
	editor: { name: "写文章", en: "Editor", icon: NotebookPen },
	posts: { name: "文章管理", en: "Posts", icon: Archive },
	drafts: { name: "草稿箱", en: "Drafts", icon: FilePenLine },
	images: { name: "图片上传", en: "Images", icon: GalleryHorizontalEnd },
	files: { name: "文件上传", en: "Files", icon: Files },
	comments: { name: "评论管理", en: "Comments", icon: MessagesSquare },
	friends: { name: "友链管理", en: "Friends", icon: UsersRound },
	status: { name: "运行状态", en: "Monitor", icon: Activity },
	settings: { name: "站点设置", en: "Settings", icon: Settings2 },
};

export const pages = Object.keys(menu) as Page[];
