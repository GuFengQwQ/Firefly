import { type PreviewJob, renderPreview } from "./browser-markdown";

self.onmessage = async ({ data }: MessageEvent<PreviewJob>) => {
	try {
		const value = await renderPreview(data);
		self.postMessage({ value });
	} catch (error) {
		self.postMessage({
			error: error instanceof Error ? error.message : "Markdown 本地渲染失败",
		});
	}
};
