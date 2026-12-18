import type {
	RehypePlugin,
	RehypePlugins,
	RemarkPlugin,
	RemarkPlugins,
} from "@astrojs/markdown-remark";

export function markdownSyntax(options: {
	studio: boolean;
	readingTime?: RemarkPlugin;
	excerpt?: RemarkPlugin;
	wiki?: RemarkPlugin;
	math: RehypePlugin;
	groups: [RehypePlugin, unknown];
	diagramMarkers?: RemarkPlugins;
	diagramRenderers?: RehypePlugins;
	email?: [RehypePlugin, unknown];
}): { remarkPlugins: RemarkPlugins; rehypePlugins: RehypePlugins };
