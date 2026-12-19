import { $ as RewriteWithBodyUsed, B as NoManifestAvailable, D as InvalidGetStaticPathsReturn, E as InvalidGetStaticPathsEntry, G as PageNumberParamNotFound, K as PrerenderClientAddressNotAvailable, M as MiddlewareNoDataOrNextCalled, N as MiddlewareNotAResponse, Q as ResponseSentError, S as GetStaticPathsRequired, U as NoMatchingStaticPathFound, Z as ReservedSlotName, a as ActionsReturnedInvalidDataError, b as GetStaticPathsExpectedParams, c as ClientAddressNotAvailable, et as SessionStorageInitError, i as ActionNotFoundError, j as LocalsReassigned, n as AstroUserError, nt as StaticClientAddressNotAvailable, o as AstroResponseHeadersReassigned, q as PrerenderDynamicEndpointPathCollide, r as isAstroError, s as CacheNotEnabled, t as AstroError, tt as SessionStorageSaveError, v as ForbiddenRewrite, x as GetStaticPathsInvalidRouteParam } from "./errors_D0DyfCwz.mjs";
import { B as generateCspDigest, C as renderSlotToString, L as resolvePortableKey, P as markHTMLString, R as decodeKey, T as renderTemplate, V as normalizeCspResourceEntry, b as SlotString, f as isRoute404, g as renderStreaming, h as renderComponent, j as isAstroComponentFactory, k as isRenderInstruction, m as renderJSX, n as createVNode, p as isRoute500, t as AstroJSX, u as renderPage, v as chunkToString, w as isRenderTemplateResult, x as createSlotValueFromString, z as decryptString } from "./jsx-runtime_14Q5_a5V.mjs";
import { s as render } from "./index-server_DyYJrtAg.mjs";
import { t as s } from "./dist_DK033vJN.mjs";
import "./jsx-runtime_CX0lw0-X.mjs";
import { a as REDIRECT_STATUS_CODES, d as originPathnameSymbol, f as responseSentSymbol$1, i as DEFAULT_404_COMPONENT, l as fetchStateSymbol, n as ASTRO_ERROR_HEADER, o as REROUTABLE_STATUS_CODES, r as ASTRO_GENERATOR, s as STATUS_CODE_PAGES, t as renderEndpoint } from "./server_ALvzL2co.mjs";
import { a as merge_operations, c as MAP_KEY, d as stringify_string, i as default_stringify_operations, l as format_path, n as parse, o as encode64, r as unflatten$1, s as DevalueError, t as escape, u as quote_key } from "./esm_DwFPcFO_.mjs";
import { _ as stripRequestBase, a as fileExtension, d as prependForwardSlash, g as slash, h as removeTrailingForwardSlash, n as collapseDuplicateLeadingSlashes, o as hasFileExtension, p as removeLeadingForwardSlash, r as collapseDuplicateSlashes, t as appendForwardSlash, u as joinPaths, v as trimSlashes } from "./path_B_59zbSb.mjs";
import { t as getAssetsPrefix } from "./getAssetsPrefix_DyItfOBC.mjs";
import { r as astroToRuntimeLogger, t as createConsoleLogger } from "./console_DOuR0Suu.mjs";
import { n as matchOrigin } from "./remote_I1ysv0tQ.mjs";
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/noop-middleware.js
var NOOP_MIDDLEWARE_FN = async (_ctx, next) => {
	return await next();
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/manifest.js
/**
* Wraps `entryModules` so a lookup by an absolute specifier from an older integration falls back
* to the root-relative key. See {@link resolvePortableKey}.
*
* TODO(v8): remove this compatibility wrapper alongside `resolvePortableKey`.
*/
function createPortableEntryModules(entryModules) {
	return new Proxy(entryModules, {
		get(target, property, receiver) {
			if (typeof property === "string" && !Reflect.has(target, property)) {
				const found = resolvePortableKey((key) => Reflect.has(target, key), property);
				if (found !== void 0) return Reflect.get(target, found, receiver);
			}
			return Reflect.get(target, property, receiver);
		},
		has(target, property) {
			if (typeof property === "string" && !Reflect.has(target, property)) return resolvePortableKey((key) => Reflect.has(target, key), property) !== void 0;
			return Reflect.has(target, property);
		}
	});
}
/**
* A `Map` whose lookups fall back to the root-relative key when queried with an absolute
* specifier from an older integration. See {@link resolvePortableKey}.
*
* TODO(v8): remove this compatibility class alongside `resolvePortableKey`.
*/
var PortableKeyedMap = class extends Map {
	#aliases = /* @__PURE__ */ new Map();
	#resolve(key) {
		if (this.#aliases.has(key)) return this.#aliases.get(key);
		const found = resolvePortableKey((candidate) => super.has(candidate), key);
		this.#aliases.set(key, found);
		return found;
	}
	get(key) {
		const direct = super.get(key);
		if (direct !== void 0 || typeof key !== "string") return direct;
		const found = this.#resolve(key);
		return found === void 0 ? void 0 : super.get(found);
	}
	has(key) {
		if (typeof key !== "string") return super.has(key);
		return super.has(key) || this.#resolve(key) !== void 0;
	}
	set(key, value) {
		if (#aliases in this) this.#aliases.clear();
		return super.set(key, value);
	}
	delete(key) {
		this.#aliases.clear();
		return super.delete(key);
	}
	clear() {
		this.#aliases.clear();
		super.clear();
	}
};
/**
* Returns the directory that contains the server entry, or `undefined` when the entry URL
* cannot act as a base. Opaque URLs such as `blob:` or `data:` parse successfully but throw
* when a relative URL resolves against them, which happens on runtimes like workerd.
*/
function getServerBaseUrl(serverEntryUrl) {
	if (!serverEntryUrl) return void 0;
	try {
		return new URL("./", serverEntryUrl);
	} catch {
		return;
	}
}
/** Parses an absolute URL string, returning `undefined` when it is missing or not absolute. */
function parseAbsoluteDir(href) {
	if (!href || !URL.canParse(href)) return void 0;
	return new URL(href);
}
/**
* When `serverEntryUrl` is provided, relative directory paths in the manifest resolve
* against it so the build output can run from any location. When the entry URL cannot act
* as a base, the build-time absolute server directory recorded in the manifest serves as a
* fallback so the resolved directories keep their configured values on runtimes such as
* workerd.
*/
function deserializeManifest(serializedManifest, routesList, serverEntryUrl) {
	const serverBaseUrl = getServerBaseUrl(serverEntryUrl) ?? parseAbsoluteDir(serializedManifest.absoluteServerDir);
	const resolveDir = (relativePath) => {
		if (serverBaseUrl) return new URL(relativePath, serverBaseUrl);
		if (URL.canParse(relativePath)) return new URL(relativePath);
		return new URL("file:///");
	};
	const routes = [];
	if (serializedManifest.routes) for (const serializedRoute of serializedManifest.routes) routes.push({
		...serializedRoute,
		routeData: deserializeRouteData(serializedRoute.routeData)
	});
	if (routesList) for (const route of routesList?.routes) routes.push({
		file: "",
		links: [],
		scripts: [],
		styles: [],
		routeData: route
	});
	const assets = new Set(serializedManifest.assets);
	const entryModules = createPortableEntryModules(serializedManifest.entryModules);
	const componentMetadata = new PortableKeyedMap(serializedManifest.componentMetadata);
	const inlinedScripts = new PortableKeyedMap(serializedManifest.inlinedScripts);
	const clientDirectives = new Map(serializedManifest.clientDirectives);
	const key = decodeKey(serializedManifest.key);
	return {
		middleware() {
			return { onRequest: NOOP_MIDDLEWARE_FN };
		},
		...serializedManifest,
		rootDir: resolveDir(serializedManifest.rootDir),
		srcDir: resolveDir(serializedManifest.srcDir),
		publicDir: resolveDir(serializedManifest.publicDir),
		outDir: resolveDir(serializedManifest.outDir),
		cacheDir: resolveDir(serializedManifest.cacheDir),
		buildClientDir: resolveDir(serializedManifest.buildClientDir),
		buildServerDir: resolveDir(serializedManifest.buildServerDir),
		assets,
		entryModules,
		componentMetadata,
		inlinedScripts,
		clientDirectives,
		routes,
		key
	};
}
function deserializeRouteData(rawRouteData) {
	return {
		route: rawRouteData.route,
		type: rawRouteData.type,
		pattern: new RegExp(rawRouteData.pattern),
		params: rawRouteData.params,
		component: rawRouteData.component,
		pathname: rawRouteData.pathname || void 0,
		segments: rawRouteData.segments,
		prerender: rawRouteData.prerender,
		redirect: rawRouteData.redirect,
		redirectRoute: rawRouteData.redirectRoute ? deserializeRouteData(rawRouteData.redirectRoute) : void 0,
		fallbackRoutes: rawRouteData.fallbackRoutes.map((fallback) => {
			return deserializeRouteData(fallback);
		}),
		isIndex: rawRouteData.isIndex,
		origin: rawRouteData.origin,
		distURL: rawRouteData.distURL
	};
}
function deserializeRouteInfo(rawRouteInfo) {
	return {
		styles: rawRouteInfo.styles,
		file: rawRouteInfo.file,
		links: rawRouteInfo.links,
		scripts: rawRouteInfo.scripts,
		routeData: deserializeRouteData(rawRouteInfo.routeData)
	};
}
// node_modules/.pnpm/svelte@5.59.1/node_modules/svelte/src/internal/server/blocks/snippet.js
/** @import { Snippet } from 'svelte' */
/** @import { Renderer } from '../renderer' */
/** @import { Getters } from '#shared' */
/**
* Create a snippet programmatically
* @template {unknown[]} Params
* @param {(...params: Getters<Params>) => {
*   render: () => string
*   setup?: (element: Element) => void | (() => void)
* }} fn
* @returns {Snippet<Params>}
*/
function createRawSnippet(fn) {
	return (renderer, ...args) => {
		var getters = args.map((value) => () => value);
		renderer.push(fn(...getters).render().trim());
	};
}
// node_modules/.pnpm/@astrojs+svelte-renderer@0.1.2_svelte@5.59.1_vite@8.3.8_@types+node@24.19.5_esbuild@0.2_2bcc5a9791c43b5e9f404f21dcdb8b2e/node_modules/@astrojs/svelte-renderer/dist/context.js
var contexts = /* @__PURE__ */ new WeakMap();
var ID_PREFIX = "s";
function getContext(rendererContextResult) {
	if (contexts.has(rendererContextResult)) return contexts.get(rendererContextResult);
	const ctx = {
		currentIndex: 0,
		get id() {
			return ID_PREFIX + this.currentIndex.toString();
		}
	};
	contexts.set(rendererContextResult, ctx);
	return ctx;
}
function incrementId(rendererContextResult) {
	const ctx = getContext(rendererContextResult);
	const id = ctx.id;
	ctx.currentIndex++;
	return id;
}
// node_modules/.pnpm/@astrojs+svelte-renderer@0.1.2_svelte@5.59.1_vite@8.3.8_@types+node@24.19.5_esbuild@0.2_2bcc5a9791c43b5e9f404f21dcdb8b2e/node_modules/@astrojs/svelte-renderer/dist/escape.js
/**
* Escapes a slot name for use inside a double-quoted HTML attribute value.
*/
function escapeSlotName(name) {
	return name.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
// node_modules/.pnpm/@astrojs+svelte-renderer@0.1.2_svelte@5.59.1_vite@8.3.8_@types+node@24.19.5_esbuild@0.2_2bcc5a9791c43b5e9f404f21dcdb8b2e/node_modules/@astrojs/svelte-renderer/dist/server.js
function check$1(Component) {
	if (typeof Component !== "function") return false;
	const componentString = Component.toString();
	return componentString.includes("$$payload") || componentString.includes("$$renderer");
}
function needsHydration(metadata) {
	return metadata?.astroStaticSlot ? !!metadata.hydrate : true;
}
async function renderToStaticMarkup$1(Component, props, slotted, metadata) {
	const tagName = needsHydration(metadata) ? "astro-slot" : "astro-static-slot";
	let children = void 0;
	let $$slots = void 0;
	let idPrefix;
	if (this && this.result) idPrefix = incrementId(this.result);
	const renderProps = {};
	for (const [key, value] of Object.entries(slotted)) {
		$$slots ??= {};
		if (key === "default") {
			$$slots.default = true;
			children = createRawSnippet(() => ({ render: () => `<${tagName}>${value}</${tagName}>` }));
		} else $$slots[key] = createRawSnippet(() => ({ render: () => `<${tagName} name="${escapeSlotName(key)}">${value}</${tagName}>` }));
		const slotName = key === "default" ? "children" : key;
		renderProps[slotName] = createRawSnippet(() => ({ render: () => `<${tagName}${key !== "default" ? ` name="${escapeSlotName(key)}"` : ""}>${value}</${tagName}>` }));
	}
	let html = (await render(Component, {
		props: {
			...props,
			children,
			$$slots,
			...renderProps
		},
		idPrefix
	})).body;
	html = html.replace(/\s+class=""/g, "");
	return { html };
}
var renderer$1 = {
	name: "@astrojs/svelte",
	check: check$1,
	renderToStaticMarkup: renderToStaticMarkup$1,
	supportsAstroStaticSlot: true
};
// node_modules/.pnpm/@astrojs+mdx@8.1.6_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@astrojs+mark_a7eaa2001db4c8319483dc17bf4f6942/node_modules/@astrojs/mdx/dist/server.js
var slotName = (str) => str.trim().replace(/[-_]([a-z])/g, (_, w) => w.toUpperCase());
async function check(Component, props, { default: children = null, ...slotted } = {}) {
	if (typeof Component !== "function") return false;
	const slots = {};
	for (const [key, value] of Object.entries(slotted)) {
		const name = slotName(key);
		slots[name] = value;
	}
	try {
		return (await Component({
			...props,
			...slots,
			children
		}))[AstroJSX];
	} catch (e) {
		throwEnhancedErrorIfMdxComponent(e, Component);
	}
	return false;
}
async function renderToStaticMarkup(Component, props = {}, { default: children = null, ...slotted } = {}) {
	const slots = {};
	for (const [key, value] of Object.entries(slotted)) {
		const name = slotName(key);
		slots[name] = value;
	}
	const { result } = this;
	try {
		let html = "";
		const destination = { write(chunk) {
			if (chunk instanceof Response) return;
			html += chunkToString(result, chunk);
		} };
		await renderStreaming(createVNode(Component, {
			...props,
			...slots,
			children
		}), result, destination);
		return { html };
	} catch (e) {
		throwEnhancedErrorIfMdxComponent(e, Component);
		throw e;
	}
}
function throwEnhancedErrorIfMdxComponent(error, Component) {
	if (Component[Symbol.for("mdx-component")]) {
		if (AstroUserError.is(error)) return;
		error.title = error.name;
		error.hint = `This issue often occurs when your MDX component encounters runtime errors.`;
		throw error;
	}
}
var renderer = {
	name: "astro:jsx",
	check,
	renderToStaticMarkup
};
// \0virtual:astro:renderers
var renderers = [Object.assign({
	"name": "@astrojs/svelte",
	"clientEntrypoint": "@astrojs/svelte/client.js",
	"serverEntrypoint": "@astrojs/svelte/server.js"
}, { ssr: renderer$1 }), Object.assign({
	"name": "astro:jsx",
	"serverEntrypoint": "file:///home/runner/work/Firefly/Firefly/node_modules/.pnpm/@astrojs+mdx@8.1.6_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@astrojs+mark_a7eaa2001db4c8319483dc17bf4f6942/node_modules/@astrojs/mdx/dist/server.js"
}, { ssr: renderer })];
[
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"type": "page",
			"component": "_server-islands.astro",
			"params": ["name"],
			"segments": [[{
				"content": "_server-islands",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "name",
				"dynamic": true,
				"spread": false
			}]],
			"pattern": "^\\/_server-islands\\/([^/]+?)\\/$",
			"prerender": false,
			"isIndex": false,
			"fallbackRoutes": [],
			"route": "/_server-islands/[name]",
			"origin": "internal",
			"distURL": [],
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/_image",
			"component": "node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/assets/endpoint/node.js",
			"params": [],
			"pathname": "/_image",
			"pattern": "^\\/_image\\/$",
			"segments": [[{
				"content": "_image",
				"dynamic": false,
				"spread": false
			}]],
			"type": "endpoint",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"isIndex": false,
			"origin": "internal",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/404",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/404\\/$",
			"segments": [[{
				"content": "404",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/404.astro",
			"pathname": "/404",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/about",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/about\\/$",
			"segments": [[{
				"content": "about",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/about.astro",
			"pathname": "/about",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/api/allPostMeta.json",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/api\\/allPostMeta\\.json$",
			"segments": [[{
				"content": "api",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "allPostMeta.json",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/api/allPostMeta.json.ts",
			"pathname": "/api/allPostMeta.json",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/archive",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/archive\\/$",
			"segments": [[{
				"content": "archive",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/archive.astro",
			"pathname": "/archive",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/atom",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/atom\\/$",
			"segments": [[{
				"content": "atom",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/atom.astro",
			"pathname": "/atom",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/atom.xml",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/atom\\.xml$",
			"segments": [[{
				"content": "atom.xml",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/atom.xml.ts",
			"pathname": "/atom.xml",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/bangumi",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/bangumi\\/$",
			"segments": [[{
				"content": "bangumi",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/bangumi.astro",
			"pathname": "/bangumi",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/bilibili",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/bilibili\\/$",
			"segments": [[{
				"content": "bilibili",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/bilibili.astro",
			"pathname": "/bilibili",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/booknav",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/booknav\\/$",
			"segments": [[{
				"content": "booknav",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/booknav.astro",
			"pathname": "/booknav",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/categories",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/categories\\/$",
			"segments": [[{
				"content": "categories",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/categories/index.astro",
			"pathname": "/categories",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/dynamic/comments",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/dynamic\\/comments\\/$",
			"segments": [[{
				"content": "dynamic",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "comments",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/dynamic/comments.astro",
			"pathname": "/dynamic/comments",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/dynamic",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/dynamic\\/$",
			"segments": [[{
				"content": "dynamic",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/dynamic/index.astro",
			"pathname": "/dynamic",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/friends",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/friends\\/$",
			"segments": [[{
				"content": "friends",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/friends.astro",
			"pathname": "/friends",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/gallery",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/gallery\\/$",
			"segments": [[{
				"content": "gallery",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/gallery/index.astro",
			"pathname": "/gallery",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/guestbook",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/guestbook\\/$",
			"segments": [[{
				"content": "guestbook",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/guestbook.astro",
			"pathname": "/guestbook",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/llms.txt",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/llms\\.txt$",
			"segments": [[{
				"content": "llms.txt",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/llms.txt.ts",
			"pathname": "/llms.txt",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/myanimelist",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/myanimelist\\/$",
			"segments": [[{
				"content": "myanimelist",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/myanimelist.astro",
			"pathname": "/myanimelist",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/posts/[...slug]",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/posts(?:\\/(.*?))?\\/$",
			"segments": [[{
				"content": "posts",
				"dynamic": false,
				"spread": false
			}], [{
				"content": "...slug",
				"dynamic": true,
				"spread": true
			}]],
			"params": ["...slug"],
			"component": "src/pages/posts/[...slug].astro",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/projects",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/projects\\/$",
			"segments": [[{
				"content": "projects",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/projects/index.astro",
			"pathname": "/projects",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/rss",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/rss\\/$",
			"segments": [[{
				"content": "rss",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/rss.astro",
			"pathname": "/rss",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/rss.xml",
			"isIndex": false,
			"type": "endpoint",
			"pattern": "^\\/rss\\.xml$",
			"segments": [[{
				"content": "rss.xml",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/rss.xml.ts",
			"pathname": "/rss.xml",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/search",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/search\\/$",
			"segments": [[{
				"content": "search",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/search.astro",
			"pathname": "/search",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/series",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/series\\/$",
			"segments": [[{
				"content": "series",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/series/index.astro",
			"pathname": "/series",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"type": "endpoint",
			"isIndex": false,
			"route": "/sitemap-index.xml",
			"pattern": "^\\/sitemap-index\\.xml$",
			"segments": [[{
				"content": "sitemap-index.xml",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/utils/live-sitemap.ts",
			"pathname": "/sitemap-index.xml",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "external",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/sponsor",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/sponsor\\/$",
			"segments": [[{
				"content": "sponsor",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/sponsor.astro",
			"pathname": "/sponsor",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/tags",
			"isIndex": true,
			"type": "page",
			"pattern": "^\\/tags\\/$",
			"segments": [[{
				"content": "tags",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/tags/index.astro",
			"pathname": "/tags",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/vndb",
			"isIndex": false,
			"type": "page",
			"pattern": "^\\/vndb\\/$",
			"segments": [[{
				"content": "vndb",
				"dynamic": false,
				"spread": false
			}]],
			"params": [],
			"component": "src/pages/vndb.astro",
			"pathname": "/vndb",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	},
	{
		"file": "",
		"links": [],
		"scripts": [],
		"styles": [],
		"routeData": {
			"route": "/[...page]",
			"isIndex": false,
			"type": "page",
			"pattern": "^(?:\\/(.*?))?\\/$",
			"segments": [[{
				"content": "...page",
				"dynamic": true,
				"spread": true
			}]],
			"params": ["...page"],
			"component": "src/pages/[...page].astro",
			"prerender": false,
			"fallbackRoutes": [],
			"distURL": [],
			"origin": "project",
			"_meta": { "trailingSlash": "always" }
		}
	}
].map(deserializeRouteInfo);
// \0virtual:astro:pages
var _page0 = () => import("./node_Byhdo1kX.mjs");
var _page1 = () => import("./404_BYXCbX-J.mjs");
var _page2 = () => import("./about_CLyDjlxN.mjs");
var _page3 = () => import("./allPostMeta_BlnYDsFm.mjs");
var _page4 = () => import("./archive_46M5aFz5.mjs");
var _page5 = () => import("./atom_DOhjy42A.mjs");
var _page6 = () => import("./atom_D4AW6vri.mjs");
var _page7 = () => import("./bangumi_B6cwct32.mjs");
var _page8 = () => import("./bilibili_Cphdyddo.mjs");
var _page9 = () => import("./booknav_CKb4M8oL.mjs");
var _page10 = () => import("./index_29-Bml4K.mjs");
var _page11 = () => import("./comments_BEXZ-Um9.mjs");
var _page12 = () => import("./index_C8D3jsA9.mjs");
var _page13 = () => import("./friends_BgoKmZ_z.mjs");
var _page14 = () => import("./index_Cg81O-kK.mjs");
var _page15 = () => import("./guestbook_DqJorTW-.mjs");
var _page16 = () => import("./llms_CNnOF-yR.mjs");
var _page17 = () => import("./myanimelist_Rijdw5aR.mjs");
var _page18 = () => import("./_.._Dmzc_0bv.mjs");
var _page19 = () => import("./index_XSRrv-RJ.mjs");
var _page20 = () => import("./rss_CtcZfQFa.mjs");
var _page21 = () => import("./rss_BUauuedZ.mjs");
var _page22 = () => import("./search_BM9UIUuS.mjs");
var _page23 = () => import("./index_DE85n4g2.mjs");
var _page24 = () => import("./live-sitemap_Dgy291k9.mjs");
var _page25 = () => import("./sponsor_Bf49iMRT.mjs");
var _page26 = () => import("./index_DDAKeB3d.mjs");
var _page27 = () => import("./vndb_Ljbvu8rj.mjs");
var _page28 = () => import("./_.._BZp7TVyG.mjs");
var pageMap = /* @__PURE__ */ new Map([
	["node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/assets/endpoint/node.js", _page0],
	["src/pages/404.astro", _page1],
	["src/pages/about.astro", _page2],
	["src/pages/api/allPostMeta.json.ts", _page3],
	["src/pages/archive.astro", _page4],
	["src/pages/atom.astro", _page5],
	["src/pages/atom.xml.ts", _page6],
	["src/pages/bangumi.astro", _page7],
	["src/pages/bilibili.astro", _page8],
	["src/pages/booknav.astro", _page9],
	["src/pages/categories/index.astro", _page10],
	["src/pages/dynamic/comments.astro", _page11],
	["src/pages/dynamic/index.astro", _page12],
	["src/pages/friends.astro", _page13],
	["src/pages/gallery/index.astro", _page14],
	["src/pages/guestbook.astro", _page15],
	["src/pages/llms.txt.ts", _page16],
	["src/pages/myanimelist.astro", _page17],
	["src/pages/posts/[...slug].astro", _page18],
	["src/pages/projects/index.astro", _page19],
	["src/pages/rss.astro", _page20],
	["src/pages/rss.xml.ts", _page21],
	["src/pages/search.astro", _page22],
	["src/pages/series/index.astro", _page23],
	["src/utils/live-sitemap.ts", _page24],
	["src/pages/sponsor.astro", _page25],
	["src/pages/tags/index.astro", _page26],
	["src/pages/vndb.astro", _page27],
	["src/pages/[...page].astro", _page28]
]);
// \0virtual:astro:manifest
var _manifest = deserializeManifest({"rootDir":"../../../","cacheDir":"../../../node_modules/.astro/","outDir":"../../","srcDir":"../../../src/","publicDir":"../../../public/","buildClientDir":"../../client/","buildServerDir":".././","adapterName":"@astrojs/node","assetsDir":"_astro","routes":[{"file":"","links":[],"scripts":[],"styles":[],"routeData":{"type":"page","component":"_server-islands.astro","params":["name"],"segments":[[{"content":"_server-islands","dynamic":false,"spread":false}],[{"content":"name","dynamic":true,"spread":false}]],"pattern":"^\\/_server-islands\\/([^/]+?)\\/$","prerender":false,"isIndex":false,"fallbackRoutes":[],"route":"/_server-islands/[name]","origin":"internal","distURL":[],"_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/_image","component":"node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/assets/endpoint/node.js","params":[],"pathname":"/_image","pattern":"^\\/_image\\/$","segments":[[{"content":"_image","dynamic":false,"spread":false}]],"type":"endpoint","prerender":false,"fallbackRoutes":[],"distURL":[],"isIndex":false,"origin":"internal","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".card-base[data-astro-cid-ibpinaeu]{animation:.6s ease-out fadeInUp}@keyframes fadeInUp{0%{opacity:0;transform:translateY(30px)}to{opacity:1;transform:translateY(0)}}a[data-astro-cid-ibpinaeu]:hover{transform:translateY(-2px);box-shadow:0 4px 12px rgba(var(--primary-rgb),.3)}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/404","isIndex":false,"type":"page","pattern":"^\\/404\\/$","segments":[[{"content":"404","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/404.astro","pathname":"/404","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/Markdown.mVuac0_p.css"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/about","isIndex":false,"type":"page","pattern":"^\\/about\\/$","segments":[[{"content":"about","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/about.astro","pathname":"/about","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"type":"page","isIndex":false,"route":"/admin","pattern":"^\\/admin\\/$","segments":[[{"content":"admin","dynamic":false,"spread":false}]],"params":[],"component":"src/components/studio/Admin.astro","pathname":"/admin","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"external","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/api/allPostMeta.json","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/allPostMeta\\.json$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"allPostMeta.json","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/allPostMeta.json.ts","pathname":"/api/allPostMeta.json","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/api/dynamic.json","isIndex":false,"type":"endpoint","pattern":"^\\/api\\/dynamic\\.json$","segments":[[{"content":"api","dynamic":false,"spread":false}],[{"content":"dynamic.json","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/api/dynamic.json.ts","pathname":"/api/dynamic.json","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":"archive-panel[data-astro-cid-soajkds3]{display:block}.archive-arrow[data-astro-cid-soajkds3]{display:inline-flex}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/archive","isIndex":false,"type":"page","pattern":"^\\/archive\\/$","segments":[[{"content":"archive","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/archive.astro","pathname":"/archive","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/atom","isIndex":false,"type":"page","pattern":"^\\/atom\\/$","segments":[[{"content":"atom","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/atom.astro","pathname":"/atom","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/atom.xml","isIndex":false,"type":"endpoint","pattern":"^\\/atom\\.xml$","segments":[[{"content":"atom.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/atom.xml.ts","pathname":"/atom.xml","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:1100px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(3,1fr)!important}}@media(min-width:1280px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(4,1fr)!important}}[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:900px){[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(3,1fr)!important}}\n.line-clamp-2.svelte-tojcup{display:-webkit-box;line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.line-clamp-1.svelte-tojcup{display:-webkit-box;line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}.line-clamp-2[data-astro-cid-avaugctc]{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}\n.responsive-pagination.svelte-ewpvbp{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.mobile-pagination.svelte-ewpvbp{display:flex;padding:0 1rem}.desktop-pagination.svelte-ewpvbp{display:none}@media(min-width:1024px){.mobile-pagination.svelte-ewpvbp{display:none}.desktop-pagination.svelte-ewpvbp{display:flex}}@media(max-width:640px){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}@media(max-width:480px){.mobile-pagination.svelte-ewpvbp{padding:0 .25rem}}.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:all .2s ease-in-out}@media(prefers-contrast:high){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){border:1px solid currentColor}}@media(prefers-reduced-motion:reduce){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:none}}@media(hover:none)and (pointer:coarse){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:44px;min-width:44px}.mobile-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:40px;min-width:40px}}@media(max-width:1024px)and (orientation:landscape){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/bangumi","isIndex":false,"type":"page","pattern":"^\\/bangumi\\/$","segments":[[{"content":"bangumi","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/bangumi.astro","pathname":"/bangumi","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".responsive-pagination.svelte-ewpvbp{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.mobile-pagination.svelte-ewpvbp{display:flex;padding:0 1rem}.desktop-pagination.svelte-ewpvbp{display:none}@media(min-width:1024px){.mobile-pagination.svelte-ewpvbp{display:none}.desktop-pagination.svelte-ewpvbp{display:flex}}@media(max-width:640px){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}@media(max-width:480px){.mobile-pagination.svelte-ewpvbp{padding:0 .25rem}}.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:all .2s ease-in-out}@media(prefers-contrast:high){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){border:1px solid currentColor}}@media(prefers-reduced-motion:reduce){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:none}}@media(hover:none)and (pointer:coarse){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:44px;min-width:44px}.mobile-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:40px;min-width:40px}}@media(max-width:1024px)and (orientation:landscape){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}\n.page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:1100px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(3,1fr)!important}}@media(min-width:1280px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(4,1fr)!important}}[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:900px){[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(3,1fr)!important}}\n.line-clamp-1.svelte-13muzx4{display:-webkit-box;line-clamp:1;-webkit-box-orient:vertical;overflow:hidden}.line-clamp-3.svelte-13muzx4{display:-webkit-box;line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}@keyframes svelte-1nu32y0-animate-in{0%{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}.animate-in.svelte-1nu32y0{animation:svelte-1nu32y0-animate-in .2s ease-out}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/bilibili","isIndex":false,"type":"page","pattern":"^\\/bilibili\\/$","segments":[[{"content":"bilibili","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/bilibili.astro","pathname":"/bilibili","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\nbooknav-list{display:block}.booknav-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:.75rem}.booknav-group{scroll-margin-top:5.5rem}.booknav-letter{font-size:1.25rem;font-weight:700;line-height:1;color:var(--primary);background:color-mix(in srgb,var(--primary) 12%,transparent);width:100%;height:100%;display:flex;align-items:center;justify-content:center}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/booknav","isIndex":false,"type":"page","pattern":"^\\/booknav\\/$","segments":[[{"content":"booknav","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/booknav.astro","pathname":"/booknav","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/categories","isIndex":true,"type":"page","pattern":"^\\/categories\\/$","segments":[[{"content":"categories","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/categories/index.astro","pathname":"/categories","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":"html:has(.page-comment-embed),body:has(.page-comment-embed){overflow:hidden;background:transparent!important}.page-comment-embed #post-comments{margin:0;border:0;box-shadow:none}\n"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"},{"type":"inline","content":".discussion.svelte-1lpvdnn{color:var(--btn-content);overflow-wrap:anywhere}form.svelte-1lpvdnn{margin-bottom:1rem}.row.svelte-1lpvdnn{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}input.svelte-1lpvdnn,textarea.svelte-1lpvdnn{border:1px solid var(--meta-divider);border-radius:.875rem;padding:.7rem 1rem;background:var(--card-bg)}input.svelte-1lpvdnn{flex:1;min-width:8rem;max-width:18rem;width:100%}textarea.svelte-1lpvdnn{display:block;width:100%;margin:.8rem 0;resize:vertical;line-height:1.7}.svelte-1lpvdnn:is(textarea:where(.svelte-1lpvdnn),input:where(.svelte-1lpvdnn),button:where(.svelte-1lpvdnn)):focus-visible{outline:2px solid var(--theme-accent);outline-offset:2px}button.svelte-1lpvdnn{background:var(--btn-regular-bg);border-radius:.875rem;padding:.7rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;transition:background-color .2s}button.svelte-1lpvdnn:hover:enabled{background:var(--btn-regular-bg-hover)}button.send.svelte-1lpvdnn{background:var(--primary);color:var(--card-bg);padding-inline:1.4rem}button.send.svelte-1lpvdnn:hover:enabled{background:var(--deep-text)}button.svelte-1lpvdnn:disabled{opacity:.5;cursor:default}article.svelte-1lpvdnn{border-top:1px solid var(--line-divider);padding-block:1.2rem}article.svelte-1lpvdnn p:where(.svelte-1lpvdnn){margin-top:.5rem;white-space:pre-wrap;line-height:1.7}time.svelte-1lpvdnn,small.svelte-1lpvdnn,[role=status].svelte-1lpvdnn{color:var(--content-meta);font-size:.83rem}[role=status].svelte-1lpvdnn:not(:empty){margin-bottom:1rem}.wl-tab-wrapper{scrollbar-gutter:stable;height:145px}.wl-tabs .wl-tab:not(.active){border:solid transparent;border-width:0 1px 1px}\n"}],"routeData":{"route":"/dynamic/comments","isIndex":false,"type":"page","pattern":"^\\/dynamic\\/comments\\/$","segments":[[{"content":"dynamic","dynamic":false,"spread":false}],[{"content":"comments","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/dynamic/comments.astro","pathname":"/dynamic/comments","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/Markdown.mVuac0_p.css"},{"type":"inline","content":".responsive-pagination.svelte-ewpvbp{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.mobile-pagination.svelte-ewpvbp{display:flex;padding:0 1rem}.desktop-pagination.svelte-ewpvbp{display:none}@media(min-width:1024px){.mobile-pagination.svelte-ewpvbp{display:none}.desktop-pagination.svelte-ewpvbp{display:flex}}@media(max-width:640px){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}@media(max-width:480px){.mobile-pagination.svelte-ewpvbp{padding:0 .25rem}}.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:all .2s ease-in-out}@media(prefers-contrast:high){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){border:1px solid currentColor}}@media(prefers-reduced-motion:reduce){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:none}}@media(hover:none)and (pointer:coarse){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:44px;min-width:44px}.mobile-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:40px;min-width:40px}}@media(max-width:1024px)and (orientation:landscape){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}\n.page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n"},{"type":"external","src":"_astro/index.DQ7pDkUf.css"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/dynamic","isIndex":true,"type":"page","pattern":"^\\/dynamic\\/$","segments":[[{"content":"dynamic","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/dynamic/index.astro","pathname":"/dynamic","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/Markdown.mVuac0_p.css"},{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n.friends-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(280px,1fr));gap:.75rem}\n.discussion.svelte-1lpvdnn{color:var(--btn-content);overflow-wrap:anywhere}form.svelte-1lpvdnn{margin-bottom:1rem}.row.svelte-1lpvdnn{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}input.svelte-1lpvdnn,textarea.svelte-1lpvdnn{border:1px solid var(--meta-divider);border-radius:.875rem;padding:.7rem 1rem;background:var(--card-bg)}input.svelte-1lpvdnn{flex:1;min-width:8rem;max-width:18rem;width:100%}textarea.svelte-1lpvdnn{display:block;width:100%;margin:.8rem 0;resize:vertical;line-height:1.7}.svelte-1lpvdnn:is(textarea:where(.svelte-1lpvdnn),input:where(.svelte-1lpvdnn),button:where(.svelte-1lpvdnn)):focus-visible{outline:2px solid var(--theme-accent);outline-offset:2px}button.svelte-1lpvdnn{background:var(--btn-regular-bg);border-radius:.875rem;padding:.7rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;transition:background-color .2s}button.svelte-1lpvdnn:hover:enabled{background:var(--btn-regular-bg-hover)}button.send.svelte-1lpvdnn{background:var(--primary);color:var(--card-bg);padding-inline:1.4rem}button.send.svelte-1lpvdnn:hover:enabled{background:var(--deep-text)}button.svelte-1lpvdnn:disabled{opacity:.5;cursor:default}article.svelte-1lpvdnn{border-top:1px solid var(--line-divider);padding-block:1.2rem}article.svelte-1lpvdnn p:where(.svelte-1lpvdnn){margin-top:.5rem;white-space:pre-wrap;line-height:1.7}time.svelte-1lpvdnn,small.svelte-1lpvdnn,[role=status].svelte-1lpvdnn{color:var(--content-meta);font-size:.83rem}[role=status].svelte-1lpvdnn:not(:empty){margin-bottom:1rem}.wl-tab-wrapper{scrollbar-gutter:stable;height:145px}.wl-tabs .wl-tab:not(.active){border:solid transparent;border-width:0 1px 1px}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/friends","isIndex":false,"type":"page","pattern":"^\\/friends\\/$","segments":[[{"content":"friends","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/friends.astro","pathname":"/friends","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/gallery/[album]","isIndex":false,"type":"page","pattern":"^\\/gallery\\/([^/]+?)\\/$","segments":[[{"content":"gallery","dynamic":false,"spread":false}],[{"content":"album","dynamic":true,"spread":false}]],"params":["album"],"component":"src/pages/gallery/[album].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n.card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--card-grid-min-width, 320px),1fr));gap:1rem}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/gallery","isIndex":true,"type":"page","pattern":"^\\/gallery\\/$","segments":[[{"content":"gallery","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/gallery/index.astro","pathname":"/gallery","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/Markdown.mVuac0_p.css"},{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n.discussion.svelte-1lpvdnn{color:var(--btn-content);overflow-wrap:anywhere}form.svelte-1lpvdnn{margin-bottom:1rem}.row.svelte-1lpvdnn{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}input.svelte-1lpvdnn,textarea.svelte-1lpvdnn{border:1px solid var(--meta-divider);border-radius:.875rem;padding:.7rem 1rem;background:var(--card-bg)}input.svelte-1lpvdnn{flex:1;min-width:8rem;max-width:18rem;width:100%}textarea.svelte-1lpvdnn{display:block;width:100%;margin:.8rem 0;resize:vertical;line-height:1.7}.svelte-1lpvdnn:is(textarea:where(.svelte-1lpvdnn),input:where(.svelte-1lpvdnn),button:where(.svelte-1lpvdnn)):focus-visible{outline:2px solid var(--theme-accent);outline-offset:2px}button.svelte-1lpvdnn{background:var(--btn-regular-bg);border-radius:.875rem;padding:.7rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;transition:background-color .2s}button.svelte-1lpvdnn:hover:enabled{background:var(--btn-regular-bg-hover)}button.send.svelte-1lpvdnn{background:var(--primary);color:var(--card-bg);padding-inline:1.4rem}button.send.svelte-1lpvdnn:hover:enabled{background:var(--deep-text)}button.svelte-1lpvdnn:disabled{opacity:.5;cursor:default}article.svelte-1lpvdnn{border-top:1px solid var(--line-divider);padding-block:1.2rem}article.svelte-1lpvdnn p:where(.svelte-1lpvdnn){margin-top:.5rem;white-space:pre-wrap;line-height:1.7}time.svelte-1lpvdnn,small.svelte-1lpvdnn,[role=status].svelte-1lpvdnn{color:var(--content-meta);font-size:.83rem}[role=status].svelte-1lpvdnn:not(:empty){margin-bottom:1rem}.wl-tab-wrapper{scrollbar-gutter:stable;height:145px}.wl-tabs .wl-tab:not(.active){border:solid transparent;border-width:0 1px 1px}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/guestbook","isIndex":false,"type":"page","pattern":"^\\/guestbook\\/$","segments":[[{"content":"guestbook","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/guestbook.astro","pathname":"/guestbook","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/llms.txt","isIndex":false,"type":"endpoint","pattern":"^\\/llms\\.txt$","segments":[[{"content":"llms.txt","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/llms.txt.ts","pathname":"/llms.txt","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:1100px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(3,1fr)!important}}@media(min-width:1280px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(4,1fr)!important}}[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:900px){[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(3,1fr)!important}}\n.responsive-pagination.svelte-ewpvbp{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.mobile-pagination.svelte-ewpvbp{display:flex;padding:0 1rem}.desktop-pagination.svelte-ewpvbp{display:none}@media(min-width:1024px){.mobile-pagination.svelte-ewpvbp{display:none}.desktop-pagination.svelte-ewpvbp{display:flex}}@media(max-width:640px){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}@media(max-width:480px){.mobile-pagination.svelte-ewpvbp{padding:0 .25rem}}.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:all .2s ease-in-out}@media(prefers-contrast:high){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){border:1px solid currentColor}}@media(prefers-reduced-motion:reduce){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:none}}@media(hover:none)and (pointer:coarse){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:44px;min-width:44px}.mobile-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:40px;min-width:40px}}@media(max-width:1024px)and (orientation:landscape){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/myanimelist","isIndex":false,"type":"page","pattern":"^\\/myanimelist\\/$","segments":[[{"content":"myanimelist","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/myanimelist.astro","pathname":"/myanimelist","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/og/[...slug]","isIndex":false,"type":"endpoint","pattern":"^\\/og(?:\\/(.*?))?\\/$","segments":[[{"content":"og","dynamic":false,"spread":false}],[{"content":"...slug","dynamic":true,"spread":true}]],"params":["...slug"],"component":"src/pages/og/[...slug].ts","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/Markdown.mVuac0_p.css"},{"type":"external","src":"_astro/_..BM1qjfy0.css"},{"type":"inline","content":".discussion.svelte-1lpvdnn{color:var(--btn-content);overflow-wrap:anywhere}form.svelte-1lpvdnn{margin-bottom:1rem}.row.svelte-1lpvdnn{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}input.svelte-1lpvdnn,textarea.svelte-1lpvdnn{border:1px solid var(--meta-divider);border-radius:.875rem;padding:.7rem 1rem;background:var(--card-bg)}input.svelte-1lpvdnn{flex:1;min-width:8rem;max-width:18rem;width:100%}textarea.svelte-1lpvdnn{display:block;width:100%;margin:.8rem 0;resize:vertical;line-height:1.7}.svelte-1lpvdnn:is(textarea:where(.svelte-1lpvdnn),input:where(.svelte-1lpvdnn),button:where(.svelte-1lpvdnn)):focus-visible{outline:2px solid var(--theme-accent);outline-offset:2px}button.svelte-1lpvdnn{background:var(--btn-regular-bg);border-radius:.875rem;padding:.7rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;transition:background-color .2s}button.svelte-1lpvdnn:hover:enabled{background:var(--btn-regular-bg-hover)}button.send.svelte-1lpvdnn{background:var(--primary);color:var(--card-bg);padding-inline:1.4rem}button.send.svelte-1lpvdnn:hover:enabled{background:var(--deep-text)}button.svelte-1lpvdnn:disabled{opacity:.5;cursor:default}article.svelte-1lpvdnn{border-top:1px solid var(--line-divider);padding-block:1.2rem}article.svelte-1lpvdnn p:where(.svelte-1lpvdnn){margin-top:.5rem;white-space:pre-wrap;line-height:1.7}time.svelte-1lpvdnn,small.svelte-1lpvdnn,[role=status].svelte-1lpvdnn{color:var(--content-meta);font-size:.83rem}[role=status].svelte-1lpvdnn:not(:empty){margin-bottom:1rem}.wl-tab-wrapper{scrollbar-gutter:stable;height:145px}.wl-tabs .wl-tab:not(.active){border:solid transparent;border-width:0 1px 1px}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"inline","content":".cover-image-container[data-astro-cid-q3lybnyu]{min-height:150px}@media(width>=768px){.cover-image-container[data-astro-cid-q3lybnyu]{min-height:0}}.loading-spinner[data-astro-cid-q3lybnyu]{transition:opacity .3s ease-out}.cover-image-container[data-astro-cid-q3lybnyu][data-loading=false] .loading-spinner[data-astro-cid-q3lybnyu]{opacity:0;pointer-events:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .loading-spinner[data-astro-cid-q3lybnyu]{display:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .error-message[data-astro-cid-q3lybnyu]{display:flex}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] img[data-astro-cid-q3lybnyu][data-remote=true]{display:none}.spinner[data-astro-cid-q3lybnyu]{width:40px;height:40px;border:3px solid var(--line-divider);border-top-color:var(--primary);border-radius:50%;animation:.8s linear infinite spin}@keyframes spin{to{transform:rotate(360deg)}}.cover-image-container[data-astro-cid-q3lybnyu] img[data-astro-cid-q3lybnyu]{width:100%;object-fit:cover;height:100%!important}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height]{min-height:0}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height] img[data-astro-cid-q3lybnyu]{height:auto!important}\n.post-meta-tags[data-astro-cid-g5no53fi]{min-width:0;max-width:100%}.post-meta-tags[data-astro-cid-g5no53fi] .meta-icon[data-astro-cid-g5no53fi]{flex-shrink:0}.post-meta-cover[data-astro-cid-g5no53fi] .text-50[data-astro-cid-g5no53fi],.post-meta-cover[data-astro-cid-g5no53fi] .meta-divider[data-astro-cid-g5no53fi]{color:#ffffffe6!important}.post-meta-cover[data-astro-cid-g5no53fi] .meta-icon[data-astro-cid-g5no53fi]{width:1.125rem;height:1.125rem;margin-right:.375rem;background:none;color:#ffffffe6}.post-meta-cover[data-astro-cid-g5no53fi] .text-sm[data-astro-cid-g5no53fi]{font-size:.75rem;line-height:1rem}.post-meta-cover[data-astro-cid-g5no53fi] .text-xl[data-astro-cid-g5no53fi]{font-size:1rem}.post-meta-cover[data-astro-cid-g5no53fi] .post-meta-tags[data-astro-cid-g5no53fi]{min-width:0}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:hover{color:#fff!important}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:hover:before{background-color:#ffffff2e!important}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:active:before{background-color:#ffffff42!important}@media(width<=767px){.post-meta-tags[data-astro-cid-g5no53fi]{width:100%;align-items:flex-start}}\n"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/posts/[...slug]","isIndex":false,"type":"page","pattern":"^\\/posts(?:\\/(.*?))?\\/$","segments":[[{"content":"posts","dynamic":false,"spread":false}],[{"content":"...slug","dynamic":true,"spread":true}]],"params":["...slug"],"component":"src/pages/posts/[...slug].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/projects/[slug]","isIndex":false,"type":"page","pattern":"^\\/projects\\/([^/]+?)\\/$","segments":[[{"content":"projects","dynamic":false,"spread":false}],[{"content":"slug","dynamic":true,"spread":false}]],"params":["slug"],"component":"src/pages/projects/[slug].astro","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n.cover-image-container[data-astro-cid-q3lybnyu]{min-height:150px}@media(width>=768px){.cover-image-container[data-astro-cid-q3lybnyu]{min-height:0}}.loading-spinner[data-astro-cid-q3lybnyu]{transition:opacity .3s ease-out}.cover-image-container[data-astro-cid-q3lybnyu][data-loading=false] .loading-spinner[data-astro-cid-q3lybnyu]{opacity:0;pointer-events:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .loading-spinner[data-astro-cid-q3lybnyu]{display:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .error-message[data-astro-cid-q3lybnyu]{display:flex}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] img[data-astro-cid-q3lybnyu][data-remote=true]{display:none}.spinner[data-astro-cid-q3lybnyu]{width:40px;height:40px;border:3px solid var(--line-divider);border-top-color:var(--primary);border-radius:50%;animation:.8s linear infinite spin}@keyframes spin{to{transform:rotate(360deg)}}.cover-image-container[data-astro-cid-q3lybnyu] img[data-astro-cid-q3lybnyu]{width:100%;object-fit:cover;height:100%!important}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height]{min-height:0}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height] img[data-astro-cid-q3lybnyu]{height:auto!important}\n.card-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--card-grid-min-width, 320px),1fr));gap:1rem}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/projects","isIndex":true,"type":"page","pattern":"^\\/projects\\/$","segments":[[{"content":"projects","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/projects/index.astro","pathname":"/projects","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/robots.txt","isIndex":false,"type":"endpoint","pattern":"^\\/robots\\.txt$","segments":[[{"content":"robots.txt","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/robots.txt.ts","pathname":"/robots.txt","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/rss","isIndex":false,"type":"page","pattern":"^\\/rss\\/$","segments":[[{"content":"rss","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/rss.astro","pathname":"/rss","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"route":"/rss.xml","isIndex":false,"type":"endpoint","pattern":"^\\/rss\\.xml$","segments":[[{"content":"rss.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/rss.xml.ts","pathname":"/rss.xml","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":"mark{background:transparent;color:var(--primary);font-weight:600;padding:0 .1em}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/search","isIndex":false,"type":"page","pattern":"^\\/search\\/$","segments":[[{"content":"search","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/search.astro","pathname":"/search","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".series-acc-header[data-astro-cid-patfotal][aria-expanded=true] .acc-arrow[data-astro-cid-patfotal]{transform:rotate(180deg)}.series-acc-content[data-astro-cid-patfotal]{opacity:0}.series-acc-content[data-astro-cid-patfotal][data-open=true]{opacity:1}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/series","isIndex":true,"type":"page","pattern":"^\\/series\\/$","segments":[[{"content":"series","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/series/index.astro","pathname":"/series","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"type":"endpoint","isIndex":false,"route":"/sitemap-index.xml","pattern":"^\\/sitemap-index\\.xml$","segments":[[{"content":"sitemap-index.xml","dynamic":false,"spread":false}]],"params":[],"component":"src/utils/live-sitemap.ts","pathname":"/sitemap-index.xml","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"external","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n.sponsor-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:.75rem}body.wallpaper-transparent .usage-info-box{background-color:rgba(var(--primary-rgb, 70, 130, 180),.15)!important}:root.dark body.wallpaper-transparent .usage-info-box{background-color:oklch(from var(--primary) l c h / .15)!important}\n.discussion.svelte-1lpvdnn{color:var(--btn-content);overflow-wrap:anywhere}form.svelte-1lpvdnn{margin-bottom:1rem}.row.svelte-1lpvdnn{display:flex;align-items:center;justify-content:space-between;gap:.65rem;flex-wrap:wrap}input.svelte-1lpvdnn,textarea.svelte-1lpvdnn{border:1px solid var(--meta-divider);border-radius:.875rem;padding:.7rem 1rem;background:var(--card-bg)}input.svelte-1lpvdnn{flex:1;min-width:8rem;max-width:18rem;width:100%}textarea.svelte-1lpvdnn{display:block;width:100%;margin:.8rem 0;resize:vertical;line-height:1.7}.svelte-1lpvdnn:is(textarea:where(.svelte-1lpvdnn),input:where(.svelte-1lpvdnn),button:where(.svelte-1lpvdnn)):focus-visible{outline:2px solid var(--theme-accent);outline-offset:2px}button.svelte-1lpvdnn{background:var(--btn-regular-bg);border-radius:.875rem;padding:.7rem 1rem;font-size:.875rem;font-weight:600;cursor:pointer;transition:background-color .2s}button.svelte-1lpvdnn:hover:enabled{background:var(--btn-regular-bg-hover)}button.send.svelte-1lpvdnn{background:var(--primary);color:var(--card-bg);padding-inline:1.4rem}button.send.svelte-1lpvdnn:hover:enabled{background:var(--deep-text)}button.svelte-1lpvdnn:disabled{opacity:.5;cursor:default}article.svelte-1lpvdnn{border-top:1px solid var(--line-divider);padding-block:1.2rem}article.svelte-1lpvdnn p:where(.svelte-1lpvdnn){margin-top:.5rem;white-space:pre-wrap;line-height:1.7}time.svelte-1lpvdnn,small.svelte-1lpvdnn,[role=status].svelte-1lpvdnn{color:var(--content-meta);font-size:.83rem}[role=status].svelte-1lpvdnn:not(:empty){margin-bottom:1rem}.wl-tab-wrapper{scrollbar-gutter:stable;height:145px}.wl-tabs .wl-tab:not(.active){border:solid transparent;border-width:0 1px 1px}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/sponsor","isIndex":false,"type":"page","pattern":"^\\/sponsor\\/$","segments":[[{"content":"sponsor","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/sponsor.astro","pathname":"/sponsor","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[],"routeData":{"type":"page","isIndex":false,"route":"/studio-preview","pattern":"^\\/studio-preview\\/$","segments":[[{"content":"studio-preview","dynamic":false,"spread":false}]],"params":[],"component":"src/components/studio/Preview.astro","pathname":"/studio-preview","prerender":true,"fallbackRoutes":[],"distURL":[],"origin":"external","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/tags","isIndex":true,"type":"page","pattern":"^\\/tags\\/$","segments":[[{"content":"tags","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/tags/index.astro","pathname":"/tags","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"inline","content":".page-shell{box-sizing:border-box;min-width:0;width:100%;max-width:100%}.page-header{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1rem;margin-bottom:1rem;padding:1.5rem 2rem}.page-heading{display:flex;flex-wrap:wrap;align-items:center;gap:.875rem}.page-count{display:inline-flex;align-items:baseline;gap:.3rem;align-self:center;color:var(--primary);white-space:nowrap}.page-count svg{align-self:center;font-size:1.35rem}.page-count strong{font-size:1.3rem;font-weight:700;line-height:1}.page-count span{color:var(--content-meta);font-size:.8rem;font-weight:500}.page-icon{display:grid;width:3.5rem;height:3.5rem;flex:0 0 3.5rem;place-items:center;border-radius:var(--radius-large);background:var(--primary);color:#fff;font-size:2.5rem}:root.dark .page-icon{color:#000000b3}.page-heading h2{margin:0;color:#000000e5;font-size:1.5rem;font-weight:700;line-height:1.25}.page-heading p{margin:.2rem 0 0;color:var(--content-meta);font-size:.875rem}.page-heading .page-updated{margin:0 0 0 auto;align-self:center;color:var(--content-meta);font-size:.75rem;line-height:1.5;text-align:center}.page-heading .page-updated span{display:block}:root.dark .page-heading h2{color:#ffffffe5}.page-heading .page-icon-accent{background:var(--btn-regular-bg)}:root .page-heading .page-icon-accent,:root .page-heading h2.page-title-accent{color:var(--theme-accent)}@media(max-width:640px){.page-header{padding:1.25rem}.page-count{align-self:center}}\n[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:1100px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(3,1fr)!important}}@media(min-width:1280px){[data-sidebar-position=left] .media-grid,[data-sidebar-position=right] .media-grid{grid-template-columns:repeat(4,1fr)!important}}[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(2,1fr)!important}@media(min-width:900px){[data-sidebar-position=both] .media-grid{grid-template-columns:repeat(3,1fr)!important}}\n.responsive-pagination.svelte-ewpvbp{max-width:100%;overflow-x:auto;-webkit-overflow-scrolling:touch}.mobile-pagination.svelte-ewpvbp{display:flex;padding:0 1rem}.desktop-pagination.svelte-ewpvbp{display:none}@media(min-width:1024px){.mobile-pagination.svelte-ewpvbp{display:none}.desktop-pagination.svelte-ewpvbp{display:flex}}@media(max-width:640px){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}@media(max-width:480px){.mobile-pagination.svelte-ewpvbp{padding:0 .25rem}}.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:all .2s ease-in-out}@media(prefers-contrast:high){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){border:1px solid currentColor}}@media(prefers-reduced-motion:reduce){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){transition:none}}@media(hover:none)and (pointer:coarse){.responsive-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:44px;min-width:44px}.mobile-pagination.svelte-ewpvbp button:where(.svelte-ewpvbp){min-height:40px;min-width:40px}}@media(max-width:1024px)and (orientation:landscape){.mobile-pagination.svelte-ewpvbp{padding:0 .5rem}}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/vndb","isIndex":false,"type":"page","pattern":"^\\/vndb\\/$","segments":[[{"content":"vndb","dynamic":false,"spread":false}]],"params":[],"component":"src/pages/vndb.astro","pathname":"/vndb","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}},{"file":"","links":[],"scripts":[{"type":"external","value":"_astro/page.pbhG3d90.js"}],"styles":[{"type":"external","src":"_astro/_..D4CU7hpN.css"},{"type":"inline","content":".cover-image-container[data-astro-cid-q3lybnyu]{min-height:150px}@media(width>=768px){.cover-image-container[data-astro-cid-q3lybnyu]{min-height:0}}.loading-spinner[data-astro-cid-q3lybnyu]{transition:opacity .3s ease-out}.cover-image-container[data-astro-cid-q3lybnyu][data-loading=false] .loading-spinner[data-astro-cid-q3lybnyu]{opacity:0;pointer-events:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .loading-spinner[data-astro-cid-q3lybnyu]{display:none}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] .error-message[data-astro-cid-q3lybnyu]{display:flex}.cover-image-container[data-astro-cid-q3lybnyu][data-error=true] img[data-astro-cid-q3lybnyu][data-remote=true]{display:none}.spinner[data-astro-cid-q3lybnyu]{width:40px;height:40px;border:3px solid var(--line-divider);border-top-color:var(--primary);border-radius:50%;animation:.8s linear infinite spin}@keyframes spin{to{transform:rotate(360deg)}}.cover-image-container[data-astro-cid-q3lybnyu] img[data-astro-cid-q3lybnyu]{width:100%;object-fit:cover;height:100%!important}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height]{min-height:0}.cover-image-container[data-astro-cid-q3lybnyu][data-natural-height] img[data-astro-cid-q3lybnyu]{height:auto!important}\n.post-meta-tags[data-astro-cid-g5no53fi]{min-width:0;max-width:100%}.post-meta-tags[data-astro-cid-g5no53fi] .meta-icon[data-astro-cid-g5no53fi]{flex-shrink:0}.post-meta-cover[data-astro-cid-g5no53fi] .text-50[data-astro-cid-g5no53fi],.post-meta-cover[data-astro-cid-g5no53fi] .meta-divider[data-astro-cid-g5no53fi]{color:#ffffffe6!important}.post-meta-cover[data-astro-cid-g5no53fi] .meta-icon[data-astro-cid-g5no53fi]{width:1.125rem;height:1.125rem;margin-right:.375rem;background:none;color:#ffffffe6}.post-meta-cover[data-astro-cid-g5no53fi] .text-sm[data-astro-cid-g5no53fi]{font-size:.75rem;line-height:1rem}.post-meta-cover[data-astro-cid-g5no53fi] .text-xl[data-astro-cid-g5no53fi]{font-size:1rem}.post-meta-cover[data-astro-cid-g5no53fi] .post-meta-tags[data-astro-cid-g5no53fi]{min-width:0}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:hover{color:#fff!important}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:hover:before{background-color:#ffffff2e!important}.post-meta-cover[data-astro-cid-g5no53fi] a[data-astro-cid-g5no53fi]:active:before{background-color:#ffffff42!important}@media(width<=767px){.post-meta-tags[data-astro-cid-g5no53fi]{width:100%;align-items:flex-start}}\n"},{"type":"external","src":"_astro/MainGridLayout.BI6TYUk4.css"},{"type":"external","src":"_astro/Layout.D-sHNYif.css"}],"routeData":{"route":"/[...page]","isIndex":false,"type":"page","pattern":"^(?:\\/(.*?))?\\/$","segments":[[{"content":"...page","dynamic":true,"spread":true}]],"params":["...page"],"component":"src/pages/[...page].astro","prerender":false,"fallbackRoutes":[],"distURL":[],"origin":"project","_meta":{"trailingSlash":"always"}}}],"serverLike":true,"middlewareMode":"classic","site":"https://blog.GuFengQwQ.top","base":"/","serverIslandRoutePrefix":"/_server-islands/","trailingSlash":"always","compressHTML":"jsx","componentMetadata":[["/src/components/studio/Admin.astro",{"propagation":"none","containsHead":true}],["/src/pages/gallery/[album].astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/projects/[slug].astro",{"propagation":"in-tree","containsHead":true}],["/src/components/studio/Preview.astro",{"propagation":"none","containsHead":true}],["/src/content/spec/friends.mdx?astroPropagatedAssets",{"propagation":"in-tree","containsHead":false}],["/.astro/content-modules.mjs",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/content/runtime.js",{"propagation":"in-tree","containsHead":false}],["\u0000astro:content",{"propagation":"in-tree","containsHead":false}],["/src/pages/api/dynamic.json.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/api/dynamic.json@_@ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:pages",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:manifest",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/manifest/ambient.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/fetch/default-handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/base.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/app.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/entrypoints/index.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/build/app.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/entrypoints/prerender.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/index.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/astro-middleware.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/default-handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/build-handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/dev-handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/not-found.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/pages/handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/rewrites/handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/fetch/fetch-state.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/runtime/server.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/handler.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/utils.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/redirect-page.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/index.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/utils.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/middleware.js",{"propagation":"in-tree","containsHead":false}],["/src/pages/og/[...slug].ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/og/[...slug]@_@ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/projects/[slug]@_@astro",{"propagation":"in-tree","containsHead":false}],["/src/utils/content-utils.ts",{"propagation":"in-tree","containsHead":false}],["/src/components/layout/CategoryBar.astro",{"propagation":"in-tree","containsHead":false}],["/src/layouts/MainGridLayout.astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/gallery/[album]@_@astro",{"propagation":"in-tree","containsHead":false}],["/src/components/widget/Categories.astro",{"propagation":"in-tree","containsHead":false}],["/src/components/layout/SideBar.astro",{"propagation":"in-tree","containsHead":false}],["/src/components/layout/SidebarColumn.astro",{"propagation":"in-tree","containsHead":false}],["/src/components/widget/SiteStats.astro",{"propagation":"in-tree","containsHead":false}],["/src/components/widget/Tags.astro",{"propagation":"in-tree","containsHead":false}],["/src/pages/404.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/[...page].astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/about.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/archive.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/atom.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/bangumi.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/bilibili.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/booknav.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/categories/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/dynamic/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/friends.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/gallery/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/guestbook.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/myanimelist.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/posts/[...slug].astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/projects/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/rss.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/search.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/series/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/sponsor.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/tags/index.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/vndb.astro",{"propagation":"in-tree","containsHead":true}],["/src/pages/dynamic/comments.astro",{"propagation":"none","containsHead":true}],["/src/components/layout/PostCard.astro",{"propagation":"in-tree","containsHead":false}],["/src/components/layout/PostPage.astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/[...page]@_@astro",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/entrypoints/virtual/prod.js",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:app",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/entrypoints/virtual/index.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/@astrojs+node@11.2.1_astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__b1789bfb0a6eede662796aaef7108be4/node_modules/@astrojs/node/dist/server.js",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:fetchable",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/node.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/entrypoints/node.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/@astrojs+node@11.2.1_astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__b1789bfb0a6eede662796aaef7108be4/node_modules/@astrojs/node/dist/serve-app.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/@astrojs+node@11.2.1_astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__b1789bfb0a6eede662796aaef7108be4/node_modules/@astrojs/node/dist/middleware.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/@astrojs+node@11.2.1_astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__b1789bfb0a6eede662796aaef7108be4/node_modules/@astrojs/node/dist/standalone.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/@astrojs+node@11.2.1_astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__b1789bfb0a6eede662796aaef7108be4/node_modules/@astrojs/node/dist/serve-static.js",{"propagation":"in-tree","containsHead":false}],["/node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/container/index.js",{"propagation":"in-tree","containsHead":false}],["/src/utils/feed-utils.ts",{"propagation":"in-tree","containsHead":false}],["/src/pages/atom.xml.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/atom.xml@_@ts",{"propagation":"in-tree","containsHead":false}],["/src/pages/rss.xml.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/rss.xml@_@ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/about@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/friends@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/guestbook@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/posts/[...slug]@_@astro",{"propagation":"in-tree","containsHead":false}],["/src/components/controls/ArchivePanel.astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/archive@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/404@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/atom@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/bangumi@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/bilibili@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/booknav@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/categories/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/dynamic/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/gallery/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/myanimelist@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/projects/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/rss@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/search@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/series/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/sponsor@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/tags/index@_@astro",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/vndb@_@astro",{"propagation":"in-tree","containsHead":false}],["/src/pages/api/allPostMeta.json.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/api/allPostMeta.json@_@ts",{"propagation":"in-tree","containsHead":false}],["/src/pages/llms.txt.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/pages/llms.txt@_@ts",{"propagation":"in-tree","containsHead":false}],["/src/utils/live-sitemap.ts",{"propagation":"in-tree","containsHead":false}],["\u0000virtual:astro:page:src/utils/live-sitemap@_@ts",{"propagation":"in-tree","containsHead":false}]],"renderers":[],"clientDirectives":[["idle","(function(){let e=(e,t)=>{let n=async()=>{await(await e())()},r=typeof t.value==`object`?t.value:void 0,i={timeout:r==null?void 0:r.timeout};`requestIdleCallback`in window?window.requestIdleCallback(n,i):setTimeout(n,i.timeout||200)};(self.Astro||(self.Astro={})).idle=e,window.dispatchEvent(new Event(`astro:idle`))})();"],["load","(function(){let e=async e=>{await(await e())()};(self.Astro||(self.Astro={})).load=e,window.dispatchEvent(new Event(`astro:load`))})();"],["media","(function(){let e=(e,t)=>{let n=async()=>{await(await e())()};if(t.value){let e=matchMedia(t.value);e.matches?n():e.addEventListener(`change`,n,{once:!0})}};(self.Astro||(self.Astro={})).media=e,window.dispatchEvent(new Event(`astro:media`))})();"],["only","(function(){let e=async e=>{await(await e())()};(self.Astro||(self.Astro={})).only=e,window.dispatchEvent(new Event(`astro:only`))})();"],["visible","(function(){let e=(e,t,n)=>{let r=async()=>{await(await e())()},i=typeof t.value==`object`?t.value:void 0,a={rootMargin:i==null?void 0:i.rootMargin},o=new IntersectionObserver(e=>{for(let t of e)if(t.isIntersecting){o.disconnect(),r();break}},a);for(let e of n.children)o.observe(e)};(self.Astro||(self.Astro={})).visible=e,window.dispatchEvent(new Event(`astro:visible`))})();"]],"entryModules":{"/src/assets/studio-entry/Background.webp":"chunks/Background_o_aoBkOx.mjs","/src/assets/images/logo/Hikari-64x64.webp":"chunks/Hikari-64x64_B1kNY3Wo.mjs","/src/assets/images/logo/Tairitsu-64x64.webp":"chunks/Tairitsu-64x64_BYCz9NrJ.mjs","/src/assets/studio-card-art/启程.webp":"chunks/___CFhGi5zP.mjs","/src/assets/studio-card-art/协议行进.webp":"chunks/_____xQWvH8Be.mjs","/src/assets/studio-card-art/梦时曜夜.webp":"chunks/_____BhMOJkIX.mjs","/src/assets/studio-card-art/回音回环.webp":"chunks/_____BmWJIjcG.mjs","/src/assets/studio-card-art/默认主题.webp":"chunks/_____CK8mKoGk.mjs","/src/assets/studio-card-art/陵水大观.webp":"chunks/_____BIVzw6IS.mjs","/src/assets/studio-card-art/苍山藏器.webp":"chunks/_____Bn-jBbEV.mjs","/src/assets/studio-card-art/山水墨成.webp":"chunks/_____CQQUSl6O.mjs","/src/assets/studio-card-art/蜜境蘑城.webp":"chunks/_____BXRsMhXO.mjs","/src/assets/studio-card-art/行至武陵.webp":"chunks/_____DVM4Gc9J.mjs","/src/assets/studio-card-art/初始连接.webp":"chunks/_____BB8jbMpi.mjs","/src/assets/studio-card-art/伊冯 · Win-Win!.webp":"chunks/_____Win-Win__CjDdJ17z.mjs","/src/assets/studio-card-art/祀 · 不浊.webp":"chunks/_______wgACAsXG.mjs","/src/assets/studio-card-art/诀 · 化剑.webp":"chunks/_______BfRNB2RQ.mjs","/src/assets/studio-potential/伊冯·潜能五·Win-Win!.webp":"chunks/_______Win-Win__XyoaG0uh.mjs","/src/assets/studio-potential/莱万汀·潜能三·1538°C.webp":"chunks/________1538_C_DqDIrM0W.mjs","/src/assets/studio-card-art/弭弗 · 开怀.webp":"chunks/________CGfb8H_l.mjs","/src/assets/studio-card-art/骏卫 · 将军.webp":"chunks/________B11n01xh.mjs","/src/assets/studio-potential/米米诺·潜能五.webp":"chunks/________FToU9vnk.mjs","/src/assets/studio-potential/米米诺·潜能三.webp":"chunks/________BsU7JZEY.mjs","/src/assets/studio-card-art/卡缪 · 破影.webp":"chunks/________Co4zwZDV.mjs","/src/assets/studio-potential/米米诺·潜能一.webp":"chunks/________CwhgEIit.mjs","/src/assets/studio-card-art/自有意气向云流.webp":"chunks/________CIAMY-GY.mjs","/src/assets/studio-potential/祀·潜能五·不浊.webp":"chunks/_________DdR0zUtY.mjs","/src/assets/studio-potential/祀·潜能一·自在.webp":"chunks/_________DGaxIIBk.mjs","/src/assets/studio-card-art/黎风 · 少年心.webp":"chunks/_________CaDXa7wo.mjs","/src/assets/studio-potential/诀·潜能一·问蝶.webp":"chunks/_________vqGvoI7_.mjs","/src/assets/studio-potential/赛希·潜能三·虔诚.webp":"chunks/__________9l_zU3TD.mjs","/src/assets/studio-potential/弭弗·潜能五·开怀.webp":"chunks/__________Dtmj-AOt.mjs","/src/assets/studio-potential/弭弗·潜能三·得闲.webp":"chunks/__________DcvafowS.mjs","/src/assets/studio-card-art/梨诺 · 笞心习作.webp":"chunks/__________DoRcLZ24.mjs","/src/assets/studio-potential/别礼·潜能三·凝华.webp":"chunks/__________Bbe2DQmo.mjs","/src/assets/studio-potential/祀·潜能三·驻墨间.webp":"chunks/__________Pfdn9SFL.mjs","/src/assets/studio-potential/弧光·潜能三·不息.webp":"chunks/__________cj2yzsDI.mjs","/src/assets/studio-potential/汤汤·潜能三·折筠.webp":"chunks/__________DlJ_Rl0U.mjs","/src/assets/studio-potential/弧光·潜能一·向晚.webp":"chunks/__________H_5sFGhx.mjs","/src/assets/studio-card-art/小刻 · 秘密基地.webp":"chunks/__________CIuuwwho.mjs","/src/assets/studio-card-art/别礼 · 初绽霜花.webp":"chunks/__________DSZEqam2.mjs","/src/assets/studio-potential/卡缪·潜能五·破影.webp":"chunks/__________DRu7xZcz.mjs","/src/assets/studio-potential/弭弗·潜能一·小酌.webp":"chunks/__________DzylZ6BV.mjs","/src/assets/studio-potential/黎风·潜能三·寻道.webp":"chunks/__________DDrlmZND.mjs","/src/assets/studio-card-art/余烬 · 不落坚城.webp":"chunks/__________DbgpVdxR.mjs","/src/assets/studio-card-art/艾尔黛拉 · 心愿.webp":"chunks/__________CMKhu04y.mjs","/src/assets/studio-potential/明河·潜能五·携光.webp":"chunks/__________Cv4Orezy.mjs","/src/assets/studio-potential/骏卫·潜能五·将军.webp":"chunks/__________lfri4B_n.mjs","/src/assets/studio-potential/黎风·潜能一·证果.webp":"chunks/__________gb2lSdLp.mjs","/src/assets/studio-potential/明河·潜能三·宿云.webp":"chunks/__________BOGpmz2A.mjs","/src/assets/studio-card-art/汤汤 · 当家令如山.webp":"chunks/___________BZvfm9qo.mjs","/src/assets/studio-potential/小刻·潜能一·惊喜？.webp":"chunks/___________HTnT-0A5.mjs","/src/assets/studio-potential/佩丽卡·潜能三·协议.webp":"chunks/___________S1E92r1F.mjs","/src/assets/studio-potential/安塔尔·潜能一·志趣.webp":"chunks/___________Cc3zu1IO.mjs","/src/assets/studio-potential/安塔尔·潜能五·造极.webp":"chunks/___________oXynye0M.mjs","/src/assets/studio-potential/陈千语·潜能一·侠迹.webp":"chunks/___________D9r3daxU.mjs","/src/assets/studio-card-art/莱万汀 · 熔火之邀.webp":"chunks/___________BAaF7cDL.mjs","/src/assets/studio-card-art/洛茜 · 笔尖的世界.webp":"chunks/___________DZNKR8Ep.mjs","/src/assets/studio-card-art/庄方宜 · 大局已定.webp":"chunks/___________BWTvzjEP.mjs","/src/assets/studio-potential/萤石·潜能三·行动派.webp":"chunks/___________BLJaHmW9.mjs","/src/assets/studio-potential/阿列什·潜能三·沉浮.webp":"chunks/___________34qVBgAk.mjs","/src/assets/studio-potential/陈千语·潜能三·剑语.webp":"chunks/___________Cb6oaPts.mjs","/src/assets/studio-potential/萤石·潜能一·小麻烦.webp":"chunks/___________BLq07p0m.mjs","/src/assets/studio-potential/陈千语·潜能五·龙腾.webp":"chunks/___________DkXYKG94.mjs","/src/assets/studio-potential/梨诺·潜能一·开演日.webp":"chunks/___________B2ndb4ZT.mjs","/src/assets/studio-potential/佩丽卡·潜能五·未来.webp":"chunks/___________obltGmyz.mjs","/src/assets/studio-potential/阿列什·潜能一·钓友.webp":"chunks/___________DCXkhAm7.mjs","/src/assets/studio-potential/黎风·潜能五·少年心.webp":"chunks/___________B5NRo7tB.mjs","/src/assets/studio-potential/别礼·潜能一·含羞草.webp":"chunks/___________C1p8gbwX.mjs","/src/assets/studio-potential/赛希·潜能一·求知欲.webp":"chunks/___________D7-6oVAY.mjs","/src/assets/studio-potential/骏卫·潜能一·后翼易位.webp":"chunks/____________U4tUfWC1.mjs","/src/assets/studio-potential/佩丽卡·潜能一·引领者.webp":"chunks/____________Bh022btU.mjs","/src/assets/studio-potential/卡缪·潜能一·永恒回归.webp":"chunks/____________mgGUYcmD.mjs","/src/assets/studio-potential/昼雪·潜能一·休整间隙.webp":"chunks/____________vkY6PZdN.mjs","/src/assets/studio-potential/卡缪·潜能三·仰视开端.webp":"chunks/____________skzXXA98.mjs","/src/assets/studio-card-art/洁尔佩塔 · 世界翻转.webp":"chunks/____________C2rtrJTg.mjs","/src/assets/studio-potential/小刻·潜能三·入职快照.webp":"chunks/____________C11z1dPz.mjs","/src/assets/studio-potential/梨诺·潜能五·笞心习作.webp":"chunks/____________CboVp7NU.mjs","/src/assets/studio-potential/余烬·潜能一·誓言未竟.webp":"chunks/____________CbqQ42ra.mjs","/src/assets/studio-potential/噗切娜·潜能一·嗷呜！.webp":"chunks/____________DH9A92ZT.mjs","/src/assets/studio-potential/大潘·潜能五·人间百味.webp":"chunks/____________Ydf1H-1x.mjs","/src/assets/studio-potential/昼雪·潜能三·晴雪天气.webp":"chunks/____________erS3fDv-.mjs","/src/assets/studio-potential/艾尔黛拉·潜能五·心愿.webp":"chunks/____________32f8QWEQ.mjs","/src/assets/studio-potential/大潘·潜能一·旅行伊始.webp":"chunks/____________BS8BVFF-.mjs","/src/assets/studio-potential/弧光·潜能五·弧月旋刃.webp":"chunks/____________B-XHwfsC.mjs","/src/assets/studio-potential/噗切娜·潜能三·大菲林.webp":"chunks/____________CsOT066y.mjs","/src/assets/studio-potential/汤汤·潜能一·白水鉴心.webp":"chunks/____________XWSCTrGe.mjs","/src/assets/studio-potential/大潘·潜能三·宴坐空山.webp":"chunks/____________Cz-ssNuz.mjs","/src/assets/studio-potential/骏卫·潜能三·王与骑士.webp":"chunks/____________ByEJoI_e.mjs","/src/assets/studio-potential/埃特拉·潜能三·分享欲.webp":"chunks/____________W6YbCxNe.mjs","/src/assets/studio-potential/伊冯·潜能三·自拍邀请.webp":"chunks/____________DvmpBrsS.mjs","/src/assets/studio-potential/赛希·潜能五·凝望真理.webp":"chunks/____________Cw9pFGdw.mjs","/src/assets/studio-potential/小刻·潜能五·秘密基地.webp":"chunks/____________rnbef5lF.mjs","/src/assets/studio-potential/余烬·潜能五·不落坚城.webp":"chunks/____________CEGwWZvd.mjs","/src/assets/studio-potential/余烬·潜能三·无边征程.webp":"chunks/____________YpdAyBt0.mjs","/src/assets/studio-potential/昼雪·潜能五·雪中滑翔.webp":"chunks/____________DYxpgaBS.mjs","/src/assets/studio-potential/阿列什·潜能五·挥竿日.webp":"chunks/____________GMqmJ5TX.mjs","/src/assets/studio-potential/伊冯·潜能一·潮流对谈.webp":"chunks/____________BPxPx0ql.mjs","/src/assets/studio-potential/洛茜·潜能三·无限的未来.webp":"chunks/_____________zrH9SY-Y.mjs","/src/assets/studio-potential/埃特拉·潜能五·秘密时间.webp":"chunks/_____________DqXNL3kJ.mjs","/src/assets/studio-potential/卡契尔·潜能一·时刻坚守.webp":"chunks/_____________C69f_4ID.mjs","/src/assets/studio-potential/卡契尔·潜能五·坚实后盾.webp":"chunks/_____________DmZlVRv1.mjs","/src/assets/studio-potential/噗切娜·潜能五·美梦时刻.webp":"chunks/_____________ChR9VnBZ.mjs","/src/assets/studio-potential/庄方宜·潜能五·大局已定.webp":"chunks/_____________DmevwPNJ.mjs","/src/assets/studio-potential/狼卫·潜能五·掠食者一瞥.webp":"chunks/_____________In6MEpv_.mjs","/src/assets/studio-potential/莱万汀·潜能五·熔火之邀.webp":"chunks/_____________DJ5uFaX1.mjs","/src/assets/studio-potential/狼卫·潜能三·今日不设防.webp":"chunks/_____________Baty2a-A.mjs","/src/assets/studio-potential/卡契尔·潜能三·战前准备.webp":"chunks/_____________DexYxqfH.mjs","/src/assets/studio-potential/洛茜·潜能五·笔尖的世界.webp":"chunks/_____________BrhsZWDj.mjs","/src/assets/studio-potential/狼卫·潜能一·狩猎时间到.webp":"chunks/_____________95yXJ4cq.mjs","/src/assets/studio-potential/秋栗·潜能三·年轻的理想.webp":"chunks/_____________AxjwUd2t.mjs","/src/assets/studio-potential/洛茜·潜能一·掌心的宝物.webp":"chunks/_____________D5xNuG1x.mjs","/src/assets/studio-potential/庄方宜·潜能三·雨停的瞬间.webp":"chunks/______________BoN4WbgD.mjs","/src/assets/studio-potential/艾维文娜·潜能五·未知邀约.webp":"chunks/______________61MQwaBB.mjs","/src/assets/studio-potential/艾尔黛拉·潜能一·游戏开始.webp":"chunks/______________C3bmPzyf.mjs","/src/assets/studio-potential/洁尔佩塔·潜能五·世界翻转.webp":"chunks/______________ANimDYYQ.mjs","/src/assets/studio-potential/提弗洛斯·潜能一·冬日暖阳.webp":"chunks/______________BcxX1AMX.mjs","/src/assets/studio-potential/洁尔佩塔·潜能一·静候心音.webp":"chunks/______________Cd6_hOjZ.mjs","/src/assets/studio-potential/洁尔佩塔·潜能三·云端驻足.webp":"chunks/______________KHuV1dcg.mjs","/src/assets/studio-potential/艾尔黛拉·潜能三·无边遐思.webp":"chunks/______________CIcszZYe.mjs","/src/assets/studio-potential/管理员（男）·潜能三·象限.webp":"chunks/______________Oin0CqKm.mjs","/src/assets/studio-potential/管理员（女）·潜能五·掌握.webp":"chunks/______________25Xuq3vw.mjs","/src/assets/studio-potential/梨诺·潜能三·晨星眺望之处.webp":"chunks/______________BZcGyXNX.mjs","/src/assets/studio-potential/艾维文娜·潜能一·找到你咯.webp":"chunks/______________BUhWrHvI.mjs","/src/assets/studio-potential/埃特拉·潜能一·间歇性思考者.webp":"chunks/_______________Bk68ObbP.mjs","/src/assets/studio-potential/艾维文娜·潜能三·在想我么？.webp":"chunks/_______________x6O3VA_A.mjs","/src/assets/studio-card-art/提弗洛斯 · 冰原深处的一瞥.webp":"chunks/_______________CZYvA9e-.mjs","/src/assets/studio-potential/管理员（女）·潜能一·记忆网纸.webp":"chunks/________________8OCo4pOX.mjs","/src/assets/studio-potential/管理员（男）·潜能一·记忆网纸.webp":"chunks/________________B7lfc3pL.mjs","/src/assets/studio-potential/提弗洛斯·潜能五·冰原深处的一瞥.webp":"chunks/_________________D0IMsrma.mjs","/src/assets/studio-potential/管理员（男）·潜能五·掌握.webp":"chunks/______________riQz-YMw.mjs","/src/assets/studio-potential/管理员（女）·潜能三·象限.webp":"chunks/______________Ckky-o8O.mjs","/src/assets/studio-potential/汤汤·潜能五·当家令如山.webp":"chunks/_____________-qizmP6m.mjs","/src/assets/studio-potential/提弗洛斯·潜能三·小猎手.webp":"chunks/_____________DIcJRa3e.mjs","/src/assets/studio-potential/别礼·潜能五·初绽霜花.webp":"chunks/____________eOLFtgua.mjs","/src/assets/studio-potential/庄方宜·潜能一·总相宜.webp":"chunks/____________4MML_4Xz.mjs","/src/assets/studio-potential/秋栗·潜能五·明日新星.webp":"chunks/____________DPL5nxqK.mjs","/src/assets/studio-potential/莱万汀·潜能一·火与剑.webp":"chunks/____________Be153fJM.mjs","/src/assets/studio-potential/萤石·潜能五·规则边缘.webp":"chunks/____________Bl_mxOxV.mjs","/src/assets/studio-potential/秋栗·潜能一·前来报到.webp":"chunks/____________CptxomFd.mjs","/src/assets/studio-potential/佩丽卡·潜能一·启明.webp":"chunks/___________DvOzYFWJ.mjs","/src/assets/studio-potential/安塔尔·潜能三·潜心.webp":"chunks/___________BGA_2YVP.mjs","/src/assets/studio-potential/明河·潜能一·照野.webp":"chunks/__________Dcp0IoO1.mjs","/src/assets/studio-potential/诀·潜能五·化剑.webp":"chunks/_________B9b-bS47.mjs","/src/assets/studio-potential/诀·潜能三·归枝.webp":"chunks/_________3P5jROL5.mjs","/src/assets/studio-card-art/明河 · 携光.webp":"chunks/________CXEREQwy.mjs","/src/assets/studio-card-art/根源苦楚.webp":"chunks/_____CGfd22kM.mjs","\u0000astro:collection-storage":"chunks/_astro_collection-storage_D8QZHt35.mjs","\u0000astro:collections-metadata":"chunks/_astro_collections-metadata_BUTDIUjM.mjs","\u0000astro:data-layer-content":"chunks/_astro_data-layer-content_D4hxlvyZ.mjs","\u0000noop-middleware":"virtual_astro_middleware.mjs","\u0000virtual:astro:get-image":"chunks/_virtual_astro_get-image_Be-jf83R.mjs","\u0000virtual:astro:server-island-manifest":"chunks/_virtual_astro_server-island-manifest_BhTW5IeR.mjs","\u0000virtual:astro:session-driver":"chunks/_virtual_astro_session-driver_CUHcZ1Jx.mjs","/src/assets/studio-watch/adventurebook_icon.png":"chunks/adventurebook_icon_jiW8XZ8C.mjs","/src/assets/images/avatar.webp":"chunks/avatar_CDYTO4gT.mjs","/src/assets/studio-settings/bg_common_r2_p2_02.png":"chunks/bg_common_r2_p2_02_-cbhMEJ8.mjs","/src/assets/studio-settings/bg_common_shadow_r10_p2_02.png":"chunks/bg_common_shadow_r10_p2_02_BjK_PN9r.mjs","/src/assets/studio-settings/bg_common_shadow_r31_p2.png":"chunks/bg_common_shadow_r31_p2_DmYNYvnL.mjs","/src/assets/studio-settings/bg_common_shadow_r32_p2.png":"chunks/bg_common_shadow_r32_p2_CuVDqVDN.mjs","/src/assets/studio-settings/bg_common_shadow_r4_p2.png":"chunks/bg_common_shadow_r4_p2_V0Y9r058.mjs","/src/assets/studio-entry/bg_loading_default_1_bg.png":"chunks/bg_loading_default_1_bg_DNjTwkrh.mjs","/src/assets/studio-entry/bg_loading_default_1.webp":"chunks/bg_loading_default_1_Cpfz1uLO.mjs","/src/assets/studio-entry/bg_loading_map01_lv001_1.webp":"chunks/bg_loading_map01_lv001_1_DBhai_k3.mjs","/src/assets/studio-entry/bg_loading_map01_lv001_1_bg.png":"chunks/bg_loading_map01_lv001_1_bg_BJ6kVyv3.mjs","/src/assets/studio-archive/bg_mission_select_cell.webp":"chunks/bg_mission_select_cell_BZb-ASL7.mjs","/src/assets/studio-viewer/bg_potential_photo.png":"chunks/bg_potential_photo_DpEz6lX6.mjs","/src/assets/studio-viewer/bg_roundbtnlv3.png":"chunks/bg_roundbtnlv3_D8UdxRkQ.mjs","/src/assets/studio-settings/bg_setting_dropdown.png":"chunks/bg_setting_dropdown_u76l51yt.mjs","/src/assets/studio-wiki/bg_wiki_equip_btn_select.png":"chunks/bg_wiki_equip_btn_select_Cz--lgp6.mjs","/src/assets/studio-viewer/btn_common_return.png":"chunks/btn_common_return_XaleoGSy.mjs","/src/assets/studio-watch/btn_hubdata.png":"chunks/btn_hubdata_Bd96JVU-.mjs","/src/assets/studio-viewer/btn_racingdungeonentry_arrow.png":"chunks/btn_racingdungeonentry_arrow_CEwQ5JX5.mjs","/src/assets/studio-watch/btn_techtree.png":"chunks/btn_techtree_BdZ6Sa_A.mjs","/src/assets/studio-watch/button_bg01.png":"chunks/button_bg01_BdrZuLSx.mjs","/src/assets/studio-watch/card.png":"chunks/card_VkM_4Nk6.mjs","/src/assets/studio-watch/checkin_icon.png":"chunks/checkin_icon_Z3dXS4N0.mjs","/src/assets/studio-viewer/close_btn_bg.png":"chunks/close_btn_bg_BOAQdaej.mjs","/src/assets/studio-watch/close_btn_bg.png":"chunks/close_btn_bg_BUp6MNRV.mjs","/src/assets/studio-wiki/close_btn_bg_shadeless.png":"chunks/close_btn_bg_shadeless_DObtO9pM.mjs","/src/assets/studio-watch/common_head_border_line.png":"chunks/common_head_border_line_6g4Uhs6b.mjs","/src/assets/studio-watch/common_head_shadow_bg.png":"chunks/common_head_shadow_bg_CIdHzgty.mjs","/.astro/content-assets.mjs":"chunks/content-assets_DM21lKWx.mjs","/.astro/content-modules.mjs":"chunks/content-modules_CDfsII80.mjs","/src/assets/studio-entry/cs_loading_icon.png":"chunks/cs_loading_icon_kHpLfiDZ.mjs","/src/assets/images/DesktopWallpaper/d1.webp":"chunks/d1_kXYQ8DS2.mjs","/src/assets/images/DesktopWallpaper/d2.webp":"chunks/d2_CuDgsv5e.mjs","/src/assets/images/DesktopWallpaper/d3.webp":"chunks/d3_DzZWMqHG.mjs","/src/assets/images/DesktopWallpaper/d4.webp":"chunks/d4_iHRi5Wo4.mjs","/src/assets/images/DesktopWallpaper/d5.webp":"chunks/d5_z2En6cXb.mjs","/src/assets/images/DesktopWallpaper/d6.webp":"chunks/d6_BALEnuyb.mjs","/src/assets/studio-orbit/deco_04.png":"chunks/deco_04_B_BMKHYq.mjs","/src/assets/studio-watch/deco_adventure_halo_arrow.png":"chunks/deco_adventure_halo_arrow_BkoZOlTk.mjs","/src/assets/studio-watch/deco_assembly07.png":"chunks/deco_assembly07_CVDoG6Ix.mjs","/src/assets/studio-watch/deco_botton_ring.png":"chunks/deco_botton_ring_5-5XDr-y.mjs","/src/assets/studio-watch/deco_btn01.png":"chunks/deco_btn01_DH8XFLr-.mjs","/src/assets/studio-watch/deco_btn02.png":"chunks/deco_btn02_B59BVWij.mjs","/src/assets/studio-settings/deco_btn_contour_lines.png":"chunks/deco_btn_contour_lines_D44ILGSm.mjs","/src/assets/studio-settings/deco_btnline.png":"chunks/deco_btnline_Bz0mc35Q.mjs","/src/assets/studio-archive/deco_common_logo.webp":"chunks/deco_common_logo_C5Kahr89.mjs","/src/assets/studio-watch/deco_common_logo_bg.png":"chunks/deco_common_logo_bg_cA4KmtWl.mjs","/src/assets/studio-watch/deco_friend_card_head_01.png":"chunks/deco_friend_card_head_01_CUctlnUQ.mjs","/src/assets/studio-watch/deco_friend_card_head_02.png":"chunks/deco_friend_card_head_02_DcyT1sJo.mjs","/src/assets/studio-friends/deco_friend_cell_quotation_mark.webp":"chunks/deco_friend_cell_quotation_mark_BUJlQZLX.mjs","/src/assets/studio-friends/deco_friend_char_border.webp":"chunks/deco_friend_char_border_DSujgyJ7.mjs","/src/assets/studio-friends/deco_friend_char_point.webp":"chunks/deco_friend_char_point_CtLKYAZZ.mjs","/src/assets/studio-friends/deco_friend_list_no_users_line.webp":"chunks/deco_friend_list_no_users_line_CdiFNaHx.mjs","/src/assets/studio-settings/deco_hub_img_07.png":"chunks/deco_hub_img_07_TrvW4hSp.mjs","/src/assets/studio-orbit/deco_inring01_1.png":"chunks/deco_inring01_1_CoGB5gK3.mjs","/src/assets/studio-entry/deco_loading_txtlo.png":"chunks/deco_loading_txtlo_DiLdiw62.mjs","/src/assets/studio-archive/deco_mail_barcode_icon.png":"chunks/deco_mail_barcode_icon_CfwFDIr7.mjs","/src/assets/studio-archive/deco_mail_texture12.png":"chunks/deco_mail_texture12_CcF0PhVz.mjs","/src/assets/studio-archive/deco_mail_texture14.png":"chunks/deco_mail_texture14_BmfLJY_2.mjs","/src/assets/studio-archive/deco_mail_texture16_1.png":"chunks/deco_mail_texture16_1_nYpw8Uk1.mjs","/src/assets/studio-archive/deco_mail_texture17.png":"chunks/deco_mail_texture17_CRsZKHpE.mjs","/src/assets/studio-archive/deco_mail_texture18.png":"chunks/deco_mail_texture18_CrxW9fOn.mjs","/src/assets/studio-archive/deco_mail_texture_comma.png":"chunks/deco_mail_texture_comma_CCFfGz4r.mjs","/src/assets/studio-archive/deco_mission_bg_dot.webp":"chunks/deco_mission_bg_dot_DebUPBvj.mjs","/src/assets/studio-archive/deco_mission_end.png":"chunks/deco_mission_end_BcT6vBr8.mjs","/src/assets/studio-watch/deco_play_head.png":"chunks/deco_play_head_Dy7pWcoQ.mjs","/src/assets/studio-watch/deco_play_right.png":"chunks/deco_play_right_DhveCZO7.mjs","/src/assets/studio-watch/deco_play_right_shadow.png":"chunks/deco_play_right_shadow_CM34mmhv.mjs","/src/assets/studio-viewer/deco_potential_flip.png":"chunks/deco_potential_flip_C3dFfVHp.mjs","/src/assets/studio-settings/deco_settings_bg_contour.png":"chunks/deco_settings_bg_contour_BA9EPypz.mjs","/src/assets/studio-settings/deco_settings_mask_texture.png":"chunks/deco_settings_mask_texture_ZMXMnRfU.mjs","/src/assets/studio-settings/deco_settings_texture02.png":"chunks/deco_settings_texture02_BHm5TvPf.mjs","/src/assets/studio-settings/deco_settings_texture.png":"chunks/deco_settings_texture_CwAD_fON.mjs","/src/assets/studio-wiki/deco_wiki_8.png":"chunks/deco_wiki_8_WbU5F93d.mjs","/src/assets/studio-wiki/deco_wiki_bg01.png":"chunks/deco_wiki_bg01_Bo6jp3dH.mjs","/src/assets/studio-wiki/deco_wiki_bg04_ring.png":"chunks/deco_wiki_bg04_ring_BPs3ObS9.mjs","/src/assets/studio-wiki/deco_wiki_bg06.png":"chunks/deco_wiki_bg06_BsvQIHFI.mjs","/src/assets/studio-wiki/deco_wiki_bg07_logo.png":"chunks/deco_wiki_bg07_logo_CIMxk-7h.mjs","/src/assets/studio-wiki/deco_wiki_bg09_map.png":"chunks/deco_wiki_bg09_map_38f1KR-c.mjs","/src/assets/studio-wiki/deco_wiki_bg_6.png":"chunks/deco_wiki_bg_6_BPdDcnBz.mjs","/src/assets/studio-wiki/deco_wiki_group_17.png":"chunks/deco_wiki_group_17_DOzDuTnb.mjs","/src/assets/studio-wiki/deco_wiki_icon_6.png":"chunks/deco_wiki_icon_6_DI7_oYU9.mjs","/src/assets/studio-wiki/deco_wiki_left_bg.png":"chunks/deco_wiki_left_bg_ZLp2N8vH.mjs","/src/assets/studio-entry/emoji_u1f416.svg":"chunks/emoji_u1f416_BrjWEAkm.mjs","/src/assets/studio-actors/endminf-hd.webp":"chunks/endminf-hd_DH2IBFsd.mjs","/src/assets/studio-actors/endminf-sd.webp":"chunks/endminf-sd_DWZZ6Zfo.mjs","/src/assets/studio-actors/endminf-still.webp":"chunks/endminf-still__PLXsHUO.mjs","/src/assets/studio-actors/endminf.png":"chunks/endminf_1fksEyGW.mjs","/src/assets/studio-friends/friend_tab_friend_add_icon.webp":"chunks/friend_tab_friend_add_icon_B7kRlRrz.mjs","/src/assets/studio-friends/friend_tab_friend_list_icon.webp":"chunks/friend_tab_friend_list_icon_DrfLo3W9.mjs","/src/content/spec/friends.mdx":"chunks/friends_DswKWCtN.mjs","/src/content/spec/friends.mdx?astroPropagatedAssets":"chunks/friends_mT0MOpd8.mjs","/src/assets/studio-entry/grain.svg":"chunks/grain_B0DOUcQz.mjs","/src/assets/studio-viewer/icon_Potential_switch.png":"chunks/icon_Potential_switch_ptT70mka.mjs","/src/assets/studio-watch/icon_equipmake.png":"chunks/icon_equipmake_C1X3dACW.mjs","/src/assets/studio-friends/icon_friend_add_friend.webp":"chunks/icon_friend_add_friend_BfdvgV_K.mjs","/src/assets/studio-friends/icon_friend_list_no_users.webp":"chunks/icon_friend_list_no_users_MgMnwkiN.mjs","/src/assets/studio-friends/icon_friend_paste_btn.webp":"chunks/icon_friend_paste_btn_TF78cIwG.mjs","/src/assets/studio-friends/icon_friend_title_number.webp":"chunks/icon_friend_title_number_LAOseWtQ.mjs","/src/assets/studio-watch/icon_right.png":"chunks/icon_right_CEXk4Htw.mjs","/src/assets/studio-settings/icon_settings_account.png":"chunks/icon_settings_account_BgMLPZnR.mjs","/src/assets/studio-settings/icon_settings_controller.png":"chunks/icon_settings_controller_BWKznHVO.mjs","/src/assets/studio-settings/icon_settings_video.png":"chunks/icon_settings_video_DuARg4ni.mjs","/src/assets/studio-settings/icon_suffix_cancel.png":"chunks/icon_suffix_cancel_DOB2oSlG.mjs","/src/assets/studio-settings/icon_suffix_confirm.png":"chunks/icon_suffix_confirm_lnw87GTf.mjs","/src/assets/studio-viewer/icon_suffix_confirm.png":"chunks/icon_suffix_confirm_2sIsD9fh.mjs","/src/assets/studio-settings/icon_suffix_interactive.png":"chunks/icon_suffix_interactive_yVCnNM7B.mjs","/src/assets/studio-watch/icon_user_avatar_frame_endfield_1.png":"chunks/icon_user_avatar_frame_endfield_1_BEGJCK5w.mjs","/src/content/posts/SegTree/image-1.webp":"chunks/image-1_kSGvEocv.mjs","/src/content/posts/SegTree/image-2.webp":"chunks/image-2_C_gCyL2f.mjs","/src/content/posts/SegTree/image-3.webp":"chunks/image-3_CY8xaaLl.mjs","/src/content/posts/SegTree/image.webp":"chunks/image_duq4uxkQ.mjs","/src/assets/studio-watch/item_ap.png":"chunks/item_ap_Ctzi_3Kb.mjs","/src/assets/studio-entry/login_btn_exit.png":"chunks/login_btn_exit_CV0DdeS3.mjs","/src/assets/studio-entry/login_btn_logout.png":"chunks/login_btn_logout_BWYx830f.mjs","/src/assets/studio-entry/login_btn_notice.png":"chunks/login_btn_notice_CURCSUac.mjs","/src/assets/studio-entry/login_btn_qr.png":"chunks/login_btn_qr_Dda_XPvd.mjs","/src/assets/studio-entry/login_btn_repair.png":"chunks/login_btn_repair_BQ23NdnY.mjs","/src/assets/studio-entry/login_btn_setting.png":"chunks/login_btn_setting_CeDrMmmC.mjs","/src/assets/studio-entry/login_btn_start.png":"chunks/login_btn_start_CxJGCy8g.mjs","/src/assets/studio-entry/login_btn_user.png":"chunks/login_btn_user_BdDZm2Lh.mjs","/src/assets/studio-entry/login_cross_deco01.png":"chunks/login_cross_deco01_Cl9QYF3X.mjs","/src/assets/studio-entry/login_cross_deco.png":"chunks/login_cross_deco_Bh1WROWJ.mjs","/src/assets/studio-entry/login_deco_glitch01.png":"chunks/login_deco_glitch01_1hb7-HQB.mjs","/src/assets/studio-entry/login_deco_glitch02.png":"chunks/login_deco_glitch02_53Rk6BWO.mjs","/src/assets/studio-entry/login_deco_glitch03.png":"chunks/login_deco_glitch03_kWso2AI5.mjs","/src/assets/studio-entry/login_deco_glitch05.png":"chunks/login_deco_glitch05_EoDTvyzc.mjs","/src/assets/studio-entry/login_deco_glitch06.png":"chunks/login_deco_glitch06_BhlNU2P2.mjs","/src/assets/studio-entry/login_deco_glitch08.png":"chunks/login_deco_glitch08_CcuM8cqf.mjs","/src/assets/studio-entry/login_deco_glitch10.png":"chunks/login_deco_glitch10_4Q81aE2y.mjs","/src/assets/studio-entry/login_deco_glitch12.png":"chunks/login_deco_glitch12_DItqYRRV.mjs","/src/assets/studio-entry/login_deco_line01.png":"chunks/login_deco_line01_VlKrF7nY.mjs","/src/assets/studio-entry/login_deco_line.png":"chunks/login_deco_line_D6UYI6or.mjs","/src/assets/studio-entry/login_deco.png":"chunks/login_deco_D4ALmhit.mjs","/src/assets/studio-entry/login_loading_icon.png":"chunks/login_loading_icon_3eIdEcg6.mjs","/src/assets/studio-entry/login_logo01.png":"chunks/login_logo01_MdEW3pVm.mjs","/src/assets/studio-entry/login_serverbtn_icon.png":"chunks/login_serverbtn_icon_BZicV-IQ.mjs","/src/assets/studio-entry/login_studio_logocn.png":"chunks/login_studio_logocn_IubQSCmI.mjs","/src/assets/studio-entry/login_test_deco01.png":"chunks/login_test_deco01_DF258fHe.mjs","/src/assets/studio-entry/login_test_deco.png":"chunks/login_test_deco_CsEfRnBn.mjs","/src/assets/studio-entry/loging_popup_bg_deco02.png":"chunks/loging_popup_bg_deco02_nHG9sB7i.mjs","/src/assets/studio-entry/loging_popup_bg_deco03.png":"chunks/loging_popup_bg_deco03_t9e9VofJ.mjs","/src/assets/studio-entry/loging_popup_btn_icon01.png":"chunks/loging_popup_btn_icon01_C6p_NHpO.mjs","/src/assets/studio-entry/loging_popup_btn_icon.png":"chunks/loging_popup_btn_icon_ThzkHy_v.mjs","/src/assets/images/MobileWallpaper/m1.webp":"chunks/m1_DYa9XuX2.mjs","/src/assets/images/MobileWallpaper/m2.webp":"chunks/m2_iWKxnMyu.mjs","/src/assets/images/MobileWallpaper/m3.webp":"chunks/m3_DOqabHIu.mjs","/src/assets/images/MobileWallpaper/m4.webp":"chunks/m4_DrNM8Osw.mjs","/src/assets/images/MobileWallpaper/m5.webp":"chunks/m5_B5j3WgKm.mjs","/src/assets/images/MobileWallpaper/m6.webp":"chunks/m6_BgA2y66t.mjs","/src/assets/images/MobileWallpaper/m7.webp":"chunks/m7_DRx6BXr-.mjs","/src/assets/studio-archive/mail_icon02.png":"chunks/mail_icon02_CspJau5Z.mjs","/src/assets/studio-archive/mail_icon05.png":"chunks/mail_icon05_BmsS8GSx.mjs","/src/assets/studio-archive/mail_tab_icon_mail.png":"chunks/mail_tab_icon_mail_BfgVeW33.mjs","/src/assets/studio-watch/map_icon.png":"chunks/map_icon_BEsvBMRS.mjs","/src/assets/studio-watch/mission_icon.png":"chunks/mission_icon_B9VFRHMc.mjs","\u0000virtual:astro:actions/noop-entrypoint":"chunks/noop-entrypoint_CxXy0p4B.mjs","/src/assets/studio-settings/pc_tab_bg.png":"chunks/pc_tab_bg_B4hZQvu2.mjs","/src/assets/studio-viewer/potential_picture_deco1.png":"chunks/potential_picture_deco1_CUJJKv4i.mjs","/src/assets/studio-viewer/potential_picture_deco2.png":"chunks/potential_picture_deco2_BmAJphKH.mjs","/src/assets/studio-watch/quit_icon.png":"chunks/quit_icon_dkRTT84_.mjs","/src/assets/studio-watch/quit_icon_bg.png":"chunks/quit_icon_bg_BT6uXJjh.mjs","/src/assets/studio-watch/rightbutton_bg01.png":"chunks/rightbutton_bg01_Dco7XMi5.mjs","/src/assets/studio-watch/rightbutton_bg02.png":"chunks/rightbutton_bg02_BEBI8Y21.mjs","/src/assets/studio-watch/rightbutton_bg03.png":"chunks/rightbutton_bg03_BST1Jt3O.mjs","/src/assets/studio-watch/rightbutton_bg04.png":"chunks/rightbutton_bg04_HdwZPaB8.mjs","/src/assets/studio-actors/rossi-hd.webp":"chunks/rossi-hd_BJdopj2p.mjs","/src/assets/studio-actors/rossi-sd.webp":"chunks/rossi-sd_DZflywDh.mjs","/src/assets/studio-actors/rossi-still.webp":"chunks/rossi-still_CpfbEAQd.mjs","/src/assets/studio-actors/rossi.png":"chunks/rossi_CYxlrEcN.mjs","/src/assets/studio-actors/si-hd.webp":"chunks/si-hd_CeuBud32.mjs","/src/assets/studio-actors/si-sd.webp":"chunks/si-sd_OTqcgvWE.mjs","/src/assets/studio-actors/si-still.webp":"chunks/si-still_BlkpkYAs.mjs","/src/assets/studio-actors/si.png":"chunks/si_3J820GK5.mjs","/src/assets/studio-watch/sns_icon.png":"chunks/sns_icon_DKUfMmyF.mjs","/src/assets/studio-entry/stand.webp":"chunks/stand_BqDKATT5.mjs","/src/assets/studio-watch/storage_icon.png":"chunks/storage_icon_BgspMU_m.mjs","/src/assets/studio-settings/tab_slc_pc_03.png":"chunks/tab_slc_pc_03_BBfZevkQ.mjs","/src/assets/studio-actors/typhos-hd.webp":"chunks/typhos-hd_CxSndbif.mjs","/src/assets/studio-actors/typhos-sd.webp":"chunks/typhos-sd_D4bSttOo.mjs","/src/assets/studio-actors/typhos-still.webp":"chunks/typhos-still_3vjGJS6x.mjs","/src/assets/studio-actors/typhos.png":"chunks/typhos_BGhCXp1L.mjs","/src/assets/studio-orbit/ui_main_loop_bg.png":"chunks/ui_main_loop_bg_KJRzKVqz.mjs","/src/assets/studio-watch/ui_main_menu_banner_bloom.png":"chunks/ui_main_menu_banner_bloom_DjljhBc3.mjs","/src/assets/studio-orbit/ui_main_menu_bg.png":"chunks/ui_main_menu_bg__Dr1iILW.mjs","/src/assets/studio-watch/ui_main_menu_friend_btn.png":"chunks/ui_main_menu_friend_btn_oKxTpbWg.mjs","/src/assets/studio-watch/ui_main_menu_logo_bloom.png":"chunks/ui_main_menu_logo_bloom_C57w2ueL.mjs","/src/assets/studio-watch/ui_main_menu_logo_icon.png":"chunks/ui_main_menu_logo_icon_C3JcReiE.mjs","/src/assets/studio-orbit/ui_main_menu_loop_bg01.png":"chunks/ui_main_menu_loop_bg01_Co-8c6LH.mjs","/src/assets/studio-watch/ui_main_menu_option_btn.png":"chunks/ui_main_menu_option_btn_D8cbZMa6.mjs","/src/assets/studio-orbit/ui_mid_ring.png":"chunks/ui_mid_ring_CoLijYyq.mjs","/src/assets/studio-orbit/ui_out1_ring.png":"chunks/ui_out1_ring_BSXfIX7Q.mjs","/src/assets/studio-orbit/ui_out2_ring.png":"chunks/ui_out2_ring_BJ3Pb7Ib.mjs","/src/assets/studio-orbit/ui_out_ring.png":"chunks/ui_out_ring_DsQOBLOe.mjs","/src/assets/studio-orbit/ui_plus_fx.png":"chunks/ui_plus_fx_DoCqz4sU.mjs","/src/assets/studio-orbit/ui_triangle_fx.png":"chunks/ui_triangle_fx_-K7sABql.mjs","/src/assets/studio-entry/walk.webp":"chunks/walk_LNLa9Nwp.mjs","/src/assets/studio-watch/watchfactory_bg.png":"chunks/watchfactory_bg_Cy_M01zT.mjs","/src/assets/studio-watch/watchfactory_r_bg.png":"chunks/watchfactory_r_bg_r6Jkk6tu.mjs","/src/plugins/webp-image-service.mjs":"chunks/webp-image-service_CgT-vpGJ.mjs","/src/assets/studio-wiki/wiki_arrows.png":"chunks/wiki_arrows_CoTdnGcM.mjs","/src/assets/studio-wiki/wiki_folder.png":"chunks/wiki_folder_CyCeW9nw.mjs","/src/assets/studio-watch/wiki_icon.png":"chunks/wiki_icon_CbfM7jaO.mjs","/src/assets/studio-wiki/wiki_magnifying_glass.png":"chunks/wiki_magnifying_glass_D7G_XX1U.mjs","/src/assets/studio-actors/zhuang-hd.webp":"chunks/zhuang-hd_oYgpWisN.mjs","/src/assets/studio-actors/zhuang-sd.webp":"chunks/zhuang-sd_CxJbmcuO.mjs","/src/assets/studio-actors/zhuang-still.webp":"chunks/zhuang-still_GUetp_IC.mjs","/src/assets/studio-actors/zhuang.png":"chunks/zhuang_DzP5RjS2.mjs","@astrojs/node/server.js":"entry.mjs","\u0000virtual:astro:page:src/pages/404@_@astro":"chunks/404_BYXCbX-J.mjs","\u0000virtual:astro:page:src/pages/[...page]@_@astro":"chunks/_.._BZp7TVyG.mjs","\u0000virtual:astro:page:src/pages/posts/[...slug]@_@astro":"chunks/_.._Dmzc_0bv.mjs","\u0000virtual:astro:page:src/pages/about@_@astro":"chunks/about_CLyDjlxN.mjs","\u0000virtual:astro:page:src/pages/api/allPostMeta.json@_@ts":"chunks/allPostMeta_BlnYDsFm.mjs","\u0000virtual:astro:page:src/pages/archive@_@astro":"chunks/archive_46M5aFz5.mjs","\u0000virtual:astro:page:src/pages/atom.xml@_@ts":"chunks/atom_D4AW6vri.mjs","\u0000virtual:astro:page:src/pages/atom@_@astro":"chunks/atom_DOhjy42A.mjs","\u0000virtual:astro:page:src/pages/bangumi@_@astro":"chunks/bangumi_B6cwct32.mjs","\u0000virtual:astro:page:src/pages/bilibili@_@astro":"chunks/bilibili_Cphdyddo.mjs","\u0000virtual:astro:page:src/pages/booknav@_@astro":"chunks/booknav_CKb4M8oL.mjs","\u0000virtual:astro:page:src/pages/dynamic/comments@_@astro":"chunks/comments_BEXZ-Um9.mjs","\u0000virtual:astro:page:src/pages/friends@_@astro":"chunks/friends_BgoKmZ_z.mjs","\u0000virtual:astro:page:src/pages/guestbook@_@astro":"chunks/guestbook_DqJorTW-.mjs","\u0000virtual:astro:page:src/pages/categories/index@_@astro":"chunks/index_29-Bml4K.mjs","\u0000virtual:astro:page:src/pages/dynamic/index@_@astro":"chunks/index_C8D3jsA9.mjs","\u0000virtual:astro:page:src/pages/gallery/index@_@astro":"chunks/index_Cg81O-kK.mjs","\u0000virtual:astro:page:src/pages/tags/index@_@astro":"chunks/index_DDAKeB3d.mjs","\u0000virtual:astro:page:src/pages/series/index@_@astro":"chunks/index_DE85n4g2.mjs","\u0000virtual:astro:page:src/pages/projects/index@_@astro":"chunks/index_XSRrv-RJ.mjs","\u0000virtual:astro:page:src/utils/live-sitemap@_@ts":"chunks/live-sitemap_Dgy291k9.mjs","\u0000virtual:astro:page:src/pages/llms.txt@_@ts":"chunks/llms_CNnOF-yR.mjs","\u0000virtual:astro:page:src/pages/myanimelist@_@astro":"chunks/myanimelist_Rijdw5aR.mjs","\u0000virtual:astro:page:node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/assets/endpoint/node@_@js":"chunks/node_Byhdo1kX.mjs","\u0000virtual:astro:page:src/pages/rss.xml@_@ts":"chunks/rss_BUauuedZ.mjs","\u0000virtual:astro:page:src/pages/rss@_@astro":"chunks/rss_CtcZfQFa.mjs","\u0000virtual:astro:page:src/pages/search@_@astro":"chunks/search_BM9UIUuS.mjs","\u0000virtual:astro:page:src/pages/sponsor@_@astro":"chunks/sponsor_Bf49iMRT.mjs","\u0000virtual:astro:page:src/pages/vndb@_@astro":"chunks/vndb_Ljbvu8rj.mjs","@components/pages/AdvancedSearch.svelte":"_astro/AdvancedSearch.C_8MEDKA.js","@/components/pages/bangumi/BangumiGrid.svelte":"_astro/BangumiGrid.Cwscsse3.js","@/components/pages/bilibili/BilibiliGrid.svelte":"_astro/BilibiliGrid.BX-Ksl71.js","/src/components/layout/BrowserChrome.astro?astro&type=script&index=0&lang.ts":"_astro/BrowserChrome.astro_astro_type_script_index_0_lang.oe2XHu5M.js","/src/components/layout/CategoryBar.astro?astro&type=script&index=0&lang.ts":"_astro/CategoryBar.astro_astro_type_script_index_0_lang.CE6LZULu.js","/src/components/features/CodeGroupManager.astro?astro&type=script&index=0&lang.ts":"_astro/CodeGroupManager.astro_astro_type_script_index_0_lang.CQhQCCDm.js","/src/components/common/CoverImage.astro?astro&type=script&index=0&lang.ts":"_astro/CoverImage.astro_astro_type_script_index_0_lang.q3EeJWNI.js","@/components/controls/DisplaySettingsIntegrated.svelte":"_astro/DisplaySettingsIntegrated.EPLDg3lY.js","/src/components/layout/DropdownMenu.astro?astro&type=script&index=0&lang.ts":"_astro/DropdownMenu.astro_astro_type_script_index_0_lang.BmHLbx10.js","@/components/pages/dynamic/DynamicFeed.svelte":"_astro/DynamicFeed.BcNA2BoL.js","@/components/widget/DynamicSidebar.svelte":"_astro/DynamicSidebar.DeW6xAeR.js","/src/components/features/FancyboxManager.astro?astro&type=script&index=0&lang.ts":"_astro/FancyboxManager.astro_astro_type_script_index_0_lang.BXA6qcau.js","/src/components/controls/FloatingControls.astro?astro&type=script&index=0&lang.ts":"_astro/FloatingControls.astro_astro_type_script_index_0_lang.C6tnWN91.js","/src/components/controls/FloatingTOC.astro?astro&type=script&index=0&lang.ts":"_astro/FloatingTOC.astro_astro_type_script_index_0_lang.BuLajGpX.js","/src/components/features/FontSetup.astro?astro&type=script&index=0&lang.ts":"_astro/FontSetup.astro_astro_type_script_index_0_lang.C0z3U8_z.js","/src/components/features/GithubCardManager.astro?astro&type=script&index=0&lang.ts":"_astro/GithubCardManager.astro_astro_type_script_index_0_lang.XvrB7021.js","/src/components/controls/ImmersiveReading.astro?astro&type=script&index=0&lang.ts":"_astro/ImmersiveReading.astro_astro_type_script_index_0_lang.76j_dECB.js","/src/layouts/Layout.astro?astro&type=script&index=0&lang.ts":"_astro/Layout.astro_astro_type_script_index_0_lang.nkjRpsHq.js","@/components/controls/LightDarkSwitch.svelte":"_astro/LightDarkSwitch.CWJ1QHAs.js","/src/components/features/Live2DWidget.astro?astro&type=script&index=0&lang.ts":"_astro/Live2DWidget.astro_astro_type_script_index_0_lang.2DdQUgm4.js","/src/components/comment/LocalComments.svelte":"_astro/LocalComments.IQJQD_Hf.js","@/components/pages/mal/MalGrid.svelte":"_astro/MalGrid.Cunys228.js","/src/components/layout/NavMenuPanel.astro?astro&type=script&index=0&lang.ts":"_astro/NavMenuPanel.astro_astro_type_script_index_0_lang.BDiefbO5.js","/src/components/layout/Navbar.astro?astro&type=script&index=0&lang.ts":"_astro/Navbar.astro_astro_type_script_index_0_lang.GhQbs6LR.js","@/components/common/PageJump.svelte":"_astro/PageJump.DUd7PKTu.js","/src/components/common/PioMessageBox.astro?astro&type=script&index=0&lang.ts":"_astro/PioMessageBox.astro_astro_type_script_index_0_lang.TQmmDYg5.js","/src/components/layout/PostPage.astro?astro&type=script&index=0&lang.ts":"_astro/PostPage.astro_astro_type_script_index_0_lang.DFO_5lkI.js","/src/components/features/SakuraEffect.astro?astro&type=script&index=0&lang.ts":"_astro/SakuraEffect.astro_astro_type_script_index_0_lang.CLswNgbx.js","@/components/controls/Search.svelte":"_astro/Search.Bo7IIZOl.js","@/components/misc/SharePoster.svelte":"_astro/SharePoster._4dFviUS.js","/src/components/widget/SidebarTOC.astro?astro&type=script&index=0&lang.ts":"_astro/SidebarTOC.astro_astro_type_script_index_0_lang.Ec2qYj_x.js","/src/components/widget/SiteInfo.astro?astro&type=script&index=0&lang.ts":"_astro/SiteInfo.astro_astro_type_script_index_0_lang.DE0tp96T.js","/src/components/studio/Studio.svelte":"_astro/Studio.D7zocscr.js","/src/components/features/TypewriterText.astro?astro&type=script&index=0&lang.ts":"_astro/TypewriterText.astro_astro_type_script_index_0_lang.48s5hllK.js","@/components/pages/vndb/VndbGrid.svelte":"_astro/VndbGrid.CT5Z-U2a.js","/src/components/features/WavesEffect.astro?astro&type=script&index=0&lang.ts":"_astro/WavesEffect.astro_astro_type_script_index_0_lang.DwU8s_Lh.js","/src/components/common/WidgetLayout.astro?astro&type=script&index=0&lang.ts":"_astro/WidgetLayout.astro_astro_type_script_index_0_lang._RcciAKu.js","/src/pages/[...page].astro?astro&type=script&index=0&lang.ts":"_astro/_...page_.astro_astro_type_script_index_0_lang.DMKzQkFo.js","/src/pages/posts/[...slug].astro?astro&type=script&index=0&lang.ts":"_astro/_...slug_.astro_astro_type_script_index_0_lang.BvR6r-On.js","/src/pages/atom.astro?astro&type=script&index=0&lang.ts":"_astro/atom.astro_astro_type_script_index_0_lang.L-JxQTNP.js","@astrojs/svelte/client.js":"_astro/client.CkmfxZjr.js","/src/pages/dynamic/comments.astro?astro&type=script&index=0&lang.ts":"_astro/comments.astro_astro_type_script_index_0_lang.CffrSACG.js","astro:scripts/page.js":"_astro/page.pbhG3d90.js","/src/pages/rss.astro?astro&type=script&index=0&lang.ts":"_astro/rss.astro_astro_type_script_index_0_lang.B8XizQsE.js","/src/components/studio/Comments.svelte":"_astro/Comments.0-LZz9jK.js","/src/components/studio/Editor.svelte":"_astro/Editor.DGJJz1fl.js","/src/components/studio/Friends.svelte":"_astro/Friends.DFAVbXRp.js","/src/components/studio/Media.svelte":"_astro/Media.2VYEg9q6.js","/src/components/studio/Posts.svelte":"_astro/Posts.CxEMx-KR.js","/src/components/studio/Settings.svelte":"_astro/Settings.BzpSriEa.js","/node_modules/.pnpm/@swup+astro@1.8.0/node_modules/@swup/astro/dist/client/Swup.js":"_astro/Swup.BLK6BtE9.js","/node_modules/.pnpm/@swup+astro@1.8.0/node_modules/@swup/astro/dist/client/SwupA11yPlugin.js":"_astro/SwupA11yPlugin.DpsXbjJp.js","/node_modules/.pnpm/@swup+astro@1.8.0/node_modules/@swup/astro/dist/client/SwupHeadPlugin.js":"_astro/SwupHeadPlugin.CJV9x5S0.js","/node_modules/.pnpm/@swup+astro@1.8.0/node_modules/@swup/astro/dist/client/SwupScriptsPlugin.js":"_astro/SwupScriptsPlugin.KOkp8JHL.js","/node_modules/.pnpm/qrcode@1.5.4/node_modules/qrcode/lib/browser.js":"_astro/browser.DfbC5k5s.js","/src/styles/fancybox-custom.css?url":"_astro/fancybox-custom.D6Mls718.js","/node_modules/.pnpm/@fancyapps+ui@6.1.15/node_modules/@fancyapps/ui/dist/fancybox/fancybox.css?url":"_astro/fancybox.CHkUVtgl.js","astro:scripts/before-hydration.js":""},"inlinedScripts":[["/src/components/layout/BrowserChrome.astro?astro&type=script&index=0&lang.ts","var o=document.createElement(\"canvas\");o.width=o.height=1;var e=o.getContext(\"2d\",{willReadFrequently:!0}),r=!1;function d(){r=!1;const n=document.querySelector('meta[name=\"theme-color\"]');if(!n||!e||!document.body)return;const t=document.createElement(\"span\");t.style.cssText=\"position:absolute;width:0;height:0;visibility:hidden;background-color:var(--page-bg)\",document.body.append(t);const u=getComputedStyle(t).backgroundColor;t.remove(),e.clearRect(0,0,1,1),e.fillStyle=u,e.fillRect(0,0,1,1);const[i,m,b]=e.getImageData(0,0,1,1).data,a=`#${[i,m,b].map(h=>h.toString(16).padStart(2,\"0\")).join(\"\")}`;n.content!==a&&(n.content=a);const s=document.documentElement.classList.contains(\"dark\")?\"dark\":\"light\";document.documentElement.style.colorScheme!==s&&(document.documentElement.style.colorScheme=s)}function c(){r||(r=!0,requestAnimationFrame(d))}var l=new MutationObserver(c);l.observe(document.documentElement,{attributes:!0,attributeFilter:[\"class\",\"style\"]});l.observe(document.body,{attributes:!0,attributeFilter:[\"class\"]});document.addEventListener(\"astro:page-load\",c);document.addEventListener(\"swup:contentReplaced\",c);d();"],["/src/components/common/CoverImage.astro?astro&type=script&index=0&lang.ts","function l(){document.querySelectorAll(\".cover-image-container\").forEach(t=>{if(t.hasAttribute(\"data-initialized\"))return;t.setAttribute(\"data-initialized\",\"true\");const e=t.querySelector(\"img[data-cover-img]\");if(!e)return;let r=[],a=1;const s=t.getAttribute(\"data-api-urls\");if(s)try{r=JSON.parse(s)}catch{}const i=()=>{t.setAttribute(\"data-loading\",\"false\"),e.style.opacity=\"1\";const o=t.querySelector(\".lqip-placeholder\");o&&o.classList.add(\"loaded\")},n=()=>{t.setAttribute(\"data-loading\",\"false\"),t.setAttribute(\"data-error\",\"true\")},d=()=>{e.dataset.remote===\"true\"&&(a<r.length?(e.addEventListener(\"load\",i,{once:!0}),e.addEventListener(\"error\",d,{once:!0}),e.src=r[a],a++):n())};e.complete?e.naturalWidth>0?i():d():(e.addEventListener(\"load\",i,{once:!0}),e.addEventListener(\"error\",d,{once:!0}))})}window.__coverImageInit||(window.__coverImageInit=!0,l(),document.addEventListener(\"astro:page-load\",l));"],["/src/components/layout/DropdownMenu.astro?astro&type=script&index=0&lang.ts","document.addEventListener(\"DOMContentLoaded\",function(){const c=document.querySelectorAll(\"[data-dropdown]\");c.forEach(e=>{const t=e.querySelector(\"[data-dropdown-trigger]\"),o=e.querySelector(\"[data-dropdown-menu]\"),n=e.querySelectorAll(\".dropdown-item\");!t||!o||(t.addEventListener(\"keydown\",function(r){r.key===\"Enter\"||r.key===\" \"?(r.preventDefault(),d(e,t,o)):r.key===\"ArrowDown\"?(r.preventDefault(),s(e,t,o),n.length>0&&n[0].focus()):r.key===\"Escape\"&&u(e,t,o)}),n.forEach((r,f)=>{r.addEventListener(\"keydown\",function(a){if(a.key===\"ArrowDown\"){a.preventDefault();const i=(f+1)%n.length;n[i].focus()}else if(a.key===\"ArrowUp\"){a.preventDefault();const i=(f-1+n.length)%n.length;n[i].focus()}else a.key===\"Escape\"&&(u(e,t,o),t.focus())})}))}),document.addEventListener(\"click\",function(e){c.forEach(t=>{if(!t.contains(e.target)){const o=t.querySelector(\"[data-dropdown-trigger]\"),n=t.querySelector(\"[data-dropdown-menu]\");o&&n&&u(t,o,n)}})})});function d(c,e,t){e.getAttribute(\"aria-expanded\")===\"true\"?u(c,e,t):s(c,e,t)}function s(c,e,t){e.setAttribute(\"aria-expanded\",\"true\")}function u(c,e,t){e.setAttribute(\"aria-expanded\",\"false\")}"],["/src/components/controls/FloatingControls.astro?astro&type=script&index=0&lang.ts","function s(){const e=document.querySelector(\"#floating-more-btn\");if(!e||e.dataset.initialized)return;e.dataset.initialized=\"true\";const a=e.parentElement,o=a.querySelector(\"#floating-music-panel\"),r=()=>window.FloatingTOC?.panel?.classList.contains(\"show\"),n=()=>{e.ariaExpanded===\"true\"&&(o?.matches(\":popover-open\")&&o.hidePopover(),r()&&window.toggleFloatingTOC(),e.ariaExpanded=\"false\")},i=()=>{const t=window.innerHeight*.35,d=window.scrollY>t||window.scrollY>8&&document.documentElement.scrollHeight<=window.innerHeight+t;e.toggleAttribute(\"data-visible\",d),d||n()};window.addEventListener(\"scroll\",i,{passive:!0}),window.addEventListener(\"resize\",i),window.addEventListener(\"pageshow\",i),i(),e.addEventListener(\"click\",()=>{e.ariaExpanded===\"true\"?n():e.ariaExpanded=\"true\"}),o?.addEventListener(\"beforetoggle\",t=>{t.newState===\"open\"&&r()&&window.toggleFloatingTOC()}),document.addEventListener(\"pointerdown\",t=>{a.contains(t.target)||n()}),document.addEventListener(\"keydown\",t=>{t.key!==\"Escape\"||e.ariaExpanded!==\"true\"||o?.matches(\":popover-open\")||(r()?(window.toggleFloatingTOC(),window.FloatingTOC.btn?.querySelector(\"button\")?.focus()):(n(),e.focus()))}),a.addEventListener(\"click\",t=>{t.target.closest(\"#back-to-top-btn, #back-to-comment-btn, #back-to-home-btn\")&&n()}),document.addEventListener(\"swup:contentReplaced\",n)}s();"],["/src/components/features/FontSetup.astro?astro&type=script&index=0&lang.ts","document.fonts&&typeof document.fonts.ready<\"u\"&&document.fonts.ready.then(()=>{document.dispatchEvent(new CustomEvent(\"fontsLoaded\"))}).catch(n=>{console.warn(\"Font loading failed:\",n)});"],["/src/components/features/GithubCardManager.astro?astro&type=script&index=0&lang.ts","function u(t){return Intl.NumberFormat(\"en-us\",{notation:\"compact\",maximumFractionDigits:1}).format(t).replaceAll(\" \",\"\")}var m=\"github-card:\",h=864e5,c=new Map,l=new Set;function g(t){return m+t.toLowerCase()}function p(t){try{const e=localStorage.getItem(g(t));if(!e)return null;const r=JSON.parse(e),n=r.data;return!n||typeof r.fetchedAt!=\"number\"||typeof n.stargazers_count!=\"number\"||typeof n.forks!=\"number\"||Date.now()-r.fetchedAt>=h?null:n}catch{return null}}function y(t,e){try{localStorage.setItem(g(t),JSON.stringify({data:e,fetchedAt:Date.now()}))}catch{}}async function w(t){const[e,r]=t.split(\"/\"),n=`https://api.github.com/repos/${encodeURIComponent(e)}/${encodeURIComponent(r)}`,o=await fetch(n,{referrerPolicy:\"no-referrer\",signal:AbortSignal.timeout(5e3)});if(!o.ok)throw new Error(`GitHub API returned ${o.status}`);return await o.json()}function f(t,e){const r=(o,a)=>{const s=t.querySelector(o);s&&(s.textContent=a)};r(\".gc-stars\",u(e.stargazers_count)),r(\".gc-forks\",u(e.forks)),r(\".gc-description\",e.description?.replace(/:[a-zA-Z0-9_]+:/g,\"\")||\"Description not set\"),r(\".gc-language\",e.language??\"Unavailable\"),r(\".gc-license\",e.license?.spdx_id||\"no-license\");const n=t.querySelector(\".gc-avatar\");if(n&&e.owner?.avatar_url){const o=e.owner.avatar_url;n.style.backgroundImage=`url(\"${o}${o.includes(\"?\")?\"&\":\"?\"}s=32\")`,n.style.backgroundColor=\"transparent\"}t.classList.remove(\"fetch-waiting\",\"fetch-error\")}function C(t,e){const r=p(e);if(r){f(t,r);return}const n=e.toLowerCase();if(l.has(n))return;let o=c.get(n);o||(o=w(e).then(a=>(y(e,a),a)).catch(a=>(console.warn(\"[GITHUB-CARD] Failed to load\",e,a),null)).finally(()=>{c.delete(n),l.add(n)}),c.set(n,o)),o.then(a=>{a?f(t,a):t.classList.add(\"fetch-error\")})}function i(){document.querySelectorAll(\".card-github[repo]\").forEach(t=>{const e=t.getAttribute(\"repo\");e&&C(t,e)})}function d(){i(),document.addEventListener(\"swup:content:replace\",()=>{requestAnimationFrame(i)}),document.addEventListener(\"password:decrypted\",()=>{requestAnimationFrame(i)})}document.readyState===\"loading\"?document.addEventListener(\"DOMContentLoaded\",d):d();"],["/src/components/layout/NavMenuPanel.astro?astro&type=script&index=0&lang.ts","document.addEventListener(\"DOMContentLoaded\",()=>{const t=document.querySelectorAll(\"[data-mobile-dropdown]\");t.forEach(e=>{const n=e.querySelector(\"[data-mobile-dropdown-trigger]\"),a=e.querySelector(\"[data-mobile-submenu]\");!n||!a||n.addEventListener(\"click\",o=>{o.preventDefault();const l=e.getAttribute(\"data-expanded\")===\"true\";t.forEach(i=>{i!==e&&r(i,!1)}),r(e,!l)})}),c()});document.addEventListener(\"astro:page-load\",c);document.addEventListener(\"swup:contentReplaced\",c);document.addEventListener(\"click\",t=>{const e=t.target;e instanceof Element&&e.closest(\".mobile-menu-scrim, .mobile-menu-close\")&&document.getElementById(\"nav-menu-panel\")?.classList.add(\"float-panel-closed\")});document.addEventListener(\"click\",t=>{const e=t.target;e instanceof Element&&e.closest(\".mobile-menu-drawer a[href]\")&&document.getElementById(\"nav-menu-panel\")?.classList.add(\"float-panel-closed\")});function c(){const t=location.pathname;document.querySelectorAll(\".mobile-menu-item[data-nav-href]\").forEach(e=>{const n=e.getAttribute(\"data-nav-href\");let a=!1;if(n)try{a=new URL(n,location.href).pathname===t}catch{a=!1}if(e.setAttribute(\"data-active\",a?\"true\":\"false\"),a){const o=e.closest(\"[data-mobile-dropdown]\");o&&r(o,!0)}})}function r(t,e){t.setAttribute(\"data-expanded\",e.toString()),t.querySelector(\"[data-mobile-dropdown-trigger]\")?.setAttribute(\"aria-expanded\",e.toString());const n=t.querySelector(\"[data-mobile-submenu]\");n instanceof HTMLElement&&(n.inert=!e,n.setAttribute(\"aria-hidden\",(!e).toString()))}"],["/src/components/layout/Navbar.astro?astro&type=script&index=0&lang.ts","function g(){let l=document.getElementById(\"display-settings-switch\");l&&(l.onclick=function(){let e=document.getElementById(\"display-setting\");e&&e.classList.toggle(\"float-panel-closed\")});let o=document.getElementById(\"nav-menu-switch\");o&&(o.onclick=function(){let e=document.getElementById(\"nav-menu-panel\");e&&e.classList.toggle(\"float-panel-closed\")});let c=document.getElementById(\"music-player-switch\");c&&(c.onclick=function(){let e=document.getElementById(\"music-nav-panel\");e&&e.classList.toggle(\"float-panel-closed\")});let t=document.getElementById(\"bg-player-toggle\");if(t){let e=function(i){var n=t.querySelector(\".bg-player-icon-play\"),a=t.querySelector(\".bg-player-icon-pause\");n&&a&&(n.classList.toggle(\"hidden\",i),a.classList.toggle(\"hidden\",!i));var s=t.getAttribute(\"data-i18n-play\")??\"\",r=t.getAttribute(\"data-i18n-pause\")??\"\",f=i?r:s;t.setAttribute(\"title\",f),t.setAttribute(\"aria-label\",f)},d=function(){e(document.documentElement.hasAttribute(\"data-bg-video-playing\"))};var w=e,p=d;t.onclick=function(){window.dispatchEvent(new CustomEvent(\"bg-player-toggle\"))},window.addEventListener(\"bg-player-state-change\",function(i){var n=i;e(n.detail&&n.detail.playing)}),window.addEventListener(\"wallpaperModeChange\",function(i){var n=i,a=n.detail&&n.detail.mode;t.style.display=a===\"none\"?\"none\":\"\"}),window.swup&&window.swup.hooks?window.swup.hooks.on(\"content:replace\",d):document.addEventListener(\"swup:enable\",function(){window.swup.hooks.on(\"content:replace\",d)})}let m=document.getElementById(\"scheme-switch\");m&&(m.onclick=function(){let e=document.getElementById(\"theme-mode-panel\");e&&e.classList.toggle(\"float-panel-closed\")}),document.addEventListener(\"click\",function(e){const d=[\"display-setting\",\"music-nav-panel\",\"theme-mode-panel\"],i=[\"display-settings-switch\",\"music-player-switch\",\"scheme-switch\"];d.forEach((n,a)=>{const s=document.getElementById(n),r=document.getElementById(i[a]);s&&r&&!s.classList.contains(\"float-panel-closed\")&&e.target instanceof Node&&!s.contains(e.target)&&!r.contains(e.target)&&s.classList.add(\"float-panel-closed\")})})}g();function u(){const l=document.getElementById(\"navbar\");if(!l||l.getAttribute(\"data-transparent-mode\")!==\"semifull\")return;window.semifullScrollHandler&&(window.removeEventListener(\"scroll\",window.semifullScrollHandler),window.semifullScrollHandler=void 0),l.classList.remove(\"scrolled\");let o=!1;function c(){if(document.documentElement.classList.contains(\"is-page-transitioning\")){document.documentElement.getAttribute(\"data-wallpaper-mode\")!==\"fullscreen\"&&l.classList.remove(\"scrolled\"),o=!1;return}(window.pageYOffset||document.documentElement.scrollTop)>50?l.classList.add(\"scrolled\"):l.classList.remove(\"scrolled\"),o=!1}function t(){o||(requestAnimationFrame(c),o=!0)}window.semifullScrollHandler&&window.removeEventListener(\"scroll\",window.semifullScrollHandler),window.semifullScrollHandler=t,window.addEventListener(\"scroll\",t,{passive:!0}),c()}window.initSemifullScrollDetection=u;document.readyState===\"loading\"?document.addEventListener(\"DOMContentLoaded\",u):u();"],["/src/components/layout/PostPage.astro?astro&type=script&index=0&lang.ts","function a(){const e=document.getElementById(\"post-list-container\");if(!e)return;const t=localStorage.getItem(\"postListLayout\"),o=e.getAttribute(\"data-default-layout\")||\"list\",r=e.getAttribute(\"data-mobile-default-layout\")||o,s=window.innerWidth<780?r:o;let n=t||s;window.innerWidth<380&&(n=\"grid\"),m(n)}function m(e){const t=document.getElementById(\"post-list-container\");if(!t)return;const o=t.classList.contains(\"grid-mode\"),r=t.classList.contains(\"list-mode\"),s=o?\"grid\":r?\"list\":null,n=t.getAttribute(\"data-masonry-enabled\")===\"true\",l=()=>{t.classList.remove(\"list-mode\",\"grid-mode\",\"post-grid-auto\"),e===\"grid\"?(t.classList.add(\"grid-mode\"),t.classList.remove(\"flex\",\"flex-col\"),n?(t.classList.remove(\"post-grid-auto\"),c()):(t.classList.add(\"post-grid-auto\"),f())):(t.classList.add(\"list-mode\"),t.classList.add(\"flex\",\"flex-col\",\"gap-4\",\"md:gap-4\"),t.classList.remove(\"post-grid-auto\"),f())};if(!s){l();return}if(s===e){e===\"grid\"&&n&&c();return}t.classList.add(\"layout-switching\"),setTimeout(()=>{l(),requestAnimationFrame(()=>{t.classList.remove(\"layout-switching\")})},200)}function f(){const e=document.getElementById(\"post-list-container\");e&&(e.style.height=\"\",e.style.position=\"\",e.style.display=\"\",e.querySelectorAll(\".post-card-item\").forEach(t=>{t.style.position=\"\",t.style.top=\"\",t.style.left=\"\",t.style.width=\"\"}))}function c(){const e=document.getElementById(\"post-list-container\");if(!e||e.getAttribute(\"data-masonry-enabled\")!==\"true\"||!e.classList.contains(\"grid-mode\"))return;const t=Array.from(e.querySelectorAll(\".post-card-item\"));if(t.length===0)return;const o=16,r=parseInt(e.getAttribute(\"data-column-width\")||\"280\");e.style.position=\"relative\",e.style.display=\"block\";const s=e.offsetWidth,n=Math.max(1,Math.floor((s+o)/(r+o))),l=(s-(n-1)*o)/n,d=new Array(n).fill(0);t.forEach(i=>{const u=d.indexOf(Math.min(...d));i.style.position=\"absolute\",i.style.width=`${l}px`,i.style.setProperty(\"height\",\"auto\",\"important\");const y=i.offsetHeight,p=d[u],g=u*(l+o);i.style.top=`${p}px`,i.style.left=`${g}px`,d[u]+=y+o}),e.style.height=`${Math.max(...d)}px`}if(!window.__postPageInit){window.__postPageInit=!0,document.addEventListener(\"DOMContentLoaded\",function(){setTimeout(a,50),document.querySelectorAll(\"#post-list-container img\").forEach(t=>{t.complete||t.addEventListener(\"load\",()=>{c()})})}),document.addEventListener(\"visibilitychange\",function(){document.hidden||setTimeout(a,100)}),window.addEventListener(\"layoutChange\",function(t){const o=t.detail.layout;document.getElementById(\"post-list-container\")&&m(o)});let e;window.addEventListener(\"resize\",function(){clearTimeout(e),e=setTimeout(function(){a()},250)}),document.addEventListener(\"astro:page-load\",function(){setTimeout(a,50),document.querySelectorAll(\"#post-list-container img\").forEach(t=>{t.complete||t.addEventListener(\"load\",()=>{c()})})}),document.addEventListener(\"astro:after-swap\",function(){setTimeout(a,50)}),setTimeout(a,0)}"],["/src/components/widget/SiteInfo.astro?astro&type=script&index=0&lang.ts","var c=class extends HTMLElement{constructor(){super();const s=this.querySelector(\".site-info-toggle-btn\"),o=this.querySelector(\".site-info-detail\"),e=this.querySelector(\".site-info-toggle-text\"),n=this.querySelector(\".site-info-toggle-icon\");if(!s||!o||!e)return;const l=this.dataset.expandText||\"展开构建信息\",i=this.dataset.collapseText||\"收起构建信息\";let t=!1;e.textContent=l,s.addEventListener(\"click\",()=>{t=!t,o.classList.toggle(\"collapsed\",!t),e.textContent=t?i:l,n?.classList.toggle(\"rotate-180\",t)})}};customElements.get(\"site-info-collapse\")||customElements.define(\"site-info-collapse\",c);"],["/src/components/features/TypewriterText.astro?astro&type=script&index=0&lang.ts","var r=class{element;texts;currentTextIndex=0;speed;deleteSpeed;pauseTime;currentIndex=0;isDeleting=!1;timeoutId=null;constructor(t){this.element=t;const e=t.dataset.text||\"\";try{const i=JSON.parse(e);this.texts=Array.isArray(i)?i:[e]}catch{this.texts=[e]}this.speed=parseInt(t.dataset.speed||\"100\"),this.deleteSpeed=parseInt(t.dataset.deleteSpeed||\"50\"),this.pauseTime=parseInt(t.dataset.pauseTime||\"2000\"),this.texts.length>1&&!this.isTypewriterEnabled()?this.showRandomText():this.start()}isTypewriterEnabled(){return this.element.dataset.speed!==void 0||this.element.dataset.deleteSpeed!==void 0||this.element.dataset.pauseTime!==void 0}showRandomText(){const t=Math.floor(Math.random()*this.texts.length);this.element.textContent=this.texts[t]}start(){this.texts.length!==0&&this.type()}getCurrentText(){return this.texts[this.currentTextIndex]||\"\"}type(){const t=this.getCurrentText(),e=this.segmentText(t);this.isDeleting?this.currentIndex>0?(this.currentIndex--,this.element.textContent=e.slice(0,this.currentIndex).join(\"\"),this.timeoutId=window.setTimeout(()=>this.type(),this.deleteSpeed)):(this.isDeleting=!1,this.currentTextIndex=(this.currentTextIndex+1)%this.texts.length,this.timeoutId=window.setTimeout(()=>this.type(),this.speed)):this.currentIndex<e.length?(this.currentIndex++,this.element.textContent=e.slice(0,this.currentIndex).join(\"\"),this.timeoutId=window.setTimeout(()=>this.type(),this.speed)):this.texts.length>1&&(this.isDeleting=!0,this.timeoutId=window.setTimeout(()=>this.type(),this.pauseTime))}destroy(){this.timeoutId&&clearTimeout(this.timeoutId)}segmentText(t){const e=new Intl.Segmenter(void 0,{granularity:\"grapheme\"});return Array.from(e.segment(t),i=>i.segment)}};function n(){document.querySelectorAll(\".typewriter\").forEach(t=>{const e=t;e.__typewriterInstance&&e.__typewriterInstance.destroy(),e.textContent=\"\",e.__typewriterInstance=new r(e)})}function s(){n(),setTimeout(n,220)}window.__typewriterTextInit||(window.__typewriterTextInit=!0,document.readyState===\"loading\"?document.addEventListener(\"DOMContentLoaded\",s):s(),document.addEventListener(\"swup:contentReplaced\",s),document.addEventListener(\"swup:content:replace\",s),document.addEventListener(\"swup:page:view\",s),typeof window<\"u\"&&window.swup?.hooks&&(window.swup.hooks.on(\"content:replace\",s),window.swup.hooks.on(\"page:view\",s)));"],["/src/components/common/WidgetLayout.astro?astro&type=script&index=0&lang.ts","var c=class extends HTMLElement{constructor(){if(super(),this.dataset.isCollapsed!==\"true\")return;this.dataset.expanded=\"false\";const n=this.dataset.id,t=this.querySelector(\".expand-btn button\"),o=this.querySelector(`#${n}`);if(!t||!o)return;const a=t.querySelector(\".toggle-text\"),l=t.querySelector(\".toggle-icon-more\"),i=t.querySelector(\".toggle-icon-less\"),r=e=>{const s=e?t.dataset.showLess||\"\":t.dataset.showMore||\"\";t.dataset.expanded=String(e),this.dataset.expanded=String(e),t.title=s,t.setAttribute(\"aria-label\",s),a&&(a.textContent=s),l?.classList.toggle(\"hidden\",e),i?.classList.toggle(\"hidden\",!e)};t.addEventListener(\"click\",()=>{const e=t.dataset.expanded===\"true\";o.classList.toggle(\"collapsed\",e),r(!e)})}};customElements.get(\"widget-layout\")||customElements.define(\"widget-layout\",c);"],["/src/pages/[...page].astro?astro&type=script&index=0&lang.ts","document.addEventListener(\"DOMContentLoaded\",function(){{const e=d();document.body.classList.add(`device-${e}`);let t;window.addEventListener(\"resize\",function(){clearTimeout(t),t=setTimeout(function(){const n=d(),i=document.body.className.match(/device-(mobile|tablet|desktop)/)?.[1];i!==n&&(document.body.classList.remove(`device-${i}`),document.body.classList.add(`device-${n}`))},250)})}});function d(){if(typeof window>\"u\")return\"desktop\";const e=window.innerWidth;return e<768?\"mobile\":e<1024?\"tablet\":\"desktop\"}"],["/src/pages/posts/[...slug].astro?astro&type=script&index=0&lang.ts","var e=document.getElementById(\"outdated-card\"),n=e?.dataset.date;if(e&&n){const o=new Date(n),a=Math.floor((Date.now()-o.getTime())/864e5);if(a>=Number(e.dataset.threshold)&&(e.classList.remove(\"hidden\"),a>=1)){const t=document.getElementById(\"days-ago-text\");t&&t.dataset.template&&(t.textContent=`，${t.dataset.template.replace(\"{days}\",a.toString())}`);const d=document.getElementById(\"outdated-warning\");d&&d.classList.remove(\"hidden\")}}"],["/src/pages/atom.astro?astro&type=script&index=0&lang.ts","function o(){const e=document.getElementById(\"copy-atom-btn\");if(!e)return;const r=e.cloneNode(!0);e.parentNode?.replaceChild(r,e),r.addEventListener(\"click\",async function(a){const t=a.currentTarget,i=t.getAttribute(\"data-url\");if(i)try{await navigator.clipboard.writeText(i);const n=t.textContent;t.textContent=t.getAttribute(\"data-copied-text\")||\"\",t.style.backgroundColor=\"var(--success-color, #10b981)\",setTimeout(()=>{t.textContent=n,t.style.backgroundColor=\"\"},2e3)}catch(n){console.error(\"Copy failed:\",n);const c=t.textContent;t.textContent=t.getAttribute(\"data-failed-text\")||\"\",setTimeout(()=>{t.textContent=c},2e3)}})}document.readyState===\"loading\"?document.addEventListener(\"DOMContentLoaded\",o):setTimeout(o,0);typeof window<\"u\"&&window.swup&&window.swup.hooks.on(\"content:replace\",()=>{setTimeout(o,100)});"],["/src/pages/dynamic/comments.astro?astro&type=script&index=0&lang.ts","window.addEventListener(\"message\",e=>{e.origin!==window.location.origin||e.data?.type!==\"dynamic-comment-theme\"||(document.documentElement.classList.toggle(\"dark\",!!e.data.dark),document.documentElement.dataset.theme=e.data.dark?\"dark\":\"light\")});var t=()=>{window.parent.postMessage({type:\"dynamic-comment-height\",height:document.documentElement.scrollHeight},window.location.origin)};new ResizeObserver(t).observe(document.body);window.addEventListener(\"load\",t);"],["/src/pages/rss.astro?astro&type=script&index=0&lang.ts","function o(){const e=document.getElementById(\"copy-rss-btn\");if(!e)return;const r=e.cloneNode(!0);e.parentNode?.replaceChild(r,e),r.addEventListener(\"click\",async function(c){const t=c.currentTarget,i=t.getAttribute(\"data-url\");if(i)try{await navigator.clipboard.writeText(i);const n=t.textContent;t.textContent=t.getAttribute(\"data-copied-text\")||\"\",t.style.backgroundColor=\"var(--success-color, #10b981)\",setTimeout(()=>{t.textContent=n,t.style.backgroundColor=\"\"},2e3)}catch(n){console.error(\"Copy failed:\",n);const a=t.textContent;t.textContent=t.getAttribute(\"data-failed-text\")||\"\",setTimeout(()=>{t.textContent=a},2e3)}})}document.readyState===\"loading\"?document.addEventListener(\"DOMContentLoaded\",o):setTimeout(o,0);typeof window<\"u\"&&window.swup&&window.swup.hooks.on(\"content:replace\",()=>{setTimeout(o,100)});"]],"assets":["/CNAME","/_astro/Admin.4jux1-mv.css","/_astro/AdvancedSearch.C_8MEDKA.js","/_astro/Background.BIV6Kxwh.webp","/_astro/BangumiGrid.Cwscsse3.js","/_astro/BilibiliGrid.BX-Ksl71.js","/_astro/CardPicker.BMcWirA-.js","/_astro/CardPicker.Cgpl_F1u.css","/_astro/CategoryBar.astro_astro_type_script_index_0_lang.CE6LZULu.js","/_astro/ClientPagination.CoCdnZ5_.js","/_astro/CodeGroupManager.astro_astro_type_script_index_0_lang.CQhQCCDm.js","/_astro/Comments.0-LZz9jK.js","/_astro/Countries.BMq4sOuN.bin","/_astro/DefaultFont_CN.CANKrYYV.woff2","/_astro/DisplaySettingsIntegrated.EPLDg3lY.js","/_astro/DynamicFeed.BcNA2BoL.js","/_astro/DynamicSidebar.DeW6xAeR.js","/_astro/Editor.DGJJz1fl.js","/_astro/Editor.DdIhrMw7.css","/_astro/EditorPreview.CraDpzkf.js","/_astro/FancyboxManager.astro_astro_type_script_index_0_lang.BXA6qcau.js","/_astro/FloatingTOC.astro_astro_type_script_index_0_lang.BuLajGpX.js","/_astro/FriendDialog.DxuFmDUq.js","/_astro/FriendDialog.xsAF_FEd.css","/_astro/Friends.DFAVbXRp.js","/_astro/Friends.DiUWlEYq.css","/_astro/GridSkeleton.DD0ko1aB.js","/_astro/Hikari-64x64.CRjIIugQ.webp","/_astro/Icon.DXhnER6A.js","/_astro/ImmersiveReading.astro_astro_type_script_index_0_lang.76j_dECB.js","/_astro/KaTeX_AMS-Regular.BQhdFMY1.woff2","/_astro/KaTeX_AMS-Regular.DMm9YOAa.woff","/_astro/KaTeX_AMS-Regular.DRggAlZN.ttf","/_astro/KaTeX_Caligraphic-Bold.ATXxdsX0.ttf","/_astro/KaTeX_Caligraphic-Bold.BEiXGLvX.woff","/_astro/KaTeX_Caligraphic-Bold.Dq_IR9rO.woff2","/_astro/KaTeX_Caligraphic-Regular.CTRA-rTL.woff","/_astro/KaTeX_Caligraphic-Regular.Di6jR-x-.woff2","/_astro/KaTeX_Caligraphic-Regular.wX97UBjC.ttf","/_astro/KaTeX_Fraktur-Bold.BdnERNNW.ttf","/_astro/KaTeX_Fraktur-Bold.BsDP51OF.woff","/_astro/KaTeX_Fraktur-Bold.CL6g_b3V.woff2","/_astro/KaTeX_Fraktur-Regular.CB_wures.ttf","/_astro/KaTeX_Fraktur-Regular.CTYiF6lA.woff2","/_astro/KaTeX_Fraktur-Regular.Dxdc4cR9.woff","/_astro/KaTeX_Main-Bold.Cx986IdX.woff2","/_astro/KaTeX_Main-Bold.Jm3AIy58.woff","/_astro/KaTeX_Main-Bold.waoOVXN0.ttf","/_astro/KaTeX_Main-BoldItalic.DxDJ3AOS.woff2","/_astro/KaTeX_Main-BoldItalic.DzxPMmG6.ttf","/_astro/KaTeX_Main-BoldItalic.SpSLRI95.woff","/_astro/KaTeX_Main-Italic.3WenGoN9.ttf","/_astro/KaTeX_Main-Italic.BMLOBm91.woff","/_astro/KaTeX_Main-Italic.NWA7e6Wa.woff2","/_astro/KaTeX_Main-Regular.B22Nviop.woff2","/_astro/KaTeX_Main-Regular.Dr94JaBh.woff","/_astro/KaTeX_Main-Regular.ypZvNtVU.ttf","/_astro/KaTeX_Math-BoldItalic.B3XSjfu4.ttf","/_astro/KaTeX_Math-BoldItalic.CZnvNsCZ.woff2","/_astro/KaTeX_Math-BoldItalic.iY-2wyZ7.woff","/_astro/KaTeX_Math-Italic.DA0__PXp.woff","/_astro/KaTeX_Math-Italic.flOr_0UB.ttf","/_astro/KaTeX_Math-Italic.t53AETM-.woff2","/_astro/KaTeX_SansSerif-Bold.CFMepnvq.ttf","/_astro/KaTeX_SansSerif-Bold.D1sUS0GD.woff2","/_astro/KaTeX_SansSerif-Bold.DbIhKOiC.woff","/_astro/KaTeX_SansSerif-Italic.C3H0VqGB.woff2","/_astro/KaTeX_SansSerif-Italic.DN2j7dab.woff","/_astro/KaTeX_SansSerif-Italic.YYjJ1zSn.ttf","/_astro/KaTeX_SansSerif-Regular.BNo7hRIc.ttf","/_astro/KaTeX_SansSerif-Regular.CS6fqUqJ.woff","/_astro/KaTeX_SansSerif-Regular.DDBCnlJ7.woff2","/_astro/KaTeX_Script-Regular.C5JkGWo-.ttf","/_astro/KaTeX_Script-Regular.D3wIWfF6.woff2","/_astro/KaTeX_Script-Regular.D5yQViql.woff","/_astro/KaTeX_Size1-Regular.C195tn64.woff","/_astro/KaTeX_Size1-Regular.Dbsnue_I.ttf","/_astro/KaTeX_Size1-Regular.mCD8mA8B.woff2","/_astro/KaTeX_Size2-Regular.B7gKUWhC.ttf","/_astro/KaTeX_Size2-Regular.Dy4dx90m.woff2","/_astro/KaTeX_Size2-Regular.oD1tc_U0.woff","/_astro/KaTeX_Size3-Regular.CTq5MqoE.woff","/_astro/KaTeX_Size3-Regular.DgpXs0kz.ttf","/_astro/KaTeX_Size4-Regular.BF-4gkZK.woff","/_astro/KaTeX_Size4-Regular.DWFBv043.ttf","/_astro/KaTeX_Size4-Regular.Dl5lxZxV.woff2","/_astro/KaTeX_Typewriter-Regular.C0xS9mPB.woff","/_astro/KaTeX_Typewriter-Regular.CO6r4hn1.woff2","/_astro/KaTeX_Typewriter-Regular.D3Ib7_Hf.ttf","/_astro/Layout.D-sHNYif.css","/_astro/Layout.astro_astro_type_script_index_0_lang.nkjRpsHq.js","/_astro/LightDarkSwitch.CWJ1QHAs.js","/_astro/Live2DWidget.astro_astro_type_script_index_0_lang.2DdQUgm4.js","/_astro/LocalComments.IQJQD_Hf.js","/_astro/MainGridLayout.BI6TYUk4.css","/_astro/MainGridLayout.Cm5hkYwH.css","/_astro/MalGrid.Cunys228.js","/_astro/Markdown.mVuac0_p.css","/_astro/Media.2VYEg9q6.js","/_astro/Media.BUXVRXFv.css","/_astro/PageJump.DUd7PKTu.js","/_astro/PioMessageBox.astro_astro_type_script_index_0_lang.TQmmDYg5.js","/_astro/Posts.CxEMx-KR.js","/_astro/Preview.DocSjUIm.css","/_astro/SakuraEffect.astro_astro_type_script_index_0_lang.CLswNgbx.js","/_astro/Search.Bo7IIZOl.js","/_astro/Settings.BzpSriEa.js","/_astro/Settings.J2sivLnK.css","/_astro/SharePoster._4dFviUS.js","/_astro/SidebarTOC.astro_astro_type_script_index_0_lang.Ec2qYj_x.js","/_astro/Studio.D7zocscr.js","/_astro/Studio.Dce7lOI7.css","/_astro/Swup.BLK6BtE9.js","/_astro/Swup.modern.CjtNEaz8.js","/_astro/SwupA11yPlugin.DpsXbjJp.js","/_astro/SwupHeadPlugin.CJV9x5S0.js","/_astro/SwupScriptsPlugin.KOkp8JHL.js","/_astro/TabNav.CkaQkKZ-.js","/_astro/Tairitsu-64x64.CUPuglt0.webp","/_astro/Terrain.lYLifRpH.bin","/_astro/VndbGrid.CT5Z-U2a.js","/_astro/WavesEffect.astro_astro_type_script_index_0_lang.DwU8s_Lh.js","/_astro/_..BM1qjfy0.css","/_astro/_..D4CU7hpN.css","/_astro/adventurebook_icon.CWb4O4V4.png","/_astro/archive-desk.DKExq6jK.js","/_astro/archive-desk.jBm9wcXS.css","/_astro/arrow-up-right.BjByA0OS.js","/_astro/avatar.O5ouQutR.webp","/_astro/bg_common_r2_p2_02.wHYGw4M_.png","/_astro/bg_common_shadow_r10_p2_02.C3htb0G8.png","/_astro/bg_common_shadow_r31_p2.DjsVcwtT.png","/_astro/bg_common_shadow_r32_p2.CK_aXR6h.png","/_astro/bg_common_shadow_r4_p2.CByy9d5R.png","/_astro/bg_loading_default_1.B8QFlzV4.webp","/_astro/bg_loading_default_1_bg.ByyiO_VF.png","/_astro/bg_loading_map01_lv001_1.C_HbRgzJ.webp","/_astro/bg_loading_map01_lv001_1_bg.DS6Mwh4r.png","/_astro/bg_mission_select_cell.Coh80fbk.webp","/_astro/bg_potential_photo.FhhgZDrE.png","/_astro/bg_roundbtnlv3.DqGQL-8D.png","/_astro/bg_setting_dropdown.BFFH-wKp.png","/_astro/bg_wiki_equip_btn_select.Bu5L01o3.png","/_astro/browser.DfbC5k5s.js","/_astro/btn_common_return.8oD5V53L.png","/_astro/btn_hubdata.BaG7Qqef.png","/_astro/btn_racingdungeonentry_arrow.n9dNVPiP.png","/_astro/btn_techtree.BRR87Rmr.png","/_astro/button_bg01.DeVyZiwZ.png","/_astro/c-DkPAjL1x.js","/_astro/cancel.C_Rc8fZe.mp3","/_astro/card.oOyyyMZe.png","/_astro/check.DMbVqTYX.js","/_astro/checkin_icon.BkYEynlX.png","/_astro/client.C0Thnney.js","/_astro/client.CkmfxZjr.js","/_astro/close.Beu7LS0v.mp3","/_astro/close_btn_bg.BpFdvq9u.png","/_astro/close_btn_bg_shadeless.zEQITURF.png","/_astro/common.BLY6rNoY.mp3","/_astro/common_head_border_line.1KCTrfhn.png","/_astro/common_head_shadow_bg.D9Ee0R36.png","/_astro/config.9FbPSkuj.js","/_astro/confirm.DXI3W95t.mp3","/_astro/console-sc.BxCj8Yhb.woff2","/_astro/constants.nYGooqd0.js","/_astro/cs_loading_icon.DYE76nWs.png","/_astro/css-GTKj1jzX.js","/_astro/d1.C5ugANLj.webp","/_astro/d2.BOlVAzqW.webp","/_astro/d3.BMK0d4uR.webp","/_astro/d4.CLMFiceF.webp","/_astro/d5.Cb1bF5AE.webp","/_astro/d6.CL5_1aj7.webp","/_astro/deco_04.HqzLZV9R.png","/_astro/deco_adventure_halo_arrow.Bs40MiDz.png","/_astro/deco_assembly07._EfIMb5V.png","/_astro/deco_botton_ring.BATCOmZj.png","/_astro/deco_btn01.niwnssIr.png","/_astro/deco_btn02.BesFRqIY.png","/_astro/deco_btn_contour_lines.BxBB0GSs.png","/_astro/deco_btnline.C3KKEyVP.png","/_astro/deco_common_logo.DRX6q2XK.webp","/_astro/deco_common_logo_bg.BxQ4KFGg.png","/_astro/deco_friend_card_head_01.CuuT0PEX.png","/_astro/deco_friend_card_head_02.0zJcILDY.png","/_astro/deco_friend_cell_quotation_mark.DLafXkSp.webp","/_astro/deco_friend_char_border.BSBeYEcQ.webp","/_astro/deco_friend_char_point.CRnsxw5I.webp","/_astro/deco_friend_list_no_users_line.BKSOWCrj.webp","/_astro/deco_hub_img_07.BXXe90ml.png","/_astro/deco_inring01_1.BaHeGXmx.png","/_astro/deco_loading_txtlo.Zb6JEkEz.png","/_astro/deco_mail_barcode_icon.B4D1Y-mg.png","/_astro/deco_mail_texture12.DFPPYLzE.png","/_astro/deco_mail_texture14.DFj0X5U3.png","/_astro/deco_mail_texture16_1.DUCR0X2D.png","/_astro/deco_mail_texture17.CZlETAtr.png","/_astro/deco_mail_texture18.CF_gpn3A.png","/_astro/deco_mail_texture_comma.pMAaKbIU.png","/_astro/deco_mission_bg_dot.D3tC5ek2.webp","/_astro/deco_mission_end.BIzjoRjT.png","/_astro/deco_play_head.Bq1Xn2ik.png","/_astro/deco_play_right.D3sEzVJ2.png","/_astro/deco_play_right_shadow.CxyYvWIt.png","/_astro/deco_potential_flip.BDm6odHr.png","/_astro/deco_settings_bg_contour.Ba64QXfy.png","/_astro/deco_settings_mask_texture.BzROe9-U.png","/_astro/deco_settings_texture.CJtFS4eu.png","/_astro/deco_settings_texture02.CPCYq-QQ.png","/_astro/deco_wiki_8.JDN9SJhT.png","/_astro/deco_wiki_bg01.DXvzREPC.png","/_astro/deco_wiki_bg04_ring.NjxpNnG9.png","/_astro/deco_wiki_bg06.DeRcjwMY.png","/_astro/deco_wiki_bg07_logo.D-bYc6Zt.png","/_astro/deco_wiki_bg09_map.DgMgcNa_.png","/_astro/deco_wiki_bg_6.Bs3tAEbW.png","/_astro/deco_wiki_group_17.D9YLQ6oY.png","/_astro/deco_wiki_icon_6.BgPGwdXU.png","/_astro/deco_wiki_left_bg.CgvDecPg.png","/_astro/diff-Cf1lj8lb.js","/_astro/disclose-version.BjsKUpTQ.js","/_astro/dist.3ExP1O-i.js","/_astro/dockerfile-BHZjqrFT.js","/_astro/dropdown-close.BLSzwGmV.mp3","/_astro/dropdown-open.BGa_zGW9.mp3","/_astro/ec.r81gv.css","/_astro/ec.xb3ii.js","/_astro/editor-diagram-worker-ChZxV-S_.js","/_astro/editor-plantuml-worker-RyTQ0LB4.js","/_astro/editor-worker-BEH-qgbU.js","/_astro/effectsConfig.Dh3vyE9Y.js","/_astro/emoji-DbBIMi6j.js","/_astro/emoji_u1f416.D-VtiHQZ.svg","/_astro/ending.C5Q9CTwz.ogg","/_astro/ending.DNPYkTit.mp3","/_astro/endminf-hd.Dn_I2hpL.webp","/_astro/endminf-sd.Cl661yGy.webp","/_astro/endminf-still.C0iErtmZ.webp","/_astro/endminf.5tDpZYVf.png","/_astro/enter.CEiSXc6q.mp3","/_astro/expand.CLA3o7Nv.js","/_astro/expressive-code.DHMwLEk0.css","/_astro/eye.CP6-9n4d.js","/_astro/failed-covers.D5C0X2M9.js","/_astro/fancybox-custom.D6Mls718.js","/_astro/fancybox-custom.o4NXtsHZ.css","/_astro/fancybox.CHkUVtgl.js","/_astro/fancybox.y3Ble-Pa.css","/_astro/file-text._Vti_4yT.js","/_astro/floating-panel-utils.CqgShuCk.js","/_astro/fonts/038e364315f7f14a.woff2","/_astro/fonts/17027c618d0af0e0.woff2","/_astro/fonts/2ff4a10a02ad9e8b.otf","/_astro/fonts/58d916e4ff5338b5.woff2","/_astro/fonts/7324202818e6e4a9.woff2","/_astro/fonts/8e0be415e0916673.otf","/_astro/fonts/a975c6f490d1b446.woff2","/_astro/fonts/b23d2187612e981b.otf","/_astro/fonts/d4a06464b19d1f04.otf","/_astro/fonts/e05a8b6c52fad524.woff2","/_astro/fonts/e3032b479e711559.woff2","/_astro/fonts/e87bfb076f1ad36a.woff2","/_astro/friend_tab_friend_add_icon.CuLXZy6F.webp","/_astro/friend_tab_friend_list_icon.ir8atG02.webp","/_astro/go-MkmM2Dvs.js","/_astro/grain.LVwAHVpV.svg","/_astro/grid-layout-utils.TeV2-O_u.js","/_astro/hard-drive.lopEcWAm.js","/_astro/icon_Potential_switch.CI_zUobk.png","/_astro/icon_equipmake.CfOOg93n.png","/_astro/icon_friend_add_friend.BHWciUAa.webp","/_astro/icon_friend_list_no_users.n7ryqAyp.webp","/_astro/icon_friend_paste_btn.Du6IdtpE.webp","/_astro/icon_friend_title_number.CTqqVhB-.webp","/_astro/icon_right.DmF03FSd.png","/_astro/icon_settings_account.CJNPH790.png","/_astro/icon_settings_controller.BNZ9TCa5.png","/_astro/icon_settings_video.ClzgEpNB.png","/_astro/icon_suffix_cancel.DKlSrgWt.png","/_astro/icon_suffix_confirm.BGrPQCsd.png","/_astro/icon_suffix_confirm.Da_atV4Z.png","/_astro/icon_suffix_interactive.DkY6K-EC.png","/_astro/icon_user_avatar_frame_endfield_1.BLeezGLj.png","/_astro/image-1.CYiJ14-J.webp","/_astro/image-2.BqNCs8Ql.webp","/_astro/image-3.doSpa2zF.webp","/_astro/image.C8ANHEAb.webp","/_astro/image.t4apOuBR.js","/_astro/index-client.Qduk597H.js","/_astro/index.DQ7pDkUf.css","/_astro/index.modern.DGWg1a9q.js","/_astro/ini-B9Tu63wn.js","/_astro/intro.DqkX3OV4.mp3","/_astro/intro.O1_0-0Ku.ogg","/_astro/item_ap.2ReHT5LA.png","/_astro/java-Ddg1EzrB.js","/_astro/javascript-ByPz9kE2.js","/_astro/json-56wd4ukE.js","/_astro/katex-CKvMvclx.js","/_astro/legacy.BaVVhIcA.js","/_astro/login-audio.58by6F6e.js","/_astro/login_btn_exit.BW4wxrRb.png","/_astro/login_btn_logout.BcfEeIQu.png","/_astro/login_btn_notice.Dv7PsyuG.png","/_astro/login_btn_qr.C39YhiNO.png","/_astro/login_btn_repair.DASBwxrX.png","/_astro/login_btn_setting.D1uyph2w.png","/_astro/login_btn_start.CRcTjX7I.png","/_astro/login_btn_user.Kyb5vnmf.png","/_astro/login_cross_deco.CnUeARH1.png","/_astro/login_cross_deco01.DGn0to7j.png","/_astro/login_deco.DgM2UhPl.png","/_astro/login_deco_glitch01.C2sF1Qsv.png","/_astro/login_deco_glitch02.Blbfzm24.png","/_astro/login_deco_glitch03.CdmndNSF.png","/_astro/login_deco_glitch05._H5qDjBM.png","/_astro/login_deco_glitch06.CbcgZGyF.png","/_astro/login_deco_glitch08.ClXkjtHs.png","/_astro/login_deco_glitch10.CPP2_7p7.png","/_astro/login_deco_glitch12.Chz3Klpi.png","/_astro/login_deco_line.Dz8o887d.png","/_astro/login_deco_line01.CBT7sYsc.png","/_astro/login_loading_icon.DCbCNka1.png","/_astro/login_logo01.2azRrr_4.png","/_astro/login_serverbtn_icon.DJMT4OQv.png","/_astro/login_studio_logocn.NrGXeOVr.png","/_astro/login_test_deco.C0212OFN.png","/_astro/login_test_deco01.1peIGtGj.png","/_astro/loging_popup_bg_deco02.DgA3ar7V.png","/_astro/loging_popup_bg_deco03.CYH-h6oS.png","/_astro/loging_popup_btn_icon.C6r_lTZj.png","/_astro/loging_popup_btn_icon01.Z2KgC7zt.png","/_astro/m1.BWsfm6tA.webp","/_astro/m2.Dzh3p6fs.webp","/_astro/m3.BRiWxhSY.webp","/_astro/m4.BVbwteRK.webp","/_astro/m5.D0GuQlRT.webp","/_astro/m6.BKJsjtRx.webp","/_astro/m7.pkYiK-8d.webp","/_astro/mail_icon02.DULIu1DM.png","/_astro/mail_icon05.DGXMsAfl.png","/_astro/mail_tab_icon_mail.CvCka02H.png","/_astro/map_icon.DM5434Tm.png","/_astro/media-types.CKSgWBrP.js","/_astro/memos-adapter.CKSa-iAX.js","/_astro/merman_wasm-jzJD2hwZ.js","/_astro/merman_wasm_bg-BPv_4W-8.wasm","/_astro/mhchem-BHfaRJ49.js","/_astro/mission_icon.DFydMRPu.png","/_astro/nginx-BRoaNm-C.js","/_astro/page.pbhG3d90.js","/_astro/page.pbhG3d90.js","/_astro/pc_tab_bg.9bkxUrrZ.png","/_astro/pencil.DsGUuuE7.js","/_astro/popup-close.aWK74W9E.mp3","/_astro/popup-open.CcJMUbE0.mp3","/_astro/potential_picture_deco1.Bmtwyzme.png","/_astro/potential_picture_deco2.BRUOoy4L.png","/_astro/powershell-B_4n2cXi.js","/_astro/preload-helper.CK3G7Yj8.js","/_astro/preview-code-Uqxp2_88.js","/_astro/python-CameUbuh.js","/_astro/quit_icon.DswMeM4j.png","/_astro/quit_icon_bg.C3kxG-E4.png","/_astro/refresh-cw.BAMLMzml.js","/_astro/rehype-katex-DiTR_REo.js","/_astro/rightbutton_bg01.CORvab38.png","/_astro/rightbutton_bg02.CEk0qgfP.png","/_astro/rightbutton_bg03.BPLuVsqk.png","/_astro/rightbutton_bg04.CQp5e5ji.png","/_astro/rolldown-runtime.hkqqN4Xu.js","/_astro/rossi-hd.BTCFEA_x.webp","/_astro/rossi-sd.BF-aZ982.webp","/_astro/rossi-still.iYGt1Pnj.webp","/_astro/rossi.DfouJTSP.png","/_astro/rotate-ccw.qAWJ2Kc2.js","/_astro/rust-DLvMFbZK.js","/_astro/sakura.worker-BwcDdIhw.js","/_astro/search.eg93ano6.js","/_astro/setting-utils.BWGO0oTu.js","/_astro/shield-alert.DqVMi-Ew.js","/_astro/si-hd.CAU-H0oT.webp","/_astro/si-sd.DYh5ex9j.webp","/_astro/si-still.q2d0z6zA.webp","/_astro/si.DEhLhTVx.png","/_astro/sns_icon.B1C4g9d2.png","/_astro/social.Z4qnBymU.js","/_astro/sql-F5_apH8e.js","/_astro/stand.y5mzJ2E9.webp","/_astro/storage_icon.BUuPNzJd.png","/_astro/tab_slc_pc_03.qPIT0x5l.png","/_astro/theme.B2w5fYXx.ogg","/_astro/theme.Dc84jzFX.mp3","/_astro/toc-utils.JkCE1DNS.js","/_astro/transition.B-G2o0CU.ogg","/_astro/transition.W-wbh-20.mp3","/_astro/translation.rqDewzjQ.js","/_astro/trash-2.Cmd5u6Ho.js","/_astro/typescript-BCjLqAhh.js","/_astro/typhos-hd.D1VNyKLj.webp","/_astro/typhos-sd.X4wDIcLg.webp","/_astro/typhos-still.yZDNtXm5.webp","/_astro/typhos.pYBFH9HA.png","/_astro/ui_main_loop_bg.DI0VUBJE.png","/_astro/ui_main_menu_banner_bloom.C24q1eFa.png","/_astro/ui_main_menu_bg.CbgXd-QY.png","/_astro/ui_main_menu_friend_btn.Dt0vJQi9.png","/_astro/ui_main_menu_logo_bloom.j098725l.png","/_astro/ui_main_menu_logo_icon.tlYSqjaL.png","/_astro/ui_main_menu_loop_bg01.BurkqaFg.png","/_astro/ui_main_menu_option_btn.Nqm0R8Vl.png","/_astro/ui_mid_ring.GrrM4zWh.png","/_astro/ui_out1_ring.DDggKONH.png","/_astro/ui_out2_ring.D2QF_Zr4.png","/_astro/ui_out_ring.DBSsTJka.png","/_astro/ui_plus_fx.BJFMFl2r.png","/_astro/ui_triangle_fx.Cz72DLD3.png","/_astro/undo-2.DZMyt92y.js","/_astro/url-utils.CZAIhjQT.js","/_astro/urls.DQ2T1lGw.js","/_astro/urls.DgamZma8.css","/_astro/walk.Bp3zynIm.webp","/_astro/watchfactory_bg.HSz9-3SI.png","/_astro/watchfactory_r_bg.CxjKgzMr.png","/_astro/wiki_arrows.DThhbVyn.png","/_astro/wiki_folder.DAiYPQN5.png","/_astro/wiki_icon.BhLu5xxu.js","/_astro/wiki_icon.DGgXAOHC.css","/_astro/wiki_icon.Dd8G6oNv.png","/_astro/wiki_magnifying_glass.DxddWBOE.png","/_astro/x.DAT8xPa3.js","/_astro/xml-C2ld-n9l.js","/_astro/yaml-D3uUJEZr.js","/_astro/zhuang-hd.Dj6QqqCD.webp","/_astro/zhuang-sd.CWnOP-9z.webp","/_astro/zhuang-still.CxoLtLyP.webp","/_astro/zhuang.DfcbVdIq.png","/_astro/伊冯 · Win-Win!.YrdwT5X7.webp","/_astro/伊冯·潜能一·潮流对谈.DHfD_lL3.webp","/_astro/伊冯·潜能三·自拍邀请.Bo3COD0l.webp","/_astro/伊冯·潜能五·Win-Win!.B_2wLmhd.webp","/_astro/余烬 · 不落坚城.4qF5YZEL.webp","/_astro/余烬·潜能一·誓言未竟.Dh9rOHNI.webp","/_astro/余烬·潜能三·无边征程.0nR3zUOC.webp","/_astro/余烬·潜能五·不落坚城.B4-hf3vx.webp","/_astro/佩丽卡·潜能一·启明.D3nQMI19.webp","/_astro/佩丽卡·潜能一·引领者.DHFx3dfK.webp","/_astro/佩丽卡·潜能三·协议.DOWsxiNo.webp","/_astro/佩丽卡·潜能五·未来.dlyj1u1D.webp","/_astro/初始连接.BxOv1VmF.webp","/_astro/别礼 · 初绽霜花.Dzlx1b8H.webp","/_astro/别礼·潜能一·含羞草.DYdCTBnL.webp","/_astro/别礼·潜能三·凝华.bcxxujMb.webp","/_astro/别礼·潜能五·初绽霜花.Dwhzq_h_.webp","/_astro/协议行进.gM5Dt-XC.webp","/_astro/卡契尔·潜能一·时刻坚守.x08hX5gs.webp","/_astro/卡契尔·潜能三·战前准备._Wcx8H4D.webp","/_astro/卡契尔·潜能五·坚实后盾.VkeuF0nf.webp","/_astro/卡缪 · 破影.D9Vv1ezP.webp","/_astro/卡缪·潜能一·永恒回归.CgSCdkjL.webp","/_astro/卡缪·潜能三·仰视开端.CJPXeXgD.webp","/_astro/卡缪·潜能五·破影.k2_kba-B.webp","/_astro/启程.h-yVmqoy.webp","/_astro/噗切娜·潜能一·嗷呜！.C0KkCBXZ.webp","/_astro/噗切娜·潜能三·大菲林.BEhWiKyq.webp","/_astro/噗切娜·潜能五·美梦时刻.ByhJ_tGL.webp","/_astro/回音回环.Dx22BbXj.webp","/_astro/埃特拉·潜能一·间歇性思考者.CcmJLIly.webp","/_astro/埃特拉·潜能三·分享欲.QtTWfmjb.webp","/_astro/埃特拉·潜能五·秘密时间.DSbG_eMo.webp","/_astro/大潘·潜能一·旅行伊始.DDzYH7Gl.webp","/_astro/大潘·潜能三·宴坐空山.BC3Oscym.webp","/_astro/大潘·潜能五·人间百味.Y6eOGDFk.webp","/_astro/安塔尔·潜能一·志趣.DfL_keds.webp","/_astro/安塔尔·潜能三·潜心.CjCd6Tk5.webp","/_astro/安塔尔·潜能五·造极.bDphoCXm.webp","/_astro/小刻 · 秘密基地.is3cQMAp.webp","/_astro/小刻·潜能一·惊喜？.DESIo4JG.webp","/_astro/小刻·潜能三·入职快照.r6_nXOan.webp","/_astro/小刻·潜能五·秘密基地.BwcHAyjb.webp","/_astro/山水墨成.BlfsY2m0.webp","/_astro/庄方宜 · 大局已定.YOgIdKRR.webp","/_astro/庄方宜·潜能一·总相宜.DfiMOWbi.webp","/_astro/庄方宜·潜能三·雨停的瞬间.Ay2Nfr_O.webp","/_astro/庄方宜·潜能五·大局已定.BidDIAj0.webp","/_astro/弧光·潜能一·向晚.NBPxlDWL.webp","/_astro/弧光·潜能三·不息.Cc2pyCKu.webp","/_astro/弧光·潜能五·弧月旋刃.BGLAe_lq.webp","/_astro/弭弗 · 开怀.DPGKzGVv.webp","/_astro/弭弗·潜能一·小酌.Dr-wijsV.webp","/_astro/弭弗·潜能三·得闲.GlJsssAm.webp","/_astro/弭弗·潜能五·开怀.BD_r_Mek.webp","/_astro/提弗洛斯 · 冰原深处的一瞥.Cn1F0ia7.webp","/_astro/提弗洛斯·潜能一·冬日暖阳.Pu_lupT3.webp","/_astro/提弗洛斯·潜能三·小猎手.D4B8fwia.webp","/_astro/提弗洛斯·潜能五·冰原深处的一瞥.D64gWnhc.webp","/_astro/明河 · 携光.onCky2Rf.webp","/_astro/明河·潜能一·照野.D6tN90VH.webp","/_astro/明河·潜能三·宿云.rMLu2mM9.webp","/_astro/明河·潜能五·携光.LLbxCdmI.webp","/_astro/昼雪·潜能一·休整间隙.BURZJ7gS.webp","/_astro/昼雪·潜能三·晴雪天气.BmGvYQPn.webp","/_astro/昼雪·潜能五·雪中滑翔.D1Q7Soa2.webp","/_astro/根源苦楚.TnX5I_eg.webp","/_astro/梦时曜夜.DnmwLEim.webp","/_astro/梨诺 · 笞心习作.EF47ajgn.webp","/_astro/梨诺·潜能一·开演日.COo9zhTK.webp","/_astro/梨诺·潜能三·晨星眺望之处.i1f9ufgG.webp","/_astro/梨诺·潜能五·笞心习作.Bhbt9k-I.webp","/_astro/汤汤 · 当家令如山.DMvpZYNV.webp","/_astro/汤汤·潜能一·白水鉴心.DR3Eo6OP.webp","/_astro/汤汤·潜能三·折筠.DNYA18Tu.webp","/_astro/汤汤·潜能五·当家令如山.-C8arWAb.webp","/_astro/洁尔佩塔 · 世界翻转.DNPrgcrV.webp","/_astro/洁尔佩塔·潜能一·静候心音.Do4OECx7.webp","/_astro/洁尔佩塔·潜能三·云端驻足.8-l_AA7V.webp","/_astro/洁尔佩塔·潜能五·世界翻转.B10vK3uR.webp","/_astro/洛茜 · 笔尖的世界.Bp1zNeBu.webp","/_astro/洛茜·潜能一·掌心的宝物.BPFkhxVm.webp","/_astro/洛茜·潜能三·无限的未来.CT1CErI5.webp","/_astro/洛茜·潜能五·笔尖的世界.LTlb68KL.webp","/_astro/狼卫·潜能一·狩猎时间到.B0PlmDCJ.webp","/_astro/狼卫·潜能三·今日不设防.DQo_bNy1.webp","/_astro/狼卫·潜能五·掠食者一瞥.DnMH5JB2.webp","/_astro/祀 · 不浊.CaSxXCeX.webp","/_astro/祀·潜能一·自在.BI7SGLpG.webp","/_astro/祀·潜能三·驻墨间.BVFSGQB5.webp","/_astro/祀·潜能五·不浊.BUCOsJyw.webp","/_astro/秋栗·潜能一·前来报到.BizApUK0.webp","/_astro/秋栗·潜能三·年轻的理想.YXvkNeUN.webp","/_astro/秋栗·潜能五·明日新星.CB4v8S7c.webp","/_astro/管理员（女）·潜能一·记忆网纸.DH3UASKy.webp","/_astro/管理员（女）·潜能三·象限.H5pT23li.webp","/_astro/管理员（女）·潜能五·掌握.DZRURqAx.webp","/_astro/管理员（男）·潜能一·记忆网纸.eCosgXNu.webp","/_astro/管理员（男）·潜能三·象限.DREaU9yb.webp","/_astro/管理员（男）·潜能五·掌握.Be8RtAlU.webp","/_astro/米米诺·潜能一.D3n-xT5A.webp","/_astro/米米诺·潜能三.CimY59jz.webp","/_astro/米米诺·潜能五.8KlZh5tO.webp","/_astro/自有意气向云流.DgrHzT_T.webp","/_astro/艾尔黛拉 · 心愿.CscBuQKS.webp","/_astro/艾尔黛拉·潜能一·游戏开始.BUdMBuHs.webp","/_astro/艾尔黛拉·潜能三·无边遐思.Bi3xQp3m.webp","/_astro/艾尔黛拉·潜能五·心愿.3fYYK49E.webp","/_astro/艾维文娜·潜能一·找到你咯.DSB82Uke.webp","/_astro/艾维文娜·潜能三·在想我么？.DZUj3AQB.webp","/_astro/艾维文娜·潜能五·未知邀约.Dq1wROCV.webp","/_astro/苍山藏器.CSyD-ck6.webp","/_astro/莱万汀 · 熔火之邀.DEl-71Pu.webp","/_astro/莱万汀·潜能一·火与剑.Dn73zGPr.webp","/_astro/莱万汀·潜能三·1538°C.BqB-xo6U.webp","/_astro/莱万汀·潜能五·熔火之邀.C9U1tVXJ.webp","/_astro/萤石·潜能一·小麻烦.Pu6w2gV1.webp","/_astro/萤石·潜能三·行动派.DmhHSw6t.webp","/_astro/萤石·潜能五·规则边缘.CVhWAgxF.webp","/_astro/蜜境蘑城.CU7MKE1M.webp","/_astro/行至武陵.CCGDArkM.webp","/_astro/诀 · 化剑.CojWuBH4.webp","/_astro/诀·潜能一·问蝶.KtqNcUoU.webp","/_astro/诀·潜能三·归枝.W8NdcLUG.webp","/_astro/诀·潜能五·化剑.BEFK695h.webp","/_astro/赛希·潜能一·求知欲.DJdOwR6x.webp","/_astro/赛希·潜能三·虔诚.CAc_N25X.webp","/_astro/赛希·潜能五·凝望真理.DwnlH1D3.webp","/_astro/阿列什·潜能一·钓友.DKDr_7SE.webp","/_astro/阿列什·潜能三·沉浮.DD7j08bZ.webp","/_astro/阿列什·潜能五·挥竿日.C9p_g3-t.webp","/_astro/陈千语·潜能一·侠迹.DZoRZ1Ut.webp","/_astro/陈千语·潜能三·剑语.772aun7r.webp","/_astro/陈千语·潜能五·龙腾.CGffy6R8.webp","/_astro/陵水大观.4umO8KDU.webp","/_astro/骏卫 · 将军.DQVDp_EU.webp","/_astro/骏卫·潜能一·后翼易位.NEgmG3Tj.webp","/_astro/骏卫·潜能三·王与骑士.CJVkeDEK.webp","/_astro/骏卫·潜能五·将军.VBtxoUY4.webp","/_astro/黎风 · 少年心.siEvkeAp.webp","/_astro/黎风·潜能一·证果.aVZ81eZW.webp","/_astro/黎风·潜能三·寻道.fAiRpt33.webp","/_astro/黎风·潜能五·少年心.DTQgLZ6S.webp","/_astro/默认主题.FF8Y18ZY.webp","/admin/index.html","/anime-list.json","/api/dynamic.json","/assets/css/highlight-github-dark.min.css","/assets/css/twikoo-custom.css","/assets/fonts/Consolas-Bold-Italic.ttf","/assets/fonts/Consolas-Bold.ttf","/assets/fonts/Consolas-Italic.ttf","/assets/fonts/Consolas-Regular.ttf","/assets/fonts/GreatVibes-Regular-2.otf","/assets/fonts/MapleMono-NF-CN-Bold.ttf","/assets/fonts/MapleMono-NF-CN-BoldItalic.ttf","/assets/fonts/MapleMono-NF-CN-Italic.ttf","/assets/fonts/MapleMono-NF-CN-Regular.ttf","/assets/fonts/MapleMono-NF-CN-SemiBold.ttf","/assets/fonts/MiSans-Bold.otf","/assets/fonts/MiSans-Medium.otf","/assets/fonts/MiSans-Regular.otf","/assets/fonts/MiSans-Semibold.otf","/assets/images/effects/sakura.webp","/assets/js/highlight.min.js","/assets/js/marked.min.js","/favicon/Hikari-128x128.webp","/favicon/Hikari-16x16.webp","/favicon/Hikari-256x256.webp","/favicon/Hikari-32x32.webp","/favicon/Hikari-48x48.webp","/favicon/Hikari-64x64.webp","/favicon/Hikari-96x96.webp","/favicon/Hikari-android-chrome-192x192.webp","/favicon/Hikari-android-chrome-512x512.webp","/favicon/Hikari-apple-touch-icon.webp","/favicon/Tairitsu-128x128.webp","/favicon/Tairitsu-16x16.webp","/favicon/Tairitsu-256x256.webp","/favicon/Tairitsu-32x32.webp","/favicon/Tairitsu-48x48.webp","/favicon/Tairitsu-64x64.webp","/favicon/Tairitsu-96x96.webp","/favicon/Tairitsu-apple-touch-icon.webp","/favicon/Tairitsu-chrome-192x192.webp","/favicon/Tairitsuandroid-chrome-512x512.webp","/gallery/articles/SegTree.webp","/gallery/friends/Rouming.webp","/gallery/friends/Symb0x76.webp","/pio/README.md","/pio/models/live2d/snow_miku/model.json","/pio/models/live2d/snow_miku/model.moc","/pio/models/live2d/snow_miku/motions/idle/idle.mtn","/pio/models/live2d/snow_miku/textures/texture_00.webp","/pio/models/spine/firefly/1310.atlas","/pio/models/spine/firefly/1310.json","/pio/models/spine/firefly/1310.spine","/pio/models/spine/firefly/1310.webp","/pio/models/spine/firefly/audio/使一颗心免于哀伤-哼唱.wav","/pio/models/spine/firefly/images/E眉毛.webp","/pio/models/spine/firefly/images/E眼珠.webp","/pio/models/spine/firefly/images/E眼白.webp","/pio/models/spine/firefly/images/E眼皮.webp","/pio/models/spine/firefly/images/E眼角.webp","/pio/models/spine/firefly/images/E睫毛.webp","/pio/models/spine/firefly/images/E脸1.webp","/pio/models/spine/firefly/images/E脸2.webp","/pio/models/spine/firefly/images/L大臂.webp","/pio/models/spine/firefly/images/L大臂衣袖.webp","/pio/models/spine/firefly/images/L大臂衣袖后.webp","/pio/models/spine/firefly/images/L正常左小臂.webp","/pio/models/spine/firefly/images/L正常左手.webp","/pio/models/spine/firefly/images/L正常左袖口.webp","/pio/models/spine/firefly/images/M嘴巴.webp","/pio/models/spine/firefly/images/M笑口.webp","/pio/models/spine/firefly/images/M说话.webp","/pio/models/spine/firefly/images/R大臂.webp","/pio/models/spine/firefly/images/R大臂衣袖.webp","/pio/models/spine/firefly/images/R大臂衣袖后.webp","/pio/models/spine/firefly/images/R正常右小臂.webp","/pio/models/spine/firefly/images/R正常右手.webp","/pio/models/spine/firefly/images/X眼.webp","/pio/models/spine/firefly/images/发1.webp","/pio/models/spine/firefly/images/发10.webp","/pio/models/spine/firefly/images/发11内阴影.webp","/pio/models/spine/firefly/images/发2.webp","/pio/models/spine/firefly/images/发3.webp","/pio/models/spine/firefly/images/发4.webp","/pio/models/spine/firefly/images/发5.webp","/pio/models/spine/firefly/images/发6.webp","/pio/models/spine/firefly/images/发7.webp","/pio/models/spine/firefly/images/发8.webp","/pio/models/spine/firefly/images/发9.webp","/pio/models/spine/firefly/images/发带.webp","/pio/models/spine/firefly/images/发影子.webp","/pio/models/spine/firefly/images/发饰1.webp","/pio/models/spine/firefly/images/发饰2.webp","/pio/models/spine/firefly/images/发饰3.webp","/pio/models/spine/firefly/images/可爱花朵.webp","/pio/models/spine/firefly/images/右大腿.webp","/pio/models/spine/firefly/images/右小腿.webp","/pio/models/spine/firefly/images/后发1.webp","/pio/models/spine/firefly/images/后发2.webp","/pio/models/spine/firefly/images/后发3.webp","/pio/models/spine/firefly/images/后发4.webp","/pio/models/spine/firefly/images/后摆.webp","/pio/models/spine/firefly/images/后脑勺.webp","/pio/models/spine/firefly/images/左大腿.webp","/pio/models/spine/firefly/images/左小腿.webp","/pio/models/spine/firefly/images/星星1.webp","/pio/models/spine/firefly/images/星星2.webp","/pio/models/spine/firefly/images/星星3.webp","/pio/models/spine/firefly/images/星星4.webp","/pio/models/spine/firefly/images/生气符号1.webp","/pio/models/spine/firefly/images/生气符号2.webp","/pio/models/spine/firefly/images/胸饰.webp","/pio/models/spine/firefly/images/脸红.webp","/pio/models/spine/firefly/images/裙边.webp","/pio/models/spine/firefly/images/身体.webp","/pio/models/spine/firefly/images/问号.webp","/pio/models/spine/firefly/images/领子.webp","/pio/models/spine/firefly/images/领结.webp","/pio/models/spine/firefly/images/鼻子.webp","/pio/static/spine-player.min.css","/pio/static/spine-player.min.js","/robots.txt","/studio-cards/bp_1-banner.webp","/studio-cards/bp_1-thumb.webp","/studio-cards/bp_1.webp","/studio-cards/bp_1_1-banner.webp","/studio-cards/bp_1_1-thumb.webp","/studio-cards/bp_1_1.webp","/studio-cards/bp_1_2-banner.webp","/studio-cards/bp_1_2-thumb.webp","/studio-cards/bp_1_2.webp","/studio-cards/bp_1_3-banner.webp","/studio-cards/bp_1_3-thumb.webp","/studio-cards/bp_1_3.webp","/studio-cards/bp_1_4-banner.webp","/studio-cards/bp_1_4-thumb.webp","/studio-cards/bp_1_4.webp","/studio-cards/bp_1_5-banner.webp","/studio-cards/bp_1_5-thumb.webp","/studio-cards/bp_1_5.webp","/studio-cards/bp_1_6-banner.webp","/studio-cards/bp_1_6-thumb.webp","/studio-cards/bp_1_6.webp","/studio-cards/bp_1_7-banner.webp","/studio-cards/bp_1_7-thumb.webp","/studio-cards/bp_1_7.webp","/studio-cards/channel_1_7-banner.webp","/studio-cards/channel_1_7-thumb.webp","/studio-cards/channel_1_7.webp","/studio-cards/chr_0009_azrila-banner.webp","/studio-cards/chr_0009_azrila-thumb.webp","/studio-cards/chr_0009_azrila.webp","/studio-cards/chr_0013_aglina-banner.webp","/studio-cards/chr_0013_aglina-thumb.webp","/studio-cards/chr_0013_aglina.webp","/studio-cards/chr_0015_lifeng-banner.webp","/studio-cards/chr_0015_lifeng-thumb.webp","/studio-cards/chr_0015_lifeng.webp","/studio-cards/chr_0016_laevat-banner.webp","/studio-cards/chr_0016_laevat-thumb.webp","/studio-cards/chr_0016_laevat.webp","/studio-cards/chr_0017_yvonne-banner.webp","/studio-cards/chr_0017_yvonne-thumb.webp","/studio-cards/chr_0017_yvonne.webp","/studio-cards/chr_0025_ardelia-banner.webp","/studio-cards/chr_0025_ardelia-thumb.webp","/studio-cards/chr_0025_ardelia.webp","/studio-cards/chr_0026_lastrite-banner.webp","/studio-cards/chr_0026_lastrite-thumb.webp","/studio-cards/chr_0026_lastrite.webp","/studio-cards/chr_0027_tangtang-banner.webp","/studio-cards/chr_0027_tangtang-thumb.webp","/studio-cards/chr_0027_tangtang.webp","/studio-cards/chr_0028_wulfa-banner.webp","/studio-cards/chr_0028_wulfa-thumb.webp","/studio-cards/chr_0028_wulfa.webp","/studio-cards/chr_0029_pograni-banner.webp","/studio-cards/chr_0029_pograni-thumb.webp","/studio-cards/chr_0029_pograni.webp","/studio-cards/chr_0030_zhuangfy-banner.webp","/studio-cards/chr_0030_zhuangfy-thumb.webp","/studio-cards/chr_0030_zhuangfy.webp","/studio-cards/chr_0031_mifu-banner.webp","/studio-cards/chr_0031_mifu-thumb.webp","/studio-cards/chr_0031_mifu.webp","/studio-cards/chr_0032_lizhiyan-banner.webp","/studio-cards/chr_0032_lizhiyan-thumb.webp","/studio-cards/chr_0032_lizhiyan.webp","/studio-cards/chr_0033_camille-banner.webp","/studio-cards/chr_0033_camille-thumb.webp","/studio-cards/chr_0033_camille.webp","/studio-cards/chr_0034_typhoea-banner.webp","/studio-cards/chr_0034_typhoea-thumb.webp","/studio-cards/chr_0034_typhoea.webp","/studio-cards/chr_0035_liino-banner.webp","/studio-cards/chr_0035_liino-thumb.webp","/studio-cards/chr_0035_liino.webp","/studio-cards/chr_0036_jsspsi-banner.webp","/studio-cards/chr_0036_jsspsi-thumb.webp","/studio-cards/chr_0036_jsspsi.webp","/studio-cards/chr_0037_minghe-banner.webp","/studio-cards/chr_0037_minghe-thumb.webp","/studio-cards/chr_0037_minghe.webp","/studio-cards/chr_0040_sweetpie-banner.webp","/studio-cards/chr_0040_sweetpie-thumb.webp","/studio-cards/chr_0040_sweetpie.webp","/studio-cards/normal_1-banner.webp","/studio-cards/normal_1-thumb.webp","/studio-cards/normal_1.webp","/studio-cards/normal_2-banner.webp","/studio-cards/normal_2-thumb.webp","/studio-cards/normal_2.webp","/studio-cards/normal_3-banner.webp","/studio-cards/normal_3-thumb.webp","/studio-cards/normal_3.webp","/studio-cards/normal_4-banner.webp","/studio-cards/normal_4-thumb.webp","/studio-cards/normal_4.webp","/studio-preview/index.html"],"buildFormat":"directory","checkOrigin":true,"actionBodySizeLimit":1048576,"serverIslandBodySizeLimit":1048576,"allowedDomains":[],"key":"30aKIwONgWLPUXCkehJwcEQs+fp94cc6OAA4b+ZAlBY=","sessionConfig":{"driver":"unstorage/drivers/fs-lite","options":{"base":"node_modules/.astro/sessions"}},"image":{"layout":"none"},"devToolbar":{"enabled":false,"debugInfoOutput":""},"logLevel":"info","shouldInjectCspMetaTags":false,"absoluteServerDir":"file:///home/runner/work/Firefly/Firefly/dist/server/chunks/"}, void 0, import.meta.url);
var manifestRoutes = _manifest.routes;
var manifest = Object.assign(_manifest, {
	renderers,
	actions: () => import("./noop-entrypoint_CxXy0p4B.mjs"),
	middleware: () => import("../virtual_astro_middleware.mjs"),
	sessionDriver: () => import("./_virtual_astro_session-driver_CUHcZ1Jx.mjs"),
	serverIslandMappings: () => import("./_virtual_astro_server-island-manifest_BhTW5IeR.mjs"),
	routes: manifestRoutes,
	pageMap
});
/**
* The ambient manifest: the explicitly registered one, else the virtual
* module's. Throws lazily when neither is available, so merely importing a
* module that uses this never fails — only actually handling a request does.
*/
function getAmbientManifest() {
	const manifest$1 = manifest;
	if (!manifest$1) throw new AstroError(NoManifestAvailable);
	return manifest$1;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/render-options.js
/**
* Symbol used to attach `ResolvedRenderOptions` to a `Request` object so
* that they can flow through the `FetchHandler` signature (which only takes
* a request) into the request handler chain. This is an internal implementation
* detail between `BaseApp` and the default handler pipeline.
*/
var renderOptionsSymbol = Symbol.for("astro.renderOptions");
/**
* Reads `ResolvedRenderOptions` that were attached to a request via
* `renderOptionsSymbol`. Returns `undefined` if no options are attached.
*/
function getRenderOptions(request) {
	return Reflect.get(request, renderOptionsSymbol);
}
/**
* Attaches `ResolvedRenderOptions` to a request via `renderOptionsSymbol` so
* that downstream handlers can read them.
*/
function setRenderOptions(request, options) {
	Reflect.set(request, renderOptionsSymbol, options);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/defineMiddleware.js
function defineMiddleware(fn) {
	return fn;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/origin-check.js
/**
* Content types that can be passed when sending a request via a form
*
* https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/enctype
* @private
*/
var FORM_CONTENT_TYPES = [
	"application/x-www-form-urlencoded",
	"multipart/form-data",
	"text/plain"
];
var SAFE_METHODS = [
	"GET",
	"HEAD",
	"OPTIONS"
];
/**
* Determines whether a request should be rejected because it is a cross-site
* submission for a route rendered on demand.
*
* This encapsulates the shared logic used by both the origin-check middleware
* and the Astro Actions dispatch, so the check is applied consistently
* regardless of where the request is handled.
*
* @private
*/
function isForbiddenCrossOriginRequest(request, url, isPrerendered) {
	if (isPrerendered) return false;
	if (SAFE_METHODS.includes(request.method)) return false;
	const contentType = request.headers.get("content-type");
	if (contentType && !hasFormLikeHeader(contentType)) return false;
	switch (request.headers.get("sec-fetch-site")) {
		case "":
		case null: break;
		case "same-origin":
		case "none": return false;
		default: return true;
	}
	const origin = request.headers.get("origin");
	if (!origin) return false;
	return origin !== url.origin;
}
/**
* Builds the 403 response returned when a cross-site submission is rejected.
*
* @private
*/
function createCrossOriginForbiddenResponse(request) {
	return new Response(`Cross-site ${request.method} form submissions are forbidden`, { status: 403 });
}
/**
* Returns middleware that rejects cross-origin form submissions.
*
* @private
*/
function createOriginCheckMiddleware() {
	return defineMiddleware((context, next) => {
		const { request, url, isPrerendered } = context;
		if (isForbiddenCrossOriginRequest(request, url, isPrerendered)) return createCrossOriginForbiddenResponse(request);
		return next();
	});
}
function hasFormLikeHeader(contentType) {
	if (contentType) {
		for (const FORM_CONTENT_TYPE of FORM_CONTENT_TYPES) if (contentType.toLowerCase().includes(FORM_CONTENT_TYPE)) return true;
	}
	return false;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/fetch/features.js
/**
* Bit flags for features that handler functions register as "used" when a
* custom `src/fetch.ts` fetch handler is in play. After the first request
* (dev) or at runtime (prod SSR), we compare against the manifest to warn
* about features the user configured but forgot to include in their custom
* fetch handler.
*/
var FetchFeatures = {
	redirects: 1,
	sessions: 2,
	actions: 4,
	middleware: 8,
	i18n: 16,
	cache: 32
};
/** All feature bits ORed together. Keep next to `FetchFeatures` so
*  new flags are hard to forget. */
var ALL_FETCH_FEATURES = FetchFeatures.redirects | FetchFeatures.sessions | FetchFeatures.actions | FetchFeatures.middleware | FetchFeatures.i18n | FetchFeatures.cache;
var usedFeatures = /* @__PURE__ */ new WeakMap();
/** ORs a feature bit into the manifest's used-features bitmask. */
function markFeatureUsed(manifest, feature) {
	const entry = usedFeatures.get(manifest);
	if (entry) entry.bits |= feature;
	else usedFeatures.set(manifest, { bits: feature });
}
/** The used-features bitmask for a manifest; `0` when nothing was marked. */
function getUsedFeatures(manifest) {
	return usedFeatures.get(manifest)?.bits ?? 0;
}
// node_modules/.pnpm/devalue@6.0.4/node_modules/devalue/src/stringify.js
/**
* Turn a value into a JSON string that can be parsed with `devalue.parse`
* @param {any} value
* @param {Record<string, (value: any) => any>} [reducers]
* @param {import('./types.js').StringifyOptions} [options]
*/
function stringify$2(value, reducers, options) {
	const stringified = run(false, value, reducers, options);
	return typeof stringified === "string" ? stringified : `[${stringified.join(",")}]`;
}
/**
* @param {boolean} async
* @param {any} value
* @param {Record<string, (value: any) => any>} [reducers]
* @param {import('./types.js').StringifyOptions} [options]
*/
function run(async, value, reducers, options) {
	const ops = merge_operations(default_stringify_operations, options?.operations);
	/** @type {any[]} */
	const stringified = [];
	/** @type {Map<any, number>} */
	const indexes = /* @__PURE__ */ new Map();
	/** @type {Array<{ key: string, fn: (value: any) => any }>} */
	const custom = [];
	if (reducers) for (const key of Object.getOwnPropertyNames(reducers)) custom.push({
		key,
		fn: reducers[key]
	});
	/** @type {any[]} */
	let keys = [];
	let p = 0;
	/**
	* @param {string} message
	* @param {any} thing
	* @returns {never}
	*/
	function error(message, thing) {
		const path = format_path(keys, (key) => {
			const key_type = ops.typeOf(key);
			return key_type !== "object" && key_type !== "function" && key_type !== "symbol" ? stringify_primitive(ops.toPrimitive(key)) : "...";
		});
		throw new DevalueError(message, path, thing, value);
	}
	/**
	* @param {any} thing
	* @param {number} [index]
	*/
	function flatten(thing, index) {
		const type = ops.typeOf(thing);
		if (type === "undefined") return -1;
		/** @type {number | undefined} */
		let number;
		if (type === "number") {
			number = ops.toPrimitive(thing);
			if (Number.isNaN(number)) return -3;
			if (number === 1e400) return -4;
			if (number === -1e400) return -5;
			if (number === 0 && 1 / number < 0) return -6;
		}
		const id = ops.identify(thing);
		if (indexes.has(id)) return indexes.get(id);
		index ??= p++;
		indexes.set(id, index);
		for (const { key, fn } of custom) {
			const value = fn(thing);
			if (value) {
				stringified[index] = `["${key}",${flatten(value)}]`;
				return index;
			}
		}
		if (type === "function") error(`Cannot stringify a function`, thing);
		else if (type === "symbol") error(`Cannot stringify a Symbol primitive`, thing);
		/** @type {string | Promise<any>} */
		let str = "";
		if (type !== "object") str = stringify_primitive(type === "number" ? number : ops.toPrimitive(thing));
		else if (ops.isThenable(thing)) {
			if (!async) error(`Cannot stringify a Promise or thenable — use stringifyAsync instead`, thing);
			const prev_keys = keys.slice();
			str = ops.toPromise(thing).then((value) => {
				keys = prev_keys;
				const i = flatten(value, index);
				if (i < 0) stringified[index] = i;
			});
			str.catch(() => {});
		} else {
			const tag = ops.tagOf(thing);
			switch (tag) {
				case "Number":
				case "String":
				case "Boolean":
				case "BigInt":
					str = `["Object",${flatten(ops.unbox(thing))}]`;
					break;
				case "Date":
					str = `["Date","${ops.toISOString(thing)}"]`;
					break;
				case "URL":
					str = `["URL",${stringify_string(ops.toStringValue(thing))}]`;
					break;
				case "URLSearchParams":
					str = `["URLSearchParams",${stringify_string(ops.toStringValue(thing))}]`;
					break;
				case "RegExp":
					const { source, flags } = ops.regExpInfo(thing);
					str = flags ? `["RegExp",${stringify_string(source)},"${flags}"]` : `["RegExp",${stringify_string(source)}]`;
					break;
				case "Array": {
					let mostly_dense = false;
					const length = ops.lengthOf(thing);
					str = "[";
					for (let i = 0; i < length; i += 1) {
						if (i > 0) str += ",";
						if (ops.hasOwn(thing, i)) {
							keys.push(i);
							str += flatten(ops.get(thing, i));
							keys.pop();
						} else if (mostly_dense) str += -2;
						else {
							const populated_keys = ops.indicesOf(thing);
							const population = populated_keys.length;
							const d = String(length).length;
							if ((length - population) * 3 > 4 + d + population * (d + 1)) {
								str = "[-7," + length;
								for (let j = 0; j < populated_keys.length; j++) {
									const key = populated_keys[j];
									keys.push(+key);
									str += "," + key + "," + flatten(ops.get(thing, key));
									keys.pop();
								}
								break;
							} else {
								mostly_dense = true;
								str += -2;
							}
						}
					}
					str += "]";
					break;
				}
				case "Set":
					str = "[\"Set\"";
					for (const value of ops.valuesOf(thing)) str += `,${flatten(value)}`;
					str += "]";
					break;
				case "Map":
					str = "[\"Map\"";
					for (const [key, value] of ops.entriesOf(thing)) {
						keys.push(MAP_KEY, key);
						str += `,${flatten(key)},${flatten(value)}`;
						keys.pop();
						keys.pop();
					}
					str += "]";
					break;
				case "Int8Array":
				case "Uint8Array":
				case "Uint8ClampedArray":
				case "Int16Array":
				case "Uint16Array":
				case "Float16Array":
				case "Int32Array":
				case "Uint32Array":
				case "Float32Array":
				case "Float64Array":
				case "BigInt64Array":
				case "BigUint64Array": {
					const info = ops.viewInfo(thing);
					str = "[\"" + tag + "\"," + flatten(info.buffer);
					if (info.byteLength !== info.bufferByteLength) str += `,${info.byteOffset},${info.length}`;
					str += "]";
					break;
				}
				case "DataView": {
					const info = ops.viewInfo(thing);
					str = "[\"" + tag + "\"," + flatten(info.buffer);
					if (info.byteLength !== info.bufferByteLength) str += `,${info.byteOffset},${info.byteLength}`;
					str += "]";
					break;
				}
				case "ArrayBuffer":
					str = `["ArrayBuffer","${encode64(ops.toArrayBuffer(thing))}"]`;
					break;
				case "Temporal.Duration":
				case "Temporal.Instant":
				case "Temporal.PlainDate":
				case "Temporal.PlainTime":
				case "Temporal.PlainDateTime":
				case "Temporal.PlainMonthDay":
				case "Temporal.PlainYearMonth":
				case "Temporal.ZonedDateTime":
					str = `["${tag}",${stringify_string(ops.toStringValue(thing))}]`;
					break;
				default: {
					const shape = ops.shapeOf(thing);
					if (shape.kind === "not-plain") error(`Cannot stringify arbitrary non-POJOs`, thing);
					if (shape.kind === "symbol-keys") error(`Cannot stringify POJOs with symbolic keys`, thing);
					if (shape.kind === "null-proto") {
						str = "[\"null\"";
						for (const key of shape.keys) {
							if (key === "__proto__") error(`Cannot stringify objects with __proto__ keys`, thing);
							keys.push(key);
							str += `,${quote_key(key)},${flatten(ops.get(thing, key))}`;
							keys.pop();
						}
						str += "]";
					} else {
						str = "{";
						let started = false;
						for (const key of shape.keys) {
							if (key === "__proto__") error(`Cannot stringify objects with __proto__ keys`, thing);
							if (started) str += ",";
							started = true;
							keys.push(key);
							str += `${quote_key(key)}:${flatten(ops.get(thing, key))}`;
							keys.pop();
						}
						str += "}";
					}
				}
			}
		}
		stringified[index] = str;
		return index;
	}
	const index = flatten(value);
	if (index < 0) return `${index}`;
	return stringified;
}
/**
* @param {any} thing
* @returns {string}
*/
function stringify_primitive(thing) {
	const type = typeof thing;
	if (type === "string") return stringify_string(thing);
	if (thing === void 0) return (-1).toString();
	if (thing === 0 && 1 / thing < 0) return (-6).toString();
	if (type === "bigint") return `["BigInt","${thing}"]`;
	return String(thing);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/build/util.js
/**
* Given the Astro configuration, it tells if a slash should be appended or not
*/
function shouldAppendForwardSlash(trailingSlash, buildFormat) {
	switch (trailingSlash) {
		case "always": return true;
		case "never": return false;
		case "ignore": switch (buildFormat) {
			case "directory": return true;
			case "preserve":
			case "file": return false;
		}
	}
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/consts.js
var ACTION_QUERY_PARAMS = {
	actionName: "_action",
	actionPayload: "_astroActionPayload"
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/runtime/client.js
var codeToStatusMap = {
	BAD_REQUEST: 400,
	UNAUTHORIZED: 401,
	PAYMENT_REQUIRED: 402,
	FORBIDDEN: 403,
	NOT_FOUND: 404,
	METHOD_NOT_ALLOWED: 405,
	NOT_ACCEPTABLE: 406,
	PROXY_AUTHENTICATION_REQUIRED: 407,
	REQUEST_TIMEOUT: 408,
	CONFLICT: 409,
	GONE: 410,
	LENGTH_REQUIRED: 411,
	PRECONDITION_FAILED: 412,
	CONTENT_TOO_LARGE: 413,
	URI_TOO_LONG: 414,
	UNSUPPORTED_MEDIA_TYPE: 415,
	RANGE_NOT_SATISFIABLE: 416,
	EXPECTATION_FAILED: 417,
	MISDIRECTED_REQUEST: 421,
	UNPROCESSABLE_CONTENT: 422,
	LOCKED: 423,
	FAILED_DEPENDENCY: 424,
	TOO_EARLY: 425,
	UPGRADE_REQUIRED: 426,
	PRECONDITION_REQUIRED: 428,
	TOO_MANY_REQUESTS: 429,
	REQUEST_HEADER_FIELDS_TOO_LARGE: 431,
	UNAVAILABLE_FOR_LEGAL_REASONS: 451,
	INTERNAL_SERVER_ERROR: 500,
	NOT_IMPLEMENTED: 501,
	BAD_GATEWAY: 502,
	SERVICE_UNAVAILABLE: 503,
	GATEWAY_TIMEOUT: 504,
	HTTP_VERSION_NOT_SUPPORTED: 505,
	VARIANT_ALSO_NEGOTIATES: 506,
	INSUFFICIENT_STORAGE: 507,
	LOOP_DETECTED: 508,
	NETWORK_AUTHENTICATION_REQUIRED: 511
};
var statusToCodeMap = Object.fromEntries(Object.entries(codeToStatusMap).map(([key, value]) => [value, key]));
var ActionError = class ActionError extends Error {
	type = "AstroActionError";
	code = "INTERNAL_SERVER_ERROR";
	status = 500;
	constructor(params) {
		super(params.message);
		this.code = params.code;
		this.status = ActionError.codeToStatus(params.code);
		if (params.stack) this.stack = params.stack;
	}
	static codeToStatus(code) {
		return codeToStatusMap[code];
	}
	static statusToCode(status) {
		return statusToCodeMap[status] ?? "INTERNAL_SERVER_ERROR";
	}
	static fromJson(body) {
		if (isInputError(body)) return new ActionInputError(body.issues);
		if (isActionError(body)) return new ActionError(body);
		return new ActionError({ code: "INTERNAL_SERVER_ERROR" });
	}
};
function isActionError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionError";
}
function isInputError(error) {
	return typeof error === "object" && error != null && "type" in error && error.type === "AstroActionInputError" && "issues" in error && Array.isArray(error.issues);
}
var ActionInputError = class extends ActionError {
	type = "AstroActionInputError";
	issues;
	fields;
	constructor(issues) {
		super({
			message: `Failed to validate: ${JSON.stringify(issues, null, 2)}`,
			code: "BAD_REQUEST"
		});
		this.issues = issues;
		this.fields = {};
		for (const issue of issues) if (issue.path.length > 0) {
			const key = issue.path[0].toString();
			this.fields[key] ??= [];
			this.fields[key]?.push(issue.message);
		}
	}
};
function deserializeActionResult(res) {
	if (res.type === "error") {
		let json;
		try {
			json = JSON.parse(res.body);
		} catch {
			return {
				data: void 0,
				error: new ActionError({
					message: res.body,
					code: "INTERNAL_SERVER_ERROR"
				})
			};
		}
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/",
			"DEV": false,
			"FIREFLY_DYNAMIC": "1",
			"MODE": "production",
			"PROD": true,
			"SITE": "https://blog.GuFengQwQ.top",
			"SSR": true
		}, {
			CI: "true",
			_: "/home/runner/setup-pnpm/node_modules/.bin/bin/pnpm"
		})?.PROD) return {
			error: ActionError.fromJson(json),
			data: void 0
		};
		else {
			const error = ActionError.fromJson(json);
			error.stack = actionResultErrorStack.get();
			return {
				error,
				data: void 0
			};
		}
	}
	if (res.type === "empty") return {
		data: void 0,
		error: void 0
	};
	return {
		data: parse(res.body, { URL: (href) => new URL(href) }),
		error: void 0
	};
}
var actionResultErrorStack = (function actionResultErrorStackFn() {
	let errorStack;
	return {
		set(stack) {
			errorStack = stack;
		},
		get() {
			return errorStack;
		}
	};
})();
function getActionQueryString(name) {
	return `?${new URLSearchParams({ [ACTION_QUERY_PARAMS.actionName]: name }).toString()}`;
}
var ENCODED_DOT = "%2E";
/**
* Encodes one key of an action path. Dots are encoded so that a key containing `.` is not
* read as a nested action. This is the only encoding the server accepts for an action path.
*/
function encodeActionPathKey(key) {
	return encodeURIComponent(key).replaceAll(".", ENCODED_DOT);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/utils.js
function hasActionPayload(locals) {
	return "_actionPayload" in locals;
}
function createGetActionResult(locals) {
	return (actionFn) => {
		if (!hasActionPayload(locals) || actionFn.toString() !== getActionQueryString(locals._actionPayload.actionName)) return;
		return deserializeActionResult(locals._actionPayload.actionResult);
	};
}
function createCallAction(context) {
	return (baseAction, input) => {
		Reflect.set(context, ACTION_API_CONTEXT_SYMBOL, true);
		return baseAction.bind(context)(input);
	};
}
// node_modules/.pnpm/cookie@2.0.2/node_modules/cookie/dist/index.js
/**
* RegExp to match cookie-name in RFC 6265 sec 4.1.1
* This refers out to the obsoleted definition of token in RFC 2616 sec 2.2
* which has been replaced by the token definition in RFC 7230 appendix B.
*
* cookie-name       = token
* token             = 1*tchar
* tchar             = "!" / "#" / "$" / "%" / "&" / "'" /
*                     "*" / "+" / "-" / "." / "^" / "_" /
*                     "`" / "|" / "~" / DIGIT / ALPHA
*
* Note: Allowing more characters - https://github.com/jshttp/cookie/issues/191
* Allow same range as cookie value, except `=`, which delimits end of name.
*/
var cookieNameRegExp = /^[\u0021-\u003A\u003C\u003E-\u007E]+$/;
/**
* RegExp to match cookie-value in RFC 6265 sec 4.1.1
*
* cookie-value      = *cookie-octet / ( DQUOTE *cookie-octet DQUOTE )
* cookie-octet      = %x21 / %x23-2B / %x2D-3A / %x3C-5B / %x5D-7E
*                     ; US-ASCII characters excluding CTLs,
*                     ; whitespace DQUOTE, comma, semicolon,
*                     ; and backslash
*
* Allowing more characters: https://github.com/jshttp/cookie/issues/191
* Comma, backslash, and DQUOTE are not part of the parsing algorithm.
*/
var cookieValueRegExp = /^[\u0021-\u003A\u003C-\u007E]*$/;
/**
* RegExp to match invalid cookie values to be encoded, including `%` for roundtrip safety.
*/
var cookieOctetInvalidRegExp = /[\u0000-\u0020\u007F-\uFFFF",;\\%]/;
/**
* RegExp to match domain-value in RFC 6265 sec 4.1.1
*
* domain-value      = <subdomain>
*                     ; defined in [RFC1034], Section 3.5, as
*                     ; enhanced by [RFC1123], Section 2.1
* <subdomain>       = <label> | <subdomain> "." <label>
* <label>           = <let-dig> [ [ <ldh-str> ] <let-dig> ]
*                     Labels must be 63 characters or less.
*                     'let-dig' not 'letter' in the first char, per RFC1123
* <ldh-str>         = <let-dig-hyp> | <let-dig-hyp> <ldh-str>
* <let-dig-hyp>     = <let-dig> | "-"
* <let-dig>         = <letter> | <digit>
* <letter>          = any one of the 52 alphabetic characters A through Z in
*                     upper case and a through z in lower case
* <digit>           = any one of the ten digits 0 through 9
*
* Keep support for leading dot: https://github.com/jshttp/cookie/issues/173
*
* > (Note that a leading %x2E ("."), if present, is ignored even though that
* character is not permitted, but a trailing %x2E ("."), if present, will
* cause the user agent to ignore the attribute.)
*/
var domainValueRegExp = /^([.]?[a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)([.][a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?)*$/i;
/**
* RegExp to match path-value in RFC 6265 sec 4.1.1
*
* path-value        = <any CHAR except CTLs or ";">
* CHAR              = %x01-7F
*                     ; defined in RFC 5234 appendix B.1
*/
var pathValueRegExp = /^[\u0020-\u003A\u003D-\u007E]*$/;
var NullObject = /* @__PURE__ */ (() => {
	const C = function() {};
	C.prototype = Object.create(null);
	return C;
})();
/**
* Parse a `Cookie` header.
*
* Parse the given cookie header string into an object
* The object has the various cookies as keys(names) => values
*/
function parseCookie(str, options) {
	const obj = new NullObject();
	const len = str.length;
	if (len < 2) return obj;
	const dec = options?.decode ?? defaultDecode;
	let index = 0;
	do {
		const eqIdx = eqIndex(str, index, len);
		if (eqIdx === len) break;
		const endIdx = endIndex(str, index, len);
		if (eqIdx > endIdx) {
			index = str.lastIndexOf(";", eqIdx - 1) + 1;
			continue;
		}
		const key = valueSlice(str, index, eqIdx);
		if (obj[key] === void 0) obj[key] = dec(valueSlice(str, eqIdx + 1, endIdx));
		index = endIdx + 1;
	} while (index < len);
	return obj;
}
/**
* Serialize data into a cookie header.
*
* Serialize a name value pair into a cookie string suitable for
* http headers. An optional options object specifies cookie parameters.
*
* stringifySetCookie({ name: 'foo', value: 'bar', httpOnly: true })
*   => "foo=bar; HttpOnly"
*/
function stringifySetCookie(cookie, options) {
	const enc = options?.encode ?? defaultEncode;
	if (!cookieNameRegExp.test(cookie.name)) throw new TypeError(`cookie name is invalid: ${cookie.name}`);
	const value = cookie.value == null ? "" : enc(cookie.value);
	if (enc !== defaultEncode && !cookieValueRegExp.test(value)) throw new TypeError(`cookie value is invalid: ${cookie.value}`);
	let str = cookie.name + "=" + value;
	if (cookie.maxAge !== void 0) {
		if (!Number.isSafeInteger(cookie.maxAge)) throw new TypeError(`cookie maxAge is invalid: ${cookie.maxAge}`);
		str += "; Max-Age=" + cookie.maxAge;
	}
	if (cookie.domain) {
		if (!domainValueRegExp.test(cookie.domain)) throw new TypeError(`cookie domain is invalid: ${cookie.domain}`);
		str += "; Domain=" + cookie.domain;
	}
	if (cookie.path) {
		if (!pathValueRegExp.test(cookie.path)) throw new TypeError(`cookie path is invalid: ${cookie.path}`);
		str += "; Path=" + cookie.path;
	}
	if (cookie.expires) {
		const year = cookie.expires.getUTCFullYear();
		if (!(year >= 1601 && year <= 9999)) throw new TypeError(`cookie expires is invalid: ${cookie.expires}`);
		str += "; Expires=" + cookie.expires.toUTCString();
	}
	if (cookie.httpOnly) str += "; HttpOnly";
	if (cookie.secure) str += "; Secure";
	if (cookie.partitioned) str += "; Partitioned";
	if (cookie.priority) switch (typeof cookie.priority === "string" ? cookie.priority.toLowerCase() : void 0) {
		case "low":
			str += "; Priority=Low";
			break;
		case "medium":
			str += "; Priority=Medium";
			break;
		case "high":
			str += "; Priority=High";
			break;
		default: throw new TypeError(`cookie priority is invalid: ${cookie.priority}`);
	}
	if (cookie.sameSite) switch (typeof cookie.sameSite === "string" ? cookie.sameSite.toLowerCase() : cookie.sameSite) {
		case true:
		case "strict":
			str += "; SameSite=Strict";
			break;
		case "lax":
			str += "; SameSite=Lax";
			break;
		case "none":
			str += "; SameSite=None";
			break;
		default: throw new TypeError(`cookie sameSite is invalid: ${cookie.sameSite}`);
	}
	return str;
}
/**
* Find the next `;` character, or return `len`.
*/
function endIndex(str, min, len) {
	const index = str.indexOf(";", min);
	return index === -1 ? len : index;
}
/**
* Find the next `=` character, or return `len`.
*/
function eqIndex(str, min, len) {
	const index = str.indexOf("=", min);
	return index === -1 ? len : index;
}
/**
* Slice out a value between startPod to max.
*/
function valueSlice(str, min, max) {
	if (min === max) return "";
	let start = min;
	let end = max;
	do {
		const code = str.charCodeAt(start);
		if (code !== 32 && code !== 9) break;
	} while (++start < end);
	while (end > start) {
		const code = str.charCodeAt(end - 1);
		if (code !== 32 && code !== 9) break;
		end--;
	}
	return str.slice(start, end);
}
/**
* URL-decode string value. Optimized to skip native call when no %.
*/
function defaultDecode(str) {
	if (str.indexOf("%") === -1) return str;
	try {
		return decodeURIComponent(str);
	} catch (e) {
		return str;
	}
}
/**
* URL-encode string value. Optimized to skip native call for roundtrip-safe cookie-octet values.
*/
function defaultEncode(str) {
	return cookieOctetInvalidRegExp.test(str) ? encodeURIComponent(str) : str;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cookies/cookies.js
var DELETED_EXPIRATION = /* @__PURE__ */ new Date(0);
var DELETED_VALUE = "deleted";
var responseSentSymbol = Symbol.for("astro.responseSent");
var identity = (value) => value;
var AstroCookie = class {
	value;
	constructor(value) {
		this.value = value;
	}
	json() {
		if (this.value === void 0) throw new Error(`Cannot convert undefined to an object.`);
		return JSON.parse(this.value);
	}
	number() {
		return Number(this.value);
	}
	boolean() {
		if (this.value === "false") return false;
		if (this.value === "0") return false;
		return Boolean(this.value);
	}
};
var AstroCookies = class {
	#request;
	#requestValues;
	#outgoing;
	#consumed;
	#logger;
	constructor(request, logger) {
		this.#request = request;
		this.#requestValues = null;
		this.#outgoing = null;
		this.#consumed = false;
		this.#logger = logger;
	}
	/**
	* Astro.cookies.delete(key) is used to delete a cookie. Using this method will result
	* in a Set-Cookie header added to the response.
	* @param key The cookie to delete
	* @param options Options related to this deletion, such as the path of the cookie.
	*/
	delete(key, options) {
		this.#ensureOutgoingMap().set(key, [
			DELETED_VALUE,
			stringifySetCookie({
				...options,
				name: key,
				value: DELETED_VALUE,
				expires: DELETED_EXPIRATION,
				maxAge: void 0
			}),
			false
		]);
	}
	/**
	* Astro.cookies.get(key) is used to get a cookie value. The cookie value is read from the
	* request. If you have set a cookie via Astro.cookies.set(key, value), the value will be taken
	* from that set call, overriding any values already part of the request.
	* @param key The cookie to get.
	* @returns An object containing the cookie value as well as convenience methods for converting its value.
	*/
	get(key, options = void 0) {
		if (this.#outgoing?.has(key)) {
			let [serializedValue, , isSetValue] = this.#outgoing.get(key);
			if (isSetValue) return new AstroCookie(serializedValue);
			else return;
		}
		const decode = options?.decode ?? decodeURIComponent;
		const values = this.#ensureParsed();
		if (key in values) {
			const value = values[key];
			if (value !== void 0) {
				let decodedValue;
				try {
					decodedValue = decode(value);
				} catch (_error) {
					decodedValue = value;
				}
				return new AstroCookie(decodedValue);
			}
		}
	}
	/**
	* Astro.cookies.has(key) returns a boolean indicating whether this cookie is either
	* part of the initial request or set via Astro.cookies.set(key)
	* @param key The cookie to check for.
	* @param _options This parameter is no longer used.
	* @returns
	*/
	has(key, _options) {
		if (this.#outgoing?.has(key)) {
			let [, , isSetValue] = this.#outgoing.get(key);
			return isSetValue;
		}
		return this.#ensureParsed()[key] !== void 0;
	}
	/**
	* Astro.cookies.set(key, value) is used to set a cookie's value. If provided
	* an object it will be stringified via JSON.stringify(value). Additionally you
	* can provide options customizing how this cookie will be set, such as setting httpOnly
	* in order to prevent the cookie from being read in client-side JavaScript.
	* @param key The name of the cookie to set.
	* @param value A value, either a string or other primitive or an object.
	* @param options Options for the cookie, such as the path and security settings.
	*/
	set(key, value, options) {
		if (this.#consumed) this.#logger.warn("SKIP_FORMAT", "Astro.cookies.set() was called after the cookies had already been sent to the browser.\nThis may have happened if this method was called in an imported component.\nPlease make sure that Astro.cookies.set() is only called in the frontmatter of the main page.");
		let serializedValue;
		if (typeof value === "string") serializedValue = value;
		else {
			let toStringValue = value.toString();
			if (toStringValue === Object.prototype.toString.call(value)) serializedValue = JSON.stringify(value);
			else serializedValue = toStringValue;
		}
		const { encode, ...attributes } = options ?? {};
		this.#ensureOutgoingMap().set(key, [
			serializedValue,
			stringifySetCookie({
				...attributes,
				name: key,
				value: serializedValue
			}, { encode }),
			true
		]);
		if (this.#request[responseSentSymbol]) throw new AstroError({ ...ResponseSentError });
	}
	/**
	* Merges a new AstroCookies instance into the current instance. Any new cookies
	* will be added to the current instance, overwriting any existing cookies with the same name.
	*/
	merge(cookies) {
		const outgoing = cookies.#outgoing;
		if (outgoing) for (const [key, value] of outgoing) this.#ensureOutgoingMap().set(key, value);
	}
	/**
	* Astro.cookies.header() returns an iterator for the cookies that have previously
	* been set by either Astro.cookies.set() or Astro.cookies.delete().
	* This method is primarily used by adapters to set the header on outgoing responses.
	* @returns
	*/
	*headers() {
		if (this.#outgoing == null) return;
		for (const [, value] of this.#outgoing) yield value[1];
	}
	/**
	* Marks the cookies as consumed and returns the header values.
	* After consumption, any subsequent `set()` calls will warn.
	*/
	consume() {
		this.#consumed = true;
		return this.headers();
	}
	/**
	* @deprecated Use the instance method `cookies.consume()` instead.
	* Kept for backward compatibility with adapters.
	*/
	static consume(cookies) {
		return cookies.consume();
	}
	#ensureParsed() {
		if (!this.#requestValues) this.#parse();
		if (!this.#requestValues) this.#requestValues = Object.create(null);
		return this.#requestValues;
	}
	#ensureOutgoingMap() {
		if (!this.#outgoing) this.#outgoing = /* @__PURE__ */ new Map();
		return this.#outgoing;
	}
	#parse() {
		const raw = this.#request.headers.get("cookie");
		if (!raw) return;
		this.#requestValues = parseCookie(raw, { decode: identity });
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cookies/response.js
var astroCookiesSymbol = Symbol.for("astro.cookies");
function attachCookiesToResponse(response, cookies) {
	Reflect.set(response, astroCookiesSymbol, cookies);
}
function getCookiesFromResponse(response) {
	let cookies = Reflect.get(response, astroCookiesSymbol);
	if (cookies != null) return cookies;
	else return;
}
function* getSetCookiesFromResponse(response) {
	const cookies = getCookiesFromResponse(response);
	if (!cookies) return [];
	for (const headerValue of cookies.consume()) yield headerValue;
	return [];
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/path.js
function pathHasLocale(path, locales) {
	const segments = path.split("/").map(normalizeThePath);
	for (const segment of segments) for (const locale of locales) if (typeof locale === "string") {
		if (normalizeTheLocale(segment) === normalizeTheLocale(locale)) return true;
	} else if (segment === locale.path) return true;
	return false;
}
/**
*
* Given a locale, this function:
* - replaces the `_` with a `-`;
* - transforms all letters to be lowercase;
*/
function normalizeTheLocale(locale) {
	return locale.replaceAll("_", "-").toLowerCase();
}
/**
*
* Given a path or path segment, this function:
* - removes the `.html` extension if it exists
*/
function normalizeThePath(path) {
	return path.endsWith(".html") ? path.slice(0, -5) : path;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/error-routes.js
function isLocalizedErrorRoute(route, status, locales) {
	if (!locales) return false;
	const suffix = `/${status}`;
	if (!route.endsWith(suffix)) return false;
	const localeSegment = route.slice(0, -suffix.length);
	if (!localeSegment || localeSegment.includes("/", 1)) return false;
	return pathHasLocale(localeSegment, locales);
}
function getErrorRoutePath(pathname, status, routes, locales, appendTrailingSlash = false) {
	const suffix = appendTrailingSlash ? "/" : "";
	if (locales) {
		const firstSegment = pathname.split("/").find(Boolean);
		if (firstSegment && pathHasLocale(`/${firstSegment}`, locales)) {
			const localized = `/${firstSegment}/${status}`;
			if (routes.some((route) => route.route === localized)) return `${localized}${suffix}`;
		}
	}
	return `/${status}${suffix}`;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/helpers.js
/**
* Function guard that checks if a route is redirect. If so, `RouteData.redirectRoute` and
* `RouteData.redirect` aren't `undefined` anymore
* @param route
*/
function routeIsRedirect(route) {
	return route?.type === "redirect";
}
/**
* True if the route represents a fallback entry.
*/
function routeIsFallback(route) {
	return route?.type === "fallback";
}
/**
* Give a route, it returns its fallback routes from a `list` of `RouteInfo[]`.
*
* It throws an error if no fallback routes were found. This means there's an error
* when we construct the list of routes
* @param route
* @param routeList
*/
function getFallbackRoute(route, routeList) {
	const fallbackRoute = routeList.find((r) => {
		if (route.route === "/" && r.routeData.route === "/") return true;
		return r.routeData.fallbackRoutes.find((f) => {
			return f.route === route.route;
		});
	});
	if (!fallbackRoute) throw new Error(`No fallback route found for route ${route.route}`);
	return fallbackRoute.routeData;
}
/**
* Return a user-provided 404 route if one exists.
*/
function getCustom404Route(manifestData) {
	return manifestData.routes.find((r) => isRoute404(r.route));
}
/**
* Return a user-provided 500 route if one exists.
*/
function getCustom500Route(manifestData) {
	return manifestData.routes.find((r) => isRoute500(r.route));
}
/**
* Whether `pathname` reached `routeData` through one of its i18n fallback
* routes rather than through the route's own pattern.
*/
function isFallbackRouteMatch(routeData, pathname) {
	if (routeData.pattern.test(pathname)) return false;
	return routeData.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
}
/**
* Computes the default HTTP status code a route renders with:
* `302` for i18n fallback matches, `404`/`500` for (possibly localized)
* error routes, `200` otherwise.
*/
function getDefaultStatusCode(manifest, routeData, pathname) {
	if (isFallbackRouteMatch(routeData, pathname)) return 302;
	const route = removeTrailingForwardSlash(routeData.route);
	const locales = manifest.i18n?.locales;
	if (isRoute404(route) || isLocalizedErrorRoute(route, 404, locales)) return 404;
	if (isRoute500(route) || isLocalizedErrorRoute(route, 500, locales)) return 500;
	return 200;
}
/**
* Returns true if the route definition contains `.html` as a static segment part,
* as is the case for routes like `[slug].html.astro`. Used to avoid stripping the
* `.html` suffix from pathnames that intentionally include it.
*/
function routeHasHtmlExtension(route) {
	return route.segments.some((segment) => segment.some((part) => !part.dynamic && part.content.includes(".html")));
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/redirects/component.js
var RedirectComponentInstance = { default() {
	return new Response(null, { status: 301 });
} };
var RedirectSinglePageBuiltModule = {
	page: () => Promise.resolve(RedirectComponentInstance),
	onRequest: (_, next) => next()
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/render/ssr-element.js
var URL_PARSE_BASE = "https://astro.build";
function splitAssetPath(path) {
	const parsed = new URL(path, URL_PARSE_BASE);
	return {
		pathname: !URL.canParse(path) && !path.startsWith("/") ? parsed.pathname.slice(1) : parsed.pathname,
		suffix: `${parsed.search}${parsed.hash}`
	};
}
function appendQueryParams(path, queryParams) {
	const queryString = queryParams.toString();
	if (!queryString) return path;
	const hashIndex = path.indexOf("#");
	const basePath = hashIndex === -1 ? path : path.slice(0, hashIndex);
	const hash = hashIndex === -1 ? "" : path.slice(hashIndex);
	return `${basePath}${basePath.includes("?") ? "&" : "?"}${queryString}${hash}`;
}
function createAssetLink(href, base, assetsPrefix, queryParams) {
	const { pathname, suffix } = splitAssetPath(href);
	let url = "";
	if (assetsPrefix) {
		const pf = getAssetsPrefix(fileExtension(pathname), assetsPrefix);
		url = joinPaths(pf, slash(pathname)) + suffix;
	} else if (base) url = prependForwardSlash(joinPaths(base, slash(pathname))) + suffix;
	else url = href;
	if (queryParams) url = appendQueryParams(url, queryParams);
	return url;
}
function createStylesheetElement(stylesheet, base, assetsPrefix, queryParams) {
	if (stylesheet.type === "inline") return {
		props: {},
		children: stylesheet.content
	};
	else return {
		props: {
			rel: "stylesheet",
			href: createAssetLink(stylesheet.src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
function createStylesheetElementSet(stylesheets, base, assetsPrefix, queryParams) {
	return new Set(stylesheets.map((s) => createStylesheetElement(s, base, assetsPrefix, queryParams)));
}
function createModuleScriptElement(script, base, assetsPrefix, queryParams) {
	if (script.type === "external") return createModuleScriptElementWithSrc(script.value, base, assetsPrefix, queryParams);
	else return {
		props: { type: "module" },
		children: script.value
	};
}
function createModuleScriptElementWithSrc(src, base, assetsPrefix, queryParams) {
	return {
		props: {
			type: "module",
			src: createAssetLink(src, base, assetsPrefix, queryParams)
		},
		children: ""
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/manifest/memo.js
function createManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	return {
		get(manifest) {
			if (cache.has(manifest)) return cache.get(manifest);
			const value = derive(manifest);
			cache.set(manifest, value);
			return value;
		},
		has(manifest) {
			return cache.has(manifest);
		},
		set(manifest, value) {
			cache.set(manifest, value);
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
/**
* Caches the PROMISE (single-flight: concurrent callers share one derivation).
* On rejection the entry is DELETED so the next call retries a failed lazy
* resolve instead of caching the failure forever.
*
* A caller that joins an existing derivation and sees it fail drops that entry
* and derives once more itself, so the second failure is the one it receives.
*/
function createAsyncManifestMemo(derive) {
	const cache = /* @__PURE__ */ new WeakMap();
	const start = (manifest) => {
		const promise = derive(manifest);
		cache.set(manifest, promise);
		promise.catch(() => {
			if (cache.get(manifest) === promise) cache.delete(manifest);
		});
		return promise;
	};
	return {
		get(manifest) {
			const shared = cache.get(manifest);
			if (!shared) return start(manifest);
			return shared.catch(() => {
				if (cache.get(manifest) === shared) cache.delete(manifest);
				return start(manifest);
			});
		},
		invalidate(manifest) {
			cache.delete(manifest);
		}
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/request-body.js
/**
* Shared utility for reading request bodies with a size limit.
* Used by both Actions and Server Islands to enforce `security.actionBodySizeLimit`
* and `security.serverIslandBodySizeLimit` respectively.
*/
/**
* Read the request body as a `Uint8Array`, enforcing a maximum size limit.
* Checks the `Content-Length` header for early rejection, then streams the body
* and tracks bytes received.
*
* @throws {BodySizeLimitError} if the body exceeds the configured limit
*/
async function readBodyWithLimit(request, limit) {
	const contentLengthHeader = request.headers.get("content-length");
	if (contentLengthHeader) {
		const contentLength = Number.parseInt(contentLengthHeader, 10);
		if (Number.isFinite(contentLength) && contentLength > limit) throw new BodySizeLimitError(limit);
	}
	if (!request.body) return /* @__PURE__ */ new Uint8Array();
	const reader = request.body.getReader();
	const chunks = [];
	let received = 0;
	while (true) {
		const { done, value } = await reader.read();
		if (done) break;
		if (value) {
			received += value.byteLength;
			if (received > limit) throw new BodySizeLimitError(limit);
			chunks.push(value);
		}
	}
	const buffer = new Uint8Array(received);
	let offset = 0;
	for (const chunk of chunks) {
		buffer.set(chunk, offset);
		offset += chunk.byteLength;
	}
	return buffer;
}
var BodySizeLimitError = class extends Error {
	limit;
	constructor(limit) {
		super(`Request body exceeds the configured limit of ${limit} bytes`);
		this.name = "BodySizeLimitError";
		this.limit = limit;
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/pattern.js
function getPattern(segments, base, addTrailingSlash) {
	const pathname = segments.map((segment) => {
		if (segment.length === 1 && segment[0].spread) return "(?:\\/(.*?))?";
		else return "\\/" + segment.map((part) => {
			if (part.spread) return "(.*?)";
			else if (part.dynamic) return "([^/]+?)";
			else return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]").replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
		}).join("");
	}).join("");
	const trailing = addTrailingSlash && segments.length ? getTrailingSlashPattern(addTrailingSlash) : "$";
	let initial = "\\/";
	if (addTrailingSlash === "never" && base !== "/" && pathname !== "") initial = "";
	return new RegExp(`^${pathname || initial}${trailing}`);
}
function getTrailingSlashPattern(addTrailingSlash) {
	if (addTrailingSlash === "always") return "\\/$";
	if (addTrailingSlash === "never") return "$";
	return "\\/?$";
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/server-islands/endpoint.js
var SERVER_ISLAND_COMPONENT = "_server-islands.astro";
function getServerIslandRoute(prefix) {
	return `${prefix}[name]`;
}
function badRequest(reason) {
	return new Response(null, {
		status: 400,
		statusText: "Bad request: " + reason
	});
}
var DEFAULT_BODY_SIZE_LIMIT = 1048576;
async function getRequestData(request, bodySizeLimit = DEFAULT_BODY_SIZE_LIMIT) {
	switch (request.method) {
		case "GET": {
			const params = new URL(request.url).searchParams;
			if (!params.has("s") || !params.has("e") || !params.has("p")) return badRequest("Missing required query parameters.");
			const encryptedSlots = params.get("s");
			return {
				encryptedComponentExport: params.get("e"),
				encryptedProps: params.get("p"),
				encryptedSlots
			};
		}
		case "POST": try {
			const body = await readBodyWithLimit(request, bodySizeLimit);
			const raw = new TextDecoder().decode(body);
			const data = JSON.parse(raw);
			if (Object.hasOwn(data, "slots") && typeof data.slots === "object") return badRequest("Plaintext slots are not allowed. Slots must be encrypted.");
			if (Object.hasOwn(data, "componentExport") && typeof data.componentExport === "string") return badRequest("Plaintext componentExport is not allowed. componentExport must be encrypted.");
			return data;
		} catch (e) {
			if (e instanceof BodySizeLimitError) return new Response(null, {
				status: 413,
				statusText: e.message
			});
			if (e instanceof SyntaxError) return badRequest("Request format is invalid.");
			throw e;
		}
		default: return new Response(null, { status: 405 });
	}
}
function createEndpoint(manifest) {
	const page = async (result) => {
		const params = result.params;
		if (!params.name) return new Response(null, {
			status: 400,
			statusText: "Bad request"
		});
		const componentId = params.name;
		const data = await getRequestData(result.request, manifest.serverIslandBodySizeLimit);
		if (data instanceof Response) return data;
		let imp = (await (await manifest.serverIslandMappings?.())?.serverIslandMap)?.get(componentId);
		if (!imp) return new Response(null, {
			status: 404,
			statusText: "Not found"
		});
		const key = await manifest.key;
		let componentExport;
		try {
			componentExport = await decryptString(key, data.encryptedComponentExport, `export:${componentId}`);
		} catch (_e) {
			return badRequest("Encrypted componentExport value is invalid.");
		}
		const encryptedProps = data.encryptedProps;
		let props = {};
		if (encryptedProps !== "") try {
			const propString = await decryptString(key, encryptedProps, `props:${componentId}`);
			props = JSON.parse(propString);
		} catch (_e) {
			return badRequest("Encrypted props value is invalid.");
		}
		let decryptedSlots = {};
		const encryptedSlots = data.encryptedSlots;
		if (encryptedSlots !== "") try {
			const slotsString = await decryptString(key, encryptedSlots, `slots:${componentId}`);
			decryptedSlots = JSON.parse(slotsString);
		} catch (_e) {
			return badRequest("Encrypted slots value is invalid.");
		}
		let Component = (await imp())[componentExport];
		const slots = {};
		for (const prop in decryptedSlots) slots[prop] = createSlotValueFromString(decryptedSlots[prop]);
		result.response.headers.set("X-Robots-Tag", "noindex");
		if (isAstroComponentFactory(Component)) {
			const ServerIsland = Component;
			Component = function(...args) {
				return ServerIsland.apply(this, args);
			};
			Object.assign(Component, ServerIsland);
			Component.propagation = "self";
		}
		result._metadata.routeHasPropagation = true;
		const renderPropagatedHead = () => markHTMLString(result._metadata.extraHead.join(""));
		return renderTemplate`${renderPropagatedHead}${renderComponent(result, "Component", Component, props, slots)}`;
	};
	page.isAstroComponentFactory = true;
	return {
		default: page,
		partial: true
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/template/4xx.js
/** Display all errors */
function template({ title, pathname, statusCode = 404, tabTitle, body }) {
	return `<!doctype html>
<html lang="en">
	<head>
		<meta charset="utf-8">
		<title>${tabTitle}</title>
		<style>
			:root {
				--gray-10: hsl(258, 7%, 10%);
				--gray-20: hsl(258, 7%, 20%);
				--gray-30: hsl(258, 7%, 30%);
				--gray-40: hsl(258, 7%, 40%);
				--gray-50: hsl(258, 7%, 50%);
				--gray-60: hsl(258, 7%, 60%);
				--gray-70: hsl(258, 7%, 70%);
				--gray-80: hsl(258, 7%, 80%);
				--gray-90: hsl(258, 7%, 90%);
				--black: #13151A;
				--accent-light: #E0CCFA;
			}

			* {
				box-sizing: border-box;
			}

			html {
				background: var(--black);
				color-scheme: dark;
				accent-color: var(--accent-light);
			}

			body {
				background-color: var(--gray-10);
				color: var(--gray-80);
				font-family: ui-monospace, Menlo, Monaco, "Cascadia Mono", "Segoe UI Mono", "Roboto Mono", "Oxygen Mono", "Ubuntu Monospace", "Source Code Pro", "Fira Mono", "Droid Sans Mono", "Courier New", monospace;
				line-height: 1.5;
				margin: 0;
			}

			a {
				color: var(--accent-light);
			}

			.center {
				display: flex;
				flex-direction: column;
				justify-content: center;
				align-items: center;
				height: 100vh;
				width: 100vw;
			}

			h1 {
				margin-bottom: 8px;
				color: white;
				font-family: system-ui, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";
				font-weight: 700;
				margin-top: 1rem;
				margin-bottom: 0;
			}

			.statusCode {
				color: var(--accent-light);
			}

			.astro-icon {
				height: 124px;
				width: 124px;
			}

			pre, code {
				padding: 2px 8px;
				background: rgba(0,0,0, 0.25);
				border: 1px solid rgba(255,255,255, 0.25);
				border-radius: 4px;
				font-size: 1.2em;
				margin-top: 0;
				max-width: 60em;
			}
		</style>
	</head>
	<body>
		<main class="center">
			<svg class="astro-icon" xmlns="http://www.w3.org/2000/svg" width="64" height="80" viewBox="0 0 64 80" fill="none"> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="white"/> <path d="M20.5253 67.6322C16.9291 64.3531 15.8793 57.4632 17.3776 52.4717C19.9755 55.6188 23.575 56.6157 27.3035 57.1784C33.0594 58.0468 38.7122 57.722 44.0592 55.0977C44.6709 54.7972 45.2362 54.3978 45.9045 53.9931C46.4062 55.4451 46.5368 56.9109 46.3616 58.4028C45.9355 62.0362 44.1228 64.8429 41.2397 66.9705C40.0868 67.8215 38.8669 68.5822 37.6762 69.3846C34.0181 71.8508 33.0285 74.7426 34.403 78.9491C34.4357 79.0516 34.4649 79.1541 34.5388 79.4042C32.6711 78.5705 31.3069 77.3565 30.2674 75.7604C29.1694 74.0757 28.6471 72.2121 28.6196 70.1957C28.6059 69.2144 28.6059 68.2244 28.4736 67.257C28.1506 64.8985 27.0406 63.8425 24.9496 63.7817C22.8036 63.7192 21.106 65.0426 20.6559 67.1268C20.6215 67.2865 20.5717 67.4446 20.5218 67.6304L20.5253 67.6322Z" fill="url(#paint0_linear_738_686)"/> <path d="M0 51.6401C0 51.6401 10.6488 46.4654 21.3274 46.4654L29.3786 21.6102C29.6801 20.4082 30.5602 19.5913 31.5538 19.5913C32.5474 19.5913 33.4275 20.4082 33.7289 21.6102L41.7802 46.4654C54.4274 46.4654 63.1076 51.6401 63.1076 51.6401C63.1076 51.6401 45.0197 2.48776 44.9843 2.38914C44.4652 0.935933 43.5888 0 42.4073 0H20.7022C19.5206 0 18.6796 0.935933 18.1251 2.38914C18.086 2.4859 0 51.6401 0 51.6401Z" fill="white"/> <defs> <linearGradient id="paint0_linear_738_686" x1="31.554" y1="75.4423" x2="39.7462" y2="48.376" gradientUnits="userSpaceOnUse"> <stop stop-color="#D83333"/> <stop offset="1" stop-color="#F041FF"/> </linearGradient> </defs> </svg>
			<h1>${statusCode ? `<span class="statusCode">${statusCode}: </span> ` : ""}<span class="statusMessage">${title}</span></h1>
			${body || `
				<pre>Path: ${escape(pathname)}</pre>
			`}
			</main>
	</body>
</html>`;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/internal/astro-designed-error-pages.js
var DEFAULT_404_ROUTE = {
	component: DEFAULT_404_COMPONENT,
	params: [],
	pattern: /^\/404\/?$/,
	prerender: false,
	pathname: "/404",
	segments: [[{
		content: "404",
		dynamic: false,
		spread: false
	}]],
	type: "page",
	route: "/404",
	fallbackRoutes: [],
	isIndex: false,
	origin: "internal",
	distURL: []
};
async function default404Page({ pathname }) {
	return new Response(template({
		statusCode: 404,
		title: "Not found",
		tabTitle: "404: Not Found",
		pathname
	}), {
		status: 404,
		headers: { "Content-Type": "text/html" }
	});
}
default404Page.isAstroComponentFactory = true;
var default404Instance = { default: default404Page };
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/default.js
function createDefaultRoutes(manifest) {
	const root = manifest.rootDir;
	return [{
		instance: default404Instance,
		matchesComponent: (filePath) => filePath.href === new URL(DEFAULT_404_COMPONENT, root).href,
		route: DEFAULT_404_ROUTE.route,
		component: DEFAULT_404_COMPONENT
	}, {
		instance: createEndpoint(manifest),
		matchesComponent: (filePath) => filePath.href === new URL(SERVER_ISLAND_COMPONENT, root).href,
		route: getServerIslandRoute(manifest.serverIslandRoutePrefix),
		component: SERVER_ISLAND_COMPONENT
	}];
}
var defaultRoutesMemo = createManifestMemo(createDefaultRoutes);
/** The built-in internal routes for a manifest, derived once per manifest. */
function getDefaultRoutes(manifest) {
	return defaultRoutesMemo.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/logger/manifest-logger.js
var loggers = /* @__PURE__ */ new WeakMap();
/**
* One identity-stable logger per manifest. Created on first access as a
* console logger at `manifest.logLevel`.
*
* The instance is never replaced: `getResolvedLogger` swaps the
* destination in place via `AstroLogger.setDestination`, so every holder
* (state-captured logger, adapterLogger's retained options) writes to the
* new destination immediately.
*/
function getLogger(manifest) {
	let logger = loggers.get(manifest);
	if (!logger) {
		logger = createConsoleLogger({ level: manifest.logLevel });
		loggers.set(manifest, logger);
	}
	return logger;
}
var resolvedLogger = createAsyncManifestMemo(async (manifest) => {
	const logger = getLogger(manifest);
	try {
		const destination = (await manifest.logger?.())?.default;
		if (destination) logger.setDestination(destination);
	} catch (error) {
		logger.error("config", "Failed to load the configured logger destination; continuing with the console logger.\n" + (error instanceof Error ? error.stack ?? error.message : String(error)));
	}
	return logger;
});
/**
* The manifest's logger with the user-configured destination (the
* `manifest.logger` thunk) resolved and applied via `setDestination` on the
* identity-stable logger. Memoized single-flight; awaited at request entry.
*
* Never rejects: a destination that fails to load is reported through the
* unswapped (console) logger, which stays in place — a broken custom
* destination cannot fail a request. Because the derivation always resolves,
* the memo's delete-on-rejection retry path never triggers: the thunk runs
* at most once per manifest.
*/
function getResolvedLogger(manifest) {
	return resolvedLogger.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/rewrite-validate.js
/**
* Creates the check `findRouteToRewrite` runs on a dynamic route whose
* `distURL` is empty. Returns `true` when `getStaticPaths()` produces the
* pathname, `false` when it throws `NoMatchingStaticPathFound`, and rethrows
* any other error so a broken `getStaticPaths()` is not hidden as a 404.
*/
function createRewriteRouteValidator(manifest, getComponentByRoute) {
	return async (route, pathname) => {
		try {
			await getProps({
				mod: await getComponentByRoute(manifest, route),
				routeData: route,
				routeCache: getRouteCache(manifest),
				pathname,
				logger: getLogger(manifest),
				serverLike: manifest.serverLike,
				base: manifest.base,
				trailingSlash: manifest.trailingSlash
			});
			return true;
		} catch (e) {
			if (isAstroError(e) && e.title === NoMatchingStaticPathFound.title) return false;
			throw e;
		}
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/request.js
/**
* Used by astro internals to create a web standard request object.
*
* The user of this function may provide the data in a runtime-agnostic way.
*
* This is used by the static build to create fake requests for prerendering, and by the dev server to convert node requests into the standard request object.
*/
function createRequest({ url, headers, method = "GET", body = void 0, logger, isPrerendered = false, routePattern, init }) {
	const headersObj = isPrerendered ? void 0 : headers instanceof Headers ? headers : new Headers(Object.entries(headers).filter(([name]) => !name.startsWith(":")));
	if (typeof url === "string") url = new URL(url);
	if (isPrerendered) url.search = "";
	const request = new Request(url, {
		method,
		headers: headersObj,
		body: isPrerendered ? null : body,
		...init
	});
	if (isPrerendered) {
		let _headers = request.headers;
		const { value, writable, ...headersDesc } = Object.getOwnPropertyDescriptor(request, "headers") || {};
		Object.defineProperty(request, "headers", {
			...headersDesc,
			get() {
				logger.warn(null, `\`Astro.request.headers\` was used when rendering the route \`${routePattern}'\`. \`Astro.request.headers\` is not available on prerendered pages. If you need access to request headers, make sure that the page is server-rendered using \`export const prerender = false;\` or by setting \`output\` to \`"server"\` in your Astro config to make all your pages server-rendered by default.`);
				return _headers;
			},
			set(newHeaders) {
				_headers = newHeaders;
			}
		});
	}
	return request;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/util/pathname.js
/**
* Thrown when a URL path is encoded so many times that we give up decoding it
* (see {@link validateAndDecodePathname}). When this happens we reject the
* request with a `400` instead of guessing the path. If we let a half-decoded
* path through, your middleware might check one path while Astro routes to a
* different one.
*/
var MultiLevelEncodingError = class extends Error {
	constructor() {
		super("URL encoding depth exceeded the maximum number of decode iterations");
		this.name = "MultiLevelEncodingError";
	}
};
/**
* How many times {@link validateAndDecodePathname} will decode a path before
* giving up. A normal URL is encoded once, or at most twice — for example a
* `[` (`%5B`) can arrive as `%255B` when a link is built from a value that was
* already encoded. A path that is still encoded after this many tries is
* almost certainly an attack, so we reject it instead of decoding again.
*/
var MAX_DECODE_ITERATIONS = 10;
/**
* Decodes a URL path over and over until it stops changing, so a path that was
* encoded several times ends up as a single, final path. This stops someone
* from sneaking a path like `/admin` past middleware by encoding it multiple
* times — middleware always sees the real, decoded path.
*
* @param pathname - The path to decode
* @returns The final, fully decoded path
* @throws Error if the path has broken encoding that can't be decoded at all
*   (for example a lone `%` that isn't followed by two hex digits)
* @throws MultiLevelEncodingError if the path is still changing after
*   {@link MAX_DECODE_ITERATIONS} tries (it was encoded too many times).
*   Handing back a half-decoded path here would bring back the security hole
*   this function exists to close.
*/
function validateAndDecodePathname(pathname) {
	let decoded;
	try {
		decoded = decodeURI(pathname);
	} catch (_e) {
		throw new Error("Invalid URL encoding");
	}
	let iterations = 0;
	while (decoded !== pathname) {
		if (iterations >= MAX_DECODE_ITERATIONS) throw new MultiLevelEncodingError();
		pathname = decoded;
		try {
			decoded = decodeURI(pathname);
		} catch {
			break;
		}
		iterations++;
	}
	return decoded;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/rewrite.js
/**
* Shared logic to retrieve the rewritten route. It returns a tuple that represents:
* 1. The new `Request` object. It contains `base`
* 2.
*/
async function findRouteToRewrite({ payload, routes, request, trailingSlash, buildFormat, base, outDir, validate }) {
	let newUrl = void 0;
	if (payload instanceof URL) newUrl = payload;
	else if (payload instanceof Request) newUrl = new URL(payload.url);
	else newUrl = new URL(collapseDuplicateSlashes(payload), new URL(request.url).origin);
	const { pathname, resolvedUrlPathname } = normalizeRewritePathname(newUrl.pathname, base, trailingSlash, buildFormat);
	newUrl.pathname = resolvedUrlPathname;
	const decodedPathname = validateAndDecodePathname(pathname);
	if (isRoute404(decodedPathname)) {
		const errorRoute = routes.find((route) => isRoute404(route.route));
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	if (isRoute500(decodedPathname)) {
		const errorRoute = routes.find((route) => isRoute500(route.route));
		if (errorRoute) return {
			routeData: errorRoute,
			newUrl,
			pathname: decodedPathname
		};
	}
	let foundRoute;
	let firstValidationError = null;
	for (const route of routes) if (route.pattern.test(decodedPathname)) {
		if (route.params && route.params.length !== 0) {
			if (route.distURL && route.distURL.length !== 0) {
				if (!route.distURL.find((url) => url.href.replace(outDir.toString(), "").replace(/(?:\/index\.html|\.html)$/, "") === trimSlashes(pathname))) continue;
			} else {
				let ownsPathname;
				try {
					ownsPathname = await validate(route, decodedPathname);
				} catch (error) {
					firstValidationError ??= error;
					continue;
				}
				if (!ownsPathname) continue;
			}
		}
		foundRoute = route;
		break;
	}
	if (foundRoute) return {
		routeData: foundRoute,
		newUrl,
		pathname: decodedPathname
	};
	else if (firstValidationError) throw firstValidationError;
	else {
		const custom404 = routes.find((route) => isRoute404(route.route));
		if (custom404) return {
			routeData: custom404,
			newUrl,
			pathname
		};
		else return {
			routeData: DEFAULT_404_ROUTE,
			newUrl,
			pathname
		};
	}
}
/**
* Utility function that creates a new `Request` with a new URL from an old `Request`.
*
* @param newUrl The new `URL`
* @param oldRequest The old `Request`
* @param isPrerendered It needs to be the flag of the previous routeData, before the rewrite
* @param logger
* @param routePattern
*/
function copyRequest(newUrl, oldRequest, isPrerendered, logger, routePattern) {
	const canHaveBody = oldRequest.method !== "GET" && oldRequest.method !== "HEAD";
	if (canHaveBody && oldRequest.bodyUsed) throw new AstroError(RewriteWithBodyUsed);
	return createRequest({
		url: newUrl,
		method: oldRequest.method,
		body: canHaveBody ? oldRequest.body : void 0,
		isPrerendered,
		logger,
		headers: isPrerendered ? {} : oldRequest.headers,
		routePattern,
		init: {
			referrer: oldRequest.referrer,
			referrerPolicy: oldRequest.referrerPolicy,
			mode: oldRequest.mode,
			credentials: oldRequest.credentials,
			cache: oldRequest.cache,
			redirect: oldRequest.redirect,
			integrity: oldRequest.integrity,
			signal: oldRequest.signal,
			keepalive: oldRequest.keepalive,
			duplex: "half"
		}
	});
}
function setOriginPathname(request, pathname, trailingSlash, buildFormat) {
	if (!pathname) pathname = "/";
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	let finalPathname;
	if (pathname === "/") finalPathname = "/";
	else if (shouldAppendSlash) finalPathname = appendForwardSlash(pathname);
	else finalPathname = removeTrailingForwardSlash(pathname);
	Reflect.set(request, originPathnameSymbol, encodeURIComponent(finalPathname));
}
function getOriginPathname(request) {
	const origin = Reflect.get(request, originPathnameSymbol);
	if (origin) return decodeURIComponent(origin);
	return new URL(request.url).pathname;
}
/**
* Pure function that normalizes a rewrite target pathname by stripping the base,
* handling trailing slashes, removing `.html` suffixes, and computing the final
* full URL pathname (with base re-prepended).
*/
function normalizeRewritePathname(urlPathname, base, trailingSlash, buildFormat) {
	let pathname = collapseDuplicateSlashes(urlPathname);
	const shouldAppendSlash = shouldAppendForwardSlash(trailingSlash, buildFormat);
	if (base !== "/") {
		if (urlPathname === base || urlPathname === removeTrailingForwardSlash(base)) pathname = "/";
		else if (urlPathname.startsWith(base)) {
			pathname = shouldAppendSlash ? appendForwardSlash(urlPathname) : removeTrailingForwardSlash(urlPathname);
			pathname = pathname.slice(base.length);
		}
	}
	pathname = prependForwardSlash(pathname);
	if (buildFormat === "file") pathname = pathname.replace(/\.html$/, "");
	let resolvedUrlPathname;
	if (base !== "/" && (pathname === "" || pathname === "/") && !shouldAppendSlash) resolvedUrlPathname = removeTrailingForwardSlash(base);
	else resolvedUrlPathname = joinPaths(...[base, pathname].filter(Boolean));
	return {
		pathname,
		resolvedUrlPathname
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/environment/production.js
async function getModuleForRoute(manifest, route) {
	for (const defaultRoute of getDefaultRoutes(manifest)) if (route.component === defaultRoute.component) return { page: () => Promise.resolve(defaultRoute.instance) };
	let routeToProcess = route;
	if (routeIsRedirect(route)) {
		if (route.redirectRoute) routeToProcess = route.redirectRoute;
		else return RedirectSinglePageBuiltModule;
	} else if (routeIsFallback(route)) routeToProcess = getFallbackRoute(route, manifest.routes);
	if (manifest.pageMap) {
		const importComponentInstance = manifest.pageMap.get(routeToProcess.component);
		if (!importComponentInstance) throw new Error(`Unexpectedly unable to find a component instance for route ${route.route}`);
		return await importComponentInstance();
	} else if (manifest.pageModule) return manifest.pageModule;
	throw new Error("Astro couldn't find the correct page to render, probably because it wasn't correctly mapped for SSR usage. This is an internal error, please file an issue.");
}
async function getComponentByRoute(manifest, routeData) {
	return (await getModuleForRoute(manifest, routeData)).page();
}
/**
* The production / bundled environment — the default when nothing is
* registered. A stateless module constant derived from the manifest alone.
*/
var productionEnvironment = {
	name: "production",
	runtimeMode: "production",
	defaultStreaming: () => true,
	async resolve(manifest, specifier) {
		if (!(specifier in manifest.entryModules)) throw new Error(`Unable to resolve [${specifier}]`);
		const bundlePath = manifest.entryModules[specifier];
		if (bundlePath.startsWith("data:") || bundlePath.length === 0) return bundlePath;
		else return createAssetLink(bundlePath, manifest.base, manifest.assetsPrefix);
	},
	async headElements(manifest, routeData) {
		const { assetsPrefix, base } = manifest;
		const routeInfo = manifest.routes.find((route) => route.routeData.route === routeData.route);
		const links = /* @__PURE__ */ new Set();
		const scripts = /* @__PURE__ */ new Set();
		const styles = createStylesheetElementSet(routeInfo?.styles ?? [], base, assetsPrefix);
		for (const script of routeInfo?.scripts ?? []) if ("stage" in script) {
			if (script.stage === "head-inline") scripts.add({
				props: {},
				children: script.children
			});
		} else scripts.add(createModuleScriptElement(script, base, assetsPrefix));
		return {
			links,
			styles,
			scripts
		};
	},
	componentMetadata() {},
	getComponentByRoute,
	getModuleForRoute,
	async tryRewrite(manifest, payload, request) {
		const { newUrl, pathname, routeData } = await findRouteToRewrite({
			payload,
			request,
			routes: manifest.routes.map((r) => r.routeData),
			trailingSlash: manifest.trailingSlash,
			buildFormat: manifest.buildFormat,
			base: manifest.base,
			outDir: manifest.serverLike ? manifest.buildClientDir : manifest.outDir,
			validate: createRewriteRouteValidator(manifest, getComponentByRoute)
		});
		return {
			newUrl,
			pathname,
			componentInstance: await getComponentByRoute(manifest, routeData),
			routeData
		};
	},
	getRenderers(manifest) {
		return manifest.renderers;
	},
	errorStrategy: "default",
	rendersRedirectPage: () => false,
	injectCspMetaTagsOnErrorPages: false,
	logsStreamErrors: true,
	logRequest() {}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/environment/index.js
var environments = /* @__PURE__ */ new WeakMap();
/**
* The environment for a manifest. Defaults to the production (bundled)
* implementation, which is derivable from the manifest alone — so a bare
* `new FetchState(request)` in a bundled worker needs no registration.
*/
function getEnvironment(manifest) {
	return environments.get(manifest) ?? productionEnvironment;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/generator.js
/**
* Sanitizes the parameters object by normalizing string values and replacing certain characters with their URL-encoded equivalents.
* @param {Record<string, string | number>} params - The parameters object to be sanitized.
* @returns {Record<string, string | number>} The sanitized parameters object.
*/
function sanitizeParams(params) {
	return Object.fromEntries(Object.entries(params).map(([key, value]) => {
		if (typeof value === "string") return [key, value.normalize().replace(/#/g, "%23").replace(/\?/g, "%3F")];
		return [key, value];
	}));
}
function getParameter(part, params) {
	if (part.spread) return params[part.content.slice(3)] ?? "";
	if (part.dynamic) {
		if (params[part.content] === void 0) throw new TypeError(`Missing parameter: ${part.content}`);
		return params[part.content];
	}
	return part.content.normalize().replace(/\?/g, "%3F").replace(/#/g, "%23").replace(/%5B/g, "[").replace(/%5D/g, "]");
}
function getSegment(segment, params) {
	const segmentPath = segment.map((part) => getParameter(part, params)).join("");
	return segmentPath ? collapseDuplicateLeadingSlashes("/" + segmentPath) : "";
}
function getRouteGenerator(segments, addTrailingSlash) {
	return (params = {}) => {
		const sanitizedParams = sanitizeParams(params ?? {});
		let trailing = "";
		if (addTrailingSlash === "always" && segments.length) trailing = "/";
		return segments.map((segment) => getSegment(segment, sanitizedParams)).join("") + trailing || "/";
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/internal/validation.js
var VALID_PARAM_TYPES = ["string", "undefined"];
/** Throws error for invalid parameter in getStaticPaths() response */
function validateGetStaticPathsParameter([key, value], route) {
	if (!VALID_PARAM_TYPES.includes(typeof value)) throw new AstroError({
		...GetStaticPathsInvalidRouteParam,
		message: GetStaticPathsInvalidRouteParam.message(key, value, typeof value),
		location: { file: route }
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/params.js
/**
* given a route's Params object, validate parameter
* values and create a stringified key for the route
* that can be used to match request routes
*/
function stringifyParams(params, route, trailingSlash) {
	if (route.type === "endpoint" && hasFileExtension(route.route)) trailingSlash = "never";
	const validatedParams = {};
	for (const [key, value] of Object.entries(params)) {
		validateGetStaticPathsParameter([key, value], route.component);
		if (value !== void 0) validatedParams[key] = trimSlashes(value);
	}
	return getRouteGenerator(route.segments, trailingSlash)(validatedParams);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/validation.js
/** Error for deprecated or malformed route components */
function validateDynamicRouteModule(mod, { ssr, route }) {
	if ((!ssr || route.prerender) && route.origin !== "internal" && !mod.getStaticPaths) throw new AstroError({
		...GetStaticPathsRequired,
		location: { file: route.component }
	});
}
/** Throw error and log warnings for malformed getStaticPaths() response */
function validateGetStaticPathsResult(result, route) {
	if (!Array.isArray(result)) throw new AstroError({
		...InvalidGetStaticPathsReturn,
		message: InvalidGetStaticPathsReturn.message(typeof result),
		location: { file: route.component }
	});
	result.forEach((pathObject) => {
		if (typeof pathObject === "object" && Array.isArray(pathObject) || pathObject === null) throw new AstroError({
			...InvalidGetStaticPathsEntry,
			message: InvalidGetStaticPathsEntry.message(Array.isArray(pathObject) ? "array" : typeof pathObject)
		});
		if (pathObject.params === void 0 || pathObject.params === null || pathObject.params && Object.keys(pathObject.params).length === 0) throw new AstroError({
			...GetStaticPathsExpectedParams,
			location: { file: route.component }
		});
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/render/paginate.js
function generatePaginateFunction(routeMatch, base, trailingSlash) {
	return function paginateUtility(data, args = {}) {
		const generate = getRouteGenerator(routeMatch.segments, trailingSlash);
		let { pageSize: _pageSize, params: _params, props: _props, format: _format } = args;
		const pageSize = _pageSize || 10;
		const paramName = "page";
		const additionalParams = _params || {};
		const additionalProps = _props || {};
		const formatUrl = _format || ((url) => url);
		let includesFirstPageNumber;
		if (routeMatch.params.includes(`...${paramName}`)) includesFirstPageNumber = false;
		else if (routeMatch.params.includes(`${paramName}`)) includesFirstPageNumber = true;
		else throw new AstroError({
			...PageNumberParamNotFound,
			message: PageNumberParamNotFound.message(paramName)
		});
		const lastPage = Math.max(1, Math.ceil(data.length / pageSize));
		return [...Array(lastPage).keys()].map((num) => {
			const pageNum = num + 1;
			const start = pageSize === Number.POSITIVE_INFINITY ? 0 : (pageNum - 1) * pageSize;
			const end = Math.min(start + pageSize, data.length);
			const params = {
				...additionalParams,
				[paramName]: includesFirstPageNumber || pageNum > 1 ? String(pageNum) : void 0
			};
			const current = formatUrl(addRouteBase(generate({ ...params }), base));
			const next = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(pageNum + 1)
			}), base));
			const prev = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: !includesFirstPageNumber && pageNum - 1 === 1 ? void 0 : String(pageNum - 1)
			}), base));
			const first = pageNum === 1 ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: includesFirstPageNumber ? "1" : void 0
			}), base));
			const last = pageNum === lastPage ? void 0 : formatUrl(addRouteBase(generate({
				...params,
				page: String(lastPage)
			}), base));
			return {
				params,
				props: {
					...additionalProps,
					page: {
						data: data.slice(start, end),
						start,
						end: end - 1,
						size: pageSize,
						total: data.length,
						currentPage: pageNum,
						lastPage,
						url: {
							current,
							next,
							prev,
							first,
							last
						}
					}
				}
			};
		});
	};
}
function addRouteBase(route, base) {
	let routeWithBase = joinPaths(base, route);
	if (routeWithBase === "") routeWithBase = "/";
	return routeWithBase;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/render/route-cache.js
async function callGetStaticPaths({ mod, route, routeCache, ssr, base, trailingSlash }) {
	const cached = routeCache.get(route);
	if (!mod) throw new Error("This is an error caused by Astro and not your code. Please file an issue.");
	if (cached?.staticPaths && cached.mod === mod) return cached.staticPaths;
	validateDynamicRouteModule(mod, {
		ssr,
		route
	});
	if (ssr && !route.prerender || route.origin === "internal") {
		const entry = Object.assign([], { keyed: /* @__PURE__ */ new Map() });
		routeCache.set(route, {
			...cached,
			mod,
			staticPaths: entry
		});
		return entry;
	}
	const keyedStaticPaths = await computeStaticPaths(mod, route, base, trailingSlash);
	routeCache.set(route, {
		mod,
		staticPaths: keyedStaticPaths
	});
	return keyedStaticPaths;
}
/** Replaces a partial entry with the full result, sharing one `getStaticPaths()` call between concurrent misses. */
function completeStaticPaths({ route, routeCache, base, trailingSlash }) {
	const cached = routeCache.get(route);
	if (!cached?.partial) return void 0;
	cached.complete ??= computeStaticPaths(cached.mod, route, base, trailingSlash).then((staticPaths) => {
		routeCache.set(route, {
			mod: cached.mod,
			staticPaths
		});
		return staticPaths;
	});
	return cached.complete;
}
async function computeStaticPaths(mod, route, base, trailingSlash) {
	let staticPaths = [];
	if (!mod.getStaticPaths) throw new Error("Unexpected Error.");
	staticPaths = await mod.getStaticPaths({
		paginate: generatePaginateFunction(route, base, trailingSlash),
		routePattern: route.route
	});
	validateGetStaticPathsResult(staticPaths, route);
	const keyedStaticPaths = Object.assign(staticPaths.slice(), { keyed: /* @__PURE__ */ new Map() });
	for (const sp of keyedStaticPaths) {
		const paramsKey = stringifyParams(sp.params, route, trailingSlash);
		keyedStaticPaths.keyed.set(paramsKey, sp);
	}
	return keyedStaticPaths;
}
/**
* Manage the route cache, responsible for caching data related to each route,
* including the result of calling getStaticPaths(). This gives route matching,
* params/props resolution, and prerender generation a shared static-path table.
*
* In dev, this cache intentionally survives requests. It is invalidated by route
* module identity changes after HMR or by explicit cache clears from content data
* changes, not by each request. Dev route matching can call getStaticPaths()
* before rendering, and render-time props resolution may ask for it again.
*/
var RouteCache = class {
	logger;
	cache = {};
	runtimeMode;
	constructor(logger, runtimeMode = "production") {
		this.logger = logger;
		this.runtimeMode = runtimeMode;
	}
	/** Clear the cache. */
	clearAll() {
		this.cache = {};
	}
	set(route, entry) {
		const key = this.key(route);
		const existing = this.cache[key];
		if (this.runtimeMode === "production" && existing?.staticPaths && !existing.partial) this.logger.warn(null, `Internal Warning: route cache overwritten. (${key})`);
		this.cache[key] = entry;
	}
	get(route) {
		return this.cache[this.key(route)];
	}
	key(route) {
		return `${route.route}_${route.component}`;
	}
};
var routeCaches = createManifestMemo((manifest) => new RouteCache(getLogger(manifest), getEnvironment(manifest).runtimeMode));
/**
* The `RouteCache` for a manifest. Cleared via
* `getRouteCache(manifest).clearAll()` on dev `astro:content-changed`.
*/
function getRouteCache(manifest) {
	return routeCaches.get(manifest);
}
function findPathItemByKey(staticPaths, params, route, logger, trailingSlash) {
	const paramsKey = stringifyParams(params, route, trailingSlash);
	const matchedStaticPath = staticPaths.keyed.get(paramsKey);
	if (matchedStaticPath) return matchedStaticPath;
	logger.debug("router", `findPathItemByKey() - Unexpected cache miss looking for ${paramsKey}`);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/render/params-and-props.js
async function getProps(opts) {
	const { logger, mod, routeData: route, routeCache, pathname, serverLike, base, trailingSlash } = opts;
	if (!route || route.pathname) return {};
	if (routeIsRedirect(route) || routeIsFallback(route) || route.component === "astro-default-404.astro") return {};
	const getStaticPathsOptions = {
		mod,
		route,
		routeCache,
		ssr: serverLike,
		base,
		trailingSlash
	};
	const staticPaths = await callGetStaticPaths(getStaticPathsOptions);
	const params = getParams(route, pathname);
	let matchedStaticPath = findPathItemByKey(staticPaths, params, route, logger, trailingSlash);
	if (!matchedStaticPath) {
		const allStaticPaths = await completeStaticPaths(getStaticPathsOptions);
		if (allStaticPaths) matchedStaticPath = findPathItemByKey(allStaticPaths, params, route, logger, trailingSlash);
	}
	if (!matchedStaticPath && route.origin !== "internal" && (serverLike ? route.prerender : true)) throw new AstroError({
		...NoMatchingStaticPathFound,
		message: NoMatchingStaticPathFound.message(pathname),
		hint: NoMatchingStaticPathFound.hint([route.component])
	});
	if (mod) validatePrerenderEndpointCollision(route, mod, params);
	return matchedStaticPath?.props ? { ...matchedStaticPath.props } : {};
}
/**
* When given a route with the pattern `/[x]/[y]/[z]/svelte`, and a pathname `/a/b/c/svelte`,
* returns the params object: { x: "a", y: "b", z: "c" }.
*/
function getParams(route, pathname) {
	if (!route.params.length) return {};
	const hasHtmlSuffix = pathname.endsWith(".html") && !routeHasHtmlExtension(route);
	const path = hasHtmlSuffix && route.type === "page" ? pathname.slice(0, -5) : pathname;
	const allPatterns = [route, ...route.fallbackRoutes].map((r) => r.pattern);
	let paramsMatch = allPatterns.map((pattern) => pattern.exec(path)).find((x) => x);
	if (!paramsMatch && hasHtmlSuffix && route.type !== "page") {
		const strippedPath = pathname.endsWith("/index.html") ? pathname.slice(0, -11) || "/" : pathname.slice(0, -5);
		paramsMatch = allPatterns.map((pattern) => pattern.exec(strippedPath)).find((x) => x);
	}
	if (!paramsMatch) return {};
	const params = {};
	route.params.forEach((key, i) => {
		if (key.startsWith("...")) params[key.slice(3)] = paramsMatch[i + 1] ? paramsMatch[i + 1] : void 0;
		else params[key] = paramsMatch[i + 1];
	});
	return params;
}
/**
* If we have an endpoint at `src/pages/api/[slug].ts` that's prerendered, and the `slug`
* is `undefined`, throw an error as we can't generate the `/api` file and `/api` directory
* at the same time. Using something like `[slug].json.ts` instead will work.
*/
function validatePrerenderEndpointCollision(route, mod, params) {
	if (route.type === "endpoint" && mod.getStaticPaths) {
		const lastSegment = route.segments[route.segments.length - 1];
		const paramValues = Object.values(params);
		const lastParam = paramValues[paramValues.length - 1];
		if (lastSegment.length === 1 && lastSegment[0].dynamic && lastParam === void 0) throw new AstroError({
			...PrerenderDynamicEndpointPathCollide,
			message: PrerenderDynamicEndpointPathCollide.message(route.route),
			hint: PrerenderDynamicEndpointPathCollide.hint(route.component),
			location: { file: route.component }
		});
	}
}
// node_modules/.pnpm/@astrojs+runtime@0.1.4/node_modules/@astrojs/runtime/dist/internal/core/render/slots.js
function getFunctionExpression(slot) {
	if (!slot) return;
	const expressions = slot?.expressions?.filter((e) => isRenderInstruction(e) === false || isRenderTemplateResult(e));
	if (expressions?.length !== 1) return;
	const expression = expressions[0];
	if (isRenderTemplateResult(expression)) return getFunctionExpression(expression);
	return expression;
}
var Slots = class {
	#result;
	#slots;
	#logger;
	constructor(result, slots, logger) {
		this.#result = result;
		this.#slots = slots;
		this.#logger = logger;
		if (slots) for (const key of Object.keys(slots)) {
			if (this[key] !== void 0) throw new AstroError({
				...ReservedSlotName,
				message: ReservedSlotName.message(key)
			});
			Object.defineProperty(this, key, {
				get() {
					return true;
				},
				enumerable: true
			});
		}
	}
	has(name) {
		if (!this.#slots) return false;
		return Boolean(this.#slots[name]);
	}
	async render(name, args = []) {
		if (!this.#slots || !this.has(name)) return;
		const result = this.#result;
		if (!Array.isArray(args)) this.#logger.warn(null, `Expected second parameter to be an array, received a ${typeof args}. If you're trying to pass an array as a single argument and getting unexpected results, make sure you're passing your array as an item of an array. Ex: Astro.slots.render('default', [["Hello", "World"]])`);
		else if (args.length > 0) {
			const slotValue = this.#slots[name];
			const component = typeof slotValue === "function" ? await slotValue(result) : await slotValue;
			const expression = getFunctionExpression(component);
			if (expression) {
				const slot = async () => typeof expression === "function" ? expression(...args) : expression;
				return await renderSlotToString(result, slot).then((res) => {
					return res;
				});
			}
			if (typeof component === "function") return await renderJSX(result, component(...args)).then((res) => res instanceof SlotString ? chunkToString(result, res) : res != null ? String(res) : res);
		}
		const content = await renderSlotToString(result, this.#slots[name]);
		return chunkToString(result, content);
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/csp/runtime.js
/**
* `existingDirective` is something like `img-src 'self'`. Same as `newDirective`.
*
* Returns `undefined` if no directive has been deduped
* @param existingDirective
* @param newDirective
*/
function deduplicateDirectiveValues(existingDirective, newDirective) {
	const [directiveName, ...existingValues] = existingDirective.split(/\s+/).filter(Boolean);
	const [newDirectiveName, ...newValues] = newDirective.split(/\s+/).filter(Boolean);
	if (directiveName !== newDirectiveName) return;
	return `${directiveName} ${Array.from(/* @__PURE__ */ new Set([...existingValues, ...newValues])).join(" ")}`;
}
function pushDirective(directives, newDirective) {
	if (directives.length === 0) return [newDirective];
	const finalDirectives = [];
	let matched = false;
	for (const directive of directives) {
		if (matched) {
			finalDirectives.push(directive);
			continue;
		}
		const result = deduplicateDirectiveValues(directive, newDirective);
		if (result) {
			finalDirectives.push(result);
			matched = true;
		} else finalDirectives.push(directive);
	}
	if (!matched) finalDirectives.push(newDirective);
	return finalDirectives;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/fallback.js
/**
* Compute fallback route for failed responses.
* Pure function - no APIContext, no Response objects, no URL objects.
*
* This function determines whether a failed request should be redirected or rewritten
* to a fallback locale based on the i18n configuration.
*/
function computeFallbackRoute(options) {
	const { pathname, responseStatus, fallback, fallbackType, locales, defaultLocale, strategy } = options;
	if (responseStatus !== 404) return { type: "none" };
	if (!fallback || Object.keys(fallback).length === 0) return { type: "none" };
	const segments = pathname.split("/");
	const urlLocale = segments.find((segment) => {
		for (const locale of locales) if (typeof locale === "string") {
			if (locale === segment) return true;
		} else if (locale.path === segment) return true;
		return false;
	});
	if (!urlLocale) return { type: "none" };
	if (!Object.keys(fallback).includes(urlLocale)) return { type: "none" };
	const pathFallbackLocale = fallback[urlLocale];
	const localeIndex = segments.indexOf(urlLocale);
	let newPathname;
	if (pathFallbackLocale === defaultLocale && strategy === "pathname-prefix-other-locales") {
		segments.splice(localeIndex, 1);
		newPathname = segments.join("/") || "/";
	} else {
		segments[localeIndex] = pathFallbackLocale;
		newPathname = segments.join("/");
	}
	return {
		type: fallbackType,
		pathname: newPathname
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/router.js
/**
* Router for i18n routing strategy decisions.
* Determines whether to continue, redirect, or return 404 based on pathname and locale.
*
* This is a pure class that returns decision objects (not HTTP Responses).
* The middleware layer is responsible for converting decisions to HTTP responses.
*/
var I18nRouter = class {
	#strategy;
	#defaultLocale;
	#locales;
	#base;
	#serverIslandRoutePrefix;
	#domains;
	constructor(options) {
		this.#strategy = options.strategy;
		this.#defaultLocale = options.defaultLocale;
		this.#locales = options.locales;
		this.#base = options.base === "/" ? "/" : removeTrailingForwardSlash(options.base || "");
		this.#serverIslandRoutePrefix = `${this.#base === "/" ? "" : this.#base}${options.serverIslandRoutePrefix ?? "/_server-islands/"}`;
		this.#domains = options.domains;
	}
	/**
	* Evaluate routing strategy for a pathname.
	* Returns decision object (not HTTP Response).
	*/
	match(pathname, context) {
		if (this.shouldSkipProcessing(pathname, context)) return { type: "continue" };
		switch (this.#strategy) {
			case "manual": return { type: "continue" };
			case "pathname-prefix-always": return this.matchPrefixAlways(pathname, context);
			case "domains-prefix-always":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlways(pathname, context);
			case "pathname-prefix-other-locales": return this.matchPrefixOtherLocales(pathname, context);
			case "domains-prefix-other-locales":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixOtherLocales(pathname, context);
			case "pathname-prefix-always-no-redirect": return this.matchPrefixAlwaysNoRedirect(pathname, context);
			case "domains-prefix-always-no-redirect":
				if (this.localeHasntDomain(context.currentLocale, context.currentDomain)) return { type: "continue" };
				return this.matchPrefixAlwaysNoRedirect(pathname, context);
			default: return { type: "continue" };
		}
	}
	/**
	* Check if i18n processing should be skipped for this request
	*/
	shouldSkipProcessing(pathname, context) {
		for (const page of STATUS_CODE_PAGES) if (pathname.includes(page)) return true;
		if (pathname.startsWith(this.#serverIslandRoutePrefix)) return true;
		if (context.isReroute) return true;
		if (context.routeType && context.routeType !== "page" && context.routeType !== "fallback") return true;
		return false;
	}
	/**
	* Strategy: pathname-prefix-always
	* All locales must have a prefix, including the default locale.
	*/
	matchPrefixAlways(pathname, context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return {
			type: "redirect",
			location: `${this.#base === "/" ? "" : this.#base}/${this.#defaultLocale}`
		};
		if (!context.allowUnprefixedPath && !pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-other-locales
	* Default locale has no prefix, other locales must have a prefix.
	*/
	matchPrefixOtherLocales(pathname, _context) {
		let pathnameContainsDefaultLocale = false;
		for (const segment of pathname.split("/")) if (normalizeTheLocale(segment) === normalizeTheLocale(this.#defaultLocale)) {
			pathnameContainsDefaultLocale = true;
			break;
		}
		if (pathnameContainsDefaultLocale) return {
			type: "notFound",
			location: pathname.replace(`/${this.#defaultLocale}`, "")
		};
		return { type: "continue" };
	}
	/**
	* Strategy: pathname-prefix-always-no-redirect
	* Like prefix-always but allows root to serve instead of redirecting
	*/
	matchPrefixAlwaysNoRedirect(pathname, context) {
		if (pathname === this.#base + "/" || pathname === this.#base) return { type: "continue" };
		if (!context.allowUnprefixedPath && !pathHasLocale(pathname, this.#locales)) return { type: "notFound" };
		return { type: "continue" };
	}
	/**
	* Check if the current locale doesn't belong to the configured domain.
	* Used for domain-based routing strategies.
	*/
	localeHasntDomain(currentLocale, currentDomain) {
		if (!this.#domains || !currentDomain) return false;
		if (!currentLocale) return false;
		const localesForDomain = this.#domains[currentDomain];
		if (!localesForDomain) return true;
		return !localesForDomain.includes(currentLocale);
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/i18n/handler.js
/**
* Pure compile from explicit values — used by `astro:i18n`'s manual-mode
* middleware wrapper (`src/i18n/middleware.ts`), which receives the values as
* arguments rather than reading a manifest.
*/
function compileI18n(i18n, base, trailingSlash, format, serverIslandRoutePrefix) {
	return {
		config: i18n,
		base,
		trailingSlash,
		format,
		router: new I18nRouter({
			strategy: i18n.strategy,
			defaultLocale: i18n.defaultLocale,
			locales: i18n.locales,
			base,
			serverIslandRoutePrefix,
			domains: i18n.domainLookupTable ? Object.keys(i18n.domainLookupTable).reduce((acc, domain) => {
				const locale = i18n.domainLookupTable[domain];
				if (!acc[domain]) acc[domain] = [];
				acc[domain].push(locale);
				return acc;
			}, {}) : void 0
		})
	};
}
var i18nMemo = createManifestMemo((manifest) => {
	const config = manifest.i18n;
	return config && config.strategy !== "manual" ? compileI18n(config, manifest.base, manifest.trailingSlash, manifest.buildFormat, manifest.serverIslandRoutePrefix) : null;
});
/**
* The compiled i18n post-processor for a manifest, or `null` when i18n is
* unset or the routing strategy is `manual`.
*/
function getI18n(manifest) {
	return i18nMemo.get(manifest);
}
/**
* Post-processes a rendered `Response` against the compiled i18n
* configuration, as an explicit step in `handleRequest` after the middleware
* chain returns. The manual-strategy public API (`astro:i18n.middleware(...)`)
* wraps this in a middleware-shaped closure.
*/
async function finalizeI18n(compiled, state, response) {
	markFeatureUsed(state.manifest, FetchFeatures.i18n);
	const i18n = compiled.config;
	if (state.skipErrorReroute && typeof i18n.fallback === "undefined") return response;
	if (state.responseRouteType !== "page" && state.responseRouteType !== "fallback") return response;
	const url = state.url;
	const currentLocale = state.computeCurrentLocale();
	const routeData = state.routeData;
	const isPrerendered = routeData.prerender;
	const routerContext = {
		currentLocale,
		currentDomain: url.hostname,
		routeType: state.responseRouteType,
		isReroute: false,
		allowUnprefixedPath: routeData.origin === "external" && !routeData.segments?.[0]?.some((part) => part.dynamic)
	};
	const routeDecision = compiled.router.match(url.pathname, routerContext);
	switch (routeDecision.type) {
		case "redirect": {
			let location = routeDecision.location;
			if (shouldAppendForwardSlash(compiled.trailingSlash, compiled.format)) location = appendForwardSlash(location);
			return new Response(null, {
				status: routeDecision.status ?? 302,
				headers: { Location: location }
			});
		}
		case "notFound": {
			if (isPrerendered) {
				const prerenderedRes = new Response(response.body, {
					status: 404,
					headers: response.headers
				});
				state.skipErrorReroute = true;
				if (routeDecision.location) prerenderedRes.headers.set("Location", routeDecision.location);
				return prerenderedRes;
			}
			const headers = new Headers();
			if (routeDecision.location) headers.set("Location", routeDecision.location);
			return new Response(null, {
				status: 404,
				headers
			});
		}
	}
	if (i18n.fallback && i18n.fallbackType) {
		const effectiveStatus = isMissingLocalePage(state, routeData, response) ? 404 : response.status;
		const fallbackDecision = computeFallbackRoute({
			pathname: url.pathname,
			responseStatus: effectiveStatus,
			currentLocale,
			fallback: i18n.fallback,
			fallbackType: i18n.fallbackType,
			locales: i18n.locales,
			defaultLocale: i18n.defaultLocale,
			strategy: i18n.strategy,
			base: compiled.base
		});
		switch (fallbackDecision.type) {
			case "redirect": return new Response(null, {
				status: 302,
				headers: { Location: fallbackDecision.pathname + url.search }
			});
			case "rewrite": try {
				return await state.rewrite(fallbackDecision.pathname + url.search);
			} catch {
				break;
			}
		}
	}
	return response;
}
/**
* Whether the render pipeline signals that the page does not exist in the
* requested locale. Two signals exist:
*
* - the fallback sentinel (`X-Astro-Route-Type: fallback`, status 500) for
*   routes of type `fallback`;
* - an on-demand page reached through one of its `fallbackRoutes`, which
*   renders with the `302` that `getDefaultStatusCode` assigns to such
*   matches and no `Location` (#18473; the status stopped being consumed
*   in #15704). A page that took over the response (an explicit redirect or
*   status) is not a missing page and is served as is.
*/
function isMissingLocalePage(state, routeData, response) {
	if (state.responseRouteType === "fallback") return true;
	return isFallbackRouteMatch(routeData, state.pathname) && response.status === 302 && !response.headers.has("Location");
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/index.js
/**
* Returns an array of only locales, by picking the `code`
* @param locales
*/
function getAllCodes(locales) {
	const result = [];
	for (const loopLocale of locales) if (typeof loopLocale === "string") result.push(loopLocale);
	else result.push(...loopLocale.codes);
	return result;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/i18n/utils.js
/**
* Parses the value of the `Accept-Language` header:
*
* More info: https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Accept-Language
*
* Complex example: `fr-CH, fr;q=0.9, en;q=0.8, de;q=0.7, *;q=0.5`
*
*/
function parseLocale(header) {
	if (header === "*") return [{
		locale: header,
		qualityValue: void 0
	}];
	const result = [];
	const localeValues = header.split(",").map((str) => str.trim());
	for (const localeValue of localeValues) {
		const split = localeValue.split(";").map((str) => str.trim());
		const localeName = split[0];
		const qualityValue = split[1];
		if (!split) continue;
		if (qualityValue && qualityValue.startsWith("q=")) {
			const qualityValueAsFloat = Number.parseFloat(qualityValue.slice(2));
			if (Number.isNaN(qualityValueAsFloat) || qualityValueAsFloat > 1) result.push({
				locale: localeName,
				qualityValue: void 0
			});
			else result.push({
				locale: localeName,
				qualityValue: qualityValueAsFloat
			});
		} else result.push({
			locale: localeName,
			qualityValue: void 0
		});
	}
	return result;
}
function sortAndFilterLocales(browserLocaleList, locales) {
	const normalizedLocales = getAllCodes(locales).map(normalizeTheLocale);
	return browserLocaleList.filter((browserLocale) => {
		if (browserLocale.locale !== "*") return normalizedLocales.includes(normalizeTheLocale(browserLocale.locale));
		return true;
	}).sort((a, b) => {
		const qa = a.locale === "*" ? a.qualityValue ?? 0 : a.qualityValue ?? 1;
		return (b.locale === "*" ? b.qualityValue ?? 0 : b.qualityValue ?? 1) - qa;
	});
}
/**
* Set the current locale by parsing the value passed from the `Accept-Header`.
*
* If multiple locales are present in the header, they are sorted by their quality value and the highest is selected as current locale.
*
*/
function computePreferredLocale(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = void 0;
	if (acceptHeader) {
		const firstResult = sortAndFilterLocales(parseLocale(acceptHeader), locales).at(0);
		if (firstResult && firstResult.locale !== "*") {
			outer: for (const currentLocale of locales) if (typeof currentLocale === "string") {
				if (normalizeTheLocale(currentLocale) === normalizeTheLocale(firstResult.locale)) {
					result = currentLocale;
					break;
				}
			} else for (const currentCode of currentLocale.codes) if (normalizeTheLocale(currentCode) === normalizeTheLocale(firstResult.locale)) {
				result = currentCode;
				break outer;
			}
		}
	}
	return result;
}
function computePreferredLocaleList(request, locales) {
	const acceptHeader = request.headers.get("Accept-Language");
	let result = [];
	if (acceptHeader) {
		const browserLocaleList = sortAndFilterLocales(parseLocale(acceptHeader), locales);
		if (browserLocaleList.length === 1 && browserLocaleList.at(0).locale === "*") return getAllCodes(locales);
		else if (browserLocaleList.length > 0) {
			for (const browserLocale of browserLocaleList) for (const loopLocale of locales) if (typeof loopLocale === "string") {
				if (normalizeTheLocale(loopLocale) === normalizeTheLocale(browserLocale.locale)) result.push(loopLocale);
			} else for (const code of loopLocale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(browserLocale.locale)) result.push(code);
		}
	}
	return result;
}
function computeCurrentLocale(pathname, locales, defaultLocale) {
	for (const segment of pathname.split("/").map(normalizeThePath)) for (const locale of locales) if (typeof locale === "string") {
		if (!segment.includes(locale)) continue;
		if (normalizeTheLocale(locale) === normalizeTheLocale(segment)) return locale;
	} else if (locale.path === segment) return locale.codes.at(0);
	else for (const code of locale.codes) if (normalizeTheLocale(code) === normalizeTheLocale(segment)) return code;
	for (const locale of locales) if (typeof locale === "string") {
		if (locale === defaultLocale) return locale;
	} else if (locale.path === defaultLocale) return locale.codes.at(0);
}
/**
* Check if any of the route's resolved param values match a configured locale.
* This handles dynamic routes like `[locale]` or `[...path]` where the locale
* isn't in a static segment of the route pathname.
*/
function computeCurrentLocaleFromParams(params, locales) {
	const byNormalizedCode = /* @__PURE__ */ new Map();
	const byPath = /* @__PURE__ */ new Map();
	for (const locale of locales) if (typeof locale === "string") byNormalizedCode.set(normalizeTheLocale(locale), locale);
	else {
		byPath.set(locale.path, locale.codes[0]);
		for (const code of locale.codes) byNormalizedCode.set(normalizeTheLocale(code), code);
	}
	for (const value of Object.values(params)) {
		if (!value) continue;
		const pathMatch = byPath.get(value);
		if (pathMatch) return pathMatch;
		const codeMatch = byNormalizedCode.get(normalizeTheLocale(value));
		if (codeMatch) return codeMatch;
	}
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/prepare-response.js
/**
* Appends cookies written via `Astro.cookie.set()` to the `Set-Cookie` header
* and marks the response as sent.
*
* This is a pure function with no dependencies on the app; it is shared by
* `handleRequest` and the various error handlers.
*/
function prepareResponse(response, { addCookieHeader }) {
	if (addCookieHeader) for (const setCookieHeaderValue of getSetCookiesFromResponse(response)) response.headers.append("set-cookie", setCookieHeaderValue);
	Reflect.set(response, responseSentSymbol$1, true);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/pages/handler.js
var EMPTY_SLOTS = Object.freeze({});
/**
* Handles dispatch of a matched route (endpoint / redirect / page / fallback)
* at the bottom of the middleware chain. This is a pure dispatch layer — it
* renders whatever route the `FetchState` currently points to without any
* rewrite logic. Rewrites are handled upstream: `executeRewrite()` for
* `Astro.rewrite()` and `handleMiddleware` for `next(payload)`.
*
* `handlePages` is the `next` callback that `handleMiddleware` invokes at
* the end of the middleware chain. Error handlers and the container also
* use it directly for the same dispatch behavior.
*/
async function handlePages(state, ctx) {
	const { logger, streaming } = state;
	state.resetResponseMetadata();
	let response;
	const componentInstance = await state.loadComponentInstance();
	switch (state.routeData.type) {
		case "endpoint":
			response = await renderEndpoint(componentInstance, ctx, state.routeData.prerender, logger, state);
			break;
		case "page": {
			const props = await state.getProps();
			const actionApiContext = state.getActionAPIContext();
			const result = await state.createResult(componentInstance, actionApiContext);
			try {
				response = await renderPage(result, componentInstance?.default, props, state.slots ?? EMPTY_SLOTS, streaming, state.routeData);
			} catch (e) {
				result.cancelled = true;
				throw e;
			}
			state.responseRouteType = "page";
			if (isRoute404(state.routeData.route) || isRoute500(state.routeData.route)) state.skipErrorReroute = true;
			break;
		}
		case "redirect": return new Response(null, {
			status: 404,
			headers: { [ASTRO_ERROR_HEADER]: "true" }
		});
		case "fallback":
			state.responseRouteType = "fallback";
			return new Response(null, { status: 500 });
	}
	const responseCookies = getCookiesFromResponse(response);
	if (responseCookies) state.cookies.merge(responseCookies);
	state.response = response;
	return response;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/match.js
/** Find matching route from pathname */
function matchRoute$1(pathname, manifest) {
	if (isRoute404(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute404(route.route));
		if (errorRoute) return errorRoute;
	}
	if (isRoute500(pathname)) {
		const errorRoute = manifest.routes.find((route) => isRoute500(route.route));
		if (errorRoute) return errorRoute;
	}
	return manifest.routes.find((route) => {
		return route.pattern.test(pathname) || route.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
	});
}
/**
* Determines if the given route matches a 404 or 500 error page.
*
* @param {RouteData} route - The route data to check.
* @returns {boolean} `true` if the route matches a 404 or 500 error page; otherwise, `false`.
*/
function isRoute404or500(route) {
	return isRoute404(route.route) || isRoute500(route.route);
}
/**
* Determines if a given route is associated with the server island component.
*
* @param {RouteData} route - The route data object to evaluate.
* @return {boolean} Returns true if the route's component is the server island component; otherwise, false.
*/
function isRouteServerIsland(route) {
	return route.component === SERVER_ISLAND_COMPONENT;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/astro-designed-error-pages.js
function ensure404Route(manifest) {
	if (!manifest.routes.some((route) => isRoute404(route.route))) manifest.routes.push(DEFAULT_404_ROUTE);
	return manifest;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/priority.js
/**
* Comparator for sorting routes in resolution order.
*
* The routes are sorted in by the following rules in order, following the first rule that
* applies:
* - More specific routes are sorted before less specific routes. Here, "specific" means
*   the number of segments in the route, so a parent route is always sorted after its children.
*   For example, `/foo/bar` is sorted before `/foo`.
*   Index routes, originating from a file named `index.astro`, are considered to have one more
*   segment than the URL they represent.
* - Static routes are sorted before dynamic routes.
*   For example, `/foo/bar` is sorted before `/foo/[bar]`.
* - Dynamic routes with single parameters are sorted before dynamic routes with rest parameters.
*   For example, `/foo/[bar]` is sorted before `/foo/[...bar]`.
* - Prerendered routes are sorted before non-prerendered routes.
* - Endpoints are sorted before pages.
*   For example, a file `/foo.ts` is sorted before `/bar.astro`.
* - If both routes are equal regarding all previous conditions, they are sorted alphabetically.
*   For example, `/bar` is sorted before `/foo`.
*   The definition of "alphabetically" is dependent on the default locale of the running system.
*/
function routeComparator(a, b) {
	const commonLength = Math.min(a.segments.length, b.segments.length);
	for (let index = 0; index < commonLength; index++) {
		const aSegment = a.segments[index];
		const bSegment = b.segments[index];
		const aIsStatic = aSegment.every((part) => !part.dynamic && !part.spread);
		const bIsStatic = bSegment.every((part) => !part.dynamic && !part.spread);
		if (aIsStatic && bIsStatic) {
			const aContent = aSegment.map((part) => part.content).join("");
			const bContent = bSegment.map((part) => part.content).join("");
			if (aContent !== bContent) return aContent.localeCompare(bContent);
		}
		if (aIsStatic !== bIsStatic) return aIsStatic ? -1 : 1;
		const aAllDynamic = aSegment.every((part) => part.dynamic);
		if (aAllDynamic !== bSegment.every((part) => part.dynamic)) return aAllDynamic ? 1 : -1;
		const aHasSpread = aSegment.some((part) => part.spread);
		if (aHasSpread !== bSegment.some((part) => part.spread)) return aHasSpread ? 1 : -1;
	}
	const aLength = a.segments.length;
	const bLength = b.segments.length;
	if (aLength !== bLength) {
		const aEndsInRest = a.segments.at(-1)?.some((part) => part.spread);
		const bEndsInRest = b.segments.at(-1)?.some((part) => part.spread);
		if (aEndsInRest !== bEndsInRest && Math.abs(aLength - bLength) === 1) {
			if (aLength > bLength && aEndsInRest) return 1;
			if (bLength > aLength && bEndsInRest) return -1;
		}
		return aLength > bLength ? -1 : 1;
	}
	if (a.type === "endpoint" !== (b.type === "endpoint")) return a.type === "endpoint" ? -1 : 1;
	return a.route.localeCompare(b.route);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/router.js
/**
* Matches request pathnames against a route list with base and trailing slash rules.
*/
var Router = class {
	#routes;
	#base;
	#baseWithoutTrailingSlash;
	#buildFormat;
	#trailingSlash;
	constructor(routes, options) {
		this.#routes = [...routes].sort(routeComparator);
		this.#base = normalizeBase(options.base);
		this.#baseWithoutTrailingSlash = removeTrailingForwardSlash(this.#base);
		this.#buildFormat = options.buildFormat;
		this.#trailingSlash = options.trailingSlash;
	}
	/**
	* Match an input pathname against the route list.
	* If allowWithoutBase is true, a non-base-prefixed path is still considered.
	*/
	match(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return {
			type: "redirect",
			location: normalized.redirect,
			status: 301
		};
		if (this.#base !== "/") {
			const baseWithSlash = `${this.#baseWithoutTrailingSlash}/`;
			if (this.#trailingSlash === "always" && (normalized.pathname === this.#baseWithoutTrailingSlash || normalized.pathname === this.#base)) return {
				type: "redirect",
				location: baseWithSlash,
				status: 301
			};
			if (this.#trailingSlash === "never" && normalized.pathname === baseWithSlash) return {
				type: "redirect",
				location: this.#baseWithoutTrailingSlash,
				status: 301
			};
		}
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult) {
			if (!allowWithoutBase) return {
				type: "none",
				reason: "outside-base"
			};
		}
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		const route = this.#routes.find((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
		if (!route) return {
			type: "none",
			reason: "no-match"
		};
		return {
			type: "match",
			route,
			params: getParams(route, pathname),
			pathname
		};
	}
	/**
	* Returns all routes that match the given pathname, in priority order.
	* Used when the first match (e.g. a prerendered route) cannot serve
	* the request and subsequent matches need to be tried.
	*/
	matchAll(inputPathname, { allowWithoutBase = false } = {}) {
		const normalized = getRedirectForPathname(inputPathname);
		if (normalized.redirect) return [];
		const baseResult = stripBase(normalized.pathname, this.#base, this.#baseWithoutTrailingSlash, this.#trailingSlash);
		if (!baseResult && !allowWithoutBase) return [];
		let pathname = baseResult ?? normalized.pathname;
		if (this.#buildFormat === "file") pathname = normalizeFileFormatPathname(pathname);
		return this.#routes.filter((candidate) => {
			if (candidate.pattern.test(pathname)) return true;
			return candidate.fallbackRoutes.some((fallbackRoute) => fallbackRoute.pattern.test(pathname));
		});
	}
};
/**
* Normalize a base path to a leading-slash form.
*/
function normalizeBase(base) {
	if (!base) return "/";
	if (base === "/") return base;
	return prependForwardSlash(base);
}
/**
* Provide a redirect target for pathnames that need correction.
* - Ensures a leading slash.
* - Collapses multiple leading slashes into a single slash redirect.
*/
function getRedirectForPathname(pathname) {
	let value = prependForwardSlash(pathname);
	if (value.startsWith("//")) return {
		pathname: value,
		redirect: `/${value.replace(/^\/+/, "")}`
	};
	return { pathname: value };
}
/**
* Strip the configured base from the pathname and account for trailing slash policies.
* Returns null if the pathname is outside the base or should be redirected elsewhere.
*/
function stripBase(pathname, base, baseWithoutTrailingSlash, trailingSlash) {
	if (base === "/") return pathname;
	const baseWithSlash = `${baseWithoutTrailingSlash}/`;
	if (pathname === baseWithoutTrailingSlash || pathname === base) return trailingSlash === "always" ? null : "/";
	if (pathname === baseWithSlash) return trailingSlash === "never" ? null : "/";
	if (pathname.startsWith(baseWithSlash)) return pathname.slice(baseWithoutTrailingSlash.length);
	return null;
}
/**
* Normalize file-format pathnames by removing .html and /index.html suffixes.
*/
function normalizeFileFormatPathname(pathname) {
	if (pathname.endsWith("/index.html")) {
		const trimmed = pathname.slice(0, -11);
		return trimmed === "" ? "/" : trimmed;
	}
	if (pathname.endsWith(".html")) {
		const trimmed = pathname.slice(0, -5);
		return trimmed === "" ? "/" : trimmed;
	}
	return pathname;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/route-table.js
function compileRouteTable(manifest, routes) {
	const routesList = ensure404Route({ routes });
	const router = new Router(routesList.routes, {
		base: manifest.base,
		trailingSlash: manifest.trailingSlash,
		buildFormat: manifest.buildFormat
	});
	return {
		routes: routesList.routes,
		router
	};
}
var routeTables = createManifestMemo((manifest) => compileRouteTable(manifest, (manifest.routes ?? []).map((route) => route.routeData)));
/**
* The route table for a manifest: the derived route list (with the default
* 404 ensured) and the compiled router. All route reads — matching, rewrites,
* custom-404 fallbacks, `manifestData` accessors — go through this single
* entry so dev HMR updates are visible to every consumer at once.
*/
function getRouteTable(manifest) {
	return routeTables.get(manifest);
}
/**
* Atomically replaces the route table for a manifest (dev `astro:routes-updated`).
* Runs `ensure404Route` on the new list, compiles a fresh `Router`, and swaps
* the memo entry in one step, so no consumer can observe a half-updated table.
*/
function updateRouteTable(manifest, routes) {
	routeTables.set(manifest, compileRouteTable(manifest, [...routes]));
}
/**
* Low-level route matching against the manifest routes. Returns the matched
* `RouteData` or `undefined`. Does not filter prerendered routes or check
* public assets — use the app-level match for that.
*/
function matchRoute(manifest, pathname) {
	const match = getRouteTable(manifest).router.match(pathname, { allowWithoutBase: true });
	if (match.type !== "match") return void 0;
	return match.route;
}
/**
* Returns all routes matching the given pathname, in priority order. Used when
* the first match cannot serve the request (e.g. a prerendered dynamic route
* that doesn't cover this specific path) and the caller needs to try
* subsequent matches.
*/
function matchAllRoutes(manifest, pathname) {
	return getRouteTable(manifest).router.matchAll(pathname, { allowWithoutBase: true });
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/provider.js
var cacheProviderMemo = createAsyncManifestMemo(async (manifest) => {
	if (manifest.cacheProvider) {
		const factory = (await manifest.cacheProvider())?.default || null;
		return factory ? factory(manifest.cacheConfig?.options) : null;
	}
	return null;
});
/** Resolves the cache provider from the manifest, `null` when none. */
function getCacheProvider(manifest) {
	return cacheProviderMemo.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/runtime/utils.js
/**
* Generate default cache response headers from CacheOptions.
* Used when the provider doesn't supply its own `setHeaders()`.
*/
function defaultSetHeaders(options) {
	const headers = new Headers();
	const directives = [];
	if (options.maxAge !== void 0) directives.push(`max-age=${options.maxAge}`);
	if (options.swr !== void 0) directives.push(`stale-while-revalidate=${options.swr}`);
	if (directives.length > 0) headers.set("CDN-Cache-Control", directives.join(", "));
	if (options.tags && options.tags.length > 0) headers.set("Cache-Tag", options.tags.join(", "));
	if (options.lastModified) headers.set("Last-Modified", options.lastModified.toUTCString());
	if (options.etag) headers.set("ETag", options.etag);
	return headers;
}
function isLiveDataEntry(value) {
	return value != null && typeof value === "object" && "id" in value && "data" in value && "cacheHint" in value;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/runtime/cache.js
var APPLY_HEADERS = Symbol.for("astro:cache:apply");
var IS_ACTIVE = Symbol.for("astro:cache:active");
var AstroCache = class {
	#options = {};
	#tags = /* @__PURE__ */ new Set();
	#disabled = false;
	#provider;
	enabled = true;
	constructor(provider) {
		this.#provider = provider;
	}
	set(input) {
		if (input === false) {
			this.#disabled = true;
			this.#tags.clear();
			this.#options = {};
			return;
		}
		this.#disabled = false;
		let options;
		if (isLiveDataEntry(input)) {
			if (!input.cacheHint) return;
			options = input.cacheHint;
		} else options = input;
		if ("maxAge" in options && options.maxAge !== void 0) this.#options.maxAge = options.maxAge;
		if ("swr" in options && options.swr !== void 0) this.#options.swr = options.swr;
		if ("etag" in options && options.etag !== void 0) this.#options.etag = options.etag;
		if (options.lastModified !== void 0) {
			if (!this.#options.lastModified || options.lastModified > this.#options.lastModified) this.#options.lastModified = options.lastModified;
		}
		if (options.tags) for (const tag of options.tags) this.#tags.add(tag);
	}
	get tags() {
		return [...this.#tags];
	}
	/**
	* Get the current cache options (read-only snapshot).
	* Includes all accumulated options: maxAge, swr, tags, etag, lastModified.
	*/
	get options() {
		return {
			...this.#options,
			tags: this.tags
		};
	}
	async invalidate(input) {
		if (!this.#provider) throw new AstroError(CacheNotEnabled);
		let options;
		if (isLiveDataEntry(input)) options = { tags: input.cacheHint?.tags ?? [] };
		else options = input;
		return this.#provider.invalidate(options);
	}
	/** @internal */
	[APPLY_HEADERS](response, request) {
		if (this.#disabled) return;
		const finalOptions = {
			...this.#options,
			tags: this.tags
		};
		if (finalOptions.maxAge === void 0 && !finalOptions.tags?.length) return;
		const headers = this.#provider?.setHeaders?.(finalOptions, request) ?? defaultSetHeaders(finalOptions);
		for (const [key, value] of headers) response.headers.set(key, value);
		if (!response.headers.has("Cache-Control") && !response.headers.has("Expires") && (response.headers.has("Last-Modified") || response.headers.has("ETag"))) response.headers.set("Cache-Control", "no-cache");
	}
	/** @internal */
	get [IS_ACTIVE]() {
		return !this.#disabled && (this.#options.maxAge !== void 0 || this.#tags.size > 0);
	}
};
/**
* Apply cache headers to a response.
*/
function applyCacheHeaders(cache, response, request) {
	if (APPLY_HEADERS in cache) cache[APPLY_HEADERS](response, request);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/runtime/noop.js
/**
* A no-op cache implementation used in dev mode when cache is configured.
* The API is available so user code doesn't need conditional checks,
* but nothing is actually cached.
*/
var EMPTY_OPTIONS = Object.freeze({ tags: [] });
var NoopAstroCache = class {
	enabled = false;
	set() {}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {}
};
var hasWarned = false;
/**
* A no-op cache used when cache is not configured.
* Logs a warning on first use instead of throwing, so libraries
* can call cache methods without needing try/catch.
* `invalidate()` still throws since it implies the caller
* expects purging to actually work.
*/
var DisabledAstroCache = class {
	enabled = false;
	#logger;
	constructor(logger) {
		this.#logger = logger;
	}
	#warn() {
		if (!hasWarned) {
			hasWarned = true;
			this.#logger?.warn("cache", "`cache.set()` was called but caching is not enabled. Configure a cache provider in your Astro config under `cache` to enable caching.");
		}
	}
	set() {
		this.#warn();
	}
	get tags() {
		return [];
	}
	get options() {
		return EMPTY_OPTIONS;
	}
	async invalidate() {
		throw new AstroError(CacheNotEnabled);
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/routing/parts.js
var ROUTE_DYNAMIC_SPLIT = /\[(.+?\(.+?\)|.+?)\]/;
var ROUTE_SPREAD = /^\.{3}.+$/;
function getParts(part, file) {
	const result = [];
	part.split(ROUTE_DYNAMIC_SPLIT).map((str, i) => {
		if (!str) return;
		const dynamic = i % 2 === 1;
		const [, content] = dynamic ? /([^(]+)$/.exec(str) || [null, null] : [null, str];
		if (!content || dynamic && !/^(?:\.\.\.)?[\w$]+$/.test(content)) throw new Error(`Invalid route ${file} — parameter name must match /^[a-zA-Z0-9_$]+$/`);
		result.push({
			content,
			dynamic,
			spread: dynamic && ROUTE_SPREAD.test(content)
		});
	});
	return result;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/runtime/route-matching.js
/**
* Compile config-level cache route patterns into RegExps.
* The result is memoized on the pipeline — this function is only called once,
* on the first request that needs route matching.
* Returns compiled patterns sorted by Astro's standard route priority (most specific first).
*/
function compileCacheRoutes(routes, base, trailingSlash) {
	const compiled = Object.entries(routes).map(([path, options]) => {
		const segments = removeLeadingForwardSlash(path).split("/").filter(Boolean).map((s) => getParts(s, path));
		return {
			pattern: getPattern(segments, base, trailingSlash),
			options,
			segments,
			route: path
		};
	});
	compiled.sort((a, b) => routeComparator({
		segments: a.segments,
		route: a.route,
		type: "page"
	}, {
		segments: b.segments,
		route: b.route,
		type: "page"
	}));
	return compiled;
}
/**
* Called per-request to find the first matching cache rule for a given pathname.
*/
function matchCacheRoute(pathname, compiledRoutes) {
	for (const route of compiledRoutes) if (route.pattern.test(pathname)) return route.options;
	return null;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/cache/handler.js
var CACHE_KEY = "cache";
/**
* Registers a cache provider on the given `FetchState`. When
* `state.resolve('cache')` is first called, the appropriate cache
* implementation is created (disabled, noop for dev, or real).
*
* Returns synchronously when cache is not configured or in dev mode.
*/
function provideCache(state) {
	const manifest = state.manifest;
	if (!manifest.cacheConfig) {
		state.provide(CACHE_KEY, { create: () => new DisabledAstroCache(state.logger) });
		return;
	}
	if (getEnvironment(manifest).runtimeMode === "development") {
		state.provide(CACHE_KEY, { create: () => new NoopAstroCache() });
		return;
	}
	return provideCacheAsync(state, manifest);
}
async function provideCacheAsync(state, manifest) {
	const cacheProvider = await getCacheProvider(manifest);
	state.provide(CACHE_KEY, { create() {
		const cache = new AstroCache(cacheProvider);
		if (manifest.cacheConfig?.routes) {
			const matched = matchCacheRoute(state.pathname, getCompiledCacheRoutes(manifest));
			if (matched) cache.set(matched);
		}
		return cache;
	} });
}
/**
* Wraps a render callback with cache provider logic. Handles both
* runtime caching (onRequest) and CDN-based providers (headers only).
*
* - When a cache provider with `onRequest` is configured, the callback
*   is wrapped so the provider can serve from cache or fall through.
* - When only CDN headers are needed, the callback runs directly and
*   cache headers are applied to the response.
* - When no cache provider is configured, the callback runs as-is.
*
* Cache headers (`CDN-Cache-Control`, `Cache-Tag`) are stripped from
* the final response after the runtime provider has read them.
*/
async function handleCache(state, next) {
	markFeatureUsed(state.manifest, FetchFeatures.cache);
	if (!state.manifest.cacheProvider) return next();
	const cache = state.resolve(CACHE_KEY);
	const cacheProvider = await getCacheProvider(state.manifest);
	if (cacheProvider?.onRequest) {
		const response = await cacheProvider.onRequest({
			request: state.request,
			url: new URL(state.request.url),
			waitUntil: state.renderOptions.waitUntil,
			logger: {
				info(msg) {
					state.logger.info("cache", msg);
				},
				warn(msg) {
					state.logger.warn("cache", msg);
				},
				error(msg) {
					state.logger.error("cache", msg);
				}
			}
		}, async () => {
			const res = await next();
			applyCacheHeaders(cache, res, state.request);
			return res;
		});
		response.headers.delete("CDN-Cache-Control");
		response.headers.delete("Cache-Tag");
		return response;
	}
	const response = await next();
	applyCacheHeaders(cache, response, state.request);
	return response;
}
var compiledCacheRoutesMemo = createManifestMemo((manifest) => manifest.cacheConfig?.routes ? compileCacheRoutes(manifest.cacheConfig.routes, manifest.base, manifest.trailingSlash) : []);
/**
* Config-level cache routes compiled from `manifest.cacheConfig`, derived
* lazily on the first cache-seeded request.
*/
function getCompiledCacheRoutes(manifest) {
	return compiledCacheRoutesMemo.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/session/driver.js
var sessionDriverMemo = createAsyncManifestMemo(async (manifest) => {
	if (manifest.sessionDriver) return (await manifest.sessionDriver())?.default || null;
	return null;
});
/** Resolves the session driver factory from the manifest, `null` when none. */
function getSessionDriver(manifest) {
	return sessionDriverMemo.get(manifest);
}
// node_modules/.pnpm/destr@2.0.5/node_modules/destr/dist/index.mjs
var suspectProtoRx = /"(?:_|\\u0{2}5[Ff]){2}(?:p|\\u0{2}70)(?:r|\\u0{2}72)(?:o|\\u0{2}6[Ff])(?:t|\\u0{2}74)(?:o|\\u0{2}6[Ff])(?:_|\\u0{2}5[Ff]){2}"\s*:/;
var suspectConstructorRx = /"(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)"\s*:/;
var JsonSigRx = /^\s*["[{]|^\s*-?\d{1,16}(\.\d{1,17})?([Ee][+-]?\d+)?\s*$/;
function jsonParseTransform(key, value) {
	if (key === "__proto__" || key === "constructor" && value && typeof value === "object" && "prototype" in value) {
		warnKeyDropped(key);
		return;
	}
	return value;
}
function warnKeyDropped(key) {
	console.warn(`[destr] Dropping "${key}" key to prevent prototype pollution.`);
}
function destr(value, options = {}) {
	if (typeof value !== "string") return value;
	if (value[0] === "\"" && value[value.length - 1] === "\"" && value.indexOf("\\") === -1) return value.slice(1, -1);
	const _value = value.trim();
	if (_value.length <= 9) switch (_value.toLowerCase()) {
		case "true": return true;
		case "false": return false;
		case "undefined": return;
		case "null": return null;
		case "nan": return NaN;
		case "infinity": return Number.POSITIVE_INFINITY;
		case "-infinity": return Number.NEGATIVE_INFINITY;
	}
	if (!JsonSigRx.test(value)) {
		if (options.strict) throw new SyntaxError("[destr] Invalid JSON");
		return value;
	}
	try {
		if (suspectProtoRx.test(value) || suspectConstructorRx.test(value)) {
			if (options.strict) throw new Error("[destr] Possible prototype pollution");
			return JSON.parse(value, jsonParseTransform);
		}
		return JSON.parse(value);
	} catch (error) {
		if (options.strict) throw error;
		return value;
	}
}
// node_modules/.pnpm/unstorage@1.17.6/node_modules/unstorage/dist/shared/unstorage.lWbgcyKt.mjs
function wrapToPromise(value) {
	if (!value || typeof value.then !== "function") return Promise.resolve(value);
	return value;
}
function asyncCall(function_, ...arguments_) {
	try {
		return wrapToPromise(function_(...arguments_));
	} catch (error) {
		return Promise.reject(error);
	}
}
function isPrimitive(value) {
	const type = typeof value;
	return value === null || type !== "object" && type !== "function";
}
function isPureObject(value) {
	const proto = Object.getPrototypeOf(value);
	return !proto || proto.isPrototypeOf(Object);
}
function stringify$1(value) {
	if (isPrimitive(value)) return String(value);
	if (isPureObject(value) || Array.isArray(value)) return JSON.stringify(value);
	if (typeof value.toJSON === "function") return stringify$1(value.toJSON());
	throw new Error("[unstorage] Cannot stringify value!");
}
var BASE64_PREFIX = "base64:";
function serializeRaw(value) {
	if (typeof value === "string") return value;
	return BASE64_PREFIX + base64Encode(value);
}
function deserializeRaw(value) {
	if (typeof value !== "string") return value;
	if (!value.startsWith(BASE64_PREFIX)) return value;
	return base64Decode(value.slice(7));
}
function base64Decode(input) {
	if (globalThis.Buffer) return Buffer.from(input, "base64");
	return Uint8Array.from(globalThis.atob(input), (c) => c.codePointAt(0));
}
function base64Encode(input) {
	if (globalThis.Buffer) return Buffer.from(input).toString("base64");
	return globalThis.btoa(String.fromCodePoint(...input));
}
function normalizeKey(key) {
	if (!key) return "";
	return key.split("?")[0]?.replace(/[/\\]/g, ":").replace(/:+/g, ":").replace(/^:|:$/g, "") || "";
}
function hasDotSegment(key) {
	return key.split(":").some((segment) => segment === "." || segment === "..");
}
function joinKeys(...keys) {
	return normalizeKey(keys.join(":"));
}
function normalizeBaseKey(base) {
	base = normalizeKey(base);
	return base ? base + ":" : "";
}
function filterKeyByDepth(key, depth) {
	if (depth === void 0) return true;
	let substrCount = 0;
	let index = key.indexOf(":");
	while (index > -1) {
		substrCount++;
		index = key.indexOf(":", index + 1);
	}
	return substrCount <= depth;
}
function filterKeyByBase(key, base) {
	if (base) return key.startsWith(base) && key[key.length - 1] !== "$";
	return key[key.length - 1] !== "$";
}
// node_modules/.pnpm/unstorage@1.17.6/node_modules/unstorage/dist/index.mjs
function defineDriver(factory) {
	return factory;
}
var DRIVER_NAME = "memory";
var memory = defineDriver(() => {
	const data = /* @__PURE__ */ new Map();
	return {
		name: DRIVER_NAME,
		getInstance: () => data,
		hasItem(key) {
			return data.has(key);
		},
		getItem(key) {
			return data.get(key) ?? null;
		},
		getItemRaw(key) {
			return data.get(key) ?? null;
		},
		setItem(key, value) {
			data.set(key, value);
		},
		setItemRaw(key, value) {
			data.set(key, value);
		},
		removeItem(key) {
			data.delete(key);
		},
		getKeys() {
			return [...data.keys()];
		},
		clear() {
			data.clear();
		},
		dispose() {
			data.clear();
		}
	};
});
function createStorage(options = {}) {
	const context = {
		mounts: { "": options.driver || memory() },
		mountpoints: [""],
		watching: false,
		watchListeners: [],
		unwatch: {}
	};
	const normalizeItemKey = (key) => {
		const normalizedKey = normalizeKey(key);
		if (!normalizedKey || hasDotSegment(normalizedKey)) throw new Error(`[unstorage] Invalid key: ${JSON.stringify(key)}`);
		return normalizedKey;
	};
	const normalizeBase = (base) => {
		const normalizedBase = normalizeBaseKey(base);
		if (hasDotSegment(normalizedBase)) throw new Error(`[unstorage] Invalid base: ${JSON.stringify(base)}`);
		return normalizedBase;
	};
	const getMount = (key) => {
		for (const base of context.mountpoints) if (key.startsWith(base)) return {
			base,
			relativeKey: key.slice(base.length),
			driver: context.mounts[base]
		};
		return {
			base: "",
			relativeKey: key,
			driver: context.mounts[""]
		};
	};
	const getMounts = (base, includeParent) => {
		return context.mountpoints.filter((mountpoint) => mountpoint.startsWith(base) || includeParent && base.startsWith(mountpoint)).map((mountpoint) => ({
			relativeBase: base.length > mountpoint.length ? base.slice(mountpoint.length) : void 0,
			mountpoint,
			driver: context.mounts[mountpoint]
		}));
	};
	const onChange = (event, key) => {
		if (!context.watching) return;
		key = normalizeKey(key);
		for (const listener of context.watchListeners) listener(event, key);
	};
	const startWatch = async () => {
		if (context.watching) return;
		context.watching = true;
		for (const mountpoint in context.mounts) context.unwatch[mountpoint] = await watch(context.mounts[mountpoint], onChange, mountpoint);
	};
	const stopWatch = async () => {
		if (!context.watching) return;
		for (const mountpoint in context.unwatch) await context.unwatch[mountpoint]();
		context.unwatch = {};
		context.watching = false;
	};
	const runBatch = (items, commonOptions, cb) => {
		const batches = /* @__PURE__ */ new Map();
		const getBatch = (mount) => {
			let batch = batches.get(mount.base);
			if (!batch) {
				batch = {
					driver: mount.driver,
					base: mount.base,
					items: []
				};
				batches.set(mount.base, batch);
			}
			return batch;
		};
		for (const item of items) {
			const isStringItem = typeof item === "string";
			const key = normalizeItemKey(isStringItem ? item : item.key);
			const value = isStringItem ? void 0 : item.value;
			const options2 = isStringItem || !item.options ? commonOptions : {
				...commonOptions,
				...item.options
			};
			const mount = getMount(key);
			getBatch(mount).items.push({
				key,
				value,
				relativeKey: mount.relativeKey,
				options: options2
			});
		}
		return Promise.all([...batches.values()].map((batch) => cb(batch))).then((r) => r.flat());
	};
	const storage = {
		async hasItem(key, opts = {}) {
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			return asyncCall(driver.hasItem, relativeKey, opts);
		},
		async getItem(key, opts = {}) {
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			return asyncCall(driver.getItem, relativeKey, opts).then((value) => destr(value));
		},
		async getItems(items, commonOptions = {}) {
			return runBatch(items, commonOptions, (batch) => {
				if (batch.driver.getItems) return asyncCall(batch.driver.getItems, batch.items.map((item) => ({
					key: item.relativeKey,
					options: item.options
				})), commonOptions).then((r) => r.map((item) => ({
					key: joinKeys(batch.base, item.key),
					value: destr(item.value)
				})));
				return Promise.all(batch.items.map((item) => {
					return asyncCall(batch.driver.getItem, item.relativeKey, item.options).then((value) => ({
						key: item.key,
						value: destr(value)
					}));
				}));
			});
		},
		async getItemRaw(key, opts = {}) {
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			if (driver.getItemRaw) return asyncCall(driver.getItemRaw, relativeKey, opts);
			return asyncCall(driver.getItem, relativeKey, opts).then((value) => deserializeRaw(value));
		},
		async setItem(key, value, opts = {}) {
			if (value === void 0) return storage.removeItem(key);
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			if (!driver.setItem) return;
			await asyncCall(driver.setItem, relativeKey, stringify$1(value), opts);
			if (!driver.watch) onChange("update", key);
		},
		async setItems(items, commonOptions) {
			await runBatch(items, commonOptions, async (batch) => {
				if (batch.driver.setItems) return asyncCall(batch.driver.setItems, batch.items.map((item) => ({
					key: item.relativeKey,
					value: stringify$1(item.value),
					options: item.options
				})), commonOptions);
				if (!batch.driver.setItem) return;
				await Promise.all(batch.items.map((item) => {
					return asyncCall(batch.driver.setItem, item.relativeKey, stringify$1(item.value), item.options);
				}));
			});
		},
		async setItemRaw(key, value, opts = {}) {
			if (value === void 0) return storage.removeItem(key, opts);
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			if (driver.setItemRaw) await asyncCall(driver.setItemRaw, relativeKey, value, opts);
			else if (driver.setItem) await asyncCall(driver.setItem, relativeKey, serializeRaw(value), opts);
			else return;
			if (!driver.watch) onChange("update", key);
		},
		async removeItem(key, opts = {}) {
			if (typeof opts === "boolean") opts = { removeMeta: opts };
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			if (!driver.removeItem) return;
			await asyncCall(driver.removeItem, relativeKey, opts);
			if (opts.removeMeta || opts.removeMata) await asyncCall(driver.removeItem, relativeKey + "$", opts);
			if (!driver.watch) onChange("remove", key);
		},
		async getMeta(key, opts = {}) {
			if (typeof opts === "boolean") opts = { nativeOnly: opts };
			key = normalizeItemKey(key);
			const { relativeKey, driver } = getMount(key);
			const meta = /* @__PURE__ */ Object.create(null);
			if (driver.getMeta) Object.assign(meta, await asyncCall(driver.getMeta, relativeKey, opts));
			if (!opts.nativeOnly) {
				const value = await asyncCall(driver.getItem, relativeKey + "$", opts).then((value_) => destr(value_));
				if (value && typeof value === "object") {
					if (typeof value.atime === "string") value.atime = new Date(value.atime);
					if (typeof value.mtime === "string") value.mtime = new Date(value.mtime);
					Object.assign(meta, value);
				}
			}
			return meta;
		},
		async setMeta(key, value, opts = {}) {
			return this.setItem(normalizeItemKey(key) + "$", value, opts);
		},
		async removeMeta(key, opts = {}) {
			return this.removeItem(normalizeItemKey(key) + "$", opts);
		},
		async getKeys(base, opts = {}) {
			base = normalizeBase(base);
			const mounts = getMounts(base, true);
			let maskedMounts = [];
			const allKeys = [];
			let allMountsSupportMaxDepth = true;
			for (const mount of mounts) {
				if (!mount.driver.flags?.maxDepth) allMountsSupportMaxDepth = false;
				const rawKeys = await asyncCall(mount.driver.getKeys, mount.relativeBase, opts);
				for (const key of rawKeys) {
					const fullKey = mount.mountpoint + normalizeKey(key);
					if (!maskedMounts.some((p) => fullKey.startsWith(p))) allKeys.push(fullKey);
				}
				maskedMounts = [mount.mountpoint, ...maskedMounts.filter((p) => !p.startsWith(mount.mountpoint))];
			}
			const shouldFilterByDepth = opts.maxDepth !== void 0 && !allMountsSupportMaxDepth;
			return allKeys.filter((key) => (!shouldFilterByDepth || filterKeyByDepth(key, opts.maxDepth)) && filterKeyByBase(key, base));
		},
		async clear(base, opts = {}) {
			base = normalizeBase(base);
			await Promise.all(getMounts(base, false).map(async (m) => {
				if (m.driver.clear) return asyncCall(m.driver.clear, m.relativeBase, opts);
				if (m.driver.removeItem) {
					const keys = await m.driver.getKeys(m.relativeBase || "", opts);
					return Promise.all(keys.map((key) => m.driver.removeItem(key, opts)));
				}
			}));
		},
		async dispose() {
			await Promise.all(Object.values(context.mounts).map((driver) => dispose(driver)));
		},
		async watch(callback) {
			await startWatch();
			context.watchListeners.push(callback);
			return async () => {
				context.watchListeners = context.watchListeners.filter((listener) => listener !== callback);
				if (context.watchListeners.length === 0) await stopWatch();
			};
		},
		async unwatch() {
			context.watchListeners = [];
			await stopWatch();
		},
		mount(base, driver) {
			base = normalizeBase(base);
			if (base && context.mounts[base]) throw new Error(`already mounted at ${base}`);
			if (base) {
				context.mountpoints.push(base);
				context.mountpoints.sort((a, b) => b.length - a.length);
			}
			context.mounts[base] = driver;
			if (context.watching) Promise.resolve(watch(driver, onChange, base)).then((unwatcher) => {
				context.unwatch[base] = unwatcher;
			}).catch(console.error);
			return storage;
		},
		async unmount(base, _dispose = true) {
			base = normalizeBaseKey(base);
			if (!base || !context.mounts[base]) return;
			if (context.watching && base in context.unwatch) {
				context.unwatch[base]?.();
				delete context.unwatch[base];
			}
			if (_dispose) await dispose(context.mounts[base]);
			context.mountpoints = context.mountpoints.filter((key) => key !== base);
			delete context.mounts[base];
		},
		getMount(key = "") {
			key = normalizeKey(key) + ":";
			const m = getMount(key);
			return {
				driver: m.driver,
				base: m.base
			};
		},
		getMounts(base = "", opts = {}) {
			base = normalizeKey(base);
			return getMounts(base, opts.parents).map((m) => ({
				driver: m.driver,
				base: m.mountpoint
			}));
		},
		keys: (base, opts = {}) => storage.getKeys(base, opts),
		get: (key, opts = {}) => storage.getItem(key, opts),
		set: (key, value, opts = {}) => storage.setItem(key, value, opts),
		has: (key, opts = {}) => storage.hasItem(key, opts),
		del: (key, opts = {}) => storage.removeItem(key, opts),
		remove: (key, opts = {}) => storage.removeItem(key, opts)
	};
	return storage;
}
function watch(driver, onChange, base) {
	return driver.watch ? driver.watch((event, key) => onChange(event, base + key)) : () => {};
}
async function dispose(driver) {
	if (typeof driver.dispose === "function") await asyncCall(driver.dispose);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/session/runtime.js
var PERSIST_SYMBOL = Symbol();
var DEFAULT_COOKIE_NAME = "astro-session";
var VALID_COOKIE_REGEX = /^[\w-]+$/;
var UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
var unflatten = (parsed, _) => {
	return unflatten$1(parsed, { URL: (href) => new URL(href) });
};
var stringify = (data, _) => {
	return stringify$2(data, { URL: (val) => val instanceof URL && val.href });
};
var AstroSession = class AstroSession {
	#cookies;
	#config;
	#cookieConfig;
	#cookieName;
	#storage;
	#data;
	#sessionID;
	#toDestroy = /* @__PURE__ */ new Set();
	#toDelete = /* @__PURE__ */ new Set();
	#dirty = false;
	#cookieSet = false;
	#sessionIDFromCookie = false;
	#partial = true;
	#logger;
	#driverFactory;
	static #sharedStorage = /* @__PURE__ */ new Map();
	constructor({ cookies, config, runtimeMode, driverFactory, mockStorage, logger }) {
		this.#logger = logger;
		if (!config) throw new AstroError({
			...SessionStorageInitError,
			message: SessionStorageInitError.message("No driver was defined in the session configuration and the adapter did not provide a default driver.")
		});
		this.#cookies = cookies;
		this.#driverFactory = driverFactory;
		const { cookie: cookieConfig = DEFAULT_COOKIE_NAME, ...configRest } = config;
		let cookieConfigObject;
		if (typeof cookieConfig === "object") {
			const { name = DEFAULT_COOKIE_NAME, ...rest } = cookieConfig;
			this.#cookieName = name;
			cookieConfigObject = rest;
		} else this.#cookieName = cookieConfig || DEFAULT_COOKIE_NAME;
		this.#cookieConfig = {
			sameSite: "lax",
			secure: runtimeMode === "production",
			path: "/",
			...cookieConfigObject,
			httpOnly: true
		};
		this.#config = configRest;
		if (mockStorage) this.#storage = mockStorage;
	}
	/**
	* Gets a session value. Returns `undefined` if the session or value does not exist.
	*/
	async get(key) {
		return (await this.#ensureData()).get(key)?.data;
	}
	/**
	* Checks if a session value exists.
	*/
	async has(key) {
		return (await this.#ensureData()).has(key);
	}
	/**
	* Gets all session values.
	*/
	async keys() {
		return (await this.#ensureData()).keys();
	}
	/**
	* Gets all session values.
	*/
	async values() {
		return [...(await this.#ensureData()).values()].map((entry) => entry.data);
	}
	/**
	* Gets all session entries.
	*/
	async entries() {
		return [...(await this.#ensureData()).entries()].map(([key, entry]) => [key, entry.data]);
	}
	/**
	* Deletes a session value.
	*/
	delete(key) {
		this.#data ??= /* @__PURE__ */ new Map();
		this.#data.delete(key);
		if (this.#partial) this.#toDelete.add(key);
		this.#dirty = true;
	}
	/**
	* Sets a session value. The session is created if it does not exist.
	*/
	set(key, value, { ttl } = {}) {
		if (!key) throw new AstroError({
			...SessionStorageSaveError,
			message: "The session key was not provided."
		});
		let cloned;
		try {
			cloned = unflatten(JSON.parse(stringify(value)));
		} catch (err) {
			throw new AstroError({
				...SessionStorageSaveError,
				message: `The session data for ${key} could not be serialized.`,
				hint: "See the devalue library for all supported types: https://github.com/rich-harris/devalue"
			}, { cause: err });
		}
		if (!this.#cookieSet) {
			this.#setCookie();
			this.#cookieSet = true;
		}
		this.#data ??= /* @__PURE__ */ new Map();
		const lifetime = ttl ?? this.#config.ttl;
		const expires = typeof lifetime === "number" ? Date.now() + lifetime * 1e3 : lifetime;
		this.#data.set(key, {
			data: cloned,
			expires
		});
		this.#dirty = true;
	}
	/**
	* Destroys the session, clearing the cookie and storage if it exists.
	*/
	destroy() {
		const cookieValue = this.#cookies.get(this.#cookieName)?.value;
		const sessionId = this.#sessionID ?? (cookieValue && UUID_REGEX.test(cookieValue) ? cookieValue : void 0);
		if (sessionId) this.#toDestroy.add(sessionId);
		this.#cookies.delete(this.#cookieName, this.#cookieConfig);
		this.#sessionID = void 0;
		this.#data = void 0;
		this.#cookieSet = false;
		this.#dirty = true;
	}
	/**
	* Regenerates the session, creating a new session ID. The existing session data is preserved.
	*/
	async regenerate() {
		let data = /* @__PURE__ */ new Map();
		try {
			data = await this.#ensureData();
		} catch (err) {
			this.#logger.error("session", `Failed to load session data during regeneration: ${err}`);
			this.#partial = false;
		}
		const oldSessionId = this.#sessionID;
		this.#sessionID = crypto.randomUUID();
		this.#sessionIDFromCookie = false;
		this.#data = data;
		this.#dirty = true;
		await this.#setCookie();
		if (oldSessionId && this.#storage) this.#storage.removeItem(oldSessionId).catch((err) => {
			this.#logger.error("session", `Failed to remove old session ${oldSessionId}: ${err}`);
		});
	}
	async [PERSIST_SYMBOL]() {
		if (!this.#dirty && !this.#toDestroy.size) return;
		const storage = await this.#ensureStorage();
		if (this.#dirty && this.#data) {
			const data = await this.#ensureData();
			this.#toDelete.forEach((key) => data.delete(key));
			const key = this.#ensureSessionID();
			let serialized;
			try {
				serialized = stringify(data);
			} catch (err) {
				throw new AstroError({
					...SessionStorageSaveError,
					message: SessionStorageSaveError.message("The session data could not be serialized.", this.#config.driver)
				}, { cause: err });
			}
			await storage.setItem(key, serialized);
			this.#dirty = false;
		}
		if (this.#toDestroy.size > 0) {
			const cleanupPromises = [...this.#toDestroy].map((sessionId) => storage.removeItem(sessionId).catch((err) => {
				this.#logger.error("session", `Failed to remove session ${sessionId}: ${err}`);
			}));
			await Promise.all(cleanupPromises);
			this.#toDestroy.clear();
		}
	}
	get sessionID() {
		return this.#sessionID;
	}
	/**
	* Loads a session from storage with the given ID, and replaces the current session.
	* Any changes made to the current session will be lost.
	* This is not normally needed, as the session is automatically loaded using the cookie.
	* However it can be used to restore a session where the ID has been recorded somewhere
	* else (e.g. in a database).
	*/
	async load(sessionID) {
		this.#sessionID = sessionID;
		this.#data = void 0;
		await this.#setCookie();
		await this.#ensureData();
	}
	/**
	* Sets the session cookie.
	*/
	async #setCookie() {
		if (!VALID_COOKIE_REGEX.test(this.#cookieName)) throw new AstroError({
			...SessionStorageSaveError,
			message: "Invalid cookie name. Cookie names can only contain letters, numbers, and dashes."
		});
		const value = this.#ensureSessionID();
		this.#cookies.set(this.#cookieName, value, this.#cookieConfig);
	}
	/**
	* Attempts to load the session data from storage, or creates a new data object if none exists.
	* If there is existing partial data, it will be merged into the new data object.
	*/
	async #ensureData() {
		if (this.#data && !this.#partial) return this.#data;
		this.#data ??= /* @__PURE__ */ new Map();
		if (!this.#sessionID && !this.#cookies.get(this.#cookieName)?.value) {
			this.#partial = false;
			return this.#data;
		}
		const raw = await (await this.#ensureStorage()).get(this.#ensureSessionID());
		if (!raw) {
			if (this.#sessionIDFromCookie) {
				this.#sessionID = crypto.randomUUID();
				this.#sessionIDFromCookie = false;
				if (this.#cookieSet) await this.#setCookie();
			}
			return this.#data;
		}
		try {
			const storedMap = unflatten(raw);
			if (!(storedMap instanceof Map)) {
				this.destroy();
				throw new AstroError({
					...SessionStorageInitError,
					message: SessionStorageInitError.message("The session data was an invalid type.", this.#config.driver)
				});
			}
			const now = Date.now();
			for (const [key, value] of storedMap) {
				const expired = typeof value.expires === "number" && value.expires < now;
				if (!this.#data.has(key) && !this.#toDelete.has(key) && !expired) this.#data.set(key, value);
			}
			this.#partial = false;
			return this.#data;
		} catch (err) {
			this.destroy();
			if (err instanceof AstroError) throw err;
			throw new AstroError({
				...SessionStorageInitError,
				message: SessionStorageInitError.message("The session data could not be parsed.", this.#config.driver)
			}, { cause: err });
		}
	}
	/**
	* Returns the session ID, generating a new one if it does not exist.
	*/
	#ensureSessionID() {
		if (!this.#sessionID) {
			const cookieValue = this.#cookies.get(this.#cookieName)?.value;
			if (cookieValue && UUID_REGEX.test(cookieValue)) {
				this.#sessionID = cookieValue;
				this.#sessionIDFromCookie = true;
			} else this.#sessionID = crypto.randomUUID();
		}
		return this.#sessionID;
	}
	/**
	* Ensures the storage is initialized.
	* This is called automatically when a storage operation is needed.
	*/
	async #ensureStorage() {
		if (this.#storage) return this.#storage;
		if (AstroSession.#sharedStorage.has(this.#config.driver)) {
			this.#storage = AstroSession.#sharedStorage.get(this.#config.driver);
			return this.#storage;
		}
		if (!this.#driverFactory) throw new AstroError({
			...SessionStorageInitError,
			message: SessionStorageInitError.message("Astro could not load the driver correctly. Does it exist?", this.#config.driver)
		});
		const driver = this.#driverFactory;
		try {
			this.#storage = createStorage({ driver: {
				...driver(this.#config.options),
				hasItem() {
					return false;
				},
				getKeys() {
					return [];
				}
			} });
			AstroSession.#sharedStorage.set(this.#config.driver, this.#storage);
			return this.#storage;
		} catch (err) {
			throw new AstroError({
				...SessionStorageInitError,
				message: SessionStorageInitError.message("Unknown error", this.#config.driver)
			}, { cause: err });
		}
	}
};
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/session/handler.js
var SESSION_KEY = "session";
/**
* Registers a session provider on the given `FetchState`. When
* `state.resolve('session')` is first called, the `AstroSession` is
* created lazily. When `state.finalizeAll()` runs, any mutations are
* persisted.
*
* No-op (returns synchronously) if sessions are not configured on the
* manifest, avoiding promise allocation on the hot path.
*/
function provideSession(state) {
	markFeatureUsed(state.manifest, FetchFeatures.sessions);
	const config = state.manifest.sessionConfig;
	if (!config) return;
	return provideSessionAsync(state, config);
}
async function provideSessionAsync(state, config) {
	const driverFactory = await getSessionDriver(state.manifest);
	if (!driverFactory) return;
	state.provide(SESSION_KEY, {
		create() {
			return new AstroSession({
				cookies: state.cookies,
				config,
				runtimeMode: getEnvironment(state.manifest).runtimeMode,
				driverFactory,
				mockStorage: null,
				logger: state.logger
			});
		},
		finalize(session) {
			return session[PERSIST_SYMBOL]();
		}
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/app/validate-headers.js
/**
* Parses a potentially comma-separated multi-value header (as produced by
* proxy chains) and returns the first value, trimmed of whitespace.
* Returns `undefined` when the header is absent or empty.
*/
function getFirstForwardedValue(multiValueHeader) {
	return multiValueHeader?.toString().split(",").map((e) => e.trim())[0];
}
/**
* A host is a hostname (DNS name or IPv4 address) with an optional port. Anything else,
* such as userinfo (`user@`), path, query or fragment characters, whitespace or
* percent-encoding, is not a valid `Host`/`X-Forwarded-Host` value.
*/
var HOST_RE = /^[\w-]+(?:\.[\w-]+)*(?::\d{1,5})?$/;
/**
* Returns the host only if it is a plain `hostname[:port]`, otherwise `undefined`.
*/
function sanitizeHost(host) {
	if (!host) return void 0;
	if (!HOST_RE.test(host)) return void 0;
	return host;
}
/**
* Parses a `Host`/`X-Forwarded-Host` value into its hostname and port. Returns
* `undefined` for anything that isn't a plain `hostname[:port]`.
*/
function parseHost(host) {
	const sanitized = sanitizeHost(host);
	if (!sanitized) return void 0;
	const [hostname, port] = sanitized.split(":");
	const urlString = `http://${sanitized}`;
	if (!URL.canParse(urlString)) return void 0;
	const url = new URL(urlString);
	if (url.username !== "" || url.password !== "" || url.hostname !== hostname.toLowerCase()) return;
	return {
		host: sanitized,
		hostname: url.hostname,
		port
	};
}
/**
* Whether a single entry allows this protocol, hostname and port together, using the same
* rules as image `remotePatterns` (see `matchOrigin`).
*
* - `port` is the port of the host (e.g. from `example.com:8080`).
* - `forwardedPort` is the `X-Forwarded-Port` value. It is only allowed by an entry that
*   lists it explicitly.
*/
function matchesEntry(entry, protocol, host, forwardedPort) {
	const url = {
		protocol: `${protocol}:`,
		hostname: host.hostname,
		port: host.port ?? ""
	};
	if (forwardedPort !== void 0) return Boolean(entry.port) && matchOrigin({
		...url,
		port: forwardedPort
	}, entry);
	return matchOrigin(url, entry);
}
function matchesAnyEntry(allowedDomains, protocol, host, forwardedPort) {
	return allowedDomains.some((entry) => matchesEntry(entry, protocol, host, forwardedPort));
}
/**
* Validate a host against allowedDomains.
* Returns the host only if it matches an allowed pattern; otherwise, undefined.
* This prevents SSRF attacks by ensuring the Host header is trusted.
*/
function validateHost(host, protocol, allowedDomains) {
	if (!allowedDomains || allowedDomains.length === 0) return void 0;
	const parsed = parseHost(host);
	if (!parsed) return void 0;
	return matchesAnyEntry(allowedDomains, protocol, parsed) ? parsed.host : void 0;
}
/** A protocol value such as `https`, without the trailing colon. */
var PROTOCOL_RE = /^[a-z][a-z0-9+.-]*$/i;
/**
* Validate forwarded headers (proto, host, port) against allowedDomains.
*
* Protocol, host and port are validated together against each entry, never one at a time:
* - The forwarded host is accepted if an entry allows it with the forwarded protocol, or
*   with `fallback.protocol` (the protocol the server would otherwise use).
* - The forwarded protocol is accepted only if an entry for the host in use (the accepted
*   forwarded host, or else `fallback.host`) allows it. If no entry matches that host, the
*   forwarded protocol is not trusted.
* - The forwarded port is accepted only if the entry for the host in use lists it.
*
* Returns the values to apply. Values that aren't returned must not be applied.
*
* @param fallback What the server would use without forwarded headers: the protocol of the
*   connection or platform request, and the `Host` header or request URL host.
*/
function validateForwardedHeaders(forwardedProtocol, forwardedHost, forwardedPort, allowedDomains, fallback) {
	if (!allowedDomains || allowedDomains.length === 0) return {};
	const protocol = forwardedProtocol && PROTOCOL_RE.test(forwardedProtocol) ? forwardedProtocol.toLowerCase() : void 0;
	const port = forwardedPort && /^\d{1,5}$/.test(forwardedPort) ? forwardedPort : void 0;
	const protocols = protocol ? [protocol, fallback.protocol] : [fallback.protocol];
	/**
	* Finds the first protocol that an entry allows for this host, and whether the forwarded
	* port is allowed with it. A forwarded port that isn't listed for the host is dropped
	* rather than rejecting the host.
	*/
	const resolve = (host, candidates) => {
		for (const candidate of candidates) {
			if (port !== void 0 && matchesAnyEntry(allowedDomains, candidate, host, port)) return {
				protocol: candidate,
				port
			};
			if (matchesAnyEntry(allowedDomains, candidate, host)) return {
				protocol: candidate,
				port: void 0
			};
		}
	};
	const result = {};
	const parsedForwardedHost = parseHost(forwardedHost);
	const forwardedMatch = parsedForwardedHost && resolve(parsedForwardedHost, protocols);
	if (parsedForwardedHost && forwardedMatch) {
		result.host = parsedForwardedHost.host;
		if (protocol !== void 0 && forwardedMatch.protocol === protocol) result.protocol = protocol;
		if (forwardedMatch.port !== void 0) result.port = forwardedMatch.port;
		return result;
	}
	const parsedFallbackHost = parseHost(fallback.host);
	const fallbackMatch = parsedFallbackHost && resolve(parsedFallbackHost, protocols);
	if (fallbackMatch) {
		if (protocol !== void 0 && fallbackMatch.protocol === protocol) result.protocol = protocol;
		if (fallbackMatch.port !== void 0) result.port = fallbackMatch.port;
	}
	return result;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/output-filename.js
function getOutputFilename(buildFormat, name, routeData) {
	if (routeData.type === "endpoint") return name;
	if (name === "/" || name === "") return name === "" ? "index.html" : "/index.html";
	if (buildFormat === "file" || STATUS_CODE_PAGES.has(name)) return `${removeTrailingForwardSlash(name || "index")}.html`;
	if (buildFormat === "preserve" && !routeData.isIndex) return `${removeTrailingForwardSlash(name || "index")}.html`;
	return `${removeTrailingForwardSlash(name)}/index.html`;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/default-handler.js
/**
* The default error strategy used in production SSR. Attempts to render the
* matching error route (404.astro / 500.astro), falling back to a plain
* response with the given status. Handles prerendered error pages via
* `prerenderedErrorPageFetch`.
*
* @param streaming Whether to stream the rendered error page. When `undefined`,
*   the environment default (`defaultStreaming`) applies.
*/
async function renderDefaultError(manifest, request, { status, response: originalResponse, skipMiddleware = false, error, pathname, ...resolvedRenderOptions }, streaming) {
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const routeTable = getRouteTable(manifest);
	const errorRouteData = matchRoute$1(getErrorRoutePath(resolvedPathname, status, routeTable.routes, manifest.i18n?.locales, manifest.trailingSlash === "always"), routeTable);
	const url = new URL(request.url);
	if (errorRouteData) {
		if (errorRouteData.prerender) {
			const allowedDomains = manifest.allowedDomains;
			const safeOrigin = validateHost(url.host, url.protocol.replace(":", ""), allowedDomains) ? url.origin : `${url.protocol}//localhost`;
			const statusURL = new URL(`${removeTrailingForwardSlash(manifest.base)}${getOutputFilename(manifest.buildFormat, errorRouteData.route, errorRouteData)}`, safeOrigin);
			if (statusURL.toString() !== request.url && resolvedRenderOptions.prerenderedErrorPageFetch) try {
				const newResponse = mergeResponses(await resolvedRenderOptions.prerenderedErrorPageFetch(statusURL.toString()), originalResponse, {
					status,
					removeContentEncodingHeaders: true
				});
				prepareResponse(newResponse, resolvedRenderOptions);
				return newResponse;
			} catch {
				const response = mergeResponses(new Response(null, { status }), originalResponse);
				prepareResponse(response, resolvedRenderOptions);
				return response;
			}
		}
		const mod = await getEnvironment(manifest).getComponentByRoute(manifest, errorRouteData);
		const errorState = new FetchState(manifest, request);
		if (streaming !== void 0) errorState.streaming = streaming;
		errorState.skipMiddleware = skipMiddleware;
		errorState.clientAddress = resolvedRenderOptions.clientAddress;
		errorState.routeData = errorRouteData;
		errorState.pathname = resolvedPathname;
		errorState.status = status;
		errorState.componentInstance = mod;
		errorState.locals = resolvedRenderOptions.locals ?? {};
		errorState.initialProps = { error };
		try {
			await provideSession(errorState);
			await provideCache(errorState);
			const response = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, errorState.routeData, response)) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, streaming);
			const newResponse = mergeResponses(response, originalResponse);
			prepareResponse(newResponse, resolvedRenderOptions);
			return newResponse;
		} catch {
			if (skipMiddleware === false) return renderDefaultError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				response: originalResponse,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, streaming);
		} finally {
			await errorState.finalizeAll();
		}
	}
	const response = mergeResponses(new Response(null, { status }), originalResponse);
	prepareResponse(response, resolvedRenderOptions);
	return response;
}
function mergeResponses(newResponse, originalResponse, override) {
	let newResponseHeaders = newResponse.headers;
	if (override?.removeContentEncodingHeaders) {
		newResponseHeaders = new Headers(newResponseHeaders);
		newResponseHeaders.delete("Content-Encoding");
		newResponseHeaders.delete("Content-Length");
	}
	if (!originalResponse) {
		if (override !== void 0) return new Response(newResponse.body, {
			status: override.status,
			statusText: newResponse.statusText,
			headers: newResponseHeaders
		});
		return newResponse;
	}
	const status = override?.status ? override.status : originalResponse.status === 200 ? newResponse.status : originalResponse.status;
	try {
		originalResponse.headers.delete("Content-type");
		originalResponse.headers.delete("Content-Length");
		originalResponse.headers.delete("Transfer-Encoding");
	} catch {}
	const newHeaders = new Headers();
	const seen = /* @__PURE__ */ new Set();
	for (const [name, value] of originalResponse.headers) {
		newHeaders.append(name, value);
		seen.add(name.toLowerCase());
	}
	for (const [name, value] of newResponseHeaders) {
		const lower = name.toLowerCase();
		if (!seen.has(lower) || lower === "set-cookie") newHeaders.append(name, value);
	}
	const mergedResponse = new Response(newResponse.body, {
		status,
		statusText: status === 200 ? newResponse.statusText : originalResponse.statusText,
		headers: newHeaders
	});
	const originalCookies = getCookiesFromResponse(originalResponse);
	const newCookies = getCookiesFromResponse(newResponse);
	if (originalCookies) {
		if (newCookies) originalCookies.merge(newCookies);
		attachCookiesToResponse(mergedResponse, originalCookies);
	} else if (newCookies) attachCookiesToResponse(mergedResponse, newCookies);
	return mergedResponse;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/build-handler.js
/**
* The error strategy used during static build / prerendering.
*
* - For 500 errors, returns the original response if present, otherwise
*   throws so the build surfaces the underlying error to the developer.
* - For other errors (e.g. 404), delegates to `renderDefaultError` with
*   `prerenderedErrorPageFetch` cleared (the build pipeline can't fetch
*   prerendered pages the way production SSR can).
*/
async function renderBuildError(manifest, request, options) {
	if (options.status === 500) {
		if (options.response) return options.response;
		throw options.error;
	}
	return renderDefaultError(manifest, request, {
		...options,
		prerenderedErrorPageFetch: void 0
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/dev-handler.js
/**
* The dev-server error strategy. Renders custom 404/500 routes if the user
* has them, otherwise throws so Vite's dev overlay is shown. Shared between
* the Vite dev server and the non-runnable dev pipeline; only
* `shouldInjectCspMetaTags` differs between them (carried by the
* environment record's `injectCspMetaTagsOnErrorPages` static).
*/
async function renderDevError(manifest, request, { skipMiddleware = false, error, status, response: _response, pathname, ...resolvedRenderOptions }, { shouldInjectCspMetaTags }) {
	if (isAstroError(error) && [MiddlewareNoDataOrNextCalled.name, MiddlewareNotAResponse.name].includes(error.name)) throw error;
	const resolvedPathname = pathname ?? new FetchState(manifest, request).pathname;
	const renderRoute = async (routeData) => {
		try {
			const preloadedComponent = await getEnvironment(manifest).getComponentByRoute(manifest, routeData);
			const errorState = new FetchState(manifest, request);
			errorState.skipMiddleware = skipMiddleware;
			errorState.clientAddress = resolvedRenderOptions.clientAddress;
			errorState.shouldInjectCspMetaTags = shouldInjectCspMetaTags ? !!manifest.csp : false;
			errorState.routeData = routeData;
			errorState.pathname = resolvedPathname;
			errorState.status = status;
			errorState.componentInstance = preloadedComponent;
			errorState.locals = resolvedRenderOptions.locals ?? {};
			errorState.initialProps = { error };
			await provideCache(errorState);
			const response = await handleMiddleware(errorState, handlePages);
			if (rewroteToEmptyErrorResponse(skipMiddleware, routeData, errorState.routeData, response)) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status,
				error,
				skipMiddleware: true,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			if (error) getLogger(manifest).error("router", error.stack || error.message);
			return response;
		} catch (_err) {
			if (skipMiddleware === false) return renderDevError(manifest, request, {
				...resolvedRenderOptions,
				status: 500,
				skipMiddleware: true,
				error: _err,
				pathname: resolvedPathname
			}, { shouldInjectCspMetaTags });
			throw _err;
		}
	};
	if (status === 404) {
		const custom404 = getCustom404Route(getRouteTable(manifest));
		if (custom404) return renderRoute(custom404);
	}
	const custom500 = getCustom500Route(getRouteTable(manifest));
	if (!custom500) throw error;
	else return renderRoute(custom500);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/errors/handler.js
/**
* Renders the error page (404.astro / 500.astro or a plain response) for a
* request, dispatching to the strategy the manifest's environment selects:
* production/container default, dev (overlay + custom error routes, with or
* without CSP meta-tag injection), or build (500s throw so the build fails).
*
* @param streaming The app's streaming flag for the production default
*   strategy. When `undefined`, the environment default applies.
*/
function renderErrorPage(manifest, request, options, streaming) {
	const env = getEnvironment(manifest);
	switch (env.errorStrategy) {
		case "dev": return renderDevError(manifest, request, options, { shouldInjectCspMetaTags: env.injectCspMetaTagsOnErrorPages });
		case "build": return renderBuildError(manifest, request, options);
		case "default": return renderDefaultError(manifest, request, options, streaming);
	}
}
/**
* Dispatches an internal error render for a request flowing through the
* handler chain: through the facade's late-bound `renderError` hook when the
* state was built by `BaseApp.render`'s fast path (preserving instance
* overrides/reassignments, e.g. cloudflare's prerender-error propagation),
* else through the environment's strategy via {@link renderErrorPage}.
*/
function renderErrorFromState(state, request, options) {
	if (state.renderError) return state.renderError(request, options);
	return renderErrorPage(state.manifest, request, options);
}
/**
* Whether a middleware rewrite (`ctx.rewrite()` / `next(payload)`) issued while
* rendering the error page dead-ended in another empty reroutable (404/500)
* response. The rewrite swaps the state's routeData away from the error route,
* so returning that render as-is would produce a blank page; the error handler
* should instead retry rendering the error page without middleware.
*
* @param skipMiddleware Whether middleware was already skipped for this render.
* @param errorRouteData The error route matched before middleware ran.
* @param renderedRouteData The route data on the state after middleware ran.
* @param response The response produced by the middleware-driven render.
*/
function rewroteToEmptyErrorResponse(skipMiddleware, errorRouteData, renderedRouteData, response) {
	return skipMiddleware === false && renderedRouteData !== errorRouteData && response.body === null && REROUTABLE_STATUS_CODES.includes(response.status);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/callMiddleware.js
/**
* Utility function that is in charge of calling the middleware.
*
* It accepts a `R` generic, which usually is the `Response` returned.
* It is a generic because endpoints can return a different payload.
*
* When calling a middleware, we provide a `next` function, this function might or
* might not be called.
*
* A middleware, to behave correctly, can:
* - return a `Response`;
* - call `next`;
*
* Failing doing so will result an error. A middleware can call `next` and do not return a
* response. A middleware cannot call `next` and return a new `Response` from scratch (maybe with a redirect).
*
* ```js
* const onRequest = async (context, next) => {
*   const response = await next(context);
*   return response;
* }
* ```
*
* ```js
* const onRequest = async (context, next) => {
*   context.locals = "foo";
*   next();
* }
* ```
*
* @param onRequest The function called which accepts a `context` and a `resolve` function
* @param apiContext The API context
* @param responseFunction A callback function that should return a promise with the response
*/
async function callMiddleware(onRequest, apiContext, responseFunction) {
	let nextCalled = false;
	let responseFunctionPromise = void 0;
	const next = async (payload) => {
		nextCalled = true;
		responseFunctionPromise = responseFunction(apiContext, payload);
		return responseFunctionPromise;
	};
	const middlewarePromise = onRequest(apiContext, next);
	return await Promise.resolve(middlewarePromise).then(async (value) => {
		if (nextCalled) {
			/**
			* Then we check if a value is returned. If so, we need to return the value returned by the
			* middleware.
			* e.g.
			* ```js
			* 	const response = await next();
			* 	const new Response(null, { status: 500, headers: response.headers });
			* ```
			*/
			if (typeof value !== "undefined") {
				if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
				return value;
			} else if (responseFunctionPromise) return responseFunctionPromise;
			else throw new AstroError(MiddlewareNotAResponse);
		} else if (typeof value === "undefined")
 /**
		* There might be cases where `next` isn't called and the middleware **must** return
		* something.
		*
		* If not thing is returned, then we raise an Astro error.
		*/
		throw new AstroError(MiddlewareNoDataOrNextCalled);
		else if (value instanceof Response === false) throw new AstroError(MiddlewareNotAResponse);
		else return value;
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/sequence.js
/**
*
* It accepts one or more middleware handlers and makes sure that they are run in sequence.
*/
function sequence(...handlers) {
	const filtered = handlers.filter((h) => !!h);
	const length = filtered.length;
	if (!length) return defineMiddleware((_context, next) => {
		return next();
	});
	return defineMiddleware((context, next) => {
		/**
		* This variable is used to carry the rerouting payload across middleware functions.
		*/
		let carriedPayload = void 0;
		return applyHandle(0, context);
		function applyHandle(i, handleContext) {
			return (0, filtered[i])(handleContext, async (payload) => {
				if (i < length - 1) {
					if (payload) {
						const oldPathname = handleContext.url.pathname;
						const state = Reflect.get(handleContext, fetchStateSymbol);
						if (!state) throw new Error("FetchState not found on APIContext. `next(payload)` rewrites require a context created through Astro's request pipeline.");
						const manifest = state.manifest;
						const { routeData, pathname } = await getEnvironment(manifest).tryRewrite(manifest, payload, handleContext.request);
						let newRequest;
						if (payload instanceof Request) newRequest = payload;
						else {
							const request = handleContext.request.method === "GET" || handleContext.request.method === "HEAD" ? handleContext.request : handleContext.request.clone();
							newRequest = copyRequest(payload instanceof URL ? payload : new URL(payload, handleContext.url.origin), request, false, state.logger, routeData.route);
						}
						if (manifest.serverLike === true && handleContext.isPrerendered === false && routeData.prerender === true) throw new AstroError({
							...ForbiddenRewrite,
							message: ForbiddenRewrite.message(handleContext.url.pathname, pathname, routeData.component),
							hint: ForbiddenRewrite.hint(routeData.component)
						});
						carriedPayload = payload;
						handleContext.request = newRequest;
						handleContext.url = new URL(newRequest.url);
						handleContext.params = getParams(routeData, pathname);
						handleContext.routePattern = routeData.route;
						setOriginPathname(handleContext.request, oldPathname, manifest.trailingSlash, manifest.buildFormat);
					}
					return applyHandle(i + 1, handleContext);
				} else return next(payload ?? carriedPayload);
			});
		}
	});
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/load.js
var resolvedMiddleware = /* @__PURE__ */ new WeakMap();
var middlewareMemo = createAsyncManifestMemo(async (manifest) => {
	let handler;
	if (manifest.middleware) {
		const internalMiddlewares = [(await manifest.middleware()).onRequest ?? NOOP_MIDDLEWARE_FN];
		if (manifest.checkOrigin) internalMiddlewares.unshift(createOriginCheckMiddleware());
		handler = sequence(...internalMiddlewares);
	} else handler = NOOP_MIDDLEWARE_FN;
	resolvedMiddleware.set(manifest, handler);
	return handler;
});
/**
* Resolves the middleware from the manifest and returns the `onRequest`
* function (prefixed with the origin-check middleware when configured). If
* `onRequest` isn't there, it returns a no-op function.
*/
function getMiddleware(manifest) {
	return middlewareMemo.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/middleware/astro-middleware.js
/**
* Runs Astro's middleware chain (origin check + user `onRequest`) for a
* single render, reading the composed middleware from the manifest and
* per-request data (componentInstance, slots, props, API contexts) off the
* supplied `FetchState`. The actual route dispatch (endpoint / redirect /
* page / fallback) is supplied by the caller as `renderRouteCallback` —
* typically `handlePages`.
*/
async function handleMiddleware(state, renderRouteCallback) {
	markFeatureUsed(state.manifest, FetchFeatures.middleware);
	await state.getProps();
	const apiContext = state.getAPIContext();
	state.counter++;
	if (state.counter === 4) return new Response("Loop Detected", {
		status: 508,
		statusText: "Astro detected a loop where you tried to call the rewriting logic more than four times."
	});
	const next = async (ctx, payload) => {
		if (payload) {
			state.logger.debug("router", "Called rewriting to:", payload);
			applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request));
		}
		return renderRouteCallback(state, ctx);
	};
	let response;
	if (state.skipMiddleware) response = await next(apiContext);
	else response = await callMiddleware(sequence(await getMiddleware(state.manifest)), apiContext, next);
	attachCookiesToResponse(response, state.cookies);
	state.response = response;
	return response;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/util/normalized-url.js
/**
* Creates a normalized URL from a request URL string.
* Decodes and validates the pathname, collapses duplicate slashes.
*/
function createNormalizedUrl(requestUrl) {
	return normalizeUrl(new URL(requestUrl));
}
/**
* Assigns `url.pathname` only when the value differs.
* The setter re-parses the whole URL, so a no-op write is still expensive.
*/
function setPathname(url, pathname) {
	if (url.pathname !== pathname) url.pathname = pathname;
}
/**
* Normalizes an already-parsed URL in place: decodes and validates the
* pathname, collapses duplicate slashes. Returns the same URL object.
*
* Collapse runs after the decode is written back: the pathname setter
* rewrites `\` to `/`, so a decoded backslash only becomes `//` once assigned.
*/
function normalizeUrl(url) {
	try {
		setPathname(url, validateAndDecodePathname(url.pathname));
	} catch {
		try {
			setPathname(url, decodeURI(url.pathname));
		} catch {}
	}
	setPathname(url, collapseDuplicateSlashes(url.pathname));
	return url;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/rewrites/handler.js
/**
* Validates and applies a rewrite target to the given `FetchState`.
*
* - Validates that SSR→prerender rewrites are not attempted (except
*   for i18n fallback routes).
* - Mutates `state` to reflect the new route: request, URL, cookies,
*   params, pathname, component instance, etc.
* - Invalidates cached API contexts so they're re-derived from the
*   new route.
*
* Called by both `executeRewrite()` (user-triggered `Astro.rewrite`)
* and `handleMiddleware` (middleware `next(payload)`).
*/
function applyRewriteToState(state, payload, { routeData, componentInstance, newUrl, pathname }, { mergeCookies = false } = {}) {
	const oldPathname = state.pathname;
	const isI18nFallback = routeData.fallbackRoutes && routeData.fallbackRoutes.length > 0;
	if (state.manifest.serverLike && !state.routeData.prerender && routeData.prerender && !isI18nFallback) throw new AstroError({
		...ForbiddenRewrite,
		message: ForbiddenRewrite.message(state.pathname, pathname, routeData.component),
		hint: ForbiddenRewrite.hint(routeData.component)
	});
	state.routeData = routeData;
	state.componentInstance = componentInstance;
	if (payload instanceof Request) state.request = payload;
	else state.request = copyRequest(newUrl, state.request, routeData.prerender, state.logger, state.routeData.route);
	state.url = createNormalizedUrl(state.request.url);
	if (mergeCookies) {
		const newCookies = new AstroCookies(state.request, state.logger);
		if (state.cookies) newCookies.merge(state.cookies);
		state.cookies = newCookies;
	}
	state.params = getParams(routeData, pathname);
	state.pathname = pathname;
	state.isRewriting = true;
	state.status = 200;
	setOriginPathname(state.request, oldPathname, state.manifest.trailingSlash, state.manifest.buildFormat);
	state.invalidateContexts();
}
/**
* Executes a user-triggered rewrite (`Astro.rewrite(...)` /
* `ctx.rewrite(...)`) against a `FetchState`. Resolves the rewrite
* target via the environment's `tryRewrite`, validates it, mutates the
* `FetchState` to reflect the new route, and re-runs the middleware
* and page dispatch to produce the new response.
*/
async function executeRewrite(state, payload) {
	state.logger.debug("router", "Calling rewrite: ", payload);
	applyRewriteToState(state, payload, await getEnvironment(state.manifest).tryRewrite(state.manifest, payload, state.request), { mergeCookies: true });
	return handleMiddleware(state, handlePages);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/i18n/domain.js
/**
* For domain-based i18n routing strategies, derives the locale-prefixed
* pathname from the request's `Host` header rather than its URL. For example,
* a request for `/foo` served from `https://example.fr` resolves to `/fr/foo`.
*
* Returns `undefined` when the strategy isn't domain-based or the host isn't
* mapped to a locale — in which case normal pathname routing applies.
*
*/
function computePathnameFromDomain(request, url, i18n, base, trailingSlash, allowedDomains, logger, pathnameFromRequest) {
	let pathname = void 0;
	if (i18n && (i18n.strategy === "domains-prefix-always" || i18n.strategy === "domains-prefix-other-locales" || i18n.strategy === "domains-prefix-always-no-redirect")) {
		const requestHost = request.headers.get("Host") ?? void 0;
		const validated = validateForwardedHeaders(getFirstForwardedValue(request.headers.get("X-Forwarded-Proto") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Host") ?? void 0), getFirstForwardedValue(request.headers.get("X-Forwarded-Port") ?? void 0), allowedDomains, {
			protocol: url.protocol.slice(0, -1),
			host: requestHost ?? url.host
		});
		const protocol = validated.protocol ? `${validated.protocol}:` : url.protocol;
		const validatedRequestHost = allowedDomains?.length ? validateHost(requestHost, protocol.slice(0, -1), allowedDomains) : requestHost;
		const host = validated.host ?? validatedRequestHost;
		if (host && protocol) try {
			let locale;
			const hostAsUrl = new URL(`${protocol}//${host}`);
			if (hostAsUrl.username || hostAsUrl.password) return;
			hostAsUrl.port = "";
			for (const [domainKey, localeValue] of Object.entries(i18n.domainLookupTable)) {
				const domainKeyAsUrl = new URL(domainKey);
				if (hostAsUrl.host === domainKeyAsUrl.host && hostAsUrl.protocol === domainKeyAsUrl.protocol) {
					locale = localeValue;
					break;
				}
			}
			if (locale) {
				const requestPathname = pathnameFromRequest ?? stripRequestBase(url.pathname, base);
				pathname = prependForwardSlash(joinPaths(normalizeTheLocale(locale), requestPathname));
				if (trailingSlash === "always") pathname = appendForwardSlash(pathname);
				else if (trailingSlash === "never") pathname = removeTrailingForwardSlash(pathname);
				else if (url.pathname.endsWith("/")) pathname = appendForwardSlash(pathname);
			}
		} catch (e) {
			logger.error("router", `Astro tried to parse ${protocol}//${host} as an URL, but it threw a parsing error. Check the X-Forwarded-Host and X-Forwarded-Proto headers.`);
			logger.error("router", `Error: ${e}`);
		}
	}
	return pathname;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/manifest/derived.js
var sites = createManifestMemo((manifest) => manifest.site ? new URL(manifest.site) : void 0);
/** The manifest's `site` as a `URL` (used for `Astro.site`). */
function getSite(manifest) {
	return sites.get(manifest);
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/server-islands/mappings.js
/**
* The server-island mappings for a manifest. Deliberately NOT memoized: the
* manifest thunk is a module import, which is cheap.
*/
async function getServerIslands(manifest) {
	if (manifest.serverIslandMappings) return manifest.serverIslandMappings();
	return {
		serverIslandMap: /* @__PURE__ */ new Map(),
		serverIslandNameMap: /* @__PURE__ */ new Map()
	};
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/core/fetch/fetch-state.js
var slotValuesSymbol = Symbol("astro.slotValues");
/**
* Retrieves the `FetchState` stashed on an `APIContext` by
* `FetchState.getAPIContext()`. Throws if not found — this indicates
* the context was not created through Astro's request pipeline.
*/
function getFetchStateFromAPIContext(context) {
	const state = context[fetchStateSymbol];
	if (!state) throw new Error("FetchState not found on APIContext. This is an internal error — the context was not created through Astro's request pipeline.");
	return state;
}
/**
* External `<link href>` / `<script src>` entries are stored with empty
* `children`. Hashing that empty string puts the SHA of `''` in CSP and
* disables `'unsafe-inline'` for that directive.
*/
function isInlineCspHeadContent(element) {
	if (!element.children) return false;
	const props = element.props ?? {};
	return props.href == null && props.src == null;
}
/**
* Holds per-request state as it flows through the handler pipeline.
*
* **This class is user-facing** via `astro/fetch` and `astro/hono`.
* The {@link AstroFetchState} interface defines the stable public
* surface. Members not on that interface are internal and
* may change without notice.
*
* Performance note: fields on this class are plain properties — ES
* private fields (`#foo`) have a non-zero per-access cost in V8
* which is measurable on the hot render path, so `#` is used only
* for rarely-accessed memoized caches and Maps.
*/
var FetchState = class {
	/** The manifest — the single ambient source of static, build-time data. */
	manifest;
	/** The manifest's identity-stable logger, captured once at construction. */
	logger;
	/**
	* Whether page renders stream. From the facade hooks on the fast path,
	* else the environment's default.
	*/
	streaming;
	/**
	* Internal facade hook: late-bound `app.renderError` dispatch. Undefined on
	* bare and custom-handler paths — those fall through to the environment's
	* error strategy (`renderErrorPage`).
	*/
	renderError;
	/**
	* Internal facade hook: late-bound `app.logThisRequest` dispatch. Undefined
	* on bare and custom-handler paths — those fall through to the
	* environment's `logRequest` behavior.
	*/
	logRequest;
	/**
	* The request to render. Mutated during rewrites so subsequent renders
	* see the rewritten URL.
	*/
	request;
	routeData;
	/**
	* The pathname to use for routing and rendering. Starts out as the raw,
	* base-stripped, decoded pathname from the request. May be further
	* normalized by `handleRequest` after routeData is known (in dev, when
	* the matched route has no `.html` extension, `.html` / `/index.html`
	* suffixes are stripped).
	*/
	pathname;
	/** Resolved render options (addCookieHeader, clientAddress, locals, etc.). */
	renderOptions;
	/** When the request started, used to log duration. */
	timeStart;
	/**
	* The route's loaded component module. Set before middleware runs; may
	* be swapped during in-flight rewrites from inside the middleware chain.
	*/
	componentInstance;
	/**
	* Slot overrides supplied by the container API. `undefined` for HTTP
	* requests — `PagesHandler` coalesces to `{}` on read so we don't
	* allocate an empty object per request.
	*/
	slots;
	/**
	* The `Response` produced by handlers, if any. Set after page
	* rendering or middleware completes.
	*/
	response;
	/** Explicitly assigned status; `undefined` until a caller sets one. */
	#status;
	/**
	* Default HTTP status for the rendered response. Callers override
	* before rendering runs (e.g. `handleRequest` sets this from
	* `BaseApp.getDefaultStatusCode`; error handlers set `404` / `500`).
	* Reads `200` until assigned.
	*/
	get status() {
		return this.#status ?? 200;
	}
	set status(value) {
		this.#status = value;
	}
	/**
	* Sets `status` from the matched route (see `getDefaultStatusCode`)
	* unless a caller already assigned one.
	*/
	applyDefaultStatus() {
		if (this.#status === void 0 && this.routeData) this.#status = getDefaultStatusCode(this.manifest, this.routeData, this.pathname);
	}
	/** Whether user middleware should be skipped for this request. */
	skipMiddleware = false;
	/**
	* Set to `true` when the request path was encoded too many times to fully
	* decode, or is not valid percent-encoded UTF-8 (see
	* {@link validateAndDecodePathname}). These requests are rejected with a
	* `400` before middleware or routing run.
	*/
	invalidEncoding = false;
	/** A flag that tells the render content if the rewriting was triggered. */
	isRewriting = false;
	/** A safety net in case of loops (rewrite counter). */
	counter = 0;
	/** Cookies for this request. Created lazily on first access. */
	cookies;
	/** Route params derived from routeData + pathname. Computed lazily. */
	#params;
	get params() {
		if (!this.#params && this.routeData) this.#params = getParams(this.routeData, this.pathname);
		return this.#params;
	}
	set params(value) {
		this.#params = value;
	}
	/** Normalized URL for this request. */
	url;
	/** Client address for this request. */
	clientAddress;
	/** Whether this is a partial render (container API). */
	partial;
	/** Internal metadata about the current response route type. */
	responseRouteType;
	/** Internal flag to prevent rerouting this response to an error page. */
	skipErrorReroute = false;
	/** Whether to inject CSP meta tags. */
	shouldInjectCspMetaTags;
	/** Request-scoped locals object, shared with user middleware. */
	locals = {};
	/**
	* Memoized `props` (see `getProps`). `null` means "not yet computed"
	* — using `null` (rather than `undefined`) keeps the hidden class
	* stable and distinct from a valid-but-empty result.
	*/
	props = null;
	/** Memoized `ActionAPIContext` (see `getActionAPIContext`). */
	actionApiContext = null;
	/** Memoized `APIContext` (see `getAPIContext`). */
	apiContext = null;
	/** Registered context providers keyed by name. Lazy-initialized on first provide(). */
	#providers;
	/** Cached values from resolved providers. Lazy-initialized on first resolve(). */
	#providersResolvedValues;
	/** Cached promise for lazy component instance loading. */
	#componentInstancePromise;
	/** SSR result for the current page render. */
	result;
	/** Initial props (from container/error handler). */
	initialProps = {};
	/** Memoized Astro page partial. */
	#astroPagePartial;
	/**
	* Locale-prefixed pathname derived from the Host header for domain-based
	* i18n routing (e.g. `/en/boats/1/foo`), or `undefined` when the request
	* isn't served from a locale-mapped domain. When set, `this.pathname` is
	* derived from it so locale/param resolution match the route pattern.
	*/
	#domainPathname;
	/** Memoized current locale. */
	#currentLocale;
	/** Memoized preferred locale. */
	#preferredLocale;
	/** Memoized preferred locale list. */
	#preferredLocaleList;
	constructor(manifest, request, options, hooks) {
		this.manifest = manifest;
		this.logger = getLogger(manifest);
		this.streaming = hooks?.streaming ?? getEnvironment(manifest).defaultStreaming(manifest);
		this.renderError = hooks?.renderError;
		this.logRequest = hooks?.logRequest;
		this.request = request;
		options ??= getRenderOptions(request);
		this.routeData = options?.routeData;
		const self = this;
		this.renderOptions = {
			...options ?? {
				addCookieHeader: false,
				clientAddress: void 0,
				prerenderedErrorPageFetch: fetch,
				routeData: void 0,
				waitUntil: void 0
			},
			get locals() {
				return self.locals;
			}
		};
		this.componentInstance = void 0;
		this.slots = void 0;
		const url = new URL(request.url);
		const publicPathname = this.#normalizePathname(url.pathname);
		const pathname = this.#computePathname(publicPathname);
		setPathname(url, publicPathname);
		setPathname(url, collapseDuplicateSlashes(url.pathname));
		const domainPathname = computePathnameFromDomain(request, url, manifest.i18n, manifest.base, manifest.trailingSlash, manifest.allowedDomains, this.logger, pathname);
		if (domainPathname) {
			this.#domainPathname = domainPathname;
			this.pathname = domainPathname;
		} else this.pathname = pathname;
		this.timeStart = performance.now();
		this.clientAddress = options?.clientAddress;
		this.locals = options?.locals ?? {};
		this.url = url;
		this.cookies = new AstroCookies(request, this.logger);
		if (manifest.allowedDomains && manifest.allowedDomains.length > 0 && !this.routeData?.prerender) this.#applyForwardedHeaders();
		if (!Reflect.get(this.request, originPathnameSymbol)) setOriginPathname(this.request, this.pathname, manifest.trailingSlash, manifest.buildFormat);
		this.#resolveRouteData();
	}
	/**
	* Triggers a rewrite. Delegates to the rewrites handler module.
	*/
	rewrite(payload) {
		return executeRewrite(this, payload);
	}
	/**
	* Creates the SSR result for the current page render.
	*/
	async createResult(mod, ctx) {
		const manifest = this.manifest;
		const env = getEnvironment(manifest);
		const { clientDirectives, inlinedScripts, compressHTML } = manifest;
		const renderers = env.getRenderers(manifest);
		const resolve = (specifier) => env.resolve(manifest, specifier);
		const routeData = this.routeData;
		const { links, scripts, styles } = await env.headElements(manifest, routeData);
		const extraStyleHashes = [];
		const extraScriptHashes = [];
		const shouldInjectCspMetaTags = this.shouldInjectCspMetaTags ?? manifest.shouldInjectCspMetaTags;
		const cspAlgorithm = manifest.csp?.algorithm ?? "SHA-256";
		if (shouldInjectCspMetaTags) {
			for (const style of styles) {
				if (!isInlineCspHeadContent(style)) continue;
				extraStyleHashes.push(await generateCspDigest(style.children, cspAlgorithm));
			}
			for (const script of scripts) {
				if (!isInlineCspHeadContent(script)) continue;
				extraScriptHashes.push(await generateCspDigest(script.children, cspAlgorithm));
			}
		}
		const componentMetadata = await env.componentMetadata(manifest, routeData) ?? manifest.componentMetadata;
		const headers = new Headers({ "Content-Type": "text/html" });
		const partial = typeof this.partial === "boolean" ? this.partial : Boolean(mod.partial);
		const actionResult = hasActionPayload(this.locals) ? deserializeActionResult(this.locals._actionPayload.actionResult) : void 0;
		const status = this.status;
		const response = {
			status: actionResult?.error ? actionResult?.error.status : status,
			statusText: actionResult?.error ? actionResult?.error.type : "OK",
			get headers() {
				return headers;
			},
			set headers(_) {
				throw new AstroError(AstroResponseHeadersReassigned);
			}
		};
		const state = this;
		const result = {
			base: manifest.base,
			serverIslandRoutePrefix: manifest.serverIslandRoutePrefix,
			userAssetsBase: manifest.userAssetsBase,
			cancelled: false,
			clientDirectives,
			inlinedScripts,
			componentMetadata,
			compressHTML,
			cookies: this.cookies,
			createAstro: (props, slots) => state.createAstro(result, props, slots, ctx),
			links,
			params: this.params,
			partial,
			pathname: this.pathname,
			logger: env.logsStreamErrors ? astroToRuntimeLogger(this.logger) : void 0,
			renderers,
			resolve,
			response,
			request: this.request,
			scripts,
			styles,
			actionResult,
			async getServerIslandNameMap() {
				return (await getServerIslands(manifest)).serverIslandNameMap ?? /* @__PURE__ */ new Map();
			},
			key: manifest.key,
			trailingSlash: manifest.trailingSlash,
			_metadata: {
				hasHydrationScript: false,
				rendererSpecificHydrationScripts: /* @__PURE__ */ new Set(),
				hasRenderedHead: false,
				renderedScripts: /* @__PURE__ */ new Set(),
				hasDirectives: /* @__PURE__ */ new Set(),
				hasRenderedServerIslandRuntime: false,
				headInTree: false,
				extraHead: [],
				extraStyleHashes,
				extraScriptHashes,
				propagators: /* @__PURE__ */ new Set(),
				routeHasPropagation: false,
				pendingSlotEvaluations: [],
				templateDepth: 0
			},
			cspDestination: manifest.csp?.cspDestination ?? (routeData.prerender ? "meta" : "header"),
			shouldInjectCspMetaTags,
			cspAlgorithm,
			directives: manifest.csp?.directives ? [...manifest.csp.directives] : [],
			scriptHashes: manifest.csp?.scriptHashes ? [...manifest.csp.scriptHashes] : [],
			scriptResources: manifest.csp?.scriptResources ? [...manifest.csp.scriptResources] : [],
			styleHashes: manifest.csp?.styleHashes ? [...manifest.csp.styleHashes] : [],
			styleResources: manifest.csp?.styleResources ? [...manifest.csp.styleResources] : [],
			isStrictDynamic: manifest.csp?.isStrictDynamic ?? false,
			scriptDirective: {
				resources: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.resources] : [],
				hashes: manifest.csp?.scriptDirective ? [...manifest.csp.scriptDirective.hashes] : [],
				strictDynamic: manifest.csp?.scriptDirective?.strictDynamic ?? false
			},
			styleDirective: {
				resources: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.resources] : [],
				hashes: manifest.csp?.styleDirective ? [...manifest.csp.styleDirective.hashes] : []
			},
			speculationRulesContent: manifest.csp?.speculationRulesContent,
			importMapContent: manifest.csp?.importMapContent,
			internalFetchHeaders: manifest.internalFetchHeaders
		};
		this.result = result;
		return result;
	}
	/**
	* Creates the Astro global object for a component render.
	*/
	createAstro(result, props, slotValues, apiContext) {
		let astroPagePartial;
		if (this.isRewriting) this.#astroPagePartial = this.createAstroPagePartial(result, apiContext);
		this.#astroPagePartial ??= this.createAstroPagePartial(result, apiContext);
		astroPagePartial = this.#astroPagePartial;
		const Astro = Object.create(astroPagePartial);
		Astro.props = props;
		Astro.self = null;
		Astro[slotValuesSymbol] = slotValues;
		return Astro;
	}
	/**
	* Creates the Astro page-level partial (prototype for Astro global).
	*/
	createAstroPagePartial(result, apiContext) {
		const state = this;
		const { cookies, locals, params, logger, url } = this;
		const { response } = result;
		const redirect = (path, status = 302) => {
			if (state.request[responseSentSymbol$1]) throw new AstroError({ ...ResponseSentError });
			return new Response(null, {
				status,
				headers: { Location: path }
			});
		};
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		const callAction = createCallAction(apiContext);
		const partial = {
			generator: ASTRO_GENERATOR,
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			cookies,
			get slots() {
				const slotsByAstro = result._metadata.slotsByAstro ??= /* @__PURE__ */ new WeakMap();
				let slots = slotsByAstro.get(this);
				if (slots === void 0) {
					slots = new Slots(result, this[slotValuesSymbol] ?? null, logger);
					slotsByAstro.set(this, slots);
				}
				return slots;
			},
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			locals,
			redirect,
			rewrite,
			request: this.request,
			response,
			site: getSite(this.manifest),
			getActionResult: createGetActionResult(locals),
			get callAction() {
				return callAction;
			},
			url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(logger);
			}
		};
		this.defineProviderGetters(partial);
		return partial;
	}
	getClientAddress() {
		const { clientAddress } = this;
		const routeData = this.routeData;
		if (routeData.prerender) throw new AstroError({
			...PrerenderClientAddressNotAvailable,
			message: PrerenderClientAddressNotAvailable.message(routeData.component)
		});
		if (clientAddress) return clientAddress;
		if (this.manifest.adapterName) throw new AstroError({
			...ClientAddressNotAvailable,
			message: ClientAddressNotAvailable.message(this.manifest.adapterName)
		});
		throw new AstroError(StaticClientAddressNotAvailable);
	}
	getCookies() {
		return this.cookies;
	}
	getCsp() {
		const state = this;
		if (!this.manifest.csp) {
			if (getEnvironment(this.manifest).runtimeMode === "production") this.logger.warn("csp", `context.csp was used when rendering the route ${s.green(state.routeData.route)}, but CSP was not configured. For more information, see https://docs.astro.build/en/reference/configuration-reference/#securitycsp`);
			return;
		}
		const warnedFallback = /* @__PURE__ */ new Set();
		const warnFallback = (family, kind) => {
			if (kind === "default" || !state.result) return;
			const defaultResources = (family === "script" ? state.result.scriptDirective : state.result.styleDirective).resources.map(normalizeCspResourceEntry).filter((entry) => entry.kind === "default").map((entry) => entry.resource);
			if (defaultResources.length === 0) return;
			const key = `${family}:${kind}`;
			if (warnedFallback.has(key)) return;
			warnedFallback.add(key);
			const general = `${family}-src`;
			const specific = `${general}-${kind === "element" ? "elem" : "attr"}`;
			state.logger.warn("csp", `A resource was added to \`${specific}\`, but \`${general}\` also defines custom resources (${defaultResources.join(" ")}). Because \`${specific}\` overrides \`${general}\` for its scope (browsers do not fall back), those resources will not apply there. Add them to \`${specific}\` as well if needed.`);
		};
		return {
			insertDirective(payload) {
				if (state.result) state.result.directives = pushDirective(state.result.directives, payload);
			},
			insertScriptResource(payload) {
				if (!state.result) return;
				warnFallback("script", normalizeCspResourceEntry(payload).kind);
				state.result.scriptDirective.resources.push(payload);
			},
			insertStyleResource(payload) {
				if (!state.result) return;
				warnFallback("style", normalizeCspResourceEntry(payload).kind);
				state.result.styleDirective.resources.push(payload);
			},
			insertStyleHash(payload) {
				state.result?.styleDirective.hashes.push(payload);
			},
			insertScriptHash(payload) {
				state.result?.scriptDirective.hashes.push(payload);
			}
		};
	}
	computeCurrentLocale() {
		const { url, manifest: { i18n }, routeData } = this;
		if (!i18n || !routeData) return;
		const { defaultLocale, locales, strategy } = i18n;
		const fallbackTo = strategy === "pathname-prefix-other-locales" || strategy === "domains-prefix-other-locales" ? defaultLocale : void 0;
		if (this.#currentLocale) return this.#currentLocale;
		let computedLocale;
		if (isRouteServerIsland(routeData)) {
			let referer = this.request.headers.get("referer");
			if (referer) {
				if (URL.canParse(referer)) referer = new URL(referer).pathname;
				computedLocale = computeCurrentLocale(referer, locales, defaultLocale);
			}
		} else {
			let pathname = routeData.pathname;
			if (this.#domainPathname) pathname = this.pathname;
			else if (url && !routeData.pattern.test(url.pathname)) {
				for (const fallbackRoute of routeData.fallbackRoutes) if (fallbackRoute.pattern.test(url.pathname)) {
					pathname = fallbackRoute.pathname;
					break;
				}
			}
			pathname = pathname && !isRoute404or500(routeData) ? pathname : url.pathname ?? this.pathname;
			computedLocale = computeCurrentLocale(pathname, locales, defaultLocale);
			if (routeData.params.length > 0) {
				const localeFromParams = computeCurrentLocaleFromParams(this.params, locales);
				if (localeFromParams) computedLocale = localeFromParams;
			}
		}
		this.#currentLocale = computedLocale ?? fallbackTo;
		return this.#currentLocale;
	}
	computePreferredLocale() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocale ??= computePreferredLocale(request, i18n.locales);
	}
	computePreferredLocaleList() {
		const { manifest: { i18n }, request } = this;
		if (!i18n) return;
		return this.#preferredLocaleList ??= computePreferredLocaleList(request, i18n.locales);
	}
	/**
	* Lazily loads the route's component module. Returns the cached
	* instance if already loaded. The promise is cached so concurrent
	* callers share the same load.
	*/
	async loadComponentInstance() {
		if (this.componentInstance) return this.componentInstance;
		if (this.#componentInstancePromise) return this.#componentInstancePromise;
		this.#componentInstancePromise = getEnvironment(this.manifest).getComponentByRoute(this.manifest, this.routeData).then((mod) => {
			this.componentInstance = mod;
			return mod;
		});
		return this.#componentInstancePromise;
	}
	/**
	* Registers a context provider under the given key. Handlers call
	* this to contribute values to the request context (e.g. sessions).
	* The `create` factory is called lazily on the first `resolve(key)`.
	*/
	provide(key, provider) {
		(this.#providers ??= /* @__PURE__ */ new Map()).set(key, provider);
	}
	/**
	* Lazily resolves a provider registered under `key`. Calls
	* `provider.create()` on first access and caches the result.
	* Returns `undefined` if no provider was registered for the key.
	*/
	resolve(key) {
		if (this.#providersResolvedValues?.has(key)) return this.#providersResolvedValues.get(key);
		const provider = this.#providers?.get(key);
		if (!provider) return void 0;
		const value = provider.create();
		(this.#providersResolvedValues ??= /* @__PURE__ */ new Map()).set(key, value);
		return value;
	}
	/**
	* Runs all registered `finalize` callbacks. Should be called after
	* the response is produced, typically in a `finally` block.
	*
	* Returns synchronously (no promise allocation) when nothing needs
	* finalizing — important for the hot path where sessions are not used.
	*/
	finalizeAll() {
		if (!this.#providersResolvedValues || this.#providersResolvedValues.size === 0) return;
		let chain;
		for (const [key, provider] of this.#providers) if (provider.finalize && this.#providersResolvedValues.has(key)) {
			const result = provider.finalize(this.#providersResolvedValues.get(key));
			if (result) chain = chain ? chain.then(() => result) : result;
		}
		return chain;
	}
	/**
	* Adds lazy getters to `target` for each registered provider key.
	* Used by context creation (APIContext, Astro global) so that
	* provider values like `session` and `cache` appear as properties
	* without hard-coding the keys.
	*
	* Always defines a `session` getter (returning `undefined` when no
	* provider is registered) so `ctx.session` / `Astro.session` is a
	* present property regardless of whether the sessions handler was
	* included in the pipeline.
	*/
	defineProviderGetters(target) {
		const state = this;
		if (this.#providers) for (const key of this.#providers.keys()) Object.defineProperty(target, key, {
			get: () => state.resolve(key),
			enumerable: true,
			configurable: true
		});
		if (!this.#providers?.has("session")) {
			let warned = false;
			Object.defineProperty(target, "session", {
				get() {
					if (!warned) {
						warned = true;
						state.logger.warn("session", "`Astro.session` was accessed but no session storage is configured. Either configure the storage manually or use an adapter that provides session storage. For more information, see https://docs.astro.build/en/guides/sessions/");
					}
				},
				enumerable: true,
				configurable: true
			});
		}
	}
	/**
	* Resolves the route to use for this request and stores it on
	* `this.routeData`. If the adapter (or the dev server) provided a
	* `routeData` via render options it's already set and this is a
	* no-op. Otherwise we use the app's synchronous route matcher and
	* fall back to a `404.astro` route so middleware can still run.
	*
	* Called eagerly from the constructor so individual handlers
	* (actions, pages, middleware, etc.) always see a resolved route
	* without the caller needing an extra setup step.
	*
	* Once routeData is known, finalizes `this.pathname`: in dev, if the
	* matched route has no `.html` extension, strip `.html` / `/index.html`
	* suffixes so the rendering pipeline sees the canonical pathname.
	*/
	/**
	* Strip `.html` / `/index.html` suffixes from the pathname so the
	* rendering pipeline sees the canonical route path. Only applies to
	* page routes where `.html` is framework-injected. Endpoint routes
	* preserve `.html` because any such suffix is user-provided (e.g.
	* from `getStaticPaths` params). Skipped when the matched route
	* itself has an `.html` extension in its definition.
	*/
	#stripHtmlExtension() {
		if (this.routeData && this.routeData.type === "page" && !routeHasHtmlExtension(this.routeData)) {
			const original = this.pathname;
			this.pathname = this.pathname.replace(/\/index\.html$/, "/").replace(/\.html$/, "");
			if (this.manifest.trailingSlash === "always" && this.pathname !== "" && !this.pathname.endsWith("/")) this.pathname += "/";
			if (this.pathname !== original && this.routeData.pattern.test(original) && !this.routeData.pattern.test(this.pathname)) this.pathname = original;
		}
	}
	#resolveRouteData() {
		if (this.routeData) {
			this.#stripHtmlExtension();
			return;
		}
		const matched = matchRoute(this.manifest, this.pathname);
		if (matched && matched.prerender && this.manifest.serverLike) {
			if (matched.params.length > 0) {
				const allMatches = matchAllRoutes(this.manifest, this.pathname);
				this.routeData = allMatches.find((r) => !r.prerender);
			} else this.routeData = void 0;
		} else this.routeData = matched;
		this.logger.debug("router", "Astro matched the following route for " + this.request.url);
		this.logger.debug("router", "RouteData:\n" + this.routeData);
		if (!this.routeData) {
			const custom404 = getCustom404Route(getRouteTable(this.manifest));
			if (custom404 && !custom404.prerender) this.routeData = custom404;
		}
		if (!this.routeData) {
			this.logger.debug("router", "Astro hasn't found routes that match " + this.request.url);
			this.logger.debug("router", "Here's the available routes:\n", getRouteTable(this.manifest));
			return;
		}
		this.#stripHtmlExtension();
	}
	/**
	* Strips the manifest's base from a normalized request pathname and prepends
	* a forward slash.
	*
	* Mirrors `BaseApp.removeBase`: the router matches against this stripped path
	* while middleware reads the un-stripped `context.url.pathname`, so both must
	* strip the base identically.
	*/
	#computePathname(normalizedPathname) {
		return prependForwardSlash(stripRequestBase(normalizedPathname, this.manifest.base));
	}
	/**
	* Decodes and normalizes the public request pathname before deriving the
	* separate pathname used for route matching.
	*/
	#normalizePathname(pathname) {
		try {
			pathname = validateAndDecodePathname(pathname);
		} catch {
			this.invalidEncoding = true;
		}
		return collapseDuplicateSlashes(pathname);
	}
	/**
	* Reads X-Forwarded-Proto, X-Forwarded-Host, and X-Forwarded-Port
	* from the request headers, validates them against the manifest's
	* `allowedDomains`, and updates `this.url` accordingly. Also resolves
	* `clientAddress` from X-Forwarded-For when the host is trusted.
	*
	* Only called when `allowedDomains` is configured — without it,
	* forwarded headers are never trusted.
	*/
	#applyForwardedHeaders() {
		const headers = this.request.headers;
		const allowedDomains = this.manifest.allowedDomains;
		const validated = validateForwardedHeaders(getFirstForwardedValue(headers.get("x-forwarded-proto") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-host") ?? void 0), getFirstForwardedValue(headers.get("x-forwarded-port") ?? void 0), allowedDomains, {
			protocol: this.url.protocol.slice(0, -1),
			host: this.url.host
		});
		if (!validated.protocol && !validated.host && !validated.port) return;
		if (validated.protocol) this.url.protocol = validated.protocol + ":";
		if (validated.host) {
			const forwardedUrl = new URL(`${this.url.protocol}//${validated.host}`);
			this.url.hostname = forwardedUrl.hostname;
			this.url.port = forwardedUrl.port;
		}
		if (validated.port) this.url.port = validated.port;
		if (validated.host !== void 0 && !this.clientAddress) {
			const forwardedFor = getFirstForwardedValue(this.request.headers.get("x-forwarded-for") ?? void 0);
			if (forwardedFor) this.clientAddress = forwardedFor;
		}
		this.request = new Request(this.url, this.request);
	}
	/**
	* Returns the resolved `props` for this render, computing them lazily
	* from the route + component module on first access. If the
	* `initialProps` already carries user-supplied props (e.g. the
	* container API) those are used verbatim.
	*/
	async getProps() {
		if (this.props !== null) return this.props;
		if (Object.keys(this.initialProps).length > 0) {
			this.props = this.initialProps;
			return this.props;
		}
		const mod = await this.loadComponentInstance();
		this.props = await getProps({
			mod,
			routeData: this.routeData,
			routeCache: getRouteCache(this.manifest),
			pathname: this.pathname,
			logger: this.logger,
			serverLike: this.manifest.serverLike,
			base: this.manifest.base,
			trailingSlash: this.manifest.trailingSlash
		});
		return this.props;
	}
	/**
	* Returns the `ActionAPIContext` for this render, creating it lazily.
	* Used by middleware, actions, and page dispatch.
	*/
	getActionAPIContext() {
		if (this.actionApiContext !== null) return this.actionApiContext;
		const state = this;
		const ctx = {
			get cookies() {
				return state.cookies;
			},
			routePattern: this.routeData.route,
			isPrerendered: this.routeData.prerender,
			get clientAddress() {
				return state.getClientAddress();
			},
			get currentLocale() {
				return state.computeCurrentLocale();
			},
			generator: ASTRO_GENERATOR,
			get locals() {
				return state.locals;
			},
			set locals(_) {
				throw new AstroError(LocalsReassigned);
			},
			params: this.params,
			get preferredLocale() {
				return state.computePreferredLocale();
			},
			get preferredLocaleList() {
				return state.computePreferredLocaleList();
			},
			request: this.request,
			site: getSite(this.manifest),
			url: this.url,
			get originPathname() {
				return getOriginPathname(state.request);
			},
			get csp() {
				return state.getCsp();
			},
			get logger() {
				return astroToRuntimeLogger(state.logger);
			}
		};
		this.defineProviderGetters(ctx);
		this.actionApiContext = ctx;
		return this.actionApiContext;
	}
	/**
	* Returns the `APIContext` for this render, creating it lazily from
	* the memoized props + action context.
	*
	* Called before `getProps()` has resolved, the context carries
	* `props: null` and is not memoized; the next call after `getProps()`
	* fills in `props` on the same object. Callers that read `props`
	* must await `getProps()` first.
	*/
	getAPIContext() {
		if (this.apiContext !== null) return this.apiContext;
		const actionApiContext = this.getActionAPIContext();
		const state = this;
		const redirect = (path, status = 302) => new Response(null, {
			status,
			headers: { Location: path }
		});
		const rewrite = async (reroutePayload) => {
			return await state.rewrite(reroutePayload);
		};
		actionApiContext[fetchStateSymbol] = this;
		const apiContext = Object.assign(actionApiContext, {
			props: this.props,
			redirect,
			rewrite,
			getActionResult: createGetActionResult(actionApiContext.locals),
			callAction: createCallAction(actionApiContext)
		});
		if (this.props !== null) this.apiContext = apiContext;
		return apiContext;
	}
	/**
	* Invalidates the cached `APIContext` so the next `getAPIContext()`
	* call re-derives it from the (possibly mutated) state. Used
	* after an in-flight rewrite swaps the route / request / params.
	*/
	invalidateContexts() {
		this.props = null;
		this.actionApiContext = null;
		this.apiContext = null;
	}
	resetResponseMetadata() {
		this.responseRouteType = void 0;
		this.skipErrorReroute = false;
	}
};
// node_modules/.pnpm/@astrojs+internal-helpers@0.14.0/node_modules/@astrojs/internal-helpers/dist/object.js
/**
* Keys that must be rejected when traversing object paths (e.g. dot-separated
* property lookups) to prevent prototype-pollution attacks.
*/
var FORBIDDEN_PATH_KEYS = /* @__PURE__ */ new Set([
	"__proto__",
	"constructor",
	"prototype"
]);
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/noop-actions.js
var NOOP_ACTIONS_MOD = { server: {} };
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/load.js
var actionsMemo = createAsyncManifestMemo(async (manifest) => manifest.actions ? await manifest.actions() : NOOP_ACTIONS_MOD);
/** Resolves the actions module from the manifest (a no-op module when none). */
function getActions(manifest) {
	return actionsMemo.get(manifest);
}
/**
* Looks up a single action handler by its dot-separated path.
*
* Each key of `path` must be encoded exactly as {@link encodeActionPathKey} encodes it.
*
* @throws {AstroError} `ActionNotFoundError` when no action exists at `path`, or when `path`
*   is not in that exact encoding.
* @throws {URIError} when a key is not valid percent-encoding.
*/
async function getAction(manifest, path) {
	const pathKeys = path.split(".").map((key) => decodeURIComponent(key));
	if (pathKeys.map(encodeActionPathKey).join(".") !== path) throw new AstroError({
		...ActionNotFoundError,
		message: ActionNotFoundError.message(path)
	});
	let { server } = await getActions(manifest);
	if (!server || !(typeof server === "object")) throw new TypeError(`Expected \`server\` export in actions file to be an object. Received ${typeof server}.`);
	for (const key of pathKeys) {
		if (typeof server === "function") throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (FORBIDDEN_PATH_KEYS.has(key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		if (!Object.hasOwn(server, key)) throw new AstroError({
			...ActionNotFoundError,
			message: ActionNotFoundError.message(pathKeys.join("."))
		});
		server = server[key];
	}
	if (typeof server !== "function") throw new TypeError(`Expected handler for action ${pathKeys.join(".")} to be a function. Received ${typeof server}.`);
	return server;
}
// node_modules/.pnpm/astro@7.5.0_@astrojs+markdown-remark@7.3.10_supports-color@10.2.2__@types+node@24.19.5__660c3e8f7f0c0f994b960436789faeaa/node_modules/astro/dist/actions/runtime/server.js
/**
* Access information about Action requests from middleware.
*/
function getActionContext(context) {
	const callerInfo = getCallerInfo(context);
	const actionResultAlreadySet = Boolean(context.locals._actionPayload);
	let action = void 0;
	if (callerInfo && context.request.method === "POST" && !actionResultAlreadySet) action = {
		calledFrom: callerInfo.from,
		name: callerInfo.name,
		handler: async () => {
			const { manifest } = getFetchStateFromAPIContext(context);
			const callerInfoName = shouldAppendForwardSlash(manifest.trailingSlash, manifest.buildFormat) ? removeTrailingForwardSlash(callerInfo.name) : callerInfo.name;
			let baseAction;
			try {
				baseAction = await getAction(manifest, callerInfoName);
			} catch (error) {
				if (error instanceof Error && "name" in error && typeof error.name === "string" && error.name === ActionNotFoundError.name) return {
					data: void 0,
					error: new ActionError({ code: "NOT_FOUND" })
				};
				if (error instanceof URIError) return {
					data: void 0,
					error: new ActionError({ code: "NOT_FOUND" })
				};
				throw error;
			}
			const bodySizeLimit = manifest.actionBodySizeLimit;
			let input;
			try {
				input = await parseRequestBody(context.request, bodySizeLimit);
			} catch (e) {
				if (e instanceof ActionError) return {
					data: void 0,
					error: e
				};
				if (e instanceof TypeError) return {
					data: void 0,
					error: new ActionError({ code: "UNSUPPORTED_MEDIA_TYPE" })
				};
				if (e instanceof SyntaxError) return {
					data: void 0,
					error: new ActionError({
						code: "BAD_REQUEST",
						message: "Invalid JSON request body"
					})
				};
				throw e;
			}
			const omitKeys = [
				"props",
				"getActionResult",
				"callAction",
				"redirect"
			];
			const actionAPIContext = Object.create(Object.getPrototypeOf(context), Object.fromEntries(Object.entries(Object.getOwnPropertyDescriptors(context)).filter(([key]) => !omitKeys.includes(key))));
			Reflect.set(actionAPIContext, ACTION_API_CONTEXT_SYMBOL, true);
			return baseAction.bind(actionAPIContext)(input);
		}
	};
	function setActionResult(actionName, actionResult) {
		context.locals._actionPayload = {
			actionResult,
			actionName
		};
	}
	return {
		action,
		setActionResult,
		serializeActionResult,
		deserializeActionResult
	};
}
function getCallerInfo(ctx) {
	if (ctx.routePattern === "/_actions/[...path]") return {
		from: "rpc",
		name: new URL(ctx.request.url).pathname.replace(/^.*\/_actions\//, "")
	};
	const queryParam = ctx.url.searchParams.get(ACTION_QUERY_PARAMS.actionName);
	if (queryParam) return {
		from: "form",
		name: queryParam
	};
}
async function parseRequestBody(request, bodySizeLimit) {
	const contentType = request.headers.get("content-type");
	const contentLengthHeader = request.headers.get("content-length");
	const contentLength = contentLengthHeader ? Number.parseInt(contentLengthHeader, 10) : void 0;
	const hasContentLength = typeof contentLength === "number" && Number.isFinite(contentLength);
	if (!contentType) return void 0;
	if (hasContentLength && contentLength > bodySizeLimit) throw new ActionError({
		code: "CONTENT_TOO_LARGE",
		message: `Request body exceeds ${bodySizeLimit} bytes`
	});
	try {
		if (hasContentType(contentType, formContentTypes)) {
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				return await new Request(request.url, {
					method: request.method,
					headers: request.headers,
					body: toArrayBuffer(body)
				}).formData();
			}
			return await request.clone().formData();
		}
		if (hasContentType(contentType, ["application/json"])) {
			if (contentLength === 0) return void 0;
			if (!hasContentLength) {
				const body = await readBodyWithLimit(request.clone(), bodySizeLimit);
				if (body.byteLength === 0) return void 0;
				return JSON.parse(new TextDecoder().decode(body));
			}
			return await request.clone().json();
		}
	} catch (e) {
		if (e instanceof BodySizeLimitError) throw new ActionError({
			code: "CONTENT_TOO_LARGE",
			message: `Request body exceeds ${bodySizeLimit} bytes`
		});
		throw e;
	}
	throw new TypeError("Unsupported content type");
}
var ACTION_API_CONTEXT_SYMBOL = Symbol.for("astro.actionAPIContext");
var formContentTypes = ["application/x-www-form-urlencoded", "multipart/form-data"];
function hasContentType(contentType, expected) {
	const type = contentType.split(";")[0].toLowerCase();
	return expected.some((t) => type === t);
}
function serializeActionResult(res) {
	if (res.error) {
		if (Object.assign({
			"ASSETS_PREFIX": void 0,
			"BASE_URL": "/",
			"DEV": false,
			"FIREFLY_DYNAMIC": "1",
			"MODE": "production",
			"PROD": true,
			"SITE": "https://blog.GuFengQwQ.top",
			"SSR": true
		}, { _: "/home/runner/setup-pnpm/node_modules/.bin/bin/pnpm" })?.DEV) actionResultErrorStack.set(res.error.stack);
		let body;
		if (res.error instanceof ActionInputError) body = {
			type: res.error.type,
			issues: res.error.issues,
			fields: res.error.fields
		};
		else body = {
			...res.error,
			message: res.error.message
		};
		return {
			type: "error",
			status: res.error.status,
			contentType: "application/json",
			body: JSON.stringify(body)
		};
	}
	if (res.data === void 0) return {
		type: "empty",
		status: 204
	};
	let body;
	try {
		body = stringify$2(res.data, { URL: (value) => value instanceof URL && value.href });
	} catch (e) {
		let hint = ActionsReturnedInvalidDataError.hint;
		if (res.data instanceof Response) hint = REDIRECT_STATUS_CODES.includes(res.data.status) ? "If you need to redirect when the action succeeds, trigger a redirect where the action is called. See the Actions guide for server and client redirect examples: https://docs.astro.build/en/guides/actions." : "If you need to return a Response object, try using a server endpoint instead. See https://docs.astro.build/en/guides/endpoints/#server-endpoints-api-routes";
		throw new AstroError({
			...ActionsReturnedInvalidDataError,
			message: ActionsReturnedInvalidDataError.message(String(e)),
			hint
		});
	}
	return {
		type: "data",
		status: 200,
		contentType: "application/json+devalue",
		body
	};
}
function toArrayBuffer(buffer) {
	const copy = new Uint8Array(buffer.byteLength);
	copy.set(buffer);
	return copy.buffer;
}
export { FetchFeatures as A, getEnvironment as C, getDefaultStatusCode as D, getResolvedLogger as E, getRenderOptions as F, setRenderOptions as I, getAmbientManifest as L, markFeatureUsed as M, createCrossOriginForbiddenResponse as N, getSetCookiesFromResponse as O, isForbiddenCrossOriginRequest as P, manifest as R, getRouteGenerator as S, getLogger as T, updateRouteTable as _, handleMiddleware as a, finalizeI18n as b, getFirstForwardedValue as c, provideSession as d, handleCache as f, matchRoute as g, matchAllRoutes as h, computePathnameFromDomain as i, getUsedFeatures as j, ALL_FETCH_FEATURES as k, validateForwardedHeaders as l, getRouteTable as m, serializeActionResult as n, renderErrorFromState as o, provideCache as p, FetchState as r, renderErrorPage as s, getActionContext as t, validateHost as u, handlePages as v, validateAndDecodePathname as w, getI18n as x, prepareResponse as y };
