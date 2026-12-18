import type { Express } from "express";
import type { Post } from "../src/components/studio/client.ts";
import { ipLimit } from "./ip-limit.ts";

const PAGE_SIZE = 20;

// The post store replaces its cached records after each mutation. Reuse the
// lowercased text across keystrokes without retaining removed publications.
const bodies = new WeakMap<
	Post,
	{ source: string; text: string; normalized: string }
>();

function searchableBody(post: Post) {
	const cached = bodies.get(post);
	if (cached?.source === post.body) return cached;
	// Do not expose notes left in HTML comments, even in surrounding context.
	const text = post.body.replace(/<!--[\s\S]*?(?:-->|$)/g, " ");
	const body = { source: post.body, text, normalized: text.toLowerCase() };
	bodies.set(post, body);
	return body;
}

// Keep the excerpt centred on the first hit, even in a long code sample.
function excerpt(text: string, index: number) {
	const start = Math.max(0, index - 42);
	const end = start + 154;
	return (
		(start ? "…" : "") +
		text.slice(start, end).replace(/\s+/g, " ").trim() +
		(end < text.length ? "…" : "")
	);
}

function match(post: Post, terms: string[]) {
	const title = post.title.toLowerCase();
	const metadata = [post.category, ...post.tags, post.series, post.description]
		.filter(Boolean)
		.join(" · ");
	const description = metadata.toLowerCase();
	const { text, normalized } = searchableBody(post);
	let score = 0;
	let metaHit = -1;
	let bodyHit = -1;
	for (const term of terms) {
		const inTitle = title.includes(term);
		const inMeta = description.indexOf(term);
		const inBody = normalized.indexOf(term);
		if (!inTitle && inMeta < 0 && inBody < 0) return null;
		score += inTitle ? 10 : inMeta >= 0 ? 4 : 1;
		if (inMeta >= 0 && metaHit < 0) metaHit = inMeta;
		if (inBody >= 0 && bodyHit < 0) bodyHit = inBody;
	}

	return {
		score,
		title: post.title,
		url: `/posts/${post.slug.split("/").map(encodeURIComponent).join("/")}/`,
		excerpt:
			metaHit >= 0 || (bodyHit < 0 && metadata)
				? excerpt(metadata, metaHit)
				: excerpt(text, bodyHit),
	};
}

export function installSearch(app: Express, posts: () => Post[]) {
	const checkLimit = ipLimit(60, 10_000);
	app.get("/api/public/search", (req, res) => {
		res.set("Cache-Control", "no-store");
		const { q, offset = "0" } = req.query;
		if (
			typeof q !== "string" ||
			q.length > 120 ||
			typeof offset !== "string" ||
			!/^\d{1,7}$/.test(offset)
		) {
			res.status(400).json({ error: "搜索参数无效" });
			return;
		}
		const terms = q.trim().toLowerCase().split(/\s+/, 8);
		if (!terms[0]) {
			res.json({ total: 0, results: [] });
			return;
		}
		checkLimit(req.ip ?? "");
		// Use the current published set on each request. Stable sorting preserves
		// pinned/date order for equally relevant results.
		const hits = posts()
			.filter((post) => !post.draft)
			.map((post) => match(post, terms))
			.filter((hit) => hit !== null)
			.sort((a, b) => b.score - a.score);
		const start = Number(offset);
		res.json({
			total: hits.length,
			results: hits.slice(start, start + PAGE_SIZE),
		});
	});
}
