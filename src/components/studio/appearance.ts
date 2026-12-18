import {
	derived,
	get,
	type Readable,
	type Writable,
	writable,
} from "svelte/store";
import { api } from "./client";
import {
	type Display,
	defaults,
	type LoginDisplay,
	loginDisplay,
	validLoginDisplay,
} from "./display";

const localKey = "firefly.login.display";
const reducedKey = "firefly.login.still";
const initialHeight = window.innerHeight * window.devicePixelRatio;
export const automaticQuality: "hd" | "sd" =
	initialHeight >= 1000 ? "hd" : "sd";

function read(key: string) {
	try {
		return JSON.parse(localStorage.getItem(key) ?? "null");
	} catch {
		return null;
	}
}
function remember(key: string, value: unknown) {
	try {
		if (value == null) localStorage.removeItem(key);
		else localStorage.setItem(key, JSON.stringify(value));
	} catch {
		// Private windows can disallow storage. In-memory settings still work.
	}
}

const override = read(localKey);
const device = writable<LoginDisplay | null>(
	validLoginDisplay(override) ? loginDisplay(override) : null,
);
export const customLogin: Readable<boolean> = derived(
	device,
	(item) => item !== null,
);
const serverLogin = writable<LoginDisplay>(loginDisplay(defaults));
export const login: Readable<LoginDisplay> = derived(
	[device, serverLogin],
	([custom, saved]) => custom ?? saved,
);
export const savedDisplay: Writable<Display> = writable<Display>(defaults);
export const backdrop: Writable<Display> = writable<Display>(defaults);
export const reducedMotion: Writable<boolean> = writable<boolean>(
	read(reducedKey) ??
		window.matchMedia("(prefers-reduced-motion: reduce)").matches,
);

export function setReduced(value: boolean): void {
	remember(reducedKey, value);
	reducedMotion.set(value);
}
export function setLogin(value: LoginDisplay | null): void {
	const next = value && loginDisplay(value);
	device.set(next);
	remember(localKey, next);
}

const images = import.meta.glob<string>("../../assets/studio-actors/*.webp", {
	eager: true,
	import: "default",
	query: "?url",
});
// Vite emits URL strings only. The SVG requests exactly one of the images.
export const actorMedia: Readable<{ walk: string; still: string }> = derived(
	login,
	({ actor, quality }) => {
		const image = (name: string) =>
			images[`../../assets/studio-actors/${actor}-${name}.webp`];
		return {
			walk: image(quality === "auto" ? automaticQuality : quality),
			still: image("still"),
		};
	},
);

export async function loadLogin(): Promise<void> {
	const res = await fetch("/api/public/login-display", { cache: "no-store" });
	if (!res.ok) return;
	const publicDisplay = await res.json();
	if (validLoginDisplay(publicDisplay))
		serverLogin.set(loginDisplay(publicDisplay));
}

function apply(value: Display) {
	savedDisplay.set(value);
	backdrop.set(value);
	serverLogin.set(loginDisplay(value));
}

export async function loadDisplay(signal: AbortSignal): Promise<void> {
	const data = await api<Display>("/appearance", { signal });
	if (!signal.aborted) apply(data);
}

export function clearDisplay(): void {
	savedDisplay.set(defaults);
	backdrop.set(defaults);
}

export async function saveDisplay(
	display: Display,
	friendCards: Record<number, string> = {},
): Promise<void> {
	const previous = get(savedDisplay);
	apply(
		await api<Display>("/appearance", {
			method: "PUT",
			body: JSON.stringify({ ...display, friendCards }),
		}),
	);
	if (previous.actor !== display.actor || previous.quality !== display.quality)
		setLogin(null);
}
