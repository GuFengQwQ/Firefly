import type { FriendLink } from "../src/types/friendsConfig.ts";
import { HttpError } from "./context.ts";

type RequestFields = Required<Omit<FriendLink, "weight" | "enabled">>;

export function field(
	value: unknown,
	name: string,
	limit: number,
	required = false,
): string {
	if (typeof value !== "string" || value.includes("\0"))
		throw new HttpError(400, `${name}格式有误`);
	const result = value.trim();
	if (required && !result) throw new HttpError(400, `请填写${name}`);
	if (result.length > limit)
		throw new HttpError(400, `${name}最多 ${limit} 个字符`);
	return result;
}

// Only store text and URLs. Link submissions never trigger outbound requests.
function webAddress(value: unknown, image: boolean): string {
	const text = field(value, image ? "头像链接" : "网站地址", 2048, !image);
	if (image && !text) return "";
	if (!/[\s\\]/.test(text)) {
		if (image && /^\/(?!\/)/.test(text)) return text;
		if (/^https?:\/\/[^/]/i.test(text) && URL.canParse(text)) {
			const url = new URL(text);
			if (!url.username && !url.password && url.href.length <= 2048)
				return url.href;
		}
	}
	throw new HttpError(
		400,
		image
			? "头像需使用 HTTP(S) 链接或以 / 开头的站内路径"
			: "请填写完整的 HTTP(S) 网站地址",
	);
}

function validateFields(input: Record<string, unknown>): RequestFields {
	const tags = input.tags ?? [];
	if (!Array.isArray(tags) || tags.length > 10)
		throw new HttpError(400, "最多添加 10 个标签");
	const cleaned = tags.map((tag) => {
		const name = field(tag, "标签", 24, true);
		if (name.includes(",")) throw new HttpError(400, "标签不能包含逗号");
		return name;
	});
	return {
		title: field(input.title, "站点名称", 80, true),
		siteurl: webAddress(input.siteurl, false),
		imgurl: webAddress(input.imgurl ?? "", true),
		desc: field(input.desc ?? "", "站点描述", 240),
		tags: [...new Set(cleaned)],
	};
}

export function validateFriend(
	input: Record<string, unknown>,
): Required<FriendLink> {
	const weight = input.weight ?? 10;
	const enabled = input.enabled ?? true;
	if (
		typeof weight !== "number" ||
		!Number.isInteger(weight) ||
		Math.abs(weight) > 9999
	)
		throw new HttpError(400, "权重应为 -9999 至 9999 的整数");
	if (typeof enabled !== "boolean") throw new HttpError(400, "请指定是否显示");
	return { ...validateFields(input), enabled, weight };
}

const aliases = {
	title: [
		"title",
		"name",
		"sitename",
		"名称",
		"名字",
		"站名",
		"站点名称",
		"网站名",
		"网站名称",
		"博客名称",
		"博客名",
		"昵称",
		"标题",
	],
	siteurl: [
		"url",
		"siteurl",
		"blogurl",
		"link",
		"href",
		"website",
		"网站",
		"网址",
		"链接",
		"地址",
		"域名",
		"站点链接",
		"站点地址",
		"站点网址",
		"网站链接",
		"网站地址",
		"博客地址",
		"博客链接",
	],
	imgurl: [
		"imgurl",
		"avatar",
		"avatarurl",
		"icon",
		"logo",
		"image",
		"头像",
		"头像链接",
		"头像地址",
		"站点头像",
		"头像网址",
		"图标",
	],
	desc: [
		"desc",
		"description",
		"bio",
		"intro",
		"slogan",
		"站点描述",
		"站点介绍",
		"站点简介",
		"网站简介",
		"网站描述",
		"博客描述",
		"描述",
		"简介",
		"介绍",
		"博客简介",
		"一句话",
		"签名",
	],
	tags: ["tags", "tag", "标签"],
};
const fields = new Map<string, string>();
for (const [key, list] of Object.entries(aliases)) {
	for (const label of list) fields.set(label, key);
}

/** Recognize the four-line Firefly template, common YAML/JSON fields and Markdown links. */
export function parseFriend(body: string): RequestFields | null {
	const input: Record<string, unknown> = {};
	function assign(key: string, value: unknown) {
		const name = fields.get(key.toLowerCase().replace(/[\s_-]/g, ""));
		if (!name) return;
		if (name === "tags" && typeof value === "string")
			input[name] = value
				.replace(/^\[|\]$/g, "")
				.split(/[,，、]/)
				.filter(Boolean);
		else input[name] = value;
	}
	const text = body.trim().replace(/^\x60{3}\w*\s*|\s*\x60{3}$/g, "");
	if (text.startsWith("{")) {
		try {
			for (const [key, value] of Object.entries(JSON.parse(text)))
				assign(key, value);
		} catch {
			return null;
		}
	} else {
		for (const line of text.split(/\n|[,，；;](?=[\p{L} _-]{1,24}[:：=])/u)) {
			const split = line.search(/[:：=]/);
			if (split < 1) continue;
			const key = line
				.slice(0, split)
				.trim()
				.replace(/^[-*>\s]+|\*+$/g, "");
			const value = line
				.slice(split + 1)
				.replace(/^\*+/g, "")
				.trim();
			if (value) assign(key, value.replace(/^["'<]|["'>]$/g, ""));
		}
		const link = text.match(
			/^\[([^\]\n]{1,80})\]\((https?:\/\/[^\s)]+)\)(?:\s*[-—:：]?\s*(.*))?$/i,
		);
		if (link) {
			input.title = link[1];
			input.siteurl = link[2];
			input.desc = link[3];
		}
	}
	try {
		return validateFields(input);
	} catch (error) {
		if (error instanceof HttpError) return null;
		throw error;
	}
}
