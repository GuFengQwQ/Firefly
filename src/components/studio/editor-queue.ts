export type PreviewReply<T> = { value: T } | { error: string };

// Avoid queuing stale full articles in a worker's message port. At most one
// job is in flight, and a newer edit replaces the single waiting job.
export class PreviewQueue<Input, Output> {
	private worker?: Worker;
	private active = false;
	private version = 0;
	private lastStarted = 0;
	private waiting?: () => void;
	private timer?: ReturnType<typeof setTimeout>;
	private timeout?: ReturnType<typeof setTimeout>;

	constructor(private readonly spawn: () => Worker) {}

	submit(
		input: Input,
		done: (reply: PreviewReply<Output>) => void,
		delay = 0,
	): void {
		this.cancel();
		const version = this.version;
		const dispatch = () => {
			if (this.active) {
				this.waiting = dispatch;
				return;
			}
			this.active = true;
			this.lastStarted = Date.now();
			const finish = (reply: PreviewReply<Output>, restart = false) => {
				this.release();
				if (restart) {
					this.worker?.terminate();
					this.worker = undefined;
				}
				const next = this.waiting;
				this.waiting = undefined;
				if (this.version === version) done(reply);
				next?.();
			};
			const fail = () => {
				finish({ error: "本地渲染器未能运行，请重试" }, true);
			};
			try {
				this.worker ??= this.spawn();
				const worker = this.worker;
				worker.onmessage = (event: MessageEvent<PreviewReply<Output>>) => {
					finish(event.data);
				};
				worker.onerror = worker.onmessageerror = fail;
				this.timeout = setTimeout(fail, 30_000);
				worker.postMessage(input);
			} catch {
				fail();
			}
		};
		// Render immediately on open, then debounce bursts. Long typing
		// sessions still get updates without requiring the author to pause.
		const wait = Math.min(delay, this.lastStarted + 400 - Date.now());
		if (wait > 0) this.timer = setTimeout(dispatch, wait);
		else dispatch();
	}

	private release(): void {
		clearTimeout(this.timeout);
		this.active = false;
		if (!this.worker) return;
		this.worker.onmessage = null;
		this.worker.onmessageerror = null;
		this.worker.onerror = null;
	}

	cancel(): void {
		clearTimeout(this.timer);
		this.version++;
		this.waiting = undefined;
	}

	destroy(): void {
		this.cancel();
		this.release();
		this.worker?.terminate();
		this.worker = undefined;
		this.lastStarted = 0;
	}
}
