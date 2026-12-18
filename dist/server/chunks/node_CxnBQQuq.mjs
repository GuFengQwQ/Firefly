import { r as __exportAll } from "./rolldown-runtime_DYOUWt7G.mjs";
import { n as outDirRelative, o as lookup, r as serverDirName, t as imageConfig } from "./_astro_assets_DmjG2wSG.mjs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { c as isParentDirectory, l as isRemotePath, m as removeQueryString } from "./path_B_59zbSb.mjs";
import { t as isRemoteAllowed } from "./remote_I1ysv0tQ.mjs";
import { c as inferSourceFormat, o as fetchWithRedirects, t as getConfiguredImageService } from "./assets_JdgzTgh_.mjs";
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__174f00c62de8a7737c725bd2962aab8d/node_modules/astro/dist/assets/utils/etag.js
/**
* FNV-1a Hash implementation
* @author Travis Webb (tjwebb) <me@traviswebb.com>
*
* Ported from https://github.com/tjwebb/fnv-plus/blob/master/index.js
* License https://github.com/tjwebb/fnv-plus#license
*
* Simplified, optimized and add modified for 52 bit, which provides a larger hash space
* and still making use of JavaScript's 53-bit integer space.
*/
var fnv1a52 = (str) => {
	const len = str.length;
	let i = 0, t0 = 0, v0 = 8997, t1 = 0, v1 = 33826, t2 = 0, v2 = 40164, t3 = 0, v3 = 52210;
	while (i < len) {
		v0 ^= str.charCodeAt(i++);
		t0 = v0 * 435;
		t1 = v1 * 435;
		t2 = v2 * 435;
		t3 = v3 * 435;
		t2 += v0 << 8;
		t3 += v1 << 8;
		t1 += t0 >>> 16;
		v0 = t0 & 65535;
		t2 += t1 >>> 16;
		v1 = t1 & 65535;
		v3 = t3 + (t2 >>> 16) & 65535;
		v2 = t2 & 65535;
	}
	return (v3 & 15) * 0x1000000000000 + v2 * 4294967296 + v1 * 65536 + (v0 ^ v3 >> 4);
};
var etag = (payload, weak = false) => {
	return (weak ? "W/\"" : "\"") + fnv1a52(payload).toString(36) + payload.length.toString(36) + "\"";
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__174f00c62de8a7737c725bd2962aab8d/node_modules/astro/dist/assets/endpoint/shared.js
var isLocal = (url) => {
	const hostname = new URL(url).hostname;
	return hostname === "localhost" || hostname === "127.0.0.1" || hostname === "[::1]";
};
var DisallowedRedirectError = class extends Error {
	targetUrl;
	constructor(targetUrl) {
		super(`Redirect to ${targetUrl} is not an allowed remote location.`);
		this.targetUrl = targetUrl;
	}
};
async function loadRemoteImage(src) {
	try {
		const res = await fetchWithRedirects({
			url: src,
			imageConfig,
			onDisallowedRedirect: (_current, target) => new DisallowedRedirectError(target)
		});
		if (!isRemoteAllowed(res.url, imageConfig) && !isLocal(res.url)) return {
			kind: "forbidden",
			url: res.url
		};
		if (!res.ok) return {
			kind: "http-error",
			status: res.status
		};
		return {
			kind: "loaded",
			buffer: Buffer.from(await res.arrayBuffer())
		};
	} catch (error) {
		if (error instanceof DisallowedRedirectError) return {
			kind: "forbidden",
			url: error.targetUrl
		};
		return {
			kind: "fetch-error",
			error
		};
	}
}
var handleImageRequest = async ({ request, loadLocalImage, logger }) => {
	const imageService = await getConfiguredImageService();
	if (!("transform" in imageService)) throw new Error("Configured image service is not a local service");
	const url = new URL(request.url);
	const transform = await imageService.parseURL(url, imageConfig, logger);
	if (!transform?.src) return new Response("Invalid request", { status: 400 });
	if (transform.format === "svg") {
		if (inferSourceFormat(transform.src) !== "svg") return new Response("Cannot convert non-SVG source to SVG format", { status: 403 });
	}
	let inputBuffer = void 0;
	if (isRemotePath(transform.src)) {
		if (!isRemoteAllowed(transform.src, imageConfig)) return new Response("Forbidden", { status: 403 });
		const result = await loadRemoteImage(new URL(transform.src));
		switch (result.kind) {
			case "forbidden":
				logger.error(`Remote image ${transform.src} resolved to ${result.url}, which is not an allowed remote location.`);
				return new Response("Forbidden", { status: 403 });
			case "http-error":
				logger.error(`Could not fetch remote image ${transform.src}: received status ${result.status}.`);
				return result.status === 404 ? new Response("Not Found", { status: 404 }) : new Response("Bad Gateway", { status: 502 });
			case "fetch-error": {
				const { error } = result;
				const cause = error instanceof Error && error.cause ? ` (${error.cause})` : "";
				logger.error(`Could not fetch remote image ${transform.src}: ${error}${cause}`);
				return new Response("Bad Gateway", { status: 502 });
			}
			case "loaded": inputBuffer = result.buffer;
		}
	} else {
		const result = await loadLocalImage(removeQueryString(transform.src), url);
		switch (result.kind) {
			case "invalid-path": return new Response("Invalid request", { status: 400 });
			case "not-found": return new Response("Not Found", { status: 404 });
			case "failed": return new Response("Internal Server Error", { status: 500 });
			case "loaded": inputBuffer = result.buffer;
		}
	}
	if (!inputBuffer) return new Response("Internal Server Error", { status: 500 });
	const { data, format } = await imageService.transform(inputBuffer, transform, imageConfig, logger);
	return new Response(data, {
		status: 200,
		headers: {
			"Content-Type": lookup(format) ?? `image/${format}`,
			"Cache-Control": "public, max-age=31536000",
			ETag: etag(data.toString()),
			Date: (/* @__PURE__ */ new Date()).toUTCString()
		}
	});
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__174f00c62de8a7737c725bd2962aab8d/node_modules/astro/dist/assets/endpoint/node.js
var node_exports = /* @__PURE__ */ __exportAll({ GET: () => GET });
async function loadLocalImage(src, url) {
	const outDirURL = resolveOutDir();
	const idx = url.pathname.indexOf("/_image");
	if (idx > 0) src = src.slice(idx);
	let fileUrl;
	try {
		if (!URL.canParse("." + src, outDirURL)) return { kind: "invalid-path" };
		fileUrl = new URL("." + src, outDirURL);
		if (fileUrl.protocol !== "file:" || !isParentDirectory(fileURLToPath(outDirURL), fileURLToPath(fileUrl))) return { kind: "invalid-path" };
	} catch {
		return { kind: "invalid-path" };
	}
	try {
		return {
			kind: "loaded",
			buffer: await readFile(fileUrl)
		};
	} catch (error) {
		if (error instanceof Error && "code" in error && (error.code === "ENOENT" || error.code === "ENOTDIR" || error.code === "EISDIR")) return { kind: "not-found" };
		return { kind: "failed" };
	}
}
/**
* Endpoint used in dev and SSR to serve optimized images by the base image services
*/
var GET = async ({ request, logger }) => {
	try {
		return await handleImageRequest({
			request,
			loadLocalImage,
			logger
		});
	} catch (err) {
		logger.error(`Could not process image request: ${err}`);
		return new Response("Internal Server Error", { status: 500 });
	}
};
function resolveOutDir() {
	if (URL.canParse("../client/")) return new URL(outDirRelative);
	let serverEntryFolderURL = path.dirname(import.meta.url);
	while (!serverEntryFolderURL.endsWith(serverDirName)) serverEntryFolderURL = path.dirname(serverEntryFolderURL);
	const serverEntryURL = serverEntryFolderURL + "/entry.mjs";
	return new URL(appendForwardSlash(outDirRelative), serverEntryURL);
}
function appendForwardSlash(pth) {
	return pth.endsWith("/") ? pth : pth + "/";
}
// \0virtual:astro:page:node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__174f00c62de8a7737c725bd2962aab8d/node_modules/astro/dist/assets/endpoint/node@_@js
var page = () => node_exports;
export { page };
