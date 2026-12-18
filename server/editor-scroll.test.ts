import assert from "node:assert/strict";
import { test } from "node:test";
import { linkProgress } from "../src/components/studio/editor-scroll.ts";

function pane(distance: number) {
	let top = 0;
	return {
		clientHeight: 200,
		scrollHeight: distance + 200,
		get scrollTop() {
			return top;
		},
		set scrollTop(next: number) {
			top = Math.round(next);
		},
	};
}

test("sync follows both scrollbars without reflecting a rounded position", () => {
	const editor = pane(10_000);
	const preview = pane(13);
	const sync = linkProgress(editor, preview);
	editor.scrollTop = 4630;
	sync.refresh();
	assert.equal(preview.scrollTop, 6);
	sync.fromPreview();
	assert.equal(editor.scrollTop, 4630);
	preview.scrollTop = 8;
	sync.fromPreview();
	assert.equal(editor.scrollTop, 6154);
	sync.fromSource();
	assert.equal(preview.scrollTop, 8);
	editor.scrollTop = 10_000;
	sync.fromSource();
	assert.equal(preview.scrollTop, 13);
	// User reverses direction before the browser emits the previous scroll.
	preview.scrollTop = 0;
	sync.fromPreview();
	assert.equal(editor.scrollTop, 0);
});

test("preview reflow and a temporarily hidden pane never pull the editor back", () => {
	const editor = pane(1000);
	const preview = pane(2000);
	const sync = linkProgress(editor, preview);
	editor.scrollTop = 750;
	sync.fromSource();
	assert.equal(preview.scrollTop, 1500);
	preview.scrollHeight = 600;
	preview.scrollTop = 400;
	sync.fromPreview();
	assert.equal(editor.scrollTop, 750);
	assert.equal(preview.scrollTop, 300);
	preview.scrollHeight = 200;
	preview.scrollTop = 0;
	sync.fromPreview();
	assert.equal(editor.scrollTop, 750);
	preview.clientHeight = 0;
	sync.refresh();
	assert.equal(preview.scrollTop, 0);
	preview.clientHeight = 200;
	preview.scrollHeight = 4200;
	sync.refresh();
	assert.equal(preview.scrollTop, 3000);
});

test("measuring new wrapped lines does not move an active preview", () => {
	const editor = pane(1000);
	const preview = pane(2000);
	const sync = linkProgress(editor, preview);
	preview.scrollTop = 500;
	sync.fromPreview();
	assert.equal(editor.scrollTop, 250);
	editor.scrollHeight += 400;
	editor.scrollTop = 315;
	sync.fromSource();
	assert.equal(editor.scrollTop, 350);
	assert.equal(preview.scrollTop, 500);
	editor.scrollHeight += 200;
	sync.refresh();
	assert.equal(editor.scrollTop, 400);
	assert.equal(preview.scrollTop, 500);
	editor.scrollTop = 800;
	sync.fromSource();
	assert.equal(preview.scrollTop, 1000);
	preview.scrollTop = 250;
	sync.fromPreview();
	sync.edited();
	editor.scrollHeight += 200;
	editor.scrollTop = 1800;
	sync.fromSource();
	assert.equal(editor.scrollTop, 1800);
	assert.equal(preview.scrollTop, 2000);
});
