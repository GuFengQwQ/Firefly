import { a as I, i as j, n as y, t as F } from "./editor-worker-BEH-qgbU.js";
import { t as x } from "./katex-CKvMvclx.js";
function K(e, t) {
	const i = (t || {}).force || !1;
	j(e, s);
	function s(n) {
		i ? delete n.position : n.position = void 0;
	}
}
function D(e, t) {
	const i = F(e, t);
	return K(i, { force: !0 }), delete i.data, i;
}
const k = (function(e, t, i) {
	const s = I(i);
	if (!e || !e.type || !e.children) throw new Error("Expected parent node");
	if (typeof t == "number") {
		if (t < 0 || t === Number.POSITIVE_INFINITY) throw new Error("Expected positive finite number as index");
	} else if (t = e.children.indexOf(t), t < 0) throw new Error("Expected child node or index");
	for (; ++t < e.children.length;) if (s(e.children[t], t, e)) return e.children[t];
}), N = /\n/g, A = /[\t ]+/g, b = y("br"), E = y(q), H = y("p"), v = y("tr"), L = y([
	"datalist",
	"head",
	"noembed",
	"noframes",
	"noscript",
	"rp",
	"script",
	"style",
	"template",
	"title",
	_,
	U
]), T = y([
	"address",
	"article",
	"aside",
	"blockquote",
	"body",
	"caption",
	"center",
	"dd",
	"dialog",
	"dir",
	"dl",
	"dt",
	"div",
	"figure",
	"figcaption",
	"footer",
	"form,",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"header",
	"hgroup",
	"hr",
	"html",
	"legend",
	"li",
	"listing",
	"main",
	"menu",
	"nav",
	"ol",
	"p",
	"plaintext",
	"pre",
	"section",
	"ul",
	"xmp"
]);
function M(e, t) {
	const i = t || {}, s = "children" in e ? e.children : [], n = T(e), o = S(e, {
		whitespace: i.whitespace || "normal",
		breakBefore: !1,
		breakAfter: !1
	}), r = [];
	(e.type === "text" || e.type === "comment") && r.push(...O(e, {
		whitespace: o,
		breakBefore: !0,
		breakAfter: !0
	}));
	let l = -1;
	for (; ++l < s.length;) r.push(...C(s[l], e, {
		whitespace: o,
		breakBefore: l ? void 0 : n,
		breakAfter: l < s.length - 1 ? b(s[l + 1]) : n
	}));
	const c = [];
	let a;
	for (l = -1; ++l < r.length;) {
		const u = r[l];
		typeof u == "number" ? a !== void 0 && u > a && (a = u) : u && (a !== void 0 && a > -1 && c.push(`
`.repeat(a) || " "), a = -1, c.push(u));
	}
	return c.join("");
}
function C(e, t, i) {
	return e.type === "element" ? R(e, t, i) : e.type === "text" ? i.whitespace === "normal" ? O(e, i) : W(e) : [];
}
function R(e, t, i) {
	const s = S(e, i), n = e.children || [];
	let o = -1, r = [];
	if (L(e)) return r;
	let l, c;
	for (b(e) || v(e) && k(t, e, v) ? c = `
` : H(e) ? (l = 2, c = 2) : T(e) && (l = 1, c = 1); ++o < n.length;) r = r.concat(C(n[o], e, {
		whitespace: s,
		breakBefore: o ? void 0 : l,
		breakAfter: o < n.length - 1 ? b(n[o + 1]) : c
	}));
	return E(e) && k(t, e, E) && r.push("	"), l && r.unshift(l), c && r.push(c), r;
}
function O(e, t) {
	const i = String(e.value), s = [], n = [];
	let o = 0;
	for (; o <= i.length;) {
		N.lastIndex = o;
		const c = N.exec(i), a = c && "index" in c ? c.index : i.length;
		s.push(X(i.slice(o, a).replace(/[\u061C\u200E\u200F\u202A-\u202E\u2066-\u2069]/g, ""), o === 0 ? t.breakBefore : !0, a === i.length ? t.breakAfter : !0)), o = a + 1;
	}
	let r = -1, l;
	for (; ++r < s.length;) s[r].charCodeAt(s[r].length - 1) === 8203 || r < s.length - 1 && s[r + 1].charCodeAt(0) === 8203 ? (n.push(s[r]), l = void 0) : s[r] ? (typeof l == "number" && n.push(l), n.push(s[r]), l = 0) : (r === 0 || r === s.length - 1) && n.push(0);
	return n;
}
function W(e) {
	return [String(e.value)];
}
function X(e, t, i) {
	const s = [];
	let n = 0, o;
	for (; n < e.length;) {
		A.lastIndex = n;
		const r = A.exec(e);
		o = r ? r.index : e.length, !n && !o && r && !t && s.push(""), n !== o && s.push(e.slice(n, o)), n = r ? o + r[0].length : o;
	}
	return n !== o && !i && s.push(""), s.join(" ");
}
function S(e, t) {
	if (e.type === "element") {
		const i = e.properties || {};
		switch (e.tagName) {
			case "listing":
			case "plaintext":
			case "xmp": return "pre";
			case "nobr": return "nowrap";
			case "pre": return i.wrap ? "pre-wrap" : "pre";
			case "td":
			case "th": return i.noWrap ? "nowrap" : t.whitespace;
			case "textarea": return "pre-wrap";
		}
	}
	return t.whitespace;
}
function _(e) {
	return !!(e.properties || {}).hidden;
}
function q(e) {
	return e.tagName === "td" || e.tagName === "th";
}
function U(e) {
	return e.tagName === "dialog" && !(e.properties || {}).open;
}
const P = [];
const V = "skip";
function Y(e, t, i, s) {
	let n;
	typeof t == "function" && typeof i != "function" ? (s = i, i = t) : n = t;
	const o = I(n), r = s ? -1 : 1;
	l(e, void 0, [])();
	function l(c, a, u) {
		const f = c && typeof c == "object" ? c : {};
		if (typeof f.type == "string") {
			const p = typeof f.tagName == "string" ? f.tagName : typeof f.name == "string" ? f.name : void 0;
			Object.defineProperty(g, "name", { value: "node (" + (c.type + (p ? "<" + p + ">" : "")) + ")" });
		}
		return g;
		function g() {
			let p = P, h, d, w;
			if ((!t || o(c, a, u[u.length - 1] || void 0)) && (p = z(i(c, u)), p[0] === !1)) return p;
			if ("children" in c && c.children) {
				const m = c;
				if (m.children && p[0] !== "skip") for (d = (s ? m.children.length : -1) + r, w = u.concat(m); d > -1 && d < m.children.length;) {
					if (h = l(m.children[d], d, w)(), h[0] === !1) return h;
					d = typeof h[1] == "number" ? h[1] : d + r;
				}
			}
			return p;
		}
	}
}
function z(e) {
	return Array.isArray(e) ? e : typeof e == "number" ? [!0, e] : e == null ? P : [e];
}
const G = {}, J = [];
function $(e) {
	const t = e || G;
	return function(i, s) {
		Y(i, "element", function(n, o) {
			const r = Array.isArray(n.properties.className) ? n.properties.className : J, l = r.includes("language-math"), c = r.includes("math-display"), a = r.includes("math-inline");
			let u = c;
			if (!l && !c && !a) return;
			let f = o[o.length - 1], g = n;
			if (n.tagName === "code" && l && f && f.type === "element" && f.tagName === "pre" && (g = f, f = o[o.length - 2], u = !0), !f) return;
			const p = M(g, { whitespace: "pre" });
			let h;
			try {
				h = x.renderToString(p, {
					...t,
					displayMode: u,
					throwOnError: !0
				});
			} catch (w) {
				const m = w, B = m.name.toLowerCase();
				s.message("Could not render math with KaTeX", {
					ancestors: [...o, n],
					cause: m,
					place: n.position,
					ruleId: B,
					source: "rehype-katex"
				});
				try {
					h = x.renderToString(p, {
						...t,
						displayMode: u,
						strict: "ignore",
						throwOnError: !1
					});
				} catch {
					h = [{
						type: "element",
						tagName: "span",
						properties: {
							className: ["katex-error"],
							style: "color:" + (t.errorColor || "#cc0000"),
							title: String(w)
						},
						children: [{
							type: "text",
							value: p
						}]
					}];
				}
			}
			typeof h == "string" && (h = D(h, { fragment: !0 }).children);
			const d = f.children.indexOf(g);
			return f.children.splice(d, 1, ...h), V;
		});
	};
}
export { $ as default };
