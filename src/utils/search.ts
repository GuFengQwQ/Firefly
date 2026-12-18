import type { SearchResult } from "@/global";

interface SearchPage {
	total: number;
	results: Array<{ title: string; url: string; excerpt: string }>;
}

// Pagefind's Svelte templates consume HTML. Escape *every* text fragment
// from the dynamic API before adding our own highlight tags.
export function createHighlighter(query: string): (text: string) => string {
	const terms = query
		.trim()
		.split(/\s+/, 8)
		.map((term) => term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	const pattern = new RegExp(`(${terms.join("|")})`, "giu");
	return (text: string) =>
		text
			.split(pattern)
			.map((part, index) => {
				const safe = part
					.replaceAll("&", "&amp;")
					.replaceAll("<", "&lt;")
					.replaceAll(">", "&gt;");
				return index % 2 ? `<mark>${safe}</mark>` : safe;
			})
			.join("");
}

export async function searchPublishedPosts(
	keyword: string,
	signal: AbortSignal,
	offset = 0,
): Promise<{ results: SearchResult[]; total: number }> {
	const q = keyword.trim().slice(0, 120);
	const params = new URLSearchParams({ q, offset: String(offset) });
	const response = await fetch(`/api/public/search?${params}`, { signal });
	if (!response.ok) throw new Error(`Search failed (${response.status})`);
	const page: SearchPage = await response.json();
	const highlight = createHighlighter(q);
	return {
		total: page.total,
		results: page.results.map((hit) => ({
			url: hit.url,
			meta: { title: highlight(hit.title) },
			excerpt: highlight(hit.excerpt),
		})),
	};
}
