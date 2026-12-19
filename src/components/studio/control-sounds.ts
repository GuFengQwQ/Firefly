import { type Effect, sound } from "./login-audio";

function buttonCue(control: HTMLElement): Effect {
	const cue = control.dataset.sound;
	if (
		cue === "popup-open" ||
		cue === "popup-close" ||
		cue === "confirm" ||
		cue === "cancel" ||
		cue === "common"
	)
		return cue;
	if (
		control.matches('a[href="#home"],.watch-hint button,[aria-expanded=true]')
	)
		return "popup-close";
	if (
		control.matches('a[href^="#"],[aria-expanded=false],[aria-haspopup=dialog]')
	)
		return "popup-open";
	if (control.localName === "summary")
		return control.closest("details[open]")
			? "dropdown-close"
			: "dropdown-open";
	if (control.matches(".config-button.undo,.watch-power")) return "cancel";
	if (
		(control instanceof HTMLButtonElement &&
			control.form &&
			control.type === "submit") ||
		control.matches(
			".config-button.save,.ff-editor .actions .btn,dialog .btn.danger",
		)
	)
		return "confirm";
	return "common";
}

function shortcut(event: KeyboardEvent): Effect | undefined {
	if (event.isComposing || event.repeat || event.altKey) return;
	const target = event.target;
	if (!(target instanceof Element)) return;
	const key = event.key.toLowerCase();
	if (event.ctrlKey || event.metaKey)
		return key === "s" && document.querySelector(".ff-editor")
			? "confirm"
			: undefined;
	if (target.closest("input,textarea,select,[contenteditable=true]")) return;
	if (document.querySelector("dialog[open]")) return;
	if (key === "escape") return "popup-close";
	if (
		((key === "q" || key === "e") &&
			document.querySelector(".settings-panel,.desk-tabs")) ||
		(target.closest(".config-tabs,.desk-tabs") &&
			["home", "end", "arrowleft", "arrowright"].includes(key))
	)
		return "common";
	if (key === "arrowup" || key === "arrowdown") {
		const rail = target.closest(".watch-right");
		const arrow = key === "arrowup" ? ".up" : ".down";
		if (rail?.querySelector(arrow)?.matches('[aria-disabled="false"]'))
			return "common";
	}
}

export function installControlSounds(): () => void {
	const controller = new AbortController();
	const { signal } = controller;
	const capture = { capture: true, signal };
	// Snapshot the button before a handler can disable it or replace the panel.
	// Only play on bubbling, after either drag handler can consume the click.
	const clicks = new WeakMap<MouseEvent, { cue: Effect; dialogs: number }>();
	document.addEventListener(
		"click",
		(event) => {
			if (!event.isTrusted || !(event.target instanceof Element)) return;
			const control = event.target.closest<HTMLElement>(
				"button,a[href],summary,[role=button]",
			);
			if (
				!control ||
				control.closest("[inert],:disabled,[aria-disabled=true]") ||
				(event.detail && control.matches(".geography .pan"))
			)
				return;
			clicks.set(event, {
				cue: buttonCue(control),
				dialogs: document.querySelectorAll("dialog[open]").length,
			});
		},
		capture,
	);
	document.addEventListener(
		"click",
		(event) => {
			const action = clicks.get(event);
			if (!action || event.defaultPrevented) return;
			const { cue, dialogs } = action;
			if (cue === "common") {
				const count = document.querySelectorAll("dialog[open]").length;
				if (count > dialogs) return sound("popup-open");
				if (count < dialogs) return sound("popup-close");
			}
			sound(cue);
		},
		{ signal },
	);
	document.addEventListener(
		"change",
		(event) => {
			const input = event.target;
			if (!(input instanceof Element) || input.closest("[inert],:disabled"))
				return;
			if (input.matches("select")) sound("dropdown-close");
			else if (
				input.matches("input:is([type=checkbox],[type=radio],[type=range])")
			)
				sound("common");
		},
		{ signal },
	);
	// Native Enter and Space already produce clicks. For custom shortcuts wait
	// until the target and Svelte window handlers have accepted the command.
	window.addEventListener(
		"keydown",
		(event) => {
			const cue = shortcut(event);
			if (cue)
				setTimeout(() => {
					if (!signal.aborted && event.defaultPrevented) sound(cue);
				}, 0);
		},
		capture,
	);
	document.addEventListener(
		"cancel",
		(event) => {
			if (!(event.target instanceof HTMLDialogElement)) return;
			setTimeout(() => {
				if (!signal.aborted && !event.defaultPrevented) sound("popup-close");
			}, 0);
		},
		capture,
	);
	return () => controller.abort();
}
