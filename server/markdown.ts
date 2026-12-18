import { type ChildProcess, fork } from "node:child_process";
import type { MarkdownHeading } from "@astrojs/markdown-remark";
import { HttpError } from "./context.ts";

export interface WikiPost {
	slug: string;
	title: string;
	description?: string;
	category?: string;
	tags?: string[];
	published?: string | Date;
	image?: string;
}

export interface MarkdownJob {
	source: string;
	slug?: string;
	posts?: WikiPost[];
}

export interface RenderedMarkdown {
	html: string;
	headings: MarkdownHeading[];
	words: number;
	minutes: number;
	excerpt: string;
}

// Shiki grammars, the native diagram engine and the Unified processor are
// expensive to keep around on a 1 GB machine. Only the author needs them.
// One warm child serializes edits and exits after a minute without renders.
let renderer: ChildProcess | undefined;
let idle: NodeJS.Timeout | undefined;
let pending = 0;
let tail = Promise.resolve();

function dispatch(job: MarkdownJob): Promise<RenderedMarkdown> {
	clearTimeout(idle);
	if (!renderer?.connected) {
		renderer = fork(new URL("./markdown-worker.ts", import.meta.url), [], {
			execArgv: ["--import=tsx", "--max-old-space-size=224"],
			serialization: "advanced",
		});
		renderer.unref();
		renderer.channel?.unref();
	}
	const child = renderer;
	return new Promise((resolve, reject) => {
		const timeout = setTimeout(
			() => fail(new HttpError(422, "渲染超时，请精简图表或分段提交")),
			20_000,
		);
		function clean() {
			clearTimeout(timeout);
			child.off("exit", onExit);
			child.off("error", fail);
			child.off("message", receive);
		}
		function fail(error: Error) {
			clean();
			child.kill();
			renderer = undefined;
			reject(error);
		}
		function onExit() {
			fail(new HttpError(503, "渲染进程已退出，请缩短正文或稍后重试"));
		}
		function receive(message: RenderedMarkdown | { error: string }) {
			clean();
			idle = setTimeout(() => {
				child.kill();
				renderer = undefined;
			}, 60_000).unref();
			if ("error" in message) reject(new HttpError(422, message.error));
			else resolve(message);
		}
		child.once("exit", onExit);
		child.once("error", fail);
		child.once("message", receive);
		try {
			child.send(job);
		} catch {
			fail(new HttpError(503, "渲染进程不可用，请重试"));
		}
	});
}

export async function renderMarkdown(
	source: string,
	slug?: string,
	posts?: WikiPost[],
	cancelled?: () => boolean,
): Promise<RenderedMarkdown> {
	if (pending >= 8) throw new HttpError(429, "渲染请求过多，请稍后再试");
	pending++;
	const result = tail.then(() => {
		// The editor aborts older previews as it receives fresh input. Skip
		// stale work before passing a potentially large post through IPC.
		if (cancelled?.()) throw new HttpError(409, "预览已取消");
		return dispatch({ source, slug, posts });
	});
	tail = result.then(
		() => undefined,
		() => undefined,
	);
	try {
		return await result;
	} finally {
		pending--;
	}
}
