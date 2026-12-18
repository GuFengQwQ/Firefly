import sharpService from "astro/assets/services/sharp";

// Markdown 中已压缩的原尺寸 WebP 再次编码会损伤线稿，也可能增大动图。
// 显式调整尺寸、格式、背景或质量时仍交给 Astro 默认的 Sharp 服务。
export default {
	...sharpService,
	async transform(input, options, config, logger) {
		const { src, width, height, format, quality, background } = options;
		if (
			config.service.config.preserveOriginalWebp &&
			format === "webp" &&
			!quality &&
			!background &&
			!/^https?:/i.test(src) &&
			/\.webp$/i.test(src)
		) {
			const { default: sharp } = await import("sharp");
			const meta = await sharp(input).metadata();
			if (
				meta.format === "webp" &&
				(!meta.orientation || meta.orientation === 1) &&
				(!width || width === meta.width) &&
				(!height || height === (meta.pageHeight ?? meta.height))
			) {
				return { data: input, format };
			}
		}
		return sharpService.transform(input, options, config, logger);
	},
};
