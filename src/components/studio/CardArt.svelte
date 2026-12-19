<script lang="ts">
import ArtViewer from "./ArtViewer.svelte";
import { type Namecard, namecards } from "./namecards";

const {
	card,
	banner = false,
	choices = namecards,
	onselectcard,
	onclose,
}: {
	card: Namecard;
	banner?: boolean;
	choices?: Namecard[];
	onselectcard: (id: string) => void;
	onclose: () => void;
} = $props();

// A new search can filter out the card still shown in the preview.
const index = $derived(choices.findIndex((item) => item.id === card.id));
const slides = $derived(index < 0 ? [card, ...choices] : choices);
const items = $derived(
	slides.map((item) => ({
		src: banner ? item.banner : item.image,
		name: item.name,
		detail: item.operator || item.group,
	})),
);
</script>

<ArtViewer {items} index={Math.max(0, index)} {onclose}
	onselect={(i: number) => onselectcard(slides[i].id)} selectLabel="使用名片" />
