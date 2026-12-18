import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { a as getSortedPosts } from "./content-utils_D81CZzKY.mjs";
import { r as formatDateToYYYYMMDD } from "./date-utils_C31trQnE.mjs";
// src/pages/api/allPostMeta.json.ts
var allPostMeta_json_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
async function GET() {
	const allPostsData = (await getSortedPosts()).map((post) => ({
		id: post.id,
		title: post.data.title,
		description: post.data.description,
		published: post.data.published.getTime(),
		publishedDate: formatDateToYYYYMMDD(post.data.published),
		category: post.data.category || "",
		password: !!post.data.password
	})).sort((a, b) => b.published - a.published);
	return Response.json(allPostsData);
}
// \0virtual:astro:page:src/pages/api/allPostMeta.json@_@ts
var page = () => allPostMeta_json_exports;
export { page };
