import { _ as Fragment, n as createVNode, r as __astro_tag_component__ } from "./jsx-runtime_14Q5_a5V.mjs";
import "./jsx-runtime_CX0lw0-X.mjs";
import "./server_ALvzL2co.mjs";
// src/content/spec/friends.mdx
var frontmatter = {
	"title": "友情链接",
	"description": "与优秀的朋友们一起成长",
	"minutes": 3,
	"words": 561,
	"excerpt": ""
};
function getHeadings() {
	return [];
}
var site = {
	name: "夏夜流萤",
	desc: "飞萤之火自无梦的长夜亮起，绽放在终竟的明天。",
	url: "https://blog.cuteleaf.cn",
	avatar: "https://weavatar.com/avatar/d252655d40d6874417a720bad0a6c5f77f8f6a1fd2f882f8f338402dc37e4190?s=640",
	email: "xiaye@msn.com"
};
var notes = [
	{
		title: "互换原则",
		content: "请先将本站添加到您的友链页面，确认后会添加您的友链"
	},
	{
		title: "链接维护",
		content: "友链网站长期无法访问或内容违规，将会被移除"
	},
	{
		title: "内容要求",
		content: "内容积极向上，不含有任何含色情/反动/暴力等违法违规内容"
	},
	{
		title: "站点要求",
		content: "支持 HTTPS，以原创内容为主，能够正常访问且有持续更新"
	}
];
function _createMdxContent(props) {
	const _components = {
		p: "p",
		...props.components
	};
	return createVNode(Fragment, { children: [
		"\n",
		"\n",
		"\n",
		"\n",
		"\n",
		"\n",
		createVNode("div", {
			class: "not-prose my-4",
			children: [createVNode("div", {
				class: "grid grid-cols-1 lg:grid-cols-2 gap-4",
				children: [createVNode("div", {
					class: "rounded-2xl border border-(--line-divider) overflow-hidden flex flex-col",
					children: createVNode("div", {
						class: "p-5 sm:p-6 flex flex-col flex-1",
						children: [createVNode("div", {
							class: "flex items-center gap-4 mb-5",
							children: [createVNode("div", {
								class: "relative shrink-0",
								children: [createVNode("div", {
									class: "w-16 h-16 rounded-xl overflow-hidden ring-2 ring-(--primary)/20",
									children: createVNode("img", {
										src: site.avatar,
										alt: site.name,
										class: "w-full h-full object-cover"
									})
								}), createVNode("div", {
									class: "absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-(--primary) flex items-center justify-center shadow",
									children: createVNode("svg", {
										class: "w-3 h-3 text-white",
										fill: "currentColor",
										viewBox: "0 0 20 20",
										children: createVNode("path", {
											"fill-rule": "evenodd",
											d: "M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z",
											"clip-rule": "evenodd"
										})
									})
								})]
							}), createVNode("div", { children: [createVNode("h3", {
								class: "text-lg font-bold",
								children: site.name
							}), createVNode("p", {
								class: "text-xs text-neutral-500 dark:text-neutral-400 mt-0.5",
								children: site.desc
							})] })]
						}), createVNode("div", {
							class: "space-y-2.5 flex-1",
							children: [
								{
									label: "站点名称",
									value: site.name
								},
								{
									label: "站点描述",
									value: site.desc
								},
								{
									label: "站点链接",
									value: site.url
								},
								{
									label: "头像链接",
									value: site.avatar
								}
							].map((item) => createVNode("div", {
								class: "flex items-center justify-between gap-2 rounded-lg bg-black/5 dark:bg-white/5 px-3 py-2",
								children: [createVNode("div", {
									class: "min-w-0",
									children: [createVNode("p", {
										class: "text-[0.65rem] text-neutral-400 dark:text-neutral-500 mb-0.5",
										children: item.label
									}), createVNode("p", {
										class: "text-xs font-medium truncate",
										children: item.value
									})]
								}), createVNode("button", {
									onclick: `navigator.clipboard.writeText('${item.value.replace(/'/g, "\\'")}');this.querySelectorAll('svg')[0].classList.add('hidden');this.querySelectorAll('svg')[1].classList.remove('hidden');setTimeout(()=>{this.querySelectorAll('svg')[0].classList.remove('hidden');this.querySelectorAll('svg')[1].classList.add('hidden')},1500)`,
									class: "shrink-0 w-7 h-7 flex items-center justify-center rounded-md bg-black/10 dark:bg-white/10 text-(--btn-content) hover:opacity-80 transition-opacity cursor-pointer",
									children: [createVNode("svg", {
										class: "w-3.5 h-3.5",
										fill: "none",
										stroke: "currentColor",
										viewBox: "0 0 24 24",
										children: createVNode("path", {
											"stroke-linecap": "round",
											"stroke-linejoin": "round",
											"stroke-width": "2",
											d: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
										})
									}), createVNode("svg", {
										class: "w-3.5 h-3.5 hidden text-green-500",
										fill: "none",
										stroke: "currentColor",
										viewBox: "0 0 24 24",
										children: createVNode("path", {
											"stroke-linecap": "round",
											"stroke-linejoin": "round",
											"stroke-width": "2",
											d: "M5 13l4 4L19 7"
										})
									})]
								})]
							}))
						})]
					})
				}), createVNode("div", {
					class: "rounded-2xl border border-(--line-divider) overflow-hidden flex flex-col",
					children: createVNode("div", {
						class: "p-5 sm:p-6 flex flex-col flex-1",
						children: [createVNode("h3", {
							class: "text-lg font-bold mb-5 flex items-center gap-2",
							children: [createVNode("span", {
								class: "w-7 h-7 rounded-lg bg-(--primary)/10 flex items-center justify-center text-(--primary) text-sm",
								children: createVNode("svg", {
									class: "w-4 h-4",
									fill: "none",
									stroke: "currentColor",
									viewBox: "0 0 24 24",
									children: createVNode("path", {
										"stroke-linecap": "round",
										"stroke-linejoin": "round",
										"stroke-width": "2",
										d: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
									})
								})
							}), createVNode(_components.p, { children: "申请友链" })]
						}), createVNode("div", {
							class: "space-y-0 flex-1",
							children: [
								createVNode("div", {
									class: "flex gap-3.5",
									children: [createVNode("div", {
										class: "flex flex-col items-center",
										children: [createVNode("div", {
											class: "w-7 h-7 rounded-full bg-(--primary) text-white text-xs font-bold flex items-center justify-center shrink-0",
											children: "1"
										}), createVNode("div", { class: "w-0.5 flex-1 bg-(--line-divider) my-1.5" })]
									}), createVNode("div", {
										class: "pb-4",
										children: [createVNode("p", {
											class: "font-semibold text-sm mb-1",
											children: "添加本站友链"
										}), createVNode("p", {
											class: "text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed",
											children: "请先在您的网站友链页面添加本站信息，可直接复制左侧各字段"
										})]
									})]
								}),
								createVNode("div", {
									class: "flex gap-3.5",
									children: [createVNode("div", {
										class: "flex flex-col items-center",
										children: [createVNode("div", {
											class: "w-7 h-7 rounded-full bg-(--primary) text-white text-xs font-bold flex items-center justify-center shrink-0",
											children: "2"
										}), createVNode("div", { class: "w-0.5 flex-1 bg-(--line-divider) my-1.5" })]
									}), createVNode("div", {
										class: "pb-4",
										children: [
											createVNode("p", {
												class: "font-semibold text-sm mb-1",
												children: ["评论区留言/发送申请邮件至：", createVNode("code", {
													class: "px-1.5 py-0.5 rounded bg-black/5 dark:bg-white/10 text-[0.7rem]",
													children: site.email
												})]
											}),
											createVNode("p", {
												class: "text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed",
												children: "申请模板，把内容复制修改后到评论区或邮件中发送"
											}),
											createVNode("div", {
												class: "relative rounded-lg bg-black/5 dark:bg-white/5 p-4 pr-10 text-[0.7rem] leading-relaxed overflow-x-auto whitespace-pre",
												children: [createVNode("button", {
													onclick: "navigator.clipboard.writeText('站点名称：您的站点名称\\n站点描述：您的站点描述\\n站点链接：您的站点链接\\n头像链接：您的站点头像');this.querySelectorAll('svg')[0].classList.add('hidden');this.querySelectorAll('svg')[1].classList.remove('hidden');setTimeout(()=>{this.querySelectorAll('svg')[0].classList.remove('hidden');this.querySelectorAll('svg')[1].classList.add('hidden')},1500)",
													class: "absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-md bg-black/10 dark:bg-white/10 text-(--btn-content) hover:opacity-80 transition-opacity cursor-pointer",
													children: [createVNode("svg", {
														class: "w-3.5 h-3.5",
														fill: "none",
														stroke: "currentColor",
														viewBox: "0 0 24 24",
														children: createVNode("path", {
															"stroke-linecap": "round",
															"stroke-linejoin": "round",
															"stroke-width": "2",
															d: "M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"
														})
													}), createVNode("svg", {
														class: "w-3.5 h-3.5 hidden text-green-500",
														fill: "none",
														stroke: "currentColor",
														viewBox: "0 0 24 24",
														children: createVNode("path", {
															"stroke-linecap": "round",
															"stroke-linejoin": "round",
															"stroke-width": "2",
															d: "M5 13l4 4L19 7"
														})
													})]
												}), `站点名称：您的站点名称\n站点描述：您的站点描述\n站点链接：您的站点链接\n头像链接：您的站点头像`]
											})
										]
									})]
								}),
								createVNode("div", {
									class: "flex gap-3.5",
									children: [createVNode("div", {
										class: "flex flex-col items-center",
										children: createVNode("div", {
											class: "w-7 h-7 rounded-full bg-(--primary) text-white text-xs font-bold flex items-center justify-center shrink-0",
											children: "3"
										})
									}), createVNode("div", { children: [createVNode("p", {
										class: "font-semibold text-sm mb-1",
										children: "等待审核"
									}), createVNode("p", {
										class: "text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed",
										children: "确认信息无误后会尽快添加您的友链"
									})] })]
								})
							]
						})]
					})
				})]
			}), createVNode("div", {
				class: "mt-4 rounded-2xl border border-(--line-divider) overflow-hidden",
				children: createVNode("div", {
					class: "p-5 sm:p-6",
					children: [createVNode("h3", {
						class: "text-base font-bold mb-4 flex items-center gap-2",
						children: [createVNode("svg", {
							class: "w-4.5 h-4.5 text-(--primary)",
							fill: "none",
							stroke: "currentColor",
							viewBox: "0 0 24 24",
							children: createVNode("path", {
								"stroke-linecap": "round",
								"stroke-linejoin": "round",
								"stroke-width": "2",
								d: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
							})
						}), createVNode(_components.p, { children: "注意事项" })]
					}), createVNode("div", {
						class: "space-y-3 text-sm text-neutral-600 dark:text-neutral-400",
						children: notes.map((item) => createVNode("div", {
							class: "flex items-baseline gap-2.5",
							children: [createVNode("span", { class: "w-1.5 h-1.5 rounded-full bg-(--primary) shrink-0 translate-y-[-2px]" }), createVNode("p", { children: [
								createVNode("strong", {
									class: "text-neutral-800 dark:text-neutral-200",
									children: item.title
								}),
								"：",
								item.content
							] })]
						}))
					})]
				})
			})]
		})
	] });
}
function MDXContent(props = {}) {
	const { wrapper: MDXLayout } = props.components || {};
	return MDXLayout ? createVNode(MDXLayout, {
		...props,
		children: createVNode(_createMdxContent, { ...props })
	}) : _createMdxContent(props);
}
var url = "src/content/spec/friends.mdx/";
var file = "/home/runner/work/Firefly/Firefly/src/content/spec/friends.mdx";
var Content = (props = {}) => MDXContent({
	...props,
	components: {
		Fragment,
		...props.components
	}
});
Content[Symbol.for("mdx-component")] = true;
Content[Symbol.for("astro.needsHeadRendering")] = !Boolean(frontmatter.layout);
Content.moduleId = "/home/runner/work/Firefly/Firefly/src/content/spec/friends.mdx";
__astro_tag_component__(Content, "astro:jsx");
export { Content, Content as default, file, frontmatter, getHeadings, notes, site, url };
