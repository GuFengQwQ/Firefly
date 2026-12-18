import { E as maybeRenderHead, T as renderTemplate, h as renderComponent } from "./jsx-runtime_14Q5_a5V.mjs";
import { c as createAstro } from "./_astro_assets_DmjG2wSG.mjs";
import { u as createComponent } from "./consts_Gm3o6FBs.mjs";
import { d as i18n, l as removeFileExtension, v as I18nKey } from "./url-utils_CD7rVBVm.mjs";
import { f as escape_html, o as ensure_array_like, u as attr } from "./index-server_DyYJrtAg.mjs";
// src/components/comment/Artalk.astro
createAstro("https://blog.GuFengQwQ.top");
// src/components/comment/Disqus.astro
createAstro("https://blog.GuFengQwQ.top");
// src/components/comment/LocalComments.svelte
function LocalComments($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		const { path } = $$props;
		new AbortController();
		let items = [];
		let message = "";
		$$renderer.push(`<div class="discussion svelte-1lpvdnn">`);
		$$renderer.push("<!--[-1-->");
		$$renderer.push(`<!--]--> <p role="status" class="svelte-1lpvdnn">${escape_html(message)}</p> <!--[-->`);
		const each_array = ensure_array_like(items);
		for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
			let item = each_array[$$index];
			$$renderer.push(`<article${attr("id", "comment-" + item.id)} class="svelte-1lpvdnn"><div class="row svelte-1lpvdnn"><strong dir="auto">${escape_html(item.author)}</strong> <time${attr("datetime", item.createdAt)} class="svelte-1lpvdnn">${escape_html(new Date(item.createdAt).toLocaleString("zh-CN", {
				dateStyle: "medium",
				timeStyle: "short"
			}))}</time></div> <p dir="auto" class="svelte-1lpvdnn">${escape_html(item.body)}</p></article>`);
		}
		$$renderer.push(`<!--]--> `);
		$$renderer.push(`<!--[0--><small class="svelte-1lpvdnn">正在加载评论…</small>`);
		$$renderer.push(`<!--]--></div>`);
	});
}
// src/components/comment/Twikoo.astro
createAstro("https://blog.GuFengQwQ.top");
// src/components/comment/Waline.astro
createAstro("https://blog.GuFengQwQ.top");
// src/components/comment/index.astro
createAstro("https://blog.GuFengQwQ.top");
var $$Index = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Index;
	const { post, customPath, title: customTitle } = Astro.props;
	const slugFromPath = (customPath || "/").replace(/^\/+|\/+$/g, "") || "index";
	const slug = post ? removeFileExtension(post.id) : slugFromPath;
	const path = customPath ? customPath : post ? post.collection === "posts" ? `/posts/${slug}` : `/${slug}` : `/${slug}`;
	`${Astro.site?.href}${path}`;
	post && "title" in post.data && post.data.title;
	return renderTemplate`${renderTemplate`${maybeRenderHead($$result)}<div id="post-comments" class="card-base p-8 mb-6 relative overflow-x-clip overflow-y-visible"><!-- 装饰性背景（单独裁剪层，卡片本体放开纵向 overflow 以免裁掉评论区浮层） --><div class="absolute inset-0 overflow-hidden rounded-(--radius-large) pointer-events-none"><div class="absolute top-0 right-0 w-32 h-32 opacity-5"><svg viewBox="0 0 100 100" class="w-full h-full"><circle cx="50" cy="50" r="40" fill="currentColor" class="text-(--primary)"></circle><circle cx="50" cy="50" r="25" fill="none" stroke="currentColor" stroke-width="2" class="text-(--primary)"></circle><circle cx="50" cy="50" r="10" fill="currentColor" class="text-(--primary)"></circle></svg></div></div><!-- 评论区标题 --><div class="relative z-10 mb-6"><div class="flex items-center gap-3 mb-2"><div class="w-1 h-6 bg-linear-to-b from-(--primary) to-transparent rounded-full"></div><h3 class="text-xl font-bold text-(--btn-content)">${i18n(I18nKey.commentSection)}</h3></div><p class="text-sm text-(--content-meta) ml-4">${i18n(I18nKey.commentSubtitle)}</p></div><!-- 评论内容区域 --><div class="relative z-10 pl-2 pr-2">${renderTemplate`${renderComponent($$result, "LocalComments", LocalComments, {
		"path": path,
		"client:load": true,
		"client:component-hydration": "load",
		"client:component-path": "/src/components/comment/LocalComments.svelte",
		"client:component-export": "default"
	})}`}${false}${false}${false}${false}${false}${false}</div></div>`}`;
}, "/src/components/comment/index.astro", void 0);
export { $$Index as t };
