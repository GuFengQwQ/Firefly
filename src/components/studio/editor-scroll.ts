type Pane = Pick<HTMLElement, "clientHeight" | "scrollHeight" | "scrollTop">;

function travel(pane: Pane): number {
	return pane.scrollHeight - pane.clientHeight;
}

/** Match the two scrollbars even when rendered images and code change height. */
export function linkProgress(
	source: Pane,
	preview: Pane,
): {
	refresh: () => void;
	edited: () => void;
	fromSource: () => void;
	fromPreview: () => void;
} {
	// Remember the browser's actual (possibly rounded) result, not the value
	// requested. The iframe and editor may deliver their scroll events in
	// different frames. A real user movement always takes precedence.
	const written = new Map<Pane, number>();
	let previewTravel = travel(preview);
	let sourceTravel = travel(source);
	let previewLeads = false;

	function align(from: Pane, to: Pane) {
		const distance = travel(from);
		if (
			distance <= 0 ||
			travel(to) <= 0 ||
			!from.clientHeight ||
			!to.clientHeight
		)
			return;
		const fraction = Math.min(1, Math.max(0, from.scrollTop / distance));
		const next = fraction * travel(to);
		if (Math.abs(next - to.scrollTop) > 0.5) to.scrollTop = next;
		written.set(to, to.scrollTop);
	}

	function refresh() {
		// Keep the active preview steady while CodeMirror measures wrapped
		// lines that were previously outside its virtual viewport.
		if (previewTravel !== travel(preview)) previewLeads = false;
		previewTravel = travel(preview);
		sourceTravel = travel(source);
		if (previewLeads) align(preview, source);
		else align(source, preview);
	}

	return {
		refresh,
		edited() {
			// A text change can scroll the caret into view at the same time as
			// the document grows. Let CodeMirror choose that new position.
			previewLeads = false;
			written.delete(source);
		},
		fromSource() {
			if (previewLeads && sourceTravel !== travel(source)) return refresh();
			if (source.scrollTop !== written.get(source)) {
				previewLeads = false;
				refresh();
			}
			written.delete(source);
		},
		fromPreview() {
			// A shorter preview can clamp scrollTop before ResizeObserver runs.
			// Don't move the editor in response to that layout change.
			if (previewTravel !== travel(preview)) return refresh();
			if (preview.scrollTop !== written.get(preview)) {
				previewLeads = true;
				refresh();
			}
			written.delete(preview);
		},
	};
}
