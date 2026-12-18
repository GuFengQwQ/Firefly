import { type ChildProcess, fork } from "node:child_process";
import type { MarkdownHeading } from "@astrojs/markdown-remark";
import type { WikiPost } from "../src/plugins/studio-markdown.ts";

export type { WikiPost } from "../src/plugins/studio-markdown.ts";

import { HttpError } from "./context.ts";

export interface MarkdownJob {
	source: string;
	slug?: string;
	assetRoot?: string;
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
			// The renderer only needs runtime paths and locale, never admin secrets.
			env: Object.fromEntries(
				Object.entries(process.env).filter(([key]) =>
					/^(PATH|SystemRoot|TEMP|TMP|TMPDIR|LANG|LC_ALL|TZ|NODE_ENV)$/i.test(
						key,
					),
				),
			),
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
	assetRoot = slug,
): Promise<RenderedMarkdown> {
	if (pending >= 8) throw new HttpError(429, "渲染请求过多，请稍后再试");
	pending++;
	const result = tail.then(() => dispatch({ source, slug, posts, assetRoot }));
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
