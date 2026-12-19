<script lang="ts">
let { word }: { word: "mailbox" | "drafts" | "articles" } = $props();

// The supplied alphabet chart uses a 28-unit cap height. Keep the glyphs
// unhinted and in the same coordinate system so they remain sharp under tilt.
const glyphs = {
	a: "M2 0H30L24 14H8ZM16 14L24 28H8Z",
	b: "M4 0H28L12 13H4ZM4 15H12L28 28H4Z",
	c: "M4 0H28V8H4ZM4 10H14V18H4ZM4 20H28V28H4Z",
	d: "M8 0H24L16 14ZM0 14H16L8 28ZM16 14H32L24 28Z",
	e: "M4 0H28V18H4ZM4 20H14V28H4Z",
	f: "M4 0H28V18H23ZM11 20H28V28H4Z",
	i: "M9 7a7 7 0 1 0 14 0a7 7 0 1 0-14 0M23 9V28H9Z",
	l: "M4 0H28V20H4ZM4 22H28V28H4Z",
	m: "M10 6a6 6 0 1 0 12 0a6 6 0 1 0-12 0M1.5 22a6 6 0 1 0 12 0a6 6 0 1 0-12 0M18.5 22a6 6 0 1 0 12 0a6 6 0 1 0-12 0",
	o: "M11 0H21V28H11ZM6 7H10V21H6ZM22 7H26V21H22Z",
	r: "M11 0H28V18H4V7ZM7 20H28V28H7Z",
	s: "M11 0H28L22 28H5V20H11V18H4V7Z",
	t: "M13 0H28V16H18V18H28V28H4V12H13Z",
	x: "M16 0H27L21.5 13H10ZM9.5 15H15.5L10 28H4ZM16.5 15H22.5L28 28H22Z",
};
</script>

<svg class="mail-script" data-word={word} aria-hidden="true" viewBox={`0 0 ${word.length * 38 - 6} 28`} fill="currentColor">
	{#each [...word] as glyph, i}
		<path transform={`translate(${38 * i} 0)`} d={glyphs[glyph as keyof typeof glyphs]}/>
	{/each}
</svg>
