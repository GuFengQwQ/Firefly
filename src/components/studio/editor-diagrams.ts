import { PreviewQueue } from "./editor-queue";

function showCode(node: HTMLElement, text: string, message: string) {
	const code = node.ownerDocument.createElement("pre");
	code.textContent = text;
	node.replaceChildren(message, code);
}

class DiagramRenderer {
	private queue: PreviewQueue<
		{ codes: string[]; dark: boolean },
		(string | null)[]
	>;
	private cache = new Map<string, string | null>();
	private dark = false;

	constructor(
		private kind: "mermaid" | "plantuml",
		private label: string,
		spawn: () => Worker,
	) {
		this.queue = new PreviewQueue(spawn);
	}

	render(
		root: DocumentFragment,
		dark: boolean,
		report: (error: string) => void,
	): void {
		this.queue.cancel();
		// Keep only diagrams in this article and theme. Editing a paragraph
		// above a diagram should not cause another layout pass.
		const nodes = Array.from(
			root.querySelectorAll<HTMLElement>(
				`.${this.kind}-diagram[data-${this.kind}]`,
			),
		);
		const source = (node: HTMLElement) => node.dataset[this.kind] ?? "";
		const codes = [...new Set(nodes.map(source))];
		const old = this.cache;
		this.cache = new Map();
		if (dark === this.dark) {
			for (const code of codes) {
				const item = old.get(code);
				if (item !== undefined) this.cache.set(code, item);
			}
		}
		this.dark = dark;
		const draw = (node: HTMLElement) => {
			const code = source(node);
			const url = this.cache.get(code);
			if (!url) {
				showCode(
					node,
					code,
					url === null
						? `无法本地绘制 ${this.label} 图表，请检查语法和外部引用`
						: `正在本地绘制 ${this.label} 图表…`,
				);
				return;
			}
			const image = node.ownerDocument.createElement("img");
			image.alt = `${this.label} 图表`;
			image.src = url;
			node.replaceChildren(image);
		};
		nodes.forEach(draw);
		const missing = codes.filter((code) => !this.cache.has(code));
		if (!missing.length) return;
		this.queue.submit({ codes: missing, dark }, (result) => {
			if ("error" in result) {
				for (const node of nodes) {
					const code = source(node);
					if (!this.cache.has(code)) showCode(node, code, `${this.label} 源码`);
				}
				report(result.error);
				return;
			}
			missing.forEach((code, i) => {
				this.cache.set(code, result.value[i]);
			});
			nodes.forEach(draw);
		});
	}

	destroy(): void {
		this.queue.destroy();
		this.cache.clear();
	}
}

// Each queue creates its worker only on the first matching diagram.
export class DiagramPreview {
	private renderers = [
		new DiagramRenderer(
			"mermaid",
			"Mermaid",
			() =>
				new Worker(new URL("./editor-diagram-worker.ts", import.meta.url), {
					type: "module",
				}),
		),
		new DiagramRenderer(
			"plantuml",
			"PlantUML",
			() =>
				new Worker(new URL("./editor-plantuml-worker.ts", import.meta.url), {
					type: "module",
				}),
		),
	];

	render(
		root: DocumentFragment,
		dark: boolean,
		report: (error: string) => void,
	): void {
		for (const renderer of this.renderers) renderer.render(root, dark, report);
	}

	destroy(): void {
		for (const renderer of this.renderers) renderer.destroy();
	}
}
