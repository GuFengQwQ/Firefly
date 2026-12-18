export type SeriesGroup = { id: number; name: string };

type SeriesArticle = {
	title: string;
	published: string | Date;
	seriesOrder?: number;
};

// Keep the management dialog, series archive and post navigation in sync.
// Explicit order zero is valid. Unnumbered articles follow numbered ones.
export function compareSeriesArticles(
	a: SeriesArticle,
	b: SeriesArticle,
): number {
	if (a.seriesOrder !== b.seriesOrder) {
		if (a.seriesOrder === undefined) return 1;
		if (b.seriesOrder === undefined) return -1;
		return a.seriesOrder - b.seriesOrder;
	}
	return (
		new Date(b.published).getTime() - new Date(a.published).getTime() ||
		a.title.localeCompare(b.title)
	);
}
