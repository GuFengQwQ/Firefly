/*!
 * @plantuml/core (C) Copyright 2009-2024, Arnaud Roques
 * @xmldom/xmldom Copyright 2019 - present Christopher J. Brody and other contributors,
 * as listed in https://github.com/xmldom/xmldom/graphs/contributors
 * Copyright 2012 - 2017 @jindw <jindw@xidea.org> and other contributors,
 * as listed in https://github.com/jindw/xmldom/graphs/contributors
 *
 * Permission is hereby granted, free of charge, to any person obtaining a copy
 * of this software and associated documentation files (the "Software"), to deal
 * in the Software without restriction, including without limitation the rights
 * to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
 * copies of the Software, and to permit persons to whom the Software is
 * furnished to do so, subject to the following conditions:
 *
 * The above copyright notice and this permission notice shall be included in
 * all copies or substantial portions of the Software.
 *
 * THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 * IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 * FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 * AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 * LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 * OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 * THE SOFTWARE.
 */
import { assertSelfContainedSvgForDom } from "@mermanjs/web";
import { renderToString } from "@plantuml/core";
import "@plantuml/core/themes.js";
import { DOMImplementation, DOMParser, XMLSerializer } from "@xmldom/xmldom";
import { plantumlConfig } from "../../config/plantumlConfig";
import { injectTheme } from "../../plugins/plantuml-encoder.js";

// The TeaVM engine builds XML nodes and measures hidden SVG text even in
// renderToString. Give it an inert document and worker-local font metrics.
const xml = new DOMImplementation().createDocument(null, "body");
const element = xml.createElement.bind(xml);
const elementNS = xml.createElementNS.bind(xml);
const context = new OffscreenCanvas(1, 1).getContext("2d");
if (!context) throw new Error("OffscreenCanvas unavailable");
Object.assign(xml, {
	body: xml.documentElement,
	createElement(name: string) {
		return name === "canvas" ? new OffscreenCanvas(1, 1) : element(name);
	},
	createElementNS(namespace: string | null, name: string) {
		const node = elementNS(namespace, name);
		if (name === "svg") Object.assign(node, { style: {} });
		if (name === "text") {
			Object.assign(node, {
				getBBox() {
					const size = Number(node.getAttribute("font-size")) || 12;
					context.font = `${size}px ${node.getAttribute("font-family") || "sans-serif"}`;
					const metrics = context.measureText(node.textContent || "");
					const ascent = metrics.fontBoundingBoxAscent ?? size * 0.8;
					const descent = metrics.fontBoundingBoxDescent ?? size * 0.2;
					return {
						width: metrics.width,
						height: ascent + descent,
						x: 0,
						y: -ascent,
					};
				},
			});
		}
		return node;
	},
});
Object.assign(globalThis, {
	window: { document: xml },
	document: xml,
	XMLSerializer,
	DOMParser,
	// Themes are bundled. Decline every script/stdlib lookup, and never
	// register a file loader. No network fallback for unsupported diagrams.
	PLANTUML_STDLIB_LOADER(
		_url: string,
		_ok: unknown,
		fail: (reason: string) => void,
	) {
		fail("External resources disabled");
	},
});

async function draw(code: string, dark: boolean): Promise<string | null> {
	const source = code.trim();
	if (
		!source ||
		/^\s*!(?:include\w*|import|theme[^\n]*\bfrom)\b/im.test(source)
	)
		return null;
	const wrapped = /^@start\w+/im.test(source)
		? source
		: `@startuml\n${source}\n@enduml`;
	const theme = dark ? plantumlConfig.darkTheme : plantumlConfig.lightTheme;
	try {
		const svg = await new Promise<string>((resolve, reject) => {
			renderToString(
				injectTheme(wrapped, theme).split(/\r?\n/),
				resolve,
				reject,
				{
					maxSvgSize: 4096,
				},
			);
		});
		if (svg.length > 2_000_000) return null;
		assertSelfContainedSvgForDom(svg);
		return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
	} catch {
		return null;
	}
}

self.onmessage = async ({
	data,
}: MessageEvent<{ codes: string[]; dark: boolean }>) => {
	const value = [];
	for (const code of data.codes) value.push(await draw(code, data.dark));
	self.postMessage({ value });
};
