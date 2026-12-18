import {
	assertSelfContainedSvgForDom,
	initMerman,
	renderSvg,
} from "@mermanjs/web";
import wasm from "@mermanjs/web/wasm?url";

// This worker and its WASM runtime load only when a diagram exists. Markdown
// editing and rendering stay responsive while the runtime downloads.
self.onmessage = async ({
	data,
}: MessageEvent<{ codes: string[]; dark: boolean }>) => {
	try {
		await initMerman({ wasm });
		const appearance = data.dark ? "dark" : "light";
		const value = data.codes.map((code) => {
			try {
				const svg = renderSvg(code, {
					theme: { preset: "editor", appearance },
					svg: { pipeline: "parity" },
				});
				assertSelfContainedSvgForDom(svg);
				return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
			} catch {
				return null;
			}
		});
		self.postMessage({ value });
	} catch {
		self.postMessage({ error: "Mermaid 本地渲染器加载失败" });
	}
};
