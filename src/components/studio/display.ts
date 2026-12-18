// Shared by Studio and the settings API. These keys also name the baked silhouettes.
export const operators = {
	endminf: "管理员（女）",
	si: "祀",
	zhuang: "庄方宜",
	rossi: "洛茜",
	typhos: "提弗洛斯",
};
export const qualities = { auto: "自动", sd: "标准", hd: "高清" };
export const adjustments = {
	blur: ["虚化", 0, 32, "px"],
	brightness: ["亮度", 10, 130, "%"],
	saturation: ["饱和度", 0, 200, "%"],
	vignette: ["暗角", 0, 100, "%"],
	position: ["垂直位置", 0, 100, "%"],
} as const;

export type LoginDisplay = {
	actor: keyof typeof operators;
	quality: keyof typeof qualities;
};
export type Display = LoginDisplay & {
	wallpaper: string;
	profileCard: string;
	friendCard: string;
} & Record<keyof typeof adjustments, number>;

export const defaults: Display = {
	actor: "endminf",
	quality: "auto",
	wallpaper: "",
	profileCard: "business_card_topic_chr_0036_jsspsi",
	friendCard: "",
	blur: 6,
	brightness: 54,
	saturation: 75,
	vignette: 56,
	position: 50,
};

export function validLoginDisplay(
	value: LoginDisplay | undefined,
): value is LoginDisplay {
	return (
		!!value &&
		typeof value.actor === "string" &&
		Object.hasOwn(operators, value.actor) &&
		typeof value.quality === "string" &&
		Object.hasOwn(qualities, value.quality)
	);
}

export function loginDisplay({ actor, quality }: LoginDisplay): LoginDisplay {
	return { actor, quality };
}
