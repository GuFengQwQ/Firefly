import type { CollectionEntry } from "astro:content";
import type { Page } from "astro";

type Entry = CollectionEntry<"posts">;
type Blog = Pick<
	NonNullable<typeof globalThis.__firefly>,
	"posts" | "rendered"
>;
export type PostEntry = Entry & {
	summary?: { words: number; minutes: number; excerpt?: string };
};

// Keep Firefly's post cards, archive, feeds and navigation on a single source.
// Never fall back to build-time content after a post is deleted or unpublished.
export function liveEntries(blog?: Blog): PostEntry[] {
	if (!blog) return [];
	return blog
		.posts()
		.filter((post) => !post.draft)
		.map((post): PostEntry => {
			let rendered: Entry["rendered"];
			const { words, minutes, excerpt } = post;
			return {
				id: post.slug,
				collection: "posts",
				body: post.body,
				summary:
					words != null && minutes != null
						? { words, minutes, excerpt }
						: undefined,
				data: {
					title: post.title,
					description: post.description,
					published: new Date(post.published),
					updated: post.updated ? new Date(post.updated) : undefined,
					draft: false,
					pinned: post.pinned,
					image: post.image,
					tags: post.tags,
					category: post.category,
					series: post.series,
					seriesOrder: post.seriesOrder,
					comment: true,
					lang: "",
					author: "",
					sourceLink: "",
					licenseName: "",
					licenseUrl: "",
					password: "",
					passwordHint: "",
					nextTitle: "",
					nextSlug: "",
					prevTitle: "",
					prevSlug: "",
				},
				// Astro's render() consumes RenderedContent directly. Fetch it lazily
				// so navigation and tag counts don't read the entire HTML archive.
				get rendered() {
					if (rendered) return rendered;
					const result = blog.rendered(post.slug);
					if (!result) return undefined;
					const { html, headings, words, minutes, excerpt } = result;
					rendered = {
						html,
						metadata: {
							imagePaths: [],
							headings,
							frontmatter: { words, minutes, excerpt },
						},
					};
					return rendered;
				},
			};
		});
}

function pageUrl(page: number): string {
	return page === 1 ? "/" : `/${page}/`;
}

// Mirrors Astro's paginate() URLs. The catch-all route must also reject
// unknown paths, including malformed page numbers and non-existent pages.
export function livePage<T>(
	posts: T[],
	param: string | undefined,
	size: number,
): Page<T> | undefined {
	const currentPage = param === undefined ? 1 : Number(param);
	const total = posts.length;
	const lastPage = Math.max(1, Math.ceil(total / size));
	if (
		param !== undefined &&
		(!/^[1-9]\d*$/.test(param) || currentPage < 2 || currentPage > lastPage)
	) {
		return undefined;
	}
	const start = (currentPage - 1) * size;
	return {
		data: posts.slice(start, start + size),
		start,
		end: Math.min(start + size, total) - 1,
		total,
		currentPage,
		size,
		lastPage,
		url: {
			current: pageUrl(currentPage),
			prev: currentPage > 1 ? pageUrl(currentPage - 1) : undefined,
			next: currentPage < lastPage ? pageUrl(currentPage + 1) : undefined,
			first: currentPage > 1 ? "/" : undefined,
			last: currentPage < lastPage ? pageUrl(lastPage) : undefined,
		},
	};
}
