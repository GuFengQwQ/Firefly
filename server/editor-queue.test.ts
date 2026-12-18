import assert from "node:assert/strict";
import { test } from "node:test";
import {
	PreviewQueue,
	type PreviewReply,
} from "../src/components/studio/editor-queue.ts";

function harness() {
	const workers: Worker[] = [];
	const sent: string[] = [];
	const replies: PreviewReply<string>[] = [];
	const queue = new PreviewQueue<string, string>(() => {
		const worker = {
			postMessage(text: string) {
				sent.push(text);
			},
			terminate() {},
		} as Worker;
		workers.push(worker);
		return worker;
	});
	return {
		queue,
		sent,
		replies,
		workers,
		submit(text: string, delay = 0) {
			queue.submit(text, (result) => replies.push(result), delay);
		},
		finish(value: string) {
			const worker = workers.at(-1);
			worker?.onmessage?.({ data: { value } } as MessageEvent);
		},
	};
}

test("preview coalesces pending edits and drops stale worker results", () => {
	const preview = harness();
	preview.submit("a");
	preview.submit("ab");
	preview.submit("abc");
	assert.deepEqual(preview.sent, ["a"]);
	preview.finish("stale");
	assert.deepEqual(preview.replies, []);
	assert.deepEqual(preview.sent, ["a", "abc"]);
	preview.finish("current");
	assert.deepEqual(preview.replies, [{ value: "current" }]);
	assert.equal(preview.workers.length, 1);
	preview.queue.destroy();
});

test("clearing the document cancels queued and active preview output", () => {
	const preview = harness();
	preview.submit("first");
	preview.submit("second");
	preview.queue.cancel();
	preview.finish("stale");
	assert.deepEqual(preview.sent, ["first"]);
	assert.deepEqual(preview.replies, []);
	preview.submit("delayed", 100);
	preview.queue.destroy();
	assert.equal(preview.workers[0].onmessage, null);
	assert.deepEqual(preview.sent, ["first"]);
});

test("preview recovers after a worker failure without sending stale content", () => {
	const preview = harness();
	preview.submit("old");
	preview.workers[0].onerror?.({} as ErrorEvent);
	assert.match((preview.replies[0] as { error: string }).error, /重试/);
	preview.submit("new");
	preview.finish("rendered");
	assert.equal(preview.workers.length, 2);
	assert.deepEqual(preview.replies.at(-1), { value: "rendered" });
	preview.queue.destroy();
});
