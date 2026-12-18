// Neither the browser runtime nor the template's JS encoder ships types.
declare module "@plantuml/core" {
	export function renderToString(
		lines: string[],
		onSuccess: (svg: string) => void,
		onError: (message: string) => void,
		options?: { maxSvgSize?: number; dark?: boolean },
	): void;
}

declare module "*/plugins/plantuml-encoder.js" {
	export function injectTheme(source: string, themeName?: string): string;
	export function encodePlantUML(source: string): string;
	export function buildUrl(server: string, encoded: string): string;
}
