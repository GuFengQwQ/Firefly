export const blogOrigin = "https://blog.gufengqwq.top";
export const consoleOrigin = "https://console.gufengqwq.top";

// Keep links copied from the console on the public blog, including when
// previewing a deployment locally.
export function blogUrl(path: string): string {
	return new URL("/" + path.replace(/^[/\\]+/, ""), blogOrigin).href;
}
