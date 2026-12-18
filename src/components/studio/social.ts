import type { FriendLink } from "@/types/friendsConfig";

export type Friend = FriendLink & { id: number; card: string };
export type Candidate = Omit<FriendLink, "enabled" | "weight">;

export const statuses = {
	pending: "待审核",
	visible: "已公开",
	hidden: "已隐藏",
	spam: "疑似广告",
};

export type CommentStatus = keyof typeof statuses;

export interface Comment {
	id: number;
	author: string;
	path: string;
	body: string;
	createdAt: string;
	status: CommentStatus;
	reason: string;
	friend: Candidate | null;
	friendId: number | null;
}

export function errorMessage(error: unknown): string {
	return error instanceof Error ? error.message : "操作失败，请重试";
}
