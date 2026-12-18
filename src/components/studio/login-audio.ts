import { get, type Writable, writable } from "svelte/store";

// Only URLs are bundled with the login screen. Never request both music codecs.
const files = import.meta.glob<string>(
	"../../assets/studio-audio/*.{mp3,ogg}",
	{
		eager: true,
		import: "default",
		query: "?url&no-inline",
	},
);
const beat = 60 / 122;
const bridgeLead = 2.5 * beat;
const endingLead = beat / 2;
const key = "console.login.sound";
// Admin.astro fixes the device once, regardless of resizing or rotation.
export const desktopAudio: boolean =
	typeof document !== "undefined" &&
	document.documentElement.dataset.device === "desktop";
const defaults = { muted: false, music: 65, effects: 85 };
type Levels = typeof defaults;
export type Effect =
	| "common"
	| "enter"
	| "close"
	| "popup-open"
	| "popup-close"
	| "dropdown-open"
	| "dropdown-close"
	| "confirm"
	| "cancel";
type Track = "intro" | "transition" | "theme" | "ending";
type Sample = Track | Effect;

function preferences(): Levels {
	try {
		const value = JSON.parse(localStorage.getItem(key) ?? "null");
		if (
			value &&
			typeof value.muted === "boolean" &&
			[value.music, value.effects].every(
				(n) => Number.isInteger(n) && n >= 0 && n <= 100,
			)
		)
			return { muted: value.muted, music: value.music, effects: value.effects };
	} catch {
		/* Private browsing. */
	}
	return { ...defaults };
}

export const levels: Writable<Levels> = writable(
	desktopAudio ? preferences() : { ...defaults, muted: true },
);

export function changeSound(patch: Partial<Levels>): void {
	if (!desktopAudio) return;
	const next = { ...get(levels), ...patch };
	levels.set(next);
	try {
		localStorage.setItem(key, JSON.stringify(next));
	} catch {
		/* Memory only. */
	}
	active?.wake();
}

function nextBeat(start: number, threshold: number) {
	return start + Math.max(0, Math.ceil((threshold - start) / beat)) * beat;
}

// All sources use one audio clock. A suspended browser context waits for a
// gesture without advancing the score or scheduling a second copy of it.
class StudioMixer {
	private ctx = new AudioContext({ latencyHint: "interactive" });
	private stop = new AbortController();
	private music = this.ctx.createGain();
	private effects = this.ctx.createGain();
	private score = this.ctx.createGain();
	private pending = new Map<Sample, Promise<AudioBuffer | undefined>>();
	private loop?: AudioBufferSourceNode;
	private opus = !!new Audio().canPlayType('audio/ogg; codecs="opus"');
	private started = false;
	private startTime = 0;
	private unsubscribe: () => void;
	private cleanup?: ReturnType<typeof setTimeout>;

	constructor(private login: boolean) {
		this.score.connect(this.music);
		this.music.connect(this.ctx.destination);
		this.effects.connect(this.ctx.destination);
		this.unsubscribe = levels.subscribe(({ music, effects, muted }) => {
			this.music.gain.setTargetAtTime(
				muted ? 0 : music / 100,
				this.ctx.currentTime,
				0.015,
			);
			this.effects.gain.setTargetAtTime(
				muted ? 0 : effects / 100,
				this.ctx.currentTime,
				0.015,
			);
		});
		const options = { capture: true, signal: this.stop.signal };
		if (login) {
			for (const name of ["pointerdown", "keydown", "click"])
				document.addEventListener(name, this.wake, options);
		}
		window.addEventListener("pageshow", this.wake, options);
		document.addEventListener(
			"visibilitychange",
			() => {
				if (document.hidden) void this.ctx.suspend().catch(() => {});
				else this.wake();
			},
			options,
		);
		window.addEventListener(
			"pagehide",
			(event) => {
				if (!event.persisted) this.dispose();
			},
			options,
		);
		this.wake();
	}

	private load(name: Sample, music = false) {
		let promise = this.pending.get(name);
		if (!promise) {
			const decode = async (ext: string) => {
				const response = await fetch(
					files[`../../assets/studio-audio/${name}.${ext}`],
					{ signal: this.stop.signal },
				);
				if (!response.ok) throw new Error("Audio unavailable");
				return this.ctx.decodeAudioData(await response.arrayBuffer());
			};
			const request =
				music && this.opus
					? decode("ogg").catch(() => {
							if (!this.stop.signal.aborted) return decode("mp3");
						})
					: decode("mp3");
			promise = request.catch(() => undefined);
			this.pending.set(name, promise);
		}
		return promise;
	}

	private start(
		buf: AudioBuffer,
		bus: GainNode,
		when: number,
		loopStart?: number,
	) {
		const src = this.ctx.createBufferSource();
		src.buffer = buf;
		src.connect(bus);
		if (loopStart !== undefined) {
			src.loop = true;
			src.loopStart = loopStart;
			this.loop = src;
		}
		src.start(when);
		return src;
	}

	private async playScore() {
		const ctx = this.ctx;
		void this.load("ending", true);
		const prelude = await this.load("intro", true);
		if (!this.login) return;
		this.startTime = ctx.currentTime;
		const introBus = ctx.createGain();
		introBus.connect(this.score);
		const intro =
			prelude && this.start(prelude, introBus, this.startTime, 94426 / 48000);
		this.pending.delete("intro");
		const [theme, bridge] = await Promise.all([
			this.load("theme", true),
			this.load("transition", true),
		]);
		if (!this.login || !theme) return;
		const cue = intro
			? nextBeat(
					this.startTime,
					Math.max(
						this.startTime + 4 * beat,
						ctx.currentTime + bridgeLead + 0.02,
					),
				)
			: ctx.currentTime;
		if (intro) {
			introBus.gain
				.setValueAtTime(1, cue)
				.linearRampToValueAtTime(0, cue + 0.5);
			intro.stop(cue + 0.5);
			if (bridge) this.start(bridge, this.score, cue - bridgeLead);
		}
		this.start(theme, this.score, cue, 0);
	}

	wake = () => {
		const opts = get(levels);
		if (document.hidden || opts.muted) return;
		if (this.ctx.state !== "running") void this.ctx.resume().catch(() => {});
		if (!this.login) return;
		if (!this.started && opts.music) {
			this.started = true;
			void this.playScore().catch(() => {});
		}
		if (opts.effects) {
			for (const cue of [
				"enter",
				"common",
				"popup-open",
				"popup-close",
				"close",
			] as const)
				void this.load(cue);
		}
	};

	play(name: Effect) {
		const opts = get(levels);
		if (opts.muted || !opts.effects || document.hidden) return;
		if (this.ctx.state !== "running") this.wake();
		const time = performance.now();
		void this.load(name).then((buf) => {
			// Never replay a stale click when a slow download completes.
			if (buf && !this.stop.signal.aborted && performance.now() - time < 500)
				this.start(buf, this.effects, this.ctx.currentTime);
		});
	}

	finish() {
		if (!this.login) return;
		this.login = false;
		for (const name of ["pointerdown", "keydown", "click"])
			document.removeEventListener(name, this.wake, true);
		if (this.ctx.state !== "running" || get(levels).muted)
			return this.dispose();
		const cue = nextBeat(
			this.startTime,
			this.ctx.currentTime + endingLead + 0.015,
		);
		const fade = this.score.gain;
		fade.setValueAtTime(1, cue);
		for (let i = 1; i <= 24; i++)
			fade.linearRampToValueAtTime((1 - i / 24) ** 3, cue + (3 * i) / 24);
		this.loop?.stop(cue + 3);
		this.loop = undefined;
		void this.pending.get("ending")?.then((buf) => {
			if (buf && !this.stop.signal.aborted && this.ctx.currentTime <= cue)
				this.start(buf, this.music, cue - endingLead);
		});
		// Let the ending ring out, then release the large decoded score. Keep
		// the unlocked context and short effects for the watch and its panels.
		this.cleanup = setTimeout(
			() => {
				this.music.disconnect();
				for (const track of ["intro", "theme", "transition", "ending"] as const)
					this.pending.delete(track);
			},
			Math.ceil(1000 * (cue - this.ctx.currentTime + 8.2)),
		);
	}

	dispose = () => {
		if (this.stop.signal.aborted) return;
		clearTimeout(this.cleanup);
		this.login = false;
		this.stop.abort();
		this.unsubscribe();
		this.pending.clear();
		void this.ctx.close().catch(() => {});
		if (active === this) active = undefined;
	};
}

let active: StudioMixer | undefined;
export function beginLoginAudio(): void {
	if (!desktopAudio) return;
	active?.dispose();
	try {
		active = new StudioMixer(true);
	} catch {
		/* Audio must never block login. */
	}
}
export function sound(cue: Effect): void {
	if (!desktopAudio) return;
	// Restored sessions instantiate an effects-only mixer on the first action.
	if (!active) {
		const opts = get(levels);
		if (opts.muted || !opts.effects || document.hidden) return;
		try {
			active = new StudioMixer(false);
		} catch {
			return;
		}
	}
	active?.play(cue);
}
export function finishLoginAudio(): void {
	active?.finish();
}
export function closeLoginAudio(): void {
	active?.dispose();
}
