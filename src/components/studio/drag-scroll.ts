// The map and the watch's right-hand column already own their pointer gestures.
const nativeGesture = [
	"input",
	"textarea",
	"select",
	"option",
	"video",
	"audio",
	"[contenteditable]:not([contenteditable=false])",
	"[role=slider]",
	"[role=scrollbar]",
	"[draggable=true]",
	".cm-editor",
	".cm-tooltip",
	".watch-right",
	".geography",
].join(",");

// A paragraph (including its empty space) is an element. Only keep native
// selection when the press is on an actual character adjacent to the caret.
function overText(doc: Document, target: Element, x: number, y: number) {
	if (
		target.closest("a,button,[role=button]") ||
		getComputedStyle(target).userSelect === "none"
	)
		return false;
	const caret = doc.caretPositionFromPoint?.(x, y);
	const range = caret ? doc.createRange() : doc.caretRangeFromPoint?.(x, y);
	if (!range) return false;
	const node = caret?.offsetNode ?? range.startContainer;
	const i = caret?.offset ?? range.startOffset;
	if (node.nodeType !== Node.TEXT_NODE || !target.contains(node)) return false;
	range.setStart(node, Math.max(0, i - 1));
	range.setEnd(node, Math.min(node.textContent?.length ?? 0, i + 1));
	return Array.from(range.getClientRects()).some(
		(r) => x >= r.left && x <= r.right && y >= r.top && y <= r.bottom,
	);
}

type Track = {
	node: Element;
	horizontal: boolean;
	max: number;
	scale: number;
	position: number;
};

function scrollTrack(
	start: Element,
	horizontal: boolean,
	delta: number,
): Track | undefined {
	const root = start.ownerDocument.scrollingElement;
	let nearest: Track | undefined;
	for (let node: Element | null = start; node; node = node.parentElement) {
		const style = getComputedStyle(node);
		const overflow = horizontal ? style.overflowX : style.overflowY;
		const max = horizontal
			? node.scrollWidth - node.clientWidth
			: node.scrollHeight - node.clientHeight;
		if (
			max > 0 &&
			(["auto", "scroll", "overlay"].includes(overflow) ||
				(node === root && overflow === "visible"))
		) {
			const position = horizontal ? node.scrollLeft : node.scrollTop;
			const rect = node.getBoundingClientRect();
			const box = node as HTMLElement;
			const size = horizontal ? box.offsetWidth : box.offsetHeight;
			const scale =
				node === root ? 1 : (horizontal ? rect.width : rect.height) / size;
			const track = { node, horizontal, max, scale: scale || 1, position };
			nearest ??= track;
			if (delta > 0 ? position < max : position > 0) return track;
		}
		// A modal never hands a drag to the covered panel.
		if (node.localName === "dialog") break;
	}
	return nearest;
}

/** Preserve subpixel movement on scaled panels, clamping before the next delta. */
export function dragPosition(
	position: number,
	delta: number,
	scale: number,
	max: number,
): number {
	return Math.min(max, Math.max(0, position + delta / scale));
}

function listen(doc: Document) {
	const controller = new AbortController();
	const options = { capture: true, signal: controller.signal };
	let drag:
		| {
				id: number;
				target: Element;
				x: number;
				y: number;
				moved: boolean;
				track?: Track;
		  }
		| undefined;
	let blockClick = false;
	function finish() {
		if (drag?.moved) doc.documentElement.removeAttribute("data-drag-scrolling");
		drag = undefined;
	}
	doc.addEventListener(
		"pointerdown",
		(e) => {
			if (!e.isPrimary || e.button !== 0) return;
			finish();
			blockClick = false;
			if (e.pointerType !== "mouse") return;
			const target = e.target as Element;
			if (
				e.defaultPrevented ||
				e.ctrlKey ||
				e.metaKey ||
				e.shiftKey ||
				e.altKey ||
				!target?.closest ||
				target.closest(nativeGesture) ||
				overText(doc, target, e.clientX, e.clientY)
			)
				return;
			// Do not take over the native scrollbar thumb.
			if (
				(target.scrollHeight > target.clientHeight &&
					e.offsetX >= target.clientWidth) ||
				(target.scrollWidth > target.clientWidth &&
					e.offsetY >= target.clientHeight)
			)
				return;
			drag = {
				id: e.pointerId,
				target,
				x: e.clientX,
				y: e.clientY,
				moved: false,
			};
		},
		options,
	);
	doc.addEventListener(
		"pointermove",
		(e) => {
			if (!drag || e.pointerId !== drag.id) return;
			if (!(e.buttons & 1) || !drag.target.isConnected) return finish();
			const dx = drag.x - e.clientX;
			const dy = drag.y - e.clientY;
			if (!drag.moved) {
				if (Math.hypot(dx, dy) < 5) return;
				drag.moved = true;
				blockClick = true;
				const horizontal = Math.abs(dx) > Math.abs(dy);
				drag.track = scrollTrack(drag.target, horizontal, horizontal ? dx : dy);
				if (!drag.track && horizontal)
					drag.track = scrollTrack(drag.target, false, dy);
				drag.target.setPointerCapture(drag.id);
				if (drag.track)
					doc.documentElement.setAttribute("data-drag-scrolling", "");
			}
			const track = drag.track;
			if (!track) return;
			e.preventDefault();
			track.position = dragPosition(
				track.position,
				track.horizontal ? dx : dy,
				track.scale,
				track.max,
			);
			if (track.horizontal) track.node.scrollLeft = track.position;
			else track.node.scrollTop = track.position;
			drag.x = e.clientX;
			drag.y = e.clientY;
		},
		options,
	);
	for (const type of [
		"pointerup",
		"pointercancel",
		"lostpointercapture",
	] as const)
		doc.addEventListener(
			type,
			(e) => {
				if (e.pointerId === drag?.id) finish();
			},
			options,
		);
	for (const type of ["selectstart", "dragstart"] as const)
		doc.addEventListener(
			type,
			(e) => {
				if (drag) e.preventDefault();
			},
			options,
		);
	doc.addEventListener(
		"click",
		(e) => {
			if (!blockClick || !e.detail) return;
			blockClick = false;
			e.preventDefault();
			e.stopImmediatePropagation();
		},
		options,
	);
	doc.defaultView?.addEventListener("blur", finish, {
		signal: controller.signal,
	});
	return () => {
		finish();
		controller.abort();
	};
}

/** Bind once for the admin shell. A same-origin preview has its own document. */
export function installDragScroll(): () => void {
	if (document.documentElement.dataset.device === "mobile") return () => {};
	const stop = listen(document);
	let stopPreview: (() => void) | undefined;
	function attach(frame: HTMLIFrameElement) {
		stopPreview?.();
		const doc = frame.contentDocument;
		if (!doc) return;
		const detach = listen(doc);
		stopPreview = detach;
		// The editor can disappear while the shell stays mounted. Release its
		// document (and rendered post) rather than holding it until next edit.
		doc.defaultView?.addEventListener("pagehide", (event) => {
			if (!event.persisted && stopPreview === detach) {
				detach();
				stopPreview = undefined;
			}
		});
	}
	function loaded(e: Event) {
		if (
			e.target instanceof HTMLIFrameElement &&
			e.target.matches(".preview iframe")
		)
			attach(e.target);
	}
	document.addEventListener("load", loaded, true);
	const frame = document.querySelector<HTMLIFrameElement>(".preview iframe");
	if (frame) attach(frame);
	return () => {
		document.removeEventListener("load", loaded, true);
		stopPreview?.();
		stop();
	};
}
