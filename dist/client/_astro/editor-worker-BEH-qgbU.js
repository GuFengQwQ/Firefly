var Oh = Object.create, Vn = Object.defineProperty, kh = Object.getOwnPropertyDescriptor, Rh = Object.getOwnPropertyNames, Bh = Object.getPrototypeOf, As = Object.prototype.hasOwnProperty, fF = (e, t, n) => () => {
	if (n) throw n[0];
	try {
		return e && (t = e(e = 0)), t;
	} catch (r) {
		throw n = [r], r;
	}
}, Ph = (e, t) => () => (t || (e((t = { exports: {} }).exports, t, t.exports), e = null), t.exports), cu = (e, t) => {
	let n = Object.setPrototypeOf({}, null);
	for (var r in e) Vn(n, r, {
		get: e[r],
		enumerable: !0
	});
	return t & 1 || Vn(n, Symbol.toStringTag, { value: "Module" }), t & 2 ? n : Object.preventExtensions(n);
}, hu = (e, t, n, r) => {
	if (t && typeof t == "object" || typeof t == "function") for (let i of Rh(t)) !As.call(e, i) && i !== n && (r = kh(t, i), Vn(e, i, {
		get: r && r.get && !r.configurable ? r.get : () => t[i],
		enumerable: !r || r.enumerable
	}));
	return e;
}, wh = (e, t, n) => (n = e != null ? Oh(Bh(e)) : {}, hu(t || !e || !e.__esModule || !As.call(e, "default") ? Vn(n, "default", {
	value: e,
	enumerable: !0
}) : n, e)), dF = (e) => As.call(e, "module.exports") ? e["module.exports"] : hu(Vn({}, "__esModule", { value: !0 }), e);
const Ur = (function(e) {
	if (e == null) return Uh;
	if (typeof e == "function") return Hr(e);
	if (typeof e == "object") return Array.isArray(e) ? xh(e) : Mh(e);
	if (typeof e == "string") return vh(e);
	throw new Error("Expected function, string, or object as test");
});
function xh(e) {
	const t = [];
	let n = -1;
	for (; ++n < e.length;) t[n] = Ur(e[n]);
	return Hr(r);
	function r(...i) {
		let s = -1;
		for (; ++s < t.length;) if (t[s].apply(this, i)) return !0;
		return !1;
	}
}
function Mh(e) {
	const t = e;
	return Hr(n);
	function n(r) {
		const i = r;
		let s;
		for (s in e) if (i[s] !== t[s]) return !1;
		return !0;
	}
}
function vh(e) {
	return Hr(t);
	function t(n) {
		return n && n.type === e;
	}
}
function Hr(e) {
	return t;
	function t(n, r, i) {
		return !!(Hh(n) && e.call(this, n, typeof r == "number" ? r : void 0, i || void 0));
	}
}
function Uh() {
	return !0;
}
function Hh(e) {
	return e !== null && typeof e == "object" && "type" in e;
}
const Eu = [];
const bt = "skip";
function Sr(e, t, n, r) {
	if (!e || typeof e != "object") throw new Error("Unexpected value `" + e + "` for `tree`, expected node");
	let i = !0, s, a, o, l;
	if (typeof n == "function" || n && typeof n == "object" ? (s = t, a = n, r && (i = !1)) : (a = t, n && (i = !1)), typeof a == "function") o = a;
	else if (a && typeof a == "object") {
		if (!(a.enter === null || a.enter === void 0)) if (typeof a.enter == "function") o = a.enter;
		else throw new Error("Unexpected value `" + a.enter + "` for `visitors.enter`, expected optional visitor");
		if (typeof a.exit == "function") l = a.exit;
		else throw new Error("Unexpected value `" + a.exit + "` for `visitors.exit`, expected visitor (pass a visitor directly if you only want an enter visitor)");
	} else throw new Error("Unexpected value `" + a + "` for `enter` or `visitors`, expected visitor or object with visitors");
	const h = Ur(s), E = i ? 1 : -1;
	f(e, void 0, [])();
	function f(m, d, D) {
		const S = m && typeof m == "object" ? m : {};
		if (typeof S.type == "string") {
			const N = typeof S.tagName == "string" ? S.tagName : typeof S.name == "string" ? S.name : void 0;
			Object.defineProperty(y, "name", { value: "node (" + (m.type + (N ? "<" + N + ">" : "")) + ")" });
		}
		return y;
		function y() {
			const N = !s || h(m, d, D[D.length - 1] || void 0);
			let F = Eu;
			if (o && N && (F = ma(o(m, D, d)), F[0] === !1)) return F;
			if ("children" in m && m.children) {
				const B = m;
				if (B.children && F[0] !== "skip") {
					let M = (i ? -1 : B.children.length) + E;
					const U = [...D, B];
					for (; M > -1 && M < B.children.length;) {
						const P = f(B.children[M], M, U)();
						if (P[0] === !1) return P;
						M = typeof P[1] == "number" ? P[1] : M + E;
					}
				}
			}
			if (l && N) {
				const B = ma(l(m, D, d));
				if (B[0] === "skip") throw new Error("Unexpected value `" + B[0] + "` from `exit`, expected `CONTINUE`, `EXIT`, index, or nothing");
				if (B[0] === !1 || typeof B[1] == "number") return B;
			}
			return F;
		}
	}
}
function ma(e) {
	return Array.isArray(e) ? e : typeof e == "number" ? [!0, e] : e == null ? Eu : [e];
}
function Ae(e, t, n, r) {
	let i, s, a;
	typeof n == "function" || n && typeof n == "object" ? (i = t, s = n, a = r) : (s = t, a = n), typeof s == "function" ? Sr(e, i, Vi(s), a) : Sr(e, i, $h(s), a);
}
function $h(e) {
	return !e || typeof e != "object" ? e : {
		enter: typeof e.enter == "function" ? Vi(e.enter) : e.enter,
		exit: typeof e.exit == "function" ? Vi(e.exit) : e.exit
	};
}
function Vi(e) {
	return t;
	function t(n, r, i) {
		return e(n, i, r[r.length - 1]);
	}
}
const ke = {
	activeTabClass: "active",
	activeBlockClass: "active",
	tabClass: "rcg-tab",
	tabContainerClass: "rcg-tab-container",
	blockContainerClass: "rcg-block",
	codeGroupClass: "rehype-code-group"
}, jt = (e, t) => t ? `${e} ${t}` : e, qh = (e) => ({
	activeTabClass: jt(ke.activeTabClass, e?.activeTabClass),
	activeBlockClass: jt(ke.activeBlockClass, e?.activeBlockClass),
	tabClass: jt(ke.tabClass, e?.tabClass),
	tabContainerClass: jt(ke.tabContainerClass, e?.tabContainerClass),
	blockContainerClass: jt(ke.blockContainerClass, e?.blockContainerClass),
	codeGroupClass: jt(ke.codeGroupClass, e?.codeGroupClass)
}), lt = `.${ke.codeGroupClass}`, sr = `.${ke.tabContainerClass}`, yt = `.${ke.tabClass}`, Jt = `.${ke.blockContainerClass}`, mt = `${lt}[data-rcg-orientation="vertical"]`, Yh = `
:where(${lt}) {
  --_rcg-accent: var(--rcg-accent, #2563eb);
  --_rcg-border-color: var(--rcg-border-color, #d4d4d8);
  --_rcg-focus-color: var(--rcg-focus-color, #2563eb);
  --_rcg-tab-background: var(--rcg-tab-background, transparent);
  --_rcg-tab-background-active: var(--rcg-tab-background-active, #f4f4f5);
  display: grid;
  gap: 0;
  min-width: 0;
}
:where(${sr}) {
  display: flex;
  gap: 0.125rem;
  overflow-x: auto;
  border-block-end: 1px solid var(--_rcg-border-color);
}
:where(${yt}) {
  padding: 0.5rem 1rem;
  margin: 0;
  cursor: pointer;
  color: var(--rcg-tab-color);
  border: 0;
  border-block-end: 2px solid transparent;
  background: var(--_rcg-tab-background);
  font: inherit;
}
:where(${yt}.${ke.activeTabClass}) {
  border-block-end-color: var(--_rcg-accent);
  background: var(--_rcg-tab-background-active);
  font-weight: 600;
}
:where(${yt}:focus-visible) {
  outline: 2px solid var(--_rcg-focus-color);
  outline-offset: -2px;
}
:where(${Jt}) {
  min-width: 0;
  overflow-x: auto;
  margin: 0;
}
:where(${mt}) {
  grid-template-columns: minmax(max-content, 12rem) minmax(0, 1fr);
  align-items: start;
}
:where(${mt} ${sr}) {
  flex-direction: column;
  inline-size: 100%;
  border-block-end: 0;
  border-inline-end: 1px solid var(--_rcg-border-color);
}
:where(${mt} ${yt}) {
  text-align: start;
  border-block-end: 0;
  border-inline-end: 2px solid transparent;
}
:where(${mt} ${yt}.${ke.activeTabClass}) {
  border-inline-end-color: var(--_rcg-accent);
}
@media (max-width: 40rem) {
  :where(${mt}) {
    grid-template-columns: minmax(0, 1fr);
  }
  :where(${mt} ${sr}) {
    flex-direction: row;
    border-inline-end: 0;
    border-block-end: 1px solid var(--_rcg-border-color);
  }
  :where(${mt} ${yt}) {
    text-align: center;
    border-inline-end: 0;
    border-block-end: 2px solid transparent;
  }
  :where(${mt} ${yt}.${ke.activeTabClass}) {
    border-block-end-color: var(--_rcg-accent);
  }
}
${lt}[data-rcg-enhanced] ${Jt} {
  display: none;
}
${lt}[data-rcg-enhanced] ${Jt}.${ke.activeBlockClass} {
  display: block;
}
@media (prefers-color-scheme: dark) {
  :where(${lt}) {
    --_rcg-accent: var(--rcg-accent, #60a5fa);
    --_rcg-border-color: var(--rcg-border-color, #3f3f46);
    --_rcg-focus-color: var(--rcg-focus-color, #93c5fd);
    --_rcg-tab-background-active: var(--rcg-tab-background-active, #27272a);
  }
}
@supports (color: light-dark(black, white)) {
  :where(${lt}) {
    --_rcg-accent: var(--rcg-accent, light-dark(#2563eb, #60a5fa));
    --_rcg-border-color: var(--rcg-border-color, light-dark(#d4d4d8, #3f3f46));
    --_rcg-focus-color: var(--rcg-focus-color, light-dark(#2563eb, #93c5fd));
    --_rcg-tab-background-active: var(--rcg-tab-background-active, light-dark(#f4f4f5, #27272a));
  }
}
@media (forced-colors: active) {
  :where(${lt}) {
    --_rcg-accent: Highlight;
    --_rcg-border-color: CanvasText;
    --_rcg-focus-color: Highlight;
  }
}
@media print {
  ${sr} {
    display: none;
  }
  ${lt}[data-rcg-enhanced] ${Jt},
  ${lt} ${Jt}[hidden] {
    display: block !important;
    break-inside: avoid;
  }
  :where(${Jt})::before {
    content: attr(data-rcg-label);
    display: block;
    margin-block-end: 0.4rem;
    font-weight: 600;
  }
}
`;
function jn(e) {
	return "children" in e ? fu(e) : "value" in e ? e.value : "";
}
function zh(e) {
	return e.type === "text" ? e.value : "children" in e ? fu(e) : "";
}
function fu(e) {
	let t = -1;
	const n = [];
	for (; ++t < e.children.length;) n[t] = zh(e.children[t]);
	return n.join("");
}
const du = (e = document) => {
	const t = e;
	if (t.__rehypeCodeGroupCleanup__) return t.__rehypeCodeGroupCleanup__;
	const n = /* @__PURE__ */ new Map(), r = (d) => {
		const D = d.getAttribute("data-rcg-sync");
		return D ? `rehype-code-group:${D}` : void 0;
	}, i = (d) => {
		const D = r(d);
		if (D) {
			if (d.getAttribute("data-rcg-persist") === "url") return new URL(location.href).searchParams.get(`rcg-${d.getAttribute("data-rcg-sync")}`);
			if (d.getAttribute("data-rcg-persist") === "local") try {
				return localStorage.getItem(D) ?? void 0;
			} catch {
				return;
			}
		}
	}, s = (d, D) => {
		if (d.getAttribute("data-rcg-persist") === "url") {
			const y = d.getAttribute("data-rcg-sync");
			if (!y) return;
			const N = new URL(location.href);
			N.searchParams.set(`rcg-${y}`, D), history.replaceState(history.state, "", N);
			return;
		}
		if (d.getAttribute("data-rcg-persist") !== "local") return;
		const S = r(d);
		if (S) try {
			localStorage.setItem(S, D);
		} catch {}
	}, a = (d, D) => {
		const S = Array.from(d.querySelectorAll(".rcg-tab")), y = Array.from(d.querySelectorAll(".rcg-block")), N = (d.getAttribute("data-rcg-active-tab-classes") ?? "active").split(/\s+/).filter(Boolean), F = (d.getAttribute("data-rcg-active-block-classes") ?? "active").split(/\s+/).filter(Boolean);
		S.forEach((B, M) => {
			const U = M === D;
			B.setAttribute("aria-selected", String(U)), B.tabIndex = U ? 0 : -1;
			for (const P of N) B.classList.toggle(P, U);
			for (const P of F) y[M]?.classList.toggle(P, U);
			y[M] && (y[M].hidden = !U);
		});
	}, o = (d) => {
		const D = Array.from(d.querySelectorAll(".rcg-tab")), S = Array.from(d.querySelectorAll(".rcg-block"));
		if (D.length === 0 || D.length !== S.length) return;
		let y = Math.max(0, D.findIndex((U) => U.getAttribute("aria-selected") === "true"));
		const N = d.getAttribute("data-rcg-sync") ?? void 0, F = i(d), B = F ?? (N ? n.get(N) : void 0);
		if (B) {
			const U = D.findIndex((P) => P.getAttribute("data-rcg-value") === B);
			U >= 0 && (y = U);
		}
		const M = D[y]?.getAttribute("data-rcg-value");
		N && M && n.set(N, M), d.setAttribute("data-rcg-enhanced", ""), a(d, y), N && F && e.querySelectorAll(".rehype-code-group").forEach((U) => {
			if (U === d || !U.hasAttribute("data-rcg-enhanced") || U.getAttribute("data-rcg-sync") !== N) return;
			const P = Array.from(U.querySelectorAll(".rcg-tab")).findIndex((X) => X.getAttribute("data-rcg-value") === F);
			P >= 0 && a(U, P);
		});
	}, l = (d, D) => {
		const S = d.closest(".rehype-code-group");
		if (!S || !e.contains(S)) return;
		const y = Array.from(S.querySelectorAll(".rcg-tab")), N = Array.from(S.querySelectorAll(".rcg-block")), F = y.indexOf(d);
		if (F < 0 || !N[F]) return;
		a(S, F);
		const B = S.getAttribute("data-rcg-sync") ?? void 0, M = d.getAttribute("data-rcg-value") ?? d.textContent?.trim() ?? String(F);
		B && (n.set(B, M), e.querySelectorAll(".rehype-code-group").forEach((U) => {
			if (U === S || U.getAttribute("data-rcg-sync") !== B) return;
			const P = Array.from(U.querySelectorAll(".rcg-tab")).findIndex((X) => X.getAttribute("data-rcg-value") === M);
			P >= 0 && (a(U, P), s(U, M));
		})), s(S, M), S.dispatchEvent(new CustomEvent("rehype-code-group:change", {
			bubbles: !0,
			detail: {
				index: F,
				source: D,
				syncKey: B,
				value: M
			}
		}));
	}, h = (d) => {
		const D = d.target;
		if (!(D instanceof Element)) return;
		const S = D.closest(".rcg-tab");
		S && l(S, "pointer");
	}, E = (d) => {
		if (!(d instanceof KeyboardEvent)) return;
		const D = d.target;
		if (!(D instanceof HTMLElement) || !D.matches(".rcg-tab")) return;
		const S = D.closest(".rehype-code-group");
		if (!S || !e.contains(S)) return;
		const y = Array.from(S.querySelectorAll(".rcg-tab")), N = y.indexOf(D);
		if (N < 0) return;
		let F;
		if (d.key === "Home" && (F = 0), d.key === "End" && (F = y.length - 1), F === void 0) {
			const M = D.closest("[role=\"tablist\"]")?.getAttribute("aria-orientation") === "vertical", U = getComputedStyle(S).direction, P = M ? d.key === "ArrowDown" ? 1 : d.key === "ArrowUp" ? -1 : 0 : d.key === "ArrowRight" ? U === "rtl" ? -1 : 1 : d.key === "ArrowLeft" ? U === "rtl" ? 1 : -1 : 0;
			if (P === 0) return;
			F = (N + P + y.length) % y.length;
		}
		d.preventDefault();
		const B = y[F];
		B.focus(), l(B, "keyboard");
	};
	e.querySelectorAll(".rehype-code-group").forEach(o), e.addEventListener("click", h), e.addEventListener("keydown", E);
	const f = new MutationObserver((d) => {
		for (const D of d) for (const S of D.addedNodes) S instanceof Element && (S.matches(".rehype-code-group") && o(S), S.querySelectorAll(".rehype-code-group").forEach(o));
	});
	f.observe(e, {
		childList: !0,
		subtree: !0
	});
	const m = () => {
		f.disconnect(), e.removeEventListener("click", h), e.removeEventListener("keydown", E), delete t.__rehypeCodeGroupCleanup__;
	};
	return t.__rehypeCodeGroupCleanup__ = m, m;
};
typeof document < "u" && du(document);
const Wh = (e) => `(${du.toString()})(document);`, Vh = (e, t, n, r, i) => ({
	type: "element",
	tagName: "div",
	properties: {
		className: t.tabContainerClass.split(" "),
		role: "tablist",
		"aria-label": r
	},
	children: e.map((s, a) => ({
		type: "element",
		tagName: "button",
		properties: {
			type: "button",
			className: [...t.tabClass.split(" "), ...a === i ? t.activeTabClass.split(" ") : []],
			role: "tab",
			"aria-selected": a === i ? "true" : "false",
			"aria-controls": `${n}-block-${a}`,
			"data-rcg-value": s.value,
			id: `${n}-tab-${a}`,
			tabIndex: a === i ? 0 : -1
		},
		children: [{
			type: "text",
			value: s.label
		}]
	}))
}), Gh = (e, t, n, r, i, s) => {
	const a = r === i;
	return {
		type: "element",
		tagName: "div",
		properties: {
			className: [...t.blockContainerClass.split(" "), ...a ? t.activeBlockClass.split(" ") : []],
			role: "tabpanel",
			"aria-labelledby": `${n}-tab-${r}`,
			"data-rcg-label": s,
			id: `${n}-block-${r}`
		},
		children: e
	};
}, mu = (e, t, n, r = "Code examples", i) => {
	const s = Math.max(0, e.findIndex((o) => o.value === i)), a = { className: t.codeGroupClass.split(" ") };
	return t.activeTabClass !== "active" && (a["data-rcg-active-tab-classes"] = t.activeTabClass), t.activeBlockClass !== "active" && (a["data-rcg-active-block-classes"] = t.activeBlockClass), {
		type: "element",
		tagName: "div",
		properties: a,
		children: [Vh(e, t, n, r, s), ...e.map((o, l) => Gh(o.children, t, n, l, s, o.label))]
	};
}, Qh = (e, t, n, r) => {
	const { parentNode: i, startIndex: s, tabLabels: a } = e, o = [];
	for (let l = s + 1; l < t; l++) {
		const h = i.children[l];
		if (h.type === "element") {
			const E = o.length;
			o.push({
				children: [h],
				label: a[E],
				value: a[E]
			});
		}
	}
	return mu(o, n, r);
}, Kh = (e) => ({
	type: "element",
	tagName: "style",
	properties: e ? { nonce: e } : {},
	children: [{
		type: "text",
		value: Yh
	}]
}), Xh = (e, t) => ({
	type: "element",
	tagName: "script",
	properties: {
		type: "text/javascript",
		...t ? { nonce: t } : {}
	},
	children: [{
		type: "text",
		value: Wh(e)
	}]
}), jh = {
	"\"": "\"",
	"'": "'",
	"“": "”",
	"‘": "’"
}, Gi = (e) => e === void 0 ? void 0 : jh[e], pu = /^::: code-group labels=\[([^\]]+)\]$/, Jh = ":::", Zh = (e) => {
	const t = [];
	let n = "", r = !1, i;
	for (const s of e) r ? (n += s, r = !1) : s === "\\" ? r = !0 : i ? s === i ? i = void 0 : n += s : Gi(s) ? i = Gi(s) : s === "," ? (t.push(n.trim()), n = "") : n += s;
	return r && (n += "\\"), t.push(n.trim()), t;
}, eE = (e) => {
	const t = jn(e).trim().match(pu);
	return e.tagName === "p" && t !== null;
}, tE = (e) => e.tagName === "p" && jn(e).trim() === Jh, nE = (e, t, n, r, i) => {
	const s = jn(e).trim().match(pu);
	if (s) {
		const a = Zh(s[1]).map(i);
		r.push({
			parentNode: n,
			startIndex: t,
			tabLabels: a
		});
	}
}, rE = (e, t, n, r, i) => {
	const s = n.pop(), a = e;
	if (s && s.parentNode === t) {
		const { parentNode: o, startIndex: l } = s, h = o.children.slice(l + 1, a).filter((f) => f.type === "element").length;
		if (h !== s.tabLabels.length) return {
			found: !1,
			skipIndex: -1,
			warning: `Code group has ${s.tabLabels.length} labels but ${h} panel${h === 1 ? "" : "s"}.`
		};
		const E = Qh(s, a, r, i);
		return o.children.splice(l, a - l + 1, E), {
			found: !0,
			skipIndex: l + 1
		};
	}
	return {
		found: !1,
		skipIndex: -1,
		warning: void 0
	};
}, iE = /^:::: code-group(?:\s+(.*))?$/, sE = /^::: code-tab(?:\s+(.*))?$/, ni = (e) => e.type === "element" && e.tagName === "p" ? jn(e).trim() : void 0, aE = (e) => {
	if (!e) return !1;
	const t = e.charCodeAt(0);
	return t >= 48 && t <= 57 || t >= 65 && t <= 90 || e === "_" || e === "-" || t >= 97 && t <= 122;
}, pa = (e = "") => {
	const t = /* @__PURE__ */ new Map();
	let n = 0;
	for (; n < e.length;) {
		for (; /\s/.test(e[n] ?? "");) n += 1;
		const r = n;
		for (; aE(e[n]);) n += 1;
		if (r === n || e[n] !== "=") {
			n = r + 1;
			continue;
		}
		const i = e.slice(r, n);
		n += 1;
		const s = Gi(e[n]);
		if (s) {
			n += 1;
			let o = "", l = !1;
			for (; n < e.length;) {
				const h = e[n];
				if (h === s) {
					n += 1, l = !0;
					break;
				}
				if (h === "\\" && n + 1 < e.length) {
					const E = e[n + 1];
					o += E === "\\" || E === "\"" || E === "'" ? E : `\\${E}`, n += 2;
					continue;
				}
				o += h, n += 1;
			}
			if (!l) break;
			t.set(i, o);
			continue;
		}
		const a = n;
		for (; n < e.length && !/\s/.test(e[n] ?? "");) n += 1;
		a < n && t.set(i, e.slice(a, n));
	}
	return t;
}, oE = (e) => e.type === "text" && e.value.trim() === "", uE = (e) => e.filter((t) => t.type !== "doctype"), Tu = (e, t, n, r = 0, i = (s) => s) => {
	let s = 0;
	for (let a = 0; a < e.children.length; a += 1) {
		const o = e.children[a], l = ni(o)?.match(iE);
		if (!l) {
			o.type === "element" && (s += Tu(o, t, n, r + s, i));
			continue;
		}
		const h = pa(l[1]), E = [];
		let f = a + 1, m = -1;
		for (; f < e.children.length;) {
			for (; f < e.children.length && oE(e.children[f]);) f += 1;
			const B = ni(e.children[f]);
			if (B === "::::") {
				m = f;
				break;
			}
			const M = B?.match(sE);
			if (!M) break;
			const U = pa(M[1]), P = U.get("label");
			if (!P) break;
			const X = f + 1;
			for (f = X; f < e.children.length && ni(e.children[f]) !== ":::";) f += 1;
			if (f >= e.children.length) break;
			E.push({
				children: uE(e.children.slice(X, f)),
				label: i(P),
				value: U.get("value") ?? P
			}), f += 1;
		}
		if (m < 0 || E.length === 0) continue;
		const d = mu(E, t, `${n}-${r + s}`, h.get("label") ?? "Code examples", h.get("default")), D = h.get("sync"), S = h.get("persist"), y = S === "local" || S === "url" ? S : void 0, N = h.get("orientation"), F = N === "horizontal" || N === "vertical" ? N : void 0;
		if (D && (d.properties["data-rcg-sync"] = D), y && (d.properties["data-rcg-persist"] = y), F) {
			d.properties["data-rcg-orientation"] = F;
			const B = d.children[0];
			B?.type === "element" && (B.properties["aria-orientation"] = F);
		}
		e.children.splice(a, m - a + 1, d), s += 1;
	}
	return s;
}, lE = (e, t, n, r) => {
	if (n) {
		n.children.push(...t);
		return;
	}
	if (r) {
		r.children.unshift({
			type: "element",
			tagName: "head",
			properties: {},
			children: t
		});
		return;
	}
	e.children.unshift(...t);
}, cE = (e, t, n, r) => {
	const i = t.nonce ? { nonce: t.nonce } : {};
	lE(e, [{
		type: "element",
		tagName: "link",
		properties: {
			rel: ["stylesheet"],
			href: t.stylesheetHref,
			...i
		},
		children: []
	}, {
		type: "element",
		tagName: "script",
		properties: {
			type: "module",
			src: t.scriptSrc,
			...i
		},
		children: []
	}], n, r);
}, hE = (e, t, n, r, i = -1, s) => {
	let a = n;
	const o = r, l = Kh(s), h = Xh(t, s);
	a ? (i !== -1 ? a.children.splice(i, 0, l) : a.children.push(l), a.children.push(h)) : o ? (a = {
		type: "element",
		tagName: "head",
		properties: {},
		children: [l, h]
	}, o.children.unshift(a)) : e.children.unshift(l, h);
}, EE = {
	package: "📦",
	robot: "🤖",
	rocket: "🚀",
	sparkles: "✨",
	yarn: "🧶"
}, Cs = (e) => e.replace(/:([a-z0-9_+-]+):/gi, (t, n) => EE[n] ?? t), fE = (e, t, n) => {
	const { assets: r = "inline", customClassNames: i, idPrefix: s = "rcg", labelResolver: a = Cs } = t, o = qh(i);
	let l, h, E = -1;
	const f = [];
	let m = Tu(e, o, s, 0, a), d = m > 0;
	Ae(e, "element", (S, y, N) => {
		if (S.type !== "element" || y === void 0 || (S.tagName === "head" && (l = S), S.tagName === "html" && (h = S), S.tagName === "style" && E === -1 && (E = y ?? -1), !N)) return;
		const F = N;
		if (eE(S)) return nE(S, y, F, f, a), [bt];
		if (tE(S)) {
			const { found: B, skipIndex: M, warning: U } = rE(y, F, f, o, `${s}-${m}`);
			if (U && n(U, S), B) return m += 1, d = B, [bt, M];
		}
	});
	const D = typeof r == "string" ? r : r.mode;
	return d && D === "inline" && hE(e, o, l, h, E, typeof r == "object" ? r.nonce : void 0), d && typeof r == "object" && r.mode === "external" && cE(e, r, l, h), d;
}, dE = (e = {}) => {
	const { diagnostics: t = "warn" } = e;
	return (n, r) => {
		fE(n, e, (i, s) => {
			t === "error" ? r.fail(i, s, "rehype-code-group:panel-count") : t === "warn" && r.message(i, s, "rehype-code-group:panel-count");
		});
	};
}, { defineProperty: mE } = Object, gu = typeof self == "object" ? self : globalThis, Ta = (e, t) => {
	switch (e) {
		case "Function":
		case "SharedWorker":
		case "Worker":
		case "eval":
		case "setInterval":
		case "setTimeout": throw new TypeError("unable to deserialize " + e);
	}
	return new gu[e](t);
}, pE = (e, t) => {
	const n = (i, s) => (e.set(s, i), i), r = (i) => {
		if (e.has(i)) return e.get(i);
		const [s, a] = t[i];
		switch (s) {
			case 0:
			case -1: return n(a, i);
			case 1: {
				const o = n([], i);
				for (const l of a) o.push(r(l));
				return o;
			}
			case 2: {
				const o = n({}, i);
				for (const [l, h] of a) {
					const E = r(l), f = r(h);
					E === "__proto__" ? mE(o, E, {
						value: f,
						configurable: !0,
						enumerable: !0,
						writable: !0
					}) : o[E] = f;
				}
				return o;
			}
			case 3: return n(new Date(a), i);
			case 4: {
				const { source: o, flags: l } = a;
				return n(new RegExp(o, l), i);
			}
			case 5: {
				const o = n(/* @__PURE__ */ new Map(), i);
				for (const [l, h] of a) o.set(r(l), r(h));
				return o;
			}
			case 6: {
				const o = n(/* @__PURE__ */ new Set(), i);
				for (const l of a) o.add(r(l));
				return o;
			}
			case 7: {
				const { name: o, message: l } = a;
				return n(typeof gu[o] == "function" ? Ta(o, l) : new Error(l), i);
			}
			case 8: return n(BigInt(a), i);
			case "BigInt": return n(Object(BigInt(a)), i);
			case "ArrayBuffer": return n(new Uint8Array(a).buffer, a);
			case "DataView": {
				const { buffer: o } = new Uint8Array(a);
				return n(new DataView(o), a);
			}
			case "-0": return -0;
		}
		return n(Ta(s, a), i);
	};
	return r;
}, ga = (e) => pE(/* @__PURE__ */ new Map(), e)(0), Bt = "", { toString: TE } = {}, { keys: gE, is: DE } = Object, Cn = (e) => {
	const t = typeof e;
	if (t !== "object" || !e) return [0, t];
	const n = TE.call(e).slice(8, -1);
	switch (n) {
		case "Array": return [1, Bt];
		case "Object": return [2, Bt];
		case "Date": return [3, Bt];
		case "RegExp": return [4, Bt];
		case "Map": return [5, Bt];
		case "Set": return [6, Bt];
		case "DataView": return [1, n];
	}
	return n.includes("Array") ? [1, n] : e instanceof Error ? [7, e.name || "Error"] : [2, n];
}, ar = ([e, t]) => e === 0 && (t === "function" || t === "symbol"), AE = (e, t, n, r) => {
	const i = (a, o) => {
		const l = r.push(a) - 1;
		return n.set(o, l), l;
	}, s = (a) => {
		if (n.has(a)) return n.get(a);
		let [o, l] = Cn(a);
		switch (o) {
			case 0: {
				let E = a;
				switch (l) {
					case "bigint":
						o = 8, E = a.toString();
						break;
					case "number":
						if (!a && DE(a, -0)) return r.push(["-0"]) - 1;
						break;
					case "function":
					case "symbol":
						if (e) throw new TypeError("unable to serialize " + l);
						E = null;
						break;
					case "undefined": return i([-1], a);
				}
				return i([o, E], a);
			}
			case 1: {
				if (l) {
					let m = a;
					return l === "DataView" ? m = new Uint8Array(a.buffer) : l === "ArrayBuffer" && (m = new Uint8Array(a)), i([l, [...m]], a);
				}
				const E = [], f = i([o, E], a);
				for (const m of a) E.push(s(m));
				return f;
			}
			case 2: {
				if (l) switch (l) {
					case "BigInt": return i([l, a.toString()], a);
					case "Boolean":
					case "Number":
					case "String": return i([l, a.valueOf()], a);
				}
				if (t && "toJSON" in a) return s(a.toJSON());
				const E = [], f = i([o, E], a);
				for (const m of gE(a)) (e || !ar(Cn(a[m]))) && E.push([s(m), s(a[m])]);
				return f;
			}
			case 3: return i([o, isNaN(a.getTime()) ? Bt : a.toISOString()], a);
			case 4: {
				const { source: E, flags: f } = a;
				return i([o, {
					source: E,
					flags: f
				}], a);
			}
			case 5: {
				const E = [], f = i([o, E], a);
				for (const [m, d] of a) (e || !(ar(Cn(m)) || ar(Cn(d)))) && E.push([s(m), s(d)]);
				return f;
			}
			case 6: {
				const E = [], f = i([o, E], a);
				for (const m of a) (e || !ar(Cn(m))) && E.push(s(m));
				return f;
			}
		}
		const { message: h } = a;
		return i([o, {
			name: l,
			message: h
		}], a);
	};
	return s;
}, Da = (e, { json: t, lossy: n } = {}) => {
	const r = [];
	return AE(!(t || n), !!t, /* @__PURE__ */ new Map(), r)(e), r;
};
var Yt = typeof structuredClone == "function" ? (e, t) => t && ("json" in t || "lossy" in t) ? ga(Da(e, t)) : structuredClone(e) : (e, t) => ga(Da(e, t));
var Jn = class {
	constructor(e, t, n) {
		this.normal = t, this.property = e, n && (this.space = n);
	}
};
Jn.prototype.normal = {};
Jn.prototype.property = {};
Jn.prototype.space = void 0;
function Du(e, t) {
	const n = {}, r = {};
	for (const i of e) Object.assign(n, i.property), Object.assign(r, i.normal);
	return new Jn(n, r, t);
}
function Gn(e) {
	return e.toLowerCase();
}
var Pe = class {
	constructor(e, t) {
		this.attribute = t, this.property = e;
	}
};
Pe.prototype.attribute = "";
Pe.prototype.booleanish = !1;
Pe.prototype.boolean = !1;
Pe.prototype.commaOrSpaceSeparated = !1;
Pe.prototype.commaSeparated = !1;
Pe.prototype.defined = !1;
Pe.prototype.mustUseProperty = !1;
Pe.prototype.number = !1;
Pe.prototype.overloadedBoolean = !1;
Pe.prototype.property = "";
Pe.prototype.spaceSeparated = !1;
Pe.prototype.space = void 0;
var Qi = cu({
	boolean: () => ee,
	booleanish: () => pe,
	commaOrSpaceSeparated: () => ve,
	commaSeparated: () => Ht,
	number: () => V,
	overloadedBoolean: () => Ki,
	spaceSeparated: () => ce
});
let CE = 0;
const ee = zt(), pe = zt(), Ki = zt(), V = zt(), ce = zt(), Ht = zt(), ve = zt();
function zt() {
	return 2 ** ++CE;
}
const ri = Object.keys(Qi);
var _s = class extends Pe {
	constructor(e, t, n, r) {
		let i = -1;
		if (super(e, t), Aa(this, "space", r), typeof n == "number") for (; ++i < ri.length;) {
			const s = ri[i];
			Aa(this, ri[i], (n & Qi[s]) === Qi[s]);
		}
	}
};
_s.prototype.defined = !0;
function Aa(e, t, n) {
	n && (e[t] = n);
}
function En(e) {
	const t = {}, n = {};
	for (const [r, i] of Object.entries(e.properties)) {
		const s = new _s(r, e.transform(e.attributes || {}, r), i, e.space);
		e.mustUseProperty && e.mustUseProperty.includes(r) && (s.mustUseProperty = !0), t[r] = s, n[Gn(r)] = r, n[Gn(s.attribute)] = r;
	}
	return new Jn(t, n, e.space);
}
const Au = En({
	properties: {
		ariaActiveDescendant: null,
		ariaAtomic: pe,
		ariaAutoComplete: null,
		ariaBusy: pe,
		ariaChecked: pe,
		ariaColCount: V,
		ariaColIndex: V,
		ariaColSpan: V,
		ariaControls: ce,
		ariaCurrent: null,
		ariaDescribedBy: ce,
		ariaDetails: null,
		ariaDisabled: pe,
		ariaDropEffect: ce,
		ariaErrorMessage: null,
		ariaExpanded: pe,
		ariaFlowTo: ce,
		ariaGrabbed: pe,
		ariaHasPopup: null,
		ariaHidden: pe,
		ariaInvalid: null,
		ariaKeyShortcuts: null,
		ariaLabel: null,
		ariaLabelledBy: ce,
		ariaLevel: V,
		ariaLive: null,
		ariaModal: pe,
		ariaMultiLine: pe,
		ariaMultiSelectable: pe,
		ariaOrientation: null,
		ariaOwns: ce,
		ariaPlaceholder: null,
		ariaPosInSet: V,
		ariaPressed: pe,
		ariaReadOnly: pe,
		ariaRelevant: null,
		ariaRequired: pe,
		ariaRoleDescription: ce,
		ariaRowCount: V,
		ariaRowIndex: V,
		ariaRowSpan: V,
		ariaSelected: pe,
		ariaSetSize: V,
		ariaSort: null,
		ariaValueMax: V,
		ariaValueMin: V,
		ariaValueNow: V,
		ariaValueText: null,
		role: null
	},
	transform(e, t) {
		return t === "role" ? t : "aria-" + t.slice(4).toLowerCase();
	}
});
function Cu(e, t) {
	return t in e ? e[t] : t;
}
function _u(e, t) {
	return Cu(e, t.toLowerCase());
}
const _E = En({
	attributes: {
		acceptcharset: "accept-charset",
		classname: "class",
		htmlfor: "for",
		httpequiv: "http-equiv"
	},
	mustUseProperty: [
		"checked",
		"multiple",
		"muted",
		"selected"
	],
	properties: {
		abbr: null,
		accept: Ht,
		acceptCharset: ce,
		accessKey: ce,
		action: null,
		allow: null,
		allowFullScreen: ee,
		allowPaymentRequest: ee,
		allowUserMedia: ee,
		alpha: ee,
		alt: null,
		as: null,
		async: ee,
		autoCapitalize: null,
		autoComplete: ce,
		autoFocus: ee,
		autoPlay: ee,
		blocking: ce,
		capture: null,
		charSet: null,
		checked: ee,
		cite: null,
		className: ce,
		closedBy: null,
		colorSpace: null,
		cols: V,
		colSpan: V,
		command: null,
		commandFor: null,
		content: null,
		contentEditable: pe,
		controls: ee,
		controlsList: ce,
		coords: V | Ht,
		crossOrigin: null,
		data: null,
		dateTime: null,
		decoding: null,
		default: ee,
		defer: ee,
		dir: null,
		dirName: null,
		disabled: ee,
		download: Ki,
		draggable: pe,
		encType: null,
		enterKeyHint: null,
		fetchPriority: null,
		form: null,
		formAction: null,
		formEncType: null,
		formMethod: null,
		formNoValidate: ee,
		formTarget: null,
		headers: ce,
		height: V,
		hidden: Ki,
		high: V,
		href: null,
		hrefLang: null,
		htmlFor: ce,
		httpEquiv: ce,
		id: null,
		imageSizes: null,
		imageSrcSet: null,
		inert: ee,
		inputMode: null,
		integrity: null,
		is: null,
		isMap: ee,
		itemId: null,
		itemProp: ce,
		itemRef: ce,
		itemScope: ee,
		itemType: ce,
		kind: null,
		label: null,
		lang: null,
		language: null,
		list: null,
		loading: null,
		loop: ee,
		low: V,
		manifest: null,
		max: null,
		maxLength: V,
		media: null,
		method: null,
		min: null,
		minLength: V,
		multiple: ee,
		muted: ee,
		name: null,
		nonce: null,
		noModule: ee,
		noValidate: ee,
		onAbort: null,
		onAfterPrint: null,
		onAuxClick: null,
		onBeforeMatch: null,
		onBeforePrint: null,
		onBeforeToggle: null,
		onBeforeUnload: null,
		onBlur: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onContextLost: null,
		onContextMenu: null,
		onContextRestored: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFormData: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLanguageChange: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadEnd: null,
		onLoadStart: null,
		onMessage: null,
		onMessageError: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRejectionHandled: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onScrollEnd: null,
		onSecurityPolicyViolation: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onSlotChange: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnhandledRejection: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onWheel: null,
		open: ee,
		optimum: V,
		pattern: null,
		ping: ce,
		placeholder: null,
		playsInline: ee,
		popover: null,
		popoverTarget: null,
		popoverTargetAction: null,
		poster: null,
		preload: null,
		readOnly: ee,
		referrerPolicy: null,
		rel: ce,
		required: ee,
		reversed: ee,
		rows: V,
		rowSpan: V,
		sandbox: ce,
		scope: null,
		scoped: ee,
		seamless: ee,
		selected: ee,
		shadowRootClonable: ee,
		shadowRootCustomElementRegistry: ee,
		shadowRootDelegatesFocus: ee,
		shadowRootMode: null,
		shadowRootSerializable: ee,
		shape: null,
		size: V,
		sizes: null,
		slot: null,
		span: V,
		spellCheck: pe,
		src: null,
		srcDoc: null,
		srcLang: null,
		srcSet: null,
		start: V,
		step: null,
		style: null,
		tabIndex: V,
		target: null,
		title: null,
		translate: null,
		type: null,
		typeMustMatch: ee,
		useMap: null,
		value: pe,
		width: V,
		wrap: null,
		writingSuggestions: null,
		align: null,
		aLink: null,
		archive: ce,
		axis: null,
		background: null,
		bgColor: null,
		border: V,
		borderColor: null,
		bottomMargin: V,
		cellPadding: null,
		cellSpacing: null,
		char: null,
		charOff: null,
		classId: null,
		clear: null,
		code: null,
		codeBase: null,
		codeType: null,
		color: null,
		compact: ee,
		declare: ee,
		event: null,
		face: null,
		frame: null,
		frameBorder: null,
		hSpace: V,
		leftMargin: V,
		link: null,
		longDesc: null,
		lowSrc: null,
		marginHeight: V,
		marginWidth: V,
		noResize: ee,
		noHref: ee,
		noShade: ee,
		noWrap: ee,
		object: null,
		profile: null,
		prompt: null,
		rev: null,
		rightMargin: V,
		rules: null,
		scheme: null,
		scrolling: pe,
		standby: null,
		summary: null,
		text: null,
		topMargin: V,
		valueType: null,
		version: null,
		vAlign: null,
		vLink: null,
		vSpace: V,
		allowTransparency: null,
		autoCorrect: null,
		autoSave: null,
		credentialless: ee,
		disablePictureInPicture: ee,
		disableRemotePlayback: ee,
		exportParts: Ht,
		part: ce,
		prefix: null,
		property: null,
		results: V,
		security: null,
		unselectable: null
	},
	space: "html",
	transform: _u
}), NE = En({
	attributes: {
		accentHeight: "accent-height",
		alignmentBaseline: "alignment-baseline",
		arabicForm: "arabic-form",
		baselineShift: "baseline-shift",
		capHeight: "cap-height",
		className: "class",
		clipPath: "clip-path",
		clipRule: "clip-rule",
		colorInterpolation: "color-interpolation",
		colorInterpolationFilters: "color-interpolation-filters",
		colorProfile: "color-profile",
		colorRendering: "color-rendering",
		crossOrigin: "crossorigin",
		dataType: "datatype",
		dominantBaseline: "dominant-baseline",
		enableBackground: "enable-background",
		fillOpacity: "fill-opacity",
		fillRule: "fill-rule",
		floodColor: "flood-color",
		floodOpacity: "flood-opacity",
		fontFamily: "font-family",
		fontSize: "font-size",
		fontSizeAdjust: "font-size-adjust",
		fontStretch: "font-stretch",
		fontStyle: "font-style",
		fontVariant: "font-variant",
		fontWeight: "font-weight",
		glyphName: "glyph-name",
		glyphOrientationHorizontal: "glyph-orientation-horizontal",
		glyphOrientationVertical: "glyph-orientation-vertical",
		hrefLang: "hreflang",
		horizAdvX: "horiz-adv-x",
		horizOriginX: "horiz-origin-x",
		horizOriginY: "horiz-origin-y",
		imageRendering: "image-rendering",
		letterSpacing: "letter-spacing",
		lightingColor: "lighting-color",
		markerEnd: "marker-end",
		markerMid: "marker-mid",
		markerStart: "marker-start",
		maskType: "mask-type",
		navDown: "nav-down",
		navDownLeft: "nav-down-left",
		navDownRight: "nav-down-right",
		navLeft: "nav-left",
		navNext: "nav-next",
		navPrev: "nav-prev",
		navRight: "nav-right",
		navUp: "nav-up",
		navUpLeft: "nav-up-left",
		navUpRight: "nav-up-right",
		onAbort: "onabort",
		onActivate: "onactivate",
		onAfterPrint: "onafterprint",
		onBeforePrint: "onbeforeprint",
		onBegin: "onbegin",
		onCancel: "oncancel",
		onCanPlay: "oncanplay",
		onCanPlayThrough: "oncanplaythrough",
		onChange: "onchange",
		onClick: "onclick",
		onClose: "onclose",
		onCopy: "oncopy",
		onCueChange: "oncuechange",
		onCut: "oncut",
		onDblClick: "ondblclick",
		onDrag: "ondrag",
		onDragEnd: "ondragend",
		onDragEnter: "ondragenter",
		onDragExit: "ondragexit",
		onDragLeave: "ondragleave",
		onDragOver: "ondragover",
		onDragStart: "ondragstart",
		onDrop: "ondrop",
		onDurationChange: "ondurationchange",
		onEmptied: "onemptied",
		onEnd: "onend",
		onEnded: "onended",
		onError: "onerror",
		onFocus: "onfocus",
		onFocusIn: "onfocusin",
		onFocusOut: "onfocusout",
		onHashChange: "onhashchange",
		onInput: "oninput",
		onInvalid: "oninvalid",
		onKeyDown: "onkeydown",
		onKeyPress: "onkeypress",
		onKeyUp: "onkeyup",
		onLoad: "onload",
		onLoadedData: "onloadeddata",
		onLoadedMetadata: "onloadedmetadata",
		onLoadStart: "onloadstart",
		onMessage: "onmessage",
		onMouseDown: "onmousedown",
		onMouseEnter: "onmouseenter",
		onMouseLeave: "onmouseleave",
		onMouseMove: "onmousemove",
		onMouseOut: "onmouseout",
		onMouseOver: "onmouseover",
		onMouseUp: "onmouseup",
		onMouseWheel: "onmousewheel",
		onOffline: "onoffline",
		onOnline: "ononline",
		onPageHide: "onpagehide",
		onPageShow: "onpageshow",
		onPaste: "onpaste",
		onPause: "onpause",
		onPlay: "onplay",
		onPlaying: "onplaying",
		onPopState: "onpopstate",
		onProgress: "onprogress",
		onRateChange: "onratechange",
		onRepeat: "onrepeat",
		onReset: "onreset",
		onResize: "onresize",
		onScroll: "onscroll",
		onSeeked: "onseeked",
		onSeeking: "onseeking",
		onSelect: "onselect",
		onShow: "onshow",
		onStalled: "onstalled",
		onStorage: "onstorage",
		onSubmit: "onsubmit",
		onSuspend: "onsuspend",
		onTimeUpdate: "ontimeupdate",
		onToggle: "ontoggle",
		onUnload: "onunload",
		onVolumeChange: "onvolumechange",
		onWaiting: "onwaiting",
		onZoom: "onzoom",
		overlinePosition: "overline-position",
		overlineThickness: "overline-thickness",
		paintOrder: "paint-order",
		panose1: "panose-1",
		pointerEvents: "pointer-events",
		referrerPolicy: "referrerpolicy",
		renderingIntent: "rendering-intent",
		shapeRendering: "shape-rendering",
		stopColor: "stop-color",
		stopOpacity: "stop-opacity",
		strikethroughPosition: "strikethrough-position",
		strikethroughThickness: "strikethrough-thickness",
		strokeDashArray: "stroke-dasharray",
		strokeDashOffset: "stroke-dashoffset",
		strokeLineCap: "stroke-linecap",
		strokeLineJoin: "stroke-linejoin",
		strokeMiterLimit: "stroke-miterlimit",
		strokeOpacity: "stroke-opacity",
		strokeWidth: "stroke-width",
		tabIndex: "tabindex",
		textAnchor: "text-anchor",
		textDecoration: "text-decoration",
		textRendering: "text-rendering",
		transformOrigin: "transform-origin",
		typeOf: "typeof",
		underlinePosition: "underline-position",
		underlineThickness: "underline-thickness",
		unicodeBidi: "unicode-bidi",
		unicodeRange: "unicode-range",
		unitsPerEm: "units-per-em",
		vAlphabetic: "v-alphabetic",
		vHanging: "v-hanging",
		vIdeographic: "v-ideographic",
		vMathematical: "v-mathematical",
		vectorEffect: "vector-effect",
		vertAdvY: "vert-adv-y",
		vertOriginX: "vert-origin-x",
		vertOriginY: "vert-origin-y",
		wordSpacing: "word-spacing",
		writingMode: "writing-mode",
		xHeight: "x-height",
		playbackOrder: "playbackorder",
		timelineBegin: "timelinebegin"
	},
	properties: {
		about: ve,
		accentHeight: V,
		accumulate: null,
		additive: null,
		alignmentBaseline: null,
		alphabetic: V,
		amplitude: V,
		arabicForm: null,
		ascent: V,
		attributeName: null,
		attributeType: null,
		azimuth: V,
		bandwidth: null,
		baselineShift: null,
		baseFrequency: null,
		baseProfile: null,
		bbox: null,
		begin: null,
		bias: V,
		by: null,
		calcMode: null,
		capHeight: V,
		className: ce,
		clip: null,
		clipPath: null,
		clipPathUnits: null,
		clipRule: null,
		color: null,
		colorInterpolation: null,
		colorInterpolationFilters: null,
		colorProfile: null,
		colorRendering: null,
		content: null,
		contentScriptType: null,
		contentStyleType: null,
		crossOrigin: null,
		cursor: null,
		cx: null,
		cy: null,
		d: null,
		dataType: null,
		defaultAction: null,
		descent: V,
		diffuseConstant: V,
		direction: null,
		display: null,
		dur: null,
		divisor: V,
		dominantBaseline: null,
		download: ee,
		dx: null,
		dy: null,
		edgeMode: null,
		editable: null,
		elevation: V,
		enableBackground: null,
		end: null,
		event: null,
		exponent: V,
		externalResourcesRequired: null,
		fill: null,
		fillOpacity: V,
		fillRule: null,
		filter: null,
		filterRes: null,
		filterUnits: null,
		floodColor: null,
		floodOpacity: null,
		focusable: null,
		focusHighlight: null,
		fontFamily: null,
		fontSize: null,
		fontSizeAdjust: null,
		fontStretch: null,
		fontStyle: null,
		fontVariant: null,
		fontWeight: null,
		format: null,
		fr: null,
		from: null,
		fx: null,
		fy: null,
		g1: Ht,
		g2: Ht,
		glyphName: Ht,
		glyphOrientationHorizontal: null,
		glyphOrientationVertical: null,
		glyphRef: null,
		gradientTransform: null,
		gradientUnits: null,
		handler: null,
		hanging: V,
		hatchContentUnits: null,
		hatchUnits: null,
		height: null,
		href: null,
		hrefLang: null,
		horizAdvX: V,
		horizOriginX: V,
		horizOriginY: V,
		id: null,
		ideographic: V,
		imageRendering: null,
		initialVisibility: null,
		in: null,
		in2: null,
		intercept: V,
		k: V,
		k1: V,
		k2: V,
		k3: V,
		k4: V,
		kernelMatrix: ve,
		kernelUnitLength: null,
		keyPoints: null,
		keySplines: null,
		keyTimes: null,
		kerning: null,
		lang: null,
		lengthAdjust: null,
		letterSpacing: null,
		lightingColor: null,
		limitingConeAngle: V,
		local: null,
		markerEnd: null,
		markerMid: null,
		markerStart: null,
		markerHeight: null,
		markerUnits: null,
		markerWidth: null,
		mask: null,
		maskContentUnits: null,
		maskType: null,
		maskUnits: null,
		mathematical: null,
		max: null,
		media: null,
		mediaCharacterEncoding: null,
		mediaContentEncodings: null,
		mediaSize: V,
		mediaTime: null,
		method: null,
		min: null,
		mode: null,
		name: null,
		navDown: null,
		navDownLeft: null,
		navDownRight: null,
		navLeft: null,
		navNext: null,
		navPrev: null,
		navRight: null,
		navUp: null,
		navUpLeft: null,
		navUpRight: null,
		numOctaves: null,
		observer: null,
		offset: null,
		onAbort: null,
		onActivate: null,
		onAfterPrint: null,
		onBeforePrint: null,
		onBegin: null,
		onCancel: null,
		onCanPlay: null,
		onCanPlayThrough: null,
		onChange: null,
		onClick: null,
		onClose: null,
		onCopy: null,
		onCueChange: null,
		onCut: null,
		onDblClick: null,
		onDrag: null,
		onDragEnd: null,
		onDragEnter: null,
		onDragExit: null,
		onDragLeave: null,
		onDragOver: null,
		onDragStart: null,
		onDrop: null,
		onDurationChange: null,
		onEmptied: null,
		onEnd: null,
		onEnded: null,
		onError: null,
		onFocus: null,
		onFocusIn: null,
		onFocusOut: null,
		onHashChange: null,
		onInput: null,
		onInvalid: null,
		onKeyDown: null,
		onKeyPress: null,
		onKeyUp: null,
		onLoad: null,
		onLoadedData: null,
		onLoadedMetadata: null,
		onLoadStart: null,
		onMessage: null,
		onMouseDown: null,
		onMouseEnter: null,
		onMouseLeave: null,
		onMouseMove: null,
		onMouseOut: null,
		onMouseOver: null,
		onMouseUp: null,
		onMouseWheel: null,
		onOffline: null,
		onOnline: null,
		onPageHide: null,
		onPageShow: null,
		onPaste: null,
		onPause: null,
		onPlay: null,
		onPlaying: null,
		onPopState: null,
		onProgress: null,
		onRateChange: null,
		onRepeat: null,
		onReset: null,
		onResize: null,
		onScroll: null,
		onSeeked: null,
		onSeeking: null,
		onSelect: null,
		onShow: null,
		onStalled: null,
		onStorage: null,
		onSubmit: null,
		onSuspend: null,
		onTimeUpdate: null,
		onToggle: null,
		onUnload: null,
		onVolumeChange: null,
		onWaiting: null,
		onZoom: null,
		opacity: null,
		operator: null,
		order: null,
		orient: null,
		orientation: null,
		origin: null,
		overflow: null,
		overlay: null,
		overlinePosition: V,
		overlineThickness: V,
		paintOrder: null,
		panose1: null,
		path: null,
		pathLength: V,
		patternContentUnits: null,
		patternTransform: null,
		patternUnits: null,
		phase: null,
		ping: ce,
		pitch: null,
		playbackOrder: null,
		pointerEvents: null,
		points: null,
		pointsAtX: V,
		pointsAtY: V,
		pointsAtZ: V,
		preserveAlpha: null,
		preserveAspectRatio: null,
		primitiveUnits: null,
		propagate: null,
		property: ve,
		r: null,
		radius: null,
		referrerPolicy: null,
		refX: null,
		refY: null,
		rel: ve,
		rev: ve,
		renderingIntent: null,
		repeatCount: null,
		repeatDur: null,
		requiredExtensions: ve,
		requiredFeatures: ve,
		requiredFonts: ve,
		requiredFormats: ve,
		resource: null,
		restart: null,
		result: null,
		rotate: null,
		rx: null,
		ry: null,
		scale: null,
		seed: null,
		shapeRendering: null,
		side: null,
		slope: null,
		snapshotTime: null,
		specularConstant: V,
		specularExponent: V,
		spreadMethod: null,
		spacing: null,
		startOffset: null,
		stdDeviation: null,
		stemh: null,
		stemv: null,
		stitchTiles: null,
		stopColor: null,
		stopOpacity: null,
		strikethroughPosition: V,
		strikethroughThickness: V,
		string: null,
		stroke: null,
		strokeDashArray: ve,
		strokeDashOffset: null,
		strokeLineCap: null,
		strokeLineJoin: null,
		strokeMiterLimit: V,
		strokeOpacity: V,
		strokeWidth: null,
		style: null,
		surfaceScale: V,
		syncBehavior: null,
		syncBehaviorDefault: null,
		syncMaster: null,
		syncTolerance: null,
		syncToleranceDefault: null,
		systemLanguage: ve,
		tabIndex: V,
		tableValues: null,
		target: null,
		targetX: V,
		targetY: V,
		textAnchor: null,
		textDecoration: null,
		textRendering: null,
		textLength: null,
		timelineBegin: null,
		title: null,
		transformBehavior: null,
		type: null,
		typeOf: ve,
		to: null,
		transform: null,
		transformOrigin: null,
		u1: null,
		u2: null,
		underlinePosition: V,
		underlineThickness: V,
		unicode: null,
		unicodeBidi: null,
		unicodeRange: null,
		unitsPerEm: V,
		values: null,
		vAlphabetic: V,
		vMathematical: V,
		vectorEffect: null,
		vHanging: V,
		vIdeographic: V,
		version: null,
		vertAdvY: V,
		vertOriginX: V,
		vertOriginY: V,
		viewBox: null,
		viewTarget: null,
		visibility: null,
		width: null,
		widths: null,
		wordSpacing: null,
		writingMode: null,
		x: null,
		x1: null,
		x2: null,
		xChannelSelector: null,
		xHeight: V,
		y: null,
		y1: null,
		y2: null,
		yChannelSelector: null,
		z: null,
		zoomAndPan: null
	},
	space: "svg",
	transform: Cu
}), Nu = En({
	properties: {
		xLinkActuate: null,
		xLinkArcRole: null,
		xLinkHref: null,
		xLinkRole: null,
		xLinkShow: null,
		xLinkTitle: null,
		xLinkType: null
	},
	space: "xlink",
	transform(e, t) {
		return "xlink:" + t.slice(5).toLowerCase();
	}
}), Iu = En({
	attributes: { xmlnsxlink: "xmlns:xlink" },
	properties: {
		xmlnsXLink: null,
		xmlns: null
	},
	space: "xmlns",
	transform: _u
}), bu = En({
	properties: {
		xmlBase: null,
		xmlLang: null,
		xmlSpace: null
	},
	space: "xml",
	transform(e, t) {
		return "xml:" + t.slice(3).toLowerCase();
	}
}), IE = /[A-Z]/g, Ca = /-[a-z]/g, bE = /^data[-\w.:]+$/i;
function $r(e, t) {
	const n = Gn(t);
	let r = t, i = Pe;
	if (n in e.normal) return e.property[e.normal[n]];
	if (n.length > 4 && n.slice(0, 4) === "data" && bE.test(t)) {
		if (t.charAt(4) === "-") {
			const s = t.slice(5).replace(Ca, FE);
			r = "data" + s.charAt(0).toUpperCase() + s.slice(1);
		} else {
			const s = t.slice(4);
			if (!Ca.test(s)) {
				let a = s.replace(IE, SE);
				a.charAt(0) !== "-" && (a = "-" + a), t = "data" + a;
			}
		}
		i = _s;
	}
	return new i(r, t);
}
function SE(e) {
	return "-" + e.toLowerCase();
}
function FE(e) {
	return e.charAt(1).toUpperCase();
}
const fn = Du([
	Au,
	_E,
	Nu,
	Iu,
	bu
], "html"), Wt = Du([
	Au,
	NE,
	Nu,
	Iu,
	bu
], "svg");
function _a(e) {
	const t = [], n = String(e || "");
	let r = n.indexOf(","), i = 0, s = !1;
	for (; !s;) {
		r === -1 && (r = n.length, s = !0);
		const a = n.slice(i, r).trim();
		(a || !s) && t.push(a), i = r + 1, r = n.indexOf(",", i);
	}
	return t;
}
function Su(e, t) {
	const n = t || {};
	return (e[e.length - 1] === "" ? [...e, ""] : e).join((n.padRight ? " " : "") + "," + (n.padLeft === !1 ? "" : " ")).trim();
}
const Na = /[#.]/g;
function yE(e, t) {
	const n = e || "", r = {};
	let i = 0, s, a;
	for (; i < n.length;) {
		Na.lastIndex = i;
		const o = Na.exec(n), l = n.slice(i, o ? o.index : n.length);
		l && (s ? s === "#" ? r.id = l : Array.isArray(r.className) ? r.className.push(l) : r.className = [l] : a = l, i += l.length), o && (s = o[0], i++);
	}
	return {
		type: "element",
		tagName: a || t || "div",
		properties: r,
		children: []
	};
}
function Ia(e) {
	const t = String(e || "").trim();
	return t ? t.split(/[ \t\n\r\f]+/g) : [];
}
function Fu(e) {
	return e.join(" ").trim();
}
function yu(e, t, n) {
	const r = n ? RE(n) : void 0;
	function i(s, a, ...o) {
		let l;
		if (s == null) {
			l = {
				type: "root",
				children: []
			};
			const h = a;
			o.unshift(h);
		} else {
			l = yE(s, t);
			const h = l.tagName.toLowerCase(), E = r ? r.get(h) : void 0;
			if (l.tagName = E || h, LE(a)) o.unshift(a);
			else for (const [f, m] of Object.entries(a)) OE(e, l.properties, f, m);
		}
		for (const h of o) Xi(l.children, h);
		return l.type === "element" && l.tagName === "template" && e.space === "html" && (l.content = {
			type: "root",
			children: l.children
		}, l.children = []), l;
	}
	return i;
}
function LE(e) {
	if (e === null || typeof e != "object" || Array.isArray(e)) return !0;
	if (typeof e.type != "string") return !1;
	const t = e, n = Object.keys(e);
	for (const r of n) {
		const i = t[r];
		if (i && typeof i == "object") {
			if (!Array.isArray(i)) return !0;
			const s = i;
			for (const a of s) if (typeof a != "number" && typeof a != "string") return !0;
		}
	}
	return !!("children" in e && Array.isArray(e.children));
}
function OE(e, t, n, r) {
	if (r == null) return;
	const i = $r(e, n);
	let s;
	if (typeof r == "number") {
		if (Number.isNaN(r)) return;
		s = r;
	} else typeof r == "boolean" ? s = r : typeof r == "string" ? i.spaceSeparated ? s = Ia(r) : i.commaSeparated ? s = _a(r) : i.commaOrSpaceSeparated ? s = Ia(_a(r).join(" ")) : s = ba(i, i.property, r) : Array.isArray(r) ? s = [...r] : s = i.property === "style" ? kE(r) : String(r);
	if (Array.isArray(s)) {
		const a = [];
		for (const o of s) a.push(ba(i, i.property, o));
		s = a;
	}
	if (i.property === "className" && Array.isArray(t.className)) {
		const a = s;
		s = [...t.className, ...Array.isArray(a) ? a : [a]];
	}
	t[i.property] = s;
}
function Xi(e, t) {
	if (t != null) if (typeof t == "number" || typeof t == "string") e.push({
		type: "text",
		value: String(t)
	});
	else if (Array.isArray(t)) for (const n of t) Xi(e, n);
	else if (typeof t == "object" && "type" in t) t.type === "root" ? Xi(e, t.children) : e.push(t);
	else throw new Error("Expected node, nodes, or string, got `" + t + "`");
}
function ba(e, t, n) {
	if (typeof n == "string") {
		if (e.number && n && !Number.isNaN(Number(n))) return Number(n);
		if ((e.boolean || e.overloadedBoolean) && (n === "" || Gn(n) === Gn(t))) return !0;
	}
	return n;
}
function kE(e) {
	const t = [];
	for (const [n, r] of Object.entries(e)) t.push([n, r].join(": "));
	return t.join("; ");
}
function RE(e) {
	const t = /* @__PURE__ */ new Map();
	for (const n of e) t.set(n.toLowerCase(), n);
	return t;
}
const BE = [
	"altGlyph",
	"altGlyphDef",
	"altGlyphItem",
	"animateColor",
	"animateMotion",
	"animateTransform",
	"clipPath",
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feDropShadow",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence",
	"foreignObject",
	"glyphRef",
	"linearGradient",
	"radialGradient",
	"solidColor",
	"textArea",
	"textPath"
], le = yu(fn, "div"), PE = yu(Wt, "g", BE);
function wE(e) {
	const t = String(e), n = [];
	let r = -1, i = -1;
	return {
		toOffset: o,
		toPoint: a
	};
	function s() {
		const l = n.at(-1) ?? 0;
		r < l && (r = t.indexOf("\r", l), r === -1 && (r = 1 / 0)), i < l && (i = t.indexOf(`
`, l), i === -1 && (i = 1 / 0));
		const h = r + 1 === i ? i : Math.min(r, i);
		n.push((h === 1 / 0 ? t.length : h) + 1);
	}
	function a(l) {
		if (typeof l == "number" && l > -1 && l <= t.length) {
			for (; (n.at(-1) ?? 0) <= l;) s();
			let h = 0, E = n.length - 1;
			for (; h < E;) {
				const f = Math.floor((h + E) / 2);
				n[f] > l ? E = f : h = f + 1;
			}
			return {
				line: h + 1,
				column: l - (h > 0 ? n[h - 1] : 0) + 1,
				offset: l
			};
		}
	}
	function o(l) {
		if (l && typeof l.line == "number" && typeof l.column == "number" && !Number.isNaN(l.line) && l.column > 0) {
			for (; n.length < l.line && (n.at(-1) ?? 0) <= t.length;) s();
			const h = (l.line > 1 ? n[l.line - 2] : 0) + l.column - 1;
			if (h < n[l.line - 1]) return h;
		}
	}
}
const Nt = {
	html: "http://www.w3.org/1999/xhtml",
	mathml: "http://www.w3.org/1998/Math/MathML",
	svg: "http://www.w3.org/2000/svg",
	xlink: "http://www.w3.org/1999/xlink",
	xml: "http://www.w3.org/XML/1998/namespace",
	xmlns: "http://www.w3.org/2000/xmlns/"
}, Lu = {}.hasOwnProperty, xE = Object.prototype;
function Ou(e, t) {
	const n = t || {};
	return Ns({
		file: n.file || void 0,
		location: !1,
		schema: n.space === "svg" ? Wt : fn,
		verbose: n.verbose || !1
	}, e);
}
function Ns(e, t) {
	let n;
	switch (t.nodeName) {
		case "#comment": {
			const r = t;
			return n = {
				type: "comment",
				value: r.data
			}, Ar(e, r, n), n;
		}
		case "#document":
		case "#document-fragment": {
			const r = t, i = "mode" in r ? r.mode === "quirks" || r.mode === "limited-quirks" : !1;
			if (n = {
				type: "root",
				children: ku(e, t.childNodes),
				data: { quirksMode: i }
			}, e.file && e.location) {
				const s = String(e.file), a = wE(s), o = a.toPoint(0), l = a.toPoint(s.length);
				n.position = {
					start: o,
					end: l
				};
			}
			return n;
		}
		case "#documentType": {
			const r = t;
			return n = { type: "doctype" }, Ar(e, r, n), n;
		}
		case "#text": {
			const r = t;
			return n = {
				type: "text",
				value: r.value
			}, Ar(e, r, n), n;
		}
		default: return n = ME(e, t), n;
	}
}
function ku(e, t) {
	let n = -1;
	const r = [];
	for (; ++n < t.length;) {
		const i = Ns(e, t[n]);
		r.push(i);
	}
	return r;
}
function ME(e, t) {
	const { schema: n } = e;
	e.schema = t.namespaceURI === Nt.svg ? Wt : fn;
	let r = -1;
	const i = {};
	for (; ++r < t.attrs.length;) {
		const a = t.attrs[r], o = (a.prefix ? a.prefix + ":" : "") + a.name;
		Lu.call(xE, o) || (i[o] = a.value);
	}
	const s = (e.schema.space === "svg" ? PE : le)(t.tagName, i, ku(e, t.childNodes));
	if (Ar(e, t, s), s.tagName === "template") if (t.namespaceURI === Nt.html) {
		const a = t, o = a.sourceCodeLocation, l = o && o.startTag && nn(o.startTag), h = o && o.endTag && nn(o.endTag), E = Ns(e, a.content);
		l && h && e.file && (E.position = {
			start: l.end,
			end: h.start
		}), s.content = E;
	} else s.content && (s.children = s.content.children, delete s.content);
	return e.schema = n, s;
}
function Ar(e, t, n) {
	if ("sourceCodeLocation" in t && t.sourceCodeLocation && e.file) {
		const r = vE(e, n, t.sourceCodeLocation);
		r && (e.location = !0, n.position = r);
	}
}
function vE(e, t, n) {
	const r = nn(n);
	if (t.type === "element") {
		const i = t.children[t.children.length - 1];
		if (r && !n.endTag && i && i.position && i.position.end && (r.end = Object.assign({}, i.position.end)), e.verbose) {
			const s = {};
			let a;
			if (n.attrs) for (a in n.attrs) Lu.call(n.attrs, a) && (s[$r(e.schema, a).property] = nn(n.attrs[a]));
			n.startTag;
			const o = nn(n.startTag), l = n.endTag ? nn(n.endTag) : void 0, h = { opening: o };
			l && (h.closing = l), h.properties = s, t.data = { position: h };
		}
	}
	return r;
}
function nn(e) {
	const t = Sa({
		line: e.startLine,
		column: e.startCol,
		offset: e.startOffset
	}), n = Sa({
		line: e.endLine,
		column: e.endCol,
		offset: e.endOffset
	});
	return t || n ? {
		start: t,
		end: n
	} : void 0;
}
function Sa(e) {
	return e.line && e.column ? e : void 0;
}
const Fa = {}.hasOwnProperty;
function Is(e, t) {
	const n = t || {};
	function r(i, ...s) {
		let a = r.invalid;
		const o = r.handlers;
		if (i && Fa.call(i, e)) {
			const l = String(i[e]);
			a = Fa.call(o, l) ? o[l] : r.unknown;
		}
		if (a) return a.call(this, i, ...s);
	}
	return r.handlers = n.handlers || {}, r.invalid = n.invalid, r.unknown = n.unknown, r;
}
const UE = {}, HE = {}.hasOwnProperty, Ru = Is("type", { handlers: {
	root: qE,
	element: GE,
	text: WE,
	comment: VE,
	doctype: zE
} });
function $E(e, t) {
	const n = (t || UE).space;
	return Ru(e, n === "svg" ? Wt : fn);
}
function qE(e, t) {
	const n = {
		nodeName: "#document",
		mode: (e.data || {}).quirksMode ? "quirks" : "no-quirks",
		childNodes: []
	};
	return n.childNodes = bs(e.children, n, t), dn(e, n), n;
}
function YE(e, t) {
	const n = {
		nodeName: "#document-fragment",
		childNodes: []
	};
	return n.childNodes = bs(e.children, n, t), dn(e, n), n;
}
function zE(e) {
	const t = {
		nodeName: "#documentType",
		name: "html",
		publicId: "",
		systemId: "",
		parentNode: null
	};
	return dn(e, t), t;
}
function WE(e) {
	const t = {
		nodeName: "#text",
		value: e.value,
		parentNode: null
	};
	return dn(e, t), t;
}
function VE(e) {
	const t = {
		nodeName: "#comment",
		data: e.value,
		parentNode: null
	};
	return dn(e, t), t;
}
function GE(e, t) {
	const n = t;
	let r = n;
	e.type === "element" && e.tagName.toLowerCase() === "svg" && n.space === "html" && (r = Wt);
	const i = [];
	let s;
	if (e.properties) {
		for (s in e.properties) if (s !== "children" && HE.call(e.properties, s)) {
			const l = QE(r, s, e.properties[s]);
			l && i.push(l);
		}
	}
	const a = r.space, o = {
		nodeName: e.tagName,
		tagName: e.tagName,
		attrs: i,
		namespaceURI: Nt[a],
		childNodes: [],
		parentNode: null
	};
	return o.childNodes = bs(e.children, o, r), dn(e, o), e.tagName === "template" && e.content && (o.content = YE(e.content, r)), o;
}
function QE(e, t, n) {
	const r = $r(e, t);
	if (n === !1 || n === null || n === void 0 || typeof n == "number" && Number.isNaN(n) || !n && r.boolean) return;
	Array.isArray(n) && (n = r.commaSeparated ? Su(n) : Fu(n));
	const i = {
		name: r.attribute,
		value: n === !0 ? "" : String(n)
	};
	if (r.space && r.space !== "html" && r.space !== "svg") {
		const s = i.name.indexOf(":");
		s < 0 ? i.prefix = "" : (i.name = i.name.slice(s + 1), i.prefix = r.attribute.slice(0, s)), i.namespace = Nt[r.space];
	}
	return i;
}
function bs(e, t, n) {
	let r = -1;
	const i = [];
	if (e) for (; ++r < e.length;) {
		const s = Ru(e[r], n);
		s.parentNode = t, i.push(s);
	}
	return i;
}
function dn(e, t) {
	const n = e.position;
	n && n.start && n.end && (n.start.offset, n.end.offset, t.sourceCodeLocation = {
		startLine: n.start.line,
		startCol: n.start.column,
		startOffset: n.start.offset,
		endLine: n.end.line,
		endCol: n.end.column,
		endOffset: n.end.offset
	});
}
const Bu = [
	"area",
	"base",
	"basefont",
	"bgsound",
	"br",
	"col",
	"command",
	"embed",
	"frame",
	"hr",
	"image",
	"img",
	"input",
	"keygen",
	"link",
	"meta",
	"param",
	"source",
	"track",
	"wbr"
], KE = /* @__PURE__ */ new Set([
	65534,
	65535,
	131070,
	131071,
	196606,
	196607,
	262142,
	262143,
	327678,
	327679,
	393214,
	393215,
	458750,
	458751,
	524286,
	524287,
	589822,
	589823,
	655358,
	655359,
	720894,
	720895,
	786430,
	786431,
	851966,
	851967,
	917502,
	917503,
	983038,
	983039,
	0xffffe,
	0xfffff,
	1114110,
	1114111
]);
var T;
(function(e) {
	e[e.EOF = -1] = "EOF", e[e.NULL = 0] = "NULL", e[e.TABULATION = 9] = "TABULATION", e[e.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e[e.LINE_FEED = 10] = "LINE_FEED", e[e.FORM_FEED = 12] = "FORM_FEED", e[e.SPACE = 32] = "SPACE", e[e.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e[e.QUOTATION_MARK = 34] = "QUOTATION_MARK", e[e.AMPERSAND = 38] = "AMPERSAND", e[e.APOSTROPHE = 39] = "APOSTROPHE", e[e.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e[e.SOLIDUS = 47] = "SOLIDUS", e[e.DIGIT_0 = 48] = "DIGIT_0", e[e.DIGIT_9 = 57] = "DIGIT_9", e[e.SEMICOLON = 59] = "SEMICOLON", e[e.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e[e.EQUALS_SIGN = 61] = "EQUALS_SIGN", e[e.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e[e.QUESTION_MARK = 63] = "QUESTION_MARK", e[e.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", e[e.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", e[e.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e[e.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e[e.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", e[e.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
})(T || (T = {}));
const ye = {
	DASH_DASH: "--",
	CDATA_START: "[CDATA[",
	DOCTYPE: "doctype",
	SCRIPT: "script",
	PUBLIC: "public",
	SYSTEM: "system"
};
function Pu(e) {
	return e >= 55296 && e <= 57343;
}
function XE(e) {
	return e >= 56320 && e <= 57343;
}
function jE(e, t) {
	return (e - 55296) * 1024 + 9216 + t;
}
function wu(e) {
	return e !== 32 && e !== 10 && e !== 13 && e !== 9 && e !== 12 && e >= 1 && e <= 31 || e >= 127 && e <= 159;
}
function xu(e) {
	return e >= 64976 && e <= 65007 || KE.has(e);
}
var w;
(function(e) {
	e.controlCharacterInInputStream = "control-character-in-input-stream", e.noncharacterInInputStream = "noncharacter-in-input-stream", e.surrogateInInputStream = "surrogate-in-input-stream", e.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", e.endTagWithAttributes = "end-tag-with-attributes", e.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", e.unexpectedSolidusInTag = "unexpected-solidus-in-tag", e.unexpectedNullCharacter = "unexpected-null-character", e.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", e.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", e.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", e.missingEndTagName = "missing-end-tag-name", e.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", e.unknownNamedCharacterReference = "unknown-named-character-reference", e.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", e.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", e.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", e.eofBeforeTagName = "eof-before-tag-name", e.eofInTag = "eof-in-tag", e.missingAttributeValue = "missing-attribute-value", e.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", e.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", e.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", e.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", e.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", e.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", e.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", e.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", e.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", e.cdataInHtmlContent = "cdata-in-html-content", e.incorrectlyOpenedComment = "incorrectly-opened-comment", e.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", e.eofInDoctype = "eof-in-doctype", e.nestedComment = "nested-comment", e.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", e.eofInComment = "eof-in-comment", e.incorrectlyClosedComment = "incorrectly-closed-comment", e.eofInCdata = "eof-in-cdata", e.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", e.nullCharacterReference = "null-character-reference", e.surrogateCharacterReference = "surrogate-character-reference", e.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", e.controlCharacterReference = "control-character-reference", e.noncharacterCharacterReference = "noncharacter-character-reference", e.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", e.missingDoctypeName = "missing-doctype-name", e.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", e.duplicateAttribute = "duplicate-attribute", e.nonConformingDoctype = "non-conforming-doctype", e.missingDoctype = "missing-doctype", e.misplacedDoctype = "misplaced-doctype", e.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", e.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", e.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", e.openElementsLeftAfterEof = "open-elements-left-after-eof", e.abandonedHeadElementChild = "abandoned-head-element-child", e.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", e.nestedNoscriptInHead = "nested-noscript-in-head", e.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
})(w || (w = {}));
const JE = 65536;
var ZE = class {
	constructor(e) {
		this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = JE, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
	}
	get col() {
		return this.pos - this.lineStartPos + +(this.lastGapPos !== this.pos);
	}
	get offset() {
		return this.droppedBufferSize + this.pos;
	}
	getError(e, t) {
		const { line: n, col: r, offset: i } = this, s = r + t, a = i + t;
		return {
			code: e,
			startLine: n,
			endLine: n,
			startCol: s,
			endCol: s,
			startOffset: a,
			endOffset: a
		};
	}
	_err(e) {
		this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e, 0)));
	}
	_addGap() {
		this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
	}
	_processSurrogate(e) {
		if (this.pos !== this.html.length - 1) {
			const t = this.html.charCodeAt(this.pos + 1);
			if (XE(t)) return this.pos++, this._addGap(), jE(e, t);
		} else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, T.EOF;
		return this._err(w.surrogateInInputStream), e;
	}
	willDropParsedChunk() {
		return this.pos > this.bufferWaterline;
	}
	dropParsedChunk() {
		this.willDropParsedChunk() && (this.html = this.html.substring(this.pos), this.lineStartPos -= this.pos, this.droppedBufferSize += this.pos, this.pos = 0, this.lastGapPos = -2, this.gapStack.length = 0);
	}
	write(e, t) {
		this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = t;
	}
	insertHtmlAtCurrentPos(e) {
		this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1;
	}
	startsWith(e, t) {
		if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
		if (t) return this.html.startsWith(e, this.pos);
		for (let n = 0; n < e.length; n++) if ((this.html.charCodeAt(this.pos + n) | 32) !== e.charCodeAt(n)) return !1;
		return !0;
	}
	peek(e) {
		const t = this.pos + e;
		if (t >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, T.EOF;
		const n = this.html.charCodeAt(t);
		return n === T.CARRIAGE_RETURN ? T.LINE_FEED : n;
	}
	advance() {
		if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, T.EOF;
		let e = this.html.charCodeAt(this.pos);
		return e === T.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, T.LINE_FEED) : e === T.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, Pu(e) && (e = this._processSurrogate(e)), this.handler.onParseError === null || e > 31 && e < 127 || e === T.LINE_FEED || e === T.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e);
	}
	_checkForProblematicCharacters(e) {
		wu(e) ? this._err(w.controlCharacterInInputStream) : xu(e) && this._err(w.noncharacterInInputStream);
	}
	retreat(e) {
		for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
		this.isEol = !1;
	}
}, re;
(function(e) {
	e[e.CHARACTER = 0] = "CHARACTER", e[e.NULL_CHARACTER = 1] = "NULL_CHARACTER", e[e.WHITESPACE_CHARACTER = 2] = "WHITESPACE_CHARACTER", e[e.START_TAG = 3] = "START_TAG", e[e.END_TAG = 4] = "END_TAG", e[e.COMMENT = 5] = "COMMENT", e[e.DOCTYPE = 6] = "DOCTYPE", e[e.EOF = 7] = "EOF", e[e.HIBERNATION = 8] = "HIBERNATION";
})(re || (re = {}));
function Mu(e, t) {
	for (let n = e.attrs.length - 1; n >= 0; n--) if (e.attrs[n].name === t) return e.attrs[n].value;
	return null;
}
const ef = new Uint16Array("ᵁ<Õıʊҝջאٵ۞ޢߖࠏ੊ઑඡ๭༉༦჊ረዡᐕᒝᓃᓟᔥ\0\0\0\0\0\0ᕫᛍᦍᰒᷝ὾⁠↰⊍⏀⏻⑂⠤⤒ⴈ⹈⿎〖㊺㘹㞬㣾㨨㩱㫠㬮ࠀEMabcfglmnoprstu\\bfms¦³¹ÈÏlig耻Æ䃆P耻&䀦cute耻Á䃁reve;䄂Āiyx}rc耻Â䃂;䐐r;쀀𝔄rave耻À䃀pha;䎑acr;䄀d;橓Āgp¡on;䄄f;쀀𝔸plyFunction;恡ing耻Å䃅Ācs¾Ãr;쀀𝒜ign;扔ilde耻Ã䃃ml耻Ä䃄ЀaceforsuåûþėĜĢħĪĀcrêòkslash;或Ŷöø;櫧ed;挆y;䐑ƀcrtąċĔause;戵noullis;愬a;䎒r;쀀𝔅pf;쀀𝔹eve;䋘còēmpeq;扎܀HOacdefhilorsuōőŖƀƞƢƵƷƺǜȕɳɸɾcy;䐧PY耻©䂩ƀcpyŝŢźute;䄆Ā;iŧŨ拒talDifferentialD;慅leys;愭ȀaeioƉƎƔƘron;䄌dil耻Ç䃇rc;䄈nint;戰ot;䄊ĀdnƧƭilla;䂸terDot;䂷òſi;䎧rcleȀDMPTǇǋǑǖot;抙inus;抖lus;投imes;抗oĀcsǢǸkwiseContourIntegral;戲eCurlyĀDQȃȏoubleQuote;思uote;怙ȀlnpuȞȨɇɕonĀ;eȥȦ户;橴ƀgitȯȶȺruent;扡nt;戯ourIntegral;戮ĀfrɌɎ;愂oduct;成nterClockwiseContourIntegral;戳oss;樯cr;쀀𝒞pĀ;Cʄʅ拓ap;才րDJSZacefiosʠʬʰʴʸˋ˗ˡ˦̳ҍĀ;oŹʥtrahd;椑cy;䐂cy;䐅cy;䐏ƀgrsʿ˄ˇger;怡r;憡hv;櫤Āayː˕ron;䄎;䐔lĀ;t˝˞戇a;䎔r;쀀𝔇Āaf˫̧Ācm˰̢riticalȀADGT̖̜̀̆cute;䂴oŴ̋̍;䋙bleAcute;䋝rave;䁠ilde;䋜ond;拄ferentialD;慆Ѱ̽\0\0\0͔͂\0Ѕf;쀀𝔻ƀ;DE͈͉͍䂨ot;惜qual;扐blèCDLRUVͣͲ΂ϏϢϸontourIntegraìȹoɴ͹\0\0ͻ»͉nArrow;懓Āeo·ΤftƀARTΐΖΡrrow;懐ightArrow;懔eåˊngĀLRΫτeftĀARγιrrow;柸ightArrow;柺ightArrow;柹ightĀATϘϞrrow;懒ee;抨pɁϩ\0\0ϯrrow;懑ownArrow;懕erticalBar;戥ǹABLRTaВЪаўѿͼrrowƀ;BUНОТ憓ar;椓pArrow;懵reve;䌑eft˒к\0ц\0ѐightVector;楐eeVector;楞ectorĀ;Bљњ憽ar;楖ightǔѧ\0ѱeeVector;楟ectorĀ;BѺѻ懁ar;楗eeĀ;A҆҇护rrow;憧ĀctҒҗr;쀀𝒟rok;䄐ࠀNTacdfglmopqstuxҽӀӄӋӞӢӧӮӵԡԯԶՒ՝ՠեG;䅊H耻Ð䃐cute耻É䃉ƀaiyӒӗӜron;䄚rc耻Ê䃊;䐭ot;䄖r;쀀𝔈rave耻È䃈ement;戈ĀapӺӾcr;䄒tyɓԆ\0\0ԒmallSquare;旻erySmallSquare;斫ĀgpԦԪon;䄘f;쀀𝔼silon;䎕uĀaiԼՉlĀ;TՂՃ橵ilde;扂librium;懌Āci՗՚r;愰m;橳a;䎗ml耻Ë䃋Āipժկsts;戃onentialE;慇ʀcfiosօֈ֍ֲ׌y;䐤r;쀀𝔉lledɓ֗\0\0֣mallSquare;旼erySmallSquare;斪Ͱֺ\0ֿ\0\0ׄf;쀀𝔽All;戀riertrf;愱cò׋؀JTabcdfgorstר׬ׯ׺؀ؒؖ؛؝أ٬ٲcy;䐃耻>䀾mmaĀ;d׷׸䎓;䏜reve;䄞ƀeiy؇،ؐdil;䄢rc;䄜;䐓ot;䄠r;쀀𝔊;拙pf;쀀𝔾eater̀EFGLSTصلَٖٛ٦qualĀ;Lؾؿ扥ess;招ullEqual;执reater;檢ess;扷lantEqual;橾ilde;扳cr;쀀𝒢;扫ЀAacfiosuڅڋږڛڞڪھۊRDcy;䐪Āctڐڔek;䋇;䁞irc;䄤r;愌lbertSpace;愋ǰگ\0ڲf;愍izontalLine;攀Āctۃۅòکrok;䄦mpńېۘownHumðįqual;扏܀EJOacdfgmnostuۺ۾܃܇܎ܚܞܡܨ݄ݸދޏޕcy;䐕lig;䄲cy;䐁cute耻Í䃍Āiyܓܘrc耻Î䃎;䐘ot;䄰r;愑rave耻Ì䃌ƀ;apܠܯܿĀcgܴܷr;䄪inaryI;慈lieóϝǴ݉\0ݢĀ;eݍݎ戬Āgrݓݘral;戫section;拂isibleĀCTݬݲomma;恣imes;恢ƀgptݿރވon;䄮f;쀀𝕀a;䎙cr;愐ilde;䄨ǫޚ\0ޞcy;䐆l耻Ï䃏ʀcfosuެ޷޼߂ߐĀiyޱ޵rc;䄴;䐙r;쀀𝔍pf;쀀𝕁ǣ߇\0ߌr;쀀𝒥rcy;䐈kcy;䐄΀HJacfosߤߨ߽߬߱ࠂࠈcy;䐥cy;䐌ppa;䎚Āey߶߻dil;䄶;䐚r;쀀𝔎pf;쀀𝕂cr;쀀𝒦րJTaceflmostࠥࠩࠬࡐࡣ঳সে্਷ੇcy;䐉耻<䀼ʀcmnpr࠷࠼ࡁࡄࡍute;䄹bda;䎛g;柪lacetrf;愒r;憞ƀaeyࡗ࡜ࡡron;䄽dil;䄻;䐛Āfsࡨ॰tԀACDFRTUVarࡾࢩࢱࣦ࣠ࣼयज़ΐ४Ānrࢃ࢏gleBracket;柨rowƀ;BR࢙࢚࢞憐ar;懤ightArrow;懆eiling;挈oǵࢷ\0ࣃbleBracket;柦nǔࣈ\0࣒eeVector;楡ectorĀ;Bࣛࣜ懃ar;楙loor;挊ightĀAV࣯ࣵrrow;憔ector;楎Āerँगeƀ;AVउऊऐ抣rrow;憤ector;楚iangleƀ;BEतथऩ抲ar;槏qual;抴pƀDTVषूौownVector;楑eeVector;楠ectorĀ;Bॖॗ憿ar;楘ectorĀ;B॥०憼ar;楒ightáΜs̀EFGLSTॾঋকঝঢভqualGreater;拚ullEqual;扦reater;扶ess;檡lantEqual;橽ilde;扲r;쀀𝔏Ā;eঽা拘ftarrow;懚idot;䄿ƀnpw৔ਖਛgȀLRlr৞৷ਂਐeftĀAR০৬rrow;柵ightArrow;柷ightArrow;柶eftĀarγਊightáοightáϊf;쀀𝕃erĀLRਢਬeftArrow;憙ightArrow;憘ƀchtਾੀੂòࡌ;憰rok;䅁;扪Ѐacefiosuਗ਼੝੠੷੼અઋ઎p;椅y;䐜Ādl੥੯iumSpace;恟lintrf;愳r;쀀𝔐nusPlus;戓pf;쀀𝕄cò੶;䎜ҀJacefostuણધભીଔଙඑ඗ඞcy;䐊cute;䅃ƀaey઴હાron;䅇dil;䅅;䐝ƀgswે૰଎ativeƀMTV૓૟૨ediumSpace;怋hiĀcn૦૘ë૙eryThiî૙tedĀGL૸ଆreaterGreateòٳessLesóੈLine;䀊r;쀀𝔑ȀBnptଢନଷ଺reak;恠BreakingSpace;䂠f;愕ڀ;CDEGHLNPRSTV୕ୖ୪୼஡௫ఄ౞಄ದ೘ൡඅ櫬Āou୛୤ngruent;扢pCap;扭oubleVerticalBar;戦ƀlqxஃஊ஛ement;戉ualĀ;Tஒஓ扠ilde;쀀≂̸ists;戄reater΀;EFGLSTஶஷ஽௉௓௘௥扯qual;扱ullEqual;쀀≧̸reater;쀀≫̸ess;批lantEqual;쀀⩾̸ilde;扵umpń௲௽ownHump;쀀≎̸qual;쀀≏̸eĀfsఊధtTriangleƀ;BEచఛడ拪ar;쀀⧏̸qual;括s̀;EGLSTవశ఼ౄోౘ扮qual;扰reater;扸ess;쀀≪̸lantEqual;쀀⩽̸ilde;扴estedĀGL౨౹reaterGreater;쀀⪢̸essLess;쀀⪡̸recedesƀ;ESಒಓಛ技qual;쀀⪯̸lantEqual;拠ĀeiಫಹverseElement;戌ghtTriangleƀ;BEೋೌ೒拫ar;쀀⧐̸qual;拭ĀquೝഌuareSuĀbp೨೹setĀ;E೰ೳ쀀⊏̸qual;拢ersetĀ;Eഃആ쀀⊐̸qual;拣ƀbcpഓതൎsetĀ;Eഛഞ쀀⊂⃒qual;抈ceedsȀ;ESTലള഻െ抁qual;쀀⪰̸lantEqual;拡ilde;쀀≿̸ersetĀ;E൘൛쀀⊃⃒qual;抉ildeȀ;EFT൮൯൵ൿ扁qual;扄ullEqual;扇ilde;扉erticalBar;戤cr;쀀𝒩ilde耻Ñ䃑;䎝܀Eacdfgmoprstuvලෂ෉෕ෛ෠෧෼ขภยา฿ไlig;䅒cute耻Ó䃓Āiy෎ීrc耻Ô䃔;䐞blac;䅐r;쀀𝔒rave耻Ò䃒ƀaei෮ෲ෶cr;䅌ga;䎩cron;䎟pf;쀀𝕆enCurlyĀDQฎบoubleQuote;怜uote;怘;橔Āclวฬr;쀀𝒪ash耻Ø䃘iŬื฼de耻Õ䃕es;樷ml耻Ö䃖erĀBP๋๠Āar๐๓r;怾acĀek๚๜;揞et;掴arenthesis;揜Ҁacfhilors๿ງຊຏຒດຝະ໼rtialD;戂y;䐟r;쀀𝔓i;䎦;䎠usMinus;䂱Āipຢອncareplanåڝf;愙Ȁ;eio຺ູ໠໤檻cedesȀ;EST່້໏໚扺qual;檯lantEqual;扼ilde;找me;怳Ādp໩໮uct;戏ortionĀ;aȥ໹l;戝Āci༁༆r;쀀𝒫;䎨ȀUfos༑༖༛༟OT耻\"䀢r;쀀𝔔pf;愚cr;쀀𝒬؀BEacefhiorsu༾གྷཇའཱིྦྷྪྭ႖ႩႴႾarr;椐G耻®䂮ƀcnrཎནབute;䅔g;柫rĀ;tཛྷཝ憠l;椖ƀaeyཧཬཱron;䅘dil;䅖;䐠Ā;vླྀཹ愜erseĀEUྂྙĀlq྇ྎement;戋uilibrium;懋pEquilibrium;楯r»ཹo;䎡ghtЀACDFTUVa࿁࿫࿳ဢဨၛႇϘĀnr࿆࿒gleBracket;柩rowƀ;BL࿜࿝࿡憒ar;懥eftArrow;懄eiling;按oǵ࿹\0စbleBracket;柧nǔည\0နeeVector;楝ectorĀ;Bဝသ懂ar;楕loor;挋Āerိ၃eƀ;AVဵံြ抢rrow;憦ector;楛iangleƀ;BEၐၑၕ抳ar;槐qual;抵pƀDTVၣၮၸownVector;楏eeVector;楜ectorĀ;Bႂႃ憾ar;楔ectorĀ;B႑႒懀ar;楓Āpuႛ႞f;愝ndImplies;楰ightarrow;懛ĀchႹႼr;愛;憱leDelayed;槴ڀHOacfhimoqstuფჱჷჽᄙᄞᅑᅖᅡᅧᆵᆻᆿĀCcჩხHcy;䐩y;䐨FTcy;䐬cute;䅚ʀ;aeiyᄈᄉᄎᄓᄗ檼ron;䅠dil;䅞rc;䅜;䐡r;쀀𝔖ortȀDLRUᄪᄴᄾᅉownArrow»ОeftArrow»࢚ightArrow»࿝pArrow;憑gma;䎣allCircle;战pf;쀀𝕊ɲᅭ\0\0ᅰt;戚areȀ;ISUᅻᅼᆉᆯ斡ntersection;抓uĀbpᆏᆞsetĀ;Eᆗᆘ抏qual;抑ersetĀ;Eᆨᆩ抐qual;抒nion;抔cr;쀀𝒮ar;拆ȀbcmpᇈᇛሉላĀ;sᇍᇎ拐etĀ;Eᇍᇕqual;抆ĀchᇠህeedsȀ;ESTᇭᇮᇴᇿ扻qual;檰lantEqual;扽ilde;承Tháྌ;我ƀ;esሒሓሣ拑rsetĀ;Eሜም抃qual;抇et»ሓրHRSacfhiorsሾቄ቉ቕ቞ቱቶኟዂወዑORN耻Þ䃞ADE;愢ĀHc቎ቒcy;䐋y;䐦Ābuቚቜ;䀉;䎤ƀaeyብቪቯron;䅤dil;䅢;䐢r;쀀𝔗Āeiቻ኉ǲኀ\0ኇefore;戴a;䎘Ācn኎ኘkSpace;쀀  Space;怉ldeȀ;EFTካኬኲኼ戼qual;扃ullEqual;扅ilde;扈pf;쀀𝕋ipleDot;惛Āctዖዛr;쀀𝒯rok;䅦ૡዷጎጚጦ\0ጬጱ\0\0\0\0\0ጸጽ፷ᎅ\0᏿ᐄᐊᐐĀcrዻጁute耻Ú䃚rĀ;oጇገ憟cir;楉rǣጓ\0጖y;䐎ve;䅬Āiyጞጣrc耻Û䃛;䐣blac;䅰r;쀀𝔘rave耻Ù䃙acr;䅪Ādiፁ፩erĀBPፈ፝Āarፍፐr;䁟acĀekፗፙ;揟et;掵arenthesis;揝onĀ;P፰፱拃lus;抎Āgp፻፿on;䅲f;쀀𝕌ЀADETadps᎕ᎮᎸᏄϨᏒᏗᏳrrowƀ;BDᅐᎠᎤar;椒ownArrow;懅ownArrow;憕quilibrium;楮eeĀ;AᏋᏌ报rrow;憥ownáϳerĀLRᏞᏨeftArrow;憖ightArrow;憗iĀ;lᏹᏺ䏒on;䎥ing;䅮cr;쀀𝒰ilde;䅨ml耻Ü䃜ҀDbcdefosvᐧᐬᐰᐳᐾᒅᒊᒐᒖash;披ar;櫫y;䐒ashĀ;lᐻᐼ抩;櫦Āerᑃᑅ;拁ƀbtyᑌᑐᑺar;怖Ā;iᑏᑕcalȀBLSTᑡᑥᑪᑴar;戣ine;䁼eparator;杘ilde;所ThinSpace;怊r;쀀𝔙pf;쀀𝕍cr;쀀𝒱dash;抪ʀcefosᒧᒬᒱᒶᒼirc;䅴dge;拀r;쀀𝔚pf;쀀𝕎cr;쀀𝒲Ȁfiosᓋᓐᓒᓘr;쀀𝔛;䎞pf;쀀𝕏cr;쀀𝒳ҀAIUacfosuᓱᓵᓹᓽᔄᔏᔔᔚᔠcy;䐯cy;䐇cy;䐮cute耻Ý䃝Āiyᔉᔍrc;䅶;䐫r;쀀𝔜pf;쀀𝕐cr;쀀𝒴ml;䅸ЀHacdefosᔵᔹᔿᕋᕏᕝᕠᕤcy;䐖cute;䅹Āayᕄᕉron;䅽;䐗ot;䅻ǲᕔ\0ᕛoWidtè૙a;䎖r;愨pf;愤cr;쀀𝒵௡ᖃᖊᖐ\0ᖰᖶᖿ\0\0\0\0ᗆᗛᗫᙟ᙭\0ᚕ᚛ᚲᚹ\0ᚾcute耻á䃡reve;䄃̀;Ediuyᖜᖝᖡᖣᖨᖭ戾;쀀∾̳;房rc耻â䃢te肻´̆;䐰lig耻æ䃦Ā;r²ᖺ;쀀𝔞rave耻à䃠ĀepᗊᗖĀfpᗏᗔsym;愵èᗓha;䎱ĀapᗟcĀclᗤᗧr;䄁g;樿ɤᗰ\0\0ᘊʀ;adsvᗺᗻᗿᘁᘇ戧nd;橕;橜lope;橘;橚΀;elmrszᘘᘙᘛᘞᘿᙏᙙ戠;榤e»ᘙsdĀ;aᘥᘦ戡ѡᘰᘲᘴᘶᘸᘺᘼᘾ;榨;榩;榪;榫;榬;榭;榮;榯tĀ;vᙅᙆ戟bĀ;dᙌᙍ抾;榝Āptᙔᙗh;戢»¹arr;捼Āgpᙣᙧon;䄅f;쀀𝕒΀;Eaeiop዁ᙻᙽᚂᚄᚇᚊ;橰cir;橯;扊d;手s;䀧roxĀ;e዁ᚒñᚃing耻å䃥ƀctyᚡᚦᚨr;쀀𝒶;䀪mpĀ;e዁ᚯñʈilde耻ã䃣ml耻ä䃤Āciᛂᛈoninôɲnt;樑ࠀNabcdefiklnoprsu᛭ᛱᜰ᜼ᝃᝈ᝸᝽០៦ᠹᡐᜍ᤽᥈ᥰot;櫭Ācrᛶ᜞kȀcepsᜀᜅᜍᜓong;扌psilon;䏶rime;怵imĀ;e᜚᜛戽q;拍Ŷᜢᜦee;抽edĀ;gᜬᜭ挅e»ᜭrkĀ;t፜᜷brk;掶Āoyᜁᝁ;䐱quo;怞ʀcmprtᝓ᝛ᝡᝤᝨausĀ;eĊĉptyv;榰séᜌnoõēƀahwᝯ᝱ᝳ;䎲;愶een;扬r;쀀𝔟g΀costuvwឍឝឳេ៕៛៞ƀaiuបពរðݠrc;旯p»፱ƀdptឤឨឭot;樀lus;樁imes;樂ɱឹ\0\0ើcup;樆ar;昅riangleĀdu៍្own;施p;斳plus;樄eåᑄåᒭarow;植ƀako៭ᠦᠵĀcn៲ᠣkƀlst៺֫᠂ozenge;槫riangleȀ;dlr᠒᠓᠘᠝斴own;斾eft;旂ight;斸k;搣Ʊᠫ\0ᠳƲᠯ\0ᠱ;斒;斑4;斓ck;斈ĀeoᠾᡍĀ;qᡃᡆ쀀=⃥uiv;쀀≡⃥t;挐Ȁptwxᡙᡞᡧᡬf;쀀𝕓Ā;tᏋᡣom»Ꮜtie;拈؀DHUVbdhmptuvᢅᢖᢪᢻᣗᣛᣬ᣿ᤅᤊᤐᤡȀLRlrᢎᢐᢒᢔ;敗;敔;敖;敓ʀ;DUduᢡᢢᢤᢦᢨ敐;敦;敩;敤;敧ȀLRlrᢳᢵᢷᢹ;敝;敚;敜;教΀;HLRhlrᣊᣋᣍᣏᣑᣓᣕ救;敬;散;敠;敫;敢;敟ox;槉ȀLRlrᣤᣦᣨᣪ;敕;敒;攐;攌ʀ;DUduڽ᣷᣹᣻᣽;敥;敨;攬;攴inus;抟lus;択imes;抠ȀLRlrᤙᤛᤝ᤟;敛;敘;攘;攔΀;HLRhlrᤰᤱᤳᤵᤷ᤻᤹攂;敪;敡;敞;攼;攤;攜Āevģ᥂bar耻¦䂦Ȁceioᥑᥖᥚᥠr;쀀𝒷mi;恏mĀ;e᜚᜜lƀ;bhᥨᥩᥫ䁜;槅sub;柈Ŭᥴ᥾lĀ;e᥹᥺怢t»᥺pƀ;Eeįᦅᦇ;檮Ā;qۜۛೡᦧ\0᧨ᨑᨕᨲ\0ᨷᩐ\0\0᪴\0\0᫁\0\0ᬡᬮ᭍᭒\0᯽\0ᰌƀcpr᦭ᦲ᧝ute;䄇̀;abcdsᦿᧀᧄ᧊᧕᧙戩nd;橄rcup;橉Āau᧏᧒p;橋p;橇ot;橀;쀀∩︀Āeo᧢᧥t;恁îړȀaeiu᧰᧻ᨁᨅǰ᧵\0᧸s;橍on;䄍dil耻ç䃧rc;䄉psĀ;sᨌᨍ橌m;橐ot;䄋ƀdmnᨛᨠᨦil肻¸ƭptyv;榲t脀¢;eᨭᨮ䂢räƲr;쀀𝔠ƀceiᨽᩀᩍy;䑇ckĀ;mᩇᩈ朓ark»ᩈ;䏇r΀;Ecefms᩟᩠ᩢᩫ᪤᪪᪮旋;槃ƀ;elᩩᩪᩭ䋆q;扗eɡᩴ\0\0᪈rrowĀlr᩼᪁eft;憺ight;憻ʀRSacd᪒᪔᪖᪚᪟»ཇ;擈st;抛irc;抚ash;抝nint;樐id;櫯cir;槂ubsĀ;u᪻᪼晣it»᪼ˬ᫇᫔᫺\0ᬊonĀ;eᫍᫎ䀺Ā;qÇÆɭ᫙\0\0᫢aĀ;t᫞᫟䀬;䁀ƀ;fl᫨᫩᫫戁îᅠeĀmx᫱᫶ent»᫩eóɍǧ᫾\0ᬇĀ;dኻᬂot;橭nôɆƀfryᬐᬔᬗ;쀀𝕔oäɔ脀©;sŕᬝr;愗Āaoᬥᬩrr;憵ss;朗Ācuᬲᬷr;쀀𝒸Ābpᬼ᭄Ā;eᭁᭂ櫏;櫑Ā;eᭉᭊ櫐;櫒dot;拯΀delprvw᭠᭬᭷ᮂᮬᯔ᯹arrĀlr᭨᭪;椸;椵ɰ᭲\0\0᭵r;拞c;拟arrĀ;p᭿ᮀ憶;椽̀;bcdosᮏᮐᮖᮡᮥᮨ截rcap;橈Āauᮛᮞp;橆p;橊ot;抍r;橅;쀀∪︀Ȁalrv᮵ᮿᯞᯣrrĀ;mᮼᮽ憷;椼yƀevwᯇᯔᯘqɰᯎ\0\0ᯒreã᭳uã᭵ee;拎edge;拏en耻¤䂤earrowĀlrᯮ᯳eft»ᮀight»ᮽeäᯝĀciᰁᰇoninôǷnt;戱lcty;挭ঀAHabcdefhijlorstuwz᰸᰻᰿ᱝᱩᱵᲊᲞᲬᲷ᳻᳿ᴍᵻᶑᶫᶻ᷆᷍rò΁ar;楥Ȁglrs᱈ᱍ᱒᱔ger;怠eth;愸òᄳhĀ;vᱚᱛ怐»ऊūᱡᱧarow;椏aã̕Āayᱮᱳron;䄏;䐴ƀ;ao̲ᱼᲄĀgrʿᲁr;懊tseq;橷ƀglmᲑᲔᲘ耻°䂰ta;䎴ptyv;榱ĀirᲣᲨsht;楿;쀀𝔡arĀlrᲳᲵ»ࣜ»သʀaegsv᳂͸᳖᳜᳠mƀ;oș᳊᳔ndĀ;ș᳑uit;晦amma;䏝in;拲ƀ;io᳧᳨᳸䃷de脀÷;o᳧ᳰntimes;拇nø᳷cy;䑒cɯᴆ\0\0ᴊrn;挞op;挍ʀlptuwᴘᴝᴢᵉᵕlar;䀤f;쀀𝕕ʀ;emps̋ᴭᴷᴽᵂqĀ;d͒ᴳot;扑inus;戸lus;戔quare;抡blebarwedgåúnƀadhᄮᵝᵧownarrowóᲃarpoonĀlrᵲᵶefôᲴighôᲶŢᵿᶅkaro÷གɯᶊ\0\0ᶎrn;挟op;挌ƀcotᶘᶣᶦĀryᶝᶡ;쀀𝒹;䑕l;槶rok;䄑Ādrᶰᶴot;拱iĀ;fᶺ᠖斿Āah᷀᷃ròЩaòྦangle;榦Āci᷒ᷕy;䑟grarr;柿ऀDacdefglmnopqrstuxḁḉḙḸոḼṉṡṾấắẽỡἪἷὄ὎὚ĀDoḆᴴoôᲉĀcsḎḔute耻é䃩ter;橮ȀaioyḢḧḱḶron;䄛rĀ;cḭḮ扖耻ê䃪lon;払;䑍ot;䄗ĀDrṁṅot;扒;쀀𝔢ƀ;rsṐṑṗ檚ave耻è䃨Ā;dṜṝ檖ot;檘Ȁ;ilsṪṫṲṴ檙nters;揧;愓Ā;dṹṺ檕ot;檗ƀapsẅẉẗcr;䄓tyƀ;svẒẓẕ戅et»ẓpĀ1;ẝẤĳạả;怄;怅怃ĀgsẪẬ;䅋p;怂ĀgpẴẸon;䄙f;쀀𝕖ƀalsỄỎỒrĀ;sỊị拕l;槣us;橱iƀ;lvỚớở䎵on»ớ;䏵ȀcsuvỪỳἋἣĀioữḱrc»Ḯɩỹ\0\0ỻíՈantĀglἂἆtr»ṝess»Ṻƀaeiἒ἖Ἒls;䀽st;扟vĀ;DȵἠD;橸parsl;槥ĀDaἯἳot;打rr;楱ƀcdiἾὁỸr;愯oô͒ĀahὉὋ;䎷耻ð䃰Āmrὓὗl耻ë䃫o;悬ƀcipὡὤὧl;䀡sôծĀeoὬὴctatioîՙnentialåչৡᾒ\0ᾞ\0ᾡᾧ\0\0ῆῌ\0ΐ\0ῦῪ \0 ⁚llingdotseñṄy;䑄male;晀ƀilrᾭᾳ῁lig;耀ﬃɩᾹ\0\0᾽g;耀ﬀig;耀ﬄ;쀀𝔣lig;耀ﬁlig;쀀fjƀaltῙ῜ῡt;晭ig;耀ﬂns;斱of;䆒ǰ΅\0ῳf;쀀𝕗ĀakֿῷĀ;vῼ´拔;櫙artint;樍Āao‌⁕Ācs‑⁒α‚‰‸⁅⁈\0⁐β•‥‧‪‬\0‮耻½䂽;慓耻¼䂼;慕;慙;慛Ƴ‴\0‶;慔;慖ʴ‾⁁\0\0⁃耻¾䂾;慗;慜5;慘ƶ⁌\0⁎;慚;慝8;慞l;恄wn;挢cr;쀀𝒻ࢀEabcdefgijlnorstv₂₉₟₥₰₴⃰⃵⃺⃿℃ℒℸ̗ℾ⅒↞Ā;lٍ₇;檌ƀcmpₐₕ₝ute;䇵maĀ;dₜ᳚䎳;檆reve;䄟Āiy₪₮rc;䄝;䐳ot;䄡Ȁ;lqsؾق₽⃉ƀ;qsؾٌ⃄lanô٥Ȁ;cdl٥⃒⃥⃕c;檩otĀ;o⃜⃝檀Ā;l⃢⃣檂;檄Ā;e⃪⃭쀀⋛︀s;檔r;쀀𝔤Ā;gٳ؛mel;愷cy;䑓Ȁ;Eajٚℌℎℐ;檒;檥;檤ȀEaesℛℝ℩ℴ;扩pĀ;p℣ℤ檊rox»ℤĀ;q℮ℯ檈Ā;q℮ℛim;拧pf;쀀𝕘Āci⅃ⅆr;愊mƀ;el٫ⅎ⅐;檎;檐茀>;cdlqr׮ⅠⅪⅮⅳⅹĀciⅥⅧ;檧r;橺ot;拗Par;榕uest;橼ʀadelsↄⅪ←ٖ↛ǰ↉\0↎proø₞r;楸qĀlqؿ↖lesó₈ií٫Āen↣↭rtneqq;쀀≩︀Å↪ԀAabcefkosy⇄⇇⇱⇵⇺∘∝∯≨≽ròΠȀilmr⇐⇔⇗⇛rsðᒄf»․ilôکĀdr⇠⇤cy;䑊ƀ;cwࣴ⇫⇯ir;楈;憭ar;意irc;䄥ƀalr∁∎∓rtsĀ;u∉∊晥it»∊lip;怦con;抹r;쀀𝔥sĀew∣∩arow;椥arow;椦ʀamopr∺∾≃≞≣rr;懿tht;戻kĀlr≉≓eftarrow;憩ightarrow;憪f;쀀𝕙bar;怕ƀclt≯≴≸r;쀀𝒽asè⇴rok;䄧Ābp⊂⊇ull;恃hen»ᱛૡ⊣\0⊪\0⊸⋅⋎\0⋕⋳\0\0⋸⌢⍧⍢⍿\0⎆⎪⎴cute耻í䃭ƀ;iyݱ⊰⊵rc耻î䃮;䐸Ācx⊼⊿y;䐵cl耻¡䂡ĀfrΟ⋉;쀀𝔦rave耻ì䃬Ȁ;inoܾ⋝⋩⋮Āin⋢⋦nt;樌t;戭fin;槜ta;愩lig;䄳ƀaop⋾⌚⌝ƀcgt⌅⌈⌗r;䄫ƀelpܟ⌏⌓inåގarôܠh;䄱f;抷ed;䆵ʀ;cfotӴ⌬⌱⌽⍁are;愅inĀ;t⌸⌹戞ie;槝doô⌙ʀ;celpݗ⍌⍐⍛⍡al;抺Āgr⍕⍙eróᕣã⍍arhk;樗rod;樼Ȁcgpt⍯⍲⍶⍻y;䑑on;䄯f;쀀𝕚a;䎹uest耻¿䂿Āci⎊⎏r;쀀𝒾nʀ;EdsvӴ⎛⎝⎡ӳ;拹ot;拵Ā;v⎦⎧拴;拳Ā;iݷ⎮lde;䄩ǫ⎸\0⎼cy;䑖l耻ï䃯̀cfmosu⏌⏗⏜⏡⏧⏵Āiy⏑⏕rc;䄵;䐹r;쀀𝔧ath;䈷pf;쀀𝕛ǣ⏬\0⏱r;쀀𝒿rcy;䑘kcy;䑔Ѐacfghjos␋␖␢␧␭␱␵␻ppaĀ;v␓␔䎺;䏰Āey␛␠dil;䄷;䐺r;쀀𝔨reen;䄸cy;䑅cy;䑜pf;쀀𝕜cr;쀀𝓀஀ABEHabcdefghjlmnoprstuv⑰⒁⒆⒍⒑┎┽╚▀♎♞♥♹♽⚚⚲⛘❝❨➋⟀⠁⠒ƀart⑷⑺⑼rò৆òΕail;椛arr;椎Ā;gঔ⒋;檋ar;楢ॣ⒥\0⒪\0⒱\0\0\0\0\0⒵Ⓔ\0ⓆⓈⓍ\0⓹ute;䄺mptyv;榴raîࡌbda;䎻gƀ;dlࢎⓁⓃ;榑åࢎ;檅uo耻«䂫rЀ;bfhlpst࢙ⓞⓦⓩ⓫⓮⓱⓵Ā;f࢝ⓣs;椟s;椝ë≒p;憫l;椹im;楳l;憢ƀ;ae⓿─┄檫il;椙Ā;s┉┊檭;쀀⪭︀ƀabr┕┙┝rr;椌rk;杲Āak┢┬cĀek┨┪;䁻;䁛Āes┱┳;榋lĀdu┹┻;榏;榍Ȁaeuy╆╋╖╘ron;䄾Ādi═╔il;䄼ìࢰâ┩;䐻Ȁcqrs╣╦╭╽a;椶uoĀ;rนᝆĀdu╲╷har;楧shar;楋h;憲ʀ;fgqs▋▌উ◳◿扤tʀahlrt▘▤▷◂◨rrowĀ;t࢙□aé⓶arpoonĀdu▯▴own»њp»०eftarrows;懇ightƀahs◍◖◞rrowĀ;sࣴࢧarpoonó྘quigarro÷⇰hreetimes;拋ƀ;qs▋ও◺lanôবʀ;cdgsব☊☍☝☨c;檨otĀ;o☔☕橿Ā;r☚☛檁;檃Ā;e☢☥쀀⋚︀s;檓ʀadegs☳☹☽♉♋pproøⓆot;拖qĀgq♃♅ôউgtò⒌ôছiíলƀilr♕࣡♚sht;楼;쀀𝔩Ā;Eজ♣;檑š♩♶rĀdu▲♮Ā;l॥♳;楪lk;斄cy;䑙ʀ;achtੈ⚈⚋⚑⚖rò◁orneòᴈard;楫ri;旺Āio⚟⚤dot;䅀ustĀ;a⚬⚭掰che»⚭ȀEaes⚻⚽⛉⛔;扨pĀ;p⛃⛄檉rox»⛄Ā;q⛎⛏檇Ā;q⛎⚻im;拦Ѐabnoptwz⛩⛴⛷✚✯❁❇❐Ānr⛮⛱g;柬r;懽rëࣁgƀlmr⛿✍✔eftĀar০✇ightá৲apsto;柼ightá৽parrowĀlr✥✩efô⓭ight;憬ƀafl✶✹✽r;榅;쀀𝕝us;樭imes;樴š❋❏st;戗áፎƀ;ef❗❘᠀旊nge»❘arĀ;l❤❥䀨t;榓ʀachmt❳❶❼➅➇ròࢨorneòᶌarĀ;d྘➃;業;怎ri;抿̀achiqt➘➝ੀ➢➮➻quo;怹r;쀀𝓁mƀ;egল➪➬;檍;檏Ābu┪➳oĀ;rฟ➹;怚rok;䅂萀<;cdhilqrࠫ⟒☹⟜⟠⟥⟪⟰Āci⟗⟙;檦r;橹reå◲mes;拉arr;楶uest;橻ĀPi⟵⟹ar;榖ƀ;ef⠀भ᠛旃rĀdu⠇⠍shar;楊har;楦Āen⠗⠡rtneqq;쀀≨︀Å⠞܀Dacdefhilnopsu⡀⡅⢂⢎⢓⢠⢥⢨⣚⣢⣤ઃ⣳⤂Dot;戺Ȁclpr⡎⡒⡣⡽r耻¯䂯Āet⡗⡙;時Ā;e⡞⡟朠se»⡟Ā;sျ⡨toȀ;dluျ⡳⡷⡻owîҌefôएðᏑker;斮Āoy⢇⢌mma;権;䐼ash;怔asuredangle»ᘦr;쀀𝔪o;愧ƀcdn⢯⢴⣉ro耻µ䂵Ȁ;acdᑤ⢽⣀⣄sôᚧir;櫰ot肻·Ƶusƀ;bd⣒ᤃ⣓戒Ā;uᴼ⣘;横ţ⣞⣡p;櫛ò−ðઁĀdp⣩⣮els;抧f;쀀𝕞Āct⣸⣽r;쀀𝓂pos»ᖝƀ;lm⤉⤊⤍䎼timap;抸ఀGLRVabcdefghijlmoprstuvw⥂⥓⥾⦉⦘⧚⧩⨕⨚⩘⩝⪃⪕⪤⪨⬄⬇⭄⭿⮮ⰴⱧⱼ⳩Āgt⥇⥋;쀀⋙̸Ā;v⥐௏쀀≫⃒ƀelt⥚⥲⥶ftĀar⥡⥧rrow;懍ightarrow;懎;쀀⋘̸Ā;v⥻ే쀀≪⃒ightarrow;懏ĀDd⦎⦓ash;抯ash;抮ʀbcnpt⦣⦧⦬⦱⧌la»˞ute;䅄g;쀀∠⃒ʀ;Eiop඄⦼⧀⧅⧈;쀀⩰̸d;쀀≋̸s;䅉roø඄urĀ;a⧓⧔普lĀ;s⧓ସǳ⧟\0⧣p肻\xA0ଷmpĀ;e௹ఀʀaeouy⧴⧾⨃⨐⨓ǰ⧹\0⧻;橃on;䅈dil;䅆ngĀ;dൾ⨊ot;쀀⩭̸p;橂;䐽ash;怓΀;Aadqsxஒ⨩⨭⨻⩁⩅⩐rr;懗rĀhr⨳⨶k;椤Ā;oᏲᏰot;쀀≐̸uiöୣĀei⩊⩎ar;椨í஘istĀ;s஠டr;쀀𝔫ȀEest௅⩦⩹⩼ƀ;qs஼⩭௡ƀ;qs஼௅⩴lanô௢ií௪Ā;rஶ⪁»ஷƀAap⪊⪍⪑rò⥱rr;憮ar;櫲ƀ;svྍ⪜ྌĀ;d⪡⪢拼;拺cy;䑚΀AEadest⪷⪺⪾⫂⫅⫶⫹rò⥦;쀀≦̸rr;憚r;急Ȁ;fqs఻⫎⫣⫯tĀar⫔⫙rro÷⫁ightarro÷⪐ƀ;qs఻⪺⫪lanôౕĀ;sౕ⫴»శiíౝĀ;rవ⫾iĀ;eచథiäඐĀpt⬌⬑f;쀀𝕟膀¬;in⬙⬚⬶䂬nȀ;Edvஉ⬤⬨⬮;쀀⋹̸ot;쀀⋵̸ǡஉ⬳⬵;拷;拶iĀ;vಸ⬼ǡಸ⭁⭃;拾;拽ƀaor⭋⭣⭩rȀ;ast୻⭕⭚⭟lleì୻l;쀀⫽⃥;쀀∂̸lint;樔ƀ;ceಒ⭰⭳uåಥĀ;cಘ⭸Ā;eಒ⭽ñಘȀAait⮈⮋⮝⮧rò⦈rrƀ;cw⮔⮕⮙憛;쀀⤳̸;쀀↝̸ghtarrow»⮕riĀ;eೋೖ΀chimpqu⮽⯍⯙⬄୸⯤⯯Ȁ;cerല⯆ഷ⯉uå൅;쀀𝓃ortɭ⬅\0\0⯖ará⭖mĀ;e൮⯟Ā;q൴൳suĀbp⯫⯭å೸åഋƀbcp⯶ⰑⰙȀ;Ees⯿ⰀഢⰄ抄;쀀⫅̸etĀ;eഛⰋqĀ;qണⰀcĀ;eലⰗñസȀ;EesⰢⰣൟⰧ抅;쀀⫆̸etĀ;e൘ⰮqĀ;qൠⰣȀgilrⰽⰿⱅⱇìௗlde耻ñ䃱çృiangleĀlrⱒⱜeftĀ;eచⱚñదightĀ;eೋⱥñ೗Ā;mⱬⱭ䎽ƀ;esⱴⱵⱹ䀣ro;愖p;怇ҀDHadgilrsⲏⲔⲙⲞⲣⲰⲶⳓⳣash;抭arr;椄p;쀀≍⃒ash;抬ĀetⲨⲬ;쀀≥⃒;쀀>⃒nfin;槞ƀAetⲽⳁⳅrr;椂;쀀≤⃒Ā;rⳊⳍ쀀<⃒ie;쀀⊴⃒ĀAtⳘⳜrr;椃rie;쀀⊵⃒im;쀀∼⃒ƀAan⳰⳴ⴂrr;懖rĀhr⳺⳽k;椣Ā;oᏧᏥear;椧ቓ᪕\0\0\0\0\0\0\0\0\0\0\0\0\0ⴭ\0ⴸⵈⵠⵥ⵲ⶄᬇ\0\0ⶍⶫ\0ⷈⷎ\0ⷜ⸙⸫⸾⹃Ācsⴱ᪗ute耻ó䃳ĀiyⴼⵅrĀ;c᪞ⵂ耻ô䃴;䐾ʀabios᪠ⵒⵗǈⵚlac;䅑v;樸old;榼lig;䅓Ācr⵩⵭ir;榿;쀀𝔬ͯ⵹\0\0⵼\0ⶂn;䋛ave耻ò䃲;槁Ābmⶈ෴ar;榵Ȁacitⶕ⶘ⶥⶨrò᪀Āir⶝ⶠr;榾oss;榻nå๒;槀ƀaeiⶱⶵⶹcr;䅍ga;䏉ƀcdnⷀⷅǍron;䎿;榶pf;쀀𝕠ƀaelⷔ⷗ǒr;榷rp;榹΀;adiosvⷪⷫⷮ⸈⸍⸐⸖戨rò᪆Ȁ;efmⷷⷸ⸂⸅橝rĀ;oⷾⷿ愴f»ⷿ耻ª䂪耻º䂺gof;抶r;橖lope;橗;橛ƀclo⸟⸡⸧ò⸁ash耻ø䃸l;折iŬⸯ⸴de耻õ䃵esĀ;aǛ⸺s;樶ml耻ö䃶bar;挽ૡ⹞\0⹽\0⺀⺝\0⺢⺹\0\0⻋ຜ\0⼓\0\0⼫⾼\0⿈rȀ;astЃ⹧⹲຅脀¶;l⹭⹮䂶leìЃɩ⹸\0\0⹻m;櫳;櫽y;䐿rʀcimpt⺋⺏⺓ᡥ⺗nt;䀥od;䀮il;怰enk;怱r;쀀𝔭ƀimo⺨⺰⺴Ā;v⺭⺮䏆;䏕maô੶ne;明ƀ;tv⺿⻀⻈䏀chfork»´;䏖Āau⻏⻟nĀck⻕⻝kĀ;h⇴⻛;愎ö⇴sҀ;abcdemst⻳⻴ᤈ⻹⻽⼄⼆⼊⼎䀫cir;樣ir;樢Āouᵀ⼂;樥;橲n肻±ຝim;樦wo;樧ƀipu⼙⼠⼥ntint;樕f;쀀𝕡nd耻£䂣Ԁ;Eaceinosu່⼿⽁⽄⽇⾁⾉⾒⽾⾶;檳p;檷uå໙Ā;c໎⽌̀;acens່⽙⽟⽦⽨⽾pproø⽃urlyeñ໙ñ໎ƀaes⽯⽶⽺pprox;檹qq;檵im;拨iíໟmeĀ;s⾈ຮ怲ƀEas⽸⾐⽺ð⽵ƀdfp໬⾙⾯ƀals⾠⾥⾪lar;挮ine;挒urf;挓Ā;t໻⾴ï໻rel;抰Āci⿀⿅r;쀀𝓅;䏈ncsp;怈̀fiopsu⿚⋢⿟⿥⿫⿱r;쀀𝔮pf;쀀𝕢rime;恗cr;쀀𝓆ƀaeo⿸〉〓tĀei⿾々rnionóڰnt;樖stĀ;e【】䀿ñἙô༔઀ABHabcdefhilmnoprstux぀けさすムㄎㄫㅇㅢㅲㆎ㈆㈕㈤㈩㉘㉮㉲㊐㊰㊷ƀartぇおがròႳòϝail;検aròᱥar;楤΀cdenqrtとふへみわゔヌĀeuねぱ;쀀∽̱te;䅕iãᅮmptyv;榳gȀ;del࿑らるろ;榒;榥å࿑uo耻»䂻rր;abcfhlpstw࿜ガクシスゼゾダッデナp;極Ā;f࿠ゴs;椠;椳s;椞ë≝ð✮l;楅im;楴l;憣;憝Āaiパフil;椚oĀ;nホボ戶aló༞ƀabrョリヮrò៥rk;杳ĀakンヽcĀekヹ・;䁽;䁝Āes㄂㄄;榌lĀduㄊㄌ;榎;榐Ȁaeuyㄗㄜㄧㄩron;䅙Ādiㄡㄥil;䅗ì࿲âヺ;䑀Ȁclqsㄴㄷㄽㅄa;椷dhar;楩uoĀ;rȎȍh;憳ƀacgㅎㅟངlȀ;ipsླྀㅘㅛႜnåႻarôྩt;断ƀilrㅩဣㅮsht;楽;쀀𝔯ĀaoㅷㆆrĀduㅽㅿ»ѻĀ;l႑ㆄ;楬Ā;vㆋㆌ䏁;䏱ƀgns㆕ㇹㇼht̀ahlrstㆤㆰ㇂㇘㇤㇮rrowĀ;t࿜ㆭaéトarpoonĀduㆻㆿowîㅾp»႒eftĀah㇊㇐rrowó࿪arpoonóՑightarrows;應quigarro÷ニhreetimes;拌g;䋚ingdotseñἲƀahm㈍㈐㈓rò࿪aòՑ;怏oustĀ;a㈞㈟掱che»㈟mid;櫮Ȁabpt㈲㈽㉀㉒Ānr㈷㈺g;柭r;懾rëဃƀafl㉇㉊㉎r;榆;쀀𝕣us;樮imes;樵Āap㉝㉧rĀ;g㉣㉤䀩t;榔olint;樒arò㇣Ȁachq㉻㊀Ⴜ㊅quo;怺r;쀀𝓇Ābu・㊊oĀ;rȔȓƀhir㊗㊛㊠reåㇸmes;拊iȀ;efl㊪ၙᠡ㊫方tri;槎luhar;楨;愞ൡ㋕㋛㋟㌬㌸㍱\0㍺㎤\0\0㏬㏰\0㐨㑈㑚㒭㒱㓊㓱\0㘖\0\0㘳cute;䅛quï➺Ԁ;Eaceinpsyᇭ㋳㋵㋿㌂㌋㌏㌟㌦㌩;檴ǰ㋺\0㋼;檸on;䅡uåᇾĀ;dᇳ㌇il;䅟rc;䅝ƀEas㌖㌘㌛;檶p;檺im;择olint;樓iíሄ;䑁otƀ;be㌴ᵇ㌵担;橦΀Aacmstx㍆㍊㍗㍛㍞㍣㍭rr;懘rĀhr㍐㍒ë∨Ā;oਸ਼਴t耻§䂧i;䀻war;椩mĀin㍩ðnuóñt;朶rĀ;o㍶⁕쀀𝔰Ȁacoy㎂㎆㎑㎠rp;景Āhy㎋㎏cy;䑉;䑈rtɭ㎙\0\0㎜iäᑤaraì⹯耻­䂭Āgm㎨㎴maƀ;fv㎱㎲㎲䏃;䏂Ѐ;deglnprካ㏅㏉㏎㏖㏞㏡㏦ot;橪Ā;q኱ኰĀ;E㏓㏔檞;檠Ā;E㏛㏜檝;檟e;扆lus;樤arr;楲aròᄽȀaeit㏸㐈㐏㐗Āls㏽㐄lsetmé㍪hp;樳parsl;槤Ādlᑣ㐔e;挣Ā;e㐜㐝檪Ā;s㐢㐣檬;쀀⪬︀ƀflp㐮㐳㑂tcy;䑌Ā;b㐸㐹䀯Ā;a㐾㐿槄r;挿f;쀀𝕤aĀdr㑍ЂesĀ;u㑔㑕晠it»㑕ƀcsu㑠㑹㒟Āau㑥㑯pĀ;sᆈ㑫;쀀⊓︀pĀ;sᆴ㑵;쀀⊔︀uĀbp㑿㒏ƀ;esᆗᆜ㒆etĀ;eᆗ㒍ñᆝƀ;esᆨᆭ㒖etĀ;eᆨ㒝ñᆮƀ;afᅻ㒦ְrť㒫ֱ»ᅼaròᅈȀcemt㒹㒾㓂㓅r;쀀𝓈tmîñiì㐕aræᆾĀar㓎㓕rĀ;f㓔ឿ昆Āan㓚㓭ightĀep㓣㓪psiloîỠhé⺯s»⡒ʀbcmnp㓻㕞ሉ㖋㖎Ҁ;Edemnprs㔎㔏㔑㔕㔞㔣㔬㔱㔶抂;櫅ot;檽Ā;dᇚ㔚ot;櫃ult;櫁ĀEe㔨㔪;櫋;把lus;檿arr;楹ƀeiu㔽㕒㕕tƀ;en㔎㕅㕋qĀ;qᇚ㔏eqĀ;q㔫㔨m;櫇Ābp㕚㕜;櫕;櫓c̀;acensᇭ㕬㕲㕹㕻㌦pproø㋺urlyeñᇾñᇳƀaes㖂㖈㌛pproø㌚qñ㌗g;晪ڀ123;Edehlmnps㖩㖬㖯ሜ㖲㖴㗀㗉㗕㗚㗟㗨㗭耻¹䂹耻²䂲耻³䂳;櫆Āos㖹㖼t;檾ub;櫘Ā;dሢ㗅ot;櫄sĀou㗏㗒l;柉b;櫗arr;楻ult;櫂ĀEe㗤㗦;櫌;抋lus;櫀ƀeiu㗴㘉㘌tƀ;enሜ㗼㘂qĀ;qሢ㖲eqĀ;q㗧㗤m;櫈Ābp㘑㘓;櫔;櫖ƀAan㘜㘠㘭rr;懙rĀhr㘦㘨ë∮Ā;oਫ਩war;椪lig耻ß䃟௡㙑㙝㙠ዎ㙳㙹\0㙾㛂\0\0\0\0\0㛛㜃\0㜉㝬\0\0\0㞇ɲ㙖\0\0㙛get;挖;䏄rë๟ƀaey㙦㙫㙰ron;䅥dil;䅣;䑂lrec;挕r;쀀𝔱Ȁeiko㚆㚝㚵㚼ǲ㚋\0㚑eĀ4fኄኁaƀ;sv㚘㚙㚛䎸ym;䏑Ācn㚢㚲kĀas㚨㚮pproø዁im»ኬsðኞĀas㚺㚮ð዁rn耻þ䃾Ǭ̟㛆⋧es膀×;bd㛏㛐㛘䃗Ā;aᤏ㛕r;樱;樰ƀeps㛡㛣㜀á⩍Ȁ;bcf҆㛬㛰㛴ot;挶ir;櫱Ā;o㛹㛼쀀𝕥rk;櫚á㍢rime;怴ƀaip㜏㜒㝤dåቈ΀adempst㜡㝍㝀㝑㝗㝜㝟ngleʀ;dlqr㜰㜱㜶㝀㝂斵own»ᶻeftĀ;e⠀㜾ñम;扜ightĀ;e㊪㝋ñၚot;旬inus;樺lus;樹b;槍ime;樻ezium;揢ƀcht㝲㝽㞁Āry㝷㝻;쀀𝓉;䑆cy;䑛rok;䅧Āio㞋㞎xô᝷headĀlr㞗㞠eftarro÷ࡏightarrow»ཝऀAHabcdfghlmoprstuw㟐㟓㟗㟤㟰㟼㠎㠜㠣㠴㡑㡝㡫㢩㣌㣒㣪㣶ròϭar;楣Ācr㟜㟢ute耻ú䃺òᅐrǣ㟪\0㟭y;䑞ve;䅭Āiy㟵㟺rc耻û䃻;䑃ƀabh㠃㠆㠋ròᎭlac;䅱aòᏃĀir㠓㠘sht;楾;쀀𝔲rave耻ù䃹š㠧㠱rĀlr㠬㠮»ॗ»ႃlk;斀Āct㠹㡍ɯ㠿\0\0㡊rnĀ;e㡅㡆挜r»㡆op;挏ri;旸Āal㡖㡚cr;䅫肻¨͉Āgp㡢㡦on;䅳f;쀀𝕦̀adhlsuᅋ㡸㡽፲㢑㢠ownáᎳarpoonĀlr㢈㢌efô㠭ighô㠯iƀ;hl㢙㢚㢜䏅»ᏺon»㢚parrows;懈ƀcit㢰㣄㣈ɯ㢶\0\0㣁rnĀ;e㢼㢽挝r»㢽op;挎ng;䅯ri;旹cr;쀀𝓊ƀdir㣙㣝㣢ot;拰lde;䅩iĀ;f㜰㣨»᠓Āam㣯㣲rò㢨l耻ü䃼angle;榧ހABDacdeflnoprsz㤜㤟㤩㤭㦵㦸㦽㧟㧤㧨㧳㧹㧽㨁㨠ròϷarĀ;v㤦㤧櫨;櫩asèϡĀnr㤲㤷grt;榜΀eknprst㓣㥆㥋㥒㥝㥤㦖appá␕othinçẖƀhir㓫⻈㥙opô⾵Ā;hᎷ㥢ïㆍĀiu㥩㥭gmá㎳Ābp㥲㦄setneqĀ;q㥽㦀쀀⊊︀;쀀⫋︀setneqĀ;q㦏㦒쀀⊋︀;쀀⫌︀Āhr㦛㦟etá㚜iangleĀlr㦪㦯eft»थight»ၑy;䐲ash»ံƀelr㧄㧒㧗ƀ;beⷪ㧋㧏ar;抻q;扚lip;拮Ābt㧜ᑨaòᑩr;쀀𝔳tré㦮suĀbp㧯㧱»ജ»൙pf;쀀𝕧roð໻tré㦴Ācu㨆㨋r;쀀𝓋Ābp㨐㨘nĀEe㦀㨖»㥾nĀEe㦒㨞»㦐igzag;榚΀cefoprs㨶㨻㩖㩛㩔㩡㩪irc;䅵Ādi㩀㩑Ābg㩅㩉ar;機eĀ;qᗺ㩏;扙erp;愘r;쀀𝔴pf;쀀𝕨Ā;eᑹ㩦atèᑹcr;쀀𝓌ૣណ㪇\0㪋\0㪐㪛\0\0㪝㪨㪫㪯\0\0㫃㫎\0㫘ៜ៟tré៑r;쀀𝔵ĀAa㪔㪗ròσrò৶;䎾ĀAa㪡㪤ròθrò৫að✓is;拻ƀdptឤ㪵㪾Āfl㪺ឩ;쀀𝕩imåឲĀAa㫇㫊ròώròਁĀcq㫒ីr;쀀𝓍Āpt៖㫜ré។Ѐacefiosu㫰㫽㬈㬌㬑㬕㬛㬡cĀuy㫶㫻te耻ý䃽;䑏Āiy㬂㬆rc;䅷;䑋n耻¥䂥r;쀀𝔶cy;䑗pf;쀀𝕪cr;쀀𝓎Ācm㬦㬩y;䑎l耻ÿ䃿Ԁacdefhiosw㭂㭈㭔㭘㭤㭩㭭㭴㭺㮀cute;䅺Āay㭍㭒ron;䅾;䐷ot;䅼Āet㭝㭡træᕟa;䎶r;쀀𝔷cy;䐶grarr;懝pf;쀀𝕫cr;쀀𝓏Ājn㮅㮇;怍j;怌".split("").map((e) => e.charCodeAt(0)));
const tf = /* @__PURE__ */ new Map([
	[0, 65533],
	[128, 8364],
	[130, 8218],
	[131, 402],
	[132, 8222],
	[133, 8230],
	[134, 8224],
	[135, 8225],
	[136, 710],
	[137, 8240],
	[138, 352],
	[139, 8249],
	[140, 338],
	[142, 381],
	[145, 8216],
	[146, 8217],
	[147, 8220],
	[148, 8221],
	[149, 8226],
	[150, 8211],
	[151, 8212],
	[152, 732],
	[153, 8482],
	[154, 353],
	[155, 8250],
	[156, 339],
	[158, 382],
	[159, 376]
]);
String.fromCodePoint;
function nf(e) {
	var t;
	return e >= 55296 && e <= 57343 || e > 1114111 ? 65533 : (t = tf.get(e)) !== null && t !== void 0 ? t : e;
}
var De;
(function(e) {
	e[e.NUM = 35] = "NUM", e[e.SEMI = 59] = "SEMI", e[e.EQUALS = 61] = "EQUALS", e[e.ZERO = 48] = "ZERO", e[e.NINE = 57] = "NINE", e[e.LOWER_A = 97] = "LOWER_A", e[e.LOWER_F = 102] = "LOWER_F", e[e.LOWER_X = 120] = "LOWER_X", e[e.LOWER_Z = 122] = "LOWER_Z", e[e.UPPER_A = 65] = "UPPER_A", e[e.UPPER_F = 70] = "UPPER_F", e[e.UPPER_Z = 90] = "UPPER_Z";
})(De || (De = {}));
const rf = 32;
var It;
(function(e) {
	e[e.VALUE_LENGTH = 49152] = "VALUE_LENGTH", e[e.BRANCH_LENGTH = 16256] = "BRANCH_LENGTH", e[e.JUMP_TABLE = 127] = "JUMP_TABLE";
})(It || (It = {}));
function ji(e) {
	return e >= De.ZERO && e <= De.NINE;
}
function sf(e) {
	return e >= De.UPPER_A && e <= De.UPPER_F || e >= De.LOWER_A && e <= De.LOWER_F;
}
function af(e) {
	return e >= De.UPPER_A && e <= De.UPPER_Z || e >= De.LOWER_A && e <= De.LOWER_Z || ji(e);
}
function of(e) {
	return e === De.EQUALS || af(e);
}
var ge;
(function(e) {
	e[e.EntityStart = 0] = "EntityStart", e[e.NumericStart = 1] = "NumericStart", e[e.NumericDecimal = 2] = "NumericDecimal", e[e.NumericHex = 3] = "NumericHex", e[e.NamedEntity = 4] = "NamedEntity";
})(ge || (ge = {}));
var ct;
(function(e) {
	e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
})(ct || (ct = {}));
var uf = class {
	constructor(e, t, n) {
		this.decodeTree = e, this.emitCodePoint = t, this.errors = n, this.state = ge.EntityStart, this.consumed = 1, this.result = 0, this.treeIndex = 0, this.excess = 1, this.decodeMode = ct.Strict;
	}
	startEntity(e) {
		this.decodeMode = e, this.state = ge.EntityStart, this.result = 0, this.treeIndex = 0, this.excess = 1, this.consumed = 1;
	}
	write(e, t) {
		switch (this.state) {
			case ge.EntityStart: return e.charCodeAt(t) === De.NUM ? (this.state = ge.NumericStart, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = ge.NamedEntity, this.stateNamedEntity(e, t));
			case ge.NumericStart: return this.stateNumericStart(e, t);
			case ge.NumericDecimal: return this.stateNumericDecimal(e, t);
			case ge.NumericHex: return this.stateNumericHex(e, t);
			case ge.NamedEntity: return this.stateNamedEntity(e, t);
		}
	}
	stateNumericStart(e, t) {
		return t >= e.length ? -1 : (e.charCodeAt(t) | rf) === De.LOWER_X ? (this.state = ge.NumericHex, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = ge.NumericDecimal, this.stateNumericDecimal(e, t));
	}
	addToNumericResult(e, t, n, r) {
		if (t !== n) {
			const i = n - t;
			this.result = this.result * Math.pow(r, i) + Number.parseInt(e.substr(t, i), r), this.consumed += i;
		}
	}
	stateNumericHex(e, t) {
		const n = t;
		for (; t < e.length;) {
			const r = e.charCodeAt(t);
			if (ji(r) || sf(r)) t += 1;
			else return this.addToNumericResult(e, n, t, 16), this.emitNumericEntity(r, 3);
		}
		return this.addToNumericResult(e, n, t, 16), -1;
	}
	stateNumericDecimal(e, t) {
		const n = t;
		for (; t < e.length;) {
			const r = e.charCodeAt(t);
			if (ji(r)) t += 1;
			else return this.addToNumericResult(e, n, t, 10), this.emitNumericEntity(r, 2);
		}
		return this.addToNumericResult(e, n, t, 10), -1;
	}
	emitNumericEntity(e, t) {
		var n;
		if (this.consumed <= t) return (n = this.errors) === null || n === void 0 || n.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
		if (e === De.SEMI) this.consumed += 1;
		else if (this.decodeMode === ct.Strict) return 0;
		return this.emitCodePoint(nf(this.result), this.consumed), this.errors && (e !== De.SEMI && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
	}
	stateNamedEntity(e, t) {
		const { decodeTree: n } = this;
		let r = n[this.treeIndex], i = (r & It.VALUE_LENGTH) >> 14;
		for (; t < e.length; t++, this.excess++) {
			const s = e.charCodeAt(t);
			if (this.treeIndex = lf(n, r, this.treeIndex + Math.max(1, i), s), this.treeIndex < 0) return this.result === 0 || this.decodeMode === ct.Attribute && (i === 0 || of(s)) ? 0 : this.emitNotTerminatedNamedEntity();
			if (r = n[this.treeIndex], i = (r & It.VALUE_LENGTH) >> 14, i !== 0) {
				if (s === De.SEMI) return this.emitNamedEntityData(this.treeIndex, i, this.consumed + this.excess);
				this.decodeMode !== ct.Strict && (this.result = this.treeIndex, this.consumed += this.excess, this.excess = 0);
			}
		}
		return -1;
	}
	emitNotTerminatedNamedEntity() {
		var e;
		const { result: t, decodeTree: n } = this, r = (n[t] & It.VALUE_LENGTH) >> 14;
		return this.emitNamedEntityData(t, r, this.consumed), (e = this.errors) === null || e === void 0 || e.missingSemicolonAfterCharacterReference(), this.consumed;
	}
	emitNamedEntityData(e, t, n) {
		const { decodeTree: r } = this;
		return this.emitCodePoint(t === 1 ? r[e] & ~It.VALUE_LENGTH : r[e + 1], n), t === 3 && this.emitCodePoint(r[e + 2], n), n;
	}
	end() {
		var e;
		switch (this.state) {
			case ge.NamedEntity: return this.result !== 0 && (this.decodeMode !== ct.Attribute || this.result === this.treeIndex) ? this.emitNotTerminatedNamedEntity() : 0;
			case ge.NumericDecimal: return this.emitNumericEntity(0, 2);
			case ge.NumericHex: return this.emitNumericEntity(0, 3);
			case ge.NumericStart: return (e = this.errors) === null || e === void 0 || e.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
			case ge.EntityStart: return 0;
		}
	}
};
function lf(e, t, n, r) {
	const i = (t & It.BRANCH_LENGTH) >> 7, s = t & It.JUMP_TABLE;
	if (i === 0) return s !== 0 && r === s ? n : -1;
	if (s) {
		const l = r - s;
		return l < 0 || l >= i ? -1 : e[n + l] - 1;
	}
	let a = n, o = a + i - 1;
	for (; a <= o;) {
		const l = a + o >>> 1, h = e[l];
		if (h < r) a = l + 1;
		else if (h > r) o = l - 1;
		else return e[l + i];
	}
	return -1;
}
var q;
(function(e) {
	e.HTML = "http://www.w3.org/1999/xhtml", e.MATHML = "http://www.w3.org/1998/Math/MathML", e.SVG = "http://www.w3.org/2000/svg", e.XLINK = "http://www.w3.org/1999/xlink", e.XML = "http://www.w3.org/XML/1998/namespace", e.XMLNS = "http://www.w3.org/2000/xmlns/";
})(q || (q = {}));
var $t;
(function(e) {
	e.TYPE = "type", e.ACTION = "action", e.ENCODING = "encoding", e.PROMPT = "prompt", e.NAME = "name", e.COLOR = "color", e.FACE = "face", e.SIZE = "size";
})($t || ($t = {}));
var Ge;
(function(e) {
	e.NO_QUIRKS = "no-quirks", e.QUIRKS = "quirks", e.LIMITED_QUIRKS = "limited-quirks";
})(Ge || (Ge = {}));
var k;
(function(e) {
	e.A = "a", e.ADDRESS = "address", e.ANNOTATION_XML = "annotation-xml", e.APPLET = "applet", e.AREA = "area", e.ARTICLE = "article", e.ASIDE = "aside", e.B = "b", e.BASE = "base", e.BASEFONT = "basefont", e.BGSOUND = "bgsound", e.BIG = "big", e.BLOCKQUOTE = "blockquote", e.BODY = "body", e.BR = "br", e.BUTTON = "button", e.CAPTION = "caption", e.CENTER = "center", e.CODE = "code", e.COL = "col", e.COLGROUP = "colgroup", e.DD = "dd", e.DESC = "desc", e.DETAILS = "details", e.DIALOG = "dialog", e.DIR = "dir", e.DIV = "div", e.DL = "dl", e.DT = "dt", e.EM = "em", e.EMBED = "embed", e.FIELDSET = "fieldset", e.FIGCAPTION = "figcaption", e.FIGURE = "figure", e.FONT = "font", e.FOOTER = "footer", e.FOREIGN_OBJECT = "foreignObject", e.FORM = "form", e.FRAME = "frame", e.FRAMESET = "frameset", e.H1 = "h1", e.H2 = "h2", e.H3 = "h3", e.H4 = "h4", e.H5 = "h5", e.H6 = "h6", e.HEAD = "head", e.HEADER = "header", e.HGROUP = "hgroup", e.HR = "hr", e.HTML = "html", e.I = "i", e.IMG = "img", e.IMAGE = "image", e.INPUT = "input", e.IFRAME = "iframe", e.KEYGEN = "keygen", e.LABEL = "label", e.LI = "li", e.LINK = "link", e.LISTING = "listing", e.MAIN = "main", e.MALIGNMARK = "malignmark", e.MARQUEE = "marquee", e.MATH = "math", e.MENU = "menu", e.META = "meta", e.MGLYPH = "mglyph", e.MI = "mi", e.MO = "mo", e.MN = "mn", e.MS = "ms", e.MTEXT = "mtext", e.NAV = "nav", e.NOBR = "nobr", e.NOFRAMES = "noframes", e.NOEMBED = "noembed", e.NOSCRIPT = "noscript", e.OBJECT = "object", e.OL = "ol", e.OPTGROUP = "optgroup", e.OPTION = "option", e.P = "p", e.PARAM = "param", e.PLAINTEXT = "plaintext", e.PRE = "pre", e.RB = "rb", e.RP = "rp", e.RT = "rt", e.RTC = "rtc", e.RUBY = "ruby", e.S = "s", e.SCRIPT = "script", e.SEARCH = "search", e.SECTION = "section", e.SELECT = "select", e.SOURCE = "source", e.SMALL = "small", e.SPAN = "span", e.STRIKE = "strike", e.STRONG = "strong", e.STYLE = "style", e.SUB = "sub", e.SUMMARY = "summary", e.SUP = "sup", e.TABLE = "table", e.TBODY = "tbody", e.TEMPLATE = "template", e.TEXTAREA = "textarea", e.TFOOT = "tfoot", e.TD = "td", e.TH = "th", e.THEAD = "thead", e.TITLE = "title", e.TR = "tr", e.TRACK = "track", e.TT = "tt", e.U = "u", e.UL = "ul", e.SVG = "svg", e.VAR = "var", e.WBR = "wbr", e.XMP = "xmp";
})(k || (k = {}));
var c;
(function(e) {
	e[e.UNKNOWN = 0] = "UNKNOWN", e[e.A = 1] = "A", e[e.ADDRESS = 2] = "ADDRESS", e[e.ANNOTATION_XML = 3] = "ANNOTATION_XML", e[e.APPLET = 4] = "APPLET", e[e.AREA = 5] = "AREA", e[e.ARTICLE = 6] = "ARTICLE", e[e.ASIDE = 7] = "ASIDE", e[e.B = 8] = "B", e[e.BASE = 9] = "BASE", e[e.BASEFONT = 10] = "BASEFONT", e[e.BGSOUND = 11] = "BGSOUND", e[e.BIG = 12] = "BIG", e[e.BLOCKQUOTE = 13] = "BLOCKQUOTE", e[e.BODY = 14] = "BODY", e[e.BR = 15] = "BR", e[e.BUTTON = 16] = "BUTTON", e[e.CAPTION = 17] = "CAPTION", e[e.CENTER = 18] = "CENTER", e[e.CODE = 19] = "CODE", e[e.COL = 20] = "COL", e[e.COLGROUP = 21] = "COLGROUP", e[e.DD = 22] = "DD", e[e.DESC = 23] = "DESC", e[e.DETAILS = 24] = "DETAILS", e[e.DIALOG = 25] = "DIALOG", e[e.DIR = 26] = "DIR", e[e.DIV = 27] = "DIV", e[e.DL = 28] = "DL", e[e.DT = 29] = "DT", e[e.EM = 30] = "EM", e[e.EMBED = 31] = "EMBED", e[e.FIELDSET = 32] = "FIELDSET", e[e.FIGCAPTION = 33] = "FIGCAPTION", e[e.FIGURE = 34] = "FIGURE", e[e.FONT = 35] = "FONT", e[e.FOOTER = 36] = "FOOTER", e[e.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", e[e.FORM = 38] = "FORM", e[e.FRAME = 39] = "FRAME", e[e.FRAMESET = 40] = "FRAMESET", e[e.H1 = 41] = "H1", e[e.H2 = 42] = "H2", e[e.H3 = 43] = "H3", e[e.H4 = 44] = "H4", e[e.H5 = 45] = "H5", e[e.H6 = 46] = "H6", e[e.HEAD = 47] = "HEAD", e[e.HEADER = 48] = "HEADER", e[e.HGROUP = 49] = "HGROUP", e[e.HR = 50] = "HR", e[e.HTML = 51] = "HTML", e[e.I = 52] = "I", e[e.IMG = 53] = "IMG", e[e.IMAGE = 54] = "IMAGE", e[e.INPUT = 55] = "INPUT", e[e.IFRAME = 56] = "IFRAME", e[e.KEYGEN = 57] = "KEYGEN", e[e.LABEL = 58] = "LABEL", e[e.LI = 59] = "LI", e[e.LINK = 60] = "LINK", e[e.LISTING = 61] = "LISTING", e[e.MAIN = 62] = "MAIN", e[e.MALIGNMARK = 63] = "MALIGNMARK", e[e.MARQUEE = 64] = "MARQUEE", e[e.MATH = 65] = "MATH", e[e.MENU = 66] = "MENU", e[e.META = 67] = "META", e[e.MGLYPH = 68] = "MGLYPH", e[e.MI = 69] = "MI", e[e.MO = 70] = "MO", e[e.MN = 71] = "MN", e[e.MS = 72] = "MS", e[e.MTEXT = 73] = "MTEXT", e[e.NAV = 74] = "NAV", e[e.NOBR = 75] = "NOBR", e[e.NOFRAMES = 76] = "NOFRAMES", e[e.NOEMBED = 77] = "NOEMBED", e[e.NOSCRIPT = 78] = "NOSCRIPT", e[e.OBJECT = 79] = "OBJECT", e[e.OL = 80] = "OL", e[e.OPTGROUP = 81] = "OPTGROUP", e[e.OPTION = 82] = "OPTION", e[e.P = 83] = "P", e[e.PARAM = 84] = "PARAM", e[e.PLAINTEXT = 85] = "PLAINTEXT", e[e.PRE = 86] = "PRE", e[e.RB = 87] = "RB", e[e.RP = 88] = "RP", e[e.RT = 89] = "RT", e[e.RTC = 90] = "RTC", e[e.RUBY = 91] = "RUBY", e[e.S = 92] = "S", e[e.SCRIPT = 93] = "SCRIPT", e[e.SEARCH = 94] = "SEARCH", e[e.SECTION = 95] = "SECTION", e[e.SELECT = 96] = "SELECT", e[e.SOURCE = 97] = "SOURCE", e[e.SMALL = 98] = "SMALL", e[e.SPAN = 99] = "SPAN", e[e.STRIKE = 100] = "STRIKE", e[e.STRONG = 101] = "STRONG", e[e.STYLE = 102] = "STYLE", e[e.SUB = 103] = "SUB", e[e.SUMMARY = 104] = "SUMMARY", e[e.SUP = 105] = "SUP", e[e.TABLE = 106] = "TABLE", e[e.TBODY = 107] = "TBODY", e[e.TEMPLATE = 108] = "TEMPLATE", e[e.TEXTAREA = 109] = "TEXTAREA", e[e.TFOOT = 110] = "TFOOT", e[e.TD = 111] = "TD", e[e.TH = 112] = "TH", e[e.THEAD = 113] = "THEAD", e[e.TITLE = 114] = "TITLE", e[e.TR = 115] = "TR", e[e.TRACK = 116] = "TRACK", e[e.TT = 117] = "TT", e[e.U = 118] = "U", e[e.UL = 119] = "UL", e[e.SVG = 120] = "SVG", e[e.VAR = 121] = "VAR", e[e.WBR = 122] = "WBR", e[e.XMP = 123] = "XMP";
})(c || (c = {}));
const cf = /* @__PURE__ */ new Map([
	[k.A, c.A],
	[k.ADDRESS, c.ADDRESS],
	[k.ANNOTATION_XML, c.ANNOTATION_XML],
	[k.APPLET, c.APPLET],
	[k.AREA, c.AREA],
	[k.ARTICLE, c.ARTICLE],
	[k.ASIDE, c.ASIDE],
	[k.B, c.B],
	[k.BASE, c.BASE],
	[k.BASEFONT, c.BASEFONT],
	[k.BGSOUND, c.BGSOUND],
	[k.BIG, c.BIG],
	[k.BLOCKQUOTE, c.BLOCKQUOTE],
	[k.BODY, c.BODY],
	[k.BR, c.BR],
	[k.BUTTON, c.BUTTON],
	[k.CAPTION, c.CAPTION],
	[k.CENTER, c.CENTER],
	[k.CODE, c.CODE],
	[k.COL, c.COL],
	[k.COLGROUP, c.COLGROUP],
	[k.DD, c.DD],
	[k.DESC, c.DESC],
	[k.DETAILS, c.DETAILS],
	[k.DIALOG, c.DIALOG],
	[k.DIR, c.DIR],
	[k.DIV, c.DIV],
	[k.DL, c.DL],
	[k.DT, c.DT],
	[k.EM, c.EM],
	[k.EMBED, c.EMBED],
	[k.FIELDSET, c.FIELDSET],
	[k.FIGCAPTION, c.FIGCAPTION],
	[k.FIGURE, c.FIGURE],
	[k.FONT, c.FONT],
	[k.FOOTER, c.FOOTER],
	[k.FOREIGN_OBJECT, c.FOREIGN_OBJECT],
	[k.FORM, c.FORM],
	[k.FRAME, c.FRAME],
	[k.FRAMESET, c.FRAMESET],
	[k.H1, c.H1],
	[k.H2, c.H2],
	[k.H3, c.H3],
	[k.H4, c.H4],
	[k.H5, c.H5],
	[k.H6, c.H6],
	[k.HEAD, c.HEAD],
	[k.HEADER, c.HEADER],
	[k.HGROUP, c.HGROUP],
	[k.HR, c.HR],
	[k.HTML, c.HTML],
	[k.I, c.I],
	[k.IMG, c.IMG],
	[k.IMAGE, c.IMAGE],
	[k.INPUT, c.INPUT],
	[k.IFRAME, c.IFRAME],
	[k.KEYGEN, c.KEYGEN],
	[k.LABEL, c.LABEL],
	[k.LI, c.LI],
	[k.LINK, c.LINK],
	[k.LISTING, c.LISTING],
	[k.MAIN, c.MAIN],
	[k.MALIGNMARK, c.MALIGNMARK],
	[k.MARQUEE, c.MARQUEE],
	[k.MATH, c.MATH],
	[k.MENU, c.MENU],
	[k.META, c.META],
	[k.MGLYPH, c.MGLYPH],
	[k.MI, c.MI],
	[k.MO, c.MO],
	[k.MN, c.MN],
	[k.MS, c.MS],
	[k.MTEXT, c.MTEXT],
	[k.NAV, c.NAV],
	[k.NOBR, c.NOBR],
	[k.NOFRAMES, c.NOFRAMES],
	[k.NOEMBED, c.NOEMBED],
	[k.NOSCRIPT, c.NOSCRIPT],
	[k.OBJECT, c.OBJECT],
	[k.OL, c.OL],
	[k.OPTGROUP, c.OPTGROUP],
	[k.OPTION, c.OPTION],
	[k.P, c.P],
	[k.PARAM, c.PARAM],
	[k.PLAINTEXT, c.PLAINTEXT],
	[k.PRE, c.PRE],
	[k.RB, c.RB],
	[k.RP, c.RP],
	[k.RT, c.RT],
	[k.RTC, c.RTC],
	[k.RUBY, c.RUBY],
	[k.S, c.S],
	[k.SCRIPT, c.SCRIPT],
	[k.SEARCH, c.SEARCH],
	[k.SECTION, c.SECTION],
	[k.SELECT, c.SELECT],
	[k.SOURCE, c.SOURCE],
	[k.SMALL, c.SMALL],
	[k.SPAN, c.SPAN],
	[k.STRIKE, c.STRIKE],
	[k.STRONG, c.STRONG],
	[k.STYLE, c.STYLE],
	[k.SUB, c.SUB],
	[k.SUMMARY, c.SUMMARY],
	[k.SUP, c.SUP],
	[k.TABLE, c.TABLE],
	[k.TBODY, c.TBODY],
	[k.TEMPLATE, c.TEMPLATE],
	[k.TEXTAREA, c.TEXTAREA],
	[k.TFOOT, c.TFOOT],
	[k.TD, c.TD],
	[k.TH, c.TH],
	[k.THEAD, c.THEAD],
	[k.TITLE, c.TITLE],
	[k.TR, c.TR],
	[k.TRACK, c.TRACK],
	[k.TT, c.TT],
	[k.U, c.U],
	[k.UL, c.UL],
	[k.SVG, c.SVG],
	[k.VAR, c.VAR],
	[k.WBR, c.WBR],
	[k.XMP, c.XMP]
]);
function mn(e) {
	var t;
	return (t = cf.get(e)) !== null && t !== void 0 ? t : c.UNKNOWN;
}
const Y = c, hf = {
	[q.HTML]: /* @__PURE__ */ new Set([
		Y.ADDRESS,
		Y.APPLET,
		Y.AREA,
		Y.ARTICLE,
		Y.ASIDE,
		Y.BASE,
		Y.BASEFONT,
		Y.BGSOUND,
		Y.BLOCKQUOTE,
		Y.BODY,
		Y.BR,
		Y.BUTTON,
		Y.CAPTION,
		Y.CENTER,
		Y.COL,
		Y.COLGROUP,
		Y.DD,
		Y.DETAILS,
		Y.DIR,
		Y.DIV,
		Y.DL,
		Y.DT,
		Y.EMBED,
		Y.FIELDSET,
		Y.FIGCAPTION,
		Y.FIGURE,
		Y.FOOTER,
		Y.FORM,
		Y.FRAME,
		Y.FRAMESET,
		Y.H1,
		Y.H2,
		Y.H3,
		Y.H4,
		Y.H5,
		Y.H6,
		Y.HEAD,
		Y.HEADER,
		Y.HGROUP,
		Y.HR,
		Y.HTML,
		Y.IFRAME,
		Y.IMG,
		Y.INPUT,
		Y.LI,
		Y.LINK,
		Y.LISTING,
		Y.MAIN,
		Y.MARQUEE,
		Y.MENU,
		Y.META,
		Y.NAV,
		Y.NOEMBED,
		Y.NOFRAMES,
		Y.NOSCRIPT,
		Y.OBJECT,
		Y.OL,
		Y.P,
		Y.PARAM,
		Y.PLAINTEXT,
		Y.PRE,
		Y.SCRIPT,
		Y.SECTION,
		Y.SELECT,
		Y.SOURCE,
		Y.STYLE,
		Y.SUMMARY,
		Y.TABLE,
		Y.TBODY,
		Y.TD,
		Y.TEMPLATE,
		Y.TEXTAREA,
		Y.TFOOT,
		Y.TH,
		Y.THEAD,
		Y.TITLE,
		Y.TR,
		Y.TRACK,
		Y.UL,
		Y.WBR,
		Y.XMP
	]),
	[q.MATHML]: /* @__PURE__ */ new Set([
		Y.MI,
		Y.MO,
		Y.MN,
		Y.MS,
		Y.MTEXT,
		Y.ANNOTATION_XML
	]),
	[q.SVG]: /* @__PURE__ */ new Set([
		Y.TITLE,
		Y.FOREIGN_OBJECT,
		Y.DESC
	]),
	[q.XLINK]: /* @__PURE__ */ new Set(),
	[q.XML]: /* @__PURE__ */ new Set(),
	[q.XMLNS]: /* @__PURE__ */ new Set()
}, Ji = /* @__PURE__ */ new Set([
	Y.H1,
	Y.H2,
	Y.H3,
	Y.H4,
	Y.H5,
	Y.H6
]);
k.STYLE, k.SCRIPT, k.XMP, k.IFRAME, k.NOEMBED, k.NOFRAMES, k.PLAINTEXT;
var A;
(function(e) {
	e[e.DATA = 0] = "DATA", e[e.RCDATA = 1] = "RCDATA", e[e.RAWTEXT = 2] = "RAWTEXT", e[e.SCRIPT_DATA = 3] = "SCRIPT_DATA", e[e.PLAINTEXT = 4] = "PLAINTEXT", e[e.TAG_OPEN = 5] = "TAG_OPEN", e[e.END_TAG_OPEN = 6] = "END_TAG_OPEN", e[e.TAG_NAME = 7] = "TAG_NAME", e[e.RCDATA_LESS_THAN_SIGN = 8] = "RCDATA_LESS_THAN_SIGN", e[e.RCDATA_END_TAG_OPEN = 9] = "RCDATA_END_TAG_OPEN", e[e.RCDATA_END_TAG_NAME = 10] = "RCDATA_END_TAG_NAME", e[e.RAWTEXT_LESS_THAN_SIGN = 11] = "RAWTEXT_LESS_THAN_SIGN", e[e.RAWTEXT_END_TAG_OPEN = 12] = "RAWTEXT_END_TAG_OPEN", e[e.RAWTEXT_END_TAG_NAME = 13] = "RAWTEXT_END_TAG_NAME", e[e.SCRIPT_DATA_LESS_THAN_SIGN = 14] = "SCRIPT_DATA_LESS_THAN_SIGN", e[e.SCRIPT_DATA_END_TAG_OPEN = 15] = "SCRIPT_DATA_END_TAG_OPEN", e[e.SCRIPT_DATA_END_TAG_NAME = 16] = "SCRIPT_DATA_END_TAG_NAME", e[e.SCRIPT_DATA_ESCAPE_START = 17] = "SCRIPT_DATA_ESCAPE_START", e[e.SCRIPT_DATA_ESCAPE_START_DASH = 18] = "SCRIPT_DATA_ESCAPE_START_DASH", e[e.SCRIPT_DATA_ESCAPED = 19] = "SCRIPT_DATA_ESCAPED", e[e.SCRIPT_DATA_ESCAPED_DASH = 20] = "SCRIPT_DATA_ESCAPED_DASH", e[e.SCRIPT_DATA_ESCAPED_DASH_DASH = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START", e[e.SCRIPT_DATA_DOUBLE_ESCAPED = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END", e[e.BEFORE_ATTRIBUTE_NAME = 31] = "BEFORE_ATTRIBUTE_NAME", e[e.ATTRIBUTE_NAME = 32] = "ATTRIBUTE_NAME", e[e.AFTER_ATTRIBUTE_NAME = 33] = "AFTER_ATTRIBUTE_NAME", e[e.BEFORE_ATTRIBUTE_VALUE = 34] = "BEFORE_ATTRIBUTE_VALUE", e[e.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED", e[e.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED", e[e.ATTRIBUTE_VALUE_UNQUOTED = 37] = "ATTRIBUTE_VALUE_UNQUOTED", e[e.AFTER_ATTRIBUTE_VALUE_QUOTED = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED", e[e.SELF_CLOSING_START_TAG = 39] = "SELF_CLOSING_START_TAG", e[e.BOGUS_COMMENT = 40] = "BOGUS_COMMENT", e[e.MARKUP_DECLARATION_OPEN = 41] = "MARKUP_DECLARATION_OPEN", e[e.COMMENT_START = 42] = "COMMENT_START", e[e.COMMENT_START_DASH = 43] = "COMMENT_START_DASH", e[e.COMMENT = 44] = "COMMENT", e[e.COMMENT_LESS_THAN_SIGN = 45] = "COMMENT_LESS_THAN_SIGN", e[e.COMMENT_LESS_THAN_SIGN_BANG = 46] = "COMMENT_LESS_THAN_SIGN_BANG", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH", e[e.COMMENT_END_DASH = 49] = "COMMENT_END_DASH", e[e.COMMENT_END = 50] = "COMMENT_END", e[e.COMMENT_END_BANG = 51] = "COMMENT_END_BANG", e[e.DOCTYPE = 52] = "DOCTYPE", e[e.BEFORE_DOCTYPE_NAME = 53] = "BEFORE_DOCTYPE_NAME", e[e.DOCTYPE_NAME = 54] = "DOCTYPE_NAME", e[e.AFTER_DOCTYPE_NAME = 55] = "AFTER_DOCTYPE_NAME", e[e.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD", e[e.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER", e[e.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER", e[e.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS", e[e.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD", e[e.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER", e[e.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER", e[e.BOGUS_DOCTYPE = 67] = "BOGUS_DOCTYPE", e[e.CDATA_SECTION = 68] = "CDATA_SECTION", e[e.CDATA_SECTION_BRACKET = 69] = "CDATA_SECTION_BRACKET", e[e.CDATA_SECTION_END = 70] = "CDATA_SECTION_END", e[e.CHARACTER_REFERENCE = 71] = "CHARACTER_REFERENCE", e[e.AMBIGUOUS_AMPERSAND = 72] = "AMBIGUOUS_AMPERSAND";
})(A || (A = {}));
const me = {
	DATA: A.DATA,
	RCDATA: A.RCDATA,
	RAWTEXT: A.RAWTEXT,
	SCRIPT_DATA: A.SCRIPT_DATA,
	PLAINTEXT: A.PLAINTEXT,
	CDATA_SECTION: A.CDATA_SECTION
};
function Ef(e) {
	return e >= T.DIGIT_0 && e <= T.DIGIT_9;
}
function Ln(e) {
	return e >= T.LATIN_CAPITAL_A && e <= T.LATIN_CAPITAL_Z;
}
function ff(e) {
	return e >= T.LATIN_SMALL_A && e <= T.LATIN_SMALL_Z;
}
function Tt(e) {
	return ff(e) || Ln(e);
}
function ya(e) {
	return Tt(e) || Ef(e);
}
function or(e) {
	return e + 32;
}
function vu(e) {
	return e === T.SPACE || e === T.LINE_FEED || e === T.TABULATION || e === T.FORM_FEED;
}
function La(e) {
	return vu(e) || e === T.SOLIDUS || e === T.GREATER_THAN_SIGN;
}
function df(e) {
	return e === T.NULL ? w.nullCharacterReference : e > 1114111 ? w.characterReferenceOutsideUnicodeRange : Pu(e) ? w.surrogateCharacterReference : xu(e) ? w.noncharacterCharacterReference : wu(e) || e === T.CARRIAGE_RETURN ? w.controlCharacterReference : null;
}
var mf = class {
	constructor(e, t) {
		this.options = e, this.handler = t, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = A.DATA, this.returnState = A.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
			name: "",
			value: ""
		}, this.preprocessor = new ZE(t), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new uf(ef, (n, r) => {
			this.preprocessor.pos = this.entityStartPos + r - 1, this._flushCodePointConsumedAsCharacterReference(n);
		}, t.onParseError ? {
			missingSemicolonAfterCharacterReference: () => {
				this._err(w.missingSemicolonAfterCharacterReference, 1);
			},
			absenceOfDigitsInNumericCharacterReference: (n) => {
				this._err(w.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + n);
			},
			validateNumericCharacterReference: (n) => {
				const r = df(n);
				r && this._err(r, 1);
			}
		} : void 0);
	}
	_err(e, t = 0) {
		var n, r;
		(r = (n = this.handler).onParseError) === null || r === void 0 || r.call(n, this.preprocessor.getError(e, t));
	}
	getCurrentLocation(e) {
		return this.options.sourceCodeLocationInfo ? {
			startLine: this.preprocessor.line,
			startCol: this.preprocessor.col - e,
			startOffset: this.preprocessor.offset - e,
			endLine: -1,
			endCol: -1,
			endOffset: -1
		} : null;
	}
	_runParsingLoop() {
		if (!this.inLoop) {
			for (this.inLoop = !0; this.active && !this.paused;) {
				this.consumedAfterSnapshot = 0;
				const e = this._consume();
				this._ensureHibernation() || this._callState(e);
			}
			this.inLoop = !1;
		}
	}
	pause() {
		this.paused = !0;
	}
	resume(e) {
		if (!this.paused) throw new Error("Parser was already resumed");
		this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || e?.());
	}
	write(e, t, n) {
		this.active = !0, this.preprocessor.write(e, t), this._runParsingLoop(), this.paused || n?.();
	}
	insertHtmlAtCurrentPos(e) {
		this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(e), this._runParsingLoop();
	}
	_ensureHibernation() {
		return this.preprocessor.endOfChunkHit ? (this.preprocessor.retreat(this.consumedAfterSnapshot), this.consumedAfterSnapshot = 0, this.active = !1, !0) : !1;
	}
	_consume() {
		return this.consumedAfterSnapshot++, this.preprocessor.advance();
	}
	_advanceBy(e) {
		this.consumedAfterSnapshot += e;
		for (let t = 0; t < e; t++) this.preprocessor.advance();
	}
	_consumeSequenceIfMatch(e, t) {
		return this.preprocessor.startsWith(e, t) ? (this._advanceBy(e.length - 1), !0) : !1;
	}
	_createStartTagToken() {
		this.currentToken = {
			type: re.START_TAG,
			tagName: "",
			tagID: c.UNKNOWN,
			selfClosing: !1,
			ackSelfClosing: !1,
			attrs: [],
			location: this.getCurrentLocation(1)
		};
	}
	_createEndTagToken() {
		this.currentToken = {
			type: re.END_TAG,
			tagName: "",
			tagID: c.UNKNOWN,
			selfClosing: !1,
			ackSelfClosing: !1,
			attrs: [],
			location: this.getCurrentLocation(2)
		};
	}
	_createCommentToken(e) {
		this.currentToken = {
			type: re.COMMENT,
			data: "",
			location: this.getCurrentLocation(e)
		};
	}
	_createDoctypeToken(e) {
		this.currentToken = {
			type: re.DOCTYPE,
			name: e,
			forceQuirks: !1,
			publicId: null,
			systemId: null,
			location: this.currentLocation
		};
	}
	_createCharacterToken(e, t) {
		this.currentCharacterToken = {
			type: e,
			chars: t,
			location: this.currentLocation
		};
	}
	_createAttr(e) {
		this.currentAttr = {
			name: e,
			value: ""
		}, this.currentLocation = this.getCurrentLocation(0);
	}
	_leaveAttrName() {
		var e, t;
		const n = this.currentToken;
		if (Mu(n, this.currentAttr.name) === null) {
			if (n.attrs.push(this.currentAttr), n.location && this.currentLocation) {
				const r = (e = (t = n.location).attrs) !== null && e !== void 0 ? e : t.attrs = Object.create(null);
				r[this.currentAttr.name] = this.currentLocation, this._leaveAttrValue();
			}
		} else this._err(w.duplicateAttribute);
	}
	_leaveAttrValue() {
		this.currentLocation && (this.currentLocation.endLine = this.preprocessor.line, this.currentLocation.endCol = this.preprocessor.col, this.currentLocation.endOffset = this.preprocessor.offset);
	}
	prepareToken(e) {
		this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
	}
	emitCurrentTagToken() {
		const e = this.currentToken;
		this.prepareToken(e), e.tagID = mn(e.tagName), e.type === re.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(w.endTagWithAttributes), e.selfClosing && this._err(w.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk();
	}
	emitCurrentComment(e) {
		this.prepareToken(e), this.handler.onComment(e), this.preprocessor.dropParsedChunk();
	}
	emitCurrentDoctype(e) {
		this.prepareToken(e), this.handler.onDoctype(e), this.preprocessor.dropParsedChunk();
	}
	_emitCurrentCharacterToken(e) {
		if (this.currentCharacterToken) {
			switch (e && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e.startLine, this.currentCharacterToken.location.endCol = e.startCol, this.currentCharacterToken.location.endOffset = e.startOffset), this.currentCharacterToken.type) {
				case re.CHARACTER:
					this.handler.onCharacter(this.currentCharacterToken);
					break;
				case re.NULL_CHARACTER:
					this.handler.onNullCharacter(this.currentCharacterToken);
					break;
				case re.WHITESPACE_CHARACTER: this.handler.onWhitespaceCharacter(this.currentCharacterToken);
			}
			this.currentCharacterToken = null;
		}
	}
	_emitEOFToken() {
		const e = this.getCurrentLocation(0);
		e && (e.endLine = e.startLine, e.endCol = e.startCol, e.endOffset = e.startOffset), this._emitCurrentCharacterToken(e), this.handler.onEof({
			type: re.EOF,
			location: e
		}), this.active = !1;
	}
	_appendCharToCurrentCharacterToken(e, t) {
		if (this.currentCharacterToken) if (this.currentCharacterToken.type === e) {
			this.currentCharacterToken.chars += t;
			return;
		} else this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
		this._createCharacterToken(e, t);
	}
	_emitCodePoint(e) {
		const t = vu(e) ? re.WHITESPACE_CHARACTER : e === T.NULL ? re.NULL_CHARACTER : re.CHARACTER;
		this._appendCharToCurrentCharacterToken(t, String.fromCodePoint(e));
	}
	_emitChars(e) {
		this._appendCharToCurrentCharacterToken(re.CHARACTER, e);
	}
	_startCharacterReference() {
		this.returnState = this.state, this.state = A.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? ct.Attribute : ct.Legacy);
	}
	_isCharacterReferenceInAttribute() {
		return this.returnState === A.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === A.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === A.ATTRIBUTE_VALUE_UNQUOTED;
	}
	_flushCodePointConsumedAsCharacterReference(e) {
		this._isCharacterReferenceInAttribute() ? this.currentAttr.value += String.fromCodePoint(e) : this._emitCodePoint(e);
	}
	_callState(e) {
		switch (this.state) {
			case A.DATA:
				this._stateData(e);
				break;
			case A.RCDATA:
				this._stateRcdata(e);
				break;
			case A.RAWTEXT:
				this._stateRawtext(e);
				break;
			case A.SCRIPT_DATA:
				this._stateScriptData(e);
				break;
			case A.PLAINTEXT:
				this._statePlaintext(e);
				break;
			case A.TAG_OPEN:
				this._stateTagOpen(e);
				break;
			case A.END_TAG_OPEN:
				this._stateEndTagOpen(e);
				break;
			case A.TAG_NAME:
				this._stateTagName(e);
				break;
			case A.RCDATA_LESS_THAN_SIGN:
				this._stateRcdataLessThanSign(e);
				break;
			case A.RCDATA_END_TAG_OPEN:
				this._stateRcdataEndTagOpen(e);
				break;
			case A.RCDATA_END_TAG_NAME:
				this._stateRcdataEndTagName(e);
				break;
			case A.RAWTEXT_LESS_THAN_SIGN:
				this._stateRawtextLessThanSign(e);
				break;
			case A.RAWTEXT_END_TAG_OPEN:
				this._stateRawtextEndTagOpen(e);
				break;
			case A.RAWTEXT_END_TAG_NAME:
				this._stateRawtextEndTagName(e);
				break;
			case A.SCRIPT_DATA_LESS_THAN_SIGN:
				this._stateScriptDataLessThanSign(e);
				break;
			case A.SCRIPT_DATA_END_TAG_OPEN:
				this._stateScriptDataEndTagOpen(e);
				break;
			case A.SCRIPT_DATA_END_TAG_NAME:
				this._stateScriptDataEndTagName(e);
				break;
			case A.SCRIPT_DATA_ESCAPE_START:
				this._stateScriptDataEscapeStart(e);
				break;
			case A.SCRIPT_DATA_ESCAPE_START_DASH:
				this._stateScriptDataEscapeStartDash(e);
				break;
			case A.SCRIPT_DATA_ESCAPED:
				this._stateScriptDataEscaped(e);
				break;
			case A.SCRIPT_DATA_ESCAPED_DASH:
				this._stateScriptDataEscapedDash(e);
				break;
			case A.SCRIPT_DATA_ESCAPED_DASH_DASH:
				this._stateScriptDataEscapedDashDash(e);
				break;
			case A.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
				this._stateScriptDataEscapedLessThanSign(e);
				break;
			case A.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
				this._stateScriptDataEscapedEndTagOpen(e);
				break;
			case A.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
				this._stateScriptDataEscapedEndTagName(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPE_START:
				this._stateScriptDataDoubleEscapeStart(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPED:
				this._stateScriptDataDoubleEscaped(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
				this._stateScriptDataDoubleEscapedDash(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
				this._stateScriptDataDoubleEscapedDashDash(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
				this._stateScriptDataDoubleEscapedLessThanSign(e);
				break;
			case A.SCRIPT_DATA_DOUBLE_ESCAPE_END:
				this._stateScriptDataDoubleEscapeEnd(e);
				break;
			case A.BEFORE_ATTRIBUTE_NAME:
				this._stateBeforeAttributeName(e);
				break;
			case A.ATTRIBUTE_NAME:
				this._stateAttributeName(e);
				break;
			case A.AFTER_ATTRIBUTE_NAME:
				this._stateAfterAttributeName(e);
				break;
			case A.BEFORE_ATTRIBUTE_VALUE:
				this._stateBeforeAttributeValue(e);
				break;
			case A.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
				this._stateAttributeValueDoubleQuoted(e);
				break;
			case A.ATTRIBUTE_VALUE_SINGLE_QUOTED:
				this._stateAttributeValueSingleQuoted(e);
				break;
			case A.ATTRIBUTE_VALUE_UNQUOTED:
				this._stateAttributeValueUnquoted(e);
				break;
			case A.AFTER_ATTRIBUTE_VALUE_QUOTED:
				this._stateAfterAttributeValueQuoted(e);
				break;
			case A.SELF_CLOSING_START_TAG:
				this._stateSelfClosingStartTag(e);
				break;
			case A.BOGUS_COMMENT:
				this._stateBogusComment(e);
				break;
			case A.MARKUP_DECLARATION_OPEN:
				this._stateMarkupDeclarationOpen(e);
				break;
			case A.COMMENT_START:
				this._stateCommentStart(e);
				break;
			case A.COMMENT_START_DASH:
				this._stateCommentStartDash(e);
				break;
			case A.COMMENT:
				this._stateComment(e);
				break;
			case A.COMMENT_LESS_THAN_SIGN:
				this._stateCommentLessThanSign(e);
				break;
			case A.COMMENT_LESS_THAN_SIGN_BANG:
				this._stateCommentLessThanSignBang(e);
				break;
			case A.COMMENT_LESS_THAN_SIGN_BANG_DASH:
				this._stateCommentLessThanSignBangDash(e);
				break;
			case A.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
				this._stateCommentLessThanSignBangDashDash(e);
				break;
			case A.COMMENT_END_DASH:
				this._stateCommentEndDash(e);
				break;
			case A.COMMENT_END:
				this._stateCommentEnd(e);
				break;
			case A.COMMENT_END_BANG:
				this._stateCommentEndBang(e);
				break;
			case A.DOCTYPE:
				this._stateDoctype(e);
				break;
			case A.BEFORE_DOCTYPE_NAME:
				this._stateBeforeDoctypeName(e);
				break;
			case A.DOCTYPE_NAME:
				this._stateDoctypeName(e);
				break;
			case A.AFTER_DOCTYPE_NAME:
				this._stateAfterDoctypeName(e);
				break;
			case A.AFTER_DOCTYPE_PUBLIC_KEYWORD:
				this._stateAfterDoctypePublicKeyword(e);
				break;
			case A.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
				this._stateBeforeDoctypePublicIdentifier(e);
				break;
			case A.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
				this._stateDoctypePublicIdentifierDoubleQuoted(e);
				break;
			case A.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
				this._stateDoctypePublicIdentifierSingleQuoted(e);
				break;
			case A.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
				this._stateAfterDoctypePublicIdentifier(e);
				break;
			case A.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
				this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
				break;
			case A.AFTER_DOCTYPE_SYSTEM_KEYWORD:
				this._stateAfterDoctypeSystemKeyword(e);
				break;
			case A.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
				this._stateBeforeDoctypeSystemIdentifier(e);
				break;
			case A.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
				this._stateDoctypeSystemIdentifierDoubleQuoted(e);
				break;
			case A.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
				this._stateDoctypeSystemIdentifierSingleQuoted(e);
				break;
			case A.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
				this._stateAfterDoctypeSystemIdentifier(e);
				break;
			case A.BOGUS_DOCTYPE:
				this._stateBogusDoctype(e);
				break;
			case A.CDATA_SECTION:
				this._stateCdataSection(e);
				break;
			case A.CDATA_SECTION_BRACKET:
				this._stateCdataSectionBracket(e);
				break;
			case A.CDATA_SECTION_END:
				this._stateCdataSectionEnd(e);
				break;
			case A.CHARACTER_REFERENCE:
				this._stateCharacterReference();
				break;
			case A.AMBIGUOUS_AMPERSAND:
				this._stateAmbiguousAmpersand(e);
				break;
			default: throw new Error("Unknown state");
		}
	}
	_stateData(e) {
		switch (e) {
			case T.LESS_THAN_SIGN:
				this.state = A.TAG_OPEN;
				break;
			case T.AMPERSAND:
				this._startCharacterReference();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitCodePoint(e);
				break;
			case T.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateRcdata(e) {
		switch (e) {
			case T.AMPERSAND:
				this._startCharacterReference();
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.RCDATA_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateRawtext(e) {
		switch (e) {
			case T.LESS_THAN_SIGN:
				this.state = A.RAWTEXT_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptData(e) {
		switch (e) {
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_statePlaintext(e) {
		switch (e) {
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateTagOpen(e) {
		if (Tt(e)) this._createStartTagToken(), this.state = A.TAG_NAME, this._stateTagName(e);
		else switch (e) {
			case T.EXCLAMATION_MARK:
				this.state = A.MARKUP_DECLARATION_OPEN;
				break;
			case T.SOLIDUS:
				this.state = A.END_TAG_OPEN;
				break;
			case T.QUESTION_MARK:
				this._err(w.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = A.BOGUS_COMMENT, this._stateBogusComment(e);
				break;
			case T.EOF:
				this._err(w.eofBeforeTagName), this._emitChars("<"), this._emitEOFToken();
				break;
			default: this._err(w.invalidFirstCharacterOfTagName), this._emitChars("<"), this.state = A.DATA, this._stateData(e);
		}
	}
	_stateEndTagOpen(e) {
		if (Tt(e)) this._createEndTagToken(), this.state = A.TAG_NAME, this._stateTagName(e);
		else switch (e) {
			case T.GREATER_THAN_SIGN:
				this._err(w.missingEndTagName), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofBeforeTagName), this._emitChars("</"), this._emitEOFToken();
				break;
			default: this._err(w.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = A.BOGUS_COMMENT, this._stateBogusComment(e);
		}
	}
	_stateTagName(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.BEFORE_ATTRIBUTE_NAME;
				break;
			case T.SOLIDUS:
				this.state = A.SELF_CLOSING_START_TAG;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentTagToken();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.tagName += "�";
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: t.tagName += String.fromCodePoint(Ln(e) ? or(e) : e);
		}
	}
	_stateRcdataLessThanSign(e) {
		e === T.SOLIDUS ? this.state = A.RCDATA_END_TAG_OPEN : (this._emitChars("<"), this.state = A.RCDATA, this._stateRcdata(e));
	}
	_stateRcdataEndTagOpen(e) {
		Tt(e) ? (this.state = A.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</"), this.state = A.RCDATA, this._stateRcdata(e));
	}
	handleSpecialEndTag(e) {
		if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
		this._createEndTagToken();
		const t = this.currentToken;
		switch (t.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: return this._advanceBy(this.lastStartTagName.length), this.state = A.BEFORE_ATTRIBUTE_NAME, !1;
			case T.SOLIDUS: return this._advanceBy(this.lastStartTagName.length), this.state = A.SELF_CLOSING_START_TAG, !1;
			case T.GREATER_THAN_SIGN: return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = A.DATA, !1;
			default: return !this._ensureHibernation();
		}
	}
	_stateRcdataEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = A.RCDATA, this._stateRcdata(e));
	}
	_stateRawtextLessThanSign(e) {
		e === T.SOLIDUS ? this.state = A.RAWTEXT_END_TAG_OPEN : (this._emitChars("<"), this.state = A.RAWTEXT, this._stateRawtext(e));
	}
	_stateRawtextEndTagOpen(e) {
		Tt(e) ? (this.state = A.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</"), this.state = A.RAWTEXT, this._stateRawtext(e));
	}
	_stateRawtextEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = A.RAWTEXT, this._stateRawtext(e));
	}
	_stateScriptDataLessThanSign(e) {
		switch (e) {
			case T.SOLIDUS:
				this.state = A.SCRIPT_DATA_END_TAG_OPEN;
				break;
			case T.EXCLAMATION_MARK:
				this.state = A.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
				break;
			default: this._emitChars("<"), this.state = A.SCRIPT_DATA, this._stateScriptData(e);
		}
	}
	_stateScriptDataEndTagOpen(e) {
		Tt(e) ? (this.state = A.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</"), this.state = A.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = A.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscapeStart(e) {
		e === T.HYPHEN_MINUS ? (this.state = A.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = A.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscapeStartDash(e) {
		e === T.HYPHEN_MINUS ? (this.state = A.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = A.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscaped(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedDash(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.state = A.SCRIPT_DATA_ESCAPED, this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = A.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedDashDash(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.SCRIPT_DATA, this._emitChars(">");
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.state = A.SCRIPT_DATA_ESCAPED, this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = A.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedLessThanSign(e) {
		e === T.SOLIDUS ? this.state = A.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : Tt(e) ? (this._emitChars("<"), this.state = A.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<"), this.state = A.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataEscapedEndTagOpen(e) {
		Tt(e) ? (this.state = A.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</"), this.state = A.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataEscapedEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</"), this.state = A.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataDoubleEscapeStart(e) {
		if (this.preprocessor.startsWith(ye.SCRIPT, !1) && La(this.preprocessor.peek(ye.SCRIPT.length))) {
			this._emitCodePoint(e);
			for (let t = 0; t < ye.SCRIPT.length; t++) this._emitCodePoint(this._consume());
			this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED;
		} else this._ensureHibernation() || (this.state = A.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataDoubleEscaped(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedDash(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedDashDash(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this._emitChars("-");
				break;
			case T.LESS_THAN_SIGN:
				this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.SCRIPT_DATA, this._emitChars(">");
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
				break;
			case T.EOF:
				this._err(w.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedLessThanSign(e) {
		e === T.SOLIDUS ? (this.state = A.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
	}
	_stateScriptDataDoubleEscapeEnd(e) {
		if (this.preprocessor.startsWith(ye.SCRIPT, !1) && La(this.preprocessor.peek(ye.SCRIPT.length))) {
			this._emitCodePoint(e);
			for (let t = 0; t < ye.SCRIPT.length; t++) this._emitCodePoint(this._consume());
			this.state = A.SCRIPT_DATA_ESCAPED;
		} else this._ensureHibernation() || (this.state = A.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
	}
	_stateBeforeAttributeName(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.SOLIDUS:
			case T.GREATER_THAN_SIGN:
			case T.EOF:
				this.state = A.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
				break;
			case T.EQUALS_SIGN:
				this._err(w.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = A.ATTRIBUTE_NAME;
				break;
			default: this._createAttr(""), this.state = A.ATTRIBUTE_NAME, this._stateAttributeName(e);
		}
	}
	_stateAttributeName(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
			case T.SOLIDUS:
			case T.GREATER_THAN_SIGN:
			case T.EOF:
				this._leaveAttrName(), this.state = A.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
				break;
			case T.EQUALS_SIGN:
				this._leaveAttrName(), this.state = A.BEFORE_ATTRIBUTE_VALUE;
				break;
			case T.QUOTATION_MARK:
			case T.APOSTROPHE:
			case T.LESS_THAN_SIGN:
				this._err(w.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.currentAttr.name += "�";
				break;
			default: this.currentAttr.name += String.fromCodePoint(Ln(e) ? or(e) : e);
		}
	}
	_stateAfterAttributeName(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.SOLIDUS:
				this.state = A.SELF_CLOSING_START_TAG;
				break;
			case T.EQUALS_SIGN:
				this.state = A.BEFORE_ATTRIBUTE_VALUE;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentTagToken();
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this._createAttr(""), this.state = A.ATTRIBUTE_NAME, this._stateAttributeName(e);
		}
	}
	_stateBeforeAttributeValue(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.QUOTATION_MARK:
				this.state = A.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				this.state = A.ATTRIBUTE_VALUE_SINGLE_QUOTED;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.missingAttributeValue), this.state = A.DATA, this.emitCurrentTagToken();
				break;
			default: this.state = A.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e);
		}
	}
	_stateAttributeValueDoubleQuoted(e) {
		switch (e) {
			case T.QUOTATION_MARK:
				this.state = A.AFTER_ATTRIBUTE_VALUE_QUOTED;
				break;
			case T.AMPERSAND:
				this._startCharacterReference();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.currentAttr.value += "�";
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this.currentAttr.value += String.fromCodePoint(e);
		}
	}
	_stateAttributeValueSingleQuoted(e) {
		switch (e) {
			case T.APOSTROPHE:
				this.state = A.AFTER_ATTRIBUTE_VALUE_QUOTED;
				break;
			case T.AMPERSAND:
				this._startCharacterReference();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.currentAttr.value += "�";
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this.currentAttr.value += String.fromCodePoint(e);
		}
	}
	_stateAttributeValueUnquoted(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this._leaveAttrValue(), this.state = A.BEFORE_ATTRIBUTE_NAME;
				break;
			case T.AMPERSAND:
				this._startCharacterReference();
				break;
			case T.GREATER_THAN_SIGN:
				this._leaveAttrValue(), this.state = A.DATA, this.emitCurrentTagToken();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this.currentAttr.value += "�";
				break;
			case T.QUOTATION_MARK:
			case T.APOSTROPHE:
			case T.LESS_THAN_SIGN:
			case T.EQUALS_SIGN:
			case T.GRAVE_ACCENT:
				this._err(w.unexpectedCharacterInUnquotedAttributeValue), this.currentAttr.value += String.fromCodePoint(e);
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this.currentAttr.value += String.fromCodePoint(e);
		}
	}
	_stateAfterAttributeValueQuoted(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this._leaveAttrValue(), this.state = A.BEFORE_ATTRIBUTE_NAME;
				break;
			case T.SOLIDUS:
				this._leaveAttrValue(), this.state = A.SELF_CLOSING_START_TAG;
				break;
			case T.GREATER_THAN_SIGN:
				this._leaveAttrValue(), this.state = A.DATA, this.emitCurrentTagToken();
				break;
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this._err(w.missingWhitespaceBetweenAttributes), this.state = A.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
		}
	}
	_stateSelfClosingStartTag(e) {
		switch (e) {
			case T.GREATER_THAN_SIGN: {
				const t = this.currentToken;
				t.selfClosing = !0, this.state = A.DATA, this.emitCurrentTagToken();
				break;
			}
			case T.EOF:
				this._err(w.eofInTag), this._emitEOFToken();
				break;
			default: this._err(w.unexpectedSolidusInTag), this.state = A.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
		}
	}
	_stateBogusComment(e) {
		const t = this.currentToken;
		switch (e) {
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentComment(t);
				break;
			case T.EOF:
				this.emitCurrentComment(t), this._emitEOFToken();
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.data += "�";
				break;
			default: t.data += String.fromCodePoint(e);
		}
	}
	_stateMarkupDeclarationOpen(e) {
		this._consumeSequenceIfMatch(ye.DASH_DASH, !0) ? (this._createCommentToken(ye.DASH_DASH.length + 1), this.state = A.COMMENT_START) : this._consumeSequenceIfMatch(ye.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(ye.DOCTYPE.length + 1), this.state = A.DOCTYPE) : this._consumeSequenceIfMatch(ye.CDATA_START, !0) ? this.inForeignNode ? this.state = A.CDATA_SECTION : (this._err(w.cdataInHtmlContent), this._createCommentToken(ye.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = A.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(w.incorrectlyOpenedComment), this._createCommentToken(2), this.state = A.BOGUS_COMMENT, this._stateBogusComment(e));
	}
	_stateCommentStart(e) {
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.COMMENT_START_DASH;
				break;
			case T.GREATER_THAN_SIGN: {
				this._err(w.abruptClosingOfEmptyComment), this.state = A.DATA;
				const t = this.currentToken;
				this.emitCurrentComment(t);
				break;
			}
			default: this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentStartDash(e) {
		const t = this.currentToken;
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.COMMENT_END;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.abruptClosingOfEmptyComment), this.state = A.DATA, this.emitCurrentComment(t);
				break;
			case T.EOF:
				this._err(w.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: t.data += "-", this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateComment(e) {
		const t = this.currentToken;
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.COMMENT_END_DASH;
				break;
			case T.LESS_THAN_SIGN:
				t.data += "<", this.state = A.COMMENT_LESS_THAN_SIGN;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.data += "�";
				break;
			case T.EOF:
				this._err(w.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: t.data += String.fromCodePoint(e);
		}
	}
	_stateCommentLessThanSign(e) {
		const t = this.currentToken;
		switch (e) {
			case T.EXCLAMATION_MARK:
				t.data += "!", this.state = A.COMMENT_LESS_THAN_SIGN_BANG;
				break;
			case T.LESS_THAN_SIGN:
				t.data += "<";
				break;
			default: this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentLessThanSignBang(e) {
		e === T.HYPHEN_MINUS ? this.state = A.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = A.COMMENT, this._stateComment(e));
	}
	_stateCommentLessThanSignBangDash(e) {
		e === T.HYPHEN_MINUS ? this.state = A.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = A.COMMENT_END_DASH, this._stateCommentEndDash(e));
	}
	_stateCommentLessThanSignBangDashDash(e) {
		e !== T.GREATER_THAN_SIGN && e !== T.EOF && this._err(w.nestedComment), this.state = A.COMMENT_END, this._stateCommentEnd(e);
	}
	_stateCommentEndDash(e) {
		const t = this.currentToken;
		switch (e) {
			case T.HYPHEN_MINUS:
				this.state = A.COMMENT_END;
				break;
			case T.EOF:
				this._err(w.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: t.data += "-", this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentEnd(e) {
		const t = this.currentToken;
		switch (e) {
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentComment(t);
				break;
			case T.EXCLAMATION_MARK:
				this.state = A.COMMENT_END_BANG;
				break;
			case T.HYPHEN_MINUS:
				t.data += "-";
				break;
			case T.EOF:
				this._err(w.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: t.data += "--", this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentEndBang(e) {
		const t = this.currentToken;
		switch (e) {
			case T.HYPHEN_MINUS:
				t.data += "--!", this.state = A.COMMENT_END_DASH;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.incorrectlyClosedComment), this.state = A.DATA, this.emitCurrentComment(t);
				break;
			case T.EOF:
				this._err(w.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: t.data += "--!", this.state = A.COMMENT, this._stateComment(e);
		}
	}
	_stateDoctype(e) {
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.BEFORE_DOCTYPE_NAME;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
				break;
			case T.EOF: {
				this._err(w.eofInDoctype), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			}
			default: this._err(w.missingWhitespaceBeforeDoctypeName), this.state = A.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
		}
	}
	_stateBeforeDoctypeName(e) {
		if (Ln(e)) this._createDoctypeToken(String.fromCharCode(or(e))), this.state = A.DOCTYPE_NAME;
		else switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), this._createDoctypeToken("�"), this.state = A.DOCTYPE_NAME;
				break;
			case T.GREATER_THAN_SIGN: {
				this._err(w.missingDoctypeName), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			}
			case T.EOF: {
				this._err(w.eofInDoctype), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			}
			default: this._createDoctypeToken(String.fromCodePoint(e)), this.state = A.DOCTYPE_NAME;
		}
	}
	_stateDoctypeName(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.AFTER_DOCTYPE_NAME;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.name += "�";
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.name += String.fromCodePoint(Ln(e) ? or(e) : e);
		}
	}
	_stateAfterDoctypeName(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._consumeSequenceIfMatch(ye.PUBLIC, !1) ? this.state = A.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(ye.SYSTEM, !1) ? this.state = A.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(w.invalidCharacterSequenceAfterDoctypeName), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e));
		}
	}
	_stateAfterDoctypePublicKeyword(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case T.QUOTATION_MARK:
				this._err(w.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = A.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				this._err(w.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = A.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBeforeDoctypePublicIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.QUOTATION_MARK:
				t.publicId = "", this.state = A.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				t.publicId = "", this.state = A.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateDoctypePublicIdentifierDoubleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case T.QUOTATION_MARK:
				this.state = A.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.publicId += "�";
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.publicId += String.fromCodePoint(e);
		}
	}
	_stateDoctypePublicIdentifierSingleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case T.APOSTROPHE:
				this.state = A.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.publicId += "�";
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.publicId += String.fromCodePoint(e);
		}
	}
	_stateAfterDoctypePublicIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
				break;
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.QUOTATION_MARK:
				this._err(w.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				this._err(w.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBetweenDoctypePublicAndSystemIdentifiers(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.QUOTATION_MARK:
				t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateAfterDoctypeSystemKeyword(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED:
				this.state = A.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case T.QUOTATION_MARK:
				this._err(w.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				this._err(w.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBeforeDoctypeSystemIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.QUOTATION_MARK:
				t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case T.APOSTROPHE:
				t.systemId = "", this.state = A.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.DATA, this.emitCurrentDoctype(t);
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateDoctypeSystemIdentifierDoubleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case T.QUOTATION_MARK:
				this.state = A.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.systemId += "�";
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.systemId += String.fromCodePoint(e);
		}
	}
	_stateDoctypeSystemIdentifierSingleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case T.APOSTROPHE:
				this.state = A.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter), t.systemId += "�";
				break;
			case T.GREATER_THAN_SIGN:
				this._err(w.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.systemId += String.fromCodePoint(e);
		}
	}
	_stateAfterDoctypeSystemIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case T.SPACE:
			case T.LINE_FEED:
			case T.TABULATION:
			case T.FORM_FEED: break;
			case T.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.EOF:
				this._err(w.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(w.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = A.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBogusDoctype(e) {
		const t = this.currentToken;
		switch (e) {
			case T.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = A.DATA;
				break;
			case T.NULL:
				this._err(w.unexpectedNullCharacter);
				break;
			case T.EOF: this.emitCurrentDoctype(t), this._emitEOFToken();
		}
	}
	_stateCdataSection(e) {
		switch (e) {
			case T.RIGHT_SQUARE_BRACKET:
				this.state = A.CDATA_SECTION_BRACKET;
				break;
			case T.EOF:
				this._err(w.eofInCdata), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateCdataSectionBracket(e) {
		e === T.RIGHT_SQUARE_BRACKET ? this.state = A.CDATA_SECTION_END : (this._emitChars("]"), this.state = A.CDATA_SECTION, this._stateCdataSection(e));
	}
	_stateCdataSectionEnd(e) {
		switch (e) {
			case T.GREATER_THAN_SIGN:
				this.state = A.DATA;
				break;
			case T.RIGHT_SQUARE_BRACKET:
				this._emitChars("]");
				break;
			default: this._emitChars("]]"), this.state = A.CDATA_SECTION, this._stateCdataSection(e);
		}
	}
	_stateCharacterReference() {
		let e = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
		if (e < 0) if (this.preprocessor.lastChunkWritten) e = this.entityDecoder.end();
		else {
			this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
			return;
		}
		e === 0 ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference(T.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && ya(this.preprocessor.peek(1)) ? A.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState;
	}
	_stateAmbiguousAmpersand(e) {
		ya(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === T.SEMICOLON && this._err(w.unknownNamedCharacterReference), this.state = this.returnState, this._callState(e));
	}
};
const Uu = /* @__PURE__ */ new Set([
	c.DD,
	c.DT,
	c.LI,
	c.OPTGROUP,
	c.OPTION,
	c.P,
	c.RB,
	c.RP,
	c.RT,
	c.RTC
]), Oa = /* @__PURE__ */ new Set([
	...Uu,
	c.CAPTION,
	c.COLGROUP,
	c.TBODY,
	c.TD,
	c.TFOOT,
	c.TH,
	c.THEAD,
	c.TR
]), Fr = /* @__PURE__ */ new Set([
	c.APPLET,
	c.CAPTION,
	c.HTML,
	c.MARQUEE,
	c.OBJECT,
	c.TABLE,
	c.TD,
	c.TEMPLATE,
	c.TH
]), pf = /* @__PURE__ */ new Set([
	...Fr,
	c.OL,
	c.UL
]), Tf = /* @__PURE__ */ new Set([...Fr, c.BUTTON]), ka = /* @__PURE__ */ new Set([
	c.ANNOTATION_XML,
	c.MI,
	c.MN,
	c.MO,
	c.MS,
	c.MTEXT
]), Ra = /* @__PURE__ */ new Set([
	c.DESC,
	c.FOREIGN_OBJECT,
	c.TITLE
]), gf = /* @__PURE__ */ new Set([
	c.TR,
	c.TEMPLATE,
	c.HTML
]), Df = /* @__PURE__ */ new Set([
	c.TBODY,
	c.TFOOT,
	c.THEAD,
	c.TEMPLATE,
	c.HTML
]), Af = /* @__PURE__ */ new Set([
	c.TABLE,
	c.TEMPLATE,
	c.HTML
]), Cf = /* @__PURE__ */ new Set([c.TD, c.TH]);
var _f = class {
	get currentTmplContentOrNode() {
		return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
	}
	constructor(e, t, n) {
		this.treeAdapter = t, this.handler = n, this.items = [], this.tagIDs = [], this.stackTop = -1, this.tmplCount = 0, this.currentTagId = c.UNKNOWN, this.current = e;
	}
	_indexOf(e) {
		return this.items.lastIndexOf(e, this.stackTop);
	}
	_isInTemplate() {
		return this.currentTagId === c.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === q.HTML;
	}
	_updateCurrentElement() {
		this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
	}
	push(e, t) {
		this.stackTop++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = t, this.currentTagId = t, this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, t, !0);
	}
	pop() {
		const e = this.current;
		this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !0);
	}
	replace(e, t) {
		const n = this._indexOf(e);
		this.items[n] = t, n === this.stackTop && (this.current = t);
	}
	insertAfter(e, t, n) {
		const r = this._indexOf(e) + 1;
		this.items.splice(r, 0, t), this.tagIDs.splice(r, 0, n), this.stackTop++, r === this.stackTop && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, r === this.stackTop);
	}
	popUntilTagNamePopped(e) {
		let t = this.stackTop + 1;
		do
			t = this.tagIDs.lastIndexOf(e, t - 1);
		while (t > 0 && this.treeAdapter.getNamespaceURI(this.items[t]) !== q.HTML);
		this.shortenToLength(Math.max(t, 0));
	}
	shortenToLength(e) {
		for (; this.stackTop >= e;) {
			const t = this.current;
			this.tmplCount > 0 && this._isInTemplate() && (this.tmplCount -= 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(t, this.stackTop < e);
		}
	}
	popUntilElementPopped(e) {
		const t = this._indexOf(e);
		this.shortenToLength(Math.max(t, 0));
	}
	popUntilPopped(e, t) {
		const n = this._indexOfTagNames(e, t);
		this.shortenToLength(Math.max(n, 0));
	}
	popUntilNumberedHeaderPopped() {
		this.popUntilPopped(Ji, q.HTML);
	}
	popUntilTableCellPopped() {
		this.popUntilPopped(Cf, q.HTML);
	}
	popAllUpToHtmlElement() {
		this.tmplCount = 0, this.shortenToLength(1);
	}
	_indexOfTagNames(e, t) {
		for (let n = this.stackTop; n >= 0; n--) if (e.has(this.tagIDs[n]) && this.treeAdapter.getNamespaceURI(this.items[n]) === t) return n;
		return -1;
	}
	clearBackTo(e, t) {
		const n = this._indexOfTagNames(e, t);
		this.shortenToLength(n + 1);
	}
	clearBackToTableContext() {
		this.clearBackTo(Af, q.HTML);
	}
	clearBackToTableBodyContext() {
		this.clearBackTo(Df, q.HTML);
	}
	clearBackToTableRowContext() {
		this.clearBackTo(gf, q.HTML);
	}
	remove(e) {
		const t = this._indexOf(e);
		t >= 0 && (t === this.stackTop ? this.pop() : (this.items.splice(t, 1), this.tagIDs.splice(t, 1), this.stackTop--, this._updateCurrentElement(), this.handler.onItemPop(e, !1)));
	}
	tryPeekProperlyNestedBodyElement() {
		return this.stackTop >= 1 && this.tagIDs[1] === c.BODY ? this.items[1] : null;
	}
	contains(e) {
		return this._indexOf(e) > -1;
	}
	getCommonAncestor(e) {
		const t = this._indexOf(e) - 1;
		return t >= 0 ? this.items[t] : null;
	}
	isRootHtmlElementCurrent() {
		return this.stackTop === 0 && this.tagIDs[0] === c.HTML;
	}
	hasInDynamicScope(e, t) {
		for (let n = this.stackTop; n >= 0; n--) {
			const r = this.tagIDs[n];
			switch (this.treeAdapter.getNamespaceURI(this.items[n])) {
				case q.HTML:
					if (r === e) return !0;
					if (t.has(r)) return !1;
					break;
				case q.SVG:
					if (Ra.has(r)) return !1;
					break;
				case q.MATHML: if (ka.has(r)) return !1;
			}
		}
		return !0;
	}
	hasInScope(e) {
		return this.hasInDynamicScope(e, Fr);
	}
	hasInListItemScope(e) {
		return this.hasInDynamicScope(e, pf);
	}
	hasInButtonScope(e) {
		return this.hasInDynamicScope(e, Tf);
	}
	hasNumberedHeaderInScope() {
		for (let e = this.stackTop; e >= 0; e--) {
			const t = this.tagIDs[e];
			switch (this.treeAdapter.getNamespaceURI(this.items[e])) {
				case q.HTML:
					if (Ji.has(t)) return !0;
					if (Fr.has(t)) return !1;
					break;
				case q.SVG:
					if (Ra.has(t)) return !1;
					break;
				case q.MATHML: if (ka.has(t)) return !1;
			}
		}
		return !0;
	}
	hasInTableScope(e) {
		for (let t = this.stackTop; t >= 0; t--) if (this.treeAdapter.getNamespaceURI(this.items[t]) === q.HTML) switch (this.tagIDs[t]) {
			case e: return !0;
			case c.TABLE:
			case c.HTML: return !1;
		}
		return !0;
	}
	hasTableBodyContextInTableScope() {
		for (let e = this.stackTop; e >= 0; e--) if (this.treeAdapter.getNamespaceURI(this.items[e]) === q.HTML) switch (this.tagIDs[e]) {
			case c.TBODY:
			case c.THEAD:
			case c.TFOOT: return !0;
			case c.TABLE:
			case c.HTML: return !1;
		}
		return !0;
	}
	hasInSelectScope(e) {
		for (let t = this.stackTop; t >= 0; t--) if (this.treeAdapter.getNamespaceURI(this.items[t]) === q.HTML) switch (this.tagIDs[t]) {
			case e: return !0;
			case c.OPTION:
			case c.OPTGROUP: break;
			default: return !1;
		}
		return !0;
	}
	generateImpliedEndTags() {
		for (; this.currentTagId !== void 0 && Uu.has(this.currentTagId);) this.pop();
	}
	generateImpliedEndTagsThoroughly() {
		for (; this.currentTagId !== void 0 && Oa.has(this.currentTagId);) this.pop();
	}
	generateImpliedEndTagsWithExclusion(e) {
		for (; this.currentTagId !== void 0 && this.currentTagId !== e && Oa.has(this.currentTagId);) this.pop();
	}
};
const si = 3;
var it;
(function(e) {
	e[e.Marker = 0] = "Marker", e[e.Element = 1] = "Element";
})(it || (it = {}));
const Ba = { type: it.Marker };
var Nf = class {
	constructor(e) {
		this.treeAdapter = e, this.entries = [], this.bookmark = null;
	}
	_getNoahArkConditionCandidates(e, t) {
		const n = [], r = t.length, i = this.treeAdapter.getTagName(e), s = this.treeAdapter.getNamespaceURI(e);
		for (let a = 0; a < this.entries.length; a++) {
			const o = this.entries[a];
			if (o.type === it.Marker) break;
			const { element: l } = o;
			if (this.treeAdapter.getTagName(l) === i && this.treeAdapter.getNamespaceURI(l) === s) {
				const h = this.treeAdapter.getAttrList(l);
				h.length === r && n.push({
					idx: a,
					attrs: h
				});
			}
		}
		return n;
	}
	_ensureNoahArkCondition(e) {
		if (this.entries.length < si) return;
		const t = this.treeAdapter.getAttrList(e), n = this._getNoahArkConditionCandidates(e, t);
		if (n.length < si) return;
		const r = new Map(t.map((s) => [s.name, s.value]));
		let i = 0;
		for (let s = 0; s < n.length; s++) {
			const a = n[s];
			a.attrs.every((o) => r.get(o.name) === o.value) && (i += 1, i >= si && this.entries.splice(a.idx, 1));
		}
	}
	insertMarker() {
		this.entries.unshift(Ba);
	}
	pushElement(e, t) {
		this._ensureNoahArkCondition(e), this.entries.unshift({
			type: it.Element,
			element: e,
			token: t
		});
	}
	insertElementAfterBookmark(e, t) {
		const n = this.entries.indexOf(this.bookmark);
		this.entries.splice(n, 0, {
			type: it.Element,
			element: e,
			token: t
		});
	}
	removeEntry(e) {
		const t = this.entries.indexOf(e);
		t !== -1 && this.entries.splice(t, 1);
	}
	clearToLastMarker() {
		const e = this.entries.indexOf(Ba);
		e === -1 ? this.entries.length = 0 : this.entries.splice(0, e + 1);
	}
	getElementEntryInScopeWithTagName(e) {
		const t = this.entries.find((n) => n.type === it.Marker || this.treeAdapter.getTagName(n.element) === e);
		return t && t.type === it.Element ? t : null;
	}
	getElementEntry(e) {
		return this.entries.find((t) => t.type === it.Element && t.element === e);
	}
};
const gt = {
	createDocument() {
		return {
			nodeName: "#document",
			mode: Ge.NO_QUIRKS,
			childNodes: []
		};
	},
	createDocumentFragment() {
		return {
			nodeName: "#document-fragment",
			childNodes: []
		};
	},
	createElement(e, t, n) {
		return {
			nodeName: e,
			tagName: e,
			attrs: n,
			namespaceURI: t,
			childNodes: [],
			parentNode: null
		};
	},
	createCommentNode(e) {
		return {
			nodeName: "#comment",
			data: e,
			parentNode: null
		};
	},
	createTextNode(e) {
		return {
			nodeName: "#text",
			value: e,
			parentNode: null
		};
	},
	appendChild(e, t) {
		e.childNodes.push(t), t.parentNode = e;
	},
	insertBefore(e, t, n) {
		const r = e.childNodes.indexOf(n);
		e.childNodes.splice(r, 0, t), t.parentNode = e;
	},
	setTemplateContent(e, t) {
		e.content = t;
	},
	getTemplateContent(e) {
		return e.content;
	},
	setDocumentType(e, t, n, r) {
		const i = e.childNodes.find((s) => s.nodeName === "#documentType");
		if (i) i.name = t, i.publicId = n, i.systemId = r;
		else {
			const s = {
				nodeName: "#documentType",
				name: t,
				publicId: n,
				systemId: r,
				parentNode: null
			};
			gt.appendChild(e, s);
		}
	},
	setDocumentMode(e, t) {
		e.mode = t;
	},
	getDocumentMode(e) {
		return e.mode;
	},
	detachNode(e) {
		if (e.parentNode) {
			const t = e.parentNode.childNodes.indexOf(e);
			e.parentNode.childNodes.splice(t, 1), e.parentNode = null;
		}
	},
	insertText(e, t) {
		if (e.childNodes.length > 0) {
			const n = e.childNodes[e.childNodes.length - 1];
			if (gt.isTextNode(n)) {
				n.value += t;
				return;
			}
		}
		gt.appendChild(e, gt.createTextNode(t));
	},
	insertTextBefore(e, t, n) {
		const r = e.childNodes[e.childNodes.indexOf(n) - 1];
		r && gt.isTextNode(r) ? r.value += t : gt.insertBefore(e, gt.createTextNode(t), n);
	},
	adoptAttributes(e, t) {
		const n = new Set(e.attrs.map((r) => r.name));
		for (let r = 0; r < t.length; r++) n.has(t[r].name) || e.attrs.push(t[r]);
	},
	getFirstChild(e) {
		return e.childNodes[0];
	},
	getChildNodes(e) {
		return e.childNodes;
	},
	getParentNode(e) {
		return e.parentNode;
	},
	getAttrList(e) {
		return e.attrs;
	},
	getTagName(e) {
		return e.tagName;
	},
	getNamespaceURI(e) {
		return e.namespaceURI;
	},
	getTextNodeContent(e) {
		return e.value;
	},
	getCommentNodeContent(e) {
		return e.data;
	},
	getDocumentTypeNodeName(e) {
		return e.name;
	},
	getDocumentTypeNodePublicId(e) {
		return e.publicId;
	},
	getDocumentTypeNodeSystemId(e) {
		return e.systemId;
	},
	isTextNode(e) {
		return e.nodeName === "#text";
	},
	isCommentNode(e) {
		return e.nodeName === "#comment";
	},
	isDocumentTypeNode(e) {
		return e.nodeName === "#documentType";
	},
	isElementNode(e) {
		return Object.prototype.hasOwnProperty.call(e, "tagName");
	},
	setNodeSourceCodeLocation(e, t) {
		e.sourceCodeLocation = t;
	},
	getNodeSourceCodeLocation(e) {
		return e.sourceCodeLocation;
	},
	updateNodeSourceCodeLocation(e, t) {
		e.sourceCodeLocation = {
			...e.sourceCodeLocation,
			...t
		};
	}
}, Hu = "html", If = "about:legacy-compat", bf = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd", $u = [
	"+//silmaril//dtd html pro v0r11 19970101//",
	"-//as//dtd html 3.0 aswedit + extensions//",
	"-//advasoft ltd//dtd html 3.0 aswedit + extensions//",
	"-//ietf//dtd html 2.0 level 1//",
	"-//ietf//dtd html 2.0 level 2//",
	"-//ietf//dtd html 2.0 strict level 1//",
	"-//ietf//dtd html 2.0 strict level 2//",
	"-//ietf//dtd html 2.0 strict//",
	"-//ietf//dtd html 2.0//",
	"-//ietf//dtd html 2.1e//",
	"-//ietf//dtd html 3.0//",
	"-//ietf//dtd html 3.2 final//",
	"-//ietf//dtd html 3.2//",
	"-//ietf//dtd html 3//",
	"-//ietf//dtd html level 0//",
	"-//ietf//dtd html level 1//",
	"-//ietf//dtd html level 2//",
	"-//ietf//dtd html level 3//",
	"-//ietf//dtd html strict level 0//",
	"-//ietf//dtd html strict level 1//",
	"-//ietf//dtd html strict level 2//",
	"-//ietf//dtd html strict level 3//",
	"-//ietf//dtd html strict//",
	"-//ietf//dtd html//",
	"-//metrius//dtd metrius presentational//",
	"-//microsoft//dtd internet explorer 2.0 html strict//",
	"-//microsoft//dtd internet explorer 2.0 html//",
	"-//microsoft//dtd internet explorer 2.0 tables//",
	"-//microsoft//dtd internet explorer 3.0 html strict//",
	"-//microsoft//dtd internet explorer 3.0 html//",
	"-//microsoft//dtd internet explorer 3.0 tables//",
	"-//netscape comm. corp.//dtd html//",
	"-//netscape comm. corp.//dtd strict html//",
	"-//o'reilly and associates//dtd html 2.0//",
	"-//o'reilly and associates//dtd html extended 1.0//",
	"-//o'reilly and associates//dtd html extended relaxed 1.0//",
	"-//sq//dtd html 2.0 hotmetal + extensions//",
	"-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//",
	"-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//",
	"-//spyglass//dtd html 2.0 extended//",
	"-//sun microsystems corp.//dtd hotjava html//",
	"-//sun microsystems corp.//dtd hotjava strict html//",
	"-//w3c//dtd html 3 1995-03-24//",
	"-//w3c//dtd html 3.2 draft//",
	"-//w3c//dtd html 3.2 final//",
	"-//w3c//dtd html 3.2//",
	"-//w3c//dtd html 3.2s draft//",
	"-//w3c//dtd html 4.0 frameset//",
	"-//w3c//dtd html 4.0 transitional//",
	"-//w3c//dtd html experimental 19960712//",
	"-//w3c//dtd html experimental 970421//",
	"-//w3c//dtd w3 html//",
	"-//w3o//dtd w3 html 3.0//",
	"-//webtechs//dtd mozilla html 2.0//",
	"-//webtechs//dtd mozilla html//"
], Sf = [
	...$u,
	"-//w3c//dtd html 4.01 frameset//",
	"-//w3c//dtd html 4.01 transitional//"
], Ff = /* @__PURE__ */ new Set([
	"-//w3o//dtd w3 html strict 3.0//en//",
	"-/w3c/dtd html 4.0 transitional/en",
	"html"
]), qu = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], yf = [
	...qu,
	"-//w3c//dtd html 4.01 frameset//",
	"-//w3c//dtd html 4.01 transitional//"
];
function Pa(e, t) {
	return t.some((n) => e.startsWith(n));
}
function Lf(e) {
	return e.name === Hu && e.publicId === null && (e.systemId === null || e.systemId === If);
}
function Of(e) {
	if (e.name !== Hu) return Ge.QUIRKS;
	const { systemId: t } = e;
	if (t && t.toLowerCase() === bf) return Ge.QUIRKS;
	let { publicId: n } = e;
	if (n !== null) {
		if (n = n.toLowerCase(), Ff.has(n)) return Ge.QUIRKS;
		let r = t === null ? Sf : $u;
		if (Pa(n, r)) return Ge.QUIRKS;
		if (r = t === null ? qu : yf, Pa(n, r)) return Ge.LIMITED_QUIRKS;
	}
	return Ge.NO_QUIRKS;
}
const wa = {
	TEXT_HTML: "text/html",
	APPLICATION_XML: "application/xhtml+xml"
}, kf = "definitionurl", Rf = "definitionURL", Bf = new Map([
	"attributeName",
	"attributeType",
	"baseFrequency",
	"baseProfile",
	"calcMode",
	"clipPathUnits",
	"diffuseConstant",
	"edgeMode",
	"filterUnits",
	"glyphRef",
	"gradientTransform",
	"gradientUnits",
	"kernelMatrix",
	"kernelUnitLength",
	"keyPoints",
	"keySplines",
	"keyTimes",
	"lengthAdjust",
	"limitingConeAngle",
	"markerHeight",
	"markerUnits",
	"markerWidth",
	"maskContentUnits",
	"maskUnits",
	"numOctaves",
	"pathLength",
	"patternContentUnits",
	"patternTransform",
	"patternUnits",
	"pointsAtX",
	"pointsAtY",
	"pointsAtZ",
	"preserveAlpha",
	"preserveAspectRatio",
	"primitiveUnits",
	"refX",
	"refY",
	"repeatCount",
	"repeatDur",
	"requiredExtensions",
	"requiredFeatures",
	"specularConstant",
	"specularExponent",
	"spreadMethod",
	"startOffset",
	"stdDeviation",
	"stitchTiles",
	"surfaceScale",
	"systemLanguage",
	"tableValues",
	"targetX",
	"targetY",
	"textLength",
	"viewBox",
	"viewTarget",
	"xChannelSelector",
	"yChannelSelector",
	"zoomAndPan"
].map((e) => [e.toLowerCase(), e])), Pf = /* @__PURE__ */ new Map([
	["xlink:actuate", {
		prefix: "xlink",
		name: "actuate",
		namespace: q.XLINK
	}],
	["xlink:arcrole", {
		prefix: "xlink",
		name: "arcrole",
		namespace: q.XLINK
	}],
	["xlink:href", {
		prefix: "xlink",
		name: "href",
		namespace: q.XLINK
	}],
	["xlink:role", {
		prefix: "xlink",
		name: "role",
		namespace: q.XLINK
	}],
	["xlink:show", {
		prefix: "xlink",
		name: "show",
		namespace: q.XLINK
	}],
	["xlink:title", {
		prefix: "xlink",
		name: "title",
		namespace: q.XLINK
	}],
	["xlink:type", {
		prefix: "xlink",
		name: "type",
		namespace: q.XLINK
	}],
	["xml:lang", {
		prefix: "xml",
		name: "lang",
		namespace: q.XML
	}],
	["xml:space", {
		prefix: "xml",
		name: "space",
		namespace: q.XML
	}],
	["xmlns", {
		prefix: "",
		name: "xmlns",
		namespace: q.XMLNS
	}],
	["xmlns:xlink", {
		prefix: "xmlns",
		name: "xlink",
		namespace: q.XMLNS
	}]
]), wf = new Map([
	"altGlyph",
	"altGlyphDef",
	"altGlyphItem",
	"animateColor",
	"animateMotion",
	"animateTransform",
	"clipPath",
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence",
	"foreignObject",
	"glyphRef",
	"linearGradient",
	"radialGradient",
	"textPath"
].map((e) => [e.toLowerCase(), e])), xf = /* @__PURE__ */ new Set([
	c.B,
	c.BIG,
	c.BLOCKQUOTE,
	c.BODY,
	c.BR,
	c.CENTER,
	c.CODE,
	c.DD,
	c.DIV,
	c.DL,
	c.DT,
	c.EM,
	c.EMBED,
	c.H1,
	c.H2,
	c.H3,
	c.H4,
	c.H5,
	c.H6,
	c.HEAD,
	c.HR,
	c.I,
	c.IMG,
	c.LI,
	c.LISTING,
	c.MENU,
	c.META,
	c.NOBR,
	c.OL,
	c.P,
	c.PRE,
	c.RUBY,
	c.S,
	c.SMALL,
	c.SPAN,
	c.STRONG,
	c.STRIKE,
	c.SUB,
	c.SUP,
	c.TABLE,
	c.TT,
	c.U,
	c.UL,
	c.VAR
]);
function Mf(e) {
	const t = e.tagID;
	return t === c.FONT && e.attrs.some(({ name: n }) => n === $t.COLOR || n === $t.SIZE || n === $t.FACE) || xf.has(t);
}
function Yu(e) {
	for (let t = 0; t < e.attrs.length; t++) if (e.attrs[t].name === kf) {
		e.attrs[t].name = Rf;
		break;
	}
}
function zu(e) {
	for (let t = 0; t < e.attrs.length; t++) {
		const n = Bf.get(e.attrs[t].name);
		n != null && (e.attrs[t].name = n);
	}
}
function Ss(e) {
	for (let t = 0; t < e.attrs.length; t++) {
		const n = Pf.get(e.attrs[t].name);
		n && (e.attrs[t].prefix = n.prefix, e.attrs[t].name = n.name, e.attrs[t].namespace = n.namespace);
	}
}
function vf(e) {
	const t = wf.get(e.tagName);
	t != null && (e.tagName = t, e.tagID = mn(e.tagName));
}
function Uf(e, t) {
	return t === q.MATHML && (e === c.MI || e === c.MO || e === c.MN || e === c.MS || e === c.MTEXT);
}
function Hf(e, t, n) {
	if (t === q.MATHML && e === c.ANNOTATION_XML) {
		for (let r = 0; r < n.length; r++) if (n[r].name === $t.ENCODING) {
			const i = n[r].value.toLowerCase();
			return i === wa.TEXT_HTML || i === wa.APPLICATION_XML;
		}
	}
	return t === q.SVG && (e === c.FOREIGN_OBJECT || e === c.DESC || e === c.TITLE);
}
function $f(e, t, n, r) {
	return (!r || r === q.HTML) && Hf(e, t, n) || (!r || r === q.MATHML) && Uf(e, t);
}
const qf = "hidden", Yf = 8, zf = 3;
var C;
(function(e) {
	e[e.INITIAL = 0] = "INITIAL", e[e.BEFORE_HTML = 1] = "BEFORE_HTML", e[e.BEFORE_HEAD = 2] = "BEFORE_HEAD", e[e.IN_HEAD = 3] = "IN_HEAD", e[e.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", e[e.AFTER_HEAD = 5] = "AFTER_HEAD", e[e.IN_BODY = 6] = "IN_BODY", e[e.TEXT = 7] = "TEXT", e[e.IN_TABLE = 8] = "IN_TABLE", e[e.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", e[e.IN_CAPTION = 10] = "IN_CAPTION", e[e.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", e[e.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", e[e.IN_ROW = 13] = "IN_ROW", e[e.IN_CELL = 14] = "IN_CELL", e[e.IN_SELECT = 15] = "IN_SELECT", e[e.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", e[e.IN_TEMPLATE = 17] = "IN_TEMPLATE", e[e.AFTER_BODY = 18] = "AFTER_BODY", e[e.IN_FRAMESET = 19] = "IN_FRAMESET", e[e.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", e[e.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", e[e.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
})(C || (C = {}));
const Wf = {
	startLine: -1,
	startCol: -1,
	startOffset: -1,
	endLine: -1,
	endCol: -1,
	endOffset: -1
}, Wu = /* @__PURE__ */ new Set([
	c.TABLE,
	c.TBODY,
	c.TFOOT,
	c.THEAD,
	c.TR
]), xa = {
	scriptingEnabled: !0,
	sourceCodeLocationInfo: !1,
	treeAdapter: gt,
	onParseError: null
};
var Ma = class {
	constructor(e, t, n = null, r = null) {
		this.fragmentContext = n, this.scriptHandler = r, this.currentToken = null, this.stopped = !1, this.insertionMode = C.INITIAL, this.originalInsertionMode = C.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
			...xa,
			...e
		}, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = t ?? this.treeAdapter.createDocument(), this.tokenizer = new mf(this.options, this), this.activeFormattingElements = new Nf(this.treeAdapter), this.fragmentContextID = n ? mn(this.treeAdapter.getTagName(n)) : c.UNKNOWN, this._setContextModes(n ?? this.document, this.fragmentContextID), this.openElements = new _f(this.document, this.treeAdapter, this);
	}
	static parse(e, t) {
		const n = new this(t);
		return n.tokenizer.write(e, !0), n.document;
	}
	static getFragmentParser(e, t) {
		const n = {
			...xa,
			...t
		};
		e != null || (e = n.treeAdapter.createElement(k.TEMPLATE, q.HTML, []));
		const r = n.treeAdapter.createElement("documentmock", q.HTML, []), i = new this(n, r, e);
		return i.fragmentContextID === c.TEMPLATE && i.tmplInsertionModeStack.unshift(C.IN_TEMPLATE), i._initTokenizerForFragmentParsing(), i._insertFakeRootElement(), i._resetInsertionMode(), i._findFormInFragmentContext(), i;
	}
	getFragment() {
		const e = this.treeAdapter.getFirstChild(this.document), t = this.treeAdapter.createDocumentFragment();
		return this._adoptNodes(e, t), t;
	}
	_err(e, t, n) {
		var r;
		if (!this.onParseError) return;
		const i = (r = e.location) !== null && r !== void 0 ? r : Wf, s = {
			code: t,
			startLine: i.startLine,
			startCol: i.startCol,
			startOffset: i.startOffset,
			endLine: n ? i.startLine : i.endLine,
			endCol: n ? i.startCol : i.endCol,
			endOffset: n ? i.startOffset : i.endOffset
		};
		this.onParseError(s);
	}
	onItemPush(e, t, n) {
		var r, i;
		(i = (r = this.treeAdapter).onItemPush) === null || i === void 0 || i.call(r, e), n && this.openElements.stackTop > 0 && this._setContextModes(e, t);
	}
	onItemPop(e, t) {
		var n, r;
		if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), (r = (n = this.treeAdapter).onItemPop) === null || r === void 0 || r.call(n, e, this.openElements.current), t) {
			let i, s;
			this.openElements.stackTop === 0 && this.fragmentContext ? (i = this.fragmentContext, s = this.fragmentContextID) : {current: i, currentTagId: s} = this.openElements, this._setContextModes(i, s);
		}
	}
	_setContextModes(e, t) {
		const n = e === this.document || e && this.treeAdapter.getNamespaceURI(e) === q.HTML;
		this.currentNotInHTML = !n, this.tokenizer.inForeignNode = !n && e !== void 0 && t !== void 0 && !this._isIntegrationPoint(t, e);
	}
	_switchToTextParsing(e, t) {
		this._insertElement(e, q.HTML), this.tokenizer.state = t, this.originalInsertionMode = this.insertionMode, this.insertionMode = C.TEXT;
	}
	switchToPlaintextParsing() {
		this.insertionMode = C.TEXT, this.originalInsertionMode = C.IN_BODY, this.tokenizer.state = me.PLAINTEXT;
	}
	_getAdjustedCurrentElement() {
		return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
	}
	_findFormInFragmentContext() {
		let e = this.fragmentContext;
		for (; e;) {
			if (this.treeAdapter.getTagName(e) === k.FORM) {
				this.formElement = e;
				break;
			}
			e = this.treeAdapter.getParentNode(e);
		}
	}
	_initTokenizerForFragmentParsing() {
		if (!(!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== q.HTML)) switch (this.fragmentContextID) {
			case c.TITLE:
			case c.TEXTAREA:
				this.tokenizer.state = me.RCDATA;
				break;
			case c.STYLE:
			case c.XMP:
			case c.IFRAME:
			case c.NOEMBED:
			case c.NOFRAMES:
			case c.NOSCRIPT:
				this.tokenizer.state = me.RAWTEXT;
				break;
			case c.SCRIPT:
				this.tokenizer.state = me.SCRIPT_DATA;
				break;
			case c.PLAINTEXT: this.tokenizer.state = me.PLAINTEXT;
		}
	}
	_setDocumentType(e) {
		const t = e.name || "", n = e.publicId || "", r = e.systemId || "";
		if (this.treeAdapter.setDocumentType(this.document, t, n, r), e.location) {
			const i = this.treeAdapter.getChildNodes(this.document).find((s) => this.treeAdapter.isDocumentTypeNode(s));
			i && this.treeAdapter.setNodeSourceCodeLocation(i, e.location);
		}
	}
	_attachElementToTree(e, t) {
		if (this.options.sourceCodeLocationInfo) {
			const n = t && {
				...t,
				startTag: t
			};
			this.treeAdapter.setNodeSourceCodeLocation(e, n);
		}
		if (this._shouldFosterParentOnInsertion()) this._fosterParentElement(e);
		else {
			const n = this.openElements.currentTmplContentOrNode;
			this.treeAdapter.appendChild(n ?? this.document, e);
		}
	}
	_appendElement(e, t) {
		const n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
		this._attachElementToTree(n, e.location);
	}
	_insertElement(e, t) {
		const n = this.treeAdapter.createElement(e.tagName, t, e.attrs);
		this._attachElementToTree(n, e.location), this.openElements.push(n, e.tagID);
	}
	_insertFakeElement(e, t) {
		const n = this.treeAdapter.createElement(e, q.HTML, []);
		this._attachElementToTree(n, null), this.openElements.push(n, t);
	}
	_insertTemplate(e) {
		const t = this.treeAdapter.createElement(e.tagName, q.HTML, e.attrs), n = this.treeAdapter.createDocumentFragment();
		this.treeAdapter.setTemplateContent(t, n), this._attachElementToTree(t, e.location), this.openElements.push(t, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, null);
	}
	_insertFakeRootElement() {
		const e = this.treeAdapter.createElement(k.HTML, q.HTML, []);
		this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.openElements.current, e), this.openElements.push(e, c.HTML);
	}
	_appendCommentNode(e, t) {
		const n = this.treeAdapter.createCommentNode(e.data);
		this.treeAdapter.appendChild(t, n), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, e.location);
	}
	_insertCharacters(e) {
		let t, n;
		if (this._shouldFosterParentOnInsertion() ? ({parent: t, beforeElement: n} = this._findFosterParentingLocation(), n ? this.treeAdapter.insertTextBefore(t, e.chars, n) : this.treeAdapter.insertText(t, e.chars)) : (t = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t, e.chars)), !e.location) return;
		const r = this.treeAdapter.getChildNodes(t), i = r[(n ? r.lastIndexOf(n) : r.length) - 1];
		if (this.treeAdapter.getNodeSourceCodeLocation(i)) {
			const { endLine: s, endCol: a, endOffset: o } = e.location;
			this.treeAdapter.updateNodeSourceCodeLocation(i, {
				endLine: s,
				endCol: a,
				endOffset: o
			});
		} else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(i, e.location);
	}
	_adoptNodes(e, t) {
		for (let n = this.treeAdapter.getFirstChild(e); n; n = this.treeAdapter.getFirstChild(e)) this.treeAdapter.detachNode(n), this.treeAdapter.appendChild(t, n);
	}
	_setEndLocation(e, t) {
		if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
			const n = t.location, r = this.treeAdapter.getTagName(e), i = t.type === re.END_TAG && r === t.tagName ? {
				endTag: { ...n },
				endLine: n.endLine,
				endCol: n.endCol,
				endOffset: n.endOffset
			} : {
				endLine: n.startLine,
				endCol: n.startCol,
				endOffset: n.startOffset
			};
			this.treeAdapter.updateNodeSourceCodeLocation(e, i);
		}
	}
	shouldProcessStartTagTokenInForeignContent(e) {
		if (!this.currentNotInHTML) return !1;
		let t, n;
		return this.openElements.stackTop === 0 && this.fragmentContext ? (t = this.fragmentContext, n = this.fragmentContextID) : {current: t, currentTagId: n} = this.openElements, e.tagID === c.SVG && this.treeAdapter.getTagName(t) === k.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(t) === q.MATHML ? !1 : this.tokenizer.inForeignNode || (e.tagID === c.MGLYPH || e.tagID === c.MALIGNMARK) && n !== void 0 && !this._isIntegrationPoint(n, t, q.HTML);
	}
	_processToken(e) {
		switch (e.type) {
			case re.CHARACTER:
				this.onCharacter(e);
				break;
			case re.NULL_CHARACTER:
				this.onNullCharacter(e);
				break;
			case re.COMMENT:
				this.onComment(e);
				break;
			case re.DOCTYPE:
				this.onDoctype(e);
				break;
			case re.START_TAG:
				this._processStartTag(e);
				break;
			case re.END_TAG:
				this.onEndTag(e);
				break;
			case re.EOF:
				this.onEof(e);
				break;
			case re.WHITESPACE_CHARACTER: this.onWhitespaceCharacter(e);
		}
	}
	_isIntegrationPoint(e, t, n) {
		return $f(e, this.treeAdapter.getNamespaceURI(t), this.treeAdapter.getAttrList(t), n);
	}
	_reconstructActiveFormattingElements() {
		const e = this.activeFormattingElements.entries.length;
		if (e) {
			const t = this.activeFormattingElements.entries.findIndex((r) => r.type === it.Marker || this.openElements.contains(r.element)), n = t === -1 ? e - 1 : t - 1;
			for (let r = n; r >= 0; r--) {
				const i = this.activeFormattingElements.entries[r];
				this._insertElement(i.token, this.treeAdapter.getNamespaceURI(i.element)), i.element = this.openElements.current;
			}
		}
	}
	_closeTableCell() {
		this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = C.IN_ROW;
	}
	_closePElement() {
		this.openElements.generateImpliedEndTagsWithExclusion(c.P), this.openElements.popUntilTagNamePopped(c.P);
	}
	_resetInsertionMode() {
		for (let e = this.openElements.stackTop; e >= 0; e--) switch (e === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e]) {
			case c.TR:
				this.insertionMode = C.IN_ROW;
				return;
			case c.TBODY:
			case c.THEAD:
			case c.TFOOT:
				this.insertionMode = C.IN_TABLE_BODY;
				return;
			case c.CAPTION:
				this.insertionMode = C.IN_CAPTION;
				return;
			case c.COLGROUP:
				this.insertionMode = C.IN_COLUMN_GROUP;
				return;
			case c.TABLE:
				this.insertionMode = C.IN_TABLE;
				return;
			case c.BODY:
				this.insertionMode = C.IN_BODY;
				return;
			case c.FRAMESET:
				this.insertionMode = C.IN_FRAMESET;
				return;
			case c.SELECT:
				this._resetInsertionModeForSelect(e);
				return;
			case c.TEMPLATE:
				this.insertionMode = this.tmplInsertionModeStack[0];
				return;
			case c.HTML:
				this.insertionMode = this.headElement ? C.AFTER_HEAD : C.BEFORE_HEAD;
				return;
			case c.TD:
			case c.TH:
				if (e > 0) {
					this.insertionMode = C.IN_CELL;
					return;
				}
				break;
			case c.HEAD: if (e > 0) {
				this.insertionMode = C.IN_HEAD;
				return;
			}
		}
		this.insertionMode = C.IN_BODY;
	}
	_resetInsertionModeForSelect(e) {
		if (e > 0) for (let t = e - 1; t > 0; t--) {
			const n = this.openElements.tagIDs[t];
			if (n === c.TEMPLATE) break;
			if (n === c.TABLE) {
				this.insertionMode = C.IN_SELECT_IN_TABLE;
				return;
			}
		}
		this.insertionMode = C.IN_SELECT;
	}
	_isElementCausesFosterParenting(e) {
		return Wu.has(e);
	}
	_shouldFosterParentOnInsertion() {
		return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
	}
	_findFosterParentingLocation() {
		for (let e = this.openElements.stackTop; e >= 0; e--) {
			const t = this.openElements.items[e];
			switch (this.openElements.tagIDs[e]) {
				case c.TEMPLATE:
					if (this.treeAdapter.getNamespaceURI(t) === q.HTML) return {
						parent: this.treeAdapter.getTemplateContent(t),
						beforeElement: null
					};
					break;
				case c.TABLE: {
					const n = this.treeAdapter.getParentNode(t);
					return n ? {
						parent: n,
						beforeElement: t
					} : {
						parent: this.openElements.items[e - 1],
						beforeElement: null
					};
				}
			}
		}
		return {
			parent: this.openElements.items[0],
			beforeElement: null
		};
	}
	_fosterParentElement(e) {
		const t = this._findFosterParentingLocation();
		t.beforeElement ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement) : this.treeAdapter.appendChild(t.parent, e);
	}
	_isSpecialElement(e, t) {
		const n = this.treeAdapter.getNamespaceURI(e);
		return hf[n].has(t);
	}
	onCharacter(e) {
		if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
			Cm(this, e);
			return;
		}
		switch (this.insertionMode) {
			case C.INITIAL:
				_n(this, e);
				break;
			case C.BEFORE_HTML:
				Rn(this, e);
				break;
			case C.BEFORE_HEAD:
				Bn(this, e);
				break;
			case C.IN_HEAD:
				Pn(this, e);
				break;
			case C.IN_HEAD_NO_SCRIPT:
				wn(this, e);
				break;
			case C.AFTER_HEAD:
				xn(this, e);
				break;
			case C.IN_BODY:
			case C.IN_CAPTION:
			case C.IN_CELL:
			case C.IN_TEMPLATE:
				Gu(this, e);
				break;
			case C.TEXT:
			case C.IN_SELECT:
			case C.IN_SELECT_IN_TABLE:
				this._insertCharacters(e);
				break;
			case C.IN_TABLE:
			case C.IN_TABLE_BODY:
			case C.IN_ROW:
				ai(this, e);
				break;
			case C.IN_TABLE_TEXT:
				Zu(this, e);
				break;
			case C.IN_COLUMN_GROUP:
				yr(this, e);
				break;
			case C.AFTER_BODY:
				Lr(this, e);
				break;
			case C.AFTER_AFTER_BODY: Cr(this, e);
		}
	}
	onNullCharacter(e) {
		if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
			Am(this, e);
			return;
		}
		switch (this.insertionMode) {
			case C.INITIAL:
				_n(this, e);
				break;
			case C.BEFORE_HTML:
				Rn(this, e);
				break;
			case C.BEFORE_HEAD:
				Bn(this, e);
				break;
			case C.IN_HEAD:
				Pn(this, e);
				break;
			case C.IN_HEAD_NO_SCRIPT:
				wn(this, e);
				break;
			case C.AFTER_HEAD:
				xn(this, e);
				break;
			case C.TEXT:
				this._insertCharacters(e);
				break;
			case C.IN_TABLE:
			case C.IN_TABLE_BODY:
			case C.IN_ROW:
				ai(this, e);
				break;
			case C.IN_COLUMN_GROUP:
				yr(this, e);
				break;
			case C.AFTER_BODY:
				Lr(this, e);
				break;
			case C.AFTER_AFTER_BODY: Cr(this, e);
		}
	}
	onComment(e) {
		if (this.skipNextNewLine = !1, this.currentNotInHTML) {
			Zi(this, e);
			return;
		}
		switch (this.insertionMode) {
			case C.INITIAL:
			case C.BEFORE_HTML:
			case C.BEFORE_HEAD:
			case C.IN_HEAD:
			case C.IN_HEAD_NO_SCRIPT:
			case C.AFTER_HEAD:
			case C.IN_BODY:
			case C.IN_TABLE:
			case C.IN_CAPTION:
			case C.IN_COLUMN_GROUP:
			case C.IN_TABLE_BODY:
			case C.IN_ROW:
			case C.IN_CELL:
			case C.IN_SELECT:
			case C.IN_SELECT_IN_TABLE:
			case C.IN_TEMPLATE:
			case C.IN_FRAMESET:
			case C.AFTER_FRAMESET:
				Zi(this, e);
				break;
			case C.IN_TABLE_TEXT:
				Nn(this, e);
				break;
			case C.AFTER_BODY:
				Jf(this, e);
				break;
			case C.AFTER_AFTER_BODY:
			case C.AFTER_AFTER_FRAMESET: Zf(this, e);
		}
	}
	onDoctype(e) {
		switch (this.skipNextNewLine = !1, this.insertionMode) {
			case C.INITIAL:
				ed(this, e);
				break;
			case C.BEFORE_HEAD:
			case C.IN_HEAD:
			case C.IN_HEAD_NO_SCRIPT:
			case C.AFTER_HEAD:
				this._err(e, w.misplacedDoctype);
				break;
			case C.IN_TABLE_TEXT: Nn(this, e);
		}
	}
	onStartTag(e) {
		this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, w.nonVoidHtmlElementStartTagWithTrailingSolidus);
	}
	_processStartTag(e) {
		this.shouldProcessStartTagTokenInForeignContent(e) ? _m(this, e) : this._startTagOutsideForeignContent(e);
	}
	_startTagOutsideForeignContent(e) {
		switch (this.insertionMode) {
			case C.INITIAL:
				_n(this, e);
				break;
			case C.BEFORE_HTML:
				td(this, e);
				break;
			case C.BEFORE_HEAD:
				rd(this, e);
				break;
			case C.IN_HEAD:
				et(this, e);
				break;
			case C.IN_HEAD_NO_SCRIPT:
				ad(this, e);
				break;
			case C.AFTER_HEAD:
				ud(this, e);
				break;
			case C.IN_BODY:
				_e(this, e);
				break;
			case C.IN_TABLE:
				un(this, e);
				break;
			case C.IN_TABLE_TEXT:
				Nn(this, e);
				break;
			case C.IN_CAPTION:
				im(this, e);
				break;
			case C.IN_COLUMN_GROUP:
				Ls(this, e);
				break;
			case C.IN_TABLE_BODY:
				zr(this, e);
				break;
			case C.IN_ROW:
				Wr(this, e);
				break;
			case C.IN_CELL:
				om(this, e);
				break;
			case C.IN_SELECT:
				nl(this, e);
				break;
			case C.IN_SELECT_IN_TABLE:
				lm(this, e);
				break;
			case C.IN_TEMPLATE:
				hm(this, e);
				break;
			case C.AFTER_BODY:
				fm(this, e);
				break;
			case C.IN_FRAMESET:
				dm(this, e);
				break;
			case C.AFTER_FRAMESET:
				pm(this, e);
				break;
			case C.AFTER_AFTER_BODY:
				gm(this, e);
				break;
			case C.AFTER_AFTER_FRAMESET: Dm(this, e);
		}
	}
	onEndTag(e) {
		this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? Nm(this, e) : this._endTagOutsideForeignContent(e);
	}
	_endTagOutsideForeignContent(e) {
		switch (this.insertionMode) {
			case C.INITIAL:
				_n(this, e);
				break;
			case C.BEFORE_HTML:
				nd(this, e);
				break;
			case C.BEFORE_HEAD:
				id(this, e);
				break;
			case C.IN_HEAD:
				sd(this, e);
				break;
			case C.IN_HEAD_NO_SCRIPT:
				od(this, e);
				break;
			case C.AFTER_HEAD:
				ld(this, e);
				break;
			case C.IN_BODY:
				Yr(this, e);
				break;
			case C.TEXT:
				Qd(this, e);
				break;
			case C.IN_TABLE:
				Qn(this, e);
				break;
			case C.IN_TABLE_TEXT:
				Nn(this, e);
				break;
			case C.IN_CAPTION:
				sm(this, e);
				break;
			case C.IN_COLUMN_GROUP:
				am(this, e);
				break;
			case C.IN_TABLE_BODY:
				es(this, e);
				break;
			case C.IN_ROW:
				tl(this, e);
				break;
			case C.IN_CELL:
				um(this, e);
				break;
			case C.IN_SELECT:
				rl(this, e);
				break;
			case C.IN_SELECT_IN_TABLE:
				cm(this, e);
				break;
			case C.IN_TEMPLATE:
				Em(this, e);
				break;
			case C.AFTER_BODY:
				sl(this, e);
				break;
			case C.IN_FRAMESET:
				mm(this, e);
				break;
			case C.AFTER_FRAMESET:
				Tm(this, e);
				break;
			case C.AFTER_AFTER_BODY: Cr(this, e);
		}
	}
	onEof(e) {
		switch (this.insertionMode) {
			case C.INITIAL:
				_n(this, e);
				break;
			case C.BEFORE_HTML:
				Rn(this, e);
				break;
			case C.BEFORE_HEAD:
				Bn(this, e);
				break;
			case C.IN_HEAD:
				Pn(this, e);
				break;
			case C.IN_HEAD_NO_SCRIPT:
				wn(this, e);
				break;
			case C.AFTER_HEAD:
				xn(this, e);
				break;
			case C.IN_BODY:
			case C.IN_TABLE:
			case C.IN_CAPTION:
			case C.IN_COLUMN_GROUP:
			case C.IN_TABLE_BODY:
			case C.IN_ROW:
			case C.IN_CELL:
			case C.IN_SELECT:
			case C.IN_SELECT_IN_TABLE:
				ju(this, e);
				break;
			case C.TEXT:
				Kd(this, e);
				break;
			case C.IN_TABLE_TEXT:
				Nn(this, e);
				break;
			case C.IN_TEMPLATE:
				il(this, e);
				break;
			case C.AFTER_BODY:
			case C.IN_FRAMESET:
			case C.AFTER_FRAMESET:
			case C.AFTER_AFTER_BODY:
			case C.AFTER_AFTER_FRAMESET: ys(this, e);
		}
	}
	onWhitespaceCharacter(e) {
		if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === T.LINE_FEED)) {
			if (e.chars.length === 1) return;
			e.chars = e.chars.substr(1);
		}
		if (this.tokenizer.inForeignNode) {
			this._insertCharacters(e);
			return;
		}
		switch (this.insertionMode) {
			case C.IN_HEAD:
			case C.IN_HEAD_NO_SCRIPT:
			case C.AFTER_HEAD:
			case C.TEXT:
			case C.IN_COLUMN_GROUP:
			case C.IN_SELECT:
			case C.IN_SELECT_IN_TABLE:
			case C.IN_FRAMESET:
			case C.AFTER_FRAMESET:
				this._insertCharacters(e);
				break;
			case C.IN_BODY:
			case C.IN_CAPTION:
			case C.IN_CELL:
			case C.IN_TEMPLATE:
			case C.AFTER_BODY:
			case C.AFTER_AFTER_BODY:
			case C.AFTER_AFTER_FRAMESET:
				Vu(this, e);
				break;
			case C.IN_TABLE:
			case C.IN_TABLE_BODY:
			case C.IN_ROW:
				ai(this, e);
				break;
			case C.IN_TABLE_TEXT: Ju(this, e);
		}
	}
};
function Vf(e, t) {
	let n = e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);
	return n ? e.openElements.contains(n.element) ? e.openElements.hasInScope(t.tagID) || (n = null) : (e.activeFormattingElements.removeEntry(n), n = null) : Xu(e, t), n;
}
function Gf(e, t) {
	let n = null, r = e.openElements.stackTop;
	for (; r >= 0; r--) {
		const i = e.openElements.items[r];
		if (i === t.element) break;
		e._isSpecialElement(i, e.openElements.tagIDs[r]) && (n = i);
	}
	return n || (e.openElements.shortenToLength(Math.max(r, 0)), e.activeFormattingElements.removeEntry(t)), n;
}
function Qf(e, t, n) {
	let r = t, i = e.openElements.getCommonAncestor(t);
	for (let s = 0, a = i; a !== n; s++, a = i) {
		i = e.openElements.getCommonAncestor(a);
		const o = e.activeFormattingElements.getElementEntry(a), l = o && s >= zf;
		!o || l ? (l && e.activeFormattingElements.removeEntry(o), e.openElements.remove(a)) : (a = Kf(e, o), r === t && (e.activeFormattingElements.bookmark = o), e.treeAdapter.detachNode(r), e.treeAdapter.appendChild(a, r), r = a);
	}
	return r;
}
function Kf(e, t) {
	const n = e.treeAdapter.getNamespaceURI(t.element), r = e.treeAdapter.createElement(t.token.tagName, n, t.token.attrs);
	return e.openElements.replace(t.element, r), t.element = r, r;
}
function Xf(e, t, n) {
	const i = mn(e.treeAdapter.getTagName(t));
	if (e._isElementCausesFosterParenting(i)) e._fosterParentElement(n);
	else {
		const s = e.treeAdapter.getNamespaceURI(t);
		i === c.TEMPLATE && s === q.HTML && (t = e.treeAdapter.getTemplateContent(t)), e.treeAdapter.appendChild(t, n);
	}
}
function jf(e, t, n) {
	const r = e.treeAdapter.getNamespaceURI(n.element), { token: i } = n, s = e.treeAdapter.createElement(i.tagName, r, i.attrs);
	e._adoptNodes(t, s), e.treeAdapter.appendChild(t, s), e.activeFormattingElements.insertElementAfterBookmark(s, i), e.activeFormattingElements.removeEntry(n), e.openElements.remove(n.element), e.openElements.insertAfter(t, s, i.tagID);
}
function Fs(e, t) {
	for (let n = 0; n < Yf; n++) {
		const r = Vf(e, t);
		if (!r) break;
		const i = Gf(e, r);
		if (!i) break;
		e.activeFormattingElements.bookmark = r;
		const s = Qf(e, i, r.element), a = e.openElements.getCommonAncestor(r.element);
		e.treeAdapter.detachNode(s), a && Xf(e, a, s), jf(e, i, r);
	}
}
function Zi(e, t) {
	e._appendCommentNode(t, e.openElements.currentTmplContentOrNode);
}
function Jf(e, t) {
	e._appendCommentNode(t, e.openElements.items[0]);
}
function Zf(e, t) {
	e._appendCommentNode(t, e.document);
}
function ys(e, t) {
	if (e.stopped = !0, t.location) {
		const n = e.fragmentContext ? 0 : 2;
		for (let r = e.openElements.stackTop; r >= n; r--) e._setEndLocation(e.openElements.items[r], t);
		if (!e.fragmentContext && e.openElements.stackTop >= 0) {
			const r = e.openElements.items[0], i = e.treeAdapter.getNodeSourceCodeLocation(r);
			if (i && !i.endTag && (e._setEndLocation(r, t), e.openElements.stackTop >= 1)) {
				const s = e.openElements.items[1], a = e.treeAdapter.getNodeSourceCodeLocation(s);
				a && !a.endTag && e._setEndLocation(s, t);
			}
		}
	}
}
function ed(e, t) {
	e._setDocumentType(t);
	const n = t.forceQuirks ? Ge.QUIRKS : Of(t);
	Lf(t) || e._err(t, w.nonConformingDoctype), e.treeAdapter.setDocumentMode(e.document, n), e.insertionMode = C.BEFORE_HTML;
}
function _n(e, t) {
	e._err(t, w.missingDoctype, !0), e.treeAdapter.setDocumentMode(e.document, Ge.QUIRKS), e.insertionMode = C.BEFORE_HTML, e._processToken(t);
}
function td(e, t) {
	t.tagID === c.HTML ? (e._insertElement(t, q.HTML), e.insertionMode = C.BEFORE_HEAD) : Rn(e, t);
}
function nd(e, t) {
	const n = t.tagID;
	(n === c.HTML || n === c.HEAD || n === c.BODY || n === c.BR) && Rn(e, t);
}
function Rn(e, t) {
	e._insertFakeRootElement(), e.insertionMode = C.BEFORE_HEAD, e._processToken(t);
}
function rd(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.HEAD:
			e._insertElement(t, q.HTML), e.headElement = e.openElements.current, e.insertionMode = C.IN_HEAD;
			break;
		default: Bn(e, t);
	}
}
function id(e, t) {
	const n = t.tagID;
	n === c.HEAD || n === c.BODY || n === c.HTML || n === c.BR ? Bn(e, t) : e._err(t, w.endTagWithoutMatchingOpenElement);
}
function Bn(e, t) {
	e._insertFakeElement(k.HEAD, c.HEAD), e.headElement = e.openElements.current, e.insertionMode = C.IN_HEAD, e._processToken(t);
}
function et(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.BASE:
		case c.BASEFONT:
		case c.BGSOUND:
		case c.LINK:
		case c.META:
			e._appendElement(t, q.HTML), t.ackSelfClosing = !0;
			break;
		case c.TITLE:
			e._switchToTextParsing(t, me.RCDATA);
			break;
		case c.NOSCRIPT:
			e.options.scriptingEnabled ? e._switchToTextParsing(t, me.RAWTEXT) : (e._insertElement(t, q.HTML), e.insertionMode = C.IN_HEAD_NO_SCRIPT);
			break;
		case c.NOFRAMES:
		case c.STYLE:
			e._switchToTextParsing(t, me.RAWTEXT);
			break;
		case c.SCRIPT:
			e._switchToTextParsing(t, me.SCRIPT_DATA);
			break;
		case c.TEMPLATE:
			e._insertTemplate(t), e.activeFormattingElements.insertMarker(), e.framesetOk = !1, e.insertionMode = C.IN_TEMPLATE, e.tmplInsertionModeStack.unshift(C.IN_TEMPLATE);
			break;
		case c.HEAD:
			e._err(t, w.misplacedStartTagForHeadElement);
			break;
		default: Pn(e, t);
	}
}
function sd(e, t) {
	switch (t.tagID) {
		case c.HEAD:
			e.openElements.pop(), e.insertionMode = C.AFTER_HEAD;
			break;
		case c.BODY:
		case c.BR:
		case c.HTML:
			Pn(e, t);
			break;
		case c.TEMPLATE:
			Vt(e, t);
			break;
		default: e._err(t, w.endTagWithoutMatchingOpenElement);
	}
}
function Vt(e, t) {
	e.openElements.tmplCount > 0 ? (e.openElements.generateImpliedEndTagsThoroughly(), e.openElements.currentTagId !== c.TEMPLATE && e._err(t, w.closingOfElementWithOpenChildElements), e.openElements.popUntilTagNamePopped(c.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode()) : e._err(t, w.endTagWithoutMatchingOpenElement);
}
function Pn(e, t) {
	e.openElements.pop(), e.insertionMode = C.AFTER_HEAD, e._processToken(t);
}
function ad(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.BASEFONT:
		case c.BGSOUND:
		case c.HEAD:
		case c.LINK:
		case c.META:
		case c.NOFRAMES:
		case c.STYLE:
			et(e, t);
			break;
		case c.NOSCRIPT:
			e._err(t, w.nestedNoscriptInHead);
			break;
		default: wn(e, t);
	}
}
function od(e, t) {
	switch (t.tagID) {
		case c.NOSCRIPT:
			e.openElements.pop(), e.insertionMode = C.IN_HEAD;
			break;
		case c.BR:
			wn(e, t);
			break;
		default: e._err(t, w.endTagWithoutMatchingOpenElement);
	}
}
function wn(e, t) {
	const n = t.type === re.EOF ? w.openElementsLeftAfterEof : w.disallowedContentInNoscriptInHead;
	e._err(t, n), e.openElements.pop(), e.insertionMode = C.IN_HEAD, e._processToken(t);
}
function ud(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.BODY:
			e._insertElement(t, q.HTML), e.framesetOk = !1, e.insertionMode = C.IN_BODY;
			break;
		case c.FRAMESET:
			e._insertElement(t, q.HTML), e.insertionMode = C.IN_FRAMESET;
			break;
		case c.BASE:
		case c.BASEFONT:
		case c.BGSOUND:
		case c.LINK:
		case c.META:
		case c.NOFRAMES:
		case c.SCRIPT:
		case c.STYLE:
		case c.TEMPLATE:
		case c.TITLE:
			e._err(t, w.abandonedHeadElementChild), e.openElements.push(e.headElement, c.HEAD), et(e, t), e.openElements.remove(e.headElement);
			break;
		case c.HEAD:
			e._err(t, w.misplacedStartTagForHeadElement);
			break;
		default: xn(e, t);
	}
}
function ld(e, t) {
	switch (t.tagID) {
		case c.BODY:
		case c.HTML:
		case c.BR:
			xn(e, t);
			break;
		case c.TEMPLATE:
			Vt(e, t);
			break;
		default: e._err(t, w.endTagWithoutMatchingOpenElement);
	}
}
function xn(e, t) {
	e._insertFakeElement(k.BODY, c.BODY), e.insertionMode = C.IN_BODY, qr(e, t);
}
function qr(e, t) {
	switch (t.type) {
		case re.CHARACTER:
			Gu(e, t);
			break;
		case re.WHITESPACE_CHARACTER:
			Vu(e, t);
			break;
		case re.COMMENT:
			Zi(e, t);
			break;
		case re.START_TAG:
			_e(e, t);
			break;
		case re.END_TAG:
			Yr(e, t);
			break;
		case re.EOF: ju(e, t);
	}
}
function Vu(e, t) {
	e._reconstructActiveFormattingElements(), e._insertCharacters(t);
}
function Gu(e, t) {
	e._reconstructActiveFormattingElements(), e._insertCharacters(t), e.framesetOk = !1;
}
function cd(e, t) {
	e.openElements.tmplCount === 0 && e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
}
function hd(e, t) {
	const n = e.openElements.tryPeekProperlyNestedBodyElement();
	n && e.openElements.tmplCount === 0 && (e.framesetOk = !1, e.treeAdapter.adoptAttributes(n, t.attrs));
}
function Ed(e, t) {
	const n = e.openElements.tryPeekProperlyNestedBodyElement();
	e.framesetOk && n && (e.treeAdapter.detachNode(n), e.openElements.popAllUpToHtmlElement(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_FRAMESET);
}
function fd(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML);
}
function dd(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e.openElements.currentTagId !== void 0 && Ji.has(e.openElements.currentTagId) && e.openElements.pop(), e._insertElement(t, q.HTML);
}
function md(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML), e.skipNextNewLine = !0, e.framesetOk = !1;
}
function pd(e, t) {
	const n = e.openElements.tmplCount > 0;
	(!e.formElement || n) && (e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML), n || (e.formElement = e.openElements.current));
}
function Td(e, t) {
	e.framesetOk = !1;
	const n = t.tagID;
	for (let r = e.openElements.stackTop; r >= 0; r--) {
		const i = e.openElements.tagIDs[r];
		if (n === c.LI && i === c.LI || (n === c.DD || n === c.DT) && (i === c.DD || i === c.DT)) {
			e.openElements.generateImpliedEndTagsWithExclusion(i), e.openElements.popUntilTagNamePopped(i);
			break;
		}
		if (i !== c.ADDRESS && i !== c.DIV && i !== c.P && e._isSpecialElement(e.openElements.items[r], i)) break;
	}
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML);
}
function gd(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML), e.tokenizer.state = me.PLAINTEXT;
}
function Dd(e, t) {
	e.openElements.hasInScope(c.BUTTON) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(c.BUTTON)), e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML), e.framesetOk = !1;
}
function Ad(e, t) {
	const n = e.activeFormattingElements.getElementEntryInScopeWithTagName(k.A);
	n && (Fs(e, t), e.openElements.remove(n.element), e.activeFormattingElements.removeEntry(n)), e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Cd(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function _d(e, t) {
	e._reconstructActiveFormattingElements(), e.openElements.hasInScope(c.NOBR) && (Fs(e, t), e._reconstructActiveFormattingElements()), e._insertElement(t, q.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Nd(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML), e.activeFormattingElements.insertMarker(), e.framesetOk = !1;
}
function Id(e, t) {
	e.treeAdapter.getDocumentMode(e.document) !== Ge.QUIRKS && e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._insertElement(t, q.HTML), e.framesetOk = !1, e.insertionMode = C.IN_TABLE;
}
function Qu(e, t) {
	e._reconstructActiveFormattingElements(), e._appendElement(t, q.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function Ku(e) {
	const t = Mu(e, $t.TYPE);
	return t != null && t.toLowerCase() === qf;
}
function bd(e, t) {
	e._reconstructActiveFormattingElements(), e._appendElement(t, q.HTML), Ku(t) || (e.framesetOk = !1), t.ackSelfClosing = !0;
}
function Sd(e, t) {
	e._appendElement(t, q.HTML), t.ackSelfClosing = !0;
}
function Fd(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._appendElement(t, q.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function yd(e, t) {
	t.tagName = k.IMG, t.tagID = c.IMG, Qu(e, t);
}
function Ld(e, t) {
	e._insertElement(t, q.HTML), e.skipNextNewLine = !0, e.tokenizer.state = me.RCDATA, e.originalInsertionMode = e.insertionMode, e.framesetOk = !1, e.insertionMode = C.TEXT;
}
function Od(e, t) {
	e.openElements.hasInButtonScope(c.P) && e._closePElement(), e._reconstructActiveFormattingElements(), e.framesetOk = !1, e._switchToTextParsing(t, me.RAWTEXT);
}
function kd(e, t) {
	e.framesetOk = !1, e._switchToTextParsing(t, me.RAWTEXT);
}
function va(e, t) {
	e._switchToTextParsing(t, me.RAWTEXT);
}
function Rd(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML), e.framesetOk = !1, e.insertionMode = e.insertionMode === C.IN_TABLE || e.insertionMode === C.IN_CAPTION || e.insertionMode === C.IN_TABLE_BODY || e.insertionMode === C.IN_ROW || e.insertionMode === C.IN_CELL ? C.IN_SELECT_IN_TABLE : C.IN_SELECT;
}
function Bd(e, t) {
	e.openElements.currentTagId === c.OPTION && e.openElements.pop(), e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML);
}
function Pd(e, t) {
	e.openElements.hasInScope(c.RUBY) && e.openElements.generateImpliedEndTags(), e._insertElement(t, q.HTML);
}
function wd(e, t) {
	e.openElements.hasInScope(c.RUBY) && e.openElements.generateImpliedEndTagsWithExclusion(c.RTC), e._insertElement(t, q.HTML);
}
function xd(e, t) {
	e._reconstructActiveFormattingElements(), Yu(t), Ss(t), t.selfClosing ? e._appendElement(t, q.MATHML) : e._insertElement(t, q.MATHML), t.ackSelfClosing = !0;
}
function Md(e, t) {
	e._reconstructActiveFormattingElements(), zu(t), Ss(t), t.selfClosing ? e._appendElement(t, q.SVG) : e._insertElement(t, q.SVG), t.ackSelfClosing = !0;
}
function Ua(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, q.HTML);
}
function _e(e, t) {
	switch (t.tagID) {
		case c.I:
		case c.S:
		case c.B:
		case c.U:
		case c.EM:
		case c.TT:
		case c.BIG:
		case c.CODE:
		case c.FONT:
		case c.SMALL:
		case c.STRIKE:
		case c.STRONG:
			Cd(e, t);
			break;
		case c.A:
			Ad(e, t);
			break;
		case c.H1:
		case c.H2:
		case c.H3:
		case c.H4:
		case c.H5:
		case c.H6:
			dd(e, t);
			break;
		case c.P:
		case c.DL:
		case c.OL:
		case c.UL:
		case c.DIV:
		case c.DIR:
		case c.NAV:
		case c.MAIN:
		case c.MENU:
		case c.ASIDE:
		case c.CENTER:
		case c.FIGURE:
		case c.FOOTER:
		case c.HEADER:
		case c.HGROUP:
		case c.DIALOG:
		case c.DETAILS:
		case c.ADDRESS:
		case c.ARTICLE:
		case c.SEARCH:
		case c.SECTION:
		case c.SUMMARY:
		case c.FIELDSET:
		case c.BLOCKQUOTE:
		case c.FIGCAPTION:
			fd(e, t);
			break;
		case c.LI:
		case c.DD:
		case c.DT:
			Td(e, t);
			break;
		case c.BR:
		case c.IMG:
		case c.WBR:
		case c.AREA:
		case c.EMBED:
		case c.KEYGEN:
			Qu(e, t);
			break;
		case c.HR:
			Fd(e, t);
			break;
		case c.RB:
		case c.RTC:
			Pd(e, t);
			break;
		case c.RT:
		case c.RP:
			wd(e, t);
			break;
		case c.PRE:
		case c.LISTING:
			md(e, t);
			break;
		case c.XMP:
			Od(e, t);
			break;
		case c.SVG:
			Md(e, t);
			break;
		case c.HTML:
			cd(e, t);
			break;
		case c.BASE:
		case c.LINK:
		case c.META:
		case c.STYLE:
		case c.TITLE:
		case c.SCRIPT:
		case c.BGSOUND:
		case c.BASEFONT:
		case c.TEMPLATE:
			et(e, t);
			break;
		case c.BODY:
			hd(e, t);
			break;
		case c.FORM:
			pd(e, t);
			break;
		case c.NOBR:
			_d(e, t);
			break;
		case c.MATH:
			xd(e, t);
			break;
		case c.TABLE:
			Id(e, t);
			break;
		case c.INPUT:
			bd(e, t);
			break;
		case c.PARAM:
		case c.TRACK:
		case c.SOURCE:
			Sd(e, t);
			break;
		case c.IMAGE:
			yd(e, t);
			break;
		case c.BUTTON:
			Dd(e, t);
			break;
		case c.APPLET:
		case c.OBJECT:
		case c.MARQUEE:
			Nd(e, t);
			break;
		case c.IFRAME:
			kd(e, t);
			break;
		case c.SELECT:
			Rd(e, t);
			break;
		case c.OPTION:
		case c.OPTGROUP:
			Bd(e, t);
			break;
		case c.NOEMBED:
		case c.NOFRAMES:
			va(e, t);
			break;
		case c.FRAMESET:
			Ed(e, t);
			break;
		case c.TEXTAREA:
			Ld(e, t);
			break;
		case c.NOSCRIPT:
			e.options.scriptingEnabled ? va(e, t) : Ua(e, t);
			break;
		case c.PLAINTEXT:
			gd(e, t);
			break;
		case c.COL:
		case c.TH:
		case c.TD:
		case c.TR:
		case c.HEAD:
		case c.FRAME:
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
		case c.CAPTION:
		case c.COLGROUP: break;
		default: Ua(e, t);
	}
}
function vd(e, t) {
	if (e.openElements.hasInScope(c.BODY) && (e.insertionMode = C.AFTER_BODY, e.options.sourceCodeLocationInfo)) {
		const n = e.openElements.tryPeekProperlyNestedBodyElement();
		n && e._setEndLocation(n, t);
	}
}
function Ud(e, t) {
	e.openElements.hasInScope(c.BODY) && (e.insertionMode = C.AFTER_BODY, sl(e, t));
}
function Hd(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n));
}
function $d(e) {
	const t = e.openElements.tmplCount > 0, { formElement: n } = e;
	t || (e.formElement = null), (n || t) && e.openElements.hasInScope(c.FORM) && (e.openElements.generateImpliedEndTags(), t ? e.openElements.popUntilTagNamePopped(c.FORM) : n && e.openElements.remove(n));
}
function qd(e) {
	e.openElements.hasInButtonScope(c.P) || e._insertFakeElement(k.P, c.P), e._closePElement();
}
function Yd(e) {
	e.openElements.hasInListItemScope(c.LI) && (e.openElements.generateImpliedEndTagsWithExclusion(c.LI), e.openElements.popUntilTagNamePopped(c.LI));
}
function zd(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTagsWithExclusion(n), e.openElements.popUntilTagNamePopped(n));
}
function Wd(e) {
	e.openElements.hasNumberedHeaderInScope() && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilNumberedHeaderPopped());
}
function Vd(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker());
}
function Gd(e) {
	e._reconstructActiveFormattingElements(), e._insertFakeElement(k.BR, c.BR), e.openElements.pop(), e.framesetOk = !1;
}
function Xu(e, t) {
	const n = t.tagName, r = t.tagID;
	for (let i = e.openElements.stackTop; i > 0; i--) {
		const s = e.openElements.items[i], a = e.openElements.tagIDs[i];
		if (r === a && (r !== c.UNKNOWN || e.treeAdapter.getTagName(s) === n)) {
			e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.stackTop >= i && e.openElements.shortenToLength(i);
			break;
		}
		if (e._isSpecialElement(s, a)) break;
	}
}
function Yr(e, t) {
	switch (t.tagID) {
		case c.A:
		case c.B:
		case c.I:
		case c.S:
		case c.U:
		case c.EM:
		case c.TT:
		case c.BIG:
		case c.CODE:
		case c.FONT:
		case c.NOBR:
		case c.SMALL:
		case c.STRIKE:
		case c.STRONG:
			Fs(e, t);
			break;
		case c.P:
			qd(e);
			break;
		case c.DL:
		case c.UL:
		case c.OL:
		case c.DIR:
		case c.DIV:
		case c.NAV:
		case c.PRE:
		case c.MAIN:
		case c.MENU:
		case c.ASIDE:
		case c.BUTTON:
		case c.CENTER:
		case c.FIGURE:
		case c.FOOTER:
		case c.HEADER:
		case c.HGROUP:
		case c.DIALOG:
		case c.ADDRESS:
		case c.ARTICLE:
		case c.DETAILS:
		case c.SEARCH:
		case c.SECTION:
		case c.SUMMARY:
		case c.LISTING:
		case c.FIELDSET:
		case c.BLOCKQUOTE:
		case c.FIGCAPTION:
			Hd(e, t);
			break;
		case c.LI:
			Yd(e);
			break;
		case c.DD:
		case c.DT:
			zd(e, t);
			break;
		case c.H1:
		case c.H2:
		case c.H3:
		case c.H4:
		case c.H5:
		case c.H6:
			Wd(e);
			break;
		case c.BR:
			Gd(e);
			break;
		case c.BODY:
			vd(e, t);
			break;
		case c.HTML:
			Ud(e, t);
			break;
		case c.FORM:
			$d(e);
			break;
		case c.APPLET:
		case c.OBJECT:
		case c.MARQUEE:
			Vd(e, t);
			break;
		case c.TEMPLATE:
			Vt(e, t);
			break;
		default: Xu(e, t);
	}
}
function ju(e, t) {
	e.tmplInsertionModeStack.length > 0 ? il(e, t) : ys(e, t);
}
function Qd(e, t) {
	var n;
	t.tagID === c.SCRIPT && ((n = e.scriptHandler) === null || n === void 0 || n.call(e, e.openElements.current)), e.openElements.pop(), e.insertionMode = e.originalInsertionMode;
}
function Kd(e, t) {
	e._err(t, w.eofInElementThatCanContainOnlyText), e.openElements.pop(), e.insertionMode = e.originalInsertionMode, e.onEof(t);
}
function ai(e, t) {
	if (e.openElements.currentTagId !== void 0 && Wu.has(e.openElements.currentTagId)) switch (e.pendingCharacterTokens.length = 0, e.hasNonWhitespacePendingCharacterToken = !1, e.originalInsertionMode = e.insertionMode, e.insertionMode = C.IN_TABLE_TEXT, t.type) {
		case re.CHARACTER:
			Zu(e, t);
			break;
		case re.WHITESPACE_CHARACTER: Ju(e, t);
	}
	else Zn(e, t);
}
function Xd(e, t) {
	e.openElements.clearBackToTableContext(), e.activeFormattingElements.insertMarker(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_CAPTION;
}
function jd(e, t) {
	e.openElements.clearBackToTableContext(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_COLUMN_GROUP;
}
function Jd(e, t) {
	e.openElements.clearBackToTableContext(), e._insertFakeElement(k.COLGROUP, c.COLGROUP), e.insertionMode = C.IN_COLUMN_GROUP, Ls(e, t);
}
function Zd(e, t) {
	e.openElements.clearBackToTableContext(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_TABLE_BODY;
}
function em(e, t) {
	e.openElements.clearBackToTableContext(), e._insertFakeElement(k.TBODY, c.TBODY), e.insertionMode = C.IN_TABLE_BODY, zr(e, t);
}
function tm(e, t) {
	e.openElements.hasInTableScope(c.TABLE) && (e.openElements.popUntilTagNamePopped(c.TABLE), e._resetInsertionMode(), e._processStartTag(t));
}
function nm(e, t) {
	Ku(t) ? e._appendElement(t, q.HTML) : Zn(e, t), t.ackSelfClosing = !0;
}
function rm(e, t) {
	!e.formElement && e.openElements.tmplCount === 0 && (e._insertElement(t, q.HTML), e.formElement = e.openElements.current, e.openElements.pop());
}
function un(e, t) {
	switch (t.tagID) {
		case c.TD:
		case c.TH:
		case c.TR:
			em(e, t);
			break;
		case c.STYLE:
		case c.SCRIPT:
		case c.TEMPLATE:
			et(e, t);
			break;
		case c.COL:
			Jd(e, t);
			break;
		case c.FORM:
			rm(e, t);
			break;
		case c.TABLE:
			tm(e, t);
			break;
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
			Zd(e, t);
			break;
		case c.INPUT:
			nm(e, t);
			break;
		case c.CAPTION:
			Xd(e, t);
			break;
		case c.COLGROUP:
			jd(e, t);
			break;
		default: Zn(e, t);
	}
}
function Qn(e, t) {
	switch (t.tagID) {
		case c.TABLE:
			e.openElements.hasInTableScope(c.TABLE) && (e.openElements.popUntilTagNamePopped(c.TABLE), e._resetInsertionMode());
			break;
		case c.TEMPLATE:
			Vt(e, t);
			break;
		case c.BODY:
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.HTML:
		case c.TBODY:
		case c.TD:
		case c.TFOOT:
		case c.TH:
		case c.THEAD:
		case c.TR: break;
		default: Zn(e, t);
	}
}
function Zn(e, t) {
	const n = e.fosterParentingEnabled;
	e.fosterParentingEnabled = !0, qr(e, t), e.fosterParentingEnabled = n;
}
function Ju(e, t) {
	e.pendingCharacterTokens.push(t);
}
function Zu(e, t) {
	e.pendingCharacterTokens.push(t), e.hasNonWhitespacePendingCharacterToken = !0;
}
function Nn(e, t) {
	let n = 0;
	if (e.hasNonWhitespacePendingCharacterToken) for (; n < e.pendingCharacterTokens.length; n++) Zn(e, e.pendingCharacterTokens[n]);
	else for (; n < e.pendingCharacterTokens.length; n++) e._insertCharacters(e.pendingCharacterTokens[n]);
	e.insertionMode = e.originalInsertionMode, e._processToken(t);
}
const el = /* @__PURE__ */ new Set([
	c.CAPTION,
	c.COL,
	c.COLGROUP,
	c.TBODY,
	c.TD,
	c.TFOOT,
	c.TH,
	c.THEAD,
	c.TR
]);
function im(e, t) {
	const n = t.tagID;
	el.has(n) ? e.openElements.hasInTableScope(c.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(c.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = C.IN_TABLE, un(e, t)) : _e(e, t);
}
function sm(e, t) {
	const n = t.tagID;
	switch (n) {
		case c.CAPTION:
		case c.TABLE:
			e.openElements.hasInTableScope(c.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(c.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = C.IN_TABLE, n === c.TABLE && Qn(e, t));
			break;
		case c.BODY:
		case c.COL:
		case c.COLGROUP:
		case c.HTML:
		case c.TBODY:
		case c.TD:
		case c.TFOOT:
		case c.TH:
		case c.THEAD:
		case c.TR: break;
		default: Yr(e, t);
	}
}
function Ls(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.COL:
			e._appendElement(t, q.HTML), t.ackSelfClosing = !0;
			break;
		case c.TEMPLATE:
			et(e, t);
			break;
		default: yr(e, t);
	}
}
function am(e, t) {
	switch (t.tagID) {
		case c.COLGROUP:
			e.openElements.currentTagId === c.COLGROUP && (e.openElements.pop(), e.insertionMode = C.IN_TABLE);
			break;
		case c.TEMPLATE:
			Vt(e, t);
			break;
		case c.COL: break;
		default: yr(e, t);
	}
}
function yr(e, t) {
	e.openElements.currentTagId === c.COLGROUP && (e.openElements.pop(), e.insertionMode = C.IN_TABLE, e._processToken(t));
}
function zr(e, t) {
	switch (t.tagID) {
		case c.TR:
			e.openElements.clearBackToTableBodyContext(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_ROW;
			break;
		case c.TH:
		case c.TD:
			e.openElements.clearBackToTableBodyContext(), e._insertFakeElement(k.TR, c.TR), e.insertionMode = C.IN_ROW, Wr(e, t);
			break;
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
			e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE, un(e, t));
			break;
		default: un(e, t);
	}
}
function es(e, t) {
	const n = t.tagID;
	switch (t.tagID) {
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
			e.openElements.hasInTableScope(n) && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE);
			break;
		case c.TABLE:
			e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE, Qn(e, t));
			break;
		case c.BODY:
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.HTML:
		case c.TD:
		case c.TH:
		case c.TR: break;
		default: Qn(e, t);
	}
}
function Wr(e, t) {
	switch (t.tagID) {
		case c.TH:
		case c.TD:
			e.openElements.clearBackToTableRowContext(), e._insertElement(t, q.HTML), e.insertionMode = C.IN_CELL, e.activeFormattingElements.insertMarker();
			break;
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
		case c.TR:
			e.openElements.hasInTableScope(c.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE_BODY, zr(e, t));
			break;
		default: un(e, t);
	}
}
function tl(e, t) {
	switch (t.tagID) {
		case c.TR:
			e.openElements.hasInTableScope(c.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE_BODY);
			break;
		case c.TABLE:
			e.openElements.hasInTableScope(c.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE_BODY, es(e, t));
			break;
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
			(e.openElements.hasInTableScope(t.tagID) || e.openElements.hasInTableScope(c.TR)) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = C.IN_TABLE_BODY, es(e, t));
			break;
		case c.BODY:
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.HTML:
		case c.TD:
		case c.TH: break;
		default: Qn(e, t);
	}
}
function om(e, t) {
	const n = t.tagID;
	el.has(n) ? (e.openElements.hasInTableScope(c.TD) || e.openElements.hasInTableScope(c.TH)) && (e._closeTableCell(), Wr(e, t)) : _e(e, t);
}
function um(e, t) {
	const n = t.tagID;
	switch (n) {
		case c.TD:
		case c.TH:
			e.openElements.hasInTableScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = C.IN_ROW);
			break;
		case c.TABLE:
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
		case c.TR:
			e.openElements.hasInTableScope(n) && (e._closeTableCell(), tl(e, t));
			break;
		case c.BODY:
		case c.CAPTION:
		case c.COL:
		case c.COLGROUP:
		case c.HTML: break;
		default: Yr(e, t);
	}
}
function nl(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.OPTION:
			e.openElements.currentTagId === c.OPTION && e.openElements.pop(), e._insertElement(t, q.HTML);
			break;
		case c.OPTGROUP:
			e.openElements.currentTagId === c.OPTION && e.openElements.pop(), e.openElements.currentTagId === c.OPTGROUP && e.openElements.pop(), e._insertElement(t, q.HTML);
			break;
		case c.HR:
			e.openElements.currentTagId === c.OPTION && e.openElements.pop(), e.openElements.currentTagId === c.OPTGROUP && e.openElements.pop(), e._appendElement(t, q.HTML), t.ackSelfClosing = !0;
			break;
		case c.INPUT:
		case c.KEYGEN:
		case c.TEXTAREA:
		case c.SELECT:
			e.openElements.hasInSelectScope(c.SELECT) && (e.openElements.popUntilTagNamePopped(c.SELECT), e._resetInsertionMode(), t.tagID !== c.SELECT && e._processStartTag(t));
			break;
		case c.SCRIPT:
		case c.TEMPLATE: et(e, t);
	}
}
function rl(e, t) {
	switch (t.tagID) {
		case c.OPTGROUP:
			e.openElements.stackTop > 0 && e.openElements.currentTagId === c.OPTION && e.openElements.tagIDs[e.openElements.stackTop - 1] === c.OPTGROUP && e.openElements.pop(), e.openElements.currentTagId === c.OPTGROUP && e.openElements.pop();
			break;
		case c.OPTION:
			e.openElements.currentTagId === c.OPTION && e.openElements.pop();
			break;
		case c.SELECT:
			e.openElements.hasInSelectScope(c.SELECT) && (e.openElements.popUntilTagNamePopped(c.SELECT), e._resetInsertionMode());
			break;
		case c.TEMPLATE: Vt(e, t);
	}
}
function lm(e, t) {
	const n = t.tagID;
	n === c.CAPTION || n === c.TABLE || n === c.TBODY || n === c.TFOOT || n === c.THEAD || n === c.TR || n === c.TD || n === c.TH ? (e.openElements.popUntilTagNamePopped(c.SELECT), e._resetInsertionMode(), e._processStartTag(t)) : nl(e, t);
}
function cm(e, t) {
	const n = t.tagID;
	n === c.CAPTION || n === c.TABLE || n === c.TBODY || n === c.TFOOT || n === c.THEAD || n === c.TR || n === c.TD || n === c.TH ? e.openElements.hasInTableScope(n) && (e.openElements.popUntilTagNamePopped(c.SELECT), e._resetInsertionMode(), e.onEndTag(t)) : rl(e, t);
}
function hm(e, t) {
	switch (t.tagID) {
		case c.BASE:
		case c.BASEFONT:
		case c.BGSOUND:
		case c.LINK:
		case c.META:
		case c.NOFRAMES:
		case c.SCRIPT:
		case c.STYLE:
		case c.TEMPLATE:
		case c.TITLE:
			et(e, t);
			break;
		case c.CAPTION:
		case c.COLGROUP:
		case c.TBODY:
		case c.TFOOT:
		case c.THEAD:
			e.tmplInsertionModeStack[0] = C.IN_TABLE, e.insertionMode = C.IN_TABLE, un(e, t);
			break;
		case c.COL:
			e.tmplInsertionModeStack[0] = C.IN_COLUMN_GROUP, e.insertionMode = C.IN_COLUMN_GROUP, Ls(e, t);
			break;
		case c.TR:
			e.tmplInsertionModeStack[0] = C.IN_TABLE_BODY, e.insertionMode = C.IN_TABLE_BODY, zr(e, t);
			break;
		case c.TD:
		case c.TH:
			e.tmplInsertionModeStack[0] = C.IN_ROW, e.insertionMode = C.IN_ROW, Wr(e, t);
			break;
		default: e.tmplInsertionModeStack[0] = C.IN_BODY, e.insertionMode = C.IN_BODY, _e(e, t);
	}
}
function Em(e, t) {
	t.tagID === c.TEMPLATE && Vt(e, t);
}
function il(e, t) {
	e.openElements.tmplCount > 0 ? (e.openElements.popUntilTagNamePopped(c.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.shift(), e._resetInsertionMode(), e.onEof(t)) : ys(e, t);
}
function fm(e, t) {
	t.tagID === c.HTML ? _e(e, t) : Lr(e, t);
}
function sl(e, t) {
	var n;
	if (t.tagID === c.HTML) {
		if (e.fragmentContext || (e.insertionMode = C.AFTER_AFTER_BODY), e.options.sourceCodeLocationInfo && e.openElements.tagIDs[0] === c.HTML) {
			e._setEndLocation(e.openElements.items[0], t);
			const r = e.openElements.items[1];
			r && ((n = e.treeAdapter.getNodeSourceCodeLocation(r)) === null || n === void 0 || !n.endTag) && e._setEndLocation(r, t);
		}
	} else Lr(e, t);
}
function Lr(e, t) {
	e.insertionMode = C.IN_BODY, qr(e, t);
}
function dm(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.FRAMESET:
			e._insertElement(t, q.HTML);
			break;
		case c.FRAME:
			e._appendElement(t, q.HTML), t.ackSelfClosing = !0;
			break;
		case c.NOFRAMES: et(e, t);
	}
}
function mm(e, t) {
	t.tagID === c.FRAMESET && !e.openElements.isRootHtmlElementCurrent() && (e.openElements.pop(), !e.fragmentContext && e.openElements.currentTagId !== c.FRAMESET && (e.insertionMode = C.AFTER_FRAMESET));
}
function pm(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.NOFRAMES: et(e, t);
	}
}
function Tm(e, t) {
	t.tagID === c.HTML && (e.insertionMode = C.AFTER_AFTER_FRAMESET);
}
function gm(e, t) {
	t.tagID === c.HTML ? _e(e, t) : Cr(e, t);
}
function Cr(e, t) {
	e.insertionMode = C.IN_BODY, qr(e, t);
}
function Dm(e, t) {
	switch (t.tagID) {
		case c.HTML:
			_e(e, t);
			break;
		case c.NOFRAMES: et(e, t);
	}
}
function Am(e, t) {
	t.chars = "�", e._insertCharacters(t);
}
function Cm(e, t) {
	e._insertCharacters(t), e.framesetOk = !1;
}
function al(e) {
	for (; e.treeAdapter.getNamespaceURI(e.openElements.current) !== q.HTML && e.openElements.currentTagId !== void 0 && !e._isIntegrationPoint(e.openElements.currentTagId, e.openElements.current);) e.openElements.pop();
}
function _m(e, t) {
	if (Mf(t)) al(e), e._startTagOutsideForeignContent(t);
	else {
		const n = e._getAdjustedCurrentElement(), r = e.treeAdapter.getNamespaceURI(n);
		r === q.MATHML ? Yu(t) : r === q.SVG && (vf(t), zu(t)), Ss(t), t.selfClosing ? e._appendElement(t, r) : e._insertElement(t, r), t.ackSelfClosing = !0;
	}
}
function Nm(e, t) {
	if (t.tagID === c.P || t.tagID === c.BR) {
		al(e), e._endTagOutsideForeignContent(t);
		return;
	}
	for (let n = e.openElements.stackTop; n > 0; n--) {
		const r = e.openElements.items[n];
		if (e.treeAdapter.getNamespaceURI(r) === q.HTML) {
			e._endTagOutsideForeignContent(t);
			break;
		}
		const i = e.treeAdapter.getTagName(r);
		if (i.toLowerCase() === t.tagName) {
			t.tagName = i, e.openElements.shortenToLength(n);
			break;
		}
	}
}
k.AREA, k.BASE, k.BASEFONT, k.BGSOUND, k.BR, k.COL, k.EMBED, k.FRAME, k.HR, k.IMG, k.INPUT, k.KEYGEN, k.LINK, k.META, k.PARAM, k.SOURCE, k.TRACK, k.WBR;
const Vr = ol("end"), Et = ol("start");
function ol(e) {
	return t;
	function t(n) {
		const r = n && n.position && n.position[e] || {};
		if (typeof r.line == "number" && r.line > 0 && typeof r.column == "number" && r.column > 0) return {
			line: r.line,
			column: r.column,
			offset: typeof r.offset == "number" && r.offset > -1 ? r.offset : void 0
		};
	}
}
function ul(e) {
	const t = Et(e), n = Vr(e);
	if (t && n) return {
		start: t,
		end: n
	};
}
const Im = /<(\/?)(iframe|noembed|noframes|plaintext|script|style|textarea|title|xmp)(?=[\t\n\f\r />])/gi, bm = /* @__PURE__ */ new Set([
	"mdxFlowExpression",
	"mdxJsxFlowElement",
	"mdxJsxTextElement",
	"mdxTextExpression",
	"mdxjsEsm"
]), Ha = {
	sourceCodeLocationInfo: !0,
	scriptingEnabled: !1
};
function ll(e, t) {
	const n = wm(e), r = Is("type", {
		handlers: {
			root: Sm,
			element: Fm,
			text: ym,
			comment: hl,
			doctype: Lm,
			raw: km
		},
		unknown: Rm
	}), i = {
		parser: n ? new Ma(Ha) : Ma.getFragmentParser(void 0, Ha),
		handle(o) {
			r(o, i);
		},
		stitches: !1,
		options: t || {}
	};
	r(e, i), pn(i, Et());
	const a = Ou(n ? i.parser.document : i.parser.getFragment(), { file: i.options.file });
	return i.stitches && Ae(a, "comment", function(o, l, h) {
		const E = o;
		if (E.value.stitch && h && l !== void 0) {
			const f = h.children;
			return f[l] = E.value.stitch, l;
		}
	}), a.type === "root" && a.children.length === 1 && a.children[0].type === e.type ? a.children[0] : a;
}
function cl(e, t) {
	let n = -1;
	if (e) for (; ++n < e.length;) t.handle(e[n]);
}
function Sm(e, t) {
	cl(e.children, t);
}
function Fm(e, t) {
	Bm(e, t), cl(e.children, t), Pm(e, t);
}
function ym(e, t) {
	t.parser.tokenizer.state > 4 && (t.parser.tokenizer.state = 0);
	const n = {
		type: re.CHARACTER,
		chars: e.value,
		location: er(e)
	};
	pn(t, Et(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken);
}
function Lm(e, t) {
	const n = {
		type: re.DOCTYPE,
		name: "html",
		forceQuirks: !1,
		publicId: "",
		systemId: "",
		location: er(e)
	};
	pn(t, Et(e)), t.parser.currentToken = n, t.parser._processToken(t.parser.currentToken);
}
function Om(e, t) {
	t.stitches = !0;
	const n = xm(e);
	"children" in e && "children" in n && (n.children = ll({
		type: "root",
		children: e.children
	}, t.options).children), hl({
		type: "comment",
		value: { stitch: n }
	}, t);
}
function hl(e, t) {
	const n = e.value, r = {
		type: re.COMMENT,
		data: n,
		location: er(e)
	};
	pn(t, Et(e)), t.parser.currentToken = r, t.parser._processToken(t.parser.currentToken);
}
function km(e, t) {
	if (t.parser.tokenizer.preprocessor.html = "", t.parser.tokenizer.preprocessor.pos = -1, t.parser.tokenizer.preprocessor.lastGapPos = -2, t.parser.tokenizer.preprocessor.gapStack = [], t.parser.tokenizer.preprocessor.skipNextNewLine = !1, t.parser.tokenizer.preprocessor.lastChunkWritten = !1, t.parser.tokenizer.preprocessor.endOfChunkHit = !1, t.parser.tokenizer.preprocessor.isEol = !1, El(t, Et(e)), t.parser.tokenizer.write(t.options.tagfilter ? e.value.replace(Im, "&lt;$1$2") : e.value, !1), t.parser.tokenizer._runParsingLoop(), t.parser.tokenizer.state === 72 || t.parser.tokenizer.state === 78) {
		t.parser.tokenizer.preprocessor.lastChunkWritten = !0;
		const n = t.parser.tokenizer._consume();
		t.parser.tokenizer._callState(n);
	}
}
function Rm(e, t) {
	const n = e;
	if (t.options.passThrough && t.options.passThrough.includes(n.type)) Om(n, t);
	else {
		let r = "";
		throw bm.has(n.type) && (r = ". It looks like you are using MDX nodes with `hast-util-raw` (or `rehype-raw`). If you use this because you are using remark or rehype plugins that inject `'html'` nodes, then please raise an issue with that plugin, as its a bad and slow idea. If you use this because you are using markdown syntax, then you have to configure this utility (or plugin) to pass through these nodes (see `passThrough` in docs), but you can also migrate to use the MDX syntax"), /* @__PURE__ */ new Error("Cannot compile `" + n.type + "` node" + r);
	}
}
function pn(e, t) {
	El(e, t);
	const n = e.parser.tokenizer.currentCharacterToken;
	n && n.location && (n.location.endLine = e.parser.tokenizer.preprocessor.line, n.location.endCol = e.parser.tokenizer.preprocessor.col + 1, n.location.endOffset = e.parser.tokenizer.preprocessor.offset + 1, e.parser.currentToken = n, e.parser._processToken(e.parser.currentToken)), e.parser.tokenizer.paused = !1, e.parser.tokenizer.inLoop = !1, e.parser.tokenizer.active = !1, e.parser.tokenizer.returnState = me.DATA, e.parser.tokenizer.charRefCode = -1, e.parser.tokenizer.consumedAfterSnapshot = -1, e.parser.tokenizer.currentLocation = null, e.parser.tokenizer.currentCharacterToken = null, e.parser.tokenizer.currentToken = null, e.parser.tokenizer.currentAttr = {
		name: "",
		value: ""
	};
}
function El(e, t) {
	if (t && t.offset !== void 0) {
		const n = {
			startLine: t.line,
			startCol: t.column,
			startOffset: t.offset,
			endLine: -1,
			endCol: -1,
			endOffset: -1
		};
		e.parser.tokenizer.preprocessor.lineStartPos = -t.column + 1, e.parser.tokenizer.preprocessor.droppedBufferSize = t.offset, e.parser.tokenizer.preprocessor.line = t.line, e.parser.tokenizer.currentLocation = n;
	}
}
function Bm(e, t) {
	const n = e.tagName.toLowerCase();
	if (t.parser.tokenizer.state === me.PLAINTEXT) return;
	pn(t, Et(e));
	const r = t.parser.openElements.current;
	let i = "namespaceURI" in r ? r.namespaceURI : Nt.html;
	i === Nt.html && n === "svg" && (i = Nt.svg);
	const s = $E({
		...e,
		children: []
	}, { space: i === Nt.svg ? "svg" : "html" }), a = {
		type: re.START_TAG,
		tagName: n,
		tagID: mn(n),
		selfClosing: !1,
		ackSelfClosing: !1,
		attrs: "attrs" in s ? s.attrs : [],
		location: er(e)
	};
	t.parser.currentToken = a, t.parser._processToken(t.parser.currentToken), t.parser.tokenizer.lastStartTagName = n;
}
function Pm(e, t) {
	const n = e.tagName.toLowerCase();
	if (!t.parser.tokenizer.inForeignNode && Bu.includes(n) || t.parser.tokenizer.state === me.PLAINTEXT) return;
	pn(t, Vr(e));
	const r = {
		type: re.END_TAG,
		tagName: n,
		tagID: mn(n),
		selfClosing: !1,
		ackSelfClosing: !1,
		attrs: [],
		location: er(e)
	};
	t.parser.currentToken = r, t.parser._processToken(t.parser.currentToken), n === t.parser.tokenizer.lastStartTagName && (t.parser.tokenizer.state === me.RCDATA || t.parser.tokenizer.state === me.RAWTEXT || t.parser.tokenizer.state === me.SCRIPT_DATA) && (t.parser.tokenizer.state = me.DATA);
}
function wm(e) {
	const t = e.type === "root" ? e.children[0] : e;
	return !!(t && (t.type === "doctype" || t.type === "element" && t.tagName.toLowerCase() === "html"));
}
function er(e) {
	const t = Et(e) || {
		line: void 0,
		column: void 0,
		offset: void 0
	}, n = Vr(e) || {
		line: void 0,
		column: void 0,
		offset: void 0
	};
	return {
		startLine: t.line,
		startCol: t.column,
		startOffset: t.offset,
		endLine: n.line,
		endCol: n.column,
		endOffset: n.offset
	};
}
function xm(e) {
	return "children" in e ? Yt({
		...e,
		children: []
	}) : Yt(e);
}
function Mm(e) {
	return function(t, n) {
		return ll(t, {
			...e,
			file: n
		});
	};
}
const Lt = [
	"ariaDescribedBy",
	"ariaLabel",
	"ariaLabelledBy"
], sn = {
	ancestors: {
		tbody: ["table"],
		td: ["table"],
		th: ["table"],
		thead: ["table"],
		tfoot: ["table"],
		tr: ["table"]
	},
	attributes: {
		a: [
			...Lt,
			"dataFootnoteBackref",
			"dataFootnoteRef",
			["className", "data-footnote-backref"],
			"href"
		],
		blockquote: ["cite"],
		code: [["className", /^language-./]],
		del: ["cite"],
		div: ["itemScope", "itemType"],
		dl: [...Lt],
		h2: [["className", "sr-only"]],
		img: [
			...Lt,
			"longDesc",
			"src"
		],
		input: [["disabled", !0], ["type", "checkbox"]],
		ins: ["cite"],
		li: [["className", "task-list-item"]],
		ol: [...Lt, ["className", "contains-task-list"]],
		q: ["cite"],
		section: ["dataFootnotes", ["className", "footnotes"]],
		source: ["srcSet"],
		summary: [...Lt],
		table: [...Lt],
		ul: [...Lt, ["className", "contains-task-list"]],
		"*": [
			"abbr",
			"accept",
			"acceptCharset",
			"accessKey",
			"action",
			"align",
			"alt",
			"axis",
			"border",
			"cellPadding",
			"cellSpacing",
			"char",
			"charOff",
			"charSet",
			"checked",
			"clear",
			"colSpan",
			"color",
			"cols",
			"compact",
			"coords",
			"dateTime",
			"dir",
			"encType",
			"frame",
			"hSpace",
			"headers",
			"height",
			"hrefLang",
			"htmlFor",
			"id",
			"isMap",
			"itemProp",
			"label",
			"lang",
			"maxLength",
			"media",
			"method",
			"multiple",
			"name",
			"noHref",
			"noShade",
			"noWrap",
			"open",
			"prompt",
			"readOnly",
			"rev",
			"rowSpan",
			"rows",
			"rules",
			"scope",
			"selected",
			"shape",
			"size",
			"span",
			"start",
			"summary",
			"tabIndex",
			"title",
			"useMap",
			"vAlign",
			"value",
			"width"
		]
	},
	clobber: [
		"ariaDescribedBy",
		"ariaLabelledBy",
		"id",
		"name"
	],
	clobberPrefix: "user-content-",
	protocols: {
		cite: ["http", "https"],
		href: [
			"http",
			"https",
			"irc",
			"ircs",
			"mailto",
			"xmpp"
		],
		longDesc: ["http", "https"],
		src: ["http", "https"]
	},
	required: { input: {
		disabled: !0,
		type: "checkbox"
	} },
	strip: ["script"],
	tagNames: [
		"a",
		"b",
		"blockquote",
		"br",
		"code",
		"dd",
		"del",
		"details",
		"div",
		"dl",
		"dt",
		"em",
		"h1",
		"h2",
		"h3",
		"h4",
		"h5",
		"h6",
		"hr",
		"i",
		"img",
		"input",
		"ins",
		"kbd",
		"li",
		"ol",
		"p",
		"picture",
		"pre",
		"q",
		"rp",
		"rt",
		"ruby",
		"s",
		"samp",
		"section",
		"source",
		"span",
		"strike",
		"strong",
		"sub",
		"summary",
		"sup",
		"table",
		"tbody",
		"td",
		"tfoot",
		"th",
		"thead",
		"tr",
		"tt",
		"ul",
		"var"
	]
}, Ct = {}.hasOwnProperty;
function vm(e, t) {
	let n = {
		type: "root",
		children: []
	};
	const r = fl({
		schema: t ? {
			...sn,
			...t
		} : sn,
		stack: []
	}, e);
	return r && (Array.isArray(r) ? r.length === 1 ? n = r[0] : n.children = r : n = r), n;
}
function fl(e, t) {
	if (t && typeof t == "object") {
		const n = t;
		switch (typeof n.type == "string" ? n.type : "") {
			case "comment": return Um(e, n);
			case "doctype": return Hm(e, n);
			case "element": return $m(e, n);
			case "root": return qm(e, n);
			case "text": return Ym(e, n);
		}
	}
}
function Um(e, t) {
	if (e.schema.allowComments) {
		const n = typeof t.value == "string" ? t.value : "", r = n.indexOf("-->"), i = {
			type: "comment",
			value: r < 0 ? n : n.slice(0, r)
		};
		return tr(i, t), i;
	}
}
function Hm(e, t) {
	if (e.schema.allowDoctypes) {
		const n = { type: "doctype" };
		return tr(n, t), n;
	}
}
function $m(e, t) {
	const n = typeof t.tagName == "string" ? t.tagName : "";
	e.stack.push(n);
	const r = dl(e, t.children), i = zm(e, t.properties);
	e.stack.pop();
	let s = !1;
	if (n && n !== "*" && (!e.schema.tagNames || e.schema.tagNames.includes(n)) && (s = !0, e.schema.ancestors && Ct.call(e.schema.ancestors, n))) {
		const o = e.schema.ancestors[n];
		let l = -1;
		for (s = !1; ++l < o.length;) e.stack.includes(o[l]) && (s = !0);
	}
	if (!s) return e.schema.strip && !e.schema.strip.includes(n) ? r : void 0;
	const a = {
		type: "element",
		tagName: n,
		properties: i,
		children: r
	};
	return tr(a, t), a;
}
function qm(e, t) {
	const n = {
		type: "root",
		children: dl(e, t.children)
	};
	return tr(n, t), n;
}
function Ym(e, t) {
	const n = {
		type: "text",
		value: typeof t.value == "string" ? t.value : ""
	};
	return tr(n, t), n;
}
function dl(e, t) {
	const n = [];
	if (Array.isArray(t)) {
		const r = t;
		let i = -1;
		for (; ++i < r.length;) {
			const s = fl(e, r[i]);
			s && (Array.isArray(s) ? n.push(...s) : n.push(s));
		}
	}
	return n;
}
function zm(e, t) {
	const n = e.stack[e.stack.length - 1], r = e.schema.attributes, i = e.schema.required, s = r && Ct.call(r, n) ? r[n] : void 0, a = r && Ct.call(r, "*") ? r["*"] : void 0, o = t && typeof t == "object" ? t : {}, l = {};
	let h;
	for (h in o) if (Ct.call(o, h)) {
		const E = o[h];
		let f = $a(e, qa(s, h), h, E);
		f == null && (f = $a(e, qa(a, h), h, E)), f != null && (l[h] = f);
	}
	if (i && Ct.call(i, n)) {
		const E = i[n];
		for (h in E) Ct.call(E, h) && !Ct.call(l, h) && (l[h] = E[h]);
	}
	return l;
}
function $a(e, t, n, r) {
	return t ? Array.isArray(r) ? Wm(e, t, n, r) : ml(e, t, n, r) : void 0;
}
function Wm(e, t, n, r) {
	let i = -1;
	const s = [];
	for (; ++i < r.length;) {
		const a = ml(e, t, n, r[i]);
		(typeof a == "number" || typeof a == "string") && s.push(a);
	}
	return s;
}
function ml(e, t, n, r) {
	if (!(typeof r != "boolean" && typeof r != "number" && typeof r != "string") && Vm(e, n, r)) {
		if (typeof t == "object" && t.length > 1) {
			let i = !1, s = 0;
			for (; ++s < t.length;) {
				const a = t[s];
				if (a && typeof a == "object" && "flags" in a) {
					if (a.test(String(r))) {
						i = !0;
						break;
					}
				} else if (a === r) {
					i = !0;
					break;
				}
			}
			if (!i) return;
		}
		return e.schema.clobber && e.schema.clobberPrefix && e.schema.clobber.includes(n) ? e.schema.clobberPrefix + r : r;
	}
}
function Vm(e, t, n) {
	const r = e.schema.protocols && Ct.call(e.schema.protocols, t) ? e.schema.protocols[t] : void 0;
	if (!r || r.length === 0) return !0;
	const i = String(n), s = i.indexOf(":"), a = i.indexOf("?"), o = i.indexOf("#"), l = i.indexOf("/");
	if (s < 0 || l > -1 && s > l || a > -1 && s > a || o > -1 && s > o) return !0;
	let h = -1;
	for (; ++h < r.length;) {
		const E = r[h];
		if (s === E.length && i.slice(0, E.length) === E) return !0;
	}
	return !1;
}
function tr(e, t) {
	const n = ul(t);
	t.data && (e.data = Yt(t.data)), n && (e.position = n);
}
function qa(e, t) {
	let n, r = -1;
	if (e) for (; ++r < e.length;) {
		const i = e[r], s = typeof i == "string" ? i : i[0];
		if (s === t) return i;
		s === "data*" && (n = i);
	}
	if (t.length > 4 && t.slice(0, 4).toLowerCase() === "data") return n;
}
function Gm(e) {
	return function(t) {
		return vm(t, e);
	};
}
const Qm = /["&'<>`]/g, Km = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g, Xm = /[\x01-\t\v\f\x0E-\x1F\x7F\x81\x8D\x8F\x90\x9D\xA0-\uFFFF]/g, jm = /[|\\{}()[\]^$+*?.]/g, Ya = /* @__PURE__ */ new WeakMap();
function pl(e, t) {
	if (e = e.replace(t.subset ? Jm(t.subset) : Qm, r), t.subset || t.escapeOnly) return e;
	return e.replace(Km, n).replace(Xm, r);
	function n(i, s, a) {
		return t.format((i.charCodeAt(0) - 55296) * 1024 + i.charCodeAt(1) - 56320 + 65536, a.charCodeAt(s + 2), t);
	}
	function r(i, s, a) {
		return t.format(i.charCodeAt(0), a.charCodeAt(s + 1), t);
	}
}
function Jm(e) {
	let t = Ya.get(e);
	return t || (t = Zm(e), Ya.set(e, t)), t;
}
function Zm(e) {
	const t = [];
	let n = -1;
	for (; ++n < e.length;) t.push(e[n].replace(jm, "\\$&"));
	return new RegExp("(?:" + t.join("|") + ")", "g");
}
const ep = /[\dA-Fa-f]/;
function tp(e, t, n) {
	const r = "&#x" + e.toString(16).toUpperCase();
	return n && t && !ep.test(String.fromCharCode(t)) ? r : r + ";";
}
const np = /\d/;
function rp(e, t, n) {
	const r = "&#" + String(e);
	return n && t && !np.test(String.fromCharCode(t)) ? r : r + ";";
}
const Tl = [
	"AElig",
	"AMP",
	"Aacute",
	"Acirc",
	"Agrave",
	"Aring",
	"Atilde",
	"Auml",
	"COPY",
	"Ccedil",
	"ETH",
	"Eacute",
	"Ecirc",
	"Egrave",
	"Euml",
	"GT",
	"Iacute",
	"Icirc",
	"Igrave",
	"Iuml",
	"LT",
	"Ntilde",
	"Oacute",
	"Ocirc",
	"Ograve",
	"Oslash",
	"Otilde",
	"Ouml",
	"QUOT",
	"REG",
	"THORN",
	"Uacute",
	"Ucirc",
	"Ugrave",
	"Uuml",
	"Yacute",
	"aacute",
	"acirc",
	"acute",
	"aelig",
	"agrave",
	"amp",
	"aring",
	"atilde",
	"auml",
	"brvbar",
	"ccedil",
	"cedil",
	"cent",
	"copy",
	"curren",
	"deg",
	"divide",
	"eacute",
	"ecirc",
	"egrave",
	"eth",
	"euml",
	"frac12",
	"frac14",
	"frac34",
	"gt",
	"iacute",
	"icirc",
	"iexcl",
	"igrave",
	"iquest",
	"iuml",
	"laquo",
	"lt",
	"macr",
	"micro",
	"middot",
	"nbsp",
	"not",
	"ntilde",
	"oacute",
	"ocirc",
	"ograve",
	"ordf",
	"ordm",
	"oslash",
	"otilde",
	"ouml",
	"para",
	"plusmn",
	"pound",
	"quot",
	"raquo",
	"reg",
	"sect",
	"shy",
	"sup1",
	"sup2",
	"sup3",
	"szlig",
	"thorn",
	"times",
	"uacute",
	"ucirc",
	"ugrave",
	"uml",
	"uuml",
	"yacute",
	"yen",
	"yuml"
], oi = {
	nbsp: "\xA0",
	iexcl: "¡",
	cent: "¢",
	pound: "£",
	curren: "¤",
	yen: "¥",
	brvbar: "¦",
	sect: "§",
	uml: "¨",
	copy: "©",
	ordf: "ª",
	laquo: "«",
	not: "¬",
	shy: "­",
	reg: "®",
	macr: "¯",
	deg: "°",
	plusmn: "±",
	sup2: "²",
	sup3: "³",
	acute: "´",
	micro: "µ",
	para: "¶",
	middot: "·",
	cedil: "¸",
	sup1: "¹",
	ordm: "º",
	raquo: "»",
	frac14: "¼",
	frac12: "½",
	frac34: "¾",
	iquest: "¿",
	Agrave: "À",
	Aacute: "Á",
	Acirc: "Â",
	Atilde: "Ã",
	Auml: "Ä",
	Aring: "Å",
	AElig: "Æ",
	Ccedil: "Ç",
	Egrave: "È",
	Eacute: "É",
	Ecirc: "Ê",
	Euml: "Ë",
	Igrave: "Ì",
	Iacute: "Í",
	Icirc: "Î",
	Iuml: "Ï",
	ETH: "Ð",
	Ntilde: "Ñ",
	Ograve: "Ò",
	Oacute: "Ó",
	Ocirc: "Ô",
	Otilde: "Õ",
	Ouml: "Ö",
	times: "×",
	Oslash: "Ø",
	Ugrave: "Ù",
	Uacute: "Ú",
	Ucirc: "Û",
	Uuml: "Ü",
	Yacute: "Ý",
	THORN: "Þ",
	szlig: "ß",
	agrave: "à",
	aacute: "á",
	acirc: "â",
	atilde: "ã",
	auml: "ä",
	aring: "å",
	aelig: "æ",
	ccedil: "ç",
	egrave: "è",
	eacute: "é",
	ecirc: "ê",
	euml: "ë",
	igrave: "ì",
	iacute: "í",
	icirc: "î",
	iuml: "ï",
	eth: "ð",
	ntilde: "ñ",
	ograve: "ò",
	oacute: "ó",
	ocirc: "ô",
	otilde: "õ",
	ouml: "ö",
	divide: "÷",
	oslash: "ø",
	ugrave: "ù",
	uacute: "ú",
	ucirc: "û",
	uuml: "ü",
	yacute: "ý",
	thorn: "þ",
	yuml: "ÿ",
	fnof: "ƒ",
	Alpha: "Α",
	Beta: "Β",
	Gamma: "Γ",
	Delta: "Δ",
	Epsilon: "Ε",
	Zeta: "Ζ",
	Eta: "Η",
	Theta: "Θ",
	Iota: "Ι",
	Kappa: "Κ",
	Lambda: "Λ",
	Mu: "Μ",
	Nu: "Ν",
	Xi: "Ξ",
	Omicron: "Ο",
	Pi: "Π",
	Rho: "Ρ",
	Sigma: "Σ",
	Tau: "Τ",
	Upsilon: "Υ",
	Phi: "Φ",
	Chi: "Χ",
	Psi: "Ψ",
	Omega: "Ω",
	alpha: "α",
	beta: "β",
	gamma: "γ",
	delta: "δ",
	epsilon: "ε",
	zeta: "ζ",
	eta: "η",
	theta: "θ",
	iota: "ι",
	kappa: "κ",
	lambda: "λ",
	mu: "μ",
	nu: "ν",
	xi: "ξ",
	omicron: "ο",
	pi: "π",
	rho: "ρ",
	sigmaf: "ς",
	sigma: "σ",
	tau: "τ",
	upsilon: "υ",
	phi: "φ",
	chi: "χ",
	psi: "ψ",
	omega: "ω",
	thetasym: "ϑ",
	upsih: "ϒ",
	piv: "ϖ",
	bull: "•",
	hellip: "…",
	prime: "′",
	Prime: "″",
	oline: "‾",
	frasl: "⁄",
	weierp: "℘",
	image: "ℑ",
	real: "ℜ",
	trade: "™",
	alefsym: "ℵ",
	larr: "←",
	uarr: "↑",
	rarr: "→",
	darr: "↓",
	harr: "↔",
	crarr: "↵",
	lArr: "⇐",
	uArr: "⇑",
	rArr: "⇒",
	dArr: "⇓",
	hArr: "⇔",
	forall: "∀",
	part: "∂",
	exist: "∃",
	empty: "∅",
	nabla: "∇",
	isin: "∈",
	notin: "∉",
	ni: "∋",
	prod: "∏",
	sum: "∑",
	minus: "−",
	lowast: "∗",
	radic: "√",
	prop: "∝",
	infin: "∞",
	ang: "∠",
	and: "∧",
	or: "∨",
	cap: "∩",
	cup: "∪",
	int: "∫",
	there4: "∴",
	sim: "∼",
	cong: "≅",
	asymp: "≈",
	ne: "≠",
	equiv: "≡",
	le: "≤",
	ge: "≥",
	sub: "⊂",
	sup: "⊃",
	nsub: "⊄",
	sube: "⊆",
	supe: "⊇",
	oplus: "⊕",
	otimes: "⊗",
	perp: "⊥",
	sdot: "⋅",
	lceil: "⌈",
	rceil: "⌉",
	lfloor: "⌊",
	rfloor: "⌋",
	lang: "〈",
	rang: "〉",
	loz: "◊",
	spades: "♠",
	clubs: "♣",
	hearts: "♥",
	diams: "♦",
	quot: "\"",
	amp: "&",
	lt: "<",
	gt: ">",
	OElig: "Œ",
	oelig: "œ",
	Scaron: "Š",
	scaron: "š",
	Yuml: "Ÿ",
	circ: "ˆ",
	tilde: "˜",
	ensp: " ",
	emsp: " ",
	thinsp: " ",
	zwnj: "‌",
	zwj: "‍",
	lrm: "‎",
	rlm: "‏",
	ndash: "–",
	mdash: "—",
	lsquo: "‘",
	rsquo: "’",
	sbquo: "‚",
	ldquo: "“",
	rdquo: "”",
	bdquo: "„",
	dagger: "†",
	Dagger: "‡",
	permil: "‰",
	lsaquo: "‹",
	rsaquo: "›",
	euro: "€"
}, ip = [
	"cent",
	"copy",
	"divide",
	"gt",
	"lt",
	"not",
	"para",
	"times"
], gl = {}.hasOwnProperty, ts = {};
let ur;
for (ur in oi) gl.call(oi, ur) && (ts[oi[ur]] = ur);
const sp = /[^\dA-Za-z]/;
function ap(e, t, n, r) {
	const i = String.fromCharCode(e);
	if (gl.call(ts, i)) {
		const s = ts[i], a = "&" + s;
		return n && Tl.includes(s) && !ip.includes(s) && (!r || t && t !== 61 && sp.test(String.fromCharCode(t))) ? a : a + ";";
	}
	return "";
}
function op(e, t, n) {
	const r = n.omitOptionalSemicolons && t !== 59;
	let i = tp(e, t, r), s;
	if ((n.useNamedReferences || n.useShortestReferences) && (s = ap(e, t, r, n.attribute)), (n.useShortestReferences || !s) && n.useShortestReferences) {
		const a = rp(e, t, r);
		a.length < i.length && (i = a);
	}
	return s && (!n.useShortestReferences || s.length < i.length) ? s : i;
}
function up(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
function an(e, t) {
	return pl(e, Object.assign({ format: op }, t));
}
function lp(e, t) {
	return pl(e, Object.assign({ format: up }, t));
}
const cp = /^>|^->|<!--|-->|--!>|<!-$/g, hp = [">"], Ep = ["<", ">"];
function fp(e, t, n, r) {
	return r.settings.bogusComments ? "<?" + an(e.value, Object.assign({}, r.settings.characterReferences, { subset: hp })) + ">" : "<!--" + e.value.replace(cp, i) + "-->";
	function i(s) {
		return an(s, Object.assign({}, r.settings.characterReferences, { subset: Ep }));
	}
}
function dp(e, t, n, r) {
	return "<!" + (r.settings.upperDoctype ? "DOCTYPE" : "doctype") + (r.settings.tightDoctype ? "" : " ") + "html>";
}
function ln(e, t) {
	const n = String(e);
	if (typeof t != "string") throw new TypeError("Expected character");
	let r = 0, i = n.indexOf(t);
	for (; i !== -1;) r++, i = n.indexOf(t, i + t.length);
	return r;
}
const mp = /[ \t\n\f\r]/g;
function Os(e) {
	return typeof e == "object" ? e.type === "text" ? za(e.value) : !1 : za(e);
}
function za(e) {
	return e.replace(mp, "") === "";
}
const Te = Al(1), Dl = Al(-1), pp = [];
function Al(e) {
	return t;
	function t(n, r, i) {
		const s = n ? n.children : pp;
		let a = (r || 0) + e, o = s[a];
		if (!i) for (; o && Os(o);) a += e, o = s[a];
		return o;
	}
}
const Tp = {}.hasOwnProperty;
function Cl(e) {
	return t;
	function t(n, r, i) {
		return Tp.call(e, n.tagName) && e[n.tagName](n, r, i);
	}
}
const ks = Cl({
	body: Dp,
	caption: ui,
	colgroup: ui,
	dd: Np,
	dt: _p,
	head: ui,
	html: gp,
	li: Cp,
	optgroup: Ip,
	option: bp,
	p: Ap,
	rp: Wa,
	rt: Wa,
	tbody: Fp,
	td: Va,
	tfoot: yp,
	th: Va,
	thead: Sp,
	tr: Lp
});
function ui(e, t, n) {
	const r = Te(n, t, !0);
	return !r || r.type !== "comment" && !(r.type === "text" && Os(r.value.charAt(0)));
}
function gp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type !== "comment";
}
function Dp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type !== "comment";
}
function Ap(e, t, n) {
	const r = Te(n, t);
	return r ? r.type === "element" && (r.tagName === "address" || r.tagName === "article" || r.tagName === "aside" || r.tagName === "blockquote" || r.tagName === "details" || r.tagName === "div" || r.tagName === "dl" || r.tagName === "fieldset" || r.tagName === "figcaption" || r.tagName === "figure" || r.tagName === "footer" || r.tagName === "form" || r.tagName === "h1" || r.tagName === "h2" || r.tagName === "h3" || r.tagName === "h4" || r.tagName === "h5" || r.tagName === "h6" || r.tagName === "header" || r.tagName === "hgroup" || r.tagName === "hr" || r.tagName === "main" || r.tagName === "menu" || r.tagName === "nav" || r.tagName === "ol" || r.tagName === "p" || r.tagName === "pre" || r.tagName === "section" || r.tagName === "table" || r.tagName === "ul") : !n || !(n.type === "element" && (n.tagName === "a" || n.tagName === "audio" || n.tagName === "del" || n.tagName === "ins" || n.tagName === "map" || n.tagName === "noscript" || n.tagName === "video" || n.tagName.includes("-")));
}
function Cp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && r.tagName === "li";
}
function _p(e, t, n) {
	const r = Te(n, t);
	return !!(r && r.type === "element" && (r.tagName === "dt" || r.tagName === "dd"));
}
function Np(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && (r.tagName === "dt" || r.tagName === "dd");
}
function Wa(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && (r.tagName === "rp" || r.tagName === "rt");
}
function Ip(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && r.tagName === "optgroup";
}
function bp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && (r.tagName === "option" || r.tagName === "optgroup");
}
function Sp(e, t, n) {
	const r = Te(n, t);
	return !!(r && r.type === "element" && (r.tagName === "tbody" || r.tagName === "tfoot"));
}
function Fp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && (r.tagName === "tbody" || r.tagName === "tfoot");
}
function yp(e, t, n) {
	return !Te(n, t);
}
function Lp(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && r.tagName === "tr";
}
function Va(e, t, n) {
	const r = Te(n, t);
	return !r || r.type === "element" && (r.tagName === "td" || r.tagName === "th");
}
const Op = Cl({
	body: Bp,
	colgroup: Pp,
	head: Rp,
	html: kp,
	tbody: wp
});
function kp(e) {
	const t = Te(e, -1);
	return !t || t.type !== "comment";
}
function Rp(e) {
	const t = /* @__PURE__ */ new Set();
	for (const r of e.children) if (r.type === "element" && (r.tagName === "base" || r.tagName === "title")) {
		if (t.has(r.tagName)) return !1;
		t.add(r.tagName);
	}
	const n = e.children[0];
	return !n || n.type === "element";
}
function Bp(e) {
	const t = Te(e, -1, !0);
	return !t || t.type !== "comment" && !(t.type === "text" && Os(t.value.charAt(0))) && !(t.type === "element" && (t.tagName === "meta" || t.tagName === "link" || t.tagName === "script" || t.tagName === "style" || t.tagName === "template"));
}
function Pp(e, t, n) {
	const r = Dl(n, t);
	if (n && r && r.type === "element" && r.tagName === "colgroup" && ks(r, n.children.indexOf(r), n)) return !1;
	const i = Te(e, -1, !0);
	return !!(i && i.type === "element" && i.tagName === "col");
}
function wp(e, t, n) {
	const r = Dl(n, t);
	if (n && r && r.type === "element" && (r.tagName === "thead" || r.tagName === "tbody") && ks(r, n.children.indexOf(r), n)) return !1;
	const i = Te(e, -1);
	return !!(i && i.type === "element" && i.tagName === "tr");
}
const lr = {
	name: [[`	
\f\r &/=>`.split(""), `	
\f\r "&'/=>\``.split("")], [`\0	
\f\r "&'/<=>`.split(""), `\0	
\f\r "&'/<=>\``.split("")]],
	unquoted: [[`	
\f\r &>`.split(""), `\0	
\f\r "&'<=>\``.split("")], [`\0	
\f\r "&'<=>\``.split(""), `\0	
\f\r "&'<=>\``.split("")]],
	single: [["&'".split(""), "\"&'`".split("")], ["\0&'".split(""), "\0\"&'`".split("")]],
	double: [["\"&".split(""), "\"&'`".split("")], ["\0\"&".split(""), "\0\"&'`".split("")]]
}, xp = /* @__PURE__ */ new Set([
	"desc",
	"foreignObject",
	"title"
]);
function Mp(e, t, n, r) {
	const { schema: i } = r, s = i.space === "svg" ? !1 : r.settings.omitOptionalTags;
	let a = i.space === "svg" ? r.settings.closeEmptyElements : r.settings.voids.includes(e.tagName.toLowerCase());
	const o = [];
	i.space === "html" && e.tagName === "svg" && (r.schema = Wt);
	const l = vp(r, e.properties);
	r.schema.space === "svg" && xp.has(e.tagName) && (r.schema = fn);
	const h = r.all(i.space === "html" && e.tagName === "template" ? e.content : e);
	if (r.schema = i, h && (a = !1), l || !s || !Op(e, t, n)) {
		if (o.push("<", e.tagName, l ? " " + l : ""), a && (i.space === "svg" || r.settings.closeSelfClosing)) {
			const E = l.charAt(l.length - 1);
			(!r.settings.tightSelfClosing || E === "/" || E && E !== "\"" && E !== "'") && o.push(" "), o.push("/");
		}
		o.push(">");
	}
	return o.push(h), !a && (!s || !ks(e, t, n)) && o.push("</" + e.tagName + ">"), o.join("");
}
function vp(e, t) {
	const n = [];
	let r = -1, i;
	if (t) {
		for (i in t) if (t[i] !== null && t[i] !== void 0) {
			const s = Up(e, i, t[i]);
			s && n.push(s);
		}
	}
	for (; ++r < n.length;) {
		const s = e.settings.tightAttributes ? n[r].charAt(n[r].length - 1) : void 0;
		r !== n.length - 1 && s !== "\"" && s !== "'" && (n[r] += " ");
	}
	return n.join("");
}
function Up(e, t, n) {
	const r = $r(e.schema, t), i = e.settings.allowParseErrors && e.schema.space === "html" ? 0 : 1, s = e.settings.allowDangerousCharacters ? 0 : 1;
	if (r.overloadedBoolean && (n === r.attribute || n === "") ? n = !0 : (r.boolean || r.overloadedBoolean) && (typeof n != "string" || n === r.attribute || n === "") && (n = !!n), n == null || n === !1 || typeof n == "number" && Number.isNaN(n)) return "";
	const a = an(r.attribute, Object.assign({}, e.settings.characterReferences, { subset: lr.name[i][s] }));
	if (n === !0 || (n = Array.isArray(n) ? (r.commaSeparated ? Su : Fu)(n, { padLeft: !e.settings.tightCommaSeparatedLists }) : String(n), e.settings.collapseEmptyAttributes && !n)) return a;
	let o;
	if (e.settings.preferUnquoted && (o = an(n, Object.assign({}, e.settings.characterReferences, {
		attribute: !0,
		subset: lr.unquoted[i][s]
	}))), o !== n) {
		let { quote: l } = e;
		e.settings.quoteSmart && ln(n, l) > ln(n, e.alternative) && (l = e.alternative), o = l + an(n, Object.assign({}, e.settings.characterReferences, {
			subset: (l === "'" ? lr.single : lr.double)[i][s],
			attribute: !0
		})) + l;
	}
	return a + (o && "=" + o);
}
const Hp = ["<", "&"], $p = /* @__PURE__ */ new Set([
	"iframe",
	"noembed",
	"noframes",
	"plaintext",
	"script",
	"style",
	"xmp"
]);
function _l(e, t, n, r) {
	return n && n.type === "element" && r.schema.space === "html" && $p.has(n.tagName) ? e.value : an(e.value, Object.assign({}, r.settings.characterReferences, { subset: Hp }));
}
function qp(e, t, n, r) {
	return r.settings.allowDangerousHtml ? e.value : _l(e, t, n, r);
}
function Yp(e, t, n, r) {
	return r.all(e);
}
const zp = Is("type", {
	invalid: Wp,
	unknown: Vp,
	handlers: {
		comment: fp,
		doctype: dp,
		element: Mp,
		raw: qp,
		root: Yp,
		text: _l
	}
});
function Wp(e) {
	throw new Error("Expected node, not `" + e + "`");
}
function Vp(e) {
	throw new Error("Cannot compile unknown node `" + e.type + "`");
}
const Gp = {}, Qp = {}, Kp = [];
function Xp(e, t) {
	const n = t || Gp, r = n.quote || "\"";
	if (r !== "\"" && r !== "'") throw new Error("Invalid quote `" + r + "`, expected `'` or `\"`");
	const i = r === "\"" ? "'" : "\"";
	return {
		one: jp,
		all: Jp,
		settings: {
			omitOptionalTags: n.omitOptionalTags || !1,
			allowParseErrors: n.allowParseErrors || !1,
			allowDangerousCharacters: n.allowDangerousCharacters || !1,
			quoteSmart: n.quoteSmart || !1,
			preferUnquoted: n.preferUnquoted || !1,
			tightAttributes: n.tightAttributes || !1,
			upperDoctype: n.upperDoctype || !1,
			tightDoctype: n.tightDoctype || !1,
			bogusComments: n.bogusComments || !1,
			tightCommaSeparatedLists: n.tightCommaSeparatedLists || !1,
			tightSelfClosing: n.tightSelfClosing || !1,
			collapseEmptyAttributes: n.collapseEmptyAttributes || !1,
			allowDangerousHtml: n.allowDangerousHtml || !1,
			voids: n.voids || Bu,
			characterReferences: n.characterReferences || Qp,
			closeSelfClosing: n.closeSelfClosing || !1,
			closeEmptyElements: n.closeEmptyElements || !1
		},
		schema: n.space === "svg" ? Wt : fn,
		quote: r,
		alternative: i
	}.one(Array.isArray(e) ? {
		type: "root",
		children: e
	} : e, void 0, void 0);
}
function jp(e, t, n) {
	return zp(e, t, n, this);
}
function Jp(e) {
	const t = [], n = e && e.children || Kp;
	let r = -1;
	for (; ++r < n.length;) t[r] = this.one(n[r], r, e);
	return t.join("");
}
function Zp(e) {
	const t = this, n = {
		...t.data("settings"),
		...e
	};
	t.compiler = r;
	function r(i) {
		return Xp(i, n);
	}
}
const be = Ft(/[A-Za-z]/), Ce = Ft(/[\dA-Za-z]/), eT = Ft(/[#-'*+\--9=?A-Z^-~]/);
function Or(e) {
	return e !== null && (e < 32 || e === 127);
}
const ns = Ft(/\d/), tT = Ft(/[\dA-Fa-f]/), nT = Ft(/[!-/:-@[-`{-~]/);
function Q(e) {
	return e !== null && e < -2;
}
function ae(e) {
	return e !== null && (e < 0 || e === 32);
}
function te(e) {
	return e === -2 || e === -1 || e === 32;
}
const St = Ft(/\p{P}|\p{S}/u), Ze = Ft(/\s/);
function Ft(e) {
	return t;
	function t(n) {
		return n !== null && n > -1 && e.test(String.fromCharCode(n));
	}
}
function rT(e) {
	if (typeof e != "string") throw new TypeError("Expected a string");
	return e.replace(/[|\\{}()[\]^$+*?.]/g, "\\$&").replace(/-/g, "\\x2d");
}
function iT(e, t, n) {
	const r = Ur((n || {}).ignore || []), i = sT(t);
	let s = -1;
	for (; ++s < i.length;) Sr(e, a);
	function a(l, h, E) {
		if (l.type === "text" && typeof E == "number") return o(l, h, E);
		if (r(l, E, h[h.length - 1])) return bt;
	}
	function o(l, h, E) {
		const f = h[h.length - 1], m = i[s][0], d = i[s][1];
		let D = 0, S = !1, y = [];
		m.lastIndex = 0;
		let N = m.exec(l.value);
		for (; N;) {
			const B = N.index, M = {
				index: N.index,
				input: N.input,
				stack: [...h, l]
			};
			let U = d(...N, M);
			if (typeof U == "string" && (U = U.length > 0 ? {
				type: "text",
				value: U
			} : void 0), U === !1) m.lastIndex = B + 1;
			else {
				if (D !== B && F({
					type: "text",
					value: l.value.slice(D, B)
				}), Array.isArray(U)) for (const P of U) F(P);
				else U && F(U);
				D = B + N[0].length, S = !0;
			}
			if (!m.global) break;
			N = m.exec(l.value);
		}
		return S ? (D < l.value.length && F({
			type: "text",
			value: l.value.slice(D)
		}), f.children.splice(E, 1, ...y)) : y = [l], E + y.length;
		function F(B) {
			const M = y[y.length - 1];
			M && M.type === "text" && B.type === "text" ? M.value += B.value : y.push(B);
		}
	}
}
function sT(e) {
	if (!Array.isArray(e)) throw new TypeError("Expected find and replace tuple or list of tuples");
	const t = [], n = !e[0] || Array.isArray(e[0]) ? e : [e];
	let r = -1;
	for (; ++r < n.length;) {
		const i = n[r];
		t.push([aT(i[0]), oT(i[1])]);
	}
	return t;
}
function aT(e) {
	return typeof e == "string" ? new RegExp(rT(e), "g") : e;
}
function oT(e) {
	return typeof e == "function" ? e : function() {
		return e;
	};
}
const li = "phrasing", ci = [
	"autolink",
	"link",
	"image",
	"label"
];
function uT() {
	return {
		transforms: [mT],
		enter: {
			literalAutolink: cT,
			literalAutolinkEmail: hi,
			literalAutolinkHttp: hi,
			literalAutolinkWww: hi
		},
		exit: {
			literalAutolink: dT,
			literalAutolinkEmail: fT,
			literalAutolinkHttp: hT,
			literalAutolinkWww: ET
		}
	};
}
function lT() {
	return { unsafe: [
		{
			character: "@",
			before: "[+\\-.\\w]",
			after: "[\\-.\\w]",
			inConstruct: li,
			notInConstruct: ci
		},
		{
			character: ".",
			before: "[Ww]",
			after: "[\\-.\\w]",
			inConstruct: li,
			notInConstruct: ci
		},
		{
			character: ":",
			before: "[ps]",
			after: "\\/",
			inConstruct: li,
			notInConstruct: ci
		}
	] };
}
function cT(e) {
	this.enter({
		type: "link",
		title: null,
		url: "",
		children: []
	}, e);
}
function hi(e) {
	this.config.enter.autolinkProtocol.call(this, e);
}
function hT(e) {
	this.config.exit.autolinkProtocol.call(this, e);
}
function ET(e) {
	this.config.exit.data.call(this, e);
	const t = this.stack[this.stack.length - 1];
	t.type, t.url = "http://" + this.sliceSerialize(e);
}
function fT(e) {
	this.config.exit.autolinkEmail.call(this, e);
}
function dT(e) {
	this.exit(e);
}
function mT(e) {
	iT(e, [[/(https?:\/\/|www(?=\.))([-.\w]+)([^ \t\r\n]*)/gi, pT], [/(?<=^|\s|\p{P}|\p{S})([-.\w+]+)@([-\w]+(?:\.[-\w]+)+)/gu, TT]], { ignore: ["link", "linkReference"] });
}
function pT(e, t, n, r, i) {
	let s = "";
	if (!Nl(i) || (/^w/i.test(t) && (n = t + n, t = "", s = "http://"), !gT(n))) return !1;
	const a = DT(n + r);
	if (!a[0]) return !1;
	const o = {
		type: "link",
		title: null,
		url: s + t + a[0],
		children: [{
			type: "text",
			value: t + a[0]
		}]
	};
	return a[1] ? [o, {
		type: "text",
		value: a[1]
	}] : o;
}
function TT(e, t, n, r) {
	return !Nl(r, !0) || /[-\d_]$/.test(n) ? !1 : {
		type: "link",
		title: null,
		url: "mailto:" + t + "@" + n,
		children: [{
			type: "text",
			value: t + "@" + n
		}]
	};
}
function gT(e) {
	const t = e.split(".");
	return !(t.length < 2 || t[t.length - 1] && (/_/.test(t[t.length - 1]) || !/[a-zA-Z\d]/.test(t[t.length - 1])) || t[t.length - 2] && (/_/.test(t[t.length - 2]) || !/[a-zA-Z\d]/.test(t[t.length - 2])));
}
function DT(e) {
	const t = /[!"&'),.:;<>?\]}]+$/.exec(e);
	if (!t) return [e, void 0];
	e = e.slice(0, t.index);
	let n = t[0], r = n.indexOf(")");
	const i = ln(e, "(");
	let s = ln(e, ")");
	for (; r !== -1 && i > s;) e += n.slice(0, r + 1), n = n.slice(r + 1), r = n.indexOf(")"), s++;
	return [e, n];
}
function Nl(e, t) {
	const n = e.input.charCodeAt(e.index - 1);
	return (e.index === 0 || Ze(n) || St(n)) && (!t || n !== 47);
}
function je(e) {
	return e.replace(/[\t\n\r ]+/g, " ").replace(/^ | $/g, "").toLowerCase().toUpperCase();
}
Il.peek = yT;
function AT() {
	this.buffer();
}
function CT(e) {
	this.enter({
		type: "footnoteReference",
		identifier: "",
		label: ""
	}, e);
}
function _T() {
	this.buffer();
}
function NT(e) {
	this.enter({
		type: "footnoteDefinition",
		identifier: "",
		label: "",
		children: []
	}, e);
}
function IT(e) {
	const t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = je(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function bT(e) {
	this.exit(e);
}
function ST(e) {
	const t = this.resume(), n = this.stack[this.stack.length - 1];
	n.type, n.identifier = je(this.sliceSerialize(e)).toLowerCase(), n.label = t;
}
function FT(e) {
	this.exit(e);
}
function yT() {
	return "[";
}
function Il(e, t, n, r) {
	const i = n.createTracker(r);
	let s = i.move("[^");
	const a = n.enter("footnoteReference"), o = n.enter("reference");
	return s += i.move(n.safe(n.associationId(e), {
		after: "]",
		before: s
	})), o(), a(), s += i.move("]"), s;
}
function LT() {
	return {
		enter: {
			gfmFootnoteCallString: AT,
			gfmFootnoteCall: CT,
			gfmFootnoteDefinitionLabelString: _T,
			gfmFootnoteDefinition: NT
		},
		exit: {
			gfmFootnoteCallString: IT,
			gfmFootnoteCall: bT,
			gfmFootnoteDefinitionLabelString: ST,
			gfmFootnoteDefinition: FT
		}
	};
}
function OT(e) {
	let t = !1;
	return e && e.firstLineBlank && (t = !0), {
		handlers: {
			footnoteDefinition: n,
			footnoteReference: Il
		},
		unsafe: [{
			character: "[",
			inConstruct: [
				"label",
				"phrasing",
				"reference"
			]
		}]
	};
	function n(r, i, s, a) {
		const o = s.createTracker(a);
		let l = o.move("[^");
		const h = s.enter("footnoteDefinition"), E = s.enter("label");
		return l += o.move(s.safe(s.associationId(r), {
			before: l,
			after: "]"
		})), E(), l += o.move("]:"), r.children && r.children.length > 0 && (o.shift(4), l += o.move((t ? `
` : " ") + s.indentLines(s.containerFlow(r, o.current()), t ? bl : kT))), h(), l;
	}
}
function kT(e, t, n) {
	return t === 0 ? e : bl(e, t, n);
}
function bl(e, t, n) {
	return (n ? "" : "    ") + e;
}
const RT = [
	"autolink",
	"destinationLiteral",
	"destinationRaw",
	"reference",
	"titleQuote",
	"titleApostrophe"
];
Rs.attention = MT;
Rs.peek = vT;
function BT() {
	return {
		canContainEols: ["delete"],
		enter: { strikethrough: wT },
		exit: { strikethrough: xT }
	};
}
function PT() {
	return {
		handlers: { delete: Rs },
		unsafe: [{
			character: "~",
			inConstruct: "phrasing",
			notInConstruct: RT
		}]
	};
}
function wT(e) {
	this.enter({
		type: "delete",
		children: [],
		position: void 0
	}, e);
}
function xT(e) {
	this.exit(e);
}
function Rs(e, t, n, r) {
	const i = n.createTracker(r), s = n.stack.includes("strikethrough") ? "~" : "~~", a = n.enter("strikethrough");
	let o = i.move(s);
	return o += n.containerPhrasing(e, {
		...i.current(),
		before: o,
		after: "~"
	}), o += i.move(s), a(), o;
}
function MT() {
	return {
		construct: "strikethrough",
		markers: ["~"],
		sizes: [2, 1]
	};
}
function vT() {
	return "~";
}
function UT(e) {
	return e.length;
}
function HT(e, t) {
	const n = t || {}, r = (n.align || []).concat(), i = n.stringLength || UT, s = [], a = [], o = [], l = [];
	let h = 0, E = -1;
	for (; ++E < e.length;) {
		const S = [], y = [];
		let N = -1;
		for (e[E].length > h && (h = e[E].length); ++N < e[E].length;) {
			const F = $T(e[E][N]);
			if (n.alignDelimiters !== !1) {
				const B = i(F);
				y[N] = B, (l[N] === void 0 || B > l[N]) && (l[N] = B);
			}
			S.push(F);
		}
		a[E] = S, o[E] = y;
	}
	let f = -1;
	if (typeof r == "object" && "length" in r) for (; ++f < h;) s[f] = Ga(r[f]);
	else {
		const S = Ga(r);
		for (; ++f < h;) s[f] = S;
	}
	f = -1;
	const m = [], d = [];
	for (; ++f < h;) {
		const S = s[f];
		let y = "", N = "";
		S === 99 ? (y = ":", N = ":") : S === 108 ? y = ":" : S === 114 && (N = ":");
		let F = n.alignDelimiters === !1 ? 1 : Math.max(1, l[f] - y.length - N.length);
		const B = y + "-".repeat(F) + N;
		n.alignDelimiters !== !1 && (F = y.length + F + N.length, F > l[f] && (l[f] = F), d[f] = F), m[f] = B;
	}
	a.splice(1, 0, m), o.splice(1, 0, d), E = -1;
	const D = [];
	for (; ++E < a.length;) {
		const S = a[E], y = o[E];
		f = -1;
		const N = [];
		for (; ++f < h;) {
			const F = S[f] || "";
			let B = "", M = "";
			if (n.alignDelimiters !== !1) {
				const U = l[f] - (y[f] || 0), P = s[f];
				P === 114 ? B = " ".repeat(U) : P === 99 ? U % 2 ? (B = " ".repeat(U / 2 + .5), M = " ".repeat(U / 2 - .5)) : (B = " ".repeat(U / 2), M = B) : M = " ".repeat(U);
			}
			n.delimiterStart !== !1 && !f && N.push("|"), n.padding !== !1 && (n.alignDelimiters !== !1 || F !== "") && (n.delimiterStart !== !1 || f) && N.push(" "), n.alignDelimiters !== !1 && N.push(B), N.push(F), n.alignDelimiters !== !1 && N.push(M), n.padding !== !1 && N.push(" "), (n.delimiterEnd !== !1 || f !== h - 1) && N.push("|");
		}
		D.push(n.delimiterEnd === !1 ? N.join("").replace(/ +$/, "") : N.join(""));
	}
	return D.join(`
`);
}
function $T(e) {
	return e == null ? "" : String(e);
}
function Ga(e) {
	const t = typeof e == "string" ? e.codePointAt(0) : 0;
	return t === 67 || t === 99 ? 99 : t === 76 || t === 108 ? 108 : t === 82 || t === 114 ? 114 : 0;
}
const qT = Ur([
	"break",
	"delete",
	"emphasis",
	"footnote",
	"footnoteReference",
	"image",
	"imageReference",
	"inlineCode",
	"inlineMath",
	"link",
	"linkReference",
	"mdxJsxTextElement",
	"mdxTextExpression",
	"strong",
	"text",
	"textDirective"
]);
function YT(e, t, n, r) {
	const i = n.enter("blockquote"), s = n.createTracker(r);
	s.move("> "), s.shift(2);
	const a = n.indentLines(n.containerFlow(e, s.current()), zT);
	return i(), a;
}
function zT(e, t, n) {
	return ">" + (n ? "" : " ") + e;
}
function WT(e, t) {
	return Qa(e, t.inConstruct, !0) && !Qa(e, t.notInConstruct, !1);
}
function Qa(e, t, n) {
	if (typeof t == "string" && (t = [t]), !t || t.length === 0) return n;
	let r = -1;
	for (; ++r < t.length;) if (e.includes(t[r])) return !0;
	return !1;
}
function Ka(e, t, n, r) {
	let i = -1;
	for (; ++i < n.unsafe.length;) {
		const s = n.unsafe[i];
		if (s.character === `
` && !s.before && !s.after && WT(n.stack, s)) return /[\t ]/.test(r.before) ? "" : " ";
	}
	return `\\
`;
}
function Sl(e, t) {
	const n = String(e);
	let r = n.indexOf(t), i = r, s = 0, a = 0;
	if (typeof t != "string") throw new TypeError("Expected substring");
	for (; r !== -1;) r === i ? ++s > a && (a = s) : s = 1, i = r + t.length, r = n.indexOf(t, i);
	return a;
}
function VT(e, t) {
	return !!(t.options.fences === !1 && e.value && !e.lang && /[^\n\r ]/.test(e.value) && !/^[\t ]*(?:[\n\r]|$)|(?:^|[\n\r])[\t ]*$/.test(e.value));
}
function GT(e) {
	const t = e.options.fence || "`";
	if (t !== "`" && t !== "~") throw new Error("Cannot serialize code with `" + t + "` for `options.fence`, expected `` ` `` or `~`");
	return t;
}
function QT(e, t, n, r) {
	const i = GT(n), s = e.value || "";
	if (VT(e, n)) {
		const f = n.enter("codeIndented"), m = n.indentLines(s, KT);
		return f(), m;
	}
	const a = n.createTracker(r), o = i.repeat(Math.max(Sl(s, i) + 1, 3)), l = n.enter("codeFenced"), h = i === "`" ? "GraveAccent" : "Tilde";
	let E = a.move(o);
	if (e.lang) {
		const f = n.enter(`codeFencedLang${h}`);
		E += a.move(n.safe(e.lang, {
			before: E,
			after: " ",
			encode: ["`"],
			...a.current()
		})), f();
	}
	if (e.lang && e.meta) {
		const f = n.enter(`codeFencedMeta${h}`);
		E += a.move(" "), E += a.move(n.safe(e.meta, {
			before: E,
			after: `
`,
			encode: ["`"],
			...a.current()
		})), f();
	}
	return E += a.move(`
`), s && (E += a.move(s + `
`)), E += a.move(o), l(), E;
}
function KT(e, t, n) {
	return (n ? "" : "    ") + e;
}
function Bs(e) {
	const t = e.options.quote || "\"";
	if (t !== "\"" && t !== "'") throw new Error("Cannot serialize title with `" + t + "` for `options.quote`, expected `\"`, or `'`");
	return t;
}
function XT(e, t, n, r) {
	const i = Bs(n), s = i === "\"" ? "Quote" : "Apostrophe", a = n.enter("definition");
	let o = n.enter("label");
	const l = n.createTracker(r);
	let h = l.move("[");
	return h += l.move(n.safe(n.associationId(e), {
		before: h,
		after: "]",
		...l.current()
	})), h += l.move("]: "), o(), !e.url || /[\0- \u007F]/.test(e.url) ? (o = n.enter("destinationLiteral"), h += l.move("<"), h += l.move(n.safe(e.url, {
		before: h,
		after: ">",
		...l.current()
	})), h += l.move(">")) : (o = n.enter("destinationRaw"), h += l.move(n.safe(e.url, {
		before: h,
		after: e.title ? " " : `
`,
		...l.current()
	}))), o(), e.title && (o = n.enter(`title${s}`), h += l.move(" " + i), h += l.move(n.safe(e.title, {
		before: h,
		after: i,
		...l.current()
	})), h += l.move(i), o()), a(), h;
}
function jT(e) {
	const t = e.options.emphasis || "*";
	if (t !== "*" && t !== "_") throw new Error("Cannot serialize emphasis with `" + t + "` for `options.emphasis`, expected `*`, or `_`");
	return t;
}
Ps.attention = JT;
Ps.peek = ZT;
function Ps(e, t, n, r) {
	const i = n.enter("phrasing"), s = n.containerPhrasing({
		type: "root",
		children: [e]
	}, r);
	return i(), s;
}
function JT(e, t) {
	return {
		construct: "emphasis",
		markers: jT(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [1]
	};
}
function ZT(e, t, n) {
	return n.options.emphasis || "*";
}
function eg(e) {
	return "&#x" + e.toString(16).toUpperCase() + ";";
}
const tg = {};
function ws(e, t) {
	const n = t || tg;
	return Fl(e, typeof n.includeImageAlt == "boolean" ? n.includeImageAlt : !0, typeof n.includeHtml == "boolean" ? n.includeHtml : !0);
}
function Fl(e, t, n) {
	if (ng(e)) {
		if ("value" in e) return e.type === "html" && !n ? "" : e.value;
		if (t && "alt" in e && e.alt) return e.alt;
		if ("children" in e) return Xa(e.children, t, n);
	}
	return Array.isArray(e) ? Xa(e, t, n) : "";
}
function Xa(e, t, n) {
	const r = [];
	let i = -1;
	for (; ++i < e.length;) r[i] = Fl(e[i], t, n);
	return r.join("");
}
function ng(e) {
	return !!(e && typeof e == "object");
}
function rg(e, t) {
	let n = !1;
	return Ae(e, function(r) {
		if ("value" in r && /\r?\n|\r/.test(r.value) || r.type === "break") return n = !0, !1;
	}), !!((!e.depth || e.depth < 3) && ws(e) && (t.options.setext || n));
}
function ig(e, t, n, r) {
	const i = Math.max(Math.min(6, e.depth || 1), 1), s = n.createTracker(r);
	if (rg(e, n)) {
		const f = n.enter("headingSetext"), m = n.enter("phrasing"), d = n.containerPhrasing(e, {
			...s.current(),
			before: `
`,
			after: `
`
		});
		return m(), f(), d + `
` + (i === 1 ? "=" : "-").repeat(d.length - (Math.max(d.lastIndexOf("\r"), d.lastIndexOf(`
`)) + 1));
	}
	const a = "#".repeat(i), o = n.enter("headingAtx"), l = n.enter("phrasing");
	s.move(a + " ");
	let h = n.containerPhrasing(e, {
		before: "# ",
		after: `
`,
		...s.current()
	});
	const E = h.charCodeAt(0);
	return (E === 9 || E === 32) && (h = eg(E) + h.slice(1)), h = h ? a + " " + h : a, n.options.closeAtx && (h += " " + a), l(), o(), h;
}
yl.peek = sg;
function yl(e) {
	return e.value || "";
}
function sg() {
	return "<";
}
Ll.peek = ag;
function Ll(e, t, n, r) {
	const i = Bs(n), s = i === "\"" ? "Quote" : "Apostrophe", a = n.enter("image");
	let o = n.enter("label");
	const l = n.createTracker(r);
	let h = l.move("![");
	return h += l.move(n.safe(e.alt, {
		before: h,
		after: "]",
		...l.current()
	})), h += l.move("]("), o(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (o = n.enter("destinationLiteral"), h += l.move("<"), h += l.move(n.safe(e.url, {
		before: h,
		after: ">",
		...l.current()
	})), h += l.move(">")) : (o = n.enter("destinationRaw"), h += l.move(n.safe(e.url, {
		before: h,
		after: e.title ? " " : ")",
		...l.current()
	}))), o(), e.title && (o = n.enter(`title${s}`), h += l.move(" " + i), h += l.move(n.safe(e.title, {
		before: h,
		after: i,
		...l.current()
	})), h += l.move(i), o()), h += l.move(")"), a(), h;
}
function ag() {
	return "!";
}
Ol.peek = og;
function Ol(e, t, n, r) {
	const i = e.referenceType, s = n.enter("imageReference");
	let a = n.enter("label");
	const o = n.createTracker(r);
	let l = o.move("![");
	const h = n.safe(e.alt, {
		before: l,
		after: "]",
		...o.current()
	});
	l += o.move(h + "]["), a();
	const E = n.stack;
	n.stack = E.filter(function(m) {
		return m !== "phrasing";
	}), a = n.enter("reference");
	const f = n.safe(n.associationId(e), {
		before: l,
		after: "]",
		...o.current()
	});
	return a(), n.stack = E, s(), i === "full" || !h || h !== f ? l += o.move(f + "]") : i === "shortcut" ? l = l.slice(0, -1) : l += o.move("]"), l;
}
function og() {
	return "!";
}
kl.peek = ug;
function kl(e, t, n) {
	let r = e.value || "", i = "`", s = -1;
	for (; new RegExp("(^|[^`])" + i + "([^`]|$)").test(r);) i += "`";
	for (/[^\n\r ]/.test(r) && (/^[\n\r ]/.test(r) && /[\n\r ]$/.test(r) || /^`|`$/.test(r)) && (r = " " + r + " "); ++s < n.unsafe.length;) {
		const a = n.unsafe[s], o = n.compilePattern(a);
		if (!a.atBreak) continue;
		let l;
		for (; l = o.exec(r);) {
			let h = l.index;
			r.charCodeAt(h) === 10 && r.charCodeAt(h - 1) === 13 && h--, r = r.slice(0, h) + " " + r.slice(l.index + 1);
		}
	}
	return i + r + i;
}
function ug() {
	return "`";
}
function Rl(e, t) {
	const n = ws(e);
	return !!(!t.options.resourceLink && e.url && !e.title && e.children && e.children.length === 1 && e.children[0].type === "text" && (n === e.url || "mailto:" + n === e.url) && /^[a-z][+\-.a-z]+:/i.test(e.url) && !/[\0- <>\u007F]/.test(e.url));
}
Bl.peek = lg;
function Bl(e, t, n, r) {
	const i = Bs(n), s = i === "\"" ? "Quote" : "Apostrophe", a = n.createTracker(r);
	if (Rl(e, n)) {
		const E = n.stack;
		n.stack = E.filter(function(d) {
			return d !== "phrasing";
		});
		const f = n.enter("autolink");
		let m = a.move("<");
		return m += a.move(n.containerPhrasing(e, {
			before: m,
			after: ">",
			...a.current()
		})), m += a.move(">"), f(), n.stack = E, m;
	}
	const o = n.enter("link");
	let l = n.enter("label"), h = a.move("[");
	return h += a.move(n.containerPhrasing(e, {
		before: h,
		after: "](",
		...a.current()
	})), h += a.move("]("), l(), !e.url && e.title || /[\0- \u007F]/.test(e.url) ? (l = n.enter("destinationLiteral"), h += a.move("<"), h += a.move(n.safe(e.url, {
		before: h,
		after: ">",
		...a.current()
	})), h += a.move(">")) : (l = n.enter("destinationRaw"), h += a.move(n.safe(e.url, {
		before: h,
		after: e.title ? " " : ")",
		...a.current()
	}))), l(), e.title && (l = n.enter(`title${s}`), h += a.move(" " + i), h += a.move(n.safe(e.title, {
		before: h,
		after: i,
		...a.current()
	})), h += a.move(i), l()), h += a.move(")"), o(), h;
}
function lg(e, t, n) {
	return Rl(e, n) ? "<" : "[";
}
Pl.peek = cg;
function Pl(e, t, n, r) {
	const i = e.referenceType, s = n.enter("linkReference");
	let a = n.enter("label");
	const o = n.createTracker(r);
	let l = o.move("[");
	const h = n.containerPhrasing(e, {
		before: l,
		after: "]",
		...o.current()
	});
	l += o.move(h + "]["), a();
	const E = n.stack;
	n.stack = E.filter(function(m) {
		return m !== "phrasing";
	}), a = n.enter("reference");
	const f = n.safe(n.associationId(e), {
		before: l,
		after: "]",
		...o.current()
	});
	return a(), n.stack = E, s(), i === "full" || !h || h !== f ? l += o.move(f + "]") : i === "shortcut" ? l = l.slice(0, -1) : l += o.move("]"), l;
}
function cg() {
	return "[";
}
function xs(e) {
	const t = e.options.bullet || "*";
	if (t !== "*" && t !== "+" && t !== "-") throw new Error("Cannot serialize items with `" + t + "` for `options.bullet`, expected `*`, `+`, or `-`");
	return t;
}
function hg(e) {
	const t = xs(e), n = e.options.bulletOther;
	if (!n) return t === "*" ? "-" : "*";
	if (n !== "*" && n !== "+" && n !== "-") throw new Error("Cannot serialize items with `" + n + "` for `options.bulletOther`, expected `*`, `+`, or `-`");
	if (n === t) throw new Error("Expected `bullet` (`" + t + "`) and `bulletOther` (`" + n + "`) to be different");
	return n;
}
function Eg(e) {
	const t = e.options.bulletOrdered || ".";
	if (t !== "." && t !== ")") throw new Error("Cannot serialize items with `" + t + "` for `options.bulletOrdered`, expected `.` or `)`");
	return t;
}
function wl(e) {
	const t = e.options.rule || "*";
	if (t !== "*" && t !== "-" && t !== "_") throw new Error("Cannot serialize rules with `" + t + "` for `options.rule`, expected `*`, `-`, or `_`");
	return t;
}
function fg(e, t, n, r) {
	const i = n.enter("list"), s = n.bulletCurrent;
	let a = e.ordered ? Eg(n) : xs(n);
	const o = e.ordered ? a === "." ? ")" : "." : hg(n);
	let l = t && n.bulletLastUsed ? a === n.bulletLastUsed : !1;
	if (!e.ordered) {
		const E = e.children ? e.children[0] : void 0;
		if ((a === "*" || a === "-") && E && (!E.children || !E.children[0]) && n.stack[n.stack.length - 1] === "list" && n.stack[n.stack.length - 2] === "listItem" && n.stack[n.stack.length - 3] === "list" && n.stack[n.stack.length - 4] === "listItem" && n.indexStack[n.indexStack.length - 1] === 0 && n.indexStack[n.indexStack.length - 2] === 0 && n.indexStack[n.indexStack.length - 3] === 0 && (l = !0), wl(n) === a && E) {
			let f = -1;
			for (; ++f < e.children.length;) {
				const m = e.children[f];
				if (m && m.type === "listItem" && m.children && m.children[0] && m.children[0].type === "thematicBreak") {
					l = !0;
					break;
				}
			}
		}
	}
	l && (a = o), n.bulletCurrent = a;
	const h = n.containerFlow(e, r);
	return n.bulletLastUsed = a, n.bulletCurrent = s, i(), h;
}
function dg(e) {
	const t = e.options.listItemIndent || "one";
	if (t !== "tab" && t !== "one" && t !== "mixed") throw new Error("Cannot serialize items with `" + t + "` for `options.listItemIndent`, expected `tab`, `one`, or `mixed`");
	return t;
}
function mg(e, t, n, r) {
	const i = dg(n);
	let s = n.bulletCurrent || xs(n);
	t && t.type === "list" && t.ordered && (s = (typeof t.start == "number" && t.start > -1 ? t.start : 1) + (n.options.incrementListMarker === !1 ? 0 : t.children.indexOf(e)) + s);
	let a = s.length + 1;
	(i === "tab" || i === "mixed" && (t && t.type === "list" && t.spread || e.spread)) && (a = Math.ceil(a / 4) * 4);
	const o = n.createTracker(r);
	o.move(s + " ".repeat(a - s.length)), o.shift(a);
	const l = n.enter("listItem"), h = n.indentLines(n.containerFlow(e, o.current()), E);
	return l(), h;
	function E(f, m, d) {
		return m ? (d ? "" : " ".repeat(a)) + f : (d ? s : s + " ".repeat(a - s.length)) + f;
	}
}
function pg(e, t, n, r) {
	const i = n.enter("paragraph"), s = n.enter("phrasing"), a = n.containerPhrasing(e, r);
	return s(), i(), a;
}
function Tg(e, t, n, r) {
	if (!e.children.some(function(a) {
		return qT(a);
	})) return n.containerFlow(e, r);
	const i = n.enter("phrasing"), s = n.containerPhrasing(e, r);
	return i(), s;
}
function gg(e) {
	const t = e.options.strong || "*";
	if (t !== "*" && t !== "_") throw new Error("Cannot serialize strong with `" + t + "` for `options.strong`, expected `*`, or `_`");
	return t;
}
Ms.attention = Dg;
Ms.peek = Ag;
function Ms(e, t, n, r) {
	const i = n.enter("phrasing"), s = n.containerPhrasing({
		type: "root",
		children: [e]
	}, r);
	return i(), s;
}
function Dg(e, t) {
	return {
		construct: "strong",
		markers: gg(t) === "*" ? ["*", "_"] : ["_", "*"],
		sizes: [2]
	};
}
function Ag(e, t, n) {
	return n.options.strong || "*";
}
function Cg(e, t, n, r) {
	const i = t ? t.children : [], s = i.indexOf(e);
	return n.safe(e.value, {
		...r,
		afterNode: i[s + 1],
		beforeNode: i[s - 1]
	});
}
function _g(e) {
	const t = e.options.ruleRepetition || 3;
	if (t < 3) throw new Error("Cannot serialize rules with repetition `" + t + "` for `options.ruleRepetition`, expected `3` or more");
	return t;
}
function Ng(e, t, n) {
	const r = (wl(n) + (n.options.ruleSpaces ? " " : "")).repeat(_g(n));
	return n.options.ruleSpaces ? r.slice(0, -1) : r;
}
const xl = {
	blockquote: YT,
	break: Ka,
	code: QT,
	definition: XT,
	emphasis: Ps,
	hardBreak: Ka,
	heading: ig,
	html: yl,
	image: Ll,
	imageReference: Ol,
	inlineCode: kl,
	link: Bl,
	linkReference: Pl,
	list: fg,
	listItem: mg,
	paragraph: pg,
	root: Tg,
	strong: Ms,
	text: Cg,
	thematicBreak: Ng
}, Ig = [
	"address",
	"article",
	"aside",
	"base",
	"basefont",
	"blockquote",
	"body",
	"caption",
	"center",
	"col",
	"colgroup",
	"dd",
	"details",
	"dialog",
	"dir",
	"div",
	"dl",
	"dt",
	"fieldset",
	"figcaption",
	"figure",
	"footer",
	"form",
	"frame",
	"frameset",
	"h1",
	"h2",
	"h3",
	"h4",
	"h5",
	"h6",
	"head",
	"header",
	"hr",
	"html",
	"iframe",
	"legend",
	"li",
	"link",
	"main",
	"menu",
	"menuitem",
	"nav",
	"noframes",
	"ol",
	"optgroup",
	"option",
	"p",
	"param",
	"search",
	"section",
	"summary",
	"table",
	"tbody",
	"td",
	"tfoot",
	"th",
	"thead",
	"title",
	"tr",
	"track",
	"ul"
], ja = [
	"pre",
	"script",
	"style",
	"textarea"
], Ja = {
	AElig: "Æ",
	AMP: "&",
	Aacute: "Á",
	Abreve: "Ă",
	Acirc: "Â",
	Acy: "А",
	Afr: "𝔄",
	Agrave: "À",
	Alpha: "Α",
	Amacr: "Ā",
	And: "⩓",
	Aogon: "Ą",
	Aopf: "𝔸",
	ApplyFunction: "⁡",
	Aring: "Å",
	Ascr: "𝒜",
	Assign: "≔",
	Atilde: "Ã",
	Auml: "Ä",
	Backslash: "∖",
	Barv: "⫧",
	Barwed: "⌆",
	Bcy: "Б",
	Because: "∵",
	Bernoullis: "ℬ",
	Beta: "Β",
	Bfr: "𝔅",
	Bopf: "𝔹",
	Breve: "˘",
	Bscr: "ℬ",
	Bumpeq: "≎",
	CHcy: "Ч",
	COPY: "©",
	Cacute: "Ć",
	Cap: "⋒",
	CapitalDifferentialD: "ⅅ",
	Cayleys: "ℭ",
	Ccaron: "Č",
	Ccedil: "Ç",
	Ccirc: "Ĉ",
	Cconint: "∰",
	Cdot: "Ċ",
	Cedilla: "¸",
	CenterDot: "·",
	Cfr: "ℭ",
	Chi: "Χ",
	CircleDot: "⊙",
	CircleMinus: "⊖",
	CirclePlus: "⊕",
	CircleTimes: "⊗",
	ClockwiseContourIntegral: "∲",
	CloseCurlyDoubleQuote: "”",
	CloseCurlyQuote: "’",
	Colon: "∷",
	Colone: "⩴",
	Congruent: "≡",
	Conint: "∯",
	ContourIntegral: "∮",
	Copf: "ℂ",
	Coproduct: "∐",
	CounterClockwiseContourIntegral: "∳",
	Cross: "⨯",
	Cscr: "𝒞",
	Cup: "⋓",
	CupCap: "≍",
	DD: "ⅅ",
	DDotrahd: "⤑",
	DJcy: "Ђ",
	DScy: "Ѕ",
	DZcy: "Џ",
	Dagger: "‡",
	Darr: "↡",
	Dashv: "⫤",
	Dcaron: "Ď",
	Dcy: "Д",
	Del: "∇",
	Delta: "Δ",
	Dfr: "𝔇",
	DiacriticalAcute: "´",
	DiacriticalDot: "˙",
	DiacriticalDoubleAcute: "˝",
	DiacriticalGrave: "`",
	DiacriticalTilde: "˜",
	Diamond: "⋄",
	DifferentialD: "ⅆ",
	Dopf: "𝔻",
	Dot: "¨",
	DotDot: "⃜",
	DotEqual: "≐",
	DoubleContourIntegral: "∯",
	DoubleDot: "¨",
	DoubleDownArrow: "⇓",
	DoubleLeftArrow: "⇐",
	DoubleLeftRightArrow: "⇔",
	DoubleLeftTee: "⫤",
	DoubleLongLeftArrow: "⟸",
	DoubleLongLeftRightArrow: "⟺",
	DoubleLongRightArrow: "⟹",
	DoubleRightArrow: "⇒",
	DoubleRightTee: "⊨",
	DoubleUpArrow: "⇑",
	DoubleUpDownArrow: "⇕",
	DoubleVerticalBar: "∥",
	DownArrow: "↓",
	DownArrowBar: "⤓",
	DownArrowUpArrow: "⇵",
	DownBreve: "̑",
	DownLeftRightVector: "⥐",
	DownLeftTeeVector: "⥞",
	DownLeftVector: "↽",
	DownLeftVectorBar: "⥖",
	DownRightTeeVector: "⥟",
	DownRightVector: "⇁",
	DownRightVectorBar: "⥗",
	DownTee: "⊤",
	DownTeeArrow: "↧",
	Downarrow: "⇓",
	Dscr: "𝒟",
	Dstrok: "Đ",
	ENG: "Ŋ",
	ETH: "Ð",
	Eacute: "É",
	Ecaron: "Ě",
	Ecirc: "Ê",
	Ecy: "Э",
	Edot: "Ė",
	Efr: "𝔈",
	Egrave: "È",
	Element: "∈",
	Emacr: "Ē",
	EmptySmallSquare: "◻",
	EmptyVerySmallSquare: "▫",
	Eogon: "Ę",
	Eopf: "𝔼",
	Epsilon: "Ε",
	Equal: "⩵",
	EqualTilde: "≂",
	Equilibrium: "⇌",
	Escr: "ℰ",
	Esim: "⩳",
	Eta: "Η",
	Euml: "Ë",
	Exists: "∃",
	ExponentialE: "ⅇ",
	Fcy: "Ф",
	Ffr: "𝔉",
	FilledSmallSquare: "◼",
	FilledVerySmallSquare: "▪",
	Fopf: "𝔽",
	ForAll: "∀",
	Fouriertrf: "ℱ",
	Fscr: "ℱ",
	GJcy: "Ѓ",
	GT: ">",
	Gamma: "Γ",
	Gammad: "Ϝ",
	Gbreve: "Ğ",
	Gcedil: "Ģ",
	Gcirc: "Ĝ",
	Gcy: "Г",
	Gdot: "Ġ",
	Gfr: "𝔊",
	Gg: "⋙",
	Gopf: "𝔾",
	GreaterEqual: "≥",
	GreaterEqualLess: "⋛",
	GreaterFullEqual: "≧",
	GreaterGreater: "⪢",
	GreaterLess: "≷",
	GreaterSlantEqual: "⩾",
	GreaterTilde: "≳",
	Gscr: "𝒢",
	Gt: "≫",
	HARDcy: "Ъ",
	Hacek: "ˇ",
	Hat: "^",
	Hcirc: "Ĥ",
	Hfr: "ℌ",
	HilbertSpace: "ℋ",
	Hopf: "ℍ",
	HorizontalLine: "─",
	Hscr: "ℋ",
	Hstrok: "Ħ",
	HumpDownHump: "≎",
	HumpEqual: "≏",
	IEcy: "Е",
	IJlig: "Ĳ",
	IOcy: "Ё",
	Iacute: "Í",
	Icirc: "Î",
	Icy: "И",
	Idot: "İ",
	Ifr: "ℑ",
	Igrave: "Ì",
	Im: "ℑ",
	Imacr: "Ī",
	ImaginaryI: "ⅈ",
	Implies: "⇒",
	Int: "∬",
	Integral: "∫",
	Intersection: "⋂",
	InvisibleComma: "⁣",
	InvisibleTimes: "⁢",
	Iogon: "Į",
	Iopf: "𝕀",
	Iota: "Ι",
	Iscr: "ℐ",
	Itilde: "Ĩ",
	Iukcy: "І",
	Iuml: "Ï",
	Jcirc: "Ĵ",
	Jcy: "Й",
	Jfr: "𝔍",
	Jopf: "𝕁",
	Jscr: "𝒥",
	Jsercy: "Ј",
	Jukcy: "Є",
	KHcy: "Х",
	KJcy: "Ќ",
	Kappa: "Κ",
	Kcedil: "Ķ",
	Kcy: "К",
	Kfr: "𝔎",
	Kopf: "𝕂",
	Kscr: "𝒦",
	LJcy: "Љ",
	LT: "<",
	Lacute: "Ĺ",
	Lambda: "Λ",
	Lang: "⟪",
	Laplacetrf: "ℒ",
	Larr: "↞",
	Lcaron: "Ľ",
	Lcedil: "Ļ",
	Lcy: "Л",
	LeftAngleBracket: "⟨",
	LeftArrow: "←",
	LeftArrowBar: "⇤",
	LeftArrowRightArrow: "⇆",
	LeftCeiling: "⌈",
	LeftDoubleBracket: "⟦",
	LeftDownTeeVector: "⥡",
	LeftDownVector: "⇃",
	LeftDownVectorBar: "⥙",
	LeftFloor: "⌊",
	LeftRightArrow: "↔",
	LeftRightVector: "⥎",
	LeftTee: "⊣",
	LeftTeeArrow: "↤",
	LeftTeeVector: "⥚",
	LeftTriangle: "⊲",
	LeftTriangleBar: "⧏",
	LeftTriangleEqual: "⊴",
	LeftUpDownVector: "⥑",
	LeftUpTeeVector: "⥠",
	LeftUpVector: "↿",
	LeftUpVectorBar: "⥘",
	LeftVector: "↼",
	LeftVectorBar: "⥒",
	Leftarrow: "⇐",
	Leftrightarrow: "⇔",
	LessEqualGreater: "⋚",
	LessFullEqual: "≦",
	LessGreater: "≶",
	LessLess: "⪡",
	LessSlantEqual: "⩽",
	LessTilde: "≲",
	Lfr: "𝔏",
	Ll: "⋘",
	Lleftarrow: "⇚",
	Lmidot: "Ŀ",
	LongLeftArrow: "⟵",
	LongLeftRightArrow: "⟷",
	LongRightArrow: "⟶",
	Longleftarrow: "⟸",
	Longleftrightarrow: "⟺",
	Longrightarrow: "⟹",
	Lopf: "𝕃",
	LowerLeftArrow: "↙",
	LowerRightArrow: "↘",
	Lscr: "ℒ",
	Lsh: "↰",
	Lstrok: "Ł",
	Lt: "≪",
	Map: "⤅",
	Mcy: "М",
	MediumSpace: " ",
	Mellintrf: "ℳ",
	Mfr: "𝔐",
	MinusPlus: "∓",
	Mopf: "𝕄",
	Mscr: "ℳ",
	Mu: "Μ",
	NJcy: "Њ",
	Nacute: "Ń",
	Ncaron: "Ň",
	Ncedil: "Ņ",
	Ncy: "Н",
	NegativeMediumSpace: "​",
	NegativeThickSpace: "​",
	NegativeThinSpace: "​",
	NegativeVeryThinSpace: "​",
	NestedGreaterGreater: "≫",
	NestedLessLess: "≪",
	NewLine: `
`,
	Nfr: "𝔑",
	NoBreak: "⁠",
	NonBreakingSpace: "\xA0",
	Nopf: "ℕ",
	Not: "⫬",
	NotCongruent: "≢",
	NotCupCap: "≭",
	NotDoubleVerticalBar: "∦",
	NotElement: "∉",
	NotEqual: "≠",
	NotEqualTilde: "≂̸",
	NotExists: "∄",
	NotGreater: "≯",
	NotGreaterEqual: "≱",
	NotGreaterFullEqual: "≧̸",
	NotGreaterGreater: "≫̸",
	NotGreaterLess: "≹",
	NotGreaterSlantEqual: "⩾̸",
	NotGreaterTilde: "≵",
	NotHumpDownHump: "≎̸",
	NotHumpEqual: "≏̸",
	NotLeftTriangle: "⋪",
	NotLeftTriangleBar: "⧏̸",
	NotLeftTriangleEqual: "⋬",
	NotLess: "≮",
	NotLessEqual: "≰",
	NotLessGreater: "≸",
	NotLessLess: "≪̸",
	NotLessSlantEqual: "⩽̸",
	NotLessTilde: "≴",
	NotNestedGreaterGreater: "⪢̸",
	NotNestedLessLess: "⪡̸",
	NotPrecedes: "⊀",
	NotPrecedesEqual: "⪯̸",
	NotPrecedesSlantEqual: "⋠",
	NotReverseElement: "∌",
	NotRightTriangle: "⋫",
	NotRightTriangleBar: "⧐̸",
	NotRightTriangleEqual: "⋭",
	NotSquareSubset: "⊏̸",
	NotSquareSubsetEqual: "⋢",
	NotSquareSuperset: "⊐̸",
	NotSquareSupersetEqual: "⋣",
	NotSubset: "⊂⃒",
	NotSubsetEqual: "⊈",
	NotSucceeds: "⊁",
	NotSucceedsEqual: "⪰̸",
	NotSucceedsSlantEqual: "⋡",
	NotSucceedsTilde: "≿̸",
	NotSuperset: "⊃⃒",
	NotSupersetEqual: "⊉",
	NotTilde: "≁",
	NotTildeEqual: "≄",
	NotTildeFullEqual: "≇",
	NotTildeTilde: "≉",
	NotVerticalBar: "∤",
	Nscr: "𝒩",
	Ntilde: "Ñ",
	Nu: "Ν",
	OElig: "Œ",
	Oacute: "Ó",
	Ocirc: "Ô",
	Ocy: "О",
	Odblac: "Ő",
	Ofr: "𝔒",
	Ograve: "Ò",
	Omacr: "Ō",
	Omega: "Ω",
	Omicron: "Ο",
	Oopf: "𝕆",
	OpenCurlyDoubleQuote: "“",
	OpenCurlyQuote: "‘",
	Or: "⩔",
	Oscr: "𝒪",
	Oslash: "Ø",
	Otilde: "Õ",
	Otimes: "⨷",
	Ouml: "Ö",
	OverBar: "‾",
	OverBrace: "⏞",
	OverBracket: "⎴",
	OverParenthesis: "⏜",
	PartialD: "∂",
	Pcy: "П",
	Pfr: "𝔓",
	Phi: "Φ",
	Pi: "Π",
	PlusMinus: "±",
	Poincareplane: "ℌ",
	Popf: "ℙ",
	Pr: "⪻",
	Precedes: "≺",
	PrecedesEqual: "⪯",
	PrecedesSlantEqual: "≼",
	PrecedesTilde: "≾",
	Prime: "″",
	Product: "∏",
	Proportion: "∷",
	Proportional: "∝",
	Pscr: "𝒫",
	Psi: "Ψ",
	QUOT: "\"",
	Qfr: "𝔔",
	Qopf: "ℚ",
	Qscr: "𝒬",
	RBarr: "⤐",
	REG: "®",
	Racute: "Ŕ",
	Rang: "⟫",
	Rarr: "↠",
	Rarrtl: "⤖",
	Rcaron: "Ř",
	Rcedil: "Ŗ",
	Rcy: "Р",
	Re: "ℜ",
	ReverseElement: "∋",
	ReverseEquilibrium: "⇋",
	ReverseUpEquilibrium: "⥯",
	Rfr: "ℜ",
	Rho: "Ρ",
	RightAngleBracket: "⟩",
	RightArrow: "→",
	RightArrowBar: "⇥",
	RightArrowLeftArrow: "⇄",
	RightCeiling: "⌉",
	RightDoubleBracket: "⟧",
	RightDownTeeVector: "⥝",
	RightDownVector: "⇂",
	RightDownVectorBar: "⥕",
	RightFloor: "⌋",
	RightTee: "⊢",
	RightTeeArrow: "↦",
	RightTeeVector: "⥛",
	RightTriangle: "⊳",
	RightTriangleBar: "⧐",
	RightTriangleEqual: "⊵",
	RightUpDownVector: "⥏",
	RightUpTeeVector: "⥜",
	RightUpVector: "↾",
	RightUpVectorBar: "⥔",
	RightVector: "⇀",
	RightVectorBar: "⥓",
	Rightarrow: "⇒",
	Ropf: "ℝ",
	RoundImplies: "⥰",
	Rrightarrow: "⇛",
	Rscr: "ℛ",
	Rsh: "↱",
	RuleDelayed: "⧴",
	SHCHcy: "Щ",
	SHcy: "Ш",
	SOFTcy: "Ь",
	Sacute: "Ś",
	Sc: "⪼",
	Scaron: "Š",
	Scedil: "Ş",
	Scirc: "Ŝ",
	Scy: "С",
	Sfr: "𝔖",
	ShortDownArrow: "↓",
	ShortLeftArrow: "←",
	ShortRightArrow: "→",
	ShortUpArrow: "↑",
	Sigma: "Σ",
	SmallCircle: "∘",
	Sopf: "𝕊",
	Sqrt: "√",
	Square: "□",
	SquareIntersection: "⊓",
	SquareSubset: "⊏",
	SquareSubsetEqual: "⊑",
	SquareSuperset: "⊐",
	SquareSupersetEqual: "⊒",
	SquareUnion: "⊔",
	Sscr: "𝒮",
	Star: "⋆",
	Sub: "⋐",
	Subset: "⋐",
	SubsetEqual: "⊆",
	Succeeds: "≻",
	SucceedsEqual: "⪰",
	SucceedsSlantEqual: "≽",
	SucceedsTilde: "≿",
	SuchThat: "∋",
	Sum: "∑",
	Sup: "⋑",
	Superset: "⊃",
	SupersetEqual: "⊇",
	Supset: "⋑",
	THORN: "Þ",
	TRADE: "™",
	TSHcy: "Ћ",
	TScy: "Ц",
	Tab: "	",
	Tau: "Τ",
	Tcaron: "Ť",
	Tcedil: "Ţ",
	Tcy: "Т",
	Tfr: "𝔗",
	Therefore: "∴",
	Theta: "Θ",
	ThickSpace: "  ",
	ThinSpace: " ",
	Tilde: "∼",
	TildeEqual: "≃",
	TildeFullEqual: "≅",
	TildeTilde: "≈",
	Topf: "𝕋",
	TripleDot: "⃛",
	Tscr: "𝒯",
	Tstrok: "Ŧ",
	Uacute: "Ú",
	Uarr: "↟",
	Uarrocir: "⥉",
	Ubrcy: "Ў",
	Ubreve: "Ŭ",
	Ucirc: "Û",
	Ucy: "У",
	Udblac: "Ű",
	Ufr: "𝔘",
	Ugrave: "Ù",
	Umacr: "Ū",
	UnderBar: "_",
	UnderBrace: "⏟",
	UnderBracket: "⎵",
	UnderParenthesis: "⏝",
	Union: "⋃",
	UnionPlus: "⊎",
	Uogon: "Ų",
	Uopf: "𝕌",
	UpArrow: "↑",
	UpArrowBar: "⤒",
	UpArrowDownArrow: "⇅",
	UpDownArrow: "↕",
	UpEquilibrium: "⥮",
	UpTee: "⊥",
	UpTeeArrow: "↥",
	Uparrow: "⇑",
	Updownarrow: "⇕",
	UpperLeftArrow: "↖",
	UpperRightArrow: "↗",
	Upsi: "ϒ",
	Upsilon: "Υ",
	Uring: "Ů",
	Uscr: "𝒰",
	Utilde: "Ũ",
	Uuml: "Ü",
	VDash: "⊫",
	Vbar: "⫫",
	Vcy: "В",
	Vdash: "⊩",
	Vdashl: "⫦",
	Vee: "⋁",
	Verbar: "‖",
	Vert: "‖",
	VerticalBar: "∣",
	VerticalLine: "|",
	VerticalSeparator: "❘",
	VerticalTilde: "≀",
	VeryThinSpace: " ",
	Vfr: "𝔙",
	Vopf: "𝕍",
	Vscr: "𝒱",
	Vvdash: "⊪",
	Wcirc: "Ŵ",
	Wedge: "⋀",
	Wfr: "𝔚",
	Wopf: "𝕎",
	Wscr: "𝒲",
	Xfr: "𝔛",
	Xi: "Ξ",
	Xopf: "𝕏",
	Xscr: "𝒳",
	YAcy: "Я",
	YIcy: "Ї",
	YUcy: "Ю",
	Yacute: "Ý",
	Ycirc: "Ŷ",
	Ycy: "Ы",
	Yfr: "𝔜",
	Yopf: "𝕐",
	Yscr: "𝒴",
	Yuml: "Ÿ",
	ZHcy: "Ж",
	Zacute: "Ź",
	Zcaron: "Ž",
	Zcy: "З",
	Zdot: "Ż",
	ZeroWidthSpace: "​",
	Zeta: "Ζ",
	Zfr: "ℨ",
	Zopf: "ℤ",
	Zscr: "𝒵",
	aacute: "á",
	abreve: "ă",
	ac: "∾",
	acE: "∾̳",
	acd: "∿",
	acirc: "â",
	acute: "´",
	acy: "а",
	aelig: "æ",
	af: "⁡",
	afr: "𝔞",
	agrave: "à",
	alefsym: "ℵ",
	aleph: "ℵ",
	alpha: "α",
	amacr: "ā",
	amalg: "⨿",
	amp: "&",
	and: "∧",
	andand: "⩕",
	andd: "⩜",
	andslope: "⩘",
	andv: "⩚",
	ang: "∠",
	ange: "⦤",
	angle: "∠",
	angmsd: "∡",
	angmsdaa: "⦨",
	angmsdab: "⦩",
	angmsdac: "⦪",
	angmsdad: "⦫",
	angmsdae: "⦬",
	angmsdaf: "⦭",
	angmsdag: "⦮",
	angmsdah: "⦯",
	angrt: "∟",
	angrtvb: "⊾",
	angrtvbd: "⦝",
	angsph: "∢",
	angst: "Å",
	angzarr: "⍼",
	aogon: "ą",
	aopf: "𝕒",
	ap: "≈",
	apE: "⩰",
	apacir: "⩯",
	ape: "≊",
	apid: "≋",
	apos: "'",
	approx: "≈",
	approxeq: "≊",
	aring: "å",
	ascr: "𝒶",
	ast: "*",
	asymp: "≈",
	asympeq: "≍",
	atilde: "ã",
	auml: "ä",
	awconint: "∳",
	awint: "⨑",
	bNot: "⫭",
	backcong: "≌",
	backepsilon: "϶",
	backprime: "‵",
	backsim: "∽",
	backsimeq: "⋍",
	barvee: "⊽",
	barwed: "⌅",
	barwedge: "⌅",
	bbrk: "⎵",
	bbrktbrk: "⎶",
	bcong: "≌",
	bcy: "б",
	bdquo: "„",
	becaus: "∵",
	because: "∵",
	bemptyv: "⦰",
	bepsi: "϶",
	bernou: "ℬ",
	beta: "β",
	beth: "ℶ",
	between: "≬",
	bfr: "𝔟",
	bigcap: "⋂",
	bigcirc: "◯",
	bigcup: "⋃",
	bigodot: "⨀",
	bigoplus: "⨁",
	bigotimes: "⨂",
	bigsqcup: "⨆",
	bigstar: "★",
	bigtriangledown: "▽",
	bigtriangleup: "△",
	biguplus: "⨄",
	bigvee: "⋁",
	bigwedge: "⋀",
	bkarow: "⤍",
	blacklozenge: "⧫",
	blacksquare: "▪",
	blacktriangle: "▴",
	blacktriangledown: "▾",
	blacktriangleleft: "◂",
	blacktriangleright: "▸",
	blank: "␣",
	blk12: "▒",
	blk14: "░",
	blk34: "▓",
	block: "█",
	bne: "=⃥",
	bnequiv: "≡⃥",
	bnot: "⌐",
	bopf: "𝕓",
	bot: "⊥",
	bottom: "⊥",
	bowtie: "⋈",
	boxDL: "╗",
	boxDR: "╔",
	boxDl: "╖",
	boxDr: "╓",
	boxH: "═",
	boxHD: "╦",
	boxHU: "╩",
	boxHd: "╤",
	boxHu: "╧",
	boxUL: "╝",
	boxUR: "╚",
	boxUl: "╜",
	boxUr: "╙",
	boxV: "║",
	boxVH: "╬",
	boxVL: "╣",
	boxVR: "╠",
	boxVh: "╫",
	boxVl: "╢",
	boxVr: "╟",
	boxbox: "⧉",
	boxdL: "╕",
	boxdR: "╒",
	boxdl: "┐",
	boxdr: "┌",
	boxh: "─",
	boxhD: "╥",
	boxhU: "╨",
	boxhd: "┬",
	boxhu: "┴",
	boxminus: "⊟",
	boxplus: "⊞",
	boxtimes: "⊠",
	boxuL: "╛",
	boxuR: "╘",
	boxul: "┘",
	boxur: "└",
	boxv: "│",
	boxvH: "╪",
	boxvL: "╡",
	boxvR: "╞",
	boxvh: "┼",
	boxvl: "┤",
	boxvr: "├",
	bprime: "‵",
	breve: "˘",
	brvbar: "¦",
	bscr: "𝒷",
	bsemi: "⁏",
	bsim: "∽",
	bsime: "⋍",
	bsol: "\\",
	bsolb: "⧅",
	bsolhsub: "⟈",
	bull: "•",
	bullet: "•",
	bump: "≎",
	bumpE: "⪮",
	bumpe: "≏",
	bumpeq: "≏",
	cacute: "ć",
	cap: "∩",
	capand: "⩄",
	capbrcup: "⩉",
	capcap: "⩋",
	capcup: "⩇",
	capdot: "⩀",
	caps: "∩︀",
	caret: "⁁",
	caron: "ˇ",
	ccaps: "⩍",
	ccaron: "č",
	ccedil: "ç",
	ccirc: "ĉ",
	ccups: "⩌",
	ccupssm: "⩐",
	cdot: "ċ",
	cedil: "¸",
	cemptyv: "⦲",
	cent: "¢",
	centerdot: "·",
	cfr: "𝔠",
	chcy: "ч",
	check: "✓",
	checkmark: "✓",
	chi: "χ",
	cir: "○",
	cirE: "⧃",
	circ: "ˆ",
	circeq: "≗",
	circlearrowleft: "↺",
	circlearrowright: "↻",
	circledR: "®",
	circledS: "Ⓢ",
	circledast: "⊛",
	circledcirc: "⊚",
	circleddash: "⊝",
	cire: "≗",
	cirfnint: "⨐",
	cirmid: "⫯",
	cirscir: "⧂",
	clubs: "♣",
	clubsuit: "♣",
	colon: ":",
	colone: "≔",
	coloneq: "≔",
	comma: ",",
	commat: "@",
	comp: "∁",
	compfn: "∘",
	complement: "∁",
	complexes: "ℂ",
	cong: "≅",
	congdot: "⩭",
	conint: "∮",
	copf: "𝕔",
	coprod: "∐",
	copy: "©",
	copysr: "℗",
	crarr: "↵",
	cross: "✗",
	cscr: "𝒸",
	csub: "⫏",
	csube: "⫑",
	csup: "⫐",
	csupe: "⫒",
	ctdot: "⋯",
	cudarrl: "⤸",
	cudarrr: "⤵",
	cuepr: "⋞",
	cuesc: "⋟",
	cularr: "↶",
	cularrp: "⤽",
	cup: "∪",
	cupbrcap: "⩈",
	cupcap: "⩆",
	cupcup: "⩊",
	cupdot: "⊍",
	cupor: "⩅",
	cups: "∪︀",
	curarr: "↷",
	curarrm: "⤼",
	curlyeqprec: "⋞",
	curlyeqsucc: "⋟",
	curlyvee: "⋎",
	curlywedge: "⋏",
	curren: "¤",
	curvearrowleft: "↶",
	curvearrowright: "↷",
	cuvee: "⋎",
	cuwed: "⋏",
	cwconint: "∲",
	cwint: "∱",
	cylcty: "⌭",
	dArr: "⇓",
	dHar: "⥥",
	dagger: "†",
	daleth: "ℸ",
	darr: "↓",
	dash: "‐",
	dashv: "⊣",
	dbkarow: "⤏",
	dblac: "˝",
	dcaron: "ď",
	dcy: "д",
	dd: "ⅆ",
	ddagger: "‡",
	ddarr: "⇊",
	ddotseq: "⩷",
	deg: "°",
	delta: "δ",
	demptyv: "⦱",
	dfisht: "⥿",
	dfr: "𝔡",
	dharl: "⇃",
	dharr: "⇂",
	diam: "⋄",
	diamond: "⋄",
	diamondsuit: "♦",
	diams: "♦",
	die: "¨",
	digamma: "ϝ",
	disin: "⋲",
	div: "÷",
	divide: "÷",
	divideontimes: "⋇",
	divonx: "⋇",
	djcy: "ђ",
	dlcorn: "⌞",
	dlcrop: "⌍",
	dollar: "$",
	dopf: "𝕕",
	dot: "˙",
	doteq: "≐",
	doteqdot: "≑",
	dotminus: "∸",
	dotplus: "∔",
	dotsquare: "⊡",
	doublebarwedge: "⌆",
	downarrow: "↓",
	downdownarrows: "⇊",
	downharpoonleft: "⇃",
	downharpoonright: "⇂",
	drbkarow: "⤐",
	drcorn: "⌟",
	drcrop: "⌌",
	dscr: "𝒹",
	dscy: "ѕ",
	dsol: "⧶",
	dstrok: "đ",
	dtdot: "⋱",
	dtri: "▿",
	dtrif: "▾",
	duarr: "⇵",
	duhar: "⥯",
	dwangle: "⦦",
	dzcy: "џ",
	dzigrarr: "⟿",
	eDDot: "⩷",
	eDot: "≑",
	eacute: "é",
	easter: "⩮",
	ecaron: "ě",
	ecir: "≖",
	ecirc: "ê",
	ecolon: "≕",
	ecy: "э",
	edot: "ė",
	ee: "ⅇ",
	efDot: "≒",
	efr: "𝔢",
	eg: "⪚",
	egrave: "è",
	egs: "⪖",
	egsdot: "⪘",
	el: "⪙",
	elinters: "⏧",
	ell: "ℓ",
	els: "⪕",
	elsdot: "⪗",
	emacr: "ē",
	empty: "∅",
	emptyset: "∅",
	emptyv: "∅",
	emsp13: " ",
	emsp14: " ",
	emsp: " ",
	eng: "ŋ",
	ensp: " ",
	eogon: "ę",
	eopf: "𝕖",
	epar: "⋕",
	eparsl: "⧣",
	eplus: "⩱",
	epsi: "ε",
	epsilon: "ε",
	epsiv: "ϵ",
	eqcirc: "≖",
	eqcolon: "≕",
	eqsim: "≂",
	eqslantgtr: "⪖",
	eqslantless: "⪕",
	equals: "=",
	equest: "≟",
	equiv: "≡",
	equivDD: "⩸",
	eqvparsl: "⧥",
	erDot: "≓",
	erarr: "⥱",
	escr: "ℯ",
	esdot: "≐",
	esim: "≂",
	eta: "η",
	eth: "ð",
	euml: "ë",
	euro: "€",
	excl: "!",
	exist: "∃",
	expectation: "ℰ",
	exponentiale: "ⅇ",
	fallingdotseq: "≒",
	fcy: "ф",
	female: "♀",
	ffilig: "ﬃ",
	fflig: "ﬀ",
	ffllig: "ﬄ",
	ffr: "𝔣",
	filig: "ﬁ",
	fjlig: "fj",
	flat: "♭",
	fllig: "ﬂ",
	fltns: "▱",
	fnof: "ƒ",
	fopf: "𝕗",
	forall: "∀",
	fork: "⋔",
	forkv: "⫙",
	fpartint: "⨍",
	frac12: "½",
	frac13: "⅓",
	frac14: "¼",
	frac15: "⅕",
	frac16: "⅙",
	frac18: "⅛",
	frac23: "⅔",
	frac25: "⅖",
	frac34: "¾",
	frac35: "⅗",
	frac38: "⅜",
	frac45: "⅘",
	frac56: "⅚",
	frac58: "⅝",
	frac78: "⅞",
	frasl: "⁄",
	frown: "⌢",
	fscr: "𝒻",
	gE: "≧",
	gEl: "⪌",
	gacute: "ǵ",
	gamma: "γ",
	gammad: "ϝ",
	gap: "⪆",
	gbreve: "ğ",
	gcirc: "ĝ",
	gcy: "г",
	gdot: "ġ",
	ge: "≥",
	gel: "⋛",
	geq: "≥",
	geqq: "≧",
	geqslant: "⩾",
	ges: "⩾",
	gescc: "⪩",
	gesdot: "⪀",
	gesdoto: "⪂",
	gesdotol: "⪄",
	gesl: "⋛︀",
	gesles: "⪔",
	gfr: "𝔤",
	gg: "≫",
	ggg: "⋙",
	gimel: "ℷ",
	gjcy: "ѓ",
	gl: "≷",
	glE: "⪒",
	gla: "⪥",
	glj: "⪤",
	gnE: "≩",
	gnap: "⪊",
	gnapprox: "⪊",
	gne: "⪈",
	gneq: "⪈",
	gneqq: "≩",
	gnsim: "⋧",
	gopf: "𝕘",
	grave: "`",
	gscr: "ℊ",
	gsim: "≳",
	gsime: "⪎",
	gsiml: "⪐",
	gt: ">",
	gtcc: "⪧",
	gtcir: "⩺",
	gtdot: "⋗",
	gtlPar: "⦕",
	gtquest: "⩼",
	gtrapprox: "⪆",
	gtrarr: "⥸",
	gtrdot: "⋗",
	gtreqless: "⋛",
	gtreqqless: "⪌",
	gtrless: "≷",
	gtrsim: "≳",
	gvertneqq: "≩︀",
	gvnE: "≩︀",
	hArr: "⇔",
	hairsp: " ",
	half: "½",
	hamilt: "ℋ",
	hardcy: "ъ",
	harr: "↔",
	harrcir: "⥈",
	harrw: "↭",
	hbar: "ℏ",
	hcirc: "ĥ",
	hearts: "♥",
	heartsuit: "♥",
	hellip: "…",
	hercon: "⊹",
	hfr: "𝔥",
	hksearow: "⤥",
	hkswarow: "⤦",
	hoarr: "⇿",
	homtht: "∻",
	hookleftarrow: "↩",
	hookrightarrow: "↪",
	hopf: "𝕙",
	horbar: "―",
	hscr: "𝒽",
	hslash: "ℏ",
	hstrok: "ħ",
	hybull: "⁃",
	hyphen: "‐",
	iacute: "í",
	ic: "⁣",
	icirc: "î",
	icy: "и",
	iecy: "е",
	iexcl: "¡",
	iff: "⇔",
	ifr: "𝔦",
	igrave: "ì",
	ii: "ⅈ",
	iiiint: "⨌",
	iiint: "∭",
	iinfin: "⧜",
	iiota: "℩",
	ijlig: "ĳ",
	imacr: "ī",
	image: "ℑ",
	imagline: "ℐ",
	imagpart: "ℑ",
	imath: "ı",
	imof: "⊷",
	imped: "Ƶ",
	in: "∈",
	incare: "℅",
	infin: "∞",
	infintie: "⧝",
	inodot: "ı",
	int: "∫",
	intcal: "⊺",
	integers: "ℤ",
	intercal: "⊺",
	intlarhk: "⨗",
	intprod: "⨼",
	iocy: "ё",
	iogon: "į",
	iopf: "𝕚",
	iota: "ι",
	iprod: "⨼",
	iquest: "¿",
	iscr: "𝒾",
	isin: "∈",
	isinE: "⋹",
	isindot: "⋵",
	isins: "⋴",
	isinsv: "⋳",
	isinv: "∈",
	it: "⁢",
	itilde: "ĩ",
	iukcy: "і",
	iuml: "ï",
	jcirc: "ĵ",
	jcy: "й",
	jfr: "𝔧",
	jmath: "ȷ",
	jopf: "𝕛",
	jscr: "𝒿",
	jsercy: "ј",
	jukcy: "є",
	kappa: "κ",
	kappav: "ϰ",
	kcedil: "ķ",
	kcy: "к",
	kfr: "𝔨",
	kgreen: "ĸ",
	khcy: "х",
	kjcy: "ќ",
	kopf: "𝕜",
	kscr: "𝓀",
	lAarr: "⇚",
	lArr: "⇐",
	lAtail: "⤛",
	lBarr: "⤎",
	lE: "≦",
	lEg: "⪋",
	lHar: "⥢",
	lacute: "ĺ",
	laemptyv: "⦴",
	lagran: "ℒ",
	lambda: "λ",
	lang: "⟨",
	langd: "⦑",
	langle: "⟨",
	lap: "⪅",
	laquo: "«",
	larr: "←",
	larrb: "⇤",
	larrbfs: "⤟",
	larrfs: "⤝",
	larrhk: "↩",
	larrlp: "↫",
	larrpl: "⤹",
	larrsim: "⥳",
	larrtl: "↢",
	lat: "⪫",
	latail: "⤙",
	late: "⪭",
	lates: "⪭︀",
	lbarr: "⤌",
	lbbrk: "❲",
	lbrace: "{",
	lbrack: "[",
	lbrke: "⦋",
	lbrksld: "⦏",
	lbrkslu: "⦍",
	lcaron: "ľ",
	lcedil: "ļ",
	lceil: "⌈",
	lcub: "{",
	lcy: "л",
	ldca: "⤶",
	ldquo: "“",
	ldquor: "„",
	ldrdhar: "⥧",
	ldrushar: "⥋",
	ldsh: "↲",
	le: "≤",
	leftarrow: "←",
	leftarrowtail: "↢",
	leftharpoondown: "↽",
	leftharpoonup: "↼",
	leftleftarrows: "⇇",
	leftrightarrow: "↔",
	leftrightarrows: "⇆",
	leftrightharpoons: "⇋",
	leftrightsquigarrow: "↭",
	leftthreetimes: "⋋",
	leg: "⋚",
	leq: "≤",
	leqq: "≦",
	leqslant: "⩽",
	les: "⩽",
	lescc: "⪨",
	lesdot: "⩿",
	lesdoto: "⪁",
	lesdotor: "⪃",
	lesg: "⋚︀",
	lesges: "⪓",
	lessapprox: "⪅",
	lessdot: "⋖",
	lesseqgtr: "⋚",
	lesseqqgtr: "⪋",
	lessgtr: "≶",
	lesssim: "≲",
	lfisht: "⥼",
	lfloor: "⌊",
	lfr: "𝔩",
	lg: "≶",
	lgE: "⪑",
	lhard: "↽",
	lharu: "↼",
	lharul: "⥪",
	lhblk: "▄",
	ljcy: "љ",
	ll: "≪",
	llarr: "⇇",
	llcorner: "⌞",
	llhard: "⥫",
	lltri: "◺",
	lmidot: "ŀ",
	lmoust: "⎰",
	lmoustache: "⎰",
	lnE: "≨",
	lnap: "⪉",
	lnapprox: "⪉",
	lne: "⪇",
	lneq: "⪇",
	lneqq: "≨",
	lnsim: "⋦",
	loang: "⟬",
	loarr: "⇽",
	lobrk: "⟦",
	longleftarrow: "⟵",
	longleftrightarrow: "⟷",
	longmapsto: "⟼",
	longrightarrow: "⟶",
	looparrowleft: "↫",
	looparrowright: "↬",
	lopar: "⦅",
	lopf: "𝕝",
	loplus: "⨭",
	lotimes: "⨴",
	lowast: "∗",
	lowbar: "_",
	loz: "◊",
	lozenge: "◊",
	lozf: "⧫",
	lpar: "(",
	lparlt: "⦓",
	lrarr: "⇆",
	lrcorner: "⌟",
	lrhar: "⇋",
	lrhard: "⥭",
	lrm: "‎",
	lrtri: "⊿",
	lsaquo: "‹",
	lscr: "𝓁",
	lsh: "↰",
	lsim: "≲",
	lsime: "⪍",
	lsimg: "⪏",
	lsqb: "[",
	lsquo: "‘",
	lsquor: "‚",
	lstrok: "ł",
	lt: "<",
	ltcc: "⪦",
	ltcir: "⩹",
	ltdot: "⋖",
	lthree: "⋋",
	ltimes: "⋉",
	ltlarr: "⥶",
	ltquest: "⩻",
	ltrPar: "⦖",
	ltri: "◃",
	ltrie: "⊴",
	ltrif: "◂",
	lurdshar: "⥊",
	luruhar: "⥦",
	lvertneqq: "≨︀",
	lvnE: "≨︀",
	mDDot: "∺",
	macr: "¯",
	male: "♂",
	malt: "✠",
	maltese: "✠",
	map: "↦",
	mapsto: "↦",
	mapstodown: "↧",
	mapstoleft: "↤",
	mapstoup: "↥",
	marker: "▮",
	mcomma: "⨩",
	mcy: "м",
	mdash: "—",
	measuredangle: "∡",
	mfr: "𝔪",
	mho: "℧",
	micro: "µ",
	mid: "∣",
	midast: "*",
	midcir: "⫰",
	middot: "·",
	minus: "−",
	minusb: "⊟",
	minusd: "∸",
	minusdu: "⨪",
	mlcp: "⫛",
	mldr: "…",
	mnplus: "∓",
	models: "⊧",
	mopf: "𝕞",
	mp: "∓",
	mscr: "𝓂",
	mstpos: "∾",
	mu: "μ",
	multimap: "⊸",
	mumap: "⊸",
	nGg: "⋙̸",
	nGt: "≫⃒",
	nGtv: "≫̸",
	nLeftarrow: "⇍",
	nLeftrightarrow: "⇎",
	nLl: "⋘̸",
	nLt: "≪⃒",
	nLtv: "≪̸",
	nRightarrow: "⇏",
	nVDash: "⊯",
	nVdash: "⊮",
	nabla: "∇",
	nacute: "ń",
	nang: "∠⃒",
	nap: "≉",
	napE: "⩰̸",
	napid: "≋̸",
	napos: "ŉ",
	napprox: "≉",
	natur: "♮",
	natural: "♮",
	naturals: "ℕ",
	nbsp: "\xA0",
	nbump: "≎̸",
	nbumpe: "≏̸",
	ncap: "⩃",
	ncaron: "ň",
	ncedil: "ņ",
	ncong: "≇",
	ncongdot: "⩭̸",
	ncup: "⩂",
	ncy: "н",
	ndash: "–",
	ne: "≠",
	neArr: "⇗",
	nearhk: "⤤",
	nearr: "↗",
	nearrow: "↗",
	nedot: "≐̸",
	nequiv: "≢",
	nesear: "⤨",
	nesim: "≂̸",
	nexist: "∄",
	nexists: "∄",
	nfr: "𝔫",
	ngE: "≧̸",
	nge: "≱",
	ngeq: "≱",
	ngeqq: "≧̸",
	ngeqslant: "⩾̸",
	nges: "⩾̸",
	ngsim: "≵",
	ngt: "≯",
	ngtr: "≯",
	nhArr: "⇎",
	nharr: "↮",
	nhpar: "⫲",
	ni: "∋",
	nis: "⋼",
	nisd: "⋺",
	niv: "∋",
	njcy: "њ",
	nlArr: "⇍",
	nlE: "≦̸",
	nlarr: "↚",
	nldr: "‥",
	nle: "≰",
	nleftarrow: "↚",
	nleftrightarrow: "↮",
	nleq: "≰",
	nleqq: "≦̸",
	nleqslant: "⩽̸",
	nles: "⩽̸",
	nless: "≮",
	nlsim: "≴",
	nlt: "≮",
	nltri: "⋪",
	nltrie: "⋬",
	nmid: "∤",
	nopf: "𝕟",
	not: "¬",
	notin: "∉",
	notinE: "⋹̸",
	notindot: "⋵̸",
	notinva: "∉",
	notinvb: "⋷",
	notinvc: "⋶",
	notni: "∌",
	notniva: "∌",
	notnivb: "⋾",
	notnivc: "⋽",
	npar: "∦",
	nparallel: "∦",
	nparsl: "⫽⃥",
	npart: "∂̸",
	npolint: "⨔",
	npr: "⊀",
	nprcue: "⋠",
	npre: "⪯̸",
	nprec: "⊀",
	npreceq: "⪯̸",
	nrArr: "⇏",
	nrarr: "↛",
	nrarrc: "⤳̸",
	nrarrw: "↝̸",
	nrightarrow: "↛",
	nrtri: "⋫",
	nrtrie: "⋭",
	nsc: "⊁",
	nsccue: "⋡",
	nsce: "⪰̸",
	nscr: "𝓃",
	nshortmid: "∤",
	nshortparallel: "∦",
	nsim: "≁",
	nsime: "≄",
	nsimeq: "≄",
	nsmid: "∤",
	nspar: "∦",
	nsqsube: "⋢",
	nsqsupe: "⋣",
	nsub: "⊄",
	nsubE: "⫅̸",
	nsube: "⊈",
	nsubset: "⊂⃒",
	nsubseteq: "⊈",
	nsubseteqq: "⫅̸",
	nsucc: "⊁",
	nsucceq: "⪰̸",
	nsup: "⊅",
	nsupE: "⫆̸",
	nsupe: "⊉",
	nsupset: "⊃⃒",
	nsupseteq: "⊉",
	nsupseteqq: "⫆̸",
	ntgl: "≹",
	ntilde: "ñ",
	ntlg: "≸",
	ntriangleleft: "⋪",
	ntrianglelefteq: "⋬",
	ntriangleright: "⋫",
	ntrianglerighteq: "⋭",
	nu: "ν",
	num: "#",
	numero: "№",
	numsp: " ",
	nvDash: "⊭",
	nvHarr: "⤄",
	nvap: "≍⃒",
	nvdash: "⊬",
	nvge: "≥⃒",
	nvgt: ">⃒",
	nvinfin: "⧞",
	nvlArr: "⤂",
	nvle: "≤⃒",
	nvlt: "<⃒",
	nvltrie: "⊴⃒",
	nvrArr: "⤃",
	nvrtrie: "⊵⃒",
	nvsim: "∼⃒",
	nwArr: "⇖",
	nwarhk: "⤣",
	nwarr: "↖",
	nwarrow: "↖",
	nwnear: "⤧",
	oS: "Ⓢ",
	oacute: "ó",
	oast: "⊛",
	ocir: "⊚",
	ocirc: "ô",
	ocy: "о",
	odash: "⊝",
	odblac: "ő",
	odiv: "⨸",
	odot: "⊙",
	odsold: "⦼",
	oelig: "œ",
	ofcir: "⦿",
	ofr: "𝔬",
	ogon: "˛",
	ograve: "ò",
	ogt: "⧁",
	ohbar: "⦵",
	ohm: "Ω",
	oint: "∮",
	olarr: "↺",
	olcir: "⦾",
	olcross: "⦻",
	oline: "‾",
	olt: "⧀",
	omacr: "ō",
	omega: "ω",
	omicron: "ο",
	omid: "⦶",
	ominus: "⊖",
	oopf: "𝕠",
	opar: "⦷",
	operp: "⦹",
	oplus: "⊕",
	or: "∨",
	orarr: "↻",
	ord: "⩝",
	order: "ℴ",
	orderof: "ℴ",
	ordf: "ª",
	ordm: "º",
	origof: "⊶",
	oror: "⩖",
	orslope: "⩗",
	orv: "⩛",
	oscr: "ℴ",
	oslash: "ø",
	osol: "⊘",
	otilde: "õ",
	otimes: "⊗",
	otimesas: "⨶",
	ouml: "ö",
	ovbar: "⌽",
	par: "∥",
	para: "¶",
	parallel: "∥",
	parsim: "⫳",
	parsl: "⫽",
	part: "∂",
	pcy: "п",
	percnt: "%",
	period: ".",
	permil: "‰",
	perp: "⊥",
	pertenk: "‱",
	pfr: "𝔭",
	phi: "φ",
	phiv: "ϕ",
	phmmat: "ℳ",
	phone: "☎",
	pi: "π",
	pitchfork: "⋔",
	piv: "ϖ",
	planck: "ℏ",
	planckh: "ℎ",
	plankv: "ℏ",
	plus: "+",
	plusacir: "⨣",
	plusb: "⊞",
	pluscir: "⨢",
	plusdo: "∔",
	plusdu: "⨥",
	pluse: "⩲",
	plusmn: "±",
	plussim: "⨦",
	plustwo: "⨧",
	pm: "±",
	pointint: "⨕",
	popf: "𝕡",
	pound: "£",
	pr: "≺",
	prE: "⪳",
	prap: "⪷",
	prcue: "≼",
	pre: "⪯",
	prec: "≺",
	precapprox: "⪷",
	preccurlyeq: "≼",
	preceq: "⪯",
	precnapprox: "⪹",
	precneqq: "⪵",
	precnsim: "⋨",
	precsim: "≾",
	prime: "′",
	primes: "ℙ",
	prnE: "⪵",
	prnap: "⪹",
	prnsim: "⋨",
	prod: "∏",
	profalar: "⌮",
	profline: "⌒",
	profsurf: "⌓",
	prop: "∝",
	propto: "∝",
	prsim: "≾",
	prurel: "⊰",
	pscr: "𝓅",
	psi: "ψ",
	puncsp: " ",
	qfr: "𝔮",
	qint: "⨌",
	qopf: "𝕢",
	qprime: "⁗",
	qscr: "𝓆",
	quaternions: "ℍ",
	quatint: "⨖",
	quest: "?",
	questeq: "≟",
	quot: "\"",
	rAarr: "⇛",
	rArr: "⇒",
	rAtail: "⤜",
	rBarr: "⤏",
	rHar: "⥤",
	race: "∽̱",
	racute: "ŕ",
	radic: "√",
	raemptyv: "⦳",
	rang: "⟩",
	rangd: "⦒",
	range: "⦥",
	rangle: "⟩",
	raquo: "»",
	rarr: "→",
	rarrap: "⥵",
	rarrb: "⇥",
	rarrbfs: "⤠",
	rarrc: "⤳",
	rarrfs: "⤞",
	rarrhk: "↪",
	rarrlp: "↬",
	rarrpl: "⥅",
	rarrsim: "⥴",
	rarrtl: "↣",
	rarrw: "↝",
	ratail: "⤚",
	ratio: "∶",
	rationals: "ℚ",
	rbarr: "⤍",
	rbbrk: "❳",
	rbrace: "}",
	rbrack: "]",
	rbrke: "⦌",
	rbrksld: "⦎",
	rbrkslu: "⦐",
	rcaron: "ř",
	rcedil: "ŗ",
	rceil: "⌉",
	rcub: "}",
	rcy: "р",
	rdca: "⤷",
	rdldhar: "⥩",
	rdquo: "”",
	rdquor: "”",
	rdsh: "↳",
	real: "ℜ",
	realine: "ℛ",
	realpart: "ℜ",
	reals: "ℝ",
	rect: "▭",
	reg: "®",
	rfisht: "⥽",
	rfloor: "⌋",
	rfr: "𝔯",
	rhard: "⇁",
	rharu: "⇀",
	rharul: "⥬",
	rho: "ρ",
	rhov: "ϱ",
	rightarrow: "→",
	rightarrowtail: "↣",
	rightharpoondown: "⇁",
	rightharpoonup: "⇀",
	rightleftarrows: "⇄",
	rightleftharpoons: "⇌",
	rightrightarrows: "⇉",
	rightsquigarrow: "↝",
	rightthreetimes: "⋌",
	ring: "˚",
	risingdotseq: "≓",
	rlarr: "⇄",
	rlhar: "⇌",
	rlm: "‏",
	rmoust: "⎱",
	rmoustache: "⎱",
	rnmid: "⫮",
	roang: "⟭",
	roarr: "⇾",
	robrk: "⟧",
	ropar: "⦆",
	ropf: "𝕣",
	roplus: "⨮",
	rotimes: "⨵",
	rpar: ")",
	rpargt: "⦔",
	rppolint: "⨒",
	rrarr: "⇉",
	rsaquo: "›",
	rscr: "𝓇",
	rsh: "↱",
	rsqb: "]",
	rsquo: "’",
	rsquor: "’",
	rthree: "⋌",
	rtimes: "⋊",
	rtri: "▹",
	rtrie: "⊵",
	rtrif: "▸",
	rtriltri: "⧎",
	ruluhar: "⥨",
	rx: "℞",
	sacute: "ś",
	sbquo: "‚",
	sc: "≻",
	scE: "⪴",
	scap: "⪸",
	scaron: "š",
	sccue: "≽",
	sce: "⪰",
	scedil: "ş",
	scirc: "ŝ",
	scnE: "⪶",
	scnap: "⪺",
	scnsim: "⋩",
	scpolint: "⨓",
	scsim: "≿",
	scy: "с",
	sdot: "⋅",
	sdotb: "⊡",
	sdote: "⩦",
	seArr: "⇘",
	searhk: "⤥",
	searr: "↘",
	searrow: "↘",
	sect: "§",
	semi: ";",
	seswar: "⤩",
	setminus: "∖",
	setmn: "∖",
	sext: "✶",
	sfr: "𝔰",
	sfrown: "⌢",
	sharp: "♯",
	shchcy: "щ",
	shcy: "ш",
	shortmid: "∣",
	shortparallel: "∥",
	shy: "­",
	sigma: "σ",
	sigmaf: "ς",
	sigmav: "ς",
	sim: "∼",
	simdot: "⩪",
	sime: "≃",
	simeq: "≃",
	simg: "⪞",
	simgE: "⪠",
	siml: "⪝",
	simlE: "⪟",
	simne: "≆",
	simplus: "⨤",
	simrarr: "⥲",
	slarr: "←",
	smallsetminus: "∖",
	smashp: "⨳",
	smeparsl: "⧤",
	smid: "∣",
	smile: "⌣",
	smt: "⪪",
	smte: "⪬",
	smtes: "⪬︀",
	softcy: "ь",
	sol: "/",
	solb: "⧄",
	solbar: "⌿",
	sopf: "𝕤",
	spades: "♠",
	spadesuit: "♠",
	spar: "∥",
	sqcap: "⊓",
	sqcaps: "⊓︀",
	sqcup: "⊔",
	sqcups: "⊔︀",
	sqsub: "⊏",
	sqsube: "⊑",
	sqsubset: "⊏",
	sqsubseteq: "⊑",
	sqsup: "⊐",
	sqsupe: "⊒",
	sqsupset: "⊐",
	sqsupseteq: "⊒",
	squ: "□",
	square: "□",
	squarf: "▪",
	squf: "▪",
	srarr: "→",
	sscr: "𝓈",
	ssetmn: "∖",
	ssmile: "⌣",
	sstarf: "⋆",
	star: "☆",
	starf: "★",
	straightepsilon: "ϵ",
	straightphi: "ϕ",
	strns: "¯",
	sub: "⊂",
	subE: "⫅",
	subdot: "⪽",
	sube: "⊆",
	subedot: "⫃",
	submult: "⫁",
	subnE: "⫋",
	subne: "⊊",
	subplus: "⪿",
	subrarr: "⥹",
	subset: "⊂",
	subseteq: "⊆",
	subseteqq: "⫅",
	subsetneq: "⊊",
	subsetneqq: "⫋",
	subsim: "⫇",
	subsub: "⫕",
	subsup: "⫓",
	succ: "≻",
	succapprox: "⪸",
	succcurlyeq: "≽",
	succeq: "⪰",
	succnapprox: "⪺",
	succneqq: "⪶",
	succnsim: "⋩",
	succsim: "≿",
	sum: "∑",
	sung: "♪",
	sup1: "¹",
	sup2: "²",
	sup3: "³",
	sup: "⊃",
	supE: "⫆",
	supdot: "⪾",
	supdsub: "⫘",
	supe: "⊇",
	supedot: "⫄",
	suphsol: "⟉",
	suphsub: "⫗",
	suplarr: "⥻",
	supmult: "⫂",
	supnE: "⫌",
	supne: "⊋",
	supplus: "⫀",
	supset: "⊃",
	supseteq: "⊇",
	supseteqq: "⫆",
	supsetneq: "⊋",
	supsetneqq: "⫌",
	supsim: "⫈",
	supsub: "⫔",
	supsup: "⫖",
	swArr: "⇙",
	swarhk: "⤦",
	swarr: "↙",
	swarrow: "↙",
	swnwar: "⤪",
	szlig: "ß",
	target: "⌖",
	tau: "τ",
	tbrk: "⎴",
	tcaron: "ť",
	tcedil: "ţ",
	tcy: "т",
	tdot: "⃛",
	telrec: "⌕",
	tfr: "𝔱",
	there4: "∴",
	therefore: "∴",
	theta: "θ",
	thetasym: "ϑ",
	thetav: "ϑ",
	thickapprox: "≈",
	thicksim: "∼",
	thinsp: " ",
	thkap: "≈",
	thksim: "∼",
	thorn: "þ",
	tilde: "˜",
	times: "×",
	timesb: "⊠",
	timesbar: "⨱",
	timesd: "⨰",
	tint: "∭",
	toea: "⤨",
	top: "⊤",
	topbot: "⌶",
	topcir: "⫱",
	topf: "𝕥",
	topfork: "⫚",
	tosa: "⤩",
	tprime: "‴",
	trade: "™",
	triangle: "▵",
	triangledown: "▿",
	triangleleft: "◃",
	trianglelefteq: "⊴",
	triangleq: "≜",
	triangleright: "▹",
	trianglerighteq: "⊵",
	tridot: "◬",
	trie: "≜",
	triminus: "⨺",
	triplus: "⨹",
	trisb: "⧍",
	tritime: "⨻",
	trpezium: "⏢",
	tscr: "𝓉",
	tscy: "ц",
	tshcy: "ћ",
	tstrok: "ŧ",
	twixt: "≬",
	twoheadleftarrow: "↞",
	twoheadrightarrow: "↠",
	uArr: "⇑",
	uHar: "⥣",
	uacute: "ú",
	uarr: "↑",
	ubrcy: "ў",
	ubreve: "ŭ",
	ucirc: "û",
	ucy: "у",
	udarr: "⇅",
	udblac: "ű",
	udhar: "⥮",
	ufisht: "⥾",
	ufr: "𝔲",
	ugrave: "ù",
	uharl: "↿",
	uharr: "↾",
	uhblk: "▀",
	ulcorn: "⌜",
	ulcorner: "⌜",
	ulcrop: "⌏",
	ultri: "◸",
	umacr: "ū",
	uml: "¨",
	uogon: "ų",
	uopf: "𝕦",
	uparrow: "↑",
	updownarrow: "↕",
	upharpoonleft: "↿",
	upharpoonright: "↾",
	uplus: "⊎",
	upsi: "υ",
	upsih: "ϒ",
	upsilon: "υ",
	upuparrows: "⇈",
	urcorn: "⌝",
	urcorner: "⌝",
	urcrop: "⌎",
	uring: "ů",
	urtri: "◹",
	uscr: "𝓊",
	utdot: "⋰",
	utilde: "ũ",
	utri: "▵",
	utrif: "▴",
	uuarr: "⇈",
	uuml: "ü",
	uwangle: "⦧",
	vArr: "⇕",
	vBar: "⫨",
	vBarv: "⫩",
	vDash: "⊨",
	vangrt: "⦜",
	varepsilon: "ϵ",
	varkappa: "ϰ",
	varnothing: "∅",
	varphi: "ϕ",
	varpi: "ϖ",
	varpropto: "∝",
	varr: "↕",
	varrho: "ϱ",
	varsigma: "ς",
	varsubsetneq: "⊊︀",
	varsubsetneqq: "⫋︀",
	varsupsetneq: "⊋︀",
	varsupsetneqq: "⫌︀",
	vartheta: "ϑ",
	vartriangleleft: "⊲",
	vartriangleright: "⊳",
	vcy: "в",
	vdash: "⊢",
	vee: "∨",
	veebar: "⊻",
	veeeq: "≚",
	vellip: "⋮",
	verbar: "|",
	vert: "|",
	vfr: "𝔳",
	vltri: "⊲",
	vnsub: "⊂⃒",
	vnsup: "⊃⃒",
	vopf: "𝕧",
	vprop: "∝",
	vrtri: "⊳",
	vscr: "𝓋",
	vsubnE: "⫋︀",
	vsubne: "⊊︀",
	vsupnE: "⫌︀",
	vsupne: "⊋︀",
	vzigzag: "⦚",
	wcirc: "ŵ",
	wedbar: "⩟",
	wedge: "∧",
	wedgeq: "≙",
	weierp: "℘",
	wfr: "𝔴",
	wopf: "𝕨",
	wp: "℘",
	wr: "≀",
	wreath: "≀",
	wscr: "𝓌",
	xcap: "⋂",
	xcirc: "◯",
	xcup: "⋃",
	xdtri: "▽",
	xfr: "𝔵",
	xhArr: "⟺",
	xharr: "⟷",
	xi: "ξ",
	xlArr: "⟸",
	xlarr: "⟵",
	xmap: "⟼",
	xnis: "⋻",
	xodot: "⨀",
	xopf: "𝕩",
	xoplus: "⨁",
	xotime: "⨂",
	xrArr: "⟹",
	xrarr: "⟶",
	xscr: "𝓍",
	xsqcup: "⨆",
	xuplus: "⨄",
	xutri: "△",
	xvee: "⋁",
	xwedge: "⋀",
	yacute: "ý",
	yacy: "я",
	ycirc: "ŷ",
	ycy: "ы",
	yen: "¥",
	yfr: "𝔶",
	yicy: "ї",
	yopf: "𝕪",
	yscr: "𝓎",
	yucy: "ю",
	yuml: "ÿ",
	zacute: "ź",
	zcaron: "ž",
	zcy: "з",
	zdot: "ż",
	zeetrf: "ℨ",
	zeta: "ζ",
	zfr: "𝔷",
	zhcy: "ж",
	zigrarr: "⇝",
	zopf: "𝕫",
	zscr: "𝓏",
	zwj: "‍",
	zwnj: "‌"
}, bg = {}.hasOwnProperty;
function Kn(e) {
	return bg.call(Ja, e) ? Ja[e] : !1;
}
function Ml(e, t) {
	const n = Number.parseInt(e, t);
	return n < 9 || n === 11 || n > 13 && n < 32 || n > 126 && n < 160 || n > 55295 && n < 57344 || n > 64975 && n < 65008 || (n & 65535) === 65535 || (n & 65535) === 65534 || n > 1114111 ? "�" : String.fromCodePoint(n);
}
const Sg = /\\([!-/:-@[-`{-~])|&(#(?:\d{1,7}|x[\da-f]{1,6})|[\da-z]{1,31});/gi;
function Fg(e) {
	return e.replace(Sg, yg);
}
function yg(e, t, n) {
	if (t) return t;
	if (n.charCodeAt(0) === 35) {
		const r = n.charCodeAt(1), i = r === 120 || r === 88;
		return Ml(n.slice(i ? 2 : 1), i ? 16 : 10);
	}
	return Kn(n) || e;
}
function kr(e) {
	if (e === null || ae(e) || Ze(e)) return 1;
	if (St(e)) return 2;
}
function Lg() {
	return {
		enter: {
			table: Og,
			tableData: Za,
			tableHeader: Za,
			tableRow: Rg
		},
		exit: {
			codeText: Bg,
			table: kg,
			tableData: Ei,
			tableHeader: Ei,
			tableRow: Ei
		}
	};
}
function Og(e) {
	const t = e._align;
	this.enter({
		type: "table",
		align: t.map(function(n) {
			return n === "none" ? null : n;
		}),
		children: []
	}, e), this.data.inTable = !0;
}
function kg(e) {
	this.exit(e), this.data.inTable = void 0;
}
function Rg(e) {
	this.enter({
		type: "tableRow",
		children: []
	}, e);
}
function Ei(e) {
	this.exit(e);
}
function Za(e) {
	this.enter({
		type: "tableCell",
		children: []
	}, e);
}
function Bg(e) {
	let t = this.resume();
	this.data.inTable && (t = t.replace(/\\([\\|])/g, Pg));
	const n = this.stack[this.stack.length - 1];
	n.type, n.value = t, this.exit(e);
}
function Pg(e, t) {
	return t === "|" ? t : e;
}
function wg(e) {
	const t = e || {}, n = t.tableCellPadding, r = t.tablePipeAlign, i = t.stringLength, s = n ? " " : "|";
	return {
		unsafe: [
			{
				character: "\r",
				inConstruct: "tableCell"
			},
			{
				character: `
`,
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: "|",
				after: "[	 :-]"
			},
			{
				character: "|",
				inConstruct: "tableCell"
			},
			{
				atBreak: !0,
				character: ":",
				after: "-"
			},
			{
				atBreak: !0,
				character: "-",
				after: "[:|-]"
			}
		],
		handlers: {
			inlineCode: m,
			table: a,
			tableCell: l,
			tableRow: o
		}
	};
	function a(d, D, S, y) {
		return h(E(d, S, y), d.align);
	}
	function o(d, D, S, y) {
		const N = h([f(d, S, y)]);
		return N.slice(0, N.indexOf(`
`));
	}
	function l(d, D, S, y) {
		const N = S.enter("tableCell"), F = S.enter("phrasing"), B = S.containerPhrasing(d, {
			...y,
			before: s,
			after: s
		});
		return F(), N(), B;
	}
	function h(d, D) {
		return HT(d, {
			align: D,
			alignDelimiters: r,
			padding: n,
			stringLength: i
		});
	}
	function E(d, D, S) {
		const y = d.children;
		let N = -1;
		const F = [], B = D.enter("table");
		for (; ++N < y.length;) F[N] = f(y[N], D, S);
		return B(), F;
	}
	function f(d, D, S) {
		const y = d.children;
		let N = -1;
		const F = [], B = D.enter("tableRow");
		for (; ++N < y.length;) F[N] = l(y[N], d, D, S);
		return B(), F;
	}
	function m(d, D, S) {
		let y = xl.inlineCode(d, D, S);
		return S.stack.includes("tableCell") && (y = y.replace(/\|/g, "\\$&")), y;
	}
}
function xg() {
	return { exit: {
		taskListCheckValueChecked: eo,
		taskListCheckValueUnchecked: eo,
		paragraph: vg
	} };
}
function Mg() {
	return {
		unsafe: [{
			atBreak: !0,
			character: "-",
			after: "[:|-]"
		}],
		handlers: { listItem: Ug }
	};
}
function eo(e) {
	const t = this.stack[this.stack.length - 2];
	t.type, t.checked = e.type === "taskListCheckValueChecked";
}
function vg(e) {
	const t = this.stack[this.stack.length - 2];
	if (t && t.type === "listItem" && typeof t.checked == "boolean") {
		const n = this.stack[this.stack.length - 1];
		n.type;
		const r = n.children[0];
		if (r && r.type === "text") {
			const i = t.children;
			let s = -1, a;
			for (; ++s < i.length;) {
				const o = i[s];
				if (o.type === "paragraph") {
					a = o;
					break;
				}
			}
			a === n && (r.value = r.value.slice(1), r.value.length === 0 ? n.children.shift() : n.position && r.position && typeof r.position.start.offset == "number" && (r.position.start.column++, r.position.start.offset++, n.position.start = Object.assign({}, r.position.start)));
		}
	}
	this.exit(e);
}
function Ug(e, t, n, r) {
	const i = e.children[0], s = typeof e.checked == "boolean" && i && i.type === "paragraph", a = "[" + (e.checked ? "x" : " ") + "] ", o = n.createTracker(r);
	s && o.move(a);
	let l = xl.listItem(e, t, n, {
		...r,
		...o.current()
	});
	return s && (l = l.replace(/^(?:[*+-]|\d+\.)([\r\n]| {1,3})/, h)), l;
	function h(E) {
		return E + a;
	}
}
function Hg() {
	return [
		uT(),
		LT(),
		BT(),
		Lg(),
		xg()
	];
}
function $g(e) {
	return { extensions: [
		lT(),
		OT(e),
		PT(),
		wg(e),
		Mg()
	] };
}
function Je(e, t, n, r) {
	const i = e.length;
	let s = 0, a;
	if (t < 0 ? t = -t > i ? 0 : i + t : t = t > i ? i : t, n = n > 0 ? n : 0, r.length < 1e4) a = Array.from(r), a.unshift(t, n), e.splice(...a);
	else for (n && e.splice(t, n); s < r.length;) a = r.slice(s, s + 1e4), a.unshift(t, 0), e.splice(...a), s += 1e4, t += 1e4;
}
function Qe(e, t) {
	return e.length > 0 ? (Je(e, e.length, 0, t), e) : t;
}
const to = {}.hasOwnProperty;
function vl(e) {
	const t = {};
	let n = -1;
	for (; ++n < e.length;) qg(t, e[n]);
	return t;
}
function qg(e, t) {
	let n;
	for (n in t) {
		const r = (to.call(e, n) ? e[n] : void 0) || (e[n] = {}), i = t[n];
		let s;
		if (i) for (s in i) {
			to.call(r, s) || (r[s] = []);
			const a = i[s];
			Yg(r[s], Array.isArray(a) ? a : a ? [a] : []);
		}
	}
}
function Yg(e, t) {
	let n = -1;
	const r = [];
	for (; ++n < t.length;) (t[n].add === "after" ? e : r).push(t[n]);
	Je(e, 0, 0, r);
}
const zg = {
	tokenize: Xg,
	partial: !0
}, Ul = {
	tokenize: jg,
	partial: !0
}, Hl = {
	tokenize: Jg,
	partial: !0
}, $l = {
	tokenize: Zg,
	partial: !0
}, Wg = {
	tokenize: eD,
	partial: !0
}, ql = {
	name: "wwwAutolink",
	tokenize: Qg,
	previous: zl
}, Yl = {
	name: "protocolAutolink",
	tokenize: Kg,
	previous: Wl
}, ft = {
	name: "emailAutolink",
	tokenize: Gg,
	previous: Vl
}, st = {};
function Vg() {
	return { text: st };
}
let Ot = 48;
for (; Ot < 123;) st[Ot] = ft, Ot++, Ot === 58 ? Ot = 65 : Ot === 91 && (Ot = 97);
st[43] = ft;
st[45] = ft;
st[46] = ft;
st[95] = ft;
st[72] = [ft, Yl];
st[104] = [ft, Yl];
st[87] = [ft, ql];
st[119] = [ft, ql];
function Gg(e, t, n) {
	const r = this;
	let i, s;
	return a;
	function a(f) {
		return !rs(f) || !Vl.call(r, r.previous) || vs(r.events) ? n(f) : (e.enter("literalAutolink"), e.enter("literalAutolinkEmail"), o(f));
	}
	function o(f) {
		return rs(f) ? (e.consume(f), o) : f === 64 ? (e.consume(f), l) : n(f);
	}
	function l(f) {
		return f === 46 ? e.check(Wg, E, h)(f) : f === 45 || f === 95 || Ce(f) ? (s = !0, e.consume(f), l) : E(f);
	}
	function h(f) {
		return e.consume(f), i = !0, l;
	}
	function E(f) {
		return s && i && be(r.previous) ? (e.exit("literalAutolinkEmail"), e.exit("literalAutolink"), t(f)) : n(f);
	}
}
function Qg(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return a !== 87 && a !== 119 || !zl.call(r, r.previous) || vs(r.events) ? n(a) : (e.enter("literalAutolink"), e.enter("literalAutolinkWww"), e.check(zg, e.attempt(Ul, e.attempt(Hl, s), n), n)(a));
	}
	function s(a) {
		return e.exit("literalAutolinkWww"), e.exit("literalAutolink"), t(a);
	}
}
function Kg(e, t, n) {
	const r = this;
	let i = "", s = !1;
	return a;
	function a(f) {
		return (f === 72 || f === 104) && Wl.call(r, r.previous) && !vs(r.events) ? (e.enter("literalAutolink"), e.enter("literalAutolinkHttp"), i += String.fromCodePoint(f), e.consume(f), o) : n(f);
	}
	function o(f) {
		if (be(f) && i.length < 5) return i += String.fromCodePoint(f), e.consume(f), o;
		if (f === 58) {
			const m = i.toLowerCase();
			if (m === "http" || m === "https") return e.consume(f), l;
		}
		return n(f);
	}
	function l(f) {
		return f === 47 ? (e.consume(f), s ? h : (s = !0, l)) : n(f);
	}
	function h(f) {
		return f === null || Or(f) || ae(f) || Ze(f) || St(f) ? n(f) : e.attempt(Ul, e.attempt(Hl, E), n)(f);
	}
	function E(f) {
		return e.exit("literalAutolinkHttp"), e.exit("literalAutolink"), t(f);
	}
}
function Xg(e, t, n) {
	let r = 0;
	return i;
	function i(a) {
		return (a === 87 || a === 119) && r < 3 ? (r++, e.consume(a), i) : a === 46 && r === 3 ? (e.consume(a), s) : n(a);
	}
	function s(a) {
		return a === null ? n(a) : t(a);
	}
}
function jg(e, t, n) {
	let r, i, s;
	return a;
	function a(h) {
		return h === 46 || h === 95 ? e.check($l, l, o)(h) : h === null || ae(h) || Ze(h) || h !== 45 && St(h) ? l(h) : (s = !0, e.consume(h), a);
	}
	function o(h) {
		return h === 95 ? r = !0 : (i = r, r = void 0), e.consume(h), a;
	}
	function l(h) {
		return i || r || !s ? n(h) : t(h);
	}
}
function Jg(e, t) {
	let n = 0, r = 0;
	return i;
	function i(a) {
		return a === 40 ? (n++, e.consume(a), i) : a === 41 && r < n ? s(a) : a === 33 || a === 34 || a === 38 || a === 39 || a === 41 || a === 42 || a === 44 || a === 46 || a === 58 || a === 59 || a === 60 || a === 63 || a === 93 || a === 95 || a === 126 ? e.check($l, t, s)(a) : a === null || ae(a) || Ze(a) ? t(a) : (e.consume(a), i);
	}
	function s(a) {
		return a === 41 && r++, e.consume(a), i;
	}
}
function Zg(e, t, n) {
	return r;
	function r(o) {
		return o === 33 || o === 34 || o === 39 || o === 41 || o === 42 || o === 44 || o === 46 || o === 58 || o === 59 || o === 63 || o === 95 || o === 126 ? (e.consume(o), r) : o === 38 ? (e.consume(o), s) : o === 93 ? (e.consume(o), i) : o === 60 || o === null || ae(o) || Ze(o) ? t(o) : n(o);
	}
	function i(o) {
		return o === null || o === 40 || o === 91 || ae(o) || Ze(o) ? t(o) : r(o);
	}
	function s(o) {
		return be(o) ? a(o) : n(o);
	}
	function a(o) {
		return o === 59 ? (e.consume(o), r) : be(o) ? (e.consume(o), a) : n(o);
	}
}
function eD(e, t, n) {
	return r;
	function r(s) {
		return e.consume(s), i;
	}
	function i(s) {
		return Ce(s) ? n(s) : t(s);
	}
}
function zl(e) {
	return e === null || e === 40 || e === 42 || e === 95 || e === 91 || e === 93 || e === 126 || ae(e);
}
function Wl(e) {
	return !be(e);
}
function Vl(e) {
	return !(e === 47 || rs(e));
}
function rs(e) {
	return e === 43 || e === 45 || e === 46 || e === 95 || Ce(e);
}
function vs(e) {
	let t = e.length, n = !1;
	for (; t--;) {
		const r = e[t][1];
		if ((r.type === "labelLink" || r.type === "labelImage") && !r._balanced) {
			n = !0;
			break;
		}
		if (r._gfmAutolinkLiteralWalkedInto) {
			n = !1;
			break;
		}
	}
	return e.length > 0 && !n && (e[e.length - 1][1]._gfmAutolinkLiteralWalkedInto = !0), n;
}
function Tn(e) {
	const t = [];
	let n = -1, r = 0, i = 0;
	for (; ++n < e.length;) {
		const s = e.charCodeAt(n);
		let a = "";
		if (s === 37 && Ce(e.charCodeAt(n + 1)) && Ce(e.charCodeAt(n + 2))) i = 2;
		else if (s < 128) /[!#$&-;=?-Z_a-z~]/.test(String.fromCharCode(s)) || (a = String.fromCharCode(s));
		else if (s > 55295 && s < 57344) {
			const o = e.charCodeAt(n + 1);
			s < 56320 && o > 56319 && o < 57344 ? (a = String.fromCharCode(s, o), i = 1) : a = "�";
		} else a = String.fromCharCode(s);
		a && (t.push(e.slice(r, n), encodeURIComponent(a)), r = n + i + 1, a = ""), i && (n += i, i = 0);
	}
	return t.join("") + e.slice(r);
}
function Gr(e, t, n) {
	const r = [];
	let i = -1;
	for (; ++i < e.length;) {
		const s = e[i].resolveAll;
		s && !r.includes(s) && (t = s(t, n), r.push(s));
	}
	return t;
}
const is = {
	name: "attention",
	resolveAll: tD,
	tokenize: nD
};
function tD(e, t) {
	let n = -1, r;
	for (; ++n < e.length;) if (e[n][0] === "enter" && e[n][1].type === "attentionSequence" && e[n][1]._close) {
		let i = n;
		for (; i--;) if (e[i][0] === "exit" && e[i][1].type === "attentionSequence" && e[i][1]._open && t.sliceSerialize(e[i][1]).charCodeAt(0) === t.sliceSerialize(e[n][1]).charCodeAt(0)) {
			if ((e[i][1]._close || e[n][1]._open) && (e[n][1].end.offset - e[n][1].start.offset) % 3 && !((e[i][1].end.offset - e[i][1].start.offset + e[n][1].end.offset - e[n][1].start.offset) % 3)) continue;
			const s = e[i][1].end.offset - e[i][1].start.offset > 1 && e[n][1].end.offset - e[n][1].start.offset > 1 ? 2 : 1, a = { ...e[i][1].end }, o = { ...e[n][1].start };
			no(a, -s), no(o, s);
			const l = {
				type: s > 1 ? "strongSequence" : "emphasisSequence",
				start: a,
				end: { ...e[i][1].end }
			}, h = {
				type: s > 1 ? "strongSequence" : "emphasisSequence",
				start: { ...e[n][1].start },
				end: o
			}, E = {
				type: s > 1 ? "strongText" : "emphasisText",
				start: { ...e[i][1].end },
				end: { ...e[n][1].start }
			}, f = {
				type: s > 1 ? "strong" : "emphasis",
				start: { ...l.start },
				end: { ...h.end }
			};
			e[i][1].end = { ...l.start }, e[n][1].start = { ...h.end }, r = [], e[i][1].end.offset - e[i][1].start.offset && (r = Qe(r, [[
				"enter",
				e[i][1],
				t
			], [
				"exit",
				e[i][1],
				t
			]])), r = Qe(r, [
				[
					"enter",
					f,
					t
				],
				[
					"enter",
					l,
					t
				],
				[
					"exit",
					l,
					t
				],
				[
					"enter",
					E,
					t
				]
			]), r = Qe(r, Gr(t.parser.constructs.insideSpan.null, e.slice(i + 1, n), t)), r = Qe(r, [
				[
					"exit",
					E,
					t
				],
				[
					"enter",
					h,
					t
				],
				[
					"exit",
					h,
					t
				],
				[
					"exit",
					f,
					t
				]
			]);
			let m = 0;
			e[n][1].end.offset - e[n][1].start.offset && (m = 2, r = Qe(r, [[
				"enter",
				e[n][1],
				t
			], [
				"exit",
				e[n][1],
				t
			]])), Je(e, i - 1, n - i + 3, r), n = i + r.length - m - 2;
			break;
		}
	}
	for (n = -1; ++n < e.length;) e[n][1].type === "attentionSequence" && (e[n][1].type = "data");
	return e;
}
function nD(e, t) {
	const n = this.parser.constructs.attentionMarkers.null, r = this.previous, i = kr(r);
	let s;
	return a;
	function a(l) {
		return s = l, e.enter("attentionSequence"), o(l);
	}
	function o(l) {
		if (l === s) return e.consume(l), o;
		const h = e.exit("attentionSequence"), E = kr(l), f = !E || E === 2 && i || n.includes(l) && l !== 42 && l !== 95, m = !i || i === 2 && E || n.includes(r) && r !== 42 && r !== 95;
		return h._open = !!(s === 42 ? f : f && (i || !m)), h._close = !!(s === 42 ? m : m && (E || !f)), t(l);
	}
}
function no(e, t) {
	e.column += t, e.offset += t, e._bufferIndex += t;
}
const rD = {
	name: "autolink",
	tokenize: iD
};
function iD(e, t, n) {
	let r = 0;
	return i;
	function i(d) {
		return e.enter("autolink"), e.enter("autolinkMarker"), e.consume(d), e.exit("autolinkMarker"), e.enter("autolinkProtocol"), s;
	}
	function s(d) {
		return be(d) ? (e.consume(d), a) : d === 64 ? n(d) : h(d);
	}
	function a(d) {
		return d === 43 || d === 45 || d === 46 || Ce(d) ? (r = 1, o(d)) : h(d);
	}
	function o(d) {
		return d === 58 ? (e.consume(d), r = 0, l) : (d === 43 || d === 45 || d === 46 || Ce(d)) && r++ < 32 ? (e.consume(d), o) : (r = 0, h(d));
	}
	function l(d) {
		return d === 62 ? (e.exit("autolinkProtocol"), e.enter("autolinkMarker"), e.consume(d), e.exit("autolinkMarker"), e.exit("autolink"), t) : d === null || d === 32 || d === 60 || Or(d) ? n(d) : (e.consume(d), l);
	}
	function h(d) {
		return d === 64 ? (e.consume(d), E) : eT(d) ? (e.consume(d), h) : n(d);
	}
	function E(d) {
		return Ce(d) ? f(d) : n(d);
	}
	function f(d) {
		return d === 46 ? (e.consume(d), r = 0, E) : d === 62 ? (e.exit("autolinkProtocol").type = "autolinkEmail", e.enter("autolinkMarker"), e.consume(d), e.exit("autolinkMarker"), e.exit("autolink"), t) : m(d);
	}
	function m(d) {
		if ((d === 45 || Ce(d)) && r++ < 63) {
			const D = d === 45 ? m : f;
			return e.consume(d), D;
		}
		return n(d);
	}
}
function oe(e, t, n, r) {
	const i = r ? r - 1 : 1 / 0;
	let s = 0;
	return a;
	function a(l) {
		return te(l) ? (e.enter(n), o(l)) : t(l);
	}
	function o(l) {
		return te(l) && s++ < i ? (e.consume(l), o) : (e.exit(n), t(l));
	}
}
function Gl(e, t, n, r, i, s) {
	let a = 0;
	return o;
	function o(E) {
		return s > 0 && te(E) ? (e.enter(r), l(E)) : h(E);
	}
	function l(E) {
		return te(E) && a < s ? (e.consume(E), a++, l) : (e.exit(r), h(E));
	}
	function h(E) {
		return a >= i ? t(E) : n(E);
	}
}
const nr = {
	partial: !0,
	tokenize: sD
};
function sD(e, t, n) {
	return r;
	function r(s) {
		return te(s) ? oe(e, i, "linePrefix")(s) : i(s);
	}
	function i(s) {
		return s === null || Q(s) ? t(s) : n(s);
	}
}
const Ql = {
	continuation: { tokenize: oD },
	exit: uD,
	name: "blockQuote",
	tokenize: aD
};
function aD(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		if (a === 62) {
			const o = r.containerState;
			return o.open || (e.enter("blockQuote", { _container: !0 }), o.open = !0), e.enter("blockQuotePrefix"), e.enter("blockQuoteMarker"), e.consume(a), e.exit("blockQuoteMarker"), s;
		}
		return n(a);
	}
	function s(a) {
		return te(a) ? (e.enter("blockQuotePrefixWhitespace"), e.consume(a), e.exit("blockQuotePrefixWhitespace"), e.exit("blockQuotePrefix"), t) : (e.exit("blockQuotePrefix"), t(a));
	}
}
function oD(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return te(a) ? oe(e, s, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(a) : s(a);
	}
	function s(a) {
		return e.attempt(Ql, t, n)(a);
	}
}
function uD(e) {
	e.exit("blockQuote");
}
const Kl = {
	name: "characterEscape",
	tokenize: lD
};
function lD(e, t, n) {
	return r;
	function r(s) {
		return e.enter("characterEscape"), e.enter("escapeMarker"), e.consume(s), e.exit("escapeMarker"), i;
	}
	function i(s) {
		return nT(s) ? (e.enter("characterEscapeValue"), e.consume(s), e.exit("characterEscapeValue"), e.exit("characterEscape"), t) : n(s);
	}
}
const Xl = {
	name: "characterReference",
	tokenize: cD
};
function cD(e, t, n) {
	const r = this;
	let i = 0, s, a;
	return o;
	function o(f) {
		return e.enter("characterReference"), e.enter("characterReferenceMarker"), e.consume(f), e.exit("characterReferenceMarker"), l;
	}
	function l(f) {
		return f === 35 ? (e.enter("characterReferenceMarkerNumeric"), e.consume(f), e.exit("characterReferenceMarkerNumeric"), h) : (e.enter("characterReferenceValue"), s = 31, a = Ce, E(f));
	}
	function h(f) {
		return f === 88 || f === 120 ? (e.enter("characterReferenceMarkerHexadecimal"), e.consume(f), e.exit("characterReferenceMarkerHexadecimal"), e.enter("characterReferenceValue"), s = 6, a = tT, E) : (e.enter("characterReferenceValue"), s = 7, a = ns, E(f));
	}
	function E(f) {
		if (f === 59 && i) {
			const m = e.exit("characterReferenceValue");
			return a === Ce && !Kn(r.sliceSerialize(m)) ? n(f) : (e.enter("characterReferenceMarker"), e.consume(f), e.exit("characterReferenceMarker"), e.exit("characterReference"), t);
		}
		return a(f) && i++ < s ? (e.consume(f), E) : n(f);
	}
}
const ss = {
	partial: !0,
	tokenize: hD
};
function hD(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return a === null ? n(a) : (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), s);
	}
	function s(a) {
		return r.parser.lazy[r.now().line] ? n(a) : t(a);
	}
}
const ro = {
	concrete: !0,
	name: "codeFenced",
	tokenize: ED
};
function ED(e, t, n) {
	const r = this, i = {
		partial: !0,
		tokenize: U
	};
	let s = 0, a = 0, o;
	return l;
	function l(P) {
		return h(P);
	}
	function h(P) {
		const X = r.events[r.events.length - 1];
		return s = X && X[1].type === "linePrefix" ? X[2].sliceSerialize(X[1], !0).length : 0, o = P, e.enter("codeFenced"), e.enter("codeFencedFence"), e.enter("codeFencedFenceSequence"), E(P);
	}
	function E(P) {
		return P === o ? (a++, e.consume(P), E) : a < 3 ? n(P) : (e.exit("codeFencedFenceSequence"), te(P) ? oe(e, f, "whitespace")(P) : f(P));
	}
	function f(P) {
		return P === null || Q(P) ? (e.exit("codeFencedFence"), r.interrupt ? t(P) : e.check(ss, S, M)(P)) : (e.enter("codeFencedFenceInfo"), e.enter("chunkString", { contentType: "string" }), m(P));
	}
	function m(P) {
		return P === null || Q(P) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), f(P)) : te(P) ? (e.exit("chunkString"), e.exit("codeFencedFenceInfo"), oe(e, d, "whitespace")(P)) : P === 96 && P === o ? n(P) : (e.consume(P), m);
	}
	function d(P) {
		return P === null || Q(P) ? f(P) : (e.enter("codeFencedFenceMeta"), e.enter("chunkString", { contentType: "string" }), D(P));
	}
	function D(P) {
		return P === null || Q(P) ? (e.exit("chunkString"), e.exit("codeFencedFenceMeta"), f(P)) : P === 96 && P === o ? n(P) : (e.consume(P), D);
	}
	function S(P) {
		return e.attempt(i, M, y)(P);
	}
	function y(P) {
		return e.enter("lineEnding"), e.consume(P), e.exit("lineEnding"), N;
	}
	function N(P) {
		return s > 0 && te(P) ? oe(e, F, "linePrefix", s + 1)(P) : F(P);
	}
	function F(P) {
		return P === null || Q(P) ? e.check(ss, S, M)(P) : (e.enter("codeFlowValue"), B(P));
	}
	function B(P) {
		return P === null || Q(P) ? (e.exit("codeFlowValue"), F(P)) : (e.consume(P), B);
	}
	function M(P) {
		return e.exit("codeFenced"), t(P);
	}
	function U(P, X, J) {
		let H = 0;
		return L;
		function L(O) {
			return P.enter("lineEnding"), P.consume(O), P.exit("lineEnding"), W;
		}
		function W(O) {
			return P.enter("codeFencedFence"), te(O) ? oe(P, K, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(O) : K(O);
		}
		function K(O) {
			return O === o ? (P.enter("codeFencedFenceSequence"), j(O)) : J(O);
		}
		function j(O) {
			return O === o ? (H++, P.consume(O), j) : H >= a ? (P.exit("codeFencedFenceSequence"), te(O) ? oe(P, ie, "whitespace")(O) : ie(O)) : J(O);
		}
		function ie(O) {
			return O === null || Q(O) ? (P.exit("codeFencedFence"), X(O)) : J(O);
		}
	}
}
const fi = {
	name: "codeIndented",
	tokenize: dD
}, fD = {
	partial: !0,
	tokenize: mD
};
function dD(e, t, n) {
	return r;
	function r(o) {
		return e.enter("codeIndented"), Gl(e, i, n, "linePrefix", 4, 4)(o);
	}
	function i(o) {
		return o === null ? a(o) : Q(o) ? e.attempt(fD, i, a)(o) : (e.enter("codeFlowValue"), s(o));
	}
	function s(o) {
		return o === null || Q(o) ? (e.exit("codeFlowValue"), i(o)) : (e.consume(o), s);
	}
	function a(o) {
		return e.exit("codeIndented"), t(o);
	}
}
function mD(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return r.parser.lazy[r.now().line] ? n(a) : Q(a) ? (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), i) : Gl(e, t, s, "linePrefix", 4, 4)(a);
	}
	function s(a) {
		return Q(a) ? i(a) : n(a);
	}
}
const pD = {
	name: "codeText",
	previous: gD,
	resolve: TD,
	tokenize: DD
};
function TD(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "codeTextData") {
			e[n][1].type = "codeTextPadding", e[t][1].type = "codeTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "codeTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function gD(e) {
	return e !== 96 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function DD(e, t, n) {
	let r = 0, i, s;
	return a;
	function a(f) {
		return e.enter("codeText"), e.enter("codeTextSequence"), o(f);
	}
	function o(f) {
		return f === 96 ? (e.consume(f), r++, o) : (e.exit("codeTextSequence"), l(f));
	}
	function l(f) {
		return f === null ? n(f) : f === 32 ? (e.enter("space"), e.consume(f), e.exit("space"), l) : f === 96 ? (s = e.enter("codeTextSequence"), i = 0, E(f)) : Q(f) ? (e.enter("lineEnding"), e.consume(f), e.exit("lineEnding"), l) : (e.enter("codeTextData"), h(f));
	}
	function h(f) {
		return f === null || f === 32 || f === 96 || Q(f) ? (e.exit("codeTextData"), l(f)) : (e.consume(f), h);
	}
	function E(f) {
		return f === 96 ? (e.consume(f), i++, E) : i === r ? (e.exit("codeTextSequence"), e.exit("codeText"), t(f)) : (s.type = "codeTextData", h(f));
	}
}
var AD = class {
	constructor(e) {
		this.left = e ? [...e] : [], this.right = [];
	}
	get(e) {
		if (e < 0 || e >= this.left.length + this.right.length) throw new RangeError("Cannot access index `" + e + "` in a splice buffer of size `" + (this.left.length + this.right.length) + "`");
		return e < this.left.length ? this.left[e] : this.right[this.right.length - e + this.left.length - 1];
	}
	get length() {
		return this.left.length + this.right.length;
	}
	shift() {
		return this.setCursor(0), this.right.pop();
	}
	slice(e, t) {
		const n = t ?? Number.POSITIVE_INFINITY;
		return n < this.left.length ? this.left.slice(e, n) : e > this.left.length ? this.right.slice(this.right.length - n + this.left.length, this.right.length - e + this.left.length).reverse() : this.left.slice(e).concat(this.right.slice(this.right.length - n + this.left.length).reverse());
	}
	splice(e, t, n) {
		const r = t || 0;
		this.setCursor(Math.trunc(e));
		const i = this.right.splice(this.right.length - r, Number.POSITIVE_INFINITY);
		return n && In(this.left, n), i.reverse();
	}
	pop() {
		return this.setCursor(Number.POSITIVE_INFINITY), this.left.pop();
	}
	push(e) {
		this.setCursor(Number.POSITIVE_INFINITY), this.left.push(e);
	}
	pushMany(e) {
		this.setCursor(Number.POSITIVE_INFINITY), In(this.left, e);
	}
	unshift(e) {
		this.setCursor(0), this.right.push(e);
	}
	unshiftMany(e) {
		this.setCursor(0), In(this.right, e.reverse());
	}
	setCursor(e) {
		if (!(e === this.left.length || e > this.left.length && this.right.length === 0 || e < 0 && this.left.length === 0)) if (e < this.left.length) {
			const t = this.left.splice(e, Number.POSITIVE_INFINITY);
			In(this.right, t.reverse());
		} else {
			const t = this.right.splice(this.left.length + this.right.length - e, Number.POSITIVE_INFINITY);
			In(this.left, t.reverse());
		}
	}
};
function In(e, t) {
	let n = 0;
	if (t.length < 1e4) e.push(...t);
	else for (; n < t.length;) e.push(...t.slice(n, n + 1e4)), n += 1e4;
}
function jl(e) {
	const t = {};
	let n = -1, r, i, s, a, o, l, h;
	const E = new AD(e);
	for (; ++n < E.length;) {
		for (; n in t;) n = t[n];
		if (r = E.get(n), n && r[1].type === "chunkFlow" && E.get(n - 1)[1].type === "listItemPrefix" && (l = r[1]._tokenizer.events, s = 0, s < l.length && l[s][1].type === "lineEndingBlank" && (s += 2), s < l.length && l[s][1].type === "content")) for (; ++s < l.length && l[s][1].type !== "content";) l[s][1].type === "chunkText" && (l[s][1]._isInFirstContentOfListItem = !0, s++);
		if (r[0] === "enter") r[1].contentType && (Object.assign(t, CD(E, n)), n = t[n], h = !0);
		else if (r[1]._container) {
			for (s = n, i = void 0; s--;) if (a = E.get(s), a[1].type === "lineEnding" || a[1].type === "lineEndingBlank") a[0] === "enter" && (i && (E.get(i)[1].type = "lineEndingBlank"), a[1].type = "lineEnding", i = s);
			else if (!(a[1].type === "linePrefix" || a[1].type === "listItemIndent")) break;
			i && (r[1].end = { ...E.get(i)[1].start }, o = E.slice(i, n), o.unshift(r), E.splice(i, n - i + 1, o));
		}
	}
	return Je(e, 0, Number.POSITIVE_INFINITY, E.slice(0)), !h;
}
function CD(e, t) {
	const n = e.get(t)[1], r = e.get(t)[2];
	let i = t - 1;
	const s = [];
	let a = n._tokenizer;
	a || (a = r.parser[n.contentType](n.start), n._contentTypeTextTrailing && (a._contentTypeTextTrailing = !0));
	const o = a.events, l = [], h = {};
	let E, f, m = -1, d = n, D = 0, S = 0;
	const y = [S];
	for (; d;) {
		for (; e.get(++i)[1] !== d;);
		s.push(i), d._tokenizer || (E = r.sliceStream(d), d.next || E.push(null), f && a.defineSkip(d.start), d._isInFirstContentOfListItem && (a._gfmTasklistFirstContentOfListItem = !0), a.write(E), d._isInFirstContentOfListItem && (a._gfmTasklistFirstContentOfListItem = void 0)), f = d, d = d.next;
	}
	for (d = n; ++m < o.length;) o[m][0] === "exit" && o[m - 1][0] === "enter" && o[m][1].type === o[m - 1][1].type && o[m][1].start.line !== o[m][1].end.line && (S = m + 1, y.push(S), d._tokenizer = void 0, d.previous = void 0, d = d.next);
	for (a.events = [], d ? (d._tokenizer = void 0, d.previous = void 0) : y.pop(), m = y.length; m--;) {
		const N = o.slice(y[m], y[m + 1]), F = s.pop();
		l.push([F, F + N.length - 1]), e.splice(F, 2, N);
	}
	for (l.reverse(), m = -1; ++m < l.length;) h[D + l[m][0]] = D + l[m][1], D += l[m][1] - l[m][0] - 1;
	return h;
}
const _D = {
	resolve: ID,
	tokenize: bD
}, ND = {
	partial: !0,
	tokenize: SD
};
function ID(e) {
	return jl(e), e;
}
function bD(e, t) {
	let n;
	return r;
	function r(o) {
		return e.enter("content"), n = e.enter("chunkContent", { contentType: "content" }), i(o);
	}
	function i(o) {
		return o === null ? s(o) : Q(o) ? e.check(ND, a, s)(o) : (e.consume(o), i);
	}
	function s(o) {
		return e.exit("chunkContent"), e.exit("content"), t(o);
	}
	function a(o) {
		return e.consume(o), e.exit("chunkContent"), n.next = e.enter("chunkContent", {
			contentType: "content",
			previous: n
		}), n = n.next, i;
	}
}
function SD(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return e.exit("chunkContent"), e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), oe(e, s, "linePrefix");
	}
	function s(a) {
		if (a === null || Q(a)) return n(a);
		const o = r.events[r.events.length - 1];
		return !r.parser.constructs.disable.null.includes("codeIndented") && o && o[1].type === "linePrefix" && o[2].sliceSerialize(o[1], !0).length >= 4 ? t(a) : e.interrupt(r.parser.constructs.flow, n, t)(a);
	}
}
function Jl(e, t, n, r, i, s, a, o, l) {
	const h = l || Number.POSITIVE_INFINITY;
	let E = 0;
	return f;
	function f(N) {
		return N === 60 ? (e.enter(r), e.enter(i), e.enter(s), e.consume(N), e.exit(s), m) : N === null || N === 32 || N === 41 || Or(N) ? n(N) : (e.enter(r), e.enter(a), e.enter(o), e.enter("chunkString", { contentType: "string" }), S(N));
	}
	function m(N) {
		return N === 62 ? (e.enter(s), e.consume(N), e.exit(s), e.exit(i), e.exit(r), t) : (e.enter(o), e.enter("chunkString", { contentType: "string" }), d(N));
	}
	function d(N) {
		return N === 62 ? (e.exit("chunkString"), e.exit(o), m(N)) : N === null || N === 60 || Q(N) ? n(N) : (e.consume(N), N === 92 ? D : d);
	}
	function D(N) {
		return N === 60 || N === 62 || N === 92 ? (e.consume(N), d) : d(N);
	}
	function S(N) {
		return !E && (N === null || N === 41 || ae(N)) ? (e.exit("chunkString"), e.exit(o), e.exit(a), e.exit(r), t(N)) : E < h && N === 40 ? (e.consume(N), E++, S) : N === 41 ? (e.consume(N), E--, S) : N === null || N === 32 || N === 40 || Or(N) ? n(N) : (e.consume(N), N === 92 ? y : S);
	}
	function y(N) {
		return N === 40 || N === 41 || N === 92 ? (e.consume(N), S) : S(N);
	}
}
function Zl(e, t, n, r, i, s) {
	const a = this;
	let o = 0, l;
	return h;
	function h(d) {
		return e.enter(r), e.enter(i), e.consume(d), e.exit(i), e.enter(s), E;
	}
	function E(d) {
		return o > 999 || d === null || d === 91 || d === 93 && !l || d === 94 && !o && "_hiddenFootnoteSupport" in a.parser.constructs ? n(d) : d === 93 ? (e.exit(s), e.enter(i), e.consume(d), e.exit(i), e.exit(r), t) : Q(d) ? (e.enter("lineEnding"), e.consume(d), e.exit("lineEnding"), E) : (e.enter("chunkString", { contentType: "string" }), f(d));
	}
	function f(d) {
		return d === null || d === 91 || d === 93 || Q(d) || o++ > 999 ? (e.exit("chunkString"), E(d)) : (e.consume(d), l || (l = !te(d)), d === 92 ? m : f);
	}
	function m(d) {
		return d === 91 || d === 92 || d === 93 ? (e.consume(d), o++, f) : f(d);
	}
}
function ec(e, t, n, r, i, s) {
	let a;
	return o;
	function o(m) {
		return m === 34 || m === 39 || m === 40 ? (e.enter(r), e.enter(i), e.consume(m), e.exit(i), a = m === 40 ? 41 : m, l) : n(m);
	}
	function l(m) {
		return m === a ? (e.enter(i), e.consume(m), e.exit(i), e.exit(r), t) : (e.enter(s), h(m));
	}
	function h(m) {
		return m === a ? (e.exit(s), l(a)) : m === null ? n(m) : Q(m) ? (e.enter("lineEnding"), e.consume(m), e.exit("lineEnding"), oe(e, h, "linePrefix")) : (e.enter("chunkString", { contentType: "string" }), E(m));
	}
	function E(m) {
		return m === a || m === null || Q(m) ? (e.exit("chunkString"), h(m)) : (e.consume(m), m === 92 ? f : E);
	}
	function f(m) {
		return m === a || m === 92 ? (e.consume(m), E) : E(m);
	}
}
function Ue(e, t, n, r) {
	const i = r ? r - 1 : Number.POSITIVE_INFINITY;
	let s = 0;
	return a;
	function a(l) {
		return te(l) ? (e.enter(n), o(l)) : t(l);
	}
	function o(l) {
		return te(l) && s++ < i ? (e.consume(l), o) : (e.exit(n), t(l));
	}
}
function ht(e, t) {
	let n;
	return r;
	function r(i) {
		return Q(i) ? (e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), n = !0, r) : te(i) ? Ue(e, r, n ? "linePrefix" : "lineSuffix")(i) : t(i);
	}
}
const FD = {
	name: "definition",
	tokenize: LD
}, yD = {
	partial: !0,
	tokenize: OD
};
function LD(e, t, n) {
	const r = this;
	let i;
	return s;
	function s(d) {
		return e.enter("definition"), a(d);
	}
	function a(d) {
		return Zl.call(r, e, o, n, "definitionLabel", "definitionLabelMarker", "definitionLabelString")(d);
	}
	function o(d) {
		return i = je(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1)), d === 58 ? (e.enter("definitionMarker"), e.consume(d), e.exit("definitionMarker"), l) : n(d);
	}
	function l(d) {
		return ae(d) ? ht(e, h)(d) : h(d);
	}
	function h(d) {
		return Jl(e, E, n, "definitionDestination", "definitionDestinationLiteral", "definitionDestinationLiteralMarker", "definitionDestinationRaw", "definitionDestinationString")(d);
	}
	function E(d) {
		return e.attempt(yD, f, f)(d);
	}
	function f(d) {
		return te(d) ? oe(e, m, "whitespace")(d) : m(d);
	}
	function m(d) {
		return d === null || Q(d) ? (e.exit("definition"), r.parser.defined.push(i), t(d)) : n(d);
	}
}
function OD(e, t, n) {
	return r;
	function r(o) {
		return ae(o) ? ht(e, i)(o) : n(o);
	}
	function i(o) {
		return ec(e, s, n, "definitionTitle", "definitionTitleMarker", "definitionTitleString")(o);
	}
	function s(o) {
		return te(o) ? oe(e, a, "whitespace")(o) : a(o);
	}
	function a(o) {
		return o === null || Q(o) ? t(o) : n(o);
	}
}
const kD = {
	name: "hardBreakEscape",
	tokenize: RD
};
function RD(e, t, n) {
	return r;
	function r(s) {
		return e.enter("hardBreakEscape"), e.consume(s), i;
	}
	function i(s) {
		return Q(s) ? (e.exit("hardBreakEscape"), t(s)) : n(s);
	}
}
const BD = {
	name: "headingAtx",
	resolve: PD,
	tokenize: wD
};
function PD(e, t) {
	let n = e.length - 2, r = 3;
	if (e[r][1].type === "whitespace" && (r += 2), n - 2 > r && e[n][1].type === "whitespace" && (n -= 2), e[n][1].type === "atxHeadingSequence" && (r === n - 1 || n - 4 > r && e[n - 2][1].type === "whitespace") && (n -= r + 1 === n ? 2 : 4), n > r) {
		const i = {
			type: "atxHeadingText",
			start: e[r][1].start,
			end: e[n][1].end
		}, s = {
			type: "chunkText",
			start: e[r][1].start,
			end: e[n][1].end,
			contentType: "text"
		};
		Je(e, r, n - r + 1, [
			[
				"enter",
				i,
				t
			],
			[
				"enter",
				s,
				t
			],
			[
				"exit",
				s,
				t
			],
			[
				"exit",
				i,
				t
			]
		]);
	}
	return e;
}
function wD(e, t, n) {
	let r = 0;
	return i;
	function i(E) {
		return e.enter("atxHeading"), s(E);
	}
	function s(E) {
		return e.enter("atxHeadingSequence"), a(E);
	}
	function a(E) {
		return E === 35 && r++ < 6 ? (e.consume(E), a) : E === null || ae(E) ? (e.exit("atxHeadingSequence"), o(E)) : n(E);
	}
	function o(E) {
		return E === 35 ? (e.enter("atxHeadingSequence"), l(E)) : E === null || Q(E) ? (e.exit("atxHeading"), t(E)) : te(E) ? oe(e, o, "whitespace")(E) : (e.enter("atxHeadingText"), h(E));
	}
	function l(E) {
		return E === 35 ? (e.consume(E), l) : (e.exit("atxHeadingSequence"), o(E));
	}
	function h(E) {
		return E === null || E === 35 || ae(E) ? (e.exit("atxHeadingText"), o(E)) : (e.consume(E), h);
	}
}
const xD = {
	concrete: !0,
	name: "htmlFlow",
	resolveTo: vD,
	tokenize: UD
}, MD = {
	partial: !0,
	tokenize: HD
};
function vD(e) {
	let t = e.length;
	for (; t-- && !(e[t][0] === "enter" && e[t][1].type === "htmlFlow"););
	return t > 1 && e[t - 2][1].type === "linePrefix" && (e[t][1].start = e[t - 2][1].start, e[t + 1][1].start = e[t - 2][1].start, e.splice(t - 2, 2)), e;
}
function UD(e, t, n) {
	const r = this;
	let i, s, a, o, l;
	return h;
	function h(b) {
		return E(b);
	}
	function E(b) {
		return e.enter("htmlFlow"), e.enter("htmlFlowData"), e.consume(b), f;
	}
	function f(b) {
		return b === 33 ? (e.consume(b), m) : b === 47 ? (e.consume(b), s = !0, S) : b === 63 ? (e.consume(b), i = 3, r.interrupt ? t : I) : be(b) ? (e.consume(b), a = String.fromCharCode(b), y) : n(b);
	}
	function m(b) {
		return b === 45 ? (e.consume(b), i = 2, d) : b === 91 ? (e.consume(b), i = 5, o = 0, D) : be(b) ? (e.consume(b), i = 4, r.interrupt ? t : I) : n(b);
	}
	function d(b) {
		return b === 45 ? (e.consume(b), r.interrupt ? t : I) : n(b);
	}
	function D(b) {
		return b === "CDATA[".charCodeAt(o++) ? (e.consume(b), o === 6 ? r.interrupt ? t : K : D) : n(b);
	}
	function S(b) {
		return be(b) ? (e.consume(b), a = String.fromCharCode(b), y) : n(b);
	}
	function y(b) {
		if (b === null || b === 47 || b === 62 || ae(b)) {
			const Fe = b === 47, at = a.toLowerCase();
			return !Fe && !s && ja.includes(at) ? (i = 1, r.interrupt ? t(b) : K(b)) : Ig.includes(a.toLowerCase()) ? (i = 6, Fe ? (e.consume(b), N) : r.interrupt ? t(b) : K(b)) : (i = 7, r.interrupt && !r.parser.lazy[r.now().line] ? n(b) : s ? F(b) : B(b));
		}
		return b === 45 || Ce(b) ? (e.consume(b), a += String.fromCharCode(b), y) : n(b);
	}
	function N(b) {
		return b === 62 ? (e.consume(b), r.interrupt ? t : K) : n(b);
	}
	function F(b) {
		return te(b) ? (e.consume(b), F) : L(b);
	}
	function B(b) {
		return b === 47 ? (e.consume(b), L) : b === 58 || b === 95 || be(b) ? (e.consume(b), M) : te(b) ? (e.consume(b), B) : L(b);
	}
	function M(b) {
		return b === 45 || b === 46 || b === 58 || b === 95 || Ce(b) ? (e.consume(b), M) : U(b);
	}
	function U(b) {
		return b === 61 ? (e.consume(b), P) : te(b) ? (e.consume(b), U) : B(b);
	}
	function P(b) {
		return b === null || b === 60 || b === 61 || b === 62 || b === 96 ? n(b) : b === 34 || b === 39 ? (e.consume(b), l = b, X) : te(b) ? (e.consume(b), P) : J(b);
	}
	function X(b) {
		return b === l ? (e.consume(b), l = null, H) : b === null || Q(b) ? n(b) : (e.consume(b), X);
	}
	function J(b) {
		return b === null || b === 34 || b === 39 || b === 47 || b === 60 || b === 61 || b === 62 || b === 96 || ae(b) ? U(b) : (e.consume(b), J);
	}
	function H(b) {
		return b === 47 || b === 62 || te(b) ? B(b) : n(b);
	}
	function L(b) {
		return b === 62 ? (e.consume(b), W) : n(b);
	}
	function W(b) {
		return b === null || Q(b) ? K(b) : te(b) ? (e.consume(b), W) : n(b);
	}
	function K(b) {
		return b === 45 && i === 2 ? (e.consume(b), se) : b === 60 && i === 1 ? (e.consume(b), he) : b === 62 && i === 4 ? (e.consume(b), Se) : b === 63 && i === 3 ? (e.consume(b), I) : b === 93 && i === 5 ? (e.consume(b), He) : Q(b) && (i === 6 || i === 7) ? (e.exit("htmlFlowData"), e.check(MD, $e, j)(b)) : b === null || Q(b) ? (e.exit("htmlFlowData"), j(b)) : (e.consume(b), K);
	}
	function j(b) {
		return e.check(ss, ie, $e)(b);
	}
	function ie(b) {
		return e.enter("lineEnding"), e.consume(b), e.exit("lineEnding"), O;
	}
	function O(b) {
		return b === null || Q(b) ? j(b) : (e.enter("htmlFlowData"), K(b));
	}
	function se(b) {
		return b === 45 ? (e.consume(b), I) : K(b);
	}
	function he(b) {
		return b === 47 ? (e.consume(b), a = "", Ie) : K(b);
	}
	function Ie(b) {
		if (b === 62) {
			const Fe = a.toLowerCase();
			return ja.includes(Fe) ? (e.consume(b), Se) : K(b);
		}
		return be(b) && a.length < 8 ? (e.consume(b), a += String.fromCharCode(b), Ie) : K(b);
	}
	function He(b) {
		return b === 93 ? (e.consume(b), I) : K(b);
	}
	function I(b) {
		return b === 62 ? (e.consume(b), Se) : b === 45 && i === 2 ? (e.consume(b), I) : K(b);
	}
	function Se(b) {
		return b === null || Q(b) ? (e.exit("htmlFlowData"), $e(b)) : (e.consume(b), Se);
	}
	function $e(b) {
		return e.exit("htmlFlow"), t(b);
	}
}
function HD(e, t, n) {
	return r;
	function r(i) {
		return e.enter("lineEnding"), e.consume(i), e.exit("lineEnding"), e.attempt(nr, t, n);
	}
}
const $D = {
	name: "htmlText",
	tokenize: qD
};
function qD(e, t, n) {
	const r = this;
	let i, s, a;
	return o;
	function o(I) {
		return e.enter("htmlText"), e.enter("htmlTextData"), e.consume(I), l;
	}
	function l(I) {
		return I === 33 ? (e.consume(I), h) : I === 47 ? (e.consume(I), U) : I === 63 ? (e.consume(I), B) : be(I) ? (e.consume(I), J) : n(I);
	}
	function h(I) {
		return I === 45 ? (e.consume(I), E) : I === 91 ? (e.consume(I), s = 0, D) : be(I) ? (e.consume(I), F) : n(I);
	}
	function E(I) {
		return I === 45 ? (e.consume(I), d) : n(I);
	}
	function f(I) {
		return I === null ? n(I) : I === 45 ? (e.consume(I), m) : Q(I) ? (a = f, he(I)) : (e.consume(I), f);
	}
	function m(I) {
		return I === 45 ? (e.consume(I), d) : f(I);
	}
	function d(I) {
		return I === 62 ? se(I) : I === 45 ? m(I) : f(I);
	}
	function D(I) {
		return I === "CDATA[".charCodeAt(s++) ? (e.consume(I), s === 6 ? S : D) : n(I);
	}
	function S(I) {
		return I === null ? n(I) : I === 93 ? (e.consume(I), y) : Q(I) ? (a = S, he(I)) : (e.consume(I), S);
	}
	function y(I) {
		return I === 93 ? (e.consume(I), N) : S(I);
	}
	function N(I) {
		return I === 62 ? se(I) : I === 93 ? (e.consume(I), N) : S(I);
	}
	function F(I) {
		return I === null || I === 62 ? se(I) : Q(I) ? (a = F, he(I)) : (e.consume(I), F);
	}
	function B(I) {
		return I === null ? n(I) : I === 63 ? (e.consume(I), M) : Q(I) ? (a = B, he(I)) : (e.consume(I), B);
	}
	function M(I) {
		return I === 62 ? se(I) : B(I);
	}
	function U(I) {
		return be(I) ? (e.consume(I), P) : n(I);
	}
	function P(I) {
		return I === 45 || Ce(I) ? (e.consume(I), P) : X(I);
	}
	function X(I) {
		return Q(I) ? (a = X, he(I)) : te(I) ? (e.consume(I), X) : se(I);
	}
	function J(I) {
		return I === 45 || Ce(I) ? (e.consume(I), J) : I === 47 || I === 62 || ae(I) ? H(I) : n(I);
	}
	function H(I) {
		return I === 47 ? (e.consume(I), se) : I === 58 || I === 95 || be(I) ? (e.consume(I), L) : Q(I) ? (a = H, he(I)) : te(I) ? (e.consume(I), H) : se(I);
	}
	function L(I) {
		return I === 45 || I === 46 || I === 58 || I === 95 || Ce(I) ? (e.consume(I), L) : W(I);
	}
	function W(I) {
		return I === 61 ? (e.consume(I), K) : Q(I) ? (a = W, he(I)) : te(I) ? (e.consume(I), W) : H(I);
	}
	function K(I) {
		return I === null || I === 60 || I === 61 || I === 62 || I === 96 ? n(I) : I === 34 || I === 39 ? (e.consume(I), i = I, j) : Q(I) ? (a = K, he(I)) : te(I) ? (e.consume(I), K) : (e.consume(I), ie);
	}
	function j(I) {
		return I === i ? (e.consume(I), i = void 0, O) : I === null ? n(I) : Q(I) ? (a = j, he(I)) : (e.consume(I), j);
	}
	function ie(I) {
		return I === null || I === 34 || I === 39 || I === 60 || I === 61 || I === 96 ? n(I) : I === 47 || I === 62 || ae(I) ? H(I) : (e.consume(I), ie);
	}
	function O(I) {
		return I === 47 || I === 62 || ae(I) ? H(I) : n(I);
	}
	function se(I) {
		return I === 62 ? (e.consume(I), e.exit("htmlTextData"), e.exit("htmlText"), t) : n(I);
	}
	function he(I) {
		return e.exit("htmlTextData"), e.enter("lineEnding"), e.consume(I), e.exit("lineEnding"), Ie;
	}
	function Ie(I) {
		return te(I) ? oe(e, He, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(I) : He(I);
	}
	function He(I) {
		return e.enter("htmlTextData"), a(I);
	}
}
const Us = {
	name: "labelEnd",
	resolveAll: VD,
	resolveTo: GD,
	tokenize: QD
}, YD = { tokenize: KD }, zD = { tokenize: XD }, WD = { tokenize: jD };
function VD(e) {
	let t = -1;
	const n = [];
	for (; ++t < e.length;) {
		const r = e[t][1];
		if (n.push(e[t]), r.type === "labelImage" || r.type === "labelLink" || r.type === "labelEnd") {
			const i = r.type === "labelImage" ? 4 : 2;
			r.type = "data", t += i;
		}
	}
	return e.length !== n.length && Je(e, 0, e.length, n), e;
}
function GD(e, t) {
	let n = e.length, r = 0, i, s, a;
	for (; n--;) {
		const E = e[n][1];
		if (i) {
			if (E.type === "link" || E.type === "labelLink" && E._inactive) break;
			e[n][0] === "enter" && E.type === "labelLink" && (E._inactive = !0);
		} else if (s) {
			if (e[n][0] === "enter" && (E.type === "labelImage" || E.type === "labelLink") && !E._balanced && (i = n, E.type !== "labelLink")) {
				r = 2;
				break;
			}
		} else E.type === "labelEnd" && (s = n);
	}
	const o = {
		type: e[i][1].type === "labelLink" ? "link" : "image",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	}, l = {
		type: "label",
		start: { ...e[i][1].start },
		end: { ...e[s][1].end }
	}, h = {
		type: "labelText",
		start: { ...e[i + r + 2][1].end },
		end: { ...e[s - 2][1].start }
	};
	return a = [[
		"enter",
		o,
		t
	], [
		"enter",
		l,
		t
	]], a = Qe(a, e.slice(i + 1, i + r + 3)), a = Qe(a, [[
		"enter",
		h,
		t
	]]), a = Qe(a, Gr(t.parser.constructs.insideSpan.null, e.slice(i + r + 4, s - 3), t)), a = Qe(a, [
		[
			"exit",
			h,
			t
		],
		e[s - 2],
		e[s - 1],
		[
			"exit",
			l,
			t
		]
	]), a = Qe(a, e.slice(s + 1)), a = Qe(a, [[
		"exit",
		o,
		t
	]]), Je(e, i, e.length, a), e;
}
function QD(e, t, n) {
	const r = this, i = r._labelStarts;
	let s, a;
	if (i) {
		for (; i.length > 0 && i[i.length - 1]._balanced;) i.pop();
		s = i[i.length - 1];
	}
	return o;
	function o(m) {
		return s ? s._inactive ? f(m) : (a = r.parser.defined.includes(je(r.sliceSerialize({
			start: s.end,
			end: r.now()
		}))), e.enter("labelEnd"), e.enter("labelMarker"), e.consume(m), e.exit("labelMarker"), e.exit("labelEnd"), l) : n(m);
	}
	function l(m) {
		return m === 40 ? e.attempt(YD, E, a ? E : f)(m) : m === 91 ? e.attempt(zD, E, a ? h : f)(m) : a ? E(m) : f(m);
	}
	function h(m) {
		return e.attempt(WD, E, f)(m);
	}
	function E(m) {
		return i.pop(), t(m);
	}
	function f(m) {
		return s._balanced = !0, n(m);
	}
}
function KD(e, t, n) {
	return r;
	function r(f) {
		return e.enter("resource"), e.enter("resourceMarker"), e.consume(f), e.exit("resourceMarker"), i;
	}
	function i(f) {
		return ae(f) ? ht(e, s)(f) : s(f);
	}
	function s(f) {
		return f === 41 ? E(f) : Jl(e, a, o, "resourceDestination", "resourceDestinationLiteral", "resourceDestinationLiteralMarker", "resourceDestinationRaw", "resourceDestinationString", 32)(f);
	}
	function a(f) {
		return ae(f) ? ht(e, l)(f) : E(f);
	}
	function o(f) {
		return n(f);
	}
	function l(f) {
		return f === 34 || f === 39 || f === 40 ? ec(e, h, n, "resourceTitle", "resourceTitleMarker", "resourceTitleString")(f) : E(f);
	}
	function h(f) {
		return ae(f) ? ht(e, E)(f) : E(f);
	}
	function E(f) {
		return f === 41 ? (e.enter("resourceMarker"), e.consume(f), e.exit("resourceMarker"), e.exit("resource"), t) : n(f);
	}
}
function XD(e, t, n) {
	const r = this;
	return i;
	function i(o) {
		return Zl.call(r, e, s, a, "reference", "referenceMarker", "referenceString")(o);
	}
	function s(o) {
		return r.parser.defined.includes(je(r.sliceSerialize(r.events[r.events.length - 1][1]).slice(1, -1))) ? t(o) : n(o);
	}
	function a(o) {
		return n(o);
	}
}
function jD(e, t, n) {
	return r;
	function r(s) {
		return e.enter("reference"), e.enter("referenceMarker"), e.consume(s), e.exit("referenceMarker"), i;
	}
	function i(s) {
		return s === 93 ? (e.enter("referenceMarker"), e.consume(s), e.exit("referenceMarker"), e.exit("reference"), t) : n(s);
	}
}
const JD = {
	name: "labelStartImage",
	resolveAll: Us.resolveAll,
	tokenize: ZD
};
function ZD(e, t, n) {
	const r = this;
	let i;
	return s;
	function s(l) {
		return e.enter("labelImage"), e.enter("labelImageMarker"), e.consume(l), e.exit("labelImageMarker"), a;
	}
	function a(l) {
		return l === 91 ? (e.enter("labelMarker"), e.consume(l), e.exit("labelMarker"), i = e.exit("labelImage"), o) : n(l);
	}
	function o(l) {
		return l === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(l) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(l));
	}
}
const eA = {
	name: "labelStartLink",
	resolveAll: Us.resolveAll,
	tokenize: tA
};
function tA(e, t, n) {
	const r = this;
	let i;
	return s;
	function s(o) {
		return e.enter("labelLink"), e.enter("labelMarker"), e.consume(o), e.exit("labelMarker"), i = e.exit("labelLink"), a;
	}
	function a(o) {
		return o === 94 && "_hiddenFootnoteSupport" in r.parser.constructs ? n(o) : (r._labelStarts = r._labelStarts || [], r._labelStarts.push(i), t(o));
	}
}
const di = {
	name: "lineEnding",
	tokenize: nA
};
function nA(e, t) {
	return n;
	function n(r) {
		return e.enter("lineEnding"), e.consume(r), e.exit("lineEnding"), oe(e, t, "linePrefix");
	}
}
const _r = {
	name: "thematicBreak",
	tokenize: rA
};
function rA(e, t, n) {
	let r = 0, i;
	return s;
	function s(h) {
		return e.enter("thematicBreak"), a(h);
	}
	function a(h) {
		return i = h, o(h);
	}
	function o(h) {
		return h === i ? (e.enter("thematicBreakSequence"), l(h)) : r >= 3 && (h === null || Q(h)) ? (e.exit("thematicBreak"), t(h)) : n(h);
	}
	function l(h) {
		return h === i ? (e.consume(h), r++, l) : (e.exit("thematicBreakSequence"), te(h) ? oe(e, o, "whitespace")(h) : o(h));
	}
}
const Oe = {
	continuation: { tokenize: oA },
	exit: lA,
	name: "list",
	tokenize: aA
}, iA = {
	partial: !0,
	tokenize: cA
}, sA = {
	partial: !0,
	tokenize: uA
};
function aA(e, t, n) {
	const r = this, i = r.events[r.events.length - 1];
	let s = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0, a = 0;
	return o;
	function o(d) {
		const D = r.containerState.type || (d === 42 || d === 43 || d === 45 ? "listUnordered" : "listOrdered");
		if (D === "listUnordered" ? !r.containerState.marker || d === r.containerState.marker : ns(d)) {
			if (r.containerState.type || (r.containerState.type = D, e.enter(D, { _container: !0 })), D === "listUnordered") return e.enter("listItemPrefix"), d === 42 || d === 45 ? e.check(_r, n, h)(d) : h(d);
			if (!r.interrupt || d === 49) return e.enter("listItemPrefix"), e.enter("listItemValue"), l(d);
		}
		return n(d);
	}
	function l(d) {
		return ns(d) && ++a < 10 ? (e.consume(d), l) : (!r.interrupt || a < 2) && (r.containerState.marker ? d === r.containerState.marker : d === 41 || d === 46) ? (e.exit("listItemValue"), h(d)) : n(d);
	}
	function h(d) {
		return e.enter("listItemMarker"), e.consume(d), e.exit("listItemMarker"), r.containerState.marker = r.containerState.marker || d, e.check(nr, r.interrupt ? n : E, e.attempt(iA, m, f));
	}
	function E(d) {
		return r.containerState.initialBlankLine = !0, s++, m(d);
	}
	function f(d) {
		return te(d) ? (e.enter("listItemPrefixWhitespace"), e.consume(d), e.exit("listItemPrefixWhitespace"), m) : n(d);
	}
	function m(d) {
		return r.containerState.size = s + r.sliceSerialize(e.exit("listItemPrefix"), !0).length, t(d);
	}
}
function oA(e, t, n) {
	const r = this;
	return r.containerState._closeFlow = void 0, e.check(nr, i, s);
	function i(o) {
		return r.containerState.furtherBlankLines = r.containerState.furtherBlankLines || r.containerState.initialBlankLine, oe(e, t, "listItemIndent", r.containerState.size + 1)(o);
	}
	function s(o) {
		return r.containerState.furtherBlankLines || !te(o) ? (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, a(o)) : (r.containerState.furtherBlankLines = void 0, r.containerState.initialBlankLine = void 0, e.attempt(sA, t, a)(o));
	}
	function a(o) {
		return r.containerState._closeFlow = !0, r.interrupt = void 0, oe(e, e.attempt(Oe, t, n), "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(o);
	}
}
function uA(e, t, n) {
	const r = this;
	return oe(e, i, "listItemIndent", r.containerState.size + 1);
	function i(s) {
		const a = r.events[r.events.length - 1];
		return a && a[1].type === "listItemIndent" && a[2].sliceSerialize(a[1], !0).length === r.containerState.size ? t(s) : n(s);
	}
}
function lA(e) {
	e.exit(this.containerState.type);
}
function cA(e, t, n) {
	const r = this;
	return oe(e, i, "listItemPrefixWhitespace", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 5);
	function i(s) {
		const a = r.events[r.events.length - 1];
		return !te(s) && a && a[1].type === "listItemPrefixWhitespace" ? t(s) : n(s);
	}
}
var Rr = class {
	constructor() {
		this.index = /* @__PURE__ */ new Map(), this.map = [];
	}
	add(e, t, n) {
		io(this, e, t, n, !1);
	}
	addBefore(e, t, n) {
		io(this, e, t, n, !0);
	}
	consume(e) {
		if (this.map.sort(function(i, s) {
			return i[0] - s[0];
		}), this.map.length === 0) return;
		let t = this.map.length;
		const n = [];
		for (; t > 0;) t -= 1, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (const i of r) e.push(i);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function io(e, t, n, r, i) {
	if (n === 0 && r.length === 0) return;
	const s = e.index.get(t);
	if (s) {
		s[1] += n, i ? (r.push(...s[2]), s[2] = r) : s[2].push(...r);
		return;
	}
	const a = [
		t,
		n,
		r
	];
	e.map.push(a), e.index.set(t, a);
}
const so = {
	name: "setextUnderline",
	resolveTo: hA,
	tokenize: EA
};
function hA(e, t) {
	const n = new Rr();
	let r = e.length, i, s, a;
	for (; r--;) if (e[r][0] === "enter") {
		if (e[r][1].type === "content") {
			i = r;
			break;
		}
		e[r][1].type === "paragraph" && (s = r);
	} else e[r][1].type === "content" && n.add(r, 1, []), !a && e[r][1].type === "definition" && (a = r);
	const o = {
		type: "setextHeading",
		start: { ...e[i][1].start },
		end: { ...e[e.length - 1][1].end }
	};
	return e[s][1].type = "setextHeadingText", a ? (n.add(s, 0, [[
		"enter",
		o,
		t
	]]), n.add(a + 1, 0, [[
		"exit",
		e[i][1],
		t
	]]), e[i][1].end = { ...e[a][1].end }) : e[i][1] = o, n.add(e.length, 0, [[
		"exit",
		o,
		t
	]]), n.consume(e), e;
}
function EA(e, t, n) {
	const r = this;
	let i;
	return s;
	function s(h) {
		let E = r.events.length, f;
		for (; E--;) if (r.events[E][1].type !== "lineEnding" && r.events[E][1].type !== "linePrefix" && r.events[E][1].type !== "content") {
			f = r.events[E][1].type === "paragraph";
			break;
		}
		return !r.parser.lazy[r.now().line] && (r.interrupt || f) ? (e.enter("setextHeadingLine"), i = h, a(h)) : n(h);
	}
	function a(h) {
		return e.enter("setextHeadingLineSequence"), o(h);
	}
	function o(h) {
		return h === i ? (e.consume(h), o) : (e.exit("setextHeadingLineSequence"), te(h) ? oe(e, l, "lineSuffix")(h) : l(h));
	}
	function l(h) {
		return h === null || Q(h) ? (e.exit("setextHeadingLine"), t(h)) : n(h);
	}
}
const fA = {
	tokenize: CA,
	partial: !0
};
function dA() {
	return {
		document: { 91: {
			name: "gfmFootnoteDefinition",
			tokenize: gA,
			continuation: { tokenize: DA },
			exit: AA
		} },
		text: {
			91: {
				name: "gfmFootnoteCall",
				tokenize: TA
			},
			93: {
				name: "gfmPotentialFootnoteCall",
				add: "after",
				tokenize: mA,
				resolveTo: pA
			}
		}
	};
}
function mA(e, t, n) {
	const r = this;
	let i = r.events.length;
	const s = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
	let a;
	for (; i--;) {
		const l = r.events[i][1];
		if (l.type === "labelImage") {
			a = l;
			break;
		}
		if (l.type === "gfmFootnoteCall" || l.type === "labelLink" || l.type === "label" || l.type === "image" || l.type === "link") break;
	}
	return o;
	function o(l) {
		if (!a || !a._balanced) return n(l);
		const h = je(r.sliceSerialize({
			start: a.end,
			end: r.now()
		}));
		return h.codePointAt(0) !== 94 || !s.includes(h.slice(1)) ? n(l) : (e.enter("gfmFootnoteCallLabelMarker"), e.consume(l), e.exit("gfmFootnoteCallLabelMarker"), t(l));
	}
}
function pA(e, t) {
	let n = e.length;
	for (; n--;) if (e[n][1].type === "labelImage" && e[n][0] === "enter") {
		e[n][1];
		break;
	}
	e[n + 1][1].type = "data", e[n + 3][1].type = "gfmFootnoteCallLabelMarker";
	const r = {
		type: "gfmFootnoteCall",
		start: Object.assign({}, e[n + 3][1].start),
		end: Object.assign({}, e[e.length - 1][1].end)
	}, i = {
		type: "gfmFootnoteCallMarker",
		start: Object.assign({}, e[n + 3][1].end),
		end: Object.assign({}, e[n + 3][1].end)
	};
	i.end.column++, i.end.offset++, i.end._bufferIndex++;
	const s = {
		type: "gfmFootnoteCallString",
		start: Object.assign({}, i.end),
		end: Object.assign({}, e[e.length - 1][1].start)
	}, a = {
		type: "chunkString",
		contentType: "string",
		start: Object.assign({}, s.start),
		end: Object.assign({}, s.end)
	}, o = [
		e[n + 1],
		e[n + 2],
		[
			"enter",
			r,
			t
		],
		e[n + 3],
		e[n + 4],
		[
			"enter",
			i,
			t
		],
		[
			"exit",
			i,
			t
		],
		[
			"enter",
			s,
			t
		],
		[
			"enter",
			a,
			t
		],
		[
			"exit",
			a,
			t
		],
		[
			"exit",
			s,
			t
		],
		e[e.length - 2],
		e[e.length - 1],
		[
			"exit",
			r,
			t
		]
	];
	return e.splice(n, e.length - n + 1, ...o), e;
}
function TA(e, t, n) {
	const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
	let s = 0, a;
	return o;
	function o(f) {
		return e.enter("gfmFootnoteCall"), e.enter("gfmFootnoteCallLabelMarker"), e.consume(f), e.exit("gfmFootnoteCallLabelMarker"), l;
	}
	function l(f) {
		return f !== 94 ? n(f) : (e.enter("gfmFootnoteCallMarker"), e.consume(f), e.exit("gfmFootnoteCallMarker"), e.enter("gfmFootnoteCallString"), e.enter("chunkString").contentType = "string", h);
	}
	function h(f) {
		if (s > 999 || f === 93 && !a || f === null || f === 91 || ae(f)) return n(f);
		if (f === 93) {
			e.exit("chunkString");
			const m = e.exit("gfmFootnoteCallString");
			return i.includes(je(r.sliceSerialize(m))) ? (e.enter("gfmFootnoteCallLabelMarker"), e.consume(f), e.exit("gfmFootnoteCallLabelMarker"), e.exit("gfmFootnoteCall"), t) : n(f);
		}
		return ae(f) || (a = !0), s++, e.consume(f), f === 92 ? E : h;
	}
	function E(f) {
		return f === 91 || f === 92 || f === 93 ? (e.consume(f), s++, h) : h(f);
	}
}
function gA(e, t, n) {
	const r = this, i = r.parser.gfmFootnotes || (r.parser.gfmFootnotes = []);
	let s, a = 0, o;
	return l;
	function l(D) {
		return e.enter("gfmFootnoteDefinition")._container = !0, e.enter("gfmFootnoteDefinitionLabel"), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(D), e.exit("gfmFootnoteDefinitionLabelMarker"), h;
	}
	function h(D) {
		return D === 94 ? (e.enter("gfmFootnoteDefinitionMarker"), e.consume(D), e.exit("gfmFootnoteDefinitionMarker"), e.enter("gfmFootnoteDefinitionLabelString"), e.enter("chunkString").contentType = "string", E) : n(D);
	}
	function E(D) {
		if (a > 999 || D === 93 && !o || D === null || D === 91 || ae(D)) return n(D);
		if (D === 93) {
			e.exit("chunkString");
			const S = e.exit("gfmFootnoteDefinitionLabelString");
			return s = je(r.sliceSerialize(S)), e.enter("gfmFootnoteDefinitionLabelMarker"), e.consume(D), e.exit("gfmFootnoteDefinitionLabelMarker"), e.exit("gfmFootnoteDefinitionLabel"), m;
		}
		return ae(D) || (o = !0), a++, e.consume(D), D === 92 ? f : E;
	}
	function f(D) {
		return D === 91 || D === 92 || D === 93 ? (e.consume(D), a++, E) : E(D);
	}
	function m(D) {
		return D === 58 ? (e.enter("definitionMarker"), e.consume(D), e.exit("definitionMarker"), i.includes(s) || i.push(s), oe(e, d, "gfmFootnoteDefinitionWhitespace")) : n(D);
	}
	function d(D) {
		return t(D);
	}
}
function DA(e, t, n) {
	return e.check(nr, t, e.attempt(fA, t, n));
}
function AA(e) {
	e.exit("gfmFootnoteDefinition");
}
function CA(e, t, n) {
	const r = this;
	return oe(e, i, "gfmFootnoteDefinitionIndent", 5);
	function i(s) {
		const a = r.events[r.events.length - 1];
		return a && a[1].type === "gfmFootnoteDefinitionIndent" && a[2].sliceSerialize(a[1], !0).length === 4 ? t(s) : n(s);
	}
}
function _A(e) {
	let t = (e || {}).singleTilde;
	const n = {
		name: "strikethrough",
		tokenize: i,
		resolveAll: r
	};
	return t == null && (t = !0), {
		text: { 126: n },
		insideSpan: { null: [n] },
		attentionMarkers: { null: [126] }
	};
	function r(s, a) {
		let o = -1;
		for (; ++o < s.length;) if (s[o][0] === "enter" && s[o][1].type === "strikethroughSequenceTemporary" && s[o][1]._close) {
			let l = o;
			for (; l--;) if (s[l][0] === "exit" && s[l][1].type === "strikethroughSequenceTemporary" && s[l][1]._open && s[o][1].end.offset - s[o][1].start.offset === s[l][1].end.offset - s[l][1].start.offset) {
				s[o][1].type = "strikethroughSequence", s[l][1].type = "strikethroughSequence";
				const h = {
					type: "strikethrough",
					start: Object.assign({}, s[l][1].start),
					end: Object.assign({}, s[o][1].end)
				}, E = {
					type: "strikethroughText",
					start: Object.assign({}, s[l][1].end),
					end: Object.assign({}, s[o][1].start)
				}, f = [
					[
						"enter",
						h,
						a
					],
					[
						"enter",
						s[l][1],
						a
					],
					[
						"exit",
						s[l][1],
						a
					],
					[
						"enter",
						E,
						a
					]
				], m = a.parser.constructs.insideSpan.null;
				m && Je(f, f.length, 0, Gr(m, s.slice(l + 1, o), a)), Je(f, f.length, 0, [
					[
						"exit",
						E,
						a
					],
					[
						"enter",
						s[o][1],
						a
					],
					[
						"exit",
						s[o][1],
						a
					],
					[
						"exit",
						h,
						a
					]
				]), Je(s, l - 1, o - l + 3, f), o = l + f.length - 2;
				break;
			}
		}
		for (o = -1; ++o < s.length;) s[o][1].type === "strikethroughSequenceTemporary" && (s[o][1].type = "data");
		return s;
	}
	function i(s, a, o) {
		const l = this.previous, h = this.events;
		let E = 0;
		return f;
		function f(d) {
			return l === 126 && h[h.length - 1][1].type !== "characterEscape" ? o(d) : (s.enter("strikethroughSequenceTemporary"), m(d));
		}
		function m(d) {
			const D = kr(l);
			if (d === 126) return E > 1 ? o(d) : (s.consume(d), E++, m);
			if (E < 2 && !t) return o(d);
			const S = s.exit("strikethroughSequenceTemporary"), y = kr(d);
			return S._open = !y || y === 2 && !!D, S._close = !D || D === 2 && !!y, a(d);
		}
	}
}
var NA = class {
	constructor() {
		this.map = [], this.index = /* @__PURE__ */ new Map();
	}
	add(e, t, n) {
		IA(this, e, t, n);
	}
	consume(e) {
		if (this.map.sort(function(i, s) {
			return i[0] - s[0];
		}), this.map.length === 0) return;
		let t = this.map.length;
		const n = [];
		for (; t > 0;) t -= 1, n.push(e.slice(this.map[t][0] + this.map[t][1]), this.map[t][2]), e.length = this.map[t][0];
		n.push(e.slice()), e.length = 0;
		let r = n.pop();
		for (; r;) {
			for (const i of r) e.push(i);
			r = n.pop();
		}
		this.map.length = 0, this.index.clear();
	}
};
function IA(e, t, n, r) {
	if (n === 0 && r.length === 0) return;
	const i = e.index.get(t);
	if (i) {
		i[1] += n, i[2].push(...r);
		return;
	}
	const s = [
		t,
		n,
		r
	];
	e.map.push(s), e.index.set(t, s);
}
function bA(e, t) {
	let n = !1;
	const r = [];
	for (; t < e.length;) {
		const i = e[t];
		if (n) {
			if (i[0] === "enter") i[1].type === "tableContent" && r.push(e[t + 1][1].type === "tableDelimiterMarker" ? "left" : "none");
			else if (i[1].type === "tableContent") {
				if (e[t - 1][1].type === "tableDelimiterMarker") {
					const s = r.length - 1;
					r[s] = r[s] === "left" ? "center" : "right";
				}
			} else if (i[1].type === "tableDelimiterRow") break;
		} else i[0] === "enter" && i[1].type === "tableDelimiterRow" && (n = !0);
		t += 1;
	}
	return r;
}
function SA() {
	return { flow: { null: {
		name: "table",
		tokenize: FA,
		resolveAll: yA
	} } };
}
function FA(e, t, n) {
	const r = this;
	let i = 0, s = 0, a;
	return o;
	function o(L) {
		let W = r.events.length - 1;
		for (; W > -1;) {
			const { type: ie } = r.events[W][1];
			if (ie === "lineEnding" || ie === "linePrefix") W--;
			else break;
		}
		const K = W > -1 ? r.events[W][1].type : null, j = K === "tableHead" || K === "tableRow" ? P : l;
		return j === P && r.parser.lazy[r.now().line] ? n(L) : j(L);
	}
	function l(L) {
		return e.enter("tableHead"), e.enter("tableRow"), h(L);
	}
	function h(L) {
		return L === 124 || (a = !0, s += 1), E(L);
	}
	function E(L) {
		return L === null ? n(L) : Q(L) ? s > 1 ? (s = 0, r.interrupt = !0, e.exit("tableRow"), e.enter("lineEnding"), e.consume(L), e.exit("lineEnding"), d) : n(L) : te(L) ? oe(e, E, "whitespace")(L) : (s += 1, a && (a = !1, i += 1), L === 124 ? (e.enter("tableCellDivider"), e.consume(L), e.exit("tableCellDivider"), a = !0, E) : (e.enter("data"), f(L)));
	}
	function f(L) {
		return L === null || L === 124 || ae(L) ? (e.exit("data"), E(L)) : (e.consume(L), L === 92 ? m : f);
	}
	function m(L) {
		return L === 92 || L === 124 ? (e.consume(L), f) : f(L);
	}
	function d(L) {
		return r.interrupt = !1, r.parser.lazy[r.now().line] ? n(L) : (e.enter("tableDelimiterRow"), a = !1, te(L) ? oe(e, D, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4)(L) : D(L));
	}
	function D(L) {
		return L === 45 || L === 58 ? y(L) : L === 124 ? (a = !0, e.enter("tableCellDivider"), e.consume(L), e.exit("tableCellDivider"), S) : U(L);
	}
	function S(L) {
		return te(L) ? oe(e, y, "whitespace")(L) : y(L);
	}
	function y(L) {
		return L === 58 ? (s += 1, a = !0, e.enter("tableDelimiterMarker"), e.consume(L), e.exit("tableDelimiterMarker"), N) : L === 45 ? (s += 1, N(L)) : L === null || Q(L) ? M(L) : U(L);
	}
	function N(L) {
		return L === 45 ? (e.enter("tableDelimiterFiller"), F(L)) : U(L);
	}
	function F(L) {
		return L === 45 ? (e.consume(L), F) : L === 58 ? (a = !0, e.exit("tableDelimiterFiller"), e.enter("tableDelimiterMarker"), e.consume(L), e.exit("tableDelimiterMarker"), B) : (e.exit("tableDelimiterFiller"), B(L));
	}
	function B(L) {
		return te(L) ? oe(e, M, "whitespace")(L) : M(L);
	}
	function M(L) {
		return L === 124 ? D(L) : L === null || Q(L) ? !a || i !== s ? U(L) : (e.exit("tableDelimiterRow"), e.exit("tableHead"), t(L)) : U(L);
	}
	function U(L) {
		return n(L);
	}
	function P(L) {
		return e.enter("tableRow"), X(L);
	}
	function X(L) {
		return L === 124 ? (e.enter("tableCellDivider"), e.consume(L), e.exit("tableCellDivider"), X) : L === null || Q(L) ? (e.exit("tableRow"), t(L)) : te(L) ? oe(e, X, "whitespace")(L) : (e.enter("data"), J(L));
	}
	function J(L) {
		return L === null || L === 124 || ae(L) ? (e.exit("data"), X(L)) : (e.consume(L), L === 92 ? H : J);
	}
	function H(L) {
		return L === 92 || L === 124 ? (e.consume(L), J) : J(L);
	}
}
function yA(e, t) {
	let n = -1, r = !0, i = 0, s = [
		0,
		0,
		0,
		0
	], a = [
		0,
		0,
		0,
		0
	], o = !1, l = 0, h, E, f;
	const m = new NA();
	for (; ++n < e.length;) {
		const d = e[n], D = d[1];
		d[0] === "enter" ? D.type === "tableHead" ? (o = !1, l !== 0 && (ao(m, t, l, h, E), E = void 0, l = 0), h = {
			type: "table",
			start: Object.assign({}, D.start),
			end: Object.assign({}, D.end)
		}, m.add(n, 0, [[
			"enter",
			h,
			t
		]])) : D.type === "tableRow" || D.type === "tableDelimiterRow" ? (r = !0, f = void 0, s = [
			0,
			0,
			0,
			0
		], a = [
			0,
			n + 1,
			0,
			0
		], o && (o = !1, E = {
			type: "tableBody",
			start: Object.assign({}, D.start),
			end: Object.assign({}, D.end)
		}, m.add(n, 0, [[
			"enter",
			E,
			t
		]])), i = D.type === "tableDelimiterRow" ? 2 : E ? 3 : 1) : i && (D.type === "data" || D.type === "tableDelimiterMarker" || D.type === "tableDelimiterFiller") ? (r = !1, a[2] === 0 && (s[1] !== 0 && (a[0] = a[1], f = cr(m, t, s, i, void 0, f), s = [
			0,
			0,
			0,
			0
		]), a[2] = n)) : D.type === "tableCellDivider" && (r ? r = !1 : (s[1] !== 0 && (a[0] = a[1], f = cr(m, t, s, i, void 0, f)), s = a, a = [
			s[1],
			n,
			0,
			0
		])) : D.type === "tableHead" ? (o = !0, l = n) : D.type === "tableRow" || D.type === "tableDelimiterRow" ? (l = n, s[1] !== 0 ? (a[0] = a[1], f = cr(m, t, s, i, n, f)) : a[1] !== 0 && (f = cr(m, t, a, i, n, f)), i = 0) : i && (D.type === "data" || D.type === "tableDelimiterMarker" || D.type === "tableDelimiterFiller") && (a[3] = n);
	}
	for (l !== 0 && ao(m, t, l, h, E), m.consume(t.events), n = -1; ++n < t.events.length;) {
		const d = t.events[n];
		d[0] === "enter" && d[1].type === "table" && (d[1]._align = bA(t.events, n));
	}
	return e;
}
function cr(e, t, n, r, i, s) {
	const a = r === 1 ? "tableHeader" : r === 2 ? "tableDelimiter" : "tableData", o = "tableContent";
	n[0] !== 0 && (s.end = Object.assign({}, en(t.events, n[0])), e.add(n[0], 0, [[
		"exit",
		s,
		t
	]]));
	const l = en(t.events, n[1]);
	if (s = {
		type: a,
		start: Object.assign({}, l),
		end: Object.assign({}, l)
	}, e.add(n[1], 0, [[
		"enter",
		s,
		t
	]]), n[2] !== 0) {
		const h = en(t.events, n[2]), E = en(t.events, n[3]), f = {
			type: o,
			start: Object.assign({}, h),
			end: Object.assign({}, E)
		};
		if (e.add(n[2], 0, [[
			"enter",
			f,
			t
		]]), r !== 2) {
			const m = t.events[n[2]], d = t.events[n[3]];
			if (m[1].end = Object.assign({}, d[1].end), m[1].type = "chunkText", m[1].contentType = "text", n[3] > n[2] + 1) {
				const D = n[2] + 1, S = n[3] - n[2] - 1;
				e.add(D, S, []);
			}
		}
		e.add(n[3] + 1, 0, [[
			"exit",
			f,
			t
		]]);
	}
	return i !== void 0 && (s.end = Object.assign({}, en(t.events, i)), e.add(i, 0, [[
		"exit",
		s,
		t
	]]), s = void 0), s;
}
function ao(e, t, n, r, i) {
	const s = [], a = en(t.events, n);
	i && (i.end = Object.assign({}, a), s.push([
		"exit",
		i,
		t
	])), r.end = Object.assign({}, a), s.push([
		"exit",
		r,
		t
	]), e.add(n + 1, 0, s);
}
function en(e, t) {
	const n = e[t], r = n[0] === "enter" ? "start" : "end";
	return n[1][r];
}
const LA = {
	name: "tasklistCheck",
	tokenize: kA
};
function OA() {
	return { text: { 91: LA } };
}
function kA(e, t, n) {
	const r = this;
	return i;
	function i(l) {
		return r.previous !== null || !r._gfmTasklistFirstContentOfListItem ? n(l) : (e.enter("taskListCheck"), e.enter("taskListCheckMarker"), e.consume(l), e.exit("taskListCheckMarker"), s);
	}
	function s(l) {
		return ae(l) ? (e.enter("taskListCheckValueUnchecked"), e.consume(l), e.exit("taskListCheckValueUnchecked"), a) : l === 88 || l === 120 ? (e.enter("taskListCheckValueChecked"), e.consume(l), e.exit("taskListCheckValueChecked"), a) : n(l);
	}
	function a(l) {
		return l === 93 ? (e.enter("taskListCheckMarker"), e.consume(l), e.exit("taskListCheckMarker"), e.exit("taskListCheck"), o) : n(l);
	}
	function o(l) {
		return Q(l) ? t(l) : te(l) ? e.check({ tokenize: RA }, t, n)(l) : n(l);
	}
}
function RA(e, t, n) {
	return oe(e, r, "whitespace");
	function r(i) {
		return i === null ? n(i) : t(i);
	}
}
function BA(e) {
	return vl([
		Vg(),
		dA(),
		_A(e),
		SA(),
		OA()
	]);
}
const PA = {};
function wA(e) {
	const t = this, n = e || PA, r = t.data(), i = r.micromarkExtensions || (r.micromarkExtensions = []), s = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), a = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
	i.push(BA(n)), s.push(Hg()), a.push($g(n));
}
const xA = { tokenize: MA };
function MA(e) {
	const t = e.attempt(this.parser.constructs.contentInitial, r, i);
	let n;
	return t;
	function r(o) {
		if (o === null) {
			e.consume(o);
			return;
		}
		return e.enter("lineEnding"), e.consume(o), e.exit("lineEnding"), oe(e, t, "linePrefix");
	}
	function i(o) {
		return e.enter("paragraph"), s(o);
	}
	function s(o) {
		const l = e.enter("chunkText", {
			contentType: "text",
			previous: n
		});
		return n && (n.next = l), n = l, a(o);
	}
	function a(o) {
		if (o === null) {
			e.exit("chunkText"), e.exit("paragraph"), e.consume(o);
			return;
		}
		return Q(o) ? (e.consume(o), e.exit("chunkText"), s) : (e.consume(o), a);
	}
}
const vA = { tokenize: UA }, oo = { tokenize: HA };
function UA(e) {
	const t = this, n = [];
	let r = 0, i, s, a;
	return o;
	function o(B) {
		if (r < n.length) {
			const M = n[r];
			return t.containerState = M[1], e.attempt(M[0].continuation, l, h)(B);
		}
		return h(B);
	}
	function l(B) {
		if (r++, t.containerState._closeFlow) {
			t.containerState._closeFlow = void 0, i && F();
			const M = t.events.length;
			let U = M, P;
			for (; U--;) if (t.events[U][0] === "exit" && t.events[U][1].type === "chunkFlow") {
				P = t.events[U][1].end;
				break;
			}
			N(r);
			let X = M;
			for (; X < t.events.length;) t.events[X][1].end = { ...P }, X++;
			const J = new Rr();
			return J.add(U + 1, 0, t.events.slice(M)), J.add(M, X - M, []), J.consume(t.events), h(B);
		}
		return o(B);
	}
	function h(B) {
		if (r === n.length) {
			if (!i) return m(B);
			if (i.currentConstruct && i.currentConstruct.concrete) return D(B);
			t.interrupt = !!(i.currentConstruct && !i._gfmTableDynamicInterruptHack);
		}
		return t.containerState = {}, e.check(oo, E, f)(B);
	}
	function E(B) {
		return i && F(), N(r), m(B);
	}
	function f(B) {
		return t.parser.lazy[t.now().line] = r !== n.length, a = t.now().offset, D(B);
	}
	function m(B) {
		return t.containerState = {}, e.attempt(oo, d, D)(B);
	}
	function d(B) {
		return r++, n.push([t.currentConstruct, t.containerState]), m(B);
	}
	function D(B) {
		if (B === null) {
			i && F(), N(0), e.consume(B);
			return;
		}
		return i = i || t.parser.flow(t.now()), e.enter("chunkFlow", {
			_tokenizer: i,
			contentType: "flow",
			previous: s
		}), S(B);
	}
	function S(B) {
		if (B === null) {
			y(e.exit("chunkFlow"), !0), N(0), e.consume(B);
			return;
		}
		return Q(B) ? (e.consume(B), y(e.exit("chunkFlow")), r = 0, t.interrupt = void 0, o) : (e.consume(B), S);
	}
	function y(B, M) {
		const U = t.sliceStream(B);
		if (M && U.push(null), B.previous = s, s && (s.next = B), s = B, i.defineSkip(B.start), i.write(U), t.parser.lazy[B.start.line]) {
			let P = i.events.length;
			for (; P--;) if (i.events[P][1].start.offset < a && (!i.events[P][1].end || i.events[P][1].end.offset > a)) return;
			const X = t.events.length;
			let J = X, H, L;
			for (; J--;) if (t.events[J][0] === "exit" && t.events[J][1].type === "chunkFlow") {
				if (H) {
					L = t.events[J][1].end;
					break;
				}
				H = !0;
			}
			for (N(r), P = X; P < t.events.length;) t.events[P][1].end = { ...L }, P++;
			const W = new Rr();
			W.add(J + 1, 0, t.events.slice(X)), W.add(X, P - X, []), W.consume(t.events);
		}
	}
	function N(B) {
		let M = n.length;
		for (; M-- > B;) {
			const U = n[M];
			t.containerState = U[1], U[0].exit.call(t, e);
		}
		n.length = B;
	}
	function F() {
		i.write([null]), s = void 0, i = void 0, t.containerState._closeFlow = void 0;
	}
}
function HA(e, t, n) {
	return oe(e, e.attempt(this.parser.constructs.document, t, n), "linePrefix", this.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
}
const $A = { tokenize: qA };
function qA(e) {
	const t = this, n = e.attempt(nr, r, e.attempt(this.parser.constructs.flowInitial, i, oe(e, e.attempt(this.parser.constructs.flow, i, e.attempt(_D, i)), "linePrefix")));
	return n;
	function r(s) {
		if (s === null) {
			e.consume(s);
			return;
		}
		return e.enter("lineEndingBlank"), e.consume(s), e.exit("lineEndingBlank"), t.currentConstruct = void 0, n;
	}
	function i(s) {
		if (s === null) {
			e.consume(s);
			return;
		}
		return e.enter("lineEnding"), e.consume(s), e.exit("lineEnding"), t.currentConstruct = void 0, n;
	}
}
const YA = { resolveAll: nc() }, zA = tc("string"), WA = tc("text");
function tc(e) {
	return {
		resolveAll: nc(e === "text" ? VA : void 0),
		tokenize: t
	};
	function t(n) {
		const r = this, i = this.parser.constructs[e], s = n.attempt(i, a, o);
		return a;
		function a(E) {
			return h(E) ? s(E) : o(E);
		}
		function o(E) {
			if (E === null) {
				n.consume(E);
				return;
			}
			return n.enter("data"), n.consume(E), l;
		}
		function l(E) {
			return h(E) ? (n.exit("data"), s(E)) : (n.consume(E), l);
		}
		function h(E) {
			if (E === null) return !0;
			const f = i[E];
			let m = -1;
			if (f) for (; ++m < f.length;) {
				const d = f[m];
				if (!d.previous || d.previous.call(r, r.previous)) return !0;
			}
			return !1;
		}
	}
}
function nc(e) {
	return t;
	function t(n, r) {
		let i = -1, s;
		for (; ++i <= n.length;) s === void 0 ? n[i] && n[i][1].type === "data" && (s = i, i++) : (!n[i] || n[i][1].type !== "data") && (i !== s + 2 && (n[s][1].end = n[i - 1][1].end, n.splice(s + 2, i - s - 2), i = s + 2), s = void 0);
		return e ? e(n, r) : n;
	}
}
function VA(e, t) {
	const n = new Rr();
	let r = 0;
	for (; ++r <= e.length;) if ((r === e.length || e[r][1].type === "lineEnding") && e[r - 1][1].type === "data") {
		const i = e[r - 1][1], s = t.sliceStream(i);
		let a = s.length, o = -1, l = 0, h;
		for (; a--;) {
			const E = s[a];
			if (typeof E == "string") {
				for (o = E.length; E.charCodeAt(o - 1) === 32;) l++, o--;
				if (o) break;
				o = -1;
			} else if (E === -2) h = !0, l++;
			else if (E !== -1) {
				a++;
				break;
			}
		}
		if (t._contentTypeTextTrailing && r === e.length && (l = 0), l) {
			const E = {
				type: r === e.length || h || l < 2 ? "lineSuffix" : "hardBreakTrailing",
				start: {
					_bufferIndex: a ? o : i.start._bufferIndex + o,
					_index: i.start._index + a,
					line: i.end.line,
					column: i.end.column - l,
					offset: i.end.offset - l
				},
				end: { ...i.end }
			};
			i.end = { ...E.start }, i.start.offset === i.end.offset ? Object.assign(i, E) : n.add(r, 0, [[
				"enter",
				E,
				t
			], [
				"exit",
				E,
				t
			]]);
		}
		r++;
	}
	return n.consume(e), e;
}
var GA = cu({
	attentionMarkers: () => tC,
	contentInitial: () => KA,
	disable: () => nC,
	document: () => QA,
	flow: () => jA,
	flowInitial: () => XA,
	insideSpan: () => eC,
	string: () => JA,
	text: () => ZA
});
const QA = {
	42: Oe,
	43: Oe,
	45: Oe,
	48: Oe,
	49: Oe,
	50: Oe,
	51: Oe,
	52: Oe,
	53: Oe,
	54: Oe,
	55: Oe,
	56: Oe,
	57: Oe,
	62: Ql
}, KA = { 91: FD }, XA = {
	[-2]: fi,
	[-1]: fi,
	32: fi
}, jA = {
	35: BD,
	42: _r,
	45: [so, _r],
	60: xD,
	61: so,
	95: _r,
	96: ro,
	126: ro
}, JA = {
	38: Xl,
	92: Kl
}, ZA = {
	[-5]: di,
	[-4]: di,
	[-3]: di,
	33: JD,
	38: Xl,
	42: is,
	60: [rD, $D],
	91: eA,
	92: [kD, Kl],
	93: Us,
	95: is,
	96: pD
}, eC = { null: [is, YA] }, tC = { null: [42, 95] }, nC = { null: [] };
function rC(e, t, n) {
	let r = {
		_bufferIndex: -1,
		_index: 0,
		line: n && n.line || 1,
		column: n && n.column || 1,
		offset: n && n.offset || 0
	};
	const i = {}, s = [];
	let a = [], o = [];
	const l = {
		attempt: X(U),
		check: X(P),
		consume: F,
		enter: B,
		exit: M,
		interrupt: X(P, { interrupt: !0 })
	}, h = {
		code: null,
		containerState: {},
		defineSkip: S,
		events: [],
		now: D,
		parser: e,
		previous: null,
		sliceSerialize: m,
		sliceStream: d,
		write: f
	};
	let E = t.tokenize.call(h, l);
	return t.resolveAll && s.push(t), h;
	function f(W) {
		return a = Qe(a, W), y(), a[a.length - 1] !== null ? [] : (J(t, 0), h.events = Gr(s, h.events, h), h.events);
	}
	function m(W, K) {
		return sC(d(W), K);
	}
	function d(W) {
		return iC(a, W);
	}
	function D() {
		const { _bufferIndex: W, _index: K, line: j, column: ie, offset: O } = r;
		return {
			_bufferIndex: W,
			_index: K,
			line: j,
			column: ie,
			offset: O
		};
	}
	function S(W) {
		i[W.line] = W.column, L();
	}
	function y() {
		for (; r._index < a.length;) {
			const W = a[r._index];
			if (typeof W == "string") {
				const K = r._index;
				for (r._bufferIndex < 0 && (r._bufferIndex = 0); r._index === K && r._bufferIndex < W.length;) N(W.charCodeAt(r._bufferIndex));
			} else N(W);
		}
	}
	function N(W) {
		E = E(W);
	}
	function F(W) {
		Q(W) ? (r.line++, r.column = 1, r.offset += W === -3 ? 2 : 1, L()) : W !== -1 && (r.column++, r.offset++), r._bufferIndex < 0 ? r._index++ : (r._bufferIndex++, r._bufferIndex === a[r._index].length && (r._bufferIndex = -1, r._index++)), h.previous = W;
	}
	function B(W, K) {
		const j = K || {};
		return j.type = W, j.start = D(), h.events.push([
			"enter",
			j,
			h
		]), o.push(j), j;
	}
	function M(W) {
		const K = o.pop();
		return K.end = D(), h.events.push([
			"exit",
			K,
			h
		]), K;
	}
	function U(W, K) {
		J(W, K.from);
	}
	function P(W, K) {
		K.restore();
	}
	function X(W, K) {
		return j;
		function j(ie, O, se) {
			let he, Ie, He, I;
			return Array.isArray(ie) ? $e(ie) : "tokenize" in ie ? $e([ie]) : Se(ie);
			function Se(de) {
				return dt;
				function dt(qe) {
					const nt = qe !== null && de[qe], Kt = qe !== null && de.null;
					return $e([...Array.isArray(nt) ? nt : nt ? [nt] : [], ...Array.isArray(Kt) ? Kt : Kt ? [Kt] : []])(qe);
				}
			}
			function $e(de) {
				return he = de, Ie = 0, de.length === 0 ? se : b(de[Ie]);
			}
			function b(de) {
				return dt;
				function dt(qe) {
					return I = H(), He = de, de.partial || (h.currentConstruct = de), de.name && h.parser.constructs.disable.null.includes(de.name) ? at(qe) : de.tokenize.call(K ? Object.assign(Object.create(h), K) : h, l, Fe, at)(qe);
				}
			}
			function Fe(de) {
				return W(He, I), O;
			}
			function at(de) {
				return I.restore(), ++Ie < he.length ? b(he[Ie]) : se;
			}
		}
	}
	function J(W, K) {
		W.resolveAll && !s.includes(W) && s.push(W), W.resolve && Je(h.events, K, h.events.length - K, W.resolve(h.events.slice(K), h)), W.resolveTo && (h.events = W.resolveTo(h.events, h));
	}
	function H() {
		const W = D(), K = h.previous, j = h.currentConstruct, ie = h.events.length, O = Array.from(o);
		return {
			from: ie,
			restore: se
		};
		function se() {
			r = W, h.previous = K, h.currentConstruct = j, h.events.length = ie, o = O, L();
		}
	}
	function L() {
		r.line in i && r.column < 2 && (r.column = i[r.line], r.offset += i[r.line] - 1);
	}
}
function iC(e, t) {
	const n = t.start._index, r = t.start._bufferIndex, i = t.end._index, s = t.end._bufferIndex;
	let a;
	if (n === i) a = [e[n].slice(r, s)];
	else {
		if (a = e.slice(n, i), r > -1) {
			const o = a[0];
			typeof o == "string" ? a[0] = o.slice(r) : a.shift();
		}
		s > 0 && a.push(e[i].slice(0, s));
	}
	return a;
}
function sC(e, t) {
	let n = -1;
	const r = [];
	let i;
	for (; ++n < e.length;) {
		const s = e[n];
		let a;
		if (typeof s == "string") a = s;
		else switch (s) {
			case -5:
				a = "\r";
				break;
			case -4:
				a = `
`;
				break;
			case -3:
				a = `\r
`;
				break;
			case -2:
				a = t ? " " : "	";
				break;
			case -1:
				if (!t && i) continue;
				a = " ";
				break;
			default: a = String.fromCharCode(s);
		}
		i = s === -2, r.push(a);
	}
	return r.join("");
}
function aC(e) {
	const t = {
		constructs: vl([GA, ...(e || {}).extensions || []]),
		content: n(xA),
		defined: [],
		document: n(vA),
		flow: n($A),
		lazy: {},
		string: n(zA),
		text: n(WA)
	};
	return t;
	function n(r) {
		return i;
		function i(s) {
			return rC(t, r, s);
		}
	}
}
function oC(e) {
	for (; !jl(e););
	return e;
}
const uo = /[\0\t\n\r]/g;
function uC() {
	let e = 1, t = "", n = !0, r;
	return i;
	function i(s, a, o) {
		s = t + (typeof s == "string" ? s.toString() : new TextDecoder(a || void 0).decode(s));
		const l = [];
		let h = 0;
		for (t = "", n && (s.charCodeAt(0) === 65279 && h++, n = void 0); h < s.length;) {
			uo.lastIndex = h;
			const E = uo.exec(s), f = E && E.index !== void 0 ? E.index : s.length, m = s.charCodeAt(f);
			if (!E) {
				t = s.slice(h);
				break;
			}
			if (m === 10 && h === f && r) l.push(-3), r = void 0;
			else switch (r && (l.push(-5), r = void 0), h < f && (l.push(s.slice(h, f)), e += f - h), m) {
				case 0:
					l.push(65533), e++;
					break;
				case 9: {
					const d = Math.ceil(e / 4) * 4;
					for (l.push(-2); e++ < d;) l.push(-1);
					break;
				}
				case 10:
					l.push(-4), e = 1;
					break;
				default: r = !0, e = 1;
			}
			h = f + 1;
		}
		return o && (r && l.push(-5), t && l.push(t), l.push(null)), l;
	}
}
function on(e) {
	return !e || typeof e != "object" ? "" : "position" in e || "type" in e ? lo(e.position) : "start" in e || "end" in e ? lo(e) : "line" in e || "column" in e ? as(e) : "";
}
function as(e) {
	return co(e && e.line) + ":" + co(e && e.column);
}
function lo(e) {
	return as(e && e.start) + "-" + as(e && e.end);
}
function co(e) {
	return e && typeof e == "number" ? e : 1;
}
const rc = {}.hasOwnProperty;
function lC(e, t, n) {
	return t && typeof t == "object" && (n = t, t = void 0), cC(n)(oC(aC(n).document().write(uC()(e, t, !0))));
}
function cC(e) {
	const t = {
		afterExit: [],
		beforeEnter: [],
		transforms: [],
		canContainEols: [
			"emphasis",
			"fragment",
			"heading",
			"paragraph",
			"strong"
		],
		enter: {
			autolink: a(Ea),
			autolinkProtocol: L,
			autolinkEmail: L,
			atxHeading: a(la),
			blockQuote: a(Ah),
			characterEscape: L,
			characterReference: L,
			codeFenced: a(ua),
			codeFencedFenceInfo: o,
			codeFencedFenceMeta: o,
			codeIndented: a(ua, o),
			codeText: a(Ch, o),
			codeTextData: L,
			data: L,
			codeFlowValue: L,
			definition: a(_h),
			definitionDestinationString: o,
			definitionLabelString: o,
			definitionTitleString: o,
			emphasis: a(Nh),
			hardBreakEscape: a(ca),
			hardBreakTrailing: a(ca),
			htmlFlow: a(ha, o),
			htmlFlowData: L,
			htmlText: a(ha, o),
			htmlTextData: L,
			image: a(Ih),
			label: o,
			link: a(Ea),
			listItem: a(bh),
			listItemValue: d,
			listOrdered: a(fa, m),
			listUnordered: a(fa),
			paragraph: a(Sh),
			reference: Fe,
			referenceString: o,
			resourceDestinationString: o,
			resourceTitleString: o,
			setextHeading: a(la),
			strong: a(Fh),
			thematicBreak: a(Lh)
		},
		exit: {
			atxHeading: h(),
			atxHeadingSequence: P,
			autolink: h(),
			autolinkEmail: Kt,
			autolinkProtocol: nt,
			blockQuote: h(),
			characterEscapeValue: W,
			characterReferenceMarkerHexadecimal: de,
			characterReferenceMarkerNumeric: de,
			characterReferenceValue: dt,
			characterReference: qe,
			codeFenced: h(N),
			codeFencedFence: y,
			codeFencedFenceInfo: D,
			codeFencedFenceMeta: S,
			codeFlowValue: W,
			codeIndented: h(F),
			codeText: h(se),
			codeTextData: W,
			data: W,
			definition: h(),
			definitionDestinationString: U,
			definitionLabelString: B,
			definitionTitleString: M,
			emphasis: h(),
			hardBreakEscape: h(j),
			hardBreakTrailing: h(j),
			htmlFlow: h(ie),
			htmlFlowData: W,
			htmlText: h(O),
			htmlTextData: W,
			image: h(Ie),
			label: I,
			labelText: He,
			lineEnding: K,
			link: h(he),
			listItem: h(),
			listOrdered: h(),
			listUnordered: h(),
			paragraph: h(),
			referenceString: at,
			resourceDestinationString: Se,
			resourceTitleString: $e,
			resource: b,
			setextHeading: h(H),
			setextHeadingLineSequence: J,
			setextHeadingText: X,
			strong: h(),
			thematicBreak: h()
		}
	};
	ic(t, (e || {}).mdastExtensions || []);
	const n = {};
	return r;
	function r(v) {
		let G = {
			type: "root",
			children: [],
			position: void 0
		};
		const Z = {
			stack: [G],
			tokenStack: [],
			config: t,
			enter: l,
			exit: E,
			buffer: o,
			resume: f,
			data: n
		}, ue = [], Ye = [];
		let Ee = -1;
		for (; ++Ee < v.length;) Ye.push(v[Ee]), (v[Ee][1].type === "listOrdered" || v[Ee][1].type === "listUnordered") && (v[Ee][0] === "enter" ? ue.push(Ye.length - 1) : s(Ye, ue.pop()));
		for (v = Ye, Ee = -1; ++Ee < v.length;) {
			const ze = t[v[Ee][0]];
			v[Ee][0] === "enter" && t.beforeEnter.length > 0 && i(t.beforeEnter, {
				...Z,
				sliceSerialize: v[Ee][2].sliceSerialize
			}, v[Ee][1]), rc.call(ze, v[Ee][1].type) && ze[v[Ee][1].type].call({
				...Z,
				sliceSerialize: v[Ee][2].sliceSerialize
			}, v[Ee][1]), v[Ee][0] === "exit" && t.afterExit.length > 0 && i(t.afterExit, {
				...Z,
				sliceSerialize: v[Ee][2].sliceSerialize
			}, v[Ee][1]);
		}
		if (Z.tokenStack.length > 0) {
			const ze = Z.tokenStack[Z.tokenStack.length - 1];
			(ze[1] || ho).call(Z, void 0, ze[0]);
		}
		for (G.position = {
			start: pt(v.length > 0 ? v[0][1].start : {
				line: 1,
				column: 1,
				offset: 0
			}),
			end: pt(v.length > 0 ? v[v.length - 2][1].end : {
				line: 1,
				column: 1,
				offset: 0
			})
		}, Ee = -1; ++Ee < t.transforms.length;) G = t.transforms[Ee](G) || G;
		return G;
	}
	function i(v, G, Z) {
		let ue = -1;
		for (; ++ue < v.length;) v[ue].call(G, Z);
	}
	function s(v, G) {
		const Z = v.length - 1;
		let ue = G - 1, Ye = -1, Ee = !1, ze, ot, gn, Dn;
		const An = [];
		for (; ++ue <= Z;) {
			const Me = v[ue];
			switch (Me[1].type) {
				case "listUnordered":
				case "listOrdered":
				case "blockQuote":
					Me[0] === "enter" ? Ye++ : Ye--, Dn = void 0;
					break;
				case "lineEndingBlank":
					Me[0] === "enter" && (ze && !Dn && !Ye && !gn && (gn = ue), Dn = void 0);
					break;
				case "linePrefix":
				case "listItemValue":
				case "listItemMarker":
				case "listItemPrefix":
				case "listItemPrefixWhitespace": break;
				default: Dn = void 0;
			}
			if (!Ye && Me[0] === "enter" && Me[1].type === "listItemPrefix" || Ye === -1 && Me[0] === "exit" && (Me[1].type === "listUnordered" || Me[1].type === "listOrdered")) {
				if (ze) {
					let Xt = ue;
					for (ot = void 0; Xt--;) {
						const ut = v[Xt];
						if (ut[1].type === "lineEnding" || ut[1].type === "lineEndingBlank") {
							if (ut[0] === "exit") continue;
							ot && (v[ot][1].type = "lineEndingBlank", Ee = !0), ut[1].type = "lineEnding", ot = Xt;
						} else if (!(ut[1].type === "linePrefix" || ut[1].type === "blockQuotePrefix" || ut[1].type === "blockQuotePrefixWhitespace" || ut[1].type === "blockQuoteMarker" || ut[1].type === "listItemIndent")) break;
					}
					gn && (!ot || gn < ot) && (ze._spread = !0), ze.end = Object.assign({}, ot ? v[ot][1].start : Me[1].end), An.push({
						at: ot || ue,
						event: [
							"exit",
							ze,
							Me[2]
						]
					});
				}
				if (Me[1].type === "listItemPrefix") {
					const Xt = {
						type: "listItem",
						_spread: !1,
						start: Object.assign({}, Me[1].start),
						end: void 0
					};
					ze = Xt, An.push({
						at: ue,
						event: [
							"enter",
							Xt,
							Me[2]
						]
					}), gn = void 0, Dn = !0;
				}
			}
		}
		const da = v.splice(G);
		let ti = 0;
		for (ue = -1; ++ue < da.length;) {
			for (; ti < An.length && An[ti].at === G + ue;) v.push(An[ti++].event);
			v.push(da[ue]);
		}
		v[G][1]._spread = Ee;
	}
	function a(v, G) {
		return Z;
		function Z(ue) {
			l.call(this, v(ue), ue), G && G.call(this, ue);
		}
	}
	function o() {
		this.stack.push({
			type: "fragment",
			children: []
		});
	}
	function l(v, G, Z) {
		this.stack[this.stack.length - 1].children.push(v), this.stack.push(v), this.tokenStack.push([G, Z || void 0]), v.position = {
			start: pt(G.start),
			end: void 0
		};
	}
	function h(v) {
		return G;
		function G(Z) {
			v && v.call(this, Z), E.call(this, Z);
		}
	}
	function E(v, G) {
		const Z = this.stack.pop(), ue = this.tokenStack.pop();
		if (!ue) throw new Error("Cannot close `" + v.type + "` (" + on({
			start: v.start,
			end: v.end
		}) + "): it’s not open");
		ue[0].type !== v.type && (G ? G.call(this, v, ue[0]) : (ue[1] || ho).call(this, v, ue[0])), Z.position.end = pt(v.end);
	}
	function f() {
		return ws(this.stack.pop());
	}
	function m() {
		this.data.expectingFirstListItemValue = !0;
	}
	function d(v) {
		if (this.data.expectingFirstListItemValue) {
			const G = this.stack[this.stack.length - 2];
			G.start = Number.parseInt(this.sliceSerialize(v), 10), this.data.expectingFirstListItemValue = void 0;
		}
	}
	function D() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.lang = v;
	}
	function S() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.meta = v;
	}
	function y() {
		this.data.flowCodeInside || (this.buffer(), this.data.flowCodeInside = !0);
	}
	function N() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.value = v.replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), this.data.flowCodeInside = void 0;
	}
	function F() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.value = v.replace(/(\r?\n|\r)$/g, "");
	}
	function B(v) {
		const G = this.resume(), Z = this.stack[this.stack.length - 1];
		Z.label = G, Z.identifier = je(this.sliceSerialize(v)).toLowerCase();
	}
	function M() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.title = v;
	}
	function U() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.url = v;
	}
	function P(v) {
		const G = this.stack[this.stack.length - 1];
		G.depth || (G.depth = this.sliceSerialize(v).length);
	}
	function X() {
		this.data.setextHeadingSlurpLineEnding = !0;
	}
	function J(v) {
		const G = this.stack[this.stack.length - 1];
		G.depth = this.sliceSerialize(v).codePointAt(0) === 61 ? 1 : 2;
	}
	function H() {
		this.data.setextHeadingSlurpLineEnding = void 0;
	}
	function L(v) {
		const G = this.stack[this.stack.length - 1].children;
		let Z = G[G.length - 1];
		(!Z || Z.type !== "text") && (Z = yh(), Z.position = {
			start: pt(v.start),
			end: void 0
		}, G.push(Z)), this.stack.push(Z);
	}
	function W(v) {
		const G = this.stack.pop();
		G.value += this.sliceSerialize(v), G.position.end = pt(v.end);
	}
	function K(v) {
		const G = this.stack[this.stack.length - 1];
		if (this.data.atHardBreak) {
			const Z = G.children[G.children.length - 1];
			Z.position.end = pt(v.end), this.data.atHardBreak = void 0;
			return;
		}
		!this.data.setextHeadingSlurpLineEnding && t.canContainEols.includes(G.type) && (L.call(this, v), W.call(this, v));
	}
	function j() {
		this.data.atHardBreak = !0;
	}
	function ie() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.value = v;
	}
	function O() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.value = v;
	}
	function se() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.value = v;
	}
	function he() {
		const v = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			const G = this.data.referenceType || "shortcut";
			v.type += "Reference", v.referenceType = G, delete v.url, delete v.title;
		} else delete v.identifier, delete v.label;
		this.data.referenceType = void 0;
	}
	function Ie() {
		const v = this.stack[this.stack.length - 1];
		if (this.data.inReference) {
			const G = this.data.referenceType || "shortcut";
			v.type += "Reference", v.referenceType = G, delete v.url, delete v.title;
		} else delete v.identifier, delete v.label;
		this.data.referenceType = void 0;
	}
	function He(v) {
		const G = this.sliceSerialize(v), Z = this.stack[this.stack.length - 2];
		Z.label = Fg(G), Z.identifier = je(G).toLowerCase();
	}
	function I() {
		const v = this.stack[this.stack.length - 1], G = this.resume(), Z = this.stack[this.stack.length - 1];
		this.data.inReference = !0, Z.type === "link" ? Z.children = v.children : Z.alt = G;
	}
	function Se() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.url = v;
	}
	function $e() {
		const v = this.resume(), G = this.stack[this.stack.length - 1];
		G.title = v;
	}
	function b() {
		this.data.inReference = void 0;
	}
	function Fe() {
		this.data.referenceType = "collapsed";
	}
	function at(v) {
		const G = this.resume(), Z = this.stack[this.stack.length - 1];
		Z.label = G, Z.identifier = je(this.sliceSerialize(v)).toLowerCase(), this.data.referenceType = "full";
	}
	function de(v) {
		this.data.characterReferenceType = v.type;
	}
	function dt(v) {
		const G = this.sliceSerialize(v), Z = this.data.characterReferenceType;
		let ue;
		Z ? (ue = Ml(G, Z === "characterReferenceMarkerNumeric" ? 10 : 16), this.data.characterReferenceType = void 0) : ue = Kn(G);
		const Ye = this.stack[this.stack.length - 1];
		Ye.value += ue;
	}
	function qe(v) {
		const G = this.stack.pop();
		G.position.end = pt(v.end);
	}
	function nt(v) {
		W.call(this, v);
		const G = this.stack[this.stack.length - 1];
		G.url = this.sliceSerialize(v);
	}
	function Kt(v) {
		W.call(this, v);
		const G = this.stack[this.stack.length - 1];
		G.url = "mailto:" + this.sliceSerialize(v);
	}
	function Ah() {
		return {
			type: "blockquote",
			children: [],
			position: void 0
		};
	}
	function ua() {
		return {
			type: "code",
			lang: null,
			meta: null,
			value: "",
			position: void 0
		};
	}
	function Ch() {
		return {
			type: "inlineCode",
			value: "",
			position: void 0
		};
	}
	function _h() {
		return {
			type: "definition",
			identifier: "",
			label: null,
			title: null,
			url: "",
			position: void 0
		};
	}
	function Nh() {
		return {
			type: "emphasis",
			children: [],
			position: void 0
		};
	}
	function la() {
		return {
			type: "heading",
			depth: 0,
			children: [],
			position: void 0
		};
	}
	function ca() {
		return {
			type: "break",
			position: void 0
		};
	}
	function ha() {
		return {
			type: "html",
			value: "",
			position: void 0
		};
	}
	function Ih() {
		return {
			type: "image",
			title: null,
			url: "",
			alt: null,
			position: void 0
		};
	}
	function Ea() {
		return {
			type: "link",
			title: null,
			url: "",
			children: [],
			position: void 0
		};
	}
	function fa(v) {
		return {
			type: "list",
			ordered: v.type === "listOrdered",
			start: null,
			spread: v._spread,
			children: [],
			position: void 0
		};
	}
	function bh(v) {
		return {
			type: "listItem",
			spread: v._spread,
			checked: null,
			children: [],
			position: void 0
		};
	}
	function Sh() {
		return {
			type: "paragraph",
			children: [],
			position: void 0
		};
	}
	function Fh() {
		return {
			type: "strong",
			children: [],
			position: void 0
		};
	}
	function yh() {
		return {
			type: "text",
			value: "",
			position: void 0
		};
	}
	function Lh() {
		return {
			type: "thematicBreak",
			position: void 0
		};
	}
}
function pt(e) {
	return {
		line: e.line,
		column: e.column,
		offset: e.offset
	};
}
function ic(e, t) {
	let n = -1;
	for (; ++n < t.length;) {
		const r = t[n];
		Array.isArray(r) ? ic(e, r) : hC(e, r);
	}
}
function hC(e, t) {
	let n;
	for (n in t) if (rc.call(t, n)) switch (n) {
		case "canContainEols": {
			const r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "transforms": {
			const r = t[n];
			r && e[n].push(...r);
			break;
		}
		case "afterExit":
		case "beforeEnter": {
			const r = t[n];
			r && e[n].push(r);
			break;
		}
		case "enter":
		case "exit": {
			const r = t[n];
			r && Object.assign(e[n], r);
			break;
		}
	}
}
function ho(e, t) {
	throw e ? /* @__PURE__ */ new Error("Cannot close `" + e.type + "` (" + on({
		start: e.start,
		end: e.end
	}) + "): a different token (`" + t.type + "`, " + on({
		start: t.start,
		end: t.end
	}) + ") is open") : /* @__PURE__ */ new Error("Cannot close document, a token (`" + t.type + "`, " + on({
		start: t.start,
		end: t.end
	}) + ") is still open");
}
function EC(e) {
	const t = this;
	t.parser = n;
	function n(r) {
		return lC(r, {
			...t.data("settings"),
			...e,
			extensions: t.data("micromarkExtensions") || [],
			mdastExtensions: t.data("fromMarkdownExtensions") || []
		});
	}
}
function fC(e, t) {
	const n = {
		type: "element",
		tagName: "blockquote",
		properties: {},
		children: e.wrap(e.all(t), !0)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function dC(e, t) {
	const n = {
		type: "element",
		tagName: "br",
		properties: {},
		children: []
	};
	return e.patch(t, n), [e.applyData(t, n), {
		type: "text",
		value: `
`
	}];
}
function mC(e, t) {
	const n = t.value ? t.value + `
` : "", r = {}, i = t.lang ? t.lang.split(/\s+/) : [];
	i.length > 0 && (r.className = ["language-" + i[0]]);
	let s = {
		type: "element",
		tagName: "code",
		properties: r,
		children: [{
			type: "text",
			value: n
		}]
	};
	return t.meta && (s.data = { meta: t.meta }), e.patch(t, s), s = e.applyData(t, s), s = {
		type: "element",
		tagName: "pre",
		properties: {},
		children: [s]
	}, e.patch(t, s), s;
}
function pC(e, t) {
	const n = {
		type: "element",
		tagName: "del",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function TC(e, t) {
	const n = {
		type: "element",
		tagName: "em",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function gC(e, t) {
	const n = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", r = String(t.identifier).toUpperCase(), i = Tn(r.toLowerCase()), s = e.footnoteOrder.indexOf(r);
	let a, o = e.footnoteCounts.get(r);
	o === void 0 ? (o = 0, e.footnoteOrder.push(r), a = e.footnoteOrder.length) : a = s + 1, o += 1, e.footnoteCounts.set(r, o);
	const l = {
		type: "element",
		tagName: "a",
		properties: {
			href: "#" + n + "fn-" + i,
			id: n + "fnref-" + i + (o > 1 ? "-" + o : ""),
			dataFootnoteRef: !0,
			ariaDescribedBy: ["footnote-label"]
		},
		children: [{
			type: "text",
			value: String(a)
		}]
	};
	e.patch(t, l);
	const h = {
		type: "element",
		tagName: "sup",
		properties: {},
		children: [l]
	};
	return e.patch(t, h), e.applyData(t, h);
}
function DC(e, t) {
	const n = {
		type: "element",
		tagName: "h" + t.depth,
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function AC(e, t) {
	if (e.options.allowDangerousHtml) {
		const n = {
			type: "raw",
			value: t.value
		};
		return e.patch(t, n), e.applyData(t, n);
	}
}
function sc(e, t) {
	const n = t.referenceType;
	let r = "]";
	if (n === "collapsed" ? r += "[]" : n === "full" && (r += "[" + (t.label || t.identifier) + "]"), t.type === "imageReference") return [{
		type: "text",
		value: "![" + t.alt + r
	}];
	const i = e.all(t), s = i[0];
	s && s.type === "text" ? s.value = "[" + s.value : i.unshift({
		type: "text",
		value: "["
	});
	const a = i[i.length - 1];
	return a && a.type === "text" ? a.value += r : i.push({
		type: "text",
		value: r
	}), i;
}
function CC(e, t) {
	const n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
	if (!r) return sc(e, t);
	const i = { src: Tn(r.url || "") };
	t.alt !== null && t.alt !== void 0 && (i.alt = t.alt), r.title !== null && r.title !== void 0 && (i.title = r.title);
	const s = {
		type: "element",
		tagName: "img",
		properties: i,
		children: []
	};
	return e.patch(t, s), e.applyData(t, s);
}
function _C(e, t) {
	const n = { src: Tn(t.url) };
	t.alt !== null && t.alt !== void 0 && (n.alt = t.alt), t.title !== null && t.title !== void 0 && (n.title = t.title);
	const r = {
		type: "element",
		tagName: "img",
		properties: n,
		children: []
	};
	return e.patch(t, r), e.applyData(t, r);
}
function NC(e, t) {
	const n = {
		type: "text",
		value: t.value.replace(/\r?\n|\r/g, " ")
	};
	e.patch(t, n);
	const r = {
		type: "element",
		tagName: "code",
		properties: {},
		children: [n]
	};
	return e.patch(t, r), e.applyData(t, r);
}
function IC(e, t) {
	const n = String(t.identifier).toUpperCase(), r = e.definitionById.get(n);
	if (!r) return sc(e, t);
	const i = { href: Tn(r.url || "") };
	r.title !== null && r.title !== void 0 && (i.title = r.title);
	const s = {
		type: "element",
		tagName: "a",
		properties: i,
		children: e.all(t)
	};
	return e.patch(t, s), e.applyData(t, s);
}
function bC(e, t) {
	const n = { href: Tn(t.url) };
	t.title !== null && t.title !== void 0 && (n.title = t.title);
	const r = {
		type: "element",
		tagName: "a",
		properties: n,
		children: e.all(t)
	};
	return e.patch(t, r), e.applyData(t, r);
}
function SC(e, t, n) {
	const r = e.all(t), i = n ? FC(n) : ac(t), s = {}, a = [];
	if (typeof t.checked == "boolean") {
		const E = r[0];
		let f;
		E && E.type === "element" && E.tagName === "p" ? f = E : (f = {
			type: "element",
			tagName: "p",
			properties: {},
			children: []
		}, r.unshift(f)), f.children.length > 0 && f.children.unshift({
			type: "text",
			value: " "
		}), f.children.unshift({
			type: "element",
			tagName: "input",
			properties: {
				type: "checkbox",
				checked: t.checked,
				disabled: !0
			},
			children: []
		}), s.className = ["task-list-item"];
	}
	let o = -1;
	for (; ++o < r.length;) {
		const E = r[o];
		(i || o !== 0 || E.type !== "element" || E.tagName !== "p") && a.push({
			type: "text",
			value: `
`
		}), E.type === "element" && E.tagName === "p" && !i ? a.push(...E.children) : a.push(E);
	}
	const l = r[r.length - 1];
	l && (i || l.type !== "element" || l.tagName !== "p") && a.push({
		type: "text",
		value: `
`
	});
	const h = {
		type: "element",
		tagName: "li",
		properties: s,
		children: a
	};
	return e.patch(t, h), e.applyData(t, h);
}
function FC(e) {
	let t = !1;
	if (e.type === "list") {
		t = e.spread || !1;
		const { children: n } = e;
		let r = -1;
		for (; !t && ++r < n.length;) t = ac(n[r]);
	}
	return t;
}
function ac(e) {
	const { spread: t } = e;
	return t ?? e.children.length > 1;
}
function yC(e, t) {
	const n = {}, r = e.all(t);
	let i = -1;
	for (typeof t.start == "number" && t.start !== 1 && (n.start = t.start); ++i < r.length;) {
		const a = r[i];
		if (a.type === "element" && a.tagName === "li" && a.properties && Array.isArray(a.properties.className) && a.properties.className.includes("task-list-item")) {
			n.className = ["contains-task-list"];
			break;
		}
	}
	const s = {
		type: "element",
		tagName: t.ordered ? "ol" : "ul",
		properties: n,
		children: e.wrap(r, !0)
	};
	return e.patch(t, s), e.applyData(t, s);
}
function LC(e, t) {
	const n = {
		type: "element",
		tagName: "p",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function OC(e, t) {
	const n = {
		type: "root",
		children: e.wrap(e.all(t))
	};
	return e.patch(t, n), e.applyData(t, n);
}
function kC(e, t) {
	const n = {
		type: "element",
		tagName: "strong",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
function RC(e, t) {
	const n = e.all(t), r = n.shift(), i = [];
	if (r) {
		const a = {
			type: "element",
			tagName: "thead",
			properties: {},
			children: e.wrap([r], !0)
		};
		e.patch(t.children[0], a), i.push(a);
	}
	if (n.length > 0) {
		const a = {
			type: "element",
			tagName: "tbody",
			properties: {},
			children: e.wrap(n, !0)
		}, o = Et(t.children[1]), l = Vr(t.children[t.children.length - 1]);
		o && l && (a.position = {
			start: o,
			end: l
		}), i.push(a);
	}
	const s = {
		type: "element",
		tagName: "table",
		properties: {},
		children: e.wrap(i, !0)
	};
	return e.patch(t, s), e.applyData(t, s);
}
function BC(e, t, n) {
	const r = n ? n.children : void 0, i = (r ? r.indexOf(t) : 1) === 0 ? "th" : "td", s = n && n.type === "table" ? n.align : void 0, a = s ? s.length : t.children.length;
	let o = -1;
	const l = [];
	for (; ++o < a;) {
		const E = t.children[o], f = {}, m = s ? s[o] : void 0;
		m && (f.align = m);
		let d = {
			type: "element",
			tagName: i,
			properties: f,
			children: []
		};
		E && (d.children = e.all(E), e.patch(E, d), d = e.applyData(E, d)), l.push(d);
	}
	const h = {
		type: "element",
		tagName: "tr",
		properties: {},
		children: e.wrap(l, !0)
	};
	return e.patch(t, h), e.applyData(t, h);
}
function PC(e, t) {
	const n = {
		type: "element",
		tagName: "td",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, n), e.applyData(t, n);
}
const Eo = 9, fo = 32;
function wC(e) {
	const t = String(e), n = /\r?\n|\r/g;
	let r = n.exec(t), i = 0;
	const s = [];
	for (; r;) s.push(mo(t.slice(i, r.index), i > 0, !0), r[0]), i = r.index + r[0].length, r = n.exec(t);
	return s.push(mo(t.slice(i), i > 0, !1)), s.join("");
}
function mo(e, t, n) {
	let r = 0, i = e.length;
	if (t) {
		let s = e.codePointAt(r);
		for (; s === Eo || s === fo;) r++, s = e.codePointAt(r);
	}
	if (n) {
		let s = e.codePointAt(i - 1);
		for (; s === Eo || s === fo;) i--, s = e.codePointAt(i - 1);
	}
	return i > r ? e.slice(r, i) : "";
}
function xC(e, t) {
	const n = {
		type: "text",
		value: wC(String(t.value))
	};
	return e.patch(t, n), e.applyData(t, n);
}
function MC(e, t) {
	const n = {
		type: "element",
		tagName: "hr",
		properties: {},
		children: []
	};
	return e.patch(t, n), e.applyData(t, n);
}
const vC = {
	blockquote: fC,
	break: dC,
	code: mC,
	delete: pC,
	emphasis: TC,
	footnoteReference: gC,
	heading: DC,
	html: AC,
	imageReference: CC,
	image: _C,
	inlineCode: NC,
	linkReference: IC,
	link: bC,
	listItem: SC,
	list: yC,
	paragraph: LC,
	root: OC,
	strong: kC,
	table: RC,
	tableCell: PC,
	tableRow: BC,
	text: xC,
	thematicBreak: MC,
	toml: hr,
	yaml: hr,
	definition: hr,
	footnoteDefinition: hr
};
function hr() {}
function UC(e, t) {
	const n = [{
		type: "text",
		value: "↩"
	}];
	return t > 1 && n.push({
		type: "element",
		tagName: "sup",
		properties: {},
		children: [{
			type: "text",
			value: String(t)
		}]
	}), n;
}
function HC(e, t) {
	return "Back to reference " + (e + 1) + (t > 1 ? "-" + t : "");
}
function $C(e) {
	const t = typeof e.options.clobberPrefix == "string" ? e.options.clobberPrefix : "user-content-", n = e.options.footnoteBackContent || UC, r = e.options.footnoteBackLabel || HC, i = e.options.footnoteLabel || "Footnotes", s = e.options.footnoteLabelTagName || "h2", a = e.options.footnoteLabelProperties || { className: ["sr-only"] }, o = [], l = [];
	let h = -1;
	for (; ++h < e.footnoteOrder.length;) {
		const E = e.footnoteById.get(e.footnoteOrder[h]);
		E && (o[h] = e.all(E));
	}
	for (h = -1; ++h < e.footnoteOrder.length;) {
		const E = e.footnoteById.get(e.footnoteOrder[h]);
		if (!E) continue;
		const f = o[h], m = String(E.identifier).toUpperCase(), d = Tn(m.toLowerCase());
		let D = 0;
		const S = [], y = e.footnoteCounts.get(m);
		for (; y !== void 0 && ++D <= y;) {
			S.length > 0 && S.push({
				type: "text",
				value: " "
			});
			let B = typeof n == "string" ? n : n(h, D);
			typeof B == "string" && (B = {
				type: "text",
				value: B
			}), S.push({
				type: "element",
				tagName: "a",
				properties: {
					href: "#" + t + "fnref-" + d + (D > 1 ? "-" + D : ""),
					dataFootnoteBackref: "",
					ariaLabel: typeof r == "string" ? r : r(h, D),
					className: ["data-footnote-backref"]
				},
				children: Array.isArray(B) ? B : [B]
			});
		}
		const N = f[f.length - 1];
		if (N && N.type === "element" && N.tagName === "p") {
			const B = N.children[N.children.length - 1];
			B && B.type === "text" ? B.value += " " : N.children.push({
				type: "text",
				value: " "
			}), N.children.push(...S);
		} else f.push(...S);
		const F = {
			type: "element",
			tagName: "li",
			properties: { id: t + "fn-" + d },
			children: e.wrap(f, !0)
		};
		e.patch(E, F), l.push(F);
	}
	if (l.length !== 0) return {
		type: "element",
		tagName: "section",
		properties: {
			dataFootnotes: !0,
			className: ["footnotes"]
		},
		children: [
			{
				type: "element",
				tagName: s,
				properties: {
					...Yt(a),
					id: "footnote-label"
				},
				children: [{
					type: "text",
					value: i
				}]
			},
			{
				type: "text",
				value: `
`
			},
			{
				type: "element",
				tagName: "ol",
				properties: {},
				children: e.wrap(l, !0)
			},
			{
				type: "text",
				value: `
`
			}
		]
	};
}
const os = {}.hasOwnProperty, qC = {};
function YC(e, t) {
	const n = t || qC, r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), s = {
		all: o,
		applyData: WC,
		definitionById: r,
		footnoteById: i,
		footnoteCounts: /* @__PURE__ */ new Map(),
		footnoteOrder: [],
		handlers: {
			...vC,
			...n.handlers
		},
		one: a,
		options: n,
		patch: zC,
		wrap: GC
	};
	return Ae(e, function(l) {
		if (l.type === "definition" || l.type === "footnoteDefinition") {
			const h = String(l.identifier).toUpperCase();
			l.type === "definition" ? r.has(h) || r.set(h, l) : i.has(h) || i.set(h, l);
		}
	}), s;
	function a(l, h) {
		const { type: E } = l, f = s.handlers[E];
		if (os.call(s.handlers, E) && f) return f(s, l, h);
		if (s.options.passThrough && s.options.passThrough.includes(E)) {
			if ("children" in l) {
				const { children: m, ...d } = l;
				return {
					...Yt(d),
					children: s.all(l)
				};
			}
			return Yt(l);
		}
		return (s.options.unknownHandler || VC)(s, l, h);
	}
	function o(l) {
		const h = [];
		if ("children" in l) {
			const E = l.children;
			let f = -1;
			for (; ++f < E.length;) {
				const m = s.one(E[f], l);
				if (m) {
					if (f && E[f - 1].type === "break" && (!Array.isArray(m) && m.type === "text" && (m.value = po(m.value)), !Array.isArray(m) && m.type === "element")) {
						const d = m.children[0];
						d && d.type === "text" && (d.value = po(d.value));
					}
					Array.isArray(m) ? h.push(...m) : h.push(m);
				}
			}
		}
		return h;
	}
}
function zC(e, t) {
	e.position && (t.position = ul(e));
}
function WC(e, t) {
	let n = t;
	if (e && e.data) {
		const { hChildren: r, hName: i, hProperties: s } = e.data;
		typeof i == "string" && (n.type === "element" ? n.tagName = i : n = {
			type: "element",
			tagName: i,
			properties: {},
			children: "children" in n ? n.children : [n]
		}), n.type === "element" && s && Object.assign(n.properties, Yt(s)), "children" in n && n.children && r !== null && r !== void 0 && (n.children = r);
	}
	return n;
}
function VC(e, t) {
	const n = t.data || {}, r = "value" in t && !(os.call(n, "hProperties") || os.call(n, "hChildren")) ? {
		type: "text",
		value: t.value
	} : {
		type: "element",
		tagName: "div",
		properties: {},
		children: e.all(t)
	};
	return e.patch(t, r), e.applyData(t, r);
}
function GC(e, t) {
	const n = [];
	let r = -1;
	for (t && n.push({
		type: "text",
		value: `
`
	}); ++r < e.length;) r && n.push({
		type: "text",
		value: `
`
	}), n.push(e[r]);
	return t && e.length > 0 && n.push({
		type: "text",
		value: `
`
	}), n;
}
function po(e) {
	let t = 0, n = e.charCodeAt(t);
	for (; n === 9 || n === 32;) t++, n = e.charCodeAt(t);
	return e.slice(t);
}
function To(e, t) {
	const n = YC(e, t), r = n.one(e, void 0), i = $C(n), s = Array.isArray(r) ? {
		type: "root",
		children: r
	} : r || {
		type: "root",
		children: []
	};
	return i && ("children" in s, s.children.push({
		type: "text",
		value: `
`
	}, i)), s;
}
function QC(e, t) {
	return e && "run" in e ? async function(n, r) {
		const i = To(n, {
			file: r,
			...t
		});
		await e.run(i, r);
	} : function(n, r) {
		return To(n, {
			file: r,
			...e || t
		});
	};
}
function go(e) {
	if (e) throw e;
}
var KC = Ph(((e, t) => {
	var n = Object.prototype.hasOwnProperty, r = Object.prototype.toString, i = Object.defineProperty, s = Object.getOwnPropertyDescriptor, a = function(f) {
		return typeof Array.isArray == "function" ? Array.isArray(f) : r.call(f) === "[object Array]";
	}, o = function(f) {
		if (!f || r.call(f) !== "[object Object]") return !1;
		var m = n.call(f, "constructor"), d = f.constructor && f.constructor.prototype && n.call(f.constructor.prototype, "isPrototypeOf");
		if (f.constructor && !m && !d) return !1;
		var D;
		for (D in f);
		return typeof D > "u" || n.call(f, D);
	}, l = function(f, m) {
		i && m.name === "__proto__" ? i(f, m.name, {
			enumerable: !0,
			configurable: !0,
			value: m.newValue,
			writable: !0
		}) : f[m.name] = m.newValue;
	}, h = function(f, m) {
		if (m === "__proto__") if (n.call(f, m)) {
			if (s) return s(f, m).value;
		} else return;
		return f[m];
	};
	t.exports = function E() {
		var f, m, d, D, S, y, N = arguments[0], F = 1, B = arguments.length, M = !1;
		for (typeof N == "boolean" && (M = N, N = arguments[1] || {}, F = 2), (N == null || typeof N != "object" && typeof N != "function") && (N = {}); F < B; ++F) if (f = arguments[F], f != null) for (m in f) d = h(N, m), D = h(f, m), N !== D && (M && D && (o(D) || (S = a(D))) ? (S ? (S = !1, y = d && a(d) ? d : []) : y = d && o(d) ? d : {}, l(N, {
			name: m,
			newValue: E(M, y, D)
		})) : typeof D < "u" && l(N, {
			name: m,
			newValue: D
		}));
		return N;
	};
}));
function us(e) {
	if (typeof e != "object" || e === null) return !1;
	const t = Object.getPrototypeOf(e);
	return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Symbol.toStringTag in e) && !(Symbol.iterator in e);
}
function XC() {
	const e = [], t = {
		run: n,
		use: r
	};
	return t;
	function n(...i) {
		let s = -1;
		const a = i.pop();
		if (typeof a != "function") throw new TypeError("Expected function as last argument, not " + a);
		o(null, ...i);
		function o(l, ...h) {
			const E = e[++s];
			let f = -1;
			if (l) {
				a(l);
				return;
			}
			for (; ++f < i.length;) (h[f] === null || h[f] === void 0) && (h[f] = i[f]);
			i = h, E ? jC(E, o)(...h) : a(null, ...h);
		}
	}
	function r(i) {
		if (typeof i != "function") throw new TypeError("Expected `middelware` to be a function, not " + i);
		return e.push(i), t;
	}
}
function jC(e, t) {
	let n;
	return r;
	function r(...a) {
		const o = e.length > a.length;
		let l;
		o && a.push(i);
		try {
			l = e.apply(this, a);
		} catch (h) {
			const E = h;
			if (o && n) throw E;
			return i(E);
		}
		o || (l && l.then && typeof l.then == "function" ? l.then(s, i) : l instanceof Error ? i(l) : s(l));
	}
	function i(a, ...o) {
		n || (n = !0, t(a, ...o));
	}
	function s(a) {
		i(null, a);
	}
}
var we = class extends Error {
	constructor(e, t, n) {
		super(), typeof t == "string" && (n = t, t = void 0);
		let r = "", i = {}, s = !1;
		if (t && ("line" in t && "column" in t ? i = { place: t } : "start" in t && "end" in t ? i = { place: t } : "type" in t ? i = {
			ancestors: [t],
			place: t.position
		} : i = { ...t }), typeof e == "string" ? r = e : !i.cause && e && (s = !0, r = e.message, i.cause = e), !i.ruleId && !i.source && typeof n == "string") {
			const o = n.indexOf(":");
			o === -1 ? i.ruleId = n : (i.source = n.slice(0, o), i.ruleId = n.slice(o + 1));
		}
		if (!i.place && i.ancestors && i.ancestors) {
			const o = i.ancestors[i.ancestors.length - 1];
			o && (i.place = o.position);
		}
		const a = i.place && "start" in i.place ? i.place.start : i.place;
		this.ancestors = i.ancestors || void 0, this.cause = i.cause || void 0, this.column = a ? a.column : void 0, this.fatal = void 0, this.file = "", this.message = r, this.line = a ? a.line : void 0, this.name = on(i.place) || "1:1", this.place = i.place || void 0, this.reason = this.message, this.ruleId = i.ruleId || void 0, this.source = i.source || void 0, this.stack = s && i.cause && typeof i.cause.stack == "string" ? i.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
	}
};
we.prototype.file = "";
we.prototype.name = "";
we.prototype.reason = "";
we.prototype.message = "";
we.prototype.stack = "";
we.prototype.column = void 0;
we.prototype.line = void 0;
we.prototype.ancestors = void 0;
we.prototype.cause = void 0;
we.prototype.fatal = void 0;
we.prototype.place = void 0;
we.prototype.ruleId = void 0;
we.prototype.source = void 0;
const rt = {
	basename: JC,
	dirname: ZC,
	extname: e0,
	join: t0,
	sep: "/"
};
function JC(e, t) {
	if (t !== void 0 && typeof t != "string") throw new TypeError("\"ext\" argument must be a string");
	rr(e);
	let n = 0, r = -1, i = e.length, s;
	if (t === void 0 || t.length === 0 || t.length > e.length) {
		for (; i--;) if (e.codePointAt(i) === 47) {
			if (s) {
				n = i + 1;
				break;
			}
		} else r < 0 && (s = !0, r = i + 1);
		return r < 0 ? "" : e.slice(n, r);
	}
	if (t === e) return "";
	let a = -1, o = t.length - 1;
	for (; i--;) if (e.codePointAt(i) === 47) {
		if (s) {
			n = i + 1;
			break;
		}
	} else a < 0 && (s = !0, a = i + 1), o > -1 && (e.codePointAt(i) === t.codePointAt(o--) ? o < 0 && (r = i) : (o = -1, r = a));
	return n === r ? r = a : r < 0 && (r = e.length), e.slice(n, r);
}
function ZC(e) {
	if (rr(e), e.length === 0) return ".";
	let t = -1, n = e.length, r;
	for (; --n;) if (e.codePointAt(n) === 47) {
		if (r) {
			t = n;
			break;
		}
	} else r || (r = !0);
	return t < 0 ? e.codePointAt(0) === 47 ? "/" : "." : t === 1 && e.codePointAt(0) === 47 ? "//" : e.slice(0, t);
}
function e0(e) {
	rr(e);
	let t = e.length, n = -1, r = 0, i = -1, s = 0, a;
	for (; t--;) {
		const o = e.codePointAt(t);
		if (o === 47) {
			if (a) {
				r = t + 1;
				break;
			}
			continue;
		}
		n < 0 && (a = !0, n = t + 1), o === 46 ? i < 0 ? i = t : s !== 1 && (s = 1) : i > -1 && (s = -1);
	}
	return i < 0 || n < 0 || s === 0 || s === 1 && i === n - 1 && i === r + 1 ? "" : e.slice(i, n);
}
function t0(...e) {
	let t = -1, n;
	for (; ++t < e.length;) rr(e[t]), e[t] && (n = n === void 0 ? e[t] : n + "/" + e[t]);
	return n === void 0 ? "." : n0(n);
}
function n0(e) {
	rr(e);
	const t = e.codePointAt(0) === 47;
	let n = r0(e, !t);
	return n.length === 0 && !t && (n = "."), n.length > 0 && e.codePointAt(e.length - 1) === 47 && (n += "/"), t ? "/" + n : n;
}
function r0(e, t) {
	let n = "", r = 0, i = -1, s = 0, a = -1, o, l;
	for (; ++a <= e.length;) {
		if (a < e.length) o = e.codePointAt(a);
		else {
			if (o === 47) break;
			o = 47;
		}
		if (o === 47) {
			if (!(i === a - 1 || s === 1)) if (i !== a - 1 && s === 2) {
				if (n.length < 2 || r !== 2 || n.codePointAt(n.length - 1) !== 46 || n.codePointAt(n.length - 2) !== 46) {
					if (n.length > 2) {
						if (l = n.lastIndexOf("/"), l !== n.length - 1) {
							l < 0 ? (n = "", r = 0) : (n = n.slice(0, l), r = n.length - 1 - n.lastIndexOf("/")), i = a, s = 0;
							continue;
						}
					} else if (n.length > 0) {
						n = "", r = 0, i = a, s = 0;
						continue;
					}
				}
				t && (n = n.length > 0 ? n + "/.." : "..", r = 2);
			} else n.length > 0 ? n += "/" + e.slice(i + 1, a) : n = e.slice(i + 1, a), r = a - i - 1;
			i = a, s = 0;
		} else o === 46 && s > -1 ? s++ : s = -1;
	}
	return n;
}
function rr(e) {
	if (typeof e != "string") throw new TypeError("Path must be a string. Received " + JSON.stringify(e));
}
const i0 = { cwd: s0 };
function s0() {
	return "/";
}
function ls(e) {
	return !!(e !== null && typeof e == "object" && "href" in e && e.href && "protocol" in e && e.protocol && e.auth === void 0);
}
function a0(e) {
	if (typeof e == "string") e = new URL(e);
	else if (!ls(e)) {
		const t = /* @__PURE__ */ new TypeError("The \"path\" argument must be of type string or an instance of URL. Received `" + e + "`");
		throw t.code = "ERR_INVALID_ARG_TYPE", t;
	}
	if (e.protocol !== "file:") {
		const t = /* @__PURE__ */ new TypeError("The URL must be of scheme file");
		throw t.code = "ERR_INVALID_URL_SCHEME", t;
	}
	return o0(e);
}
function o0(e) {
	if (e.hostname !== "") {
		const r = /* @__PURE__ */ new TypeError("File URL host must be \"localhost\" or empty on darwin");
		throw r.code = "ERR_INVALID_FILE_URL_HOST", r;
	}
	const t = e.pathname;
	let n = -1;
	for (; ++n < t.length;) if (t.codePointAt(n) === 37 && t.codePointAt(n + 1) === 50) {
		const r = t.codePointAt(n + 2);
		if (r === 70 || r === 102) {
			const i = /* @__PURE__ */ new TypeError("File URL path must not include encoded / characters");
			throw i.code = "ERR_INVALID_FILE_URL_PATH", i;
		}
	}
	return decodeURIComponent(t);
}
const mi = [
	"history",
	"path",
	"basename",
	"stem",
	"extname",
	"dirname"
];
var cs = class {
	constructor(e) {
		let t;
		e ? ls(e) ? t = { path: e } : typeof e == "string" || u0(e) ? t = { value: e } : t = e : t = {}, this.cwd = "cwd" in t ? "" : i0.cwd(), this.data = {}, this.history = [], this.messages = [], this.value, this.map, this.result, this.stored;
		let n = -1;
		for (; ++n < mi.length;) {
			const i = mi[n];
			i in t && t[i] !== void 0 && t[i] !== null && (this[i] = i === "history" ? [...t[i]] : t[i]);
		}
		let r;
		for (r in t) mi.includes(r) || (this[r] = t[r]);
	}
	get basename() {
		return typeof this.path == "string" ? rt.basename(this.path) : void 0;
	}
	set basename(e) {
		Ti(e, "basename"), pi(e, "basename"), this.path = rt.join(this.dirname || "", e);
	}
	get dirname() {
		return typeof this.path == "string" ? rt.dirname(this.path) : void 0;
	}
	set dirname(e) {
		Do(this.basename, "dirname"), this.path = rt.join(e || "", this.basename);
	}
	get extname() {
		return typeof this.path == "string" ? rt.extname(this.path) : void 0;
	}
	set extname(e) {
		if (pi(e, "extname"), Do(this.dirname, "extname"), e) {
			if (e.codePointAt(0) !== 46) throw new Error("`extname` must start with `.`");
			if (e.includes(".", 1)) throw new Error("`extname` cannot contain multiple dots");
		}
		this.path = rt.join(this.dirname, this.stem + (e || ""));
	}
	get path() {
		return this.history[this.history.length - 1];
	}
	set path(e) {
		ls(e) && (e = a0(e)), Ti(e, "path"), this.path !== e && this.history.push(e);
	}
	get stem() {
		return typeof this.path == "string" ? rt.basename(this.path, this.extname) : void 0;
	}
	set stem(e) {
		Ti(e, "stem"), pi(e, "stem"), this.path = rt.join(this.dirname || "", e + (this.extname || ""));
	}
	fail(e, t, n) {
		const r = this.message(e, t, n);
		throw r.fatal = !0, r;
	}
	info(e, t, n) {
		const r = this.message(e, t, n);
		return r.fatal = void 0, r;
	}
	message(e, t, n) {
		const r = new we(e, t, n);
		return this.path && (r.name = this.path + ":" + r.name, r.file = this.path), r.fatal = !1, this.messages.push(r), r;
	}
	toString(e) {
		return this.value === void 0 ? "" : typeof this.value == "string" ? this.value : new TextDecoder(e || void 0).decode(this.value);
	}
};
function pi(e, t) {
	if (e && e.includes(rt.sep)) throw new Error("`" + t + "` cannot be a path: did not expect `" + rt.sep + "`");
}
function Ti(e, t) {
	if (!e) throw new Error("`" + t + "` cannot be empty");
}
function Do(e, t) {
	if (!e) throw new Error("Setting `" + t + "` requires `path` to be set too");
}
function u0(e) {
	return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const l0 = (function(e) {
	const t = this.constructor.prototype, n = t[e], r = function() {
		return n.apply(r, arguments);
	};
	return Object.setPrototypeOf(r, t), r;
});
var gi = wh(KC(), 1);
const c0 = {}.hasOwnProperty;
const uc = new class oc extends l0 {
	constructor() {
		super("copy"), this.Compiler = void 0, this.Parser = void 0, this.attachers = [], this.compiler = void 0, this.freezeIndex = -1, this.frozen = void 0, this.namespace = {}, this.parser = void 0, this.transformers = XC();
	}
	copy() {
		const t = new oc();
		let n = -1;
		for (; ++n < this.attachers.length;) {
			const r = this.attachers[n];
			t.use(...r);
		}
		return t.data((0, gi.default)(!0, {}, this.namespace)), t;
	}
	data(t, n) {
		return typeof t == "string" ? arguments.length === 2 ? (Ci("data", this.frozen), this.namespace[t] = n, this) : c0.call(this.namespace, t) && this.namespace[t] || void 0 : t ? (Ci("data", this.frozen), this.namespace = t, this) : this.namespace;
	}
	freeze() {
		if (this.frozen) return this;
		const t = this;
		for (; ++this.freezeIndex < this.attachers.length;) {
			const [n, ...r] = this.attachers[this.freezeIndex];
			if (r[0] === !1) continue;
			r[0] === !0 && (r[0] = void 0);
			const i = n.call(t, ...r);
			typeof i == "function" && this.transformers.use(i);
		}
		return this.frozen = !0, this.freezeIndex = Number.POSITIVE_INFINITY, this;
	}
	parse(t) {
		this.freeze();
		const n = Er(t), r = this.parser || this.Parser;
		return Di("parse", r), r(String(n), n);
	}
	process(t, n) {
		const r = this;
		return this.freeze(), Di("process", this.parser || this.Parser), Ai("process", this.compiler || this.Compiler), n ? i(void 0, n) : new Promise(i);
		function i(s, a) {
			const o = Er(t), l = r.parse(o);
			r.run(l, o, function(E, f, m) {
				if (E || !f || !m) return h(E);
				const d = f, D = r.stringify(d, m);
				f0(D) ? m.value = D : m.result = D, h(E, m);
			});
			function h(E, f) {
				E || !f ? a(E) : s ? s(f) : n(void 0, f);
			}
		}
	}
	processSync(t) {
		let n = !1, r;
		return this.freeze(), Di("processSync", this.parser || this.Parser), Ai("processSync", this.compiler || this.Compiler), this.process(t, i), Co("processSync", "process", n), r;
		function i(s, a) {
			n = !0, go(s), r = a;
		}
	}
	run(t, n, r) {
		Ao(t), this.freeze();
		const i = this.transformers;
		return !r && typeof n == "function" && (r = n, n = void 0), r ? s(void 0, r) : new Promise(s);
		function s(a, o) {
			const l = Er(n);
			i.run(t, l, h);
			function h(E, f, m) {
				const d = f || t;
				E ? o(E) : a ? a(d) : r(void 0, d, m);
			}
		}
	}
	runSync(t, n) {
		let r = !1, i;
		return this.run(t, n, s), Co("runSync", "run", r), i;
		function s(a, o) {
			go(a), i = o, r = !0;
		}
	}
	stringify(t, n) {
		this.freeze();
		const r = Er(n), i = this.compiler || this.Compiler;
		return Ai("stringify", i), Ao(t), i(t, r);
	}
	use(t, ...n) {
		const r = this.attachers, i = this.namespace;
		if (Ci("use", this.frozen), t != null) if (typeof t == "function") l(t, n);
		else if (typeof t == "object") Array.isArray(t) ? o(t) : a(t);
		else throw new TypeError("Expected usable value, not `" + t + "`");
		return this;
		function s(h) {
			if (typeof h == "function") l(h, []);
			else if (typeof h == "object") if (Array.isArray(h)) {
				const [E, ...f] = h;
				l(E, f);
			} else a(h);
			else throw new TypeError("Expected usable value, not `" + h + "`");
		}
		function a(h) {
			if (!("plugins" in h) && !("settings" in h)) throw new Error("Expected usable value but received an empty preset, which is probably a mistake: presets typically come with `plugins` and sometimes with `settings`, but this has neither");
			o(h.plugins), h.settings && (i.settings = (0, gi.default)(!0, i.settings, h.settings));
		}
		function o(h) {
			let E = -1;
			if (h != null) if (Array.isArray(h)) for (; ++E < h.length;) s(h[E]);
			else throw new TypeError("Expected a list of plugins, not `" + h + "`");
		}
		function l(h, E) {
			let f = -1, m = -1;
			for (; ++f < r.length;) if (r[f][0] === h) {
				m = f;
				break;
			}
			if (m === -1) r.push([h, ...E]);
			else if (E.length > 0) {
				let [d, ...D] = E;
				const S = r[m][1];
				us(S) && us(d) && (d = (0, gi.default)(!0, S, d)), r[m] = [
					h,
					d,
					...D
				];
			}
		}
	}
}().freeze();
function Di(e, t) {
	if (typeof t != "function") throw new TypeError("Cannot `" + e + "` without `parser`");
}
function Ai(e, t) {
	if (typeof t != "function") throw new TypeError("Cannot `" + e + "` without `compiler`");
}
function Ci(e, t) {
	if (t) throw new Error("Cannot call `" + e + "` on a frozen processor.\nCreate a new processor first, by calling it: use `processor()` instead of `processor`.");
}
function Ao(e) {
	if (!us(e) || typeof e.type != "string") throw new TypeError("Expected node, got `" + e + "`");
}
function Co(e, t, n) {
	if (!n) throw new Error("`" + e + "` finished async. Use `" + t + "` instead");
}
function Er(e) {
	return E0(e) ? e : new cs(e);
}
function E0(e) {
	return !!(e && typeof e == "object" && "message" in e && "messages" in e);
}
function f0(e) {
	return typeof e == "string" || d0(e);
}
function d0(e) {
	return !!(e && typeof e == "object" && "byteLength" in e && "byteOffset" in e);
}
const m0 = [];
function fe(e) {
	let t = -1;
	if (!e || !Array.isArray(e) && !e.type) throw new Error("Expected node, not `" + e + "`");
	if ("value" in e) return e.value;
	const n = (Array.isArray(e) ? e : e.children) || m0, r = [];
	for (; ++t < n.length;) r[t] = fe(n[t]);
	return r.join("");
}
const p0 = {}.hasOwnProperty;
function T0(e, t, n) {
	let r = -1;
	if (!e) throw new Error("Iterate requires that |this| not be " + e);
	if (!p0.call(e, "length")) throw new Error("Iterate requires that |this| has a `length`");
	if (typeof t != "function") throw new TypeError("`callback` must be a function");
	for (; ++r < e.length;) {
		if (!(r in e)) continue;
		const i = t.call(n, e[r], r, e);
		typeof i == "number" && (i < 0 && (r = 0), r = i - 1);
	}
}
function xe(e) {
	return t;
	function t(r) {
		if (!r || !r.children) throw new Error("Missing children in `parent` for `modifier`");
		T0(r.children, n, r);
	}
	function n(r, i) {
		return e(r, i, this);
	}
}
const g0 = xe(function(e, t, n) {
	const r = n.children[t - 1];
	if (r && "children" in r && "children" in e && e.children.length > 0) {
		let i = -1;
		for (; e.children[++i];) {
			const s = e.children[i];
			if (s.type === "WordNode") return;
			if (s.type === "SymbolNode" || s.type === "PunctuationNode") {
				const a = fe(s);
				return a !== "," && a !== ";" ? void 0 : (r.children.push(...e.children), r.position && e.position && (r.position.end = e.position.end), n.children.splice(t, 1), t);
			}
		}
	}
}), D0 = /^([!"').?\u0F3B\u0F3D\u169C\u2019\u201D\u2026\u203A\u203D\u2046\u207E\u208E\u2309\u230B\u232A\u2769\u276B\u276D\u276F\u2771\u2773\u2775\u27C6\u27E7\u27E9\u27EB\u27ED\u27EF\u2984\u2986\u2988\u298A\u298C\u298E\u2990\u2992\u2994\u2996\u2998\u29D9\u29DB\u29FD\u2E03\u2E05\u2E0A\u2E0D\u2E1D\u2E21\u2E23\u2E25\u2E27\u2E29\u2E56\u2E58\u2E5A\u2E5C\u3009\u300B\u300D\u300F\u3011\u3015\u3017\u3019\u301B\u301E\u301F\uFD3E\uFE18\uFE36\uFE38\uFE3A\uFE3C\uFE3E\uFE40\uFE42\uFE44\uFE48\uFE5A\uFE5C\uFE5E\uFF09\uFF3D\uFF5D\uFF60\uFF63\u00BB\]}])\1*$/, A0 = /^[ \t]*((\r?\n|\r)[\t ]*)+$/, lc = /^([!.?\u2026\u203D]+)$/, C0 = /^([&'\-.:=?@\u00AD\u00B7\u2010\u2011\u2019\u2027]|_+)$/, _0 = /^(?:[\d\u00B2\u00B3\u00B9\u00BC-\u00BE\u0660-\u0669\u06F0-\u06F9\u07C0-\u07C9\u0966-\u096F\u09E6-\u09EF\u09F4-\u09F9\u0A66-\u0A6F\u0AE6-\u0AEF\u0B66-\u0B6F\u0B72-\u0B77\u0BE6-\u0BF2\u0C66-\u0C6F\u0C78-\u0C7E\u0CE6-\u0CEF\u0D58-\u0D5E\u0D66-\u0D78\u0DE6-\u0DEF\u0E50-\u0E59\u0ED0-\u0ED9\u0F20-\u0F33\u1040-\u1049\u1090-\u1099\u1369-\u137C\u16EE-\u16F0\u17E0-\u17E9\u17F0-\u17F9\u1810-\u1819\u1946-\u194F\u19D0-\u19DA\u1A80-\u1A89\u1A90-\u1A99\u1B50-\u1B59\u1BB0-\u1BB9\u1C40-\u1C49\u1C50-\u1C59\u2070\u2074-\u2079\u2080-\u2089\u2150-\u2182\u2185-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2CFD\u3007\u3021-\u3029\u3038-\u303A\u3192-\u3195\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\uA620-\uA629\uA6E6-\uA6EF\uA830-\uA835\uA8D0-\uA8D9\uA900-\uA909\uA9D0-\uA9D9\uA9F0-\uA9F9\uAA50-\uAA59\uABF0-\uABF9\uFF10-\uFF19]|\uD800[\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDEE1-\uDEFB\uDF20-\uDF23\uDF41\uDF4A\uDFD1-\uDFD5]|\uD801[\uDCA0-\uDCA9]|\uD802[\uDC58-\uDC5F\uDC79-\uDC7F\uDCA7-\uDCAF\uDCFB-\uDCFF\uDD16-\uDD1B\uDDBC\uDDBD\uDDC0-\uDDCF\uDDD2-\uDDFF\uDE40-\uDE48\uDE7D\uDE7E\uDE9D-\uDE9F\uDEEB-\uDEEF\uDF58-\uDF5F\uDF78-\uDF7F\uDFA9-\uDFAF]|\uD803[\uDCFA-\uDCFF\uDD30-\uDD39\uDE60-\uDE7E\uDF1D-\uDF26\uDF51-\uDF54\uDFC5-\uDFCB]|\uD804[\uDC52-\uDC6F\uDCF0-\uDCF9\uDD36-\uDD3F\uDDD0-\uDDD9\uDDE1-\uDDF4\uDEF0-\uDEF9]|\uD805[\uDC50-\uDC59\uDCD0-\uDCD9\uDE50-\uDE59\uDEC0-\uDEC9\uDF30-\uDF3B]|\uD806[\uDCE0-\uDCF2\uDD50-\uDD59]|\uD807[\uDC50-\uDC6C\uDD50-\uDD59\uDDA0-\uDDA9\uDF50-\uDF59\uDFC0-\uDFD4]|\uD809[\uDC00-\uDC6E]|\uD81A[\uDE60-\uDE69\uDEC0-\uDEC9\uDF50-\uDF59\uDF5B-\uDF61]|\uD81B[\uDE80-\uDE96]|\uD834[\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDFCE-\uDFFF]|\uD838[\uDD40-\uDD49\uDEF0-\uDEF9]|\uD839[\uDCF0-\uDCF9]|\uD83A[\uDCC7-\uDCCF\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9])+$/, N0 = /^\d/, I0 = /^(?:[a-z\u00B5\u00DF-\u00F6\u00F8-\u00FF\u0101\u0103\u0105\u0107\u0109\u010B\u010D\u010F\u0111\u0113\u0115\u0117\u0119\u011B\u011D\u011F\u0121\u0123\u0125\u0127\u0129\u012B\u012D\u012F\u0131\u0133\u0135\u0137\u0138\u013A\u013C\u013E\u0140\u0142\u0144\u0146\u0148\u0149\u014B\u014D\u014F\u0151\u0153\u0155\u0157\u0159\u015B\u015D\u015F\u0161\u0163\u0165\u0167\u0169\u016B\u016D\u016F\u0171\u0173\u0175\u0177\u017A\u017C\u017E-\u0180\u0183\u0185\u0188\u018C\u018D\u0192\u0195\u0199-\u019B\u019E\u01A1\u01A3\u01A5\u01A8\u01AA\u01AB\u01AD\u01B0\u01B4\u01B6\u01B9\u01BA\u01BD-\u01BF\u01C6\u01C9\u01CC\u01CE\u01D0\u01D2\u01D4\u01D6\u01D8\u01DA\u01DC\u01DD\u01DF\u01E1\u01E3\u01E5\u01E7\u01E9\u01EB\u01ED\u01EF\u01F0\u01F3\u01F5\u01F9\u01FB\u01FD\u01FF\u0201\u0203\u0205\u0207\u0209\u020B\u020D\u020F\u0211\u0213\u0215\u0217\u0219\u021B\u021D\u021F\u0221\u0223\u0225\u0227\u0229\u022B\u022D\u022F\u0231\u0233-\u0239\u023C\u023F\u0240\u0242\u0247\u0249\u024B\u024D\u024F-\u0293\u0295-\u02AF\u0371\u0373\u0377\u037B-\u037D\u0390\u03AC-\u03CE\u03D0\u03D1\u03D5-\u03D7\u03D9\u03DB\u03DD\u03DF\u03E1\u03E3\u03E5\u03E7\u03E9\u03EB\u03ED\u03EF-\u03F3\u03F5\u03F8\u03FB\u03FC\u0430-\u045F\u0461\u0463\u0465\u0467\u0469\u046B\u046D\u046F\u0471\u0473\u0475\u0477\u0479\u047B\u047D\u047F\u0481\u048B\u048D\u048F\u0491\u0493\u0495\u0497\u0499\u049B\u049D\u049F\u04A1\u04A3\u04A5\u04A7\u04A9\u04AB\u04AD\u04AF\u04B1\u04B3\u04B5\u04B7\u04B9\u04BB\u04BD\u04BF\u04C2\u04C4\u04C6\u04C8\u04CA\u04CC\u04CE\u04CF\u04D1\u04D3\u04D5\u04D7\u04D9\u04DB\u04DD\u04DF\u04E1\u04E3\u04E5\u04E7\u04E9\u04EB\u04ED\u04EF\u04F1\u04F3\u04F5\u04F7\u04F9\u04FB\u04FD\u04FF\u0501\u0503\u0505\u0507\u0509\u050B\u050D\u050F\u0511\u0513\u0515\u0517\u0519\u051B\u051D\u051F\u0521\u0523\u0525\u0527\u0529\u052B\u052D\u052F\u0560-\u0588\u10D0-\u10FA\u10FD-\u10FF\u13F8-\u13FD\u1C80-\u1C88\u1D00-\u1D2B\u1D6B-\u1D77\u1D79-\u1D9A\u1E01\u1E03\u1E05\u1E07\u1E09\u1E0B\u1E0D\u1E0F\u1E11\u1E13\u1E15\u1E17\u1E19\u1E1B\u1E1D\u1E1F\u1E21\u1E23\u1E25\u1E27\u1E29\u1E2B\u1E2D\u1E2F\u1E31\u1E33\u1E35\u1E37\u1E39\u1E3B\u1E3D\u1E3F\u1E41\u1E43\u1E45\u1E47\u1E49\u1E4B\u1E4D\u1E4F\u1E51\u1E53\u1E55\u1E57\u1E59\u1E5B\u1E5D\u1E5F\u1E61\u1E63\u1E65\u1E67\u1E69\u1E6B\u1E6D\u1E6F\u1E71\u1E73\u1E75\u1E77\u1E79\u1E7B\u1E7D\u1E7F\u1E81\u1E83\u1E85\u1E87\u1E89\u1E8B\u1E8D\u1E8F\u1E91\u1E93\u1E95-\u1E9D\u1E9F\u1EA1\u1EA3\u1EA5\u1EA7\u1EA9\u1EAB\u1EAD\u1EAF\u1EB1\u1EB3\u1EB5\u1EB7\u1EB9\u1EBB\u1EBD\u1EBF\u1EC1\u1EC3\u1EC5\u1EC7\u1EC9\u1ECB\u1ECD\u1ECF\u1ED1\u1ED3\u1ED5\u1ED7\u1ED9\u1EDB\u1EDD\u1EDF\u1EE1\u1EE3\u1EE5\u1EE7\u1EE9\u1EEB\u1EED\u1EEF\u1EF1\u1EF3\u1EF5\u1EF7\u1EF9\u1EFB\u1EFD\u1EFF-\u1F07\u1F10-\u1F15\u1F20-\u1F27\u1F30-\u1F37\u1F40-\u1F45\u1F50-\u1F57\u1F60-\u1F67\u1F70-\u1F7D\u1F80-\u1F87\u1F90-\u1F97\u1FA0-\u1FA7\u1FB0-\u1FB4\u1FB6\u1FB7\u1FBE\u1FC2-\u1FC4\u1FC6\u1FC7\u1FD0-\u1FD3\u1FD6\u1FD7\u1FE0-\u1FE7\u1FF2-\u1FF4\u1FF6\u1FF7\u210A\u210E\u210F\u2113\u212F\u2134\u2139\u213C\u213D\u2146-\u2149\u214E\u2184\u2C30-\u2C5F\u2C61\u2C65\u2C66\u2C68\u2C6A\u2C6C\u2C71\u2C73\u2C74\u2C76-\u2C7B\u2C81\u2C83\u2C85\u2C87\u2C89\u2C8B\u2C8D\u2C8F\u2C91\u2C93\u2C95\u2C97\u2C99\u2C9B\u2C9D\u2C9F\u2CA1\u2CA3\u2CA5\u2CA7\u2CA9\u2CAB\u2CAD\u2CAF\u2CB1\u2CB3\u2CB5\u2CB7\u2CB9\u2CBB\u2CBD\u2CBF\u2CC1\u2CC3\u2CC5\u2CC7\u2CC9\u2CCB\u2CCD\u2CCF\u2CD1\u2CD3\u2CD5\u2CD7\u2CD9\u2CDB\u2CDD\u2CDF\u2CE1\u2CE3\u2CE4\u2CEC\u2CEE\u2CF3\u2D00-\u2D25\u2D27\u2D2D\uA641\uA643\uA645\uA647\uA649\uA64B\uA64D\uA64F\uA651\uA653\uA655\uA657\uA659\uA65B\uA65D\uA65F\uA661\uA663\uA665\uA667\uA669\uA66B\uA66D\uA681\uA683\uA685\uA687\uA689\uA68B\uA68D\uA68F\uA691\uA693\uA695\uA697\uA699\uA69B\uA723\uA725\uA727\uA729\uA72B\uA72D\uA72F-\uA731\uA733\uA735\uA737\uA739\uA73B\uA73D\uA73F\uA741\uA743\uA745\uA747\uA749\uA74B\uA74D\uA74F\uA751\uA753\uA755\uA757\uA759\uA75B\uA75D\uA75F\uA761\uA763\uA765\uA767\uA769\uA76B\uA76D\uA76F\uA771-\uA778\uA77A\uA77C\uA77F\uA781\uA783\uA785\uA787\uA78C\uA78E\uA791\uA793-\uA795\uA797\uA799\uA79B\uA79D\uA79F\uA7A1\uA7A3\uA7A5\uA7A7\uA7A9\uA7AF\uA7B5\uA7B7\uA7B9\uA7BB\uA7BD\uA7BF\uA7C1\uA7C3\uA7C8\uA7CA\uA7D1\uA7D3\uA7D5\uA7D7\uA7D9\uA7F6\uA7FA\uAB30-\uAB5A\uAB60-\uAB68\uAB70-\uABBF\uFB00-\uFB06\uFB13-\uFB17\uFF41-\uFF5A]|\uD801[\uDC28-\uDC4F\uDCD8-\uDCFB\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC]|\uD803[\uDCC0-\uDCF2]|\uD806[\uDCC0-\uDCDF]|\uD81B[\uDE60-\uDE7F]|\uD835[\uDC1A-\uDC33\uDC4E-\uDC54\uDC56-\uDC67\uDC82-\uDC9B\uDCB6-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDCCF\uDCEA-\uDD03\uDD1E-\uDD37\uDD52-\uDD6B\uDD86-\uDD9F\uDDBA-\uDDD3\uDDEE-\uDE07\uDE22-\uDE3B\uDE56-\uDE6F\uDE8A-\uDEA5\uDEC2-\uDEDA\uDEDC-\uDEE1\uDEFC-\uDF14\uDF16-\uDF1B\uDF36-\uDF4E\uDF50-\uDF55\uDF70-\uDF88\uDF8A-\uDF8F\uDFAA-\uDFC2\uDFC4-\uDFC9\uDFCB]|\uD837[\uDF00-\uDF09\uDF0B-\uDF1E\uDF25-\uDF2A]|\uD83A[\uDD22-\uDD43])/, b0 = /[\uD800-\uDFFF]/, S0 = /[!"'-),-/:;?[-\]_{}\u00A1\u00A7\u00AB\u00B6\u00B7\u00BB\u00BF\u037E\u0387\u055A-\u055F\u0589\u058A\u05BE\u05C0\u05C3\u05C6\u05F3\u05F4\u0609\u060A\u060C\u060D\u061B\u061D-\u061F\u066A-\u066D\u06D4\u0700-\u070D\u07F7-\u07F9\u0830-\u083E\u085E\u0964\u0965\u0970\u09FD\u0A76\u0AF0\u0C77\u0C84\u0DF4\u0E4F\u0E5A\u0E5B\u0F04-\u0F12\u0F14\u0F3A-\u0F3D\u0F85\u0FD0-\u0FD4\u0FD9\u0FDA\u104A-\u104F\u10FB\u1360-\u1368\u1400\u166E\u169B\u169C\u16EB-\u16ED\u1735\u1736\u17D4-\u17D6\u17D8-\u17DA\u1800-\u180A\u1944\u1945\u1A1E\u1A1F\u1AA0-\u1AA6\u1AA8-\u1AAD\u1B5A-\u1B60\u1B7D\u1B7E\u1BFC-\u1BFF\u1C3B-\u1C3F\u1C7E\u1C7F\u1CC0-\u1CC7\u1CD3\u2010-\u201F\u2022-\u2027\u2032-\u203A\u203C-\u2043\u2045-\u2051\u2053-\u205E\u207D\u207E\u208D\u208E\u2308-\u230B\u2329\u232A\u2768-\u2775\u27C5\u27C6\u27E6-\u27EF\u2983-\u2998\u29D8-\u29DB\u29FC\u29FD\u2CF9-\u2CFC\u2CFE\u2CFF\u2D70\u2E00-\u2E2E\u2E30-\u2E4F\u2E52-\u2E5D\u3001-\u3003\u3008-\u3011\u3014-\u301F\u3030\u303D\u30A0\u30FB\uA4FE\uA4FF\uA60D-\uA60F\uA673\uA67E\uA6F2-\uA6F7\uA874-\uA877\uA8CE\uA8CF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA95F\uA9C1-\uA9CD\uA9DE\uA9DF\uAA5C-\uAA5F\uAADE\uAADF\uAAF0\uAAF1\uABEB\uFD3E\uFD3F\uFE10-\uFE19\uFE30-\uFE52\uFE54-\uFE61\uFE63\uFE68\uFE6A\uFE6B\uFF01-\uFF03\uFF05-\uFF0A\uFF0C-\uFF0F\uFF1A\uFF1B\uFF1F\uFF20\uFF3B-\uFF3D\uFF3F\uFF5B\uFF5D\uFF5F-\uFF65]|\uD800[\uDD00-\uDD02\uDF9F\uDFD0]|\uD801\uDD6F|\uD802[\uDC57\uDD1F\uDD3F\uDE50-\uDE58\uDE7F\uDEF0-\uDEF6\uDF39-\uDF3F\uDF99-\uDF9C]|\uD803[\uDEAD\uDF55-\uDF59\uDF86-\uDF89]|\uD804[\uDC47-\uDC4D\uDCBB\uDCBC\uDCBE-\uDCC1\uDD40-\uDD43\uDD74\uDD75\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDDF\uDE38-\uDE3D\uDEA9]|\uD805[\uDC4B-\uDC4F\uDC5A\uDC5B\uDC5D\uDCC6\uDDC1-\uDDD7\uDE41-\uDE43\uDE60-\uDE6C\uDEB9\uDF3C-\uDF3E]|\uD806[\uDC3B\uDD44-\uDD46\uDDE2\uDE3F-\uDE46\uDE9A-\uDE9C\uDE9E-\uDEA2\uDF00-\uDF09]|\uD807[\uDC41-\uDC45\uDC70\uDC71\uDEF7\uDEF8\uDF43-\uDF4F\uDFFF]|\uD809[\uDC70-\uDC74]|\uD80B[\uDFF1\uDFF2]|\uD81A[\uDE6E\uDE6F\uDEF5\uDF37-\uDF3B\uDF44]|\uD81B[\uDE97-\uDE9A\uDFE2]|\uD82F\uDC9F|\uD836[\uDE87-\uDE8B]|\uD83A[\uDD5E\uDD5F]/, F0 = /[\dA-Za-z\u00AA\u00B2\u00B3\u00B5\u00B9\u00BA\u00BC-\u00BE\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02C1\u02C6-\u02D1\u02E0-\u02E4\u02EC\u02EE\u0300-\u0374\u0376\u0377\u037A-\u037D\u037F\u0386\u0388-\u038A\u038C\u038E-\u03A1\u03A3-\u03F5\u03F7-\u0481\u0483-\u052F\u0531-\u0556\u0559\u0560-\u0588\u0591-\u05BD\u05BF\u05C1\u05C2\u05C4\u05C5\u05C7\u05D0-\u05EA\u05EF-\u05F2\u0610-\u061A\u0620-\u0669\u066E-\u06D3\u06D5-\u06DC\u06DF-\u06E8\u06EA-\u06FC\u06FF\u0710-\u074A\u074D-\u07B1\u07C0-\u07F5\u07FA\u07FD\u0800-\u082D\u0840-\u085B\u0860-\u086A\u0870-\u0887\u0889-\u088E\u0898-\u08E1\u08E3-\u0963\u0966-\u096F\u0971-\u0983\u0985-\u098C\u098F\u0990\u0993-\u09A8\u09AA-\u09B0\u09B2\u09B6-\u09B9\u09BC-\u09C4\u09C7\u09C8\u09CB-\u09CE\u09D7\u09DC\u09DD\u09DF-\u09E3\u09E6-\u09F1\u09F4-\u09F9\u09FC\u09FE\u0A01-\u0A03\u0A05-\u0A0A\u0A0F\u0A10\u0A13-\u0A28\u0A2A-\u0A30\u0A32\u0A33\u0A35\u0A36\u0A38\u0A39\u0A3C\u0A3E-\u0A42\u0A47\u0A48\u0A4B-\u0A4D\u0A51\u0A59-\u0A5C\u0A5E\u0A66-\u0A75\u0A81-\u0A83\u0A85-\u0A8D\u0A8F-\u0A91\u0A93-\u0AA8\u0AAA-\u0AB0\u0AB2\u0AB3\u0AB5-\u0AB9\u0ABC-\u0AC5\u0AC7-\u0AC9\u0ACB-\u0ACD\u0AD0\u0AE0-\u0AE3\u0AE6-\u0AEF\u0AF9-\u0AFF\u0B01-\u0B03\u0B05-\u0B0C\u0B0F\u0B10\u0B13-\u0B28\u0B2A-\u0B30\u0B32\u0B33\u0B35-\u0B39\u0B3C-\u0B44\u0B47\u0B48\u0B4B-\u0B4D\u0B55-\u0B57\u0B5C\u0B5D\u0B5F-\u0B63\u0B66-\u0B6F\u0B71-\u0B77\u0B82\u0B83\u0B85-\u0B8A\u0B8E-\u0B90\u0B92-\u0B95\u0B99\u0B9A\u0B9C\u0B9E\u0B9F\u0BA3\u0BA4\u0BA8-\u0BAA\u0BAE-\u0BB9\u0BBE-\u0BC2\u0BC6-\u0BC8\u0BCA-\u0BCD\u0BD0\u0BD7\u0BE6-\u0BF2\u0C00-\u0C0C\u0C0E-\u0C10\u0C12-\u0C28\u0C2A-\u0C39\u0C3C-\u0C44\u0C46-\u0C48\u0C4A-\u0C4D\u0C55\u0C56\u0C58-\u0C5A\u0C5D\u0C60-\u0C63\u0C66-\u0C6F\u0C78-\u0C7E\u0C80-\u0C83\u0C85-\u0C8C\u0C8E-\u0C90\u0C92-\u0CA8\u0CAA-\u0CB3\u0CB5-\u0CB9\u0CBC-\u0CC4\u0CC6-\u0CC8\u0CCA-\u0CCD\u0CD5\u0CD6\u0CDD\u0CDE\u0CE0-\u0CE3\u0CE6-\u0CEF\u0CF1-\u0CF3\u0D00-\u0D0C\u0D0E-\u0D10\u0D12-\u0D44\u0D46-\u0D48\u0D4A-\u0D4E\u0D54-\u0D63\u0D66-\u0D78\u0D7A-\u0D7F\u0D81-\u0D83\u0D85-\u0D96\u0D9A-\u0DB1\u0DB3-\u0DBB\u0DBD\u0DC0-\u0DC6\u0DCA\u0DCF-\u0DD4\u0DD6\u0DD8-\u0DDF\u0DE6-\u0DEF\u0DF2\u0DF3\u0E01-\u0E3A\u0E40-\u0E4E\u0E50-\u0E59\u0E81\u0E82\u0E84\u0E86-\u0E8A\u0E8C-\u0EA3\u0EA5\u0EA7-\u0EBD\u0EC0-\u0EC4\u0EC6\u0EC8-\u0ECE\u0ED0-\u0ED9\u0EDC-\u0EDF\u0F00\u0F18\u0F19\u0F20-\u0F33\u0F35\u0F37\u0F39\u0F3E-\u0F47\u0F49-\u0F6C\u0F71-\u0F84\u0F86-\u0F97\u0F99-\u0FBC\u0FC6\u1000-\u1049\u1050-\u109D\u10A0-\u10C5\u10C7\u10CD\u10D0-\u10FA\u10FC-\u1248\u124A-\u124D\u1250-\u1256\u1258\u125A-\u125D\u1260-\u1288\u128A-\u128D\u1290-\u12B0\u12B2-\u12B5\u12B8-\u12BE\u12C0\u12C2-\u12C5\u12C8-\u12D6\u12D8-\u1310\u1312-\u1315\u1318-\u135A\u135D-\u135F\u1369-\u137C\u1380-\u138F\u13A0-\u13F5\u13F8-\u13FD\u1401-\u166C\u166F-\u167F\u1681-\u169A\u16A0-\u16EA\u16EE-\u16F8\u1700-\u1715\u171F-\u1734\u1740-\u1753\u1760-\u176C\u176E-\u1770\u1772\u1773\u1780-\u17D3\u17D7\u17DC\u17DD\u17E0-\u17E9\u17F0-\u17F9\u180B-\u180D\u180F-\u1819\u1820-\u1878\u1880-\u18AA\u18B0-\u18F5\u1900-\u191E\u1920-\u192B\u1930-\u193B\u1946-\u196D\u1970-\u1974\u1980-\u19AB\u19B0-\u19C9\u19D0-\u19DA\u1A00-\u1A1B\u1A20-\u1A5E\u1A60-\u1A7C\u1A7F-\u1A89\u1A90-\u1A99\u1AA7\u1AB0-\u1ACE\u1B00-\u1B4C\u1B50-\u1B59\u1B6B-\u1B73\u1B80-\u1BF3\u1C00-\u1C37\u1C40-\u1C49\u1C4D-\u1C7D\u1C80-\u1C88\u1C90-\u1CBA\u1CBD-\u1CBF\u1CD0-\u1CD2\u1CD4-\u1CFA\u1D00-\u1F15\u1F18-\u1F1D\u1F20-\u1F45\u1F48-\u1F4D\u1F50-\u1F57\u1F59\u1F5B\u1F5D\u1F5F-\u1F7D\u1F80-\u1FB4\u1FB6-\u1FBC\u1FBE\u1FC2-\u1FC4\u1FC6-\u1FCC\u1FD0-\u1FD3\u1FD6-\u1FDB\u1FE0-\u1FEC\u1FF2-\u1FF4\u1FF6-\u1FFC\u2070\u2071\u2074-\u2079\u207F-\u2089\u2090-\u209C\u20D0-\u20F0\u2102\u2107\u210A-\u2113\u2115\u2119-\u211D\u2124\u2126\u2128\u212A-\u212D\u212F-\u2139\u213C-\u213F\u2145-\u2149\u214E\u2150-\u2189\u2460-\u249B\u24EA-\u24FF\u2776-\u2793\u2C00-\u2CE4\u2CEB-\u2CF3\u2CFD\u2D00-\u2D25\u2D27\u2D2D\u2D30-\u2D67\u2D6F\u2D7F-\u2D96\u2DA0-\u2DA6\u2DA8-\u2DAE\u2DB0-\u2DB6\u2DB8-\u2DBE\u2DC0-\u2DC6\u2DC8-\u2DCE\u2DD0-\u2DD6\u2DD8-\u2DDE\u2DE0-\u2DFF\u2E2F\u3005-\u3007\u3021-\u302F\u3031-\u3035\u3038-\u303C\u3041-\u3096\u3099\u309A\u309D-\u309F\u30A1-\u30FA\u30FC-\u30FF\u3105-\u312F\u3131-\u318E\u3192-\u3195\u31A0-\u31BF\u31F0-\u31FF\u3220-\u3229\u3248-\u324F\u3251-\u325F\u3280-\u3289\u32B1-\u32BF\u3400-\u4DBF\u4E00-\uA48C\uA4D0-\uA4FD\uA500-\uA60C\uA610-\uA62B\uA640-\uA672\uA674-\uA67D\uA67F-\uA6F1\uA717-\uA71F\uA722-\uA788\uA78B-\uA7CA\uA7D0\uA7D1\uA7D3\uA7D5-\uA7D9\uA7F2-\uA827\uA82C\uA830-\uA835\uA840-\uA873\uA880-\uA8C5\uA8D0-\uA8D9\uA8E0-\uA8F7\uA8FB\uA8FD-\uA92D\uA930-\uA953\uA960-\uA97C\uA980-\uA9C0\uA9CF-\uA9D9\uA9E0-\uA9FE\uAA00-\uAA36\uAA40-\uAA4D\uAA50-\uAA59\uAA60-\uAA76\uAA7A-\uAAC2\uAADB-\uAADD\uAAE0-\uAAEF\uAAF2-\uAAF6\uAB01-\uAB06\uAB09-\uAB0E\uAB11-\uAB16\uAB20-\uAB26\uAB28-\uAB2E\uAB30-\uAB5A\uAB5C-\uAB69\uAB70-\uABEA\uABEC\uABED\uABF0-\uABF9\uAC00-\uD7A3\uD7B0-\uD7C6\uD7CB-\uD7FB\uF900-\uFA6D\uFA70-\uFAD9\uFB00-\uFB06\uFB13-\uFB17\uFB1D-\uFB28\uFB2A-\uFB36\uFB38-\uFB3C\uFB3E\uFB40\uFB41\uFB43\uFB44\uFB46-\uFBB1\uFBD3-\uFD3D\uFD50-\uFD8F\uFD92-\uFDC7\uFDF0-\uFDFB\uFE00-\uFE0F\uFE20-\uFE2F\uFE70-\uFE74\uFE76-\uFEFC\uFF10-\uFF19\uFF21-\uFF3A\uFF41-\uFF5A\uFF66-\uFFBE\uFFC2-\uFFC7\uFFCA-\uFFCF\uFFD2-\uFFD7\uFFDA-\uFFDC]|\uD800[\uDC00-\uDC0B\uDC0D-\uDC26\uDC28-\uDC3A\uDC3C\uDC3D\uDC3F-\uDC4D\uDC50-\uDC5D\uDC80-\uDCFA\uDD07-\uDD33\uDD40-\uDD78\uDD8A\uDD8B\uDDFD\uDE80-\uDE9C\uDEA0-\uDED0\uDEE0-\uDEFB\uDF00-\uDF23\uDF2D-\uDF4A\uDF50-\uDF7A\uDF80-\uDF9D\uDFA0-\uDFC3\uDFC8-\uDFCF\uDFD1-\uDFD5]|\uD801[\uDC00-\uDC9D\uDCA0-\uDCA9\uDCB0-\uDCD3\uDCD8-\uDCFB\uDD00-\uDD27\uDD30-\uDD63\uDD70-\uDD7A\uDD7C-\uDD8A\uDD8C-\uDD92\uDD94\uDD95\uDD97-\uDDA1\uDDA3-\uDDB1\uDDB3-\uDDB9\uDDBB\uDDBC\uDE00-\uDF36\uDF40-\uDF55\uDF60-\uDF67\uDF80-\uDF85\uDF87-\uDFB0\uDFB2-\uDFBA]|\uD802[\uDC00-\uDC05\uDC08\uDC0A-\uDC35\uDC37\uDC38\uDC3C\uDC3F-\uDC55\uDC58-\uDC76\uDC79-\uDC9E\uDCA7-\uDCAF\uDCE0-\uDCF2\uDCF4\uDCF5\uDCFB-\uDD1B\uDD20-\uDD39\uDD80-\uDDB7\uDDBC-\uDDCF\uDDD2-\uDE03\uDE05\uDE06\uDE0C-\uDE13\uDE15-\uDE17\uDE19-\uDE35\uDE38-\uDE3A\uDE3F-\uDE48\uDE60-\uDE7E\uDE80-\uDE9F\uDEC0-\uDEC7\uDEC9-\uDEE6\uDEEB-\uDEEF\uDF00-\uDF35\uDF40-\uDF55\uDF58-\uDF72\uDF78-\uDF91\uDFA9-\uDFAF]|\uD803[\uDC00-\uDC48\uDC80-\uDCB2\uDCC0-\uDCF2\uDCFA-\uDD27\uDD30-\uDD39\uDE60-\uDE7E\uDE80-\uDEA9\uDEAB\uDEAC\uDEB0\uDEB1\uDEFD-\uDF27\uDF30-\uDF54\uDF70-\uDF85\uDFB0-\uDFCB\uDFE0-\uDFF6]|\uD804[\uDC00-\uDC46\uDC52-\uDC75\uDC7F-\uDCBA\uDCC2\uDCD0-\uDCE8\uDCF0-\uDCF9\uDD00-\uDD34\uDD36-\uDD3F\uDD44-\uDD47\uDD50-\uDD73\uDD76\uDD80-\uDDC4\uDDC9-\uDDCC\uDDCE-\uDDDA\uDDDC\uDDE1-\uDDF4\uDE00-\uDE11\uDE13-\uDE37\uDE3E-\uDE41\uDE80-\uDE86\uDE88\uDE8A-\uDE8D\uDE8F-\uDE9D\uDE9F-\uDEA8\uDEB0-\uDEEA\uDEF0-\uDEF9\uDF00-\uDF03\uDF05-\uDF0C\uDF0F\uDF10\uDF13-\uDF28\uDF2A-\uDF30\uDF32\uDF33\uDF35-\uDF39\uDF3B-\uDF44\uDF47\uDF48\uDF4B-\uDF4D\uDF50\uDF57\uDF5D-\uDF63\uDF66-\uDF6C\uDF70-\uDF74]|\uD805[\uDC00-\uDC4A\uDC50-\uDC59\uDC5E-\uDC61\uDC80-\uDCC5\uDCC7\uDCD0-\uDCD9\uDD80-\uDDB5\uDDB8-\uDDC0\uDDD8-\uDDDD\uDE00-\uDE40\uDE44\uDE50-\uDE59\uDE80-\uDEB8\uDEC0-\uDEC9\uDF00-\uDF1A\uDF1D-\uDF2B\uDF30-\uDF3B\uDF40-\uDF46]|\uD806[\uDC00-\uDC3A\uDCA0-\uDCF2\uDCFF-\uDD06\uDD09\uDD0C-\uDD13\uDD15\uDD16\uDD18-\uDD35\uDD37\uDD38\uDD3B-\uDD43\uDD50-\uDD59\uDDA0-\uDDA7\uDDAA-\uDDD7\uDDDA-\uDDE1\uDDE3\uDDE4\uDE00-\uDE3E\uDE47\uDE50-\uDE99\uDE9D\uDEB0-\uDEF8]|\uD807[\uDC00-\uDC08\uDC0A-\uDC36\uDC38-\uDC40\uDC50-\uDC6C\uDC72-\uDC8F\uDC92-\uDCA7\uDCA9-\uDCB6\uDD00-\uDD06\uDD08\uDD09\uDD0B-\uDD36\uDD3A\uDD3C\uDD3D\uDD3F-\uDD47\uDD50-\uDD59\uDD60-\uDD65\uDD67\uDD68\uDD6A-\uDD8E\uDD90\uDD91\uDD93-\uDD98\uDDA0-\uDDA9\uDEE0-\uDEF6\uDF00-\uDF10\uDF12-\uDF3A\uDF3E-\uDF42\uDF50-\uDF59\uDFB0\uDFC0-\uDFD4]|\uD808[\uDC00-\uDF99]|\uD809[\uDC00-\uDC6E\uDC80-\uDD43]|\uD80B[\uDF90-\uDFF0]|[\uD80C\uD81C-\uD820\uD822\uD840-\uD868\uD86A-\uD86C\uD86F-\uD872\uD874-\uD879\uD880-\uD883\uD885-\uD887][\uDC00-\uDFFF]|\uD80D[\uDC00-\uDC2F\uDC40-\uDC55]|\uD811[\uDC00-\uDE46]|\uD81A[\uDC00-\uDE38\uDE40-\uDE5E\uDE60-\uDE69\uDE70-\uDEBE\uDEC0-\uDEC9\uDED0-\uDEED\uDEF0-\uDEF4\uDF00-\uDF36\uDF40-\uDF43\uDF50-\uDF59\uDF5B-\uDF61\uDF63-\uDF77\uDF7D-\uDF8F]|\uD81B[\uDE40-\uDE96\uDF00-\uDF4A\uDF4F-\uDF87\uDF8F-\uDF9F\uDFE0\uDFE1\uDFE3\uDFE4\uDFF0\uDFF1]|\uD821[\uDC00-\uDFF7]|\uD823[\uDC00-\uDCD5\uDD00-\uDD08]|\uD82B[\uDFF0-\uDFF3\uDFF5-\uDFFB\uDFFD\uDFFE]|\uD82C[\uDC00-\uDD22\uDD32\uDD50-\uDD52\uDD55\uDD64-\uDD67\uDD70-\uDEFB]|\uD82F[\uDC00-\uDC6A\uDC70-\uDC7C\uDC80-\uDC88\uDC90-\uDC99\uDC9D\uDC9E]|\uD833[\uDF00-\uDF2D\uDF30-\uDF46]|\uD834[\uDD65-\uDD69\uDD6D-\uDD72\uDD7B-\uDD82\uDD85-\uDD8B\uDDAA-\uDDAD\uDE42-\uDE44\uDEC0-\uDED3\uDEE0-\uDEF3\uDF60-\uDF78]|\uD835[\uDC00-\uDC54\uDC56-\uDC9C\uDC9E\uDC9F\uDCA2\uDCA5\uDCA6\uDCA9-\uDCAC\uDCAE-\uDCB9\uDCBB\uDCBD-\uDCC3\uDCC5-\uDD05\uDD07-\uDD0A\uDD0D-\uDD14\uDD16-\uDD1C\uDD1E-\uDD39\uDD3B-\uDD3E\uDD40-\uDD44\uDD46\uDD4A-\uDD50\uDD52-\uDEA5\uDEA8-\uDEC0\uDEC2-\uDEDA\uDEDC-\uDEFA\uDEFC-\uDF14\uDF16-\uDF34\uDF36-\uDF4E\uDF50-\uDF6E\uDF70-\uDF88\uDF8A-\uDFA8\uDFAA-\uDFC2\uDFC4-\uDFCB\uDFCE-\uDFFF]|\uD836[\uDE00-\uDE36\uDE3B-\uDE6C\uDE75\uDE84\uDE9B-\uDE9F\uDEA1-\uDEAF]|\uD837[\uDF00-\uDF1E\uDF25-\uDF2A]|\uD838[\uDC00-\uDC06\uDC08-\uDC18\uDC1B-\uDC21\uDC23\uDC24\uDC26-\uDC2A\uDC30-\uDC6D\uDC8F\uDD00-\uDD2C\uDD30-\uDD3D\uDD40-\uDD49\uDD4E\uDE90-\uDEAE\uDEC0-\uDEF9]|\uD839[\uDCD0-\uDCF9\uDFE0-\uDFE6\uDFE8-\uDFEB\uDFED\uDFEE\uDFF0-\uDFFE]|\uD83A[\uDC00-\uDCC4\uDCC7-\uDCD6\uDD00-\uDD4B\uDD50-\uDD59]|\uD83B[\uDC71-\uDCAB\uDCAD-\uDCAF\uDCB1-\uDCB4\uDD01-\uDD2D\uDD2F-\uDD3D\uDE00-\uDE03\uDE05-\uDE1F\uDE21\uDE22\uDE24\uDE27\uDE29-\uDE32\uDE34-\uDE37\uDE39\uDE3B\uDE42\uDE47\uDE49\uDE4B\uDE4D-\uDE4F\uDE51\uDE52\uDE54\uDE57\uDE59\uDE5B\uDE5D\uDE5F\uDE61\uDE62\uDE64\uDE67-\uDE6A\uDE6C-\uDE72\uDE74-\uDE77\uDE79-\uDE7C\uDE7E\uDE80-\uDE89\uDE8B-\uDE9B\uDEA1-\uDEA3\uDEA5-\uDEA9\uDEAB-\uDEBB]|\uD83C[\uDD00-\uDD0C]|\uD83E[\uDFF0-\uDFF9]|\uD869[\uDC00-\uDEDF\uDF00-\uDFFF]|\uD86D[\uDC00-\uDF39\uDF40-\uDFFF]|\uD86E[\uDC00-\uDC1D\uDC20-\uDFFF]|\uD873[\uDC00-\uDEA1\uDEB0-\uDFFF]|\uD87A[\uDC00-\uDFE0]|\uD87E[\uDC00-\uDE1D]|\uD884[\uDC00-\uDF4A\uDF50-\uDFFF]|\uD888[\uDC00-\uDFAF]|\uDB40[\uDD00-\uDDEF]/, y0 = /[\t-\r \u0085\u00A0\u1680\u2000-\u200A\u2028\u2029\u202F\u205F\u3000]/, L0 = xe(function(e, t, n) {
	if ("children" in e && e.children.length > 0 && t > 0) {
		const r = n.children[t - 1], i = e.children[0], s = e.children[1];
		if (r && r.type === "SentenceNode" && (i.type === "SymbolNode" || i.type === "PunctuationNode") && D0.test(fe(i))) return e.children.shift(), r.children.push(i), i.position && r.position && (r.position.end = i.position.end), s && s.position && e.position && (e.position.start = s.position.start), t - 1;
	}
}), O0 = xe(function(e, t, n) {
	if (e.type !== "SentenceNode") return;
	const r = e.children;
	let i = 0;
	for (; ++i < r.length - 1;) {
		const s = r[i];
		if (s.type !== "WhiteSpaceNode" || fe(s).split(/\r\n|\r|\n/).length < 3) continue;
		e.children = r.slice(0, i);
		const a = {
			type: "SentenceNode",
			children: r.slice(i + 1)
		}, o = r[i - 1], l = r[i + 1];
		if (n.children.splice(t + 1, 0, s, a), e.position && o.position && l.position) {
			const h = e.position.end;
			e.position.end = o.position.end, a.position = {
				start: l.position.start,
				end: h
			};
		}
		return t + 1;
	}
}), cc = xe(function(e, t, n) {
	if ("children" in e) {
		const r = e.children[e.children.length - 1];
		if (r && r.type === "WhiteSpaceNode") {
			e.children.pop(), n.children.splice(t + 1, 0, r);
			const i = e.children[e.children.length - 1];
			return i && i.position && e.position && (e.position.end = i.position.end), t;
		}
	}
});
function Hs(e) {
	return t;
	function t(n) {
		const r = n && n.children;
		let i = -1;
		if (!r) throw new Error("Missing children in `parent` for `visit`");
		for (; ++i in r;) e(r[i], i, n);
	}
}
const hc = Hs(function(e, t, n) {
	if ("children" in e && e.children) {
		const r = e.children[0];
		if (r && r.type === "WhiteSpaceNode") {
			e.children.shift(), n.children.splice(t, 0, r);
			const i = e.children[0];
			i && i.position && e.position && (e.position.start = i.position.start);
		}
	}
}), k0 = xe(function(e, t, n) {
	if (t > 0 && (e.type === "SymbolNode" || e.type === "PunctuationNode") && fe(e) === "-") {
		const r = n.children, i = r[t - 1], s = r[t + 1];
		if ((!s || s.type !== "WordNode") && i && i.type === "WordNode") return r.splice(t, 1), i.children.push(e), i.position && e.position && (i.position.end = e.position.end), t;
	}
}), R0 = xe(function(e, t, n) {
	const r = n.children[t - 1];
	if (r && r.type === "SentenceNode" && e.type === "SentenceNode") {
		const i = e.children[0];
		if (i && i.type === "WordNode" && N0.test(fe(i))) return r.children.push(...e.children), n.children.splice(t, 1), r.position && e.position && (r.position.end = e.position.end), t;
	}
}), B0 = xe(function(e, t, n) {
	if (e.type === "SentenceNode" && t > 0) {
		const r = n.children[t - 1], i = e.children;
		if (i.length > 0 && r.type === "SentenceNode") {
			let s = -1;
			for (; i[++s];) {
				const a = i[s];
				if (a.type === "WordNode") return I0.test(fe(a)) ? (r.children.push(...i), n.children.splice(t, 1), r.position && e.position && (r.position.end = e.position.end), t) : void 0;
				if (a.type === "SymbolNode" || a.type === "PunctuationNode") return;
			}
		}
	}
}), P0 = xe(function(e, t, n) {
	if (e.type !== "SymbolNode" && e.type !== "PunctuationNode" || fe(e) !== "&") return;
	const r = n.children, i = r[t + 1];
	if (!(t > 0 && r[t - 1].type === "WordNode" || !(i && i.type === "WordNode"))) return r.splice(t, 1), i.children.unshift(e), i.position && e.position && (i.position.start = e.position.start), t - 1;
}), w0 = xe(function(e, t, n) {
	if (t > 0 && e.type === "PunctuationNode" && fe(e) === ".") {
		const r = n.children[t - 1];
		if (r.type === "WordNode" && r.children && r.children.length !== 1 && r.children.length % 2 !== 0) {
			let i = r.children.length, s = !0;
			for (; r.children[--i];) {
				const o = fe(r.children[i]);
				if (i % 2 === 0) {
					if (o.length > 1) return;
					_0.test(o) || (s = !1);
				} else if (o !== ".") {
					if (i < r.children.length - 2) break;
					return;
				}
			}
			if (!s) return n.children.splice(t, 1), r.children.push(e), r.position && e.position && (r.position.end = e.position.end), t;
		}
	}
}), x0 = xe(function(e, t, n) {
	if (t > 0 && (e.type === "SymbolNode" || e.type === "PunctuationNode")) {
		const r = n.children, i = r[t - 1];
		if (i && i.type === "WordNode") {
			let s = t - 1;
			const a = [];
			let o = [];
			for (; r[++s];) {
				const l = r[s];
				if (l.type === "WordNode") a.push(...o, ...l.children), o = [];
				else if ((l.type === "SymbolNode" || l.type === "PunctuationNode") && C0.test(fe(l))) o.push(l);
				else break;
			}
			if (a.length > 0) {
				o.length > 0 && (s -= o.length), r.splice(t, s - t), i.children.push(...a);
				const l = a[a.length - 1];
				return i.position && l.position && (i.position.end = l.position.end), t;
			}
		}
	}
}), M0 = xe(function(e, t, n) {
	const r = n.children, i = r[t - 1];
	if (i && i.type === "WordNode" && (e.type === "SymbolNode" || e.type === "PunctuationNode") && fe(e) === "/") {
		const s = fe(i);
		let a = e;
		const o = [e];
		let l = 1, h = "";
		const E = r[t + 1];
		if (E && E.type === "WordNode" && (h = fe(E), a = E, o.push(...E.children), l++), s.length < 3 && (!h || h.length < 3)) return i.children.push(...o), r.splice(t, l), i.position && a.position && (i.position.end = a.position.end), t;
	}
}), v0 = xe(function(e, t, n) {
	if ("children" in e) {
		let r = -1;
		for (; e.children[++r];) if (e.children[r].type === "WordNode") return;
		const i = n.children[t - 1];
		if (i && "children" in i) return i.children.push(...e.children), n.children.splice(t, 1), i.position && e.position && (i.position.end = e.position.end), t;
		const s = n.children[t + 1];
		s && "children" in s && (s.children.unshift(...e.children), s.position && e.position && (s.position.start = e.position.start), n.children.splice(t, 1));
	}
}), U0 = /* @__PURE__ */ new RegExp("^([0-9]{1,3}|[a-z]|al|ca|cap|cca|cent|cf|cit|con|cp|cwt|ead|etc|ff|fl|ibid|id|nem|op|pro|seq|sic|stat|tem|viz)$"), H0 = xe(function(e, t, n) {
	if ("children" in e && e.children.length > 1) {
		const r = e.children[e.children.length - 1];
		if (r && (r.type === "PunctuationNode" || r.type === "SymbolNode") && fe(r) === ".") {
			const i = e.children[e.children.length - 2];
			if (i && i.type === "WordNode" && U0.test(fe(i).toLowerCase())) {
				i.children.push(r), e.children.pop(), r.position && i.position && (i.position.end = r.position.end);
				const s = n.children[t + 1];
				if (s && s.type === "SentenceNode") return e.children.push(...s.children), n.children.splice(t + 1, 1), s.position && e.position && (e.position.end = s.position.end), t - 1;
			}
		}
	}
}), $0 = Hs(function(e, t, n) {
	if ("children" in e) {
		let r = e.children.length, i = !1;
		for (; e.children[--r];) {
			const s = e.children[r];
			if (s.type !== "SymbolNode" && s.type !== "PunctuationNode") {
				s.type === "WordNode" && (i = !0);
				continue;
			}
			if (!lc.test(fe(s))) continue;
			if (!i) {
				i = !0;
				continue;
			}
			if (fe(s) !== ".") continue;
			const a = e.children[r - 1], o = e.children[r + 1];
			if (a && a.type === "WordNode") {
				const l = e.children[r + 2];
				if (o && l && o.type === "WhiteSpaceNode" && fe(l) === ".") continue;
				e.children.splice(r, 1), a.children.push(s), s.position && a.position && (a.position.end = s.position.end), r--;
			} else o && o.type === "WordNode" && (e.children.splice(r, 1), o.children.unshift(s), s.position && o.position && (o.position.start = s.position.start));
		}
	}
}), Ec = xe(function(e, t, n) {
	if ("children" in e && e.children.length === 0) return n.children.splice(t, 1), t;
}), $s = Hs(function(e, t, n) {
	const r = n.children;
	e.position && t < 1 && (!n.position || !n.position.start) && (_o(n), n.position.start = e.position.start), e.position && t === r.length - 1 && (!n.position || !n.position.end) && (_o(n), n.position.end = e.position.end);
});
function _o(e) {
	e.position || (e.position = {});
}
var Qr = class {
	constructor(e, t) {
		const n = t || e;
		this.doc = n ? String(n) : void 0, this.tokenizeRootPlugins = [...this.tokenizeRootPlugins], this.tokenizeParagraphPlugins = [...this.tokenizeParagraphPlugins], this.tokenizeSentencePlugins = [...this.tokenizeSentencePlugins];
	}
	parse(e) {
		return this.tokenizeRoot(e || this.doc);
	}
	tokenizeRoot(e) {
		const t = {
			type: "RootNode",
			children: No(this.tokenizeParagraph(e), "WhiteSpaceNode", A0)
		};
		let n = -1;
		for (; this.tokenizeRootPlugins[++n];) this.tokenizeRootPlugins[n](t);
		return t;
	}
	tokenizeParagraph(e) {
		const t = {
			type: "ParagraphNode",
			children: No(this.tokenizeSentence(e), "PunctuationNode", lc)
		};
		let n = -1;
		for (; this.tokenizeParagraphPlugins[++n];) this.tokenizeParagraphPlugins[n](t);
		return t;
	}
	tokenizeSentence(e) {
		const t = {
			type: "SentenceNode",
			children: this.tokenize(e)
		};
		let n = -1;
		for (; this.tokenizeSentencePlugins[++n];) this.tokenizeSentencePlugins[n](t);
		return t;
	}
	tokenize(e) {
		const t = [];
		if (!e) return t;
		const n = {
			line: 1,
			column: 1,
			offset: 0
		};
		let r = 0, i = 0, s = { ...n }, a, o;
		for (; i < e.length;) {
			const h = e.charAt(i), E = y0.test(h) ? "WhiteSpaceNode" : S0.test(h) ? "PunctuationNode" : F0.test(h) ? "WordNode" : "SymbolNode";
			r < i && a && E && (a !== E || a !== "WordNode" && a !== "WhiteSpaceNode" && h !== o && !b0.test(h)) && (t.push(l(a, e.slice(r, i))), r = i, s = { ...n }), h === "\r" || h === `
` && o !== "\r" ? (n.line++, n.column = 1) : h !== `
` && n.column++, n.offset++, a = E, o = h, i++;
		}
		return a && r < i && t.push(l(a, e.slice(r, i))), t;
		function l(h, E) {
			return h === "WordNode" ? {
				type: "WordNode",
				children: [{
					type: "TextNode",
					value: E,
					position: {
						start: s,
						end: { ...n }
					}
				}],
				position: {
					start: s,
					end: { ...n }
				}
			} : {
				type: h,
				value: E,
				position: {
					start: s,
					end: { ...n }
				}
			};
		}
	}
};
Qr.prototype.tokenizeSentencePlugins = [
	P0,
	k0,
	x0,
	M0,
	w0,
	$s
];
Qr.prototype.tokenizeParagraphPlugins = [
	v0,
	L0,
	B0,
	R0,
	H0,
	g0,
	$0,
	hc,
	cc,
	O0,
	Ec,
	$s
];
Qr.prototype.tokenizeRootPlugins = [
	hc,
	cc,
	Ec,
	$s
];
function No(e, t, n) {
	const r = [];
	let i = -1, s = 0;
	for (; ++i < e.children.length;) {
		const a = e.children[i];
		if (i === e.children.length - 1 || a.type === t && n.test(fe(a))) {
			const o = {
				type: e.type,
				children: e.children.slice(s, i + 1)
			}, l = e.children[s], h = a;
			l.position && h.position && (o.position = {
				start: l.position.start,
				end: h.position.end
			}), r.push(o), s = i + 1;
		}
	}
	return r;
}
function q0() {
	const e = this;
	e.parser = t;
	function t(n) {
		const r = new Qr();
		return _i(r.tokenizeParagraphPlugins, e.data("nlcstParagraphExtensions")), _i(r.tokenizeRootPlugins, e.data("nlcstRootExtensions")), _i(r.tokenizeSentencePlugins, e.data("nlcstSentenceExtensions")), r.parse(n);
	}
}
function _i(e, t) {
	t && e.unshift(...t);
}
function Y0() {
	const e = this;
	e.compiler = z0;
}
function z0(e) {
	return fe(e);
}
const Io = uc().use(q0).use(Y0).freeze(), W0 = ["”", "’"], V0 = ["“", "‘"], G0 = {};
function bo(e) {
	const t = e || G0, n = [];
	if (t.quotes !== !1 && n.push(Z0), t.ellipses === "spaced" ? n.push(dc) : t.ellipses === "unspaced" ? n.push(mc) : t.ellipses !== !1 && n.push(J0), t.backticks === "all") {
		if (t.quotes !== !1) throw new Error("Cannot accept `backticks: 'all'` with `quotes: true`");
		n.push(Q0);
	} else t.backticks !== !1 && n.push(fc);
	t.dashes === "inverted" ? n.push(X0) : t.dashes === "oldschool" ? n.push(j0) : t.dashes !== !1 && n.push(K0);
	const r = {
		close: t.closingQuotes ? [t.closingQuotes.double, t.closingQuotes.single] : W0,
		open: t.openingQuotes ? [t.openingQuotes.double, t.openingQuotes.single] : V0
	};
	return function(i) {
		Ae(i, function(s, a, o) {
			let l = -1;
			if (o && a !== void 0 && (s.type === "PunctuationNode" || s.type === "SymbolNode")) {
				for (; ++l < n.length;) if (n[l](r, s, a, o) === !0) return console.log("drop", s), o.children.splice(a, 1), a;
			}
		});
	};
}
function Q0(e, t, n, r) {
	fc(e, t, n, r), t.value === "`" ? t.value = "‘" : t.value === "'" && (t.value = "’");
}
function fc(e, t) {
	t.value === "``" ? t.value = "“" : t.value === "''" && (t.value = "”");
}
function K0(e, t) {
	t.value === "--" && (t.value = "—");
}
function X0(e, t, n, r) {
	const i = r.children[n + 1];
	if (t.value === "—" && i && i.type === "PunctuationNode" && i.value === "-") return i.value = "–", !0;
	t.value === "---" ? t.value = "–" : t.value === "--" && (t.value = "—");
}
function j0(e, t, n, r) {
	const i = r.children[n + 1];
	if (t.value === "–" && i && i.type === "PunctuationNode" && i.value === "-") return i.value = "—", !0;
	t.value === "---" ? t.value = "—" : t.value === "--" && (t.value = "–");
}
function J0(e, t, n, r) {
	dc(e, t, n, r), mc(e, t, n, r);
}
function dc(e, t, n, r) {
	const i = t.value, s = r.children;
	if (!/^\.+$/.test(i)) return;
	const a = [];
	let o = n, l = 1;
	for (; --o > 0;) {
		let h = s[o];
		if (h.type !== "WhiteSpaceNode") break;
		const E = h;
		if (h = s[--o], h && (h.type === "PunctuationNode" || h.type === "SymbolNode") && /^\.+$/.test(h.value)) {
			a.push(E, h), l++;
			continue;
		}
		break;
	}
	l < 3 || (s.splice(n - a.length, a.length), t.value = "…");
}
function mc(e, t) {
	/^\.{3,}$/.test(t.value) && (t.value = "…");
}
function Z0(e, t, n, r) {
	const i = r.children, s = t.value;
	if (s !== "\"" && s !== "'") return;
	const a = s === "\"" ? 0 : 1, o = i[n - 1], l = i[n + 1], h = i[n + 2], E = l ? fe(l) : "";
	l && (l.type === "PunctuationNode" || l.type === "SymbolNode") && (!h || h.type !== "WordNode") ? t.value = e.close[a] : l && (l.type === "PunctuationNode" || l.type === "SymbolNode") && (E === "\"" || E === "'") && h && h.type === "WordNode" ? (t.value = e.open[a], l.value = e.open[E === "\"" ? 0 : 1]) : l && /^\d\ds$/.test(E) ? t.value = e.close[a] : o && (o.type === "WhiteSpaceNode" || o.type === "PunctuationNode" || o.type === "SymbolNode") && l && l.type === "WordNode" ? t.value = e.open[a] : o && o.type !== "WhiteSpaceNode" && o.type !== "SymbolNode" && o.type !== "PunctuationNode" || !l || l.type === "WhiteSpaceNode" || s === "'" && E === "s" ? t.value = e.close[a] : t.value = e.open[a];
}
const e_ = /* @__PURE__ */ new Set([
	"text",
	"inlineCode",
	"paragraph",
	"heading",
	"tableCell"
]), t_ = /* @__PURE__ */ new Set(["style", "script"]), n_ = (e, t, n) => n && (n.type !== "mdxJsxTextElement" || "name" in n && typeof n.name == "string" && !t_.has(n.name)) && e_.has(e.type) && (hs(e) || Es(e)), r_ = (e) => {
	const t = Io().use(bo, {
		...e,
		ellipses: !1,
		dashes: !1,
		backticks: !1
	}), n = Io().use(bo, {
		...e,
		quotes: !1
	});
	return (r) => {
		let i = "", s = 0;
		const a = [];
		Ae(r, n_, (o) => {
			hs(o) ? i += o.type === "text" ? o.value : "A".repeat(o.value.length) : Es(o) && (i += " "), a.push(o);
		}), i = t.processSync(i).toString();
		for (const o of a) if (hs(o)) {
			const l = s + o.value.length;
			if (o.type === "text") {
				const h = i.slice(s, l);
				o.value = n.processSync(h).toString();
			}
			s = l;
		} else Es(o) && (s += 1);
	};
};
function hs(e) {
	return "value" in e && typeof e.value == "string";
}
const i_ = /* @__PURE__ */ new Set([
	"paragraph",
	"heading",
	"tableCell"
]);
function Es(e) {
	return i_.has(e.type);
}
const pc = typeof self == "object" ? self : globalThis, So = (e, t) => {
	switch (e) {
		case "Function":
		case "SharedWorker":
		case "Worker":
		case "eval":
		case "setInterval":
		case "setTimeout": throw new TypeError("unable to deserialize " + e);
	}
	return new pc[e](t);
}, s_ = (e, t) => {
	const n = (i, s) => (e.set(s, i), i), r = (i) => {
		if (e.has(i)) return e.get(i);
		const [s, a] = t[i];
		switch (s) {
			case 0:
			case -1: return n(a, i);
			case 1: {
				const o = n([], i);
				for (const l of a) o.push(r(l));
				return o;
			}
			case 2: {
				const o = n({}, i);
				for (const [l, h] of a) o[r(l)] = r(h);
				return o;
			}
			case 3: return n(new Date(a), i);
			case 4: {
				const { source: o, flags: l } = a;
				return n(new RegExp(o, l), i);
			}
			case 5: {
				const o = n(/* @__PURE__ */ new Map(), i);
				for (const [l, h] of a) o.set(r(l), r(h));
				return o;
			}
			case 6: {
				const o = n(/* @__PURE__ */ new Set(), i);
				for (const l of a) o.add(r(l));
				return o;
			}
			case 7: {
				const { name: o, message: l } = a;
				return n(typeof pc[o] == "function" ? So(o, l) : new Error(l), i);
			}
			case 8: return n(BigInt(a), i);
			case "BigInt": return n(Object(BigInt(a)), i);
			case "ArrayBuffer": return n(new Uint8Array(a).buffer, a);
			case "DataView": {
				const { buffer: o } = new Uint8Array(a);
				return n(new DataView(o), a);
			}
		}
		return n(So(s, a), i);
	};
	return r;
}, Fo = (e) => s_(/* @__PURE__ */ new Map(), e)(0), Pt = "", { toString: a_ } = {}, { keys: o_ } = Object, bn = (e) => {
	const t = typeof e;
	if (t !== "object" || !e) return [0, t];
	const n = a_.call(e).slice(8, -1);
	switch (n) {
		case "Array": return [1, Pt];
		case "Object": return [2, Pt];
		case "Date": return [3, Pt];
		case "RegExp": return [4, Pt];
		case "Map": return [5, Pt];
		case "Set": return [6, Pt];
		case "DataView": return [1, n];
	}
	return n.includes("Array") ? [1, n] : e instanceof Error ? [7, e.name || "Error"] : [2, n];
}, fr = ([e, t]) => e === 0 && (t === "function" || t === "symbol"), u_ = (e, t, n, r) => {
	const i = (a, o) => {
		const l = r.push(a) - 1;
		return n.set(o, l), l;
	}, s = (a) => {
		if (n.has(a)) return n.get(a);
		let [o, l] = bn(a);
		switch (o) {
			case 0: {
				let E = a;
				switch (l) {
					case "bigint":
						o = 8, E = a.toString();
						break;
					case "function":
					case "symbol":
						if (e) throw new TypeError("unable to serialize " + l);
						E = null;
						break;
					case "undefined": return i([-1], a);
				}
				return i([o, E], a);
			}
			case 1: {
				if (l) {
					let m = a;
					return l === "DataView" ? m = new Uint8Array(a.buffer) : l === "ArrayBuffer" && (m = new Uint8Array(a)), i([l, [...m]], a);
				}
				const E = [], f = i([o, E], a);
				for (const m of a) E.push(s(m));
				return f;
			}
			case 2: {
				if (l) switch (l) {
					case "BigInt": return i([l, a.toString()], a);
					case "Boolean":
					case "Number":
					case "String": return i([l, a.valueOf()], a);
				}
				if (t && "toJSON" in a) return s(a.toJSON());
				const E = [], f = i([o, E], a);
				for (const m of o_(a)) (e || !fr(bn(a[m]))) && E.push([s(m), s(a[m])]);
				return f;
			}
			case 3: return i([o, isNaN(a.getTime()) ? Pt : a.toISOString()], a);
			case 4: {
				const { source: E, flags: f } = a;
				return i([o, {
					source: E,
					flags: f
				}], a);
			}
			case 5: {
				const E = [], f = i([o, E], a);
				for (const [m, d] of a) (e || !(fr(bn(m)) || fr(bn(d)))) && E.push([s(m), s(d)]);
				return f;
			}
			case 6: {
				const E = [], f = i([o, E], a);
				for (const m of a) (e || !fr(bn(m))) && E.push(s(m));
				return f;
			}
		}
		const { message: h } = a;
		return i([o, {
			name: l,
			message: h
		}], a);
	};
	return s;
}, yo = (e, { json: t, lossy: n } = {}) => {
	const r = [];
	return u_(!(t || n), !!t, /* @__PURE__ */ new Map(), r)(e), r;
};
var l_ = typeof structuredClone == "function" ? (e, t) => t && ("json" in t || "lossy" in t) ? Fo(yo(e, t)) : structuredClone(e) : (e, t) => Fo(yo(e, t));
function Tc(e) {
	const t = e.type === "element" ? e.tagName.toLowerCase() : "", n = t.length === 2 && t.charCodeAt(0) === 104 ? t.charCodeAt(1) : 0;
	return n > 48 && n < 55 ? n - 48 : void 0;
}
const Mn = (function(e, t, n, r, i) {
	const s = qs(t);
	if (n != null && (typeof n != "number" || n < 0 || n === Number.POSITIVE_INFINITY)) throw new Error("Expected positive finite `index`");
	if (r != null && (!r.type || !r.children)) throw new Error("Expected valid `parent`");
	if (n == null != (r == null)) throw new Error("Expected both `index` and `parent`");
	return gc(e) ? s.call(i, e, n, r) : !1;
}), qs = (function(e) {
	if (e == null) return E_;
	if (typeof e == "string") return h_(e);
	if (typeof e == "object") return c_(e);
	if (typeof e == "function") return Ys(e);
	throw new Error("Expected function, string, or array as `test`");
});
function c_(e) {
	const t = [];
	let n = -1;
	for (; ++n < e.length;) t[n] = qs(e[n]);
	return Ys(r);
	function r(...i) {
		let s = -1;
		for (; ++s < t.length;) if (t[s].apply(this, i)) return !0;
		return !1;
	}
}
function h_(e) {
	return Ys(t);
	function t(n) {
		return n.tagName === e;
	}
}
function Ys(e) {
	return t;
	function t(n, r, i) {
		return !!(gc(n) && e.call(this, n, typeof r == "number" ? r : void 0, i || void 0));
	}
}
function E_(e) {
	return !!(e && typeof e == "object" && "type" in e && e.type === "element" && "tagName" in e && typeof e.tagName == "string");
}
function gc(e) {
	return e !== null && typeof e == "object" && "type" in e && "tagName" in e;
}
const Lo = {
	type: "element",
	tagName: "span",
	properties: { className: ["icon", "icon-link"] },
	children: []
}, f_ = {};
function d_(e) {
	const t = e || f_;
	let n = t.properties;
	const r = t.headingProperties, i = t.behavior || "prepend", s = t.content, a = t.group, o = qs(t.test);
	let l;
	return i === "after" || i === "before" ? l = E : i === "wrap" ? l = f : (l = h, n || (n = {
		ariaHidden: "true",
		tabIndex: -1
	})), function(m) {
		Ae(m, "element", function(d, D, S) {
			if (Tc(d) && d.properties.id && o(d, D, S)) return Object.assign(d.properties, dr(r, d)), l(d, D, S);
		});
	};
	function h(m) {
		const d = Oo(s || Lo, m);
		return m.children[i === "prepend" ? "unshift" : "push"](Ni(m, dr(n, m), d)), [bt];
	}
	function E(m, d, D) {
		if (typeof d != "number" || !D) return;
		const S = Oo(s || Lo, m), y = Ni(m, dr(n, m), S);
		let N = i === "before" ? [y, m] : [m, y];
		if (a) {
			const F = Dc(a, m);
			F && !Array.isArray(F) && F.type === "element" && (F.children = N, N = [F]);
		}
		return D.children.splice(d, 1, ...N), [bt, d + N.length];
	}
	function f(m) {
		let d = m.children, D = [];
		return typeof s == "function" ? (d = [], D = s(m)) : s && (D = zs(s)), m.children = [Ni(m, dr(n, m), Array.isArray(D) ? [...d, ...D] : [...d, D])], [bt];
	}
}
function zs(e) {
	return l_(e);
}
function Ni(e, t, n) {
	return {
		type: "element",
		tagName: "a",
		properties: {
			...t,
			href: "#" + e.properties.id
		},
		children: n
	};
}
function Oo(e, t) {
	const n = Dc(e, t);
	return Array.isArray(n) ? n : [n];
}
function Dc(e, t) {
	return typeof e == "function" ? e(t) : zs(e);
}
function dr(e, t) {
	return typeof e == "function" ? e(t) : e ? zs(e) : {};
}
const m_ = /* @__PURE__ */ new Set([
	65534,
	65535,
	131070,
	131071,
	196606,
	196607,
	262142,
	262143,
	327678,
	327679,
	393214,
	393215,
	458750,
	458751,
	524286,
	524287,
	589822,
	589823,
	655358,
	655359,
	720894,
	720895,
	786430,
	786431,
	851966,
	851967,
	917502,
	917503,
	983038,
	983039,
	0xffffe,
	0xfffff,
	1114110,
	1114111
]);
var p;
(function(e) {
	e[e.EOF = -1] = "EOF", e[e.NULL = 0] = "NULL", e[e.TABULATION = 9] = "TABULATION", e[e.CARRIAGE_RETURN = 13] = "CARRIAGE_RETURN", e[e.LINE_FEED = 10] = "LINE_FEED", e[e.FORM_FEED = 12] = "FORM_FEED", e[e.SPACE = 32] = "SPACE", e[e.EXCLAMATION_MARK = 33] = "EXCLAMATION_MARK", e[e.QUOTATION_MARK = 34] = "QUOTATION_MARK", e[e.AMPERSAND = 38] = "AMPERSAND", e[e.APOSTROPHE = 39] = "APOSTROPHE", e[e.HYPHEN_MINUS = 45] = "HYPHEN_MINUS", e[e.SOLIDUS = 47] = "SOLIDUS", e[e.DIGIT_0 = 48] = "DIGIT_0", e[e.DIGIT_9 = 57] = "DIGIT_9", e[e.SEMICOLON = 59] = "SEMICOLON", e[e.LESS_THAN_SIGN = 60] = "LESS_THAN_SIGN", e[e.EQUALS_SIGN = 61] = "EQUALS_SIGN", e[e.GREATER_THAN_SIGN = 62] = "GREATER_THAN_SIGN", e[e.QUESTION_MARK = 63] = "QUESTION_MARK", e[e.LATIN_CAPITAL_A = 65] = "LATIN_CAPITAL_A", e[e.LATIN_CAPITAL_Z = 90] = "LATIN_CAPITAL_Z", e[e.RIGHT_SQUARE_BRACKET = 93] = "RIGHT_SQUARE_BRACKET", e[e.GRAVE_ACCENT = 96] = "GRAVE_ACCENT", e[e.LATIN_SMALL_A = 97] = "LATIN_SMALL_A", e[e.LATIN_SMALL_Z = 122] = "LATIN_SMALL_Z";
})(p || (p = {}));
const Le = {
	DASH_DASH: "--",
	CDATA_START: "[CDATA[",
	DOCTYPE: "doctype",
	SCRIPT: "script",
	PUBLIC: "public",
	SYSTEM: "system"
};
function Ac(e) {
	return e >= 55296 && e <= 57343;
}
function ko(e) {
	return e >= 56320 && e <= 57343;
}
function p_(e, t) {
	return (e - 55296) * 1024 + 9216 + t;
}
function Cc(e) {
	return e !== 32 && e !== 10 && e !== 13 && e !== 9 && e !== 12 && e >= 1 && e <= 31 || e >= 127 && e <= 159;
}
function _c(e) {
	return e >= 64976 && e <= 65007 || m_.has(e);
}
var x;
(function(e) {
	e.controlCharacterInInputStream = "control-character-in-input-stream", e.noncharacterInInputStream = "noncharacter-in-input-stream", e.surrogateInInputStream = "surrogate-in-input-stream", e.nonVoidHtmlElementStartTagWithTrailingSolidus = "non-void-html-element-start-tag-with-trailing-solidus", e.endTagWithAttributes = "end-tag-with-attributes", e.endTagWithTrailingSolidus = "end-tag-with-trailing-solidus", e.unexpectedSolidusInTag = "unexpected-solidus-in-tag", e.unexpectedNullCharacter = "unexpected-null-character", e.unexpectedQuestionMarkInsteadOfTagName = "unexpected-question-mark-instead-of-tag-name", e.invalidFirstCharacterOfTagName = "invalid-first-character-of-tag-name", e.unexpectedEqualsSignBeforeAttributeName = "unexpected-equals-sign-before-attribute-name", e.missingEndTagName = "missing-end-tag-name", e.unexpectedCharacterInAttributeName = "unexpected-character-in-attribute-name", e.unknownNamedCharacterReference = "unknown-named-character-reference", e.missingSemicolonAfterCharacterReference = "missing-semicolon-after-character-reference", e.unexpectedCharacterAfterDoctypeSystemIdentifier = "unexpected-character-after-doctype-system-identifier", e.unexpectedCharacterInUnquotedAttributeValue = "unexpected-character-in-unquoted-attribute-value", e.eofBeforeTagName = "eof-before-tag-name", e.eofInTag = "eof-in-tag", e.missingAttributeValue = "missing-attribute-value", e.missingWhitespaceBetweenAttributes = "missing-whitespace-between-attributes", e.missingWhitespaceAfterDoctypePublicKeyword = "missing-whitespace-after-doctype-public-keyword", e.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers = "missing-whitespace-between-doctype-public-and-system-identifiers", e.missingWhitespaceAfterDoctypeSystemKeyword = "missing-whitespace-after-doctype-system-keyword", e.missingQuoteBeforeDoctypePublicIdentifier = "missing-quote-before-doctype-public-identifier", e.missingQuoteBeforeDoctypeSystemIdentifier = "missing-quote-before-doctype-system-identifier", e.missingDoctypePublicIdentifier = "missing-doctype-public-identifier", e.missingDoctypeSystemIdentifier = "missing-doctype-system-identifier", e.abruptDoctypePublicIdentifier = "abrupt-doctype-public-identifier", e.abruptDoctypeSystemIdentifier = "abrupt-doctype-system-identifier", e.cdataInHtmlContent = "cdata-in-html-content", e.incorrectlyOpenedComment = "incorrectly-opened-comment", e.eofInScriptHtmlCommentLikeText = "eof-in-script-html-comment-like-text", e.eofInDoctype = "eof-in-doctype", e.nestedComment = "nested-comment", e.abruptClosingOfEmptyComment = "abrupt-closing-of-empty-comment", e.eofInComment = "eof-in-comment", e.incorrectlyClosedComment = "incorrectly-closed-comment", e.eofInCdata = "eof-in-cdata", e.absenceOfDigitsInNumericCharacterReference = "absence-of-digits-in-numeric-character-reference", e.nullCharacterReference = "null-character-reference", e.surrogateCharacterReference = "surrogate-character-reference", e.characterReferenceOutsideUnicodeRange = "character-reference-outside-unicode-range", e.controlCharacterReference = "control-character-reference", e.noncharacterCharacterReference = "noncharacter-character-reference", e.missingWhitespaceBeforeDoctypeName = "missing-whitespace-before-doctype-name", e.missingDoctypeName = "missing-doctype-name", e.invalidCharacterSequenceAfterDoctypeName = "invalid-character-sequence-after-doctype-name", e.duplicateAttribute = "duplicate-attribute", e.nonConformingDoctype = "non-conforming-doctype", e.missingDoctype = "missing-doctype", e.misplacedDoctype = "misplaced-doctype", e.endTagWithoutMatchingOpenElement = "end-tag-without-matching-open-element", e.closingOfElementWithOpenChildElements = "closing-of-element-with-open-child-elements", e.disallowedContentInNoscriptInHead = "disallowed-content-in-noscript-in-head", e.openElementsLeftAfterEof = "open-elements-left-after-eof", e.abandonedHeadElementChild = "abandoned-head-element-child", e.misplacedStartTagForHeadElement = "misplaced-start-tag-for-head-element", e.nestedNoscriptInHead = "nested-noscript-in-head", e.eofInElementThatCanContainOnlyText = "eof-in-element-that-can-contain-only-text";
})(x || (x = {}));
const T_ = 65536;
var g_ = class {
	constructor(e) {
		this.handler = e, this.html = "", this.pos = -1, this.lastGapPos = -2, this.gapStack = [], this.skipNextNewLine = !1, this.lastChunkWritten = !1, this.endOfChunkHit = !1, this.bufferWaterline = T_, this.isEol = !1, this.lineStartPos = 0, this.droppedBufferSize = 0, this.line = 1, this.lastErrOffset = -1;
	}
	get col() {
		return this.pos - this.lineStartPos + +(this.lastGapPos !== this.pos);
	}
	get codePointStart() {
		return this.pos - +(this.lastGapPos === this.pos);
	}
	get offset() {
		return this.droppedBufferSize + this.codePointStart;
	}
	getError(e, t) {
		const { line: n, col: r, offset: i } = this, s = r + t, a = i + t;
		return {
			code: e,
			startLine: n,
			endLine: n,
			startCol: s,
			endCol: s,
			startOffset: a,
			endOffset: a
		};
	}
	_err(e) {
		this.handler.onParseError && this.lastErrOffset !== this.offset && (this.lastErrOffset = this.offset, this.handler.onParseError(this.getError(e, 0)));
	}
	_addGap() {
		this.gapStack.push(this.lastGapPos), this.lastGapPos = this.pos;
	}
	_processSurrogate(e) {
		if (this.pos !== this.html.length - 1) {
			const t = this.html.charCodeAt(this.pos + 1);
			if (!ko(e) && ko(t)) return this.pos++, this._addGap(), p_(e, t);
		} else if (!this.lastChunkWritten) return this.endOfChunkHit = !0, p.EOF;
		return this._err(x.surrogateInInputStream), e;
	}
	willDropParsedChunk() {
		return this.pos > this.bufferWaterline;
	}
	dropParsedChunk(e = 0) {
		if (this.willDropParsedChunk()) {
			const t = this.offset - this.droppedBufferSize - e;
			this.html = this.html.substring(t), this.lineStartPos -= t, this.droppedBufferSize += t, this.pos -= t, this.lastGapPos = -2, this.gapStack.length = 0, this.pos > e && this._addGap();
		}
	}
	write(e, t) {
		this.html.length > 0 ? this.html += e : this.html = e, this.endOfChunkHit = !1, this.lastChunkWritten = t;
	}
	insertHtmlAtCurrentPos(e) {
		this.html = this.html.substring(0, this.pos + 1) + e + this.html.substring(this.pos + 1), this.endOfChunkHit = !1;
	}
	startsWith(e, t) {
		if (this.pos + e.length > this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, !1;
		if (t) return this.html.startsWith(e, this.pos);
		for (let n = 0; n < e.length; n++) if ((this.html.charCodeAt(this.pos + n) | 32) !== e.charCodeAt(n)) return !1;
		return !0;
	}
	peek(e) {
		const t = this.pos + e;
		if (t >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, p.EOF;
		const n = this.html.charCodeAt(t);
		return n === p.CARRIAGE_RETURN ? p.LINE_FEED : n;
	}
	advance() {
		if (this.pos++, this.isEol && (this.isEol = !1, this.line++, this.lineStartPos = this.pos), this.pos >= this.html.length) return this.endOfChunkHit = !this.lastChunkWritten, p.EOF;
		let e = this.html.charCodeAt(this.pos);
		return e === p.CARRIAGE_RETURN ? (this.isEol = !0, this.skipNextNewLine = !0, p.LINE_FEED) : e === p.LINE_FEED && (this.isEol = !0, this.skipNextNewLine) ? (this.line--, this.skipNextNewLine = !1, this._addGap(), this.advance()) : (this.skipNextNewLine = !1, Ac(e) && (e = this._processSurrogate(e)), this.handler.onParseError === null || e > 31 && e < 127 || e === p.LINE_FEED || e === p.CARRIAGE_RETURN || e > 159 && e < 64976 || this._checkForProblematicCharacters(e), e);
	}
	_checkForProblematicCharacters(e) {
		Cc(e) ? this._err(x.controlCharacterInInputStream) : _c(e) && this._err(x.noncharacterInInputStream);
	}
	retreat(e) {
		for (this.pos -= e; this.pos < this.lastGapPos;) this.lastGapPos = this.gapStack.pop(), this.pos--;
		this.isEol = !1;
	}
}, ne;
(function(e) {
	e[e.CHARACTER = 0] = "CHARACTER", e[e.NULL_CHARACTER = 1] = "NULL_CHARACTER", e[e.WHITESPACE_CHARACTER = 2] = "WHITESPACE_CHARACTER", e[e.START_TAG = 3] = "START_TAG", e[e.END_TAG = 4] = "END_TAG", e[e.COMMENT = 5] = "COMMENT", e[e.DOCTYPE = 6] = "DOCTYPE", e[e.EOF = 7] = "EOF", e[e.HIBERNATION = 8] = "HIBERNATION";
})(ne || (ne = {}));
function Nc(e, t) {
	for (let n = e.attrs.length - 1; n >= 0; n--) if (e.attrs[n].name === t) return e.attrs[n].value;
	return null;
}
const D_ = [
	8364,
	0,
	8218,
	402,
	8222,
	8230,
	8224,
	8225,
	710,
	8240,
	352,
	8249,
	338,
	0,
	381,
	0,
	0,
	8216,
	8217,
	8220,
	8221,
	8226,
	8211,
	8212,
	732,
	8482,
	353,
	8250,
	339,
	0,
	382,
	376
];
function A_(e) {
	return e === 0 || e >= 55296 && e <= 57343 || e > 1114111;
}
function C_(e) {
	return A_(e) ? 65533 : e >= 128 && e <= 159 && D_[e - 128] || e;
}
const __ = ["Q=¨`p0AEligMPacutebrevecircyfrgravelphamacrndogonpfpplyFunctionringscrsigntildeumlBackslashrvwedcyecausernoullistafropfrevescrumpeqCHcyOPYacutepitalDifferentialDyleyscaronedilirconintdotedillanterDotfrhiircleDotMinusPlusTimeslockwiseContourIntegralseCurlyDoubleQuoteQuoteolonengruentinttourIntegralpfroductunterClockwiseContourIntegralrossscrupCapDDotrahdJcyScyZcyaggerrrshvcaronyeltafriacriticalAcuteDotubleAcuteGraveTildemondfferentialDopftDotEqualubleContourIntegralDotwnArrowLeftArrowRightArrowTeeongLeftArrowRightArrowRightArrowRightArrowTeeUpArrowDownArrowVerticalBarwnArrowBarUpArrowBreveLeftRightVectorTeeVectorVectorBarRightTeeVectorVectorBarTeeArrowarrowscrtrokENGTHacutecaronircydotfrgravelementmacrptySmallSquareVerySmallSquareogonpfpsilonqualTildeilibriumscrimtaumlxistsponentialEFcyfrilledSmallSquareVerySmallSquareopfrAlluriertrfscrGJcyTammadbrevecedilircydotfrgopfreaterEqualLessFullEqualGreaterLessSlantEqualTildescrtHARDcyacektcircfrilbertSpaceopfrizontalLinescrtrokumpDownHumpEqualIEcyJligOcyacutecircydotfrgravemacrginaryIpliesntegralrsectionvisibleCommaTimesogonpftascrtildeukcymlJcircyfropfscrercyukcyKHcyJcyappacedilyfropfscrLJcyTacutembdangplacetrfrrcaronedilyeftAngleBracketrrowBarRightArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorRightArrowVectorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowrightarrowssEqualGreaterFullEqualGreaterLessSlantEqualTildefrleftarrowmidotongLeftArrowRightArrowRightArrowleftarrowrightarrowrightarrowpfwerLeftArrowRightArrowscrhtroktMapcyediumSpacellintrffrinusPlusopfscruNJcyacutecaronedilyegativeMediumSpaceThickSpacenSpaceVeryThinSpacestedGreaterGreaterLessLesswLinefroBreaknBreakingSpacepftCongruentupCapDoubleVerticalBarElementqualTildexistsGreaterEqualFullEqualGreaterLessSlantEqualTildeHumpDownHumpEqualLeftTriangleBarEqualssEqualGreaterLessSlantEqualTildeNestedGreaterGreaterLessLessPrecedesEqualSlantEqualReverseElementightTriangleBarEqualSquareSubsetEqualpersetEqualubsetEqualcceedsEqualSlantEqualTildepersetEqualTildeEqualFullEqualTildeVerticalBarscrtildeuOEligacutecircydblacfrgravemacregaicronopfpenCurlyDoubleQuoteQuoterscrlashtildemesumlverBarraceketParenthesisPartialDcyfrhiilusMinusoincareplanepfrecedesEqualSlantEqualTildeimeoductportionalscriQUOTfropfscrRBarrEGacutengrrtlcaronedilyeverseElementquilibriumUpEquilibriumfrhoightAngleBracketrrowBarLeftArrowCeilingDoubleBracketwnTeeVectorVectorBarFloorTeeArrowVectorriangleBarEqualUpDownVectorTeeVectorVectorBarVectorBararrowopfundImpliesrightarrowscrhuleDelayedSHCHcycyOFTcyacutecaronedilircyfrhortDownArrowLeftArrowRightArrowUpArrowigmamallCircleopfqrtuareIntersectionSubsetEqualpersetEqualUnionscrtarubsetEqualcceedsEqualSlantEqualTildehThatmpersetEqualsetTHORNRADESHcycyabucaronedilyfrhereforetaickSpacenSpaceildeEqualFullEqualTildeopfripleDotscrtrokUacuterrocirbrcyevecircydblacfrgravemacrnderBarraceketParenthesisionPlusogonpfpArrowBarDownArrowDownArrowEquilibriumTeeArrowarrowdownarrowperLeftArrowRightArrowsilonringscrtildeumlVDashbarcydashleerbarticalBarLineSeparatorTildeyThinSpacefropfscrvdashWcircedgefropfscrXfriopfscrYAcyIcyUcyacutecircyfropfscrumlZHcyacutecaronydoteroWidthSpacetafropfscraacutebrevecEdircuteyeligfrgravelefsymphphamacrlgpndanddslopevgelemsdaabcdefghrtvbdsphtzarrogonpfpEacireidosproxeqringscrtympeqtildeumlwconintintbNotackcongepsilonprimesimeqrveewedgebrktbrkcongydquoecausemptyvpsirnoutahweenfrigcapircupodotplustimessqcuptartriangledownupuplusveewedgekarowlacklozengesquaretriangledownleftrightnkk12434ocknequivotopfttomwtiexDLRlrHDUduULRlrVHLRhlrboxdLRlrhDUduminusplustimesuLRlrvHLRhlrprimerevevbarscremiimeolbhsubulletmpEeqcacutepandbrcupcapupdotsretoncapsronedilircupssmdotedilmptyvnterdotfrhcyeckmarkiirEceqlearrowleftrightdRSastcircdashefnintmidscirlubsuitoloneqmmatpfnlementxesngdotintpfrodysrrarrossscrubepetdotudarrlreprsclarrppbrcapcapupdotorsrarrmlyeqprecsuccveewedgerenvearrowleftrightveewedwconintintylctydArrHaraggerlethrrshvbkarowlaccaronydaggerrrotseqegltamptyvfishtrharlriamondsuitsegammasinvideontimesonxjcylcornropollarpfteqdotminusplussquareublebarwedgewnarrowdownarrowsharpoonleftrightrbkarowcornropscryoltroktdotrifuarrharwanglezcyigrarreDDototacutestercaronircolonydotefDotrgravesdotlinterslsdotmacrptysetvsp134ngspogonpfparsllussilonvqcircolonsimlantgtrlessualsestivDDvparslrDotarrscrdotimtahumlroxclistpectationonentialefallingdotseqcyemalefiligligligriligjliglatligtnsnofopfrallkvpartintrac123456823534584556878slownscrgElacutemmadpbrevecircydotelqqslantsccdotollesfrggimeljcylEajnEapproxeqqsimopfravescrimeltccirdotlParquestrapproxrrdoteqlessqlesslesssimvertneqqnEhArrairsplfmiltrdcyrcirwbarcirceartsuitlliprconfrksearowwarowoarrmthtokleftarrowrightarrowpfrbarscrlashtrokybullpheniacutecircyecyxclffrgraveiiintntnfinotajligmacrgelinepartthofpedncarefintieodottcalegersrcallarhkprodocygonpftaprodquestscrinEdotsvvtildeukcymljcircyfrmathopfscrercyukcykappavcedilyfrgreenhcyjcyopfscrlAarrrrtailBarrEgHaracuteemptyvgranmbdangdlepquorrbfsfshklpplsimtltailesbarrbrkracekkeslducaronedililubydcaquorrdharusharsheftarrowtailharpoondownupleftarrowsrightarrowsharpoonssquigarrowthreetimesgqqslantsccdotorgessapproxdoteqgtrqgtrgtrsimfishtloorrgEhardulblkjcylarrcornerhardtrimidotoustachenEapproxeqqsimoangrrbrkngleftarrowrightarrowmapstorightarrowoparrowleftrightparflustimeswastbarzengefparltrarrcornerhardmtrisaquocrhimegqbuortroktccirdothreeimeslarrquestrPariefurdsharuharvertneqqnEmDDotacrletesepstodownleftuprkercommaydasheasuredanglefrhoicrodastcirdotnusbdulcpdrnplusodelspfpscrtposultimapmapnGgtvLeftarrowrightarrowltvRightarrowVDashdashablacutengpEidosproxturalsbspumpecapronedilongdotupydasheArrarhkrowdotquivsearimxistsfrgEeqqslantssimtrhArrarrparisdvjcylArrEarrdreftarrowrightarrowqqslantsssimtriemidopftinEdotvabcnivabcparallelsltolintrcueeceqrArrarrcwightarrowtriesccueerhortmidparallelimeqmidparqsubepeubEeseteqqcceqpEeseteqqtglildelgrianglelefteqrightequmerospvDashHarrapdashgetinfinlArretrierArrtriesimwArrarhkrownearoSacutestcircydashblacivotsoldeligfcirrgonravethbarmintlarrcirrossinetmacregaicrondnusopfparerplusrarrderoffmigoforslopevscrlasholtildemesasumlvbarparallelsimltcyercntiodmilptenkfrhivmmatoneitchforkvlanckhkvusacirbcirdouemnsimtwomointintpfundrEapcueecapproxcurlyeqeqnapproxeqqsimsimimesnEapsimodfalarlinesurfptosimurelscriuncspqfrintopfprimescruaternionsintesteqotrAarrrrtailBarrHaraceutedicemptyvngdelequorrapbfscfshklpplsimtlwtailionalsbarrbrkracekkeslducaronedililubydcaldharquorshealinepartsctgfishtloorrhardulovightarrowtailharpoondownupleftarrowsharpoonsrightarrowssquigarrowthreetimesngsingdotseqlarrharmmoustachenmidoangrrbrkparflustimespargtpolintrarrsaquocrhqbuorthreeimesriefltriuluharxsacutebquocEaproncueedilircnEapsimpolintsimydotbeeArrarhkrowctmiswartminusnxtfrownharpchcyyortmidparallelyigmafvmdoteqgElEneplusrarrlarrmallsetminusshpeparslidletesoftcylbarpfpadesuitrqcapsupssubeseteqpesetequareffrarrscretmnmiletarftarfraightepsilonphinsubEdotedotmultnEeplusrarrseteqqneqqimubpccapproxcurlyeqeqnapproxeqqsimsimmngp123EdotsubedothsolublarrmultnEeplusseteqqneqqimubpwArrarhkrownwarzligtargetubrkcaronedilydotelrecfrhere4foretasymvickapproxsimnspkapsimornildemesbardntoeapbotcirforksaprimeradeiangledownlefteqqrighteqdoteminusplussbtimepeziumscryhcytrokwixtoheadleftarrowrightarrowuArrHaracuterrbrcyevecircydarrblacharfishtrgraveharlrblklcornerroptrimacrlogonpfparrowdownarrowharpoonleftrightlussihlonuparrowsrcornerropingtriscrtdotilderifuarrmlwanglevArrBarvDashangrtrepsilonkappanothingphiiroptorhosigmaubsetneqqpsetneqqthetariangleleftrightcydasheebareqlliprbartfrltrinsubpopfproprtriscrubnEepnEezigzagwcircedbargeqierpfropfpreathscrxcapircupdtrifrhArrarrilArrarrmapnisodotpflustimerArrarrscrqcupuplustriveewedgeyacuteycircyenfricyopfscrucymlzacutecaronydoteetrftafrhcyigrarropfscrwjnjC(D%D($(D'%$$ED($'$'$%$'%E$/D'$F%'D(D&#,%%&&$%$)%+%%$E$F$'$&$(#'D&$(%$&4%($(E'%&%($&$)%*$%$%$+)()')($:&5-($'($%*&&&/%%&)%@$'$F$%&&#%%)$&$&$&$(%%%&$(%$$%&%$E$2.&0,.(.(&'%.$F%$&&&(%6)&+*),---&*/1---)-.&)*+,).%*,&,*'('2+,+)1&'1,)2&'&*('($F%'#&D%D($(E&%$$&$ED($)$'%1(2$'%E$)$'((&+$&%%$%D&$(%-#&$E$3)2$F%'%+$&#'D$$'($$($(%&%$$&$E$$$F$./'*,***'*-*($F$$#)$'%$$'$%$.$&%/$&%'$.'(#'$'$&D(D'%$$&$%D($$%&&*%($%&('+%/,($'%E%%$&$($'E%#(%$$E$F$F%'$'#'$&$'$(%$$E$F$F#'D$$(%'%%%+%%$(%'%$$2(',&,-'*'0).+)1&'('-,)'&*(*)(*/&/('/),))/&')-&'('-%1','*'''-'($E$$%+$($/+-'-',+-'-%E%/(-$&%$%'$$#&$%$-%*$E$+$F$&$$#'$($(%'%$$5+-.)+0%5)+%($E$)%1%%%$&,'(&4&*''+H'(&*-(-L-J-'-M-(&O*H&/2F2((%*(***G*M*(&W,K&+.H.-&1'/3F3(&O2(.I4('H,(().H.-.H(I.(&(+(+,+(&.$FD($$#(D(D'%$$($ED($'%&%($F$6,($$$FE'D(&&D&$)('+&'.#+$%$E$%$$$+$/%%$$%)+(+-+(%&%(&*-%$F%$C'$E$&$F#(D%$(%%%%'%$(%'%$$$%/+-*0$%$%$3)'-&-,(*(0*.,)2&(((&+(+))*0&0((/*,*)0&().&(($&%-$-$&%$$-#)%%$($($$%'%'%&%$$E$0(,(-(*$'$-$F$&%')/))/(+)1()($F$&$%&&)(%)+(+-+(&(%$%$&(+(&&C($'$'%%$%%$$(%'%$$E$+&%%K&)$'(((,(($F$+$F%'C)%%''$'&&D'%$$($ED($'$*)',&(.%&('$'%E$)*&*,%,%.%&((%(%,%/(-%%'&$'$F$(D&#($&$%$'($$%%'&$'*+'+,+(&-$E$F$F$(#($'$E$F$F#F$$$F$F#'$&$&D($'%$$E$F$F$&#'$($(%$$&$0%%$%$&$FC)$($$%D%$E&E&%$D'$$%DD($)&%%&$'&%E$$%&&&$&(&$%$&$&%&&)%*$*$*$*$*$*$*$&%(%*$&&'$&'$'%E$$%$%'%$%%%%%')%D'$F%$%&(%D(D&$*%&#'$*'*'('&*%%'&&)%$&''$'%$$'$()$%(%&%'%%&$&'$E$('&'%&''''(&('&&/.%&(&&&($($.()(+0'0'0(&%%&'$&%%&$E&G%%$F%$&&%'%&'$'$'$&$'$'$'$'$&%'$'$'$&$'$'$'$'$'$'$&&&%'$'$'$&$'$'$'$'$&(&'&(&%'$'$'$&$'$'$'$'$'$'$$($'E'$F%&%%'$%%'$''$&'%%%'$'$($#)%$&&&(&&'%&&&D%&&%$'&&E'%&%&(%$&D'%(E%'($E$&%&('%$$%&$&$'%'..()%*$*&*'*'&$&(&&&'$'(&$'($)$%&($&$'%'))&%%'&&&%E&&F$'%$'%&$F%%'$&$'$$'$))$%&&%%')$%$&(&&'%&&&%&D%')$&+*'(&((F&&.-(%&%&$*%&$(#'$&$(%'%%%%'$$)%&$(%$$$%(&%%(D%%&%($(%D$''$$&'&*''$%$%(%&%$F&)*&&$&$(&&$(%E%$&%(&&(&'&)%/%*'-'..($*%'&&$F&$%%%'$'%%'$$'%&$)$&%)#(%%D(%'$(%%G$%'%$$&$$$'%D$$E'%$&&$$%)%$%$&&$'%&(&($%%'%($$%%%$'%E$&'%%&%%'&'$$(&'%&&**'%'&&&%(%%)$'%&$&%&%%$%E$D&%%$&%&%,&,#0$%$($(%&&&%D$'$G$&%&%&$&$F%'&$'$$*D(($H$($($($'%($G%($($'%'%($'%&%%&$F#%%$$(%&($%$$($'%$$&$$%$%$&$&(%$&%&&)$*$&D'%$E$$%$$'$&$$%$%$%$$%%%''%$&$'$%&$F$'$&%%'$'$D$%%&%%&%'%(%*'%&&&)((&'&&$K%E#'$(%%%'%'&$'&'$$&$'$()&%'%'$E$*&($'%'%.'-%E%'$F%'%'$(%'C)$$E&%$$&E&$%%DD($$%'&%%'%&$'$'&%''''&%%%%&$$%'%&(&%'%$&&&(''&(&'$&%&%E%%$'D($F%%'$'&'$($'$$$%'$'E%#(%$$E$'$F$F%'$'#(($$(%$$E$($&$&$F$F#(%%%'$'$$%$$&$(%)%'%'%%'$'%%$E&%%'$(%'%'%'%'%'&'%%$&&&$'D$'%&%'($&%'&)$$(%'&%%%%$$&%&($%(&(%%$$%*,''..%'-'-1$,+,-'-%$%$&$&(%$&%&&)$*$&D'%&*'&'()''&'&$(%'%D$$%$$''$($%&$&$$%&%)%'%&$(%')'$%%%''%$&$'$%&$'&%%&%.+-')'-%.,(%&&D&&%(%'&&%$&'&$$&'%$'%)%&($%$%&$(%E%$%%'$'$%%&%($%'D$%%&%%&%'%'%'%(%'&$'$'$$*&'$K%E#(D&%%&$'&%$&&)')')%%'$(%$$'$/$E$%D'%$&&&&F&%&($($)$$&%%$($(%E$$$F%'$$%)%&#F%D&D$,(-%D%D&D$-$(%'$'%'%E%$&D&E&%&'%&(%*$D&%F(D$&&&%'%&(F%%%$$'$$%&%''$(%%F%'%'&E%')$$E$E%$&$'D'H&D%&%$&$$'%&%&$$%$&$%$$&$'%D%&%%%$&*(-&$'D'H&D'$%&%$&%($$&$FE$&%(D(F(%)$)$&%(%)$)$$&'('E'D%(%$&&&D'$(E$'%&(D(D%,%&($$%&&&D&D%*)+%%'$($%&%&%((%%%'D'$'F*%,D&%(E&$'D'$'F*%,D$&E'%%%.0%,(1%$$%$&&&%$(%'%E%'%E&D%(%'&D&D'F%'&G%F$'%''$(%%'#%D(%%$&G$%$$'%'%%%%%'$'$'%D$&E'%$$'%$$&$'%&&'%&%$$'%&%(&$&&$F$&%&%&$$%&%$&%(%F$F$%'%%%(%$$&E'%%D(&&)%D&$'#&F$''&&'$&$$%$(&&&&&$&'$E$%&$%'%&$$%*%$$()$'%%%'''$'&'%($'$G%'&'&$$$*%EE&$$%$%%%&%$&$')'*'%'*(&(&'&%&($%%&%&&%%&(''''&$'%%&%'$F%$$(#F$&$F$($F$-'&%&(%E%#(%%%'$'$&$F&&%&%)%%'$'$'%E&%%'%'$(%'$'%'%'%'%'&'%'$%'&%('$'%&%'($&%'&)$$(%'&%%%%$$&%(%&($%%$&'&'''$%%E$$(%'%D$''$($%$&$$,-'(./%(-,+(.(-(-%%%-$'%&%$$()'$'$'&%%&%&&D&&%($&'%%)$'$(%E%$%%&%($$(%'%%'$'$''$)$$#)$'$$%$%%&&%&%$&&%&%%&%&&%)%&%$$&'$'$$'%''$(%E%%%%'%)'$%%$E&&$'%'&$%)(+E$$'($($%$&&&$'$&$'$&$'$&%&'&'$'$/&&%)%%&%%$&$'D$(%$&$'%%E$()&&$$'(D&%(D%&($(&+%'$($(&+%%$&&($&$$'$F%'%'%'$&'$%0+&&%$%&$&&&$'&&'&%'$&'&'&&)%+$)&,$'%'%($%%')'*'%'*(&(&'&%$%%%$F$F$F$&$&&'&&$'&&'(%&'&'&%'$&'&&)%+$)&,$'%'%($$'%''$(%%'D'#)%$$&$(%'%$$&$($E$(('&%(&($%,(&&&%&&&E&$'E&($)%($%%$&%$&&&&&D'&%%$($'%)+'+'/%+$+(0%&&&$&(&'&%&'%)$F&$%&%'$'%1*-#'$&D(%%$'&&D'%$$'%'%&$(%DD($''$%&$()%&&%&$'E$$'%E$)%,%.,(%&%%'$'&%+$()%&&%&%&$F$'%'%%'$$'E%$)#'$&'$$'$(%+&(&*&&'$'(&$'%&('K/D(J/D&('..($%$'$%&&&%%'%'&$$E$'$G'D$F$'$'$F%G(D&F(D$)#($(&%($%'$E$F$$$$%'$F#'%&%%$'$E$'%&$$$'%&$&$&$'%E&&%'$'%&$F%'$(%&$&$(C)&$$'%$D%$E$&$F$F$&E%#)$(%$$&$(%%$E$&$)$F$F$%%%0@0000H8H40H000047P00P@001000@0B0HP@:H9T8P000LB8d@800@I0<110000QQ8400P10030005940@410020000Q02000@0200000@P0101@8000440400000000808000000000@00000000P`0000000040400@0004<000000000008000030000000000P020T400020@0@00000000000000000000000000P0000000400400000400220080000100000000000000000P000000000000P000000@00402000000000@00000000000000000000040000000000000", "Æ&ÁĂÂА𝔄ÀΑĀ⩓Ą𝔸⁡Å𝒜≔ÃÄ∖⫧⌆Б∵ℬΒ𝔅𝔹˘ℬ≎Ч©Ć⋒ⅅℭČÇĈ∰Ċ¸·ℭΧ⊙⊖⊕⊗∲”’∷⩴≡∯∮ℂ∐∳⨯𝒞⋓≍ⅅ⤑ЂЅЏ‡↡⫤ĎД∇Δ𝔇´˙˝`˜⋄ⅆ𝔻¨⃜≐∯¨⇓⇐⇔⫤⟸⟺⟹⇒⊨⇑⇕∥↓⤓⇵̑⥐⥞↽⥖⥟⇁⥗⊤↧⇓𝒟ĐŊÐÉĚÊЭĖ𝔈È∈Ē◻▫Ę𝔼Ε⩵≂⇌ℰ⩳ΗË∃ⅇФ𝔉◼▪𝔽∀ℱℱЃ>ΓϜĞĢĜГĠ𝔊⋙𝔾≥⋛≧⪢≷⩾≳𝒢≫Ъˇ^Ĥℌℋℍ─ℋĦ≎≏ЕĲЁÍÎИİℑÌℑĪⅈ⇒∬∫⋂⁣⁢Į𝕀ΙℐĨІÏĴЙ𝔍𝕁𝒥ЈЄХЌΚĶК𝔎𝕂𝒦Љ<ĹΛ⟪ℒ↞ĽĻЛ⟨←⇤⇆⌈⟦⥡⇃⥙⌊↔⥎⊣↤⥚⊲⧏⊴⥑⥠↿⥘↼⥒⇐⇔⋚≦≶⪡⩽≲𝔏⋘⇚Ŀ⟵⟷⟶⟸⟺⟹𝕃↙↘ℒ↰Ł≪⤅М ℳ𝔐∓𝕄ℳΜЊŃŇŅН​​​​≫≪\n𝔑⁠\xA0ℕ⫬≢≭∦∉≠≂̸∄≯≱≧̸≫̸≹⩾̸≵≎̸≏̸⋪⧏̸⋬≮≰≸≪̸⩽̸≴⪢̸⪡̸⊀⪯̸⋠∌⋫⧐̸⋭⊏̸⋢⊐̸⋣⊂⃒⊈⊁⪰̸⋡≿̸⊃⃒⊉≁≄≇≉∤𝒩ÑΝŒÓÔОŐ𝔒ÒŌΩΟ𝕆“‘⩔𝒪ØÕ⨷Ö‾⏞⎴⏜∂П𝔓ΦΠ±ℌℙ⪻≺⪯≼≾″∏∷∝𝒫Ψ\"𝔔ℚ𝒬⤐®Ŕ⟫↠⤖ŘŖРℜ∋⇋⥯ℜΡ⟩→⇥⇄⌉⟧⥝⇂⥕⌋⊢↦⥛⊳⧐⊵⥏⥜↾⥔⇀⥓⇒ℝ⥰⇛ℛ↱⧴ЩШЬŚ⪼ŠŞŜС𝔖↓←→↑Σ∘𝕊√□⊓⊏⊑⊐⊒⊔𝒮⋆⋐⋐⊆≻⪰≽≿∋∑⋑⊃⊇⋑Þ™ЋЦ	ΤŤŢТ𝔗∴Θ   ∼≃≅≈𝕋⃛𝒯ŦÚ↟⥉ЎŬÛУŰ𝔘ÙŪ_⏟⎵⏝⋃⊎Ų𝕌↑⤒⇅↕⥮⊥↥⇑⇕↖↗ϒΥŮ𝒰ŨÜ⊫⫫В⊩⫦⋁‖‖∣|❘≀ 𝔙𝕍𝒱⊪Ŵ⋀𝔚𝕎𝒲𝔛Ξ𝕏𝒳ЯЇЮÝŶЫ𝔜𝕐𝒴ŸЖŹŽЗŻ​Ζℨℤ𝒵áă∾∾̳∿â´аæ⁡𝔞àℵℵαā⨿&∧⩕⩜⩘⩚∠⦤∠∡⦨⦩⦪⦫⦬⦭⦮⦯∟⊾⦝∢Å⍼ą𝕒≈⩰⩯≊≋'≈≊å𝒶*≈≍ãä∳⨑⫭≌϶‵∽⋍⊽⌅⌅⎵⎶≌б„∵∵⦰϶ℬβℶ≬𝔟⋂◯⋃⨀⨁⨂⨆★▽△⨄⋁⋀⤍⧫▪▴▾◂▸␣▒░▓█=⃥≡⃥⌐𝕓⊥⊥⋈╗╔╖╓═╦╩╤╧╝╚╜╙║╬╣╠╫╢╟⧉╕╒┐┌─╥╨┬┴⊟⊞⊠╛╘┘└│╪╡╞┼┤├‵˘¦𝒷⁏∽⋍\\⧅⟈••≎⪮≏≏ć∩⩄⩉⩋⩇⩀∩︀⁁ˇ⩍čçĉ⩌⩐ċ¸⦲¢·𝔠ч✓✓χ○⧃ˆ≗↺↻®Ⓢ⊛⊚⊝≗⨐⫯⧂♣♣:≔≔,@∁∘∁ℂ≅⩭∮𝕔∐©℗↵✗𝒸⫏⫑⫐⫒⋯⤸⤵⋞⋟↶⤽∪⩈⩆⩊⊍⩅∪︀↷⤼⋞⋟⋎⋏¤↶↷⋎⋏∲∱⌭⇓⥥†ℸ↓‐⊣⤏˝ďдⅆ‡⇊⩷°δ⦱⥿𝔡⇃⇂⋄⋄♦♦¨ϝ⋲÷÷⋇⋇ђ⌞⌍$𝕕˙≐≑∸∔⊡⌆↓⇊⇃⇂⤐⌟⌌𝒹ѕ⧶đ⋱▿▾⇵⥯⦦џ⟿⩷≑é⩮ě≖ê≕эėⅇ≒𝔢⪚è⪖⪘⪙⏧ℓ⪕⪗ē∅∅∅   ŋ ę𝕖⋕⧣⩱εεϵ≖≕≂⪖⪕=≟≡⩸⧥≓⥱ℯ≐≂ηðë€!∃ℰⅇ≒ф♀ﬃﬀﬄ𝔣ﬁfj♭ﬂ▱ƒ𝕗∀⋔⫙⨍½⅓¼⅕⅙⅛⅔⅖¾⅗⅜⅘⅚⅝⅞⁄⌢𝒻≧⪌ǵγϝ⪆ğĝгġ≥⋛≥≧⩾⩾⪩⪀⪂⪄⋛︀⪔𝔤≫⋙ℷѓ≷⪒⪥⪤≩⪊⪊⪈⪈≩⋧𝕘`ℊ≳⪎⪐>⪧⩺⋗⦕⩼⪆⥸⋗⋛⪌≷≳≩︀≩︀⇔ ½ℋъ↔⥈↭ℏĥ♥♥…⊹𝔥⤥⤦⇿∻↩↪𝕙―𝒽ℏħ⁃‐í⁣îие¡⇔𝔦ìⅈ⨌∭⧜℩ĳīℑℐℑı⊷Ƶ∈℅∞⧝ı∫⊺ℤ⊺⨗⨼ёį𝕚ι⨼¿𝒾∈⋹⋵⋴⋳∈⁢ĩіïĵй𝔧ȷ𝕛𝒿јєκϰķк𝔨ĸхќ𝕜𝓀⇚⇐⤛⤎≦⪋⥢ĺ⦴ℒλ⟨⦑⟨⪅«←⇤⤟⤝↩↫⤹⥳↢⪫⤙⪭⪭︀⤌❲{[⦋⦏⦍ľļ⌈{л⤶“„⥧⥋↲≤←↢↽↼⇇↔⇆⇋↭⋋⋚≤≦⩽⩽⪨⩿⪁⪃⋚︀⪓⪅⋖⋚⪋≶≲⥼⌊𝔩≶⪑↽↼⥪▄љ≪⇇⌞⥫◺ŀ⎰⎰≨⪉⪉⪇⪇≨⋦⟬⇽⟦⟵⟷⟼⟶↫↬⦅𝕝⨭⨴∗_◊◊⧫(⦓⇆⌟⇋⥭‎⊿‹𝓁↰≲⪍⪏[‘‚ł<⪦⩹⋖⋋⋉⥶⩻⦖◃⊴◂⥊⥦≨︀≨︀∺¯♂✠✠↦↦↧↤↥▮⨩м—∡𝔪℧µ∣*⫰·−⊟∸⨪⫛…∓⊧𝕞∓𝓂∾μ⊸⊸⋙̸≫⃒≫̸⇍⇎⋘̸≪⃒≪̸⇏⊯⊮∇ń∠⃒≉⩰̸≋̸ŉ≉♮♮ℕ\xA0≎̸≏̸⩃ňņ≇⩭̸⩂н–≠⇗⤤↗↗≐̸≢⤨≂̸∄∄𝔫≧̸≱≱≧̸⩾̸⩾̸≵≯≯⇎↮⫲∋⋼⋺∋њ⇍≦̸↚‥≰↚↮≰≦̸⩽̸⩽̸≮≴≮⋪⋬∤𝕟¬∉⋹̸⋵̸∉⋷⋶∌∌⋾⋽∦∦⫽⃥∂̸⨔⊀⋠⪯̸⊀⪯̸⇏↛⤳̸↝̸↛⋫⋭⊁⋡⪰̸𝓃∤∦≁≄≄∤∦⋢⋣⊄⫅̸⊈⊂⃒⊈⫅̸⊁⪰̸⊅⫆̸⊉⊃⃒⊉⫆̸≹ñ≸⋪⋬⋫⋭ν#№ ⊭⤄≍⃒⊬≥⃒>⃒⧞⤂≤⃒<⃒⊴⃒⤃⊵⃒∼⃒⇖⤣↖↖⤧Ⓢó⊛⊚ôо⊝ő⨸⊙⦼œ⦿𝔬˛ò⧁⦵Ω∮↺⦾⦻‾⧀ōωο⦶⊖𝕠⦷⦹⊕∨↻⩝ℴℴªº⊶⩖⩗⩛ℴø⊘õ⊗⨶ö⌽∥¶∥⫳⫽∂п%.‰⊥‱𝔭φϕℳ☎π⋔ϖℏℎℏ+⨣⊞⨢∔⨥⩲±⨦⨧±⨕𝕡£≺⪳⪷≼⪯≺⪷≼⪯⪹⪵⋨≾′ℙ⪵⪹⋨∏⌮⌒⌓∝∝≾⊰𝓅ψ 𝔮⨌𝕢⁗𝓆ℍ⨖?≟\"⇛⇒⤜⤏⥤∽̱ŕ√⦳⟩⦒⦥⟩»→⥵⇥⤠⤳⤞↪↬⥅⥴↣↝⤚∶ℚ⤍❳}]⦌⦎⦐řŗ⌉}р⤷⥩””↳ℜℛℜℝ▭®⥽⌋𝔯⇁⇀⥬ρϱ→↣⇁⇀⇄⇌⇉↝⋌˚≓⇄⇌‏⎱⎱⫮⟭⇾⟧⦆𝕣⨮⨵)⦔⨒⇉›𝓇↱]’’⋌⋊▹⊵▸⧎⥨℞ś‚≻⪴⪸š≽⪰şŝ⪶⪺⋩⨓≿с⋅⊡⩦⇘⤥↘↘§;⤩∖∖✶𝔰⌢♯щш∣∥­σςς∼⩪≃≃⪞⪠⪝⪟≆⨤⥲←∖⨳⧤∣⌣⪪⪬⪬︀ь/⧄⌿𝕤♠♠∥⊓⊓︀⊔⊔︀⊏⊑⊏⊑⊐⊒⊐⊒□□▪▪→𝓈∖⌣⋆☆★ϵϕ¯⊂⫅⪽⊆⫃⫁⫋⊊⪿⥹⊂⊆⫅⊊⫋⫇⫕⫓≻⪸≽⪰⪺⪶⋩≿∑♪⊃¹²³⫆⪾⫘⊇⫄⟉⫗⥻⫂⫌⊋⫀⊃⊇⫆⊋⫌⫈⫔⫖⇙⤦↙↙⤪ß⌖τ⎴ťţт⃛⌕𝔱∴∴θϑϑ≈∼ ≈∼þ˜×⊠⨱⨰∭⤨⊤⌶⫱𝕥⫚⤩‴™▵▿◃⊴≜▹⊵◬≜⨺⨹⧍⨻⏢𝓉цћŧ≬↞↠⇑⥣ú↑ўŭûу⇅ű⥮⥾𝔲ù↿↾▀⌜⌜⌏◸ū¨ų𝕦↑↕↿↾⊎υϒυ⇈⌝⌝⌎ů◹𝓊⋰ũ▵▴⇈ü⦧⇕⫨⫩⊨⦜ϵϰ∅ϕϖ∝↕ϱς⊊︀⫋︀⊋︀⫌︀ϑ⊲⊳в⊢∨⊻≚⋮||𝔳⊲⊂⃒⊃⃒𝕧∝⊳𝓋⫋︀⊊︀⫌︀⊋︀⦚ŵ⩟∧≙℘𝔴𝕨℘≀≀𝓌⋂◯⋃▽𝔵⟺⟷ξ⟸⟵⟼⋻⨀𝕩⨁⨂⟹⟶𝓍⨆⨄△⋁⋀ýяŷы¥𝔶ї𝕪𝓎юÿźžзżℨζ𝔷ж⇝𝕫𝓏‍‌"];
const Ws = 0x9e3779b1, Vs = 0x85ebca6b, N_ = 1024, Gs = (() => {
	const e = /* @__PURE__ */ new Uint8Array(128);
	for (let t = 48; t <= 57; t++) e[t] = t - 47;
	for (let t = 65; t <= 90; t++) e[t] = t - 54;
	for (let t = 97; t <= 122; t++) e[t] = t - 60;
	return e;
})();
function I_(e, t, n) {
	return e.charCodeAt(t) << 25 | e.charCodeAt(t + 1) << 18 | e.charCodeAt(t + n - 2) << 11 | Gs[e.charCodeAt(t + n - 1)] << 5 | n;
}
function Kr(e, t) {
	return (e * 3 << 3 ^ t) & 1023;
}
function b_(e, t) {
	return (Math.imul(e, Ws) >>> 16) * t >>> 16;
}
function S_(e, t) {
	return (Math.imul(e, Vs) >>> 16) * t >>> 16;
}
function F_(e) {
	const [t, n] = e, r = t.charCodeAt(0) - 48 << 6 | t.charCodeAt(1) - 48, i = t.charCodeAt(2) - 48 << 6 | t.charCodeAt(3) - 48, s = t.charCodeAt(4) - 48 << 6 | t.charCodeAt(5) - 48, a = 6 + i, o = a + 2 * r, l = 2 * s, h = new Int32Array(l), E = new Uint16Array(l), f = new Uint16Array(l), m = new Uint32Array(N_), d = /* @__PURE__ */ new Map(), D = [];
	let S = "", y = 6, N = 0;
	for (let F = 0; F < r; F++) {
		const B = t.charCodeAt(a + 2 * F) - 35, M = t.charCodeAt(a + 2 * F + 1) - 35, U = B & 31, P = U + (M & 31), X = (M >> 5) + 1;
		S = S.slice(0, U) + t.slice(y, y + P - U), y += P - U;
		const J = I_(S, 0, P);
		let H = 2 * ((t.charCodeAt(o + Math.floor(F / 6)) - 48 & 1 << F % 6) === 0 ? b_ : S_)(J, s);
		if (h[H] !== 0 && (H += 1), h[H] = J, P > 4) {
			const W = S.slice(2, P - 2), K = d.get(W);
			if (K === void 0) {
				d.set(W, D.length), E[H] = D.length;
				for (let j = 0; j < W.length; j += 2) D.push(W.charCodeAt(j) | W.charCodeAt(j + 1) << 16);
			} else E[H] = K;
		}
		const L = Kr(S.charCodeAt(0), S.charCodeAt(1));
		m[L] |= P <= 16 ? 1 << P - 2 : 32768, B & 32 && (m[L] |= 1 << P - 2 + 16), f[H] = N << 2 | X - 1 | (B & 32) >> 4, N += X;
	}
	return {
		keys: h,
		buckets: s,
		slotMidOff: E,
		slotValue: f,
		values: n,
		lengthBits: m,
		middles: new Uint32Array(D)
	};
}
const y_ = 35, vn = 59, L_ = 61, Br = 48, Ic = 97, O_ = 120, k_ = 65, bc = 32;
function R_(e) {
	return e - Br >>> 0 <= 9;
}
function Sc(e) {
	return R_(e) || (e | bc) - Ic >>> 0 <= 25;
}
function fs(e) {
	return e === L_ || Sc(e);
}
var Re;
(function(e) {
	e[e.Legacy = 0] = "Legacy", e[e.Strict = 1] = "Strict", e[e.Attribute = 2] = "Attribute";
})(Re || (Re = {}));
const Gt = F_(__), Pr = Gt.keys, wr = Gt.buckets, Fc = Gt.slotMidOff, Qs = Gt.lengthBits, xr = Gt.middles, Ks = Gt.slotValue, Ro = Gt.values;
function Xs(e, t, n) {
	const r = e.charCodeAt(t), i = e.charCodeAt(t + 1), s = e.charCodeAt(t + n - 2), a = e.charCodeAt(t + n - 1);
	if ((r | i | s | a) > 127) return -1;
	const o = r << 25 | i << 18 | s << 11 | Gs[a] << 5 | n;
	let l = 2 * ((Math.imul(o, Ws) >>> 16) * wr >>> 16);
	for (let h = 0;; h++) {
		if (Pr[l] === o && (n <= 4 || Bo(l, e, t, n))) return l;
		if (Pr[l + 1] === o && (n <= 4 || Bo(l + 1, e, t, n))) return l + 1;
		if (h === 1) return -1;
		l = 2 * ((Math.imul(o, Vs) >>> 16) * wr >>> 16);
	}
}
function Bo(e, t, n, r) {
	let i = Fc[e], s = n + 2;
	const a = n + r - 2;
	for (; s + 1 < a;) {
		if ((t.charCodeAt(s) | t.charCodeAt(s + 1) << 16) !== xr[i++]) return !1;
		s += 2;
	}
	return s === a || t.charCodeAt(s) === (xr[i] & 65535);
}
const B_ = (() => {
	const e = (/* @__PURE__ */ new Uint8Array(128)).fill(255);
	for (let t = 0; t < 10; t++) e[Br + t] = t;
	for (let t = 0; t < 6; t++) e[k_ + t] = t + 10, e[Ic + t] = t + 10;
	return e;
})();
function yc(e, t, n) {
	let r = Qs[Kr(e.charCodeAt(t), e.charCodeAt(t + 1))] >>> 16 & 31;
	for (; r !== 0;) {
		const i = 31 - Math.clz32(r);
		if (r ^= 1 << i, i + 2 > n) continue;
		const s = Xs(e, t, i + 2);
		if (s >= 0 && (Ks[s] & 2) !== 0) return s << 3 | i + 2;
	}
	return -1;
}
function P_(e, t, n) {
	const r = e.slice(t, t + 32).indexOf(";");
	if (r - 2 >>> 0 <= 29) {
		const i = Xs(e, t, r);
		if (i >= 0) return i << 6 | r + 1;
	}
	if (n !== Re.Strict) {
		const i = yc(e, t, Math.min(31, e.length - t));
		if (i >= 0) {
			const s = i & 7;
			if (n !== Re.Attribute || t + s >= e.length || !fs(e.charCodeAt(t + s))) return i >> 3 << 6 | s;
		}
	}
	return -1;
}
const Ii = 0, bi = 1, Si = 2, Fi = 3, Po = 4;
var w_ = class {
	emitCodePoint;
	errors;
	state = Ii;
	consumed = 1;
	result = 0;
	decodeMode = Re.Strict;
	replaceNumericCodePoint = C_;
	constructor(e, t) {
		this.emitCodePoint = e, this.errors = t;
	}
	stateNumericStart(e, t) {
		return t >= e.length ? -1 : (e.charCodeAt(t) | bc) === O_ ? (this.state = Fi, this.consumed += 1, this.stateNumericHex(e, t + 1)) : (this.state = Si, this.stateNumericDecimal(e, t));
	}
	stateNumericHex(e, t) {
		const n = e.length;
		let { result: r, consumed: i } = this, s = t;
		for (; s < n;) {
			const a = e.charCodeAt(s), o = B_[a];
			if (o <= 15) r = r * 16 + o;
			else return this.result = r, this.consumed = i, this.emitNumericEntity(a, 3);
			i += 1, s += 1;
		}
		return this.result = r, this.consumed = i, -1;
	}
	stateNumericDecimal(e, t) {
		const n = e.length;
		let { result: r, consumed: i } = this, s = t;
		for (; s < n;) {
			const a = e.charCodeAt(s) - Br;
			if (a >>> 0 > 9) return this.result = r, this.consumed = i, this.emitNumericEntity(a + Br, 2);
			r = r * 10 + a, i += 1, s += 1;
		}
		return this.result = r, this.consumed = i, -1;
	}
	emitNumericEntity(e, t) {
		if (this.consumed <= t) return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
		if (e === vn) this.consumed += 1;
		else if (this.decodeMode === Re.Strict) return 0;
		return this.emitCodePoint(this.replaceNumericCodePoint(this.result), this.consumed), this.errors && (e !== vn && this.errors.missingSemicolonAfterCharacterReference(), this.errors.validateNumericCharacterReference(this.result)), this.consumed;
	}
	startEntity(e) {
		this.decodeMode = e, this.state = Ii, this.result = 0, this.consumed = 1;
	}
	write(e, t) {
		switch (this.state) {
			case Ii: return e.charCodeAt(t) === y_ ? (this.state = bi, this.consumed += 1, this.stateNumericStart(e, t + 1)) : (this.state = Po, this.stateNamedEntity(e, t));
			case bi: return this.stateNumericStart(e, t);
			case Si: return this.stateNumericDecimal(e, t);
			case Fi: return this.stateNumericHex(e, t);
			default: return this.stateNamedEntity(e, t);
		}
	}
	end() {
		switch (this.state) {
			case Po: return this.endNamedEntity();
			case Si: return this.emitNumericEntity(0, 2);
			case Fi: return this.emitNumericEntity(0, 3);
			case bi: return this.errors?.absenceOfDigitsInNumericCharacterReference(this.consumed), 0;
			default: return 0;
		}
	}
}, x_ = class extends w_ {
	runLength = 0;
	nameBuffer = /* @__PURE__ */ new Uint8Array(32);
	emitSlot(e) {
		const t = Ks[e], n = t >> 2;
		this.emitCodePoint(Ro.charCodeAt(n), this.consumed), t & 1 && this.emitCodePoint(Ro.charCodeAt(n + 1), this.consumed);
	}
	startEntity(e) {
		super.startEntity(e), this.runLength = 0;
	}
	stateNamedEntity(e, t) {
		const n = e.length;
		if (this.runLength === 0 && t + 17 <= n) {
			const l = Kr(e.charCodeAt(t), e.charCodeAt(t + 1)), h = Qs[l];
			if ((h & 32768) !== 0 && t + 32 <= n) {
				const f = P_(e, t, this.decodeMode);
				if (f >= 0) {
					const m = f & 63;
					return this.consumed = m + 1, this.emitSlot(f >> 6), e.charCodeAt(t + m - 1) !== vn && this.errors?.missingSemicolonAfterCharacterReference(), this.consumed;
				}
				return 0;
			}
			let E = h & 32767;
			for (; E !== 0;) {
				const f = E & -E;
				E ^= f;
				const m = 33 - Math.clz32(f);
				if (e.charCodeAt(t + m) === vn) {
					const d = Xs(e, t, m);
					if (d >= 0) return this.consumed = m + 2, this.emitSlot(d), this.consumed;
				}
			}
			if ((h & 32768) === 0) {
				if (this.decodeMode !== Re.Strict) {
					const f = yc(e, t, 31);
					if (f >= 0) {
						const m = f & 7, d = e.charCodeAt(t + m);
						return this.decodeMode === Re.Attribute && fs(d) ? 0 : (this.consumed = m + 1, this.emitSlot(f >> 3), this.errors?.missingSemicolonAfterCharacterReference(), this.consumed);
					}
				}
				return 0;
			}
		}
		let r = t, { runLength: i } = this, s = -1;
		const a = Math.min(n, t + 32 - i);
		for (; r < a;) {
			const o = e.charCodeAt(r);
			if (!Sc(o)) {
				s = o;
				break;
			}
			this.nameBuffer[i++] = o, r++;
		}
		if (s < 0 && i < 32) return this.runLength = i, -1;
		if (s === vn && i - 2 >>> 0 <= 29) {
			const o = Lc(this.nameBuffer, i);
			if (o >= 0) return this.consumed = i + 2, this.emitSlot(o), this.consumed;
		}
		if (this.decodeMode !== Re.Strict && i >= 2) {
			const o = xo(this.nameBuffer, i);
			if (o >= 0) {
				const l = o & 7, h = l < i ? this.nameBuffer[l] : s;
				return this.decodeMode === Re.Attribute && fs(h) ? 0 : (this.consumed = l + 1, this.emitSlot(o >> 3), this.errors?.missingSemicolonAfterCharacterReference(), this.consumed);
			}
		}
		return 0;
	}
	endNamedEntity() {
		if (this.decodeMode === Re.Strict || this.runLength < 2) return 0;
		const e = xo(this.nameBuffer, this.runLength);
		return e < 0 || this.decodeMode === Re.Attribute && (e & 7) < this.runLength ? 0 : (this.consumed = (e & 7) + 1, this.emitSlot(e >> 3), this.errors?.missingSemicolonAfterCharacterReference(), this.consumed);
	}
};
function Lc(e, t) {
	const n = e[0] << 25 | e[1] << 18 | e[t - 2] << 11 | Gs[e[t - 1]] << 5 | t;
	let r = 2 * ((Math.imul(n, Ws) >>> 16) * wr >>> 16);
	for (let i = 0;; i++) {
		if (Pr[r] === n && (t <= 4 || wo(r, e, t))) return r;
		if (Pr[r + 1] === n && (t <= 4 || wo(r + 1, e, t))) return r + 1;
		if (i === 1) return -1;
		r = 2 * ((Math.imul(n, Vs) >>> 16) * wr >>> 16);
	}
}
function wo(e, t, n) {
	let r = Fc[e], i = 2;
	const s = n - 2;
	for (; i + 1 < s;) {
		if ((t[i] | t[i + 1] << 16) !== xr[r++]) return !1;
		i += 2;
	}
	return i === s || t[i] === (xr[r] & 65535);
}
function xo(e, t) {
	let n = Qs[Kr(e[0], e[1])] >>> 16 & 31;
	for (; n !== 0;) {
		const r = 31 - Math.clz32(n);
		if (n ^= 1 << r, r + 2 > t) continue;
		const i = Lc(e, r + 2);
		if (i >= 0 && (Ks[i] & 2) !== 0) return i << 3 | r + 2;
	}
	return -1;
}
var $;
(function(e) {
	e.HTML = "http://www.w3.org/1999/xhtml", e.MATHML = "http://www.w3.org/1998/Math/MathML", e.SVG = "http://www.w3.org/2000/svg", e.XLINK = "http://www.w3.org/1999/xlink", e.XML = "http://www.w3.org/XML/1998/namespace", e.XMLNS = "http://www.w3.org/2000/xmlns/";
})($ || ($ = {}));
var qt;
(function(e) {
	e.TYPE = "type", e.ACTION = "action", e.ENCODING = "encoding", e.PROMPT = "prompt", e.NAME = "name", e.COLOR = "color", e.FACE = "face", e.SIZE = "size";
})(qt || (qt = {}));
var Ke;
(function(e) {
	e.NO_QUIRKS = "no-quirks", e.QUIRKS = "quirks", e.LIMITED_QUIRKS = "limited-quirks";
})(Ke || (Ke = {}));
var R;
(function(e) {
	e.A = "a", e.ADDRESS = "address", e.ANNOTATION_XML = "annotation-xml", e.APPLET = "applet", e.AREA = "area", e.ARTICLE = "article", e.ASIDE = "aside", e.B = "b", e.BASE = "base", e.BASEFONT = "basefont", e.BGSOUND = "bgsound", e.BIG = "big", e.BLOCKQUOTE = "blockquote", e.BODY = "body", e.BR = "br", e.BUTTON = "button", e.CAPTION = "caption", e.CENTER = "center", e.CODE = "code", e.COL = "col", e.COLGROUP = "colgroup", e.DD = "dd", e.DESC = "desc", e.DETAILS = "details", e.DIALOG = "dialog", e.DIR = "dir", e.DIV = "div", e.DL = "dl", e.DT = "dt", e.EM = "em", e.EMBED = "embed", e.FIELDSET = "fieldset", e.FIGCAPTION = "figcaption", e.FIGURE = "figure", e.FONT = "font", e.FOOTER = "footer", e.FOREIGN_OBJECT = "foreignObject", e.FORM = "form", e.FRAME = "frame", e.FRAMESET = "frameset", e.H1 = "h1", e.H2 = "h2", e.H3 = "h3", e.H4 = "h4", e.H5 = "h5", e.H6 = "h6", e.HEAD = "head", e.HEADER = "header", e.HGROUP = "hgroup", e.HR = "hr", e.HTML = "html", e.I = "i", e.IMG = "img", e.IMAGE = "image", e.INPUT = "input", e.IFRAME = "iframe", e.KEYGEN = "keygen", e.LABEL = "label", e.LI = "li", e.LINK = "link", e.LISTING = "listing", e.MAIN = "main", e.MALIGNMARK = "malignmark", e.MARQUEE = "marquee", e.MATH = "math", e.MENU = "menu", e.META = "meta", e.MGLYPH = "mglyph", e.MI = "mi", e.MO = "mo", e.MN = "mn", e.MS = "ms", e.MTEXT = "mtext", e.NAV = "nav", e.NOBR = "nobr", e.NOFRAMES = "noframes", e.NOEMBED = "noembed", e.NOSCRIPT = "noscript", e.OBJECT = "object", e.OL = "ol", e.OPTGROUP = "optgroup", e.OPTION = "option", e.P = "p", e.PARAM = "param", e.PLAINTEXT = "plaintext", e.PRE = "pre", e.RB = "rb", e.RP = "rp", e.RT = "rt", e.RTC = "rtc", e.RUBY = "ruby", e.S = "s", e.SCRIPT = "script", e.SEARCH = "search", e.SECTION = "section", e.SELECT = "select", e.SOURCE = "source", e.SMALL = "small", e.SPAN = "span", e.STRIKE = "strike", e.STRONG = "strong", e.STYLE = "style", e.SUB = "sub", e.SUMMARY = "summary", e.SUP = "sup", e.TABLE = "table", e.TBODY = "tbody", e.TEMPLATE = "template", e.TEXTAREA = "textarea", e.TFOOT = "tfoot", e.TD = "td", e.TH = "th", e.THEAD = "thead", e.TITLE = "title", e.TR = "tr", e.TRACK = "track", e.TT = "tt", e.U = "u", e.UL = "ul", e.SVG = "svg", e.VAR = "var", e.WBR = "wbr", e.XMP = "xmp";
})(R || (R = {}));
var u;
(function(e) {
	e[e.UNKNOWN = 0] = "UNKNOWN", e[e.A = 1] = "A", e[e.ADDRESS = 2] = "ADDRESS", e[e.ANNOTATION_XML = 3] = "ANNOTATION_XML", e[e.APPLET = 4] = "APPLET", e[e.AREA = 5] = "AREA", e[e.ARTICLE = 6] = "ARTICLE", e[e.ASIDE = 7] = "ASIDE", e[e.B = 8] = "B", e[e.BASE = 9] = "BASE", e[e.BASEFONT = 10] = "BASEFONT", e[e.BGSOUND = 11] = "BGSOUND", e[e.BIG = 12] = "BIG", e[e.BLOCKQUOTE = 13] = "BLOCKQUOTE", e[e.BODY = 14] = "BODY", e[e.BR = 15] = "BR", e[e.BUTTON = 16] = "BUTTON", e[e.CAPTION = 17] = "CAPTION", e[e.CENTER = 18] = "CENTER", e[e.CODE = 19] = "CODE", e[e.COL = 20] = "COL", e[e.COLGROUP = 21] = "COLGROUP", e[e.DD = 22] = "DD", e[e.DESC = 23] = "DESC", e[e.DETAILS = 24] = "DETAILS", e[e.DIALOG = 25] = "DIALOG", e[e.DIR = 26] = "DIR", e[e.DIV = 27] = "DIV", e[e.DL = 28] = "DL", e[e.DT = 29] = "DT", e[e.EM = 30] = "EM", e[e.EMBED = 31] = "EMBED", e[e.FIELDSET = 32] = "FIELDSET", e[e.FIGCAPTION = 33] = "FIGCAPTION", e[e.FIGURE = 34] = "FIGURE", e[e.FONT = 35] = "FONT", e[e.FOOTER = 36] = "FOOTER", e[e.FOREIGN_OBJECT = 37] = "FOREIGN_OBJECT", e[e.FORM = 38] = "FORM", e[e.FRAME = 39] = "FRAME", e[e.FRAMESET = 40] = "FRAMESET", e[e.H1 = 41] = "H1", e[e.H2 = 42] = "H2", e[e.H3 = 43] = "H3", e[e.H4 = 44] = "H4", e[e.H5 = 45] = "H5", e[e.H6 = 46] = "H6", e[e.HEAD = 47] = "HEAD", e[e.HEADER = 48] = "HEADER", e[e.HGROUP = 49] = "HGROUP", e[e.HR = 50] = "HR", e[e.HTML = 51] = "HTML", e[e.I = 52] = "I", e[e.IMG = 53] = "IMG", e[e.IMAGE = 54] = "IMAGE", e[e.INPUT = 55] = "INPUT", e[e.IFRAME = 56] = "IFRAME", e[e.KEYGEN = 57] = "KEYGEN", e[e.LABEL = 58] = "LABEL", e[e.LI = 59] = "LI", e[e.LINK = 60] = "LINK", e[e.LISTING = 61] = "LISTING", e[e.MAIN = 62] = "MAIN", e[e.MALIGNMARK = 63] = "MALIGNMARK", e[e.MARQUEE = 64] = "MARQUEE", e[e.MATH = 65] = "MATH", e[e.MENU = 66] = "MENU", e[e.META = 67] = "META", e[e.MGLYPH = 68] = "MGLYPH", e[e.MI = 69] = "MI", e[e.MO = 70] = "MO", e[e.MN = 71] = "MN", e[e.MS = 72] = "MS", e[e.MTEXT = 73] = "MTEXT", e[e.NAV = 74] = "NAV", e[e.NOBR = 75] = "NOBR", e[e.NOFRAMES = 76] = "NOFRAMES", e[e.NOEMBED = 77] = "NOEMBED", e[e.NOSCRIPT = 78] = "NOSCRIPT", e[e.OBJECT = 79] = "OBJECT", e[e.OL = 80] = "OL", e[e.OPTGROUP = 81] = "OPTGROUP", e[e.OPTION = 82] = "OPTION", e[e.P = 83] = "P", e[e.PARAM = 84] = "PARAM", e[e.PLAINTEXT = 85] = "PLAINTEXT", e[e.PRE = 86] = "PRE", e[e.RB = 87] = "RB", e[e.RP = 88] = "RP", e[e.RT = 89] = "RT", e[e.RTC = 90] = "RTC", e[e.RUBY = 91] = "RUBY", e[e.S = 92] = "S", e[e.SCRIPT = 93] = "SCRIPT", e[e.SEARCH = 94] = "SEARCH", e[e.SECTION = 95] = "SECTION", e[e.SELECT = 96] = "SELECT", e[e.SOURCE = 97] = "SOURCE", e[e.SMALL = 98] = "SMALL", e[e.SPAN = 99] = "SPAN", e[e.STRIKE = 100] = "STRIKE", e[e.STRONG = 101] = "STRONG", e[e.STYLE = 102] = "STYLE", e[e.SUB = 103] = "SUB", e[e.SUMMARY = 104] = "SUMMARY", e[e.SUP = 105] = "SUP", e[e.TABLE = 106] = "TABLE", e[e.TBODY = 107] = "TBODY", e[e.TEMPLATE = 108] = "TEMPLATE", e[e.TEXTAREA = 109] = "TEXTAREA", e[e.TFOOT = 110] = "TFOOT", e[e.TD = 111] = "TD", e[e.TH = 112] = "TH", e[e.THEAD = 113] = "THEAD", e[e.TITLE = 114] = "TITLE", e[e.TR = 115] = "TR", e[e.TRACK = 116] = "TRACK", e[e.TT = 117] = "TT", e[e.U = 118] = "U", e[e.UL = 119] = "UL", e[e.SVG = 120] = "SVG", e[e.VAR = 121] = "VAR", e[e.WBR = 122] = "WBR", e[e.XMP = 123] = "XMP";
})(u || (u = {}));
const M_ = /* @__PURE__ */ new Map([
	[R.A, u.A],
	[R.ADDRESS, u.ADDRESS],
	[R.ANNOTATION_XML, u.ANNOTATION_XML],
	[R.APPLET, u.APPLET],
	[R.AREA, u.AREA],
	[R.ARTICLE, u.ARTICLE],
	[R.ASIDE, u.ASIDE],
	[R.B, u.B],
	[R.BASE, u.BASE],
	[R.BASEFONT, u.BASEFONT],
	[R.BGSOUND, u.BGSOUND],
	[R.BIG, u.BIG],
	[R.BLOCKQUOTE, u.BLOCKQUOTE],
	[R.BODY, u.BODY],
	[R.BR, u.BR],
	[R.BUTTON, u.BUTTON],
	[R.CAPTION, u.CAPTION],
	[R.CENTER, u.CENTER],
	[R.CODE, u.CODE],
	[R.COL, u.COL],
	[R.COLGROUP, u.COLGROUP],
	[R.DD, u.DD],
	[R.DESC, u.DESC],
	[R.DETAILS, u.DETAILS],
	[R.DIALOG, u.DIALOG],
	[R.DIR, u.DIR],
	[R.DIV, u.DIV],
	[R.DL, u.DL],
	[R.DT, u.DT],
	[R.EM, u.EM],
	[R.EMBED, u.EMBED],
	[R.FIELDSET, u.FIELDSET],
	[R.FIGCAPTION, u.FIGCAPTION],
	[R.FIGURE, u.FIGURE],
	[R.FONT, u.FONT],
	[R.FOOTER, u.FOOTER],
	[R.FOREIGN_OBJECT, u.FOREIGN_OBJECT],
	[R.FORM, u.FORM],
	[R.FRAME, u.FRAME],
	[R.FRAMESET, u.FRAMESET],
	[R.H1, u.H1],
	[R.H2, u.H2],
	[R.H3, u.H3],
	[R.H4, u.H4],
	[R.H5, u.H5],
	[R.H6, u.H6],
	[R.HEAD, u.HEAD],
	[R.HEADER, u.HEADER],
	[R.HGROUP, u.HGROUP],
	[R.HR, u.HR],
	[R.HTML, u.HTML],
	[R.I, u.I],
	[R.IMG, u.IMG],
	[R.IMAGE, u.IMAGE],
	[R.INPUT, u.INPUT],
	[R.IFRAME, u.IFRAME],
	[R.KEYGEN, u.KEYGEN],
	[R.LABEL, u.LABEL],
	[R.LI, u.LI],
	[R.LINK, u.LINK],
	[R.LISTING, u.LISTING],
	[R.MAIN, u.MAIN],
	[R.MALIGNMARK, u.MALIGNMARK],
	[R.MARQUEE, u.MARQUEE],
	[R.MATH, u.MATH],
	[R.MENU, u.MENU],
	[R.META, u.META],
	[R.MGLYPH, u.MGLYPH],
	[R.MI, u.MI],
	[R.MO, u.MO],
	[R.MN, u.MN],
	[R.MS, u.MS],
	[R.MTEXT, u.MTEXT],
	[R.NAV, u.NAV],
	[R.NOBR, u.NOBR],
	[R.NOFRAMES, u.NOFRAMES],
	[R.NOEMBED, u.NOEMBED],
	[R.NOSCRIPT, u.NOSCRIPT],
	[R.OBJECT, u.OBJECT],
	[R.OL, u.OL],
	[R.OPTGROUP, u.OPTGROUP],
	[R.OPTION, u.OPTION],
	[R.P, u.P],
	[R.PARAM, u.PARAM],
	[R.PLAINTEXT, u.PLAINTEXT],
	[R.PRE, u.PRE],
	[R.RB, u.RB],
	[R.RP, u.RP],
	[R.RT, u.RT],
	[R.RTC, u.RTC],
	[R.RUBY, u.RUBY],
	[R.S, u.S],
	[R.SCRIPT, u.SCRIPT],
	[R.SEARCH, u.SEARCH],
	[R.SECTION, u.SECTION],
	[R.SELECT, u.SELECT],
	[R.SOURCE, u.SOURCE],
	[R.SMALL, u.SMALL],
	[R.SPAN, u.SPAN],
	[R.STRIKE, u.STRIKE],
	[R.STRONG, u.STRONG],
	[R.STYLE, u.STYLE],
	[R.SUB, u.SUB],
	[R.SUMMARY, u.SUMMARY],
	[R.SUP, u.SUP],
	[R.TABLE, u.TABLE],
	[R.TBODY, u.TBODY],
	[R.TEMPLATE, u.TEMPLATE],
	[R.TEXTAREA, u.TEXTAREA],
	[R.TFOOT, u.TFOOT],
	[R.TD, u.TD],
	[R.TH, u.TH],
	[R.THEAD, u.THEAD],
	[R.TITLE, u.TITLE],
	[R.TR, u.TR],
	[R.TRACK, u.TRACK],
	[R.TT, u.TT],
	[R.U, u.U],
	[R.UL, u.UL],
	[R.SVG, u.SVG],
	[R.VAR, u.VAR],
	[R.WBR, u.WBR],
	[R.XMP, u.XMP]
]);
function cn(e) {
	var t;
	return (t = M_.get(e)) !== null && t !== void 0 ? t : u.UNKNOWN;
}
const z = u, Oc = {
	[$.HTML]: /* @__PURE__ */ new Set([
		z.ADDRESS,
		z.APPLET,
		z.AREA,
		z.ARTICLE,
		z.ASIDE,
		z.BASE,
		z.BASEFONT,
		z.BGSOUND,
		z.BLOCKQUOTE,
		z.BODY,
		z.BR,
		z.BUTTON,
		z.CAPTION,
		z.CENTER,
		z.COL,
		z.COLGROUP,
		z.DD,
		z.DETAILS,
		z.DIR,
		z.DIV,
		z.DL,
		z.DT,
		z.EMBED,
		z.FIELDSET,
		z.FIGCAPTION,
		z.FIGURE,
		z.FOOTER,
		z.FORM,
		z.FRAME,
		z.FRAMESET,
		z.H1,
		z.H2,
		z.H3,
		z.H4,
		z.H5,
		z.H6,
		z.HEAD,
		z.HEADER,
		z.HGROUP,
		z.HR,
		z.HTML,
		z.IFRAME,
		z.IMG,
		z.INPUT,
		z.LI,
		z.LINK,
		z.LISTING,
		z.MAIN,
		z.MARQUEE,
		z.MENU,
		z.META,
		z.NAV,
		z.NOEMBED,
		z.NOFRAMES,
		z.NOSCRIPT,
		z.OBJECT,
		z.OL,
		z.P,
		z.PARAM,
		z.PLAINTEXT,
		z.PRE,
		z.SCRIPT,
		z.SECTION,
		z.SELECT,
		z.SOURCE,
		z.STYLE,
		z.SUMMARY,
		z.TABLE,
		z.TBODY,
		z.TD,
		z.TEMPLATE,
		z.TEXTAREA,
		z.TFOOT,
		z.TH,
		z.THEAD,
		z.TITLE,
		z.TR,
		z.TRACK,
		z.UL,
		z.WBR,
		z.XMP
	]),
	[$.MATHML]: /* @__PURE__ */ new Set([
		z.MI,
		z.MO,
		z.MN,
		z.MS,
		z.MTEXT,
		z.ANNOTATION_XML
	]),
	[$.SVG]: /* @__PURE__ */ new Set([
		z.TITLE,
		z.FOREIGN_OBJECT,
		z.DESC
	]),
	[$.XLINK]: /* @__PURE__ */ new Set(),
	[$.XML]: /* @__PURE__ */ new Set(),
	[$.XMLNS]: /* @__PURE__ */ new Set()
}, v_ = /* @__PURE__ */ new Set([
	z.H1,
	z.H2,
	z.H3,
	z.H4,
	z.H5,
	z.H6
]);
R.STYLE, R.SCRIPT, R.XMP, R.IFRAME, R.NOEMBED, R.NOFRAMES, R.PLAINTEXT;
const U_ = 64;
var g;
(function(e) {
	e[e.DATA = 0] = "DATA", e[e.RCDATA = 1] = "RCDATA", e[e.RAWTEXT = 2] = "RAWTEXT", e[e.SCRIPT_DATA = 3] = "SCRIPT_DATA", e[e.PLAINTEXT = 4] = "PLAINTEXT", e[e.TAG_OPEN = 5] = "TAG_OPEN", e[e.END_TAG_OPEN = 6] = "END_TAG_OPEN", e[e.TAG_NAME = 7] = "TAG_NAME", e[e.RCDATA_LESS_THAN_SIGN = 8] = "RCDATA_LESS_THAN_SIGN", e[e.RCDATA_END_TAG_OPEN = 9] = "RCDATA_END_TAG_OPEN", e[e.RCDATA_END_TAG_NAME = 10] = "RCDATA_END_TAG_NAME", e[e.RAWTEXT_LESS_THAN_SIGN = 11] = "RAWTEXT_LESS_THAN_SIGN", e[e.RAWTEXT_END_TAG_OPEN = 12] = "RAWTEXT_END_TAG_OPEN", e[e.RAWTEXT_END_TAG_NAME = 13] = "RAWTEXT_END_TAG_NAME", e[e.SCRIPT_DATA_LESS_THAN_SIGN = 14] = "SCRIPT_DATA_LESS_THAN_SIGN", e[e.SCRIPT_DATA_END_TAG_OPEN = 15] = "SCRIPT_DATA_END_TAG_OPEN", e[e.SCRIPT_DATA_END_TAG_NAME = 16] = "SCRIPT_DATA_END_TAG_NAME", e[e.SCRIPT_DATA_ESCAPE_START = 17] = "SCRIPT_DATA_ESCAPE_START", e[e.SCRIPT_DATA_ESCAPE_START_DASH = 18] = "SCRIPT_DATA_ESCAPE_START_DASH", e[e.SCRIPT_DATA_ESCAPED = 19] = "SCRIPT_DATA_ESCAPED", e[e.SCRIPT_DATA_ESCAPED_DASH = 20] = "SCRIPT_DATA_ESCAPED_DASH", e[e.SCRIPT_DATA_ESCAPED_DASH_DASH = 21] = "SCRIPT_DATA_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN = 22] = "SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_OPEN = 23] = "SCRIPT_DATA_ESCAPED_END_TAG_OPEN", e[e.SCRIPT_DATA_ESCAPED_END_TAG_NAME = 24] = "SCRIPT_DATA_ESCAPED_END_TAG_NAME", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_START = 25] = "SCRIPT_DATA_DOUBLE_ESCAPE_START", e[e.SCRIPT_DATA_DOUBLE_ESCAPED = 26] = "SCRIPT_DATA_DOUBLE_ESCAPED", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH = 27] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH = 28] = "SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH", e[e.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN = 29] = "SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN", e[e.SCRIPT_DATA_DOUBLE_ESCAPE_END = 30] = "SCRIPT_DATA_DOUBLE_ESCAPE_END", e[e.BEFORE_ATTRIBUTE_NAME = 31] = "BEFORE_ATTRIBUTE_NAME", e[e.ATTRIBUTE_NAME = 32] = "ATTRIBUTE_NAME", e[e.AFTER_ATTRIBUTE_NAME = 33] = "AFTER_ATTRIBUTE_NAME", e[e.BEFORE_ATTRIBUTE_VALUE = 34] = "BEFORE_ATTRIBUTE_VALUE", e[e.ATTRIBUTE_VALUE_DOUBLE_QUOTED = 35] = "ATTRIBUTE_VALUE_DOUBLE_QUOTED", e[e.ATTRIBUTE_VALUE_SINGLE_QUOTED = 36] = "ATTRIBUTE_VALUE_SINGLE_QUOTED", e[e.ATTRIBUTE_VALUE_UNQUOTED = 37] = "ATTRIBUTE_VALUE_UNQUOTED", e[e.AFTER_ATTRIBUTE_VALUE_QUOTED = 38] = "AFTER_ATTRIBUTE_VALUE_QUOTED", e[e.SELF_CLOSING_START_TAG = 39] = "SELF_CLOSING_START_TAG", e[e.BOGUS_COMMENT = 40] = "BOGUS_COMMENT", e[e.MARKUP_DECLARATION_OPEN = 41] = "MARKUP_DECLARATION_OPEN", e[e.COMMENT_START = 42] = "COMMENT_START", e[e.COMMENT_START_DASH = 43] = "COMMENT_START_DASH", e[e.COMMENT = 44] = "COMMENT", e[e.COMMENT_LESS_THAN_SIGN = 45] = "COMMENT_LESS_THAN_SIGN", e[e.COMMENT_LESS_THAN_SIGN_BANG = 46] = "COMMENT_LESS_THAN_SIGN_BANG", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH = 47] = "COMMENT_LESS_THAN_SIGN_BANG_DASH", e[e.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH = 48] = "COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH", e[e.COMMENT_END_DASH = 49] = "COMMENT_END_DASH", e[e.COMMENT_END = 50] = "COMMENT_END", e[e.COMMENT_END_BANG = 51] = "COMMENT_END_BANG", e[e.DOCTYPE = 52] = "DOCTYPE", e[e.BEFORE_DOCTYPE_NAME = 53] = "BEFORE_DOCTYPE_NAME", e[e.DOCTYPE_NAME = 54] = "DOCTYPE_NAME", e[e.AFTER_DOCTYPE_NAME = 55] = "AFTER_DOCTYPE_NAME", e[e.AFTER_DOCTYPE_PUBLIC_KEYWORD = 56] = "AFTER_DOCTYPE_PUBLIC_KEYWORD", e[e.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER = 57] = "BEFORE_DOCTYPE_PUBLIC_IDENTIFIER", e[e.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED = 58] = "DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED = 59] = "DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_PUBLIC_IDENTIFIER = 60] = "AFTER_DOCTYPE_PUBLIC_IDENTIFIER", e[e.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS = 61] = "BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS", e[e.AFTER_DOCTYPE_SYSTEM_KEYWORD = 62] = "AFTER_DOCTYPE_SYSTEM_KEYWORD", e[e.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER = 63] = "BEFORE_DOCTYPE_SYSTEM_IDENTIFIER", e[e.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED = 64] = "DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED", e[e.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED = 65] = "DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED", e[e.AFTER_DOCTYPE_SYSTEM_IDENTIFIER = 66] = "AFTER_DOCTYPE_SYSTEM_IDENTIFIER", e[e.BOGUS_DOCTYPE = 67] = "BOGUS_DOCTYPE", e[e.CDATA_SECTION = 68] = "CDATA_SECTION", e[e.CDATA_SECTION_BRACKET = 69] = "CDATA_SECTION_BRACKET", e[e.CDATA_SECTION_END = 70] = "CDATA_SECTION_END", e[e.CHARACTER_REFERENCE = 71] = "CHARACTER_REFERENCE", e[e.AMBIGUOUS_AMPERSAND = 72] = "AMBIGUOUS_AMPERSAND";
})(g || (g = {}));
const Be = {
	DATA: g.DATA,
	RCDATA: g.RCDATA,
	RAWTEXT: g.RAWTEXT,
	SCRIPT_DATA: g.SCRIPT_DATA,
	PLAINTEXT: g.PLAINTEXT,
	CDATA_SECTION: g.CDATA_SECTION
};
function H_(e) {
	return e >= p.DIGIT_0 && e <= p.DIGIT_9;
}
function On(e) {
	return e >= p.LATIN_CAPITAL_A && e <= p.LATIN_CAPITAL_Z;
}
function $_(e) {
	return e >= p.LATIN_SMALL_A && e <= p.LATIN_SMALL_Z;
}
function Dt(e) {
	return $_(e) || On(e);
}
function Mo(e) {
	return Dt(e) || H_(e);
}
function mr(e) {
	return e + 32;
}
function ds(e) {
	return e === p.SPACE || e === p.LINE_FEED || e === p.TABULATION || e === p.FORM_FEED || e === p.CARRIAGE_RETURN;
}
function vo(e) {
	return ds(e) || e === p.SOLIDUS || e === p.GREATER_THAN_SIGN;
}
function q_(e) {
	return e === p.NULL ? x.nullCharacterReference : e > 1114111 ? x.characterReferenceOutsideUnicodeRange : Ac(e) ? x.surrogateCharacterReference : _c(e) ? x.noncharacterCharacterReference : Cc(e) || e === p.CARRIAGE_RETURN ? x.controlCharacterReference : null;
}
var Y_ = class {
	constructor(e, t) {
		this.options = e, this.handler = t, this.paused = !1, this.inLoop = !1, this.inForeignNode = !1, this.lastStartTagName = "", this.active = !1, this.state = g.DATA, this.returnState = g.DATA, this.entityStartPos = 0, this.consumedAfterSnapshot = -1, this.currentCharacterToken = null, this.currentToken = null, this.currentAttr = {
			name: "",
			value: ""
		}, this.currentAttrLocation = null, this.currentAttrNames = null, this.runStart = 0, this.runEnd = 0, this.preprocessor = new g_(t), this.currentLocation = this.getCurrentLocation(-1), this.entityDecoder = new x_((n, r) => {
			this.preprocessor.pos = this.entityStartPos + r - 1, this._isCharacterReferenceInAttribute() || this._ensureCharacterToken(ds(n) ? ne.WHITESPACE_CHARACTER : n === p.NULL ? ne.NULL_CHARACTER : ne.CHARACTER), this._extendRunWith(String.fromCodePoint(n), 0), this.entityStartPos = this.preprocessor.pos - r + 1;
		}, t.onParseError ? {
			missingSemicolonAfterCharacterReference: () => {
				this._err(x.missingSemicolonAfterCharacterReference, 1);
			},
			absenceOfDigitsInNumericCharacterReference: (n) => {
				this._err(x.absenceOfDigitsInNumericCharacterReference, this.entityStartPos - this.preprocessor.pos + n);
			},
			validateNumericCharacterReference: (n) => {
				const r = q_(n);
				r && this._err(r, 1);
			}
		} : void 0);
	}
	_err(e, t = 0) {
		var n, r;
		(r = (n = this.handler).onParseError) === null || r === void 0 || r.call(n, this.preprocessor.getError(e, t));
	}
	getCurrentLocation(e) {
		return this.options.sourceCodeLocationInfo ? {
			startLine: this.preprocessor.line,
			startCol: this.preprocessor.col - e,
			startOffset: this.preprocessor.offset - e,
			endLine: -1,
			endCol: -1,
			endOffset: -1
		} : null;
	}
	_runParsingLoop() {
		if (!this.inLoop) {
			for (this.inLoop = !0; this.active && !this.paused;) {
				this.consumedAfterSnapshot = 0;
				const e = this._consume();
				this._ensureHibernation() || this._callState(e);
			}
			this.inLoop = !1;
		}
	}
	flushCharacters() {
		var e;
		if (this.inLoop) throw new Error("Cannot flush characters from a tokenizer callback");
		const t = (e = this.currentCharacterToken) === null || e === void 0 ? void 0 : e.location;
		let n = null;
		t && (n = this.getCharacterTokenEndLocation(t), this.currentLocation = n), this.inLoop = !0;
		try {
			this._emitCurrentCharacterToken(n);
		} finally {
			this.inLoop = !1;
		}
		this._runParsingLoop();
	}
	getCharacterTokenEndLocation(e) {
		const t = this.getCharacterTokenEndOffset(), n = this.preprocessor.html.slice(e.startOffset - this.preprocessor.droppedBufferSize, t - this.preprocessor.droppedBufferSize);
		let r = e.startLine, i = -1;
		for (let s = n.indexOf(`
`); s !== -1; s = n.indexOf(`
`, s + 1)) r++, i = s;
		for (let s = n.indexOf("\r"); s !== -1; s = n.indexOf("\r", s + 1)) n.charCodeAt(s + 1) !== p.LINE_FEED && (r++, i = Math.max(i, s));
		return {
			startLine: r,
			startCol: i === -1 ? e.startCol + n.length : n.length - i,
			startOffset: t,
			endLine: -1,
			endCol: -1,
			endOffset: -1
		};
	}
	getCharacterTokenEndOffset() {
		var e;
		const t = this.preprocessor.droppedBufferSize + this.preprocessor.pos + 1, n = (e = this.currentToken) === null || e === void 0 ? void 0 : e.location;
		switch (this.state) {
			case g.TAG_OPEN:
			case g.RCDATA_LESS_THAN_SIGN:
			case g.RAWTEXT_LESS_THAN_SIGN:
			case g.SCRIPT_DATA_LESS_THAN_SIGN:
			case g.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
			case g.CDATA_SECTION_BRACKET: return t - 1;
			case g.END_TAG_OPEN:
			case g.MARKUP_DECLARATION_OPEN:
			case g.RCDATA_END_TAG_OPEN:
			case g.RCDATA_END_TAG_NAME:
			case g.RAWTEXT_END_TAG_OPEN:
			case g.RAWTEXT_END_TAG_NAME:
			case g.SCRIPT_DATA_END_TAG_OPEN:
			case g.SCRIPT_DATA_END_TAG_NAME:
			case g.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
			case g.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
			case g.CDATA_SECTION_END: return t - 2;
			case g.CHARACTER_REFERENCE: return this._isCharacterReferenceInAttribute() && n ? n.startOffset : this.preprocessor.droppedBufferSize + this.entityStartPos;
			case g.DOCTYPE:
			case g.BEFORE_DOCTYPE_NAME: return this.currentLocation.startOffset;
			default: return n && (this.state === g.TAG_NAME || this.state >= g.BEFORE_ATTRIBUTE_NAME && this.state <= g.BOGUS_COMMENT || this.state >= g.COMMENT_START && this.state <= g.BOGUS_DOCTYPE) ? n.startOffset : t;
		}
	}
	pause() {
		this.paused = !0;
	}
	resume(e) {
		if (!this.paused) throw new Error("Parser was already resumed");
		this.paused = !1, !this.inLoop && (this._runParsingLoop(), this.paused || e?.());
	}
	write(e, t, n) {
		this.active = !0, this.preprocessor.write(e, t), this._runParsingLoop(), this.paused || n?.();
	}
	insertHtmlAtCurrentPos(e) {
		this.active = !0, this.preprocessor.insertHtmlAtCurrentPos(e), this._runParsingLoop();
	}
	flushCurrentCharacterToken() {
		if (this.paused || this.active || !this.currentCharacterToken || this.currentToken || this.state === g.DOCTYPE || this.state === g.BEFORE_DOCTYPE_NAME || !this.preprocessor.willDropParsedChunk()) return;
		const e = this.preprocessor.droppedBufferSize + this.preprocessor.pos + 1 - this.getCharacterTokenEndOffset();
		this.preprocessor.advance(), this.currentLocation = this.getCurrentLocation(e), this.preprocessor.retreat(1), this._emitCurrentCharacterToken(this.currentLocation), this._createCharacterToken(ne.CHARACTER), this.preprocessor.dropParsedChunk(Math.max(e - 1, 0)), this.entityStartPos = this.preprocessor.pos + 1 - e;
	}
	_ensureHibernation() {
		return this.preprocessor.endOfChunkHit ? (this.preprocessor.retreat(this.consumedAfterSnapshot), this.consumedAfterSnapshot = 0, this.active = !1, !0) : !1;
	}
	_consume() {
		return this.consumedAfterSnapshot++, this.preprocessor.advance();
	}
	_advanceBy(e) {
		this.consumedAfterSnapshot += e;
		for (let t = 0; t < e; t++) this.preprocessor.advance();
	}
	_consumeSequenceIfMatch(e, t) {
		return this.preprocessor.startsWith(e, t) ? (this._advanceBy(e.length - 1), !0) : !1;
	}
	_createStartTagToken() {
		this._flushRun(""), this.currentToken = {
			type: ne.START_TAG,
			tagName: "",
			tagID: u.UNKNOWN,
			selfClosing: !1,
			ackSelfClosing: !1,
			attrs: [],
			location: this.getCurrentLocation(1)
		};
	}
	_createEndTagToken() {
		this._flushRun(""), this.currentToken = {
			type: ne.END_TAG,
			tagName: "",
			tagID: u.UNKNOWN,
			selfClosing: !1,
			ackSelfClosing: !1,
			attrs: [],
			location: this.getCurrentLocation(2)
		};
	}
	_createCommentToken(e) {
		this._flushRun(""), this.currentToken = {
			type: ne.COMMENT,
			data: "",
			location: this.getCurrentLocation(e)
		};
	}
	_createDoctypeToken(e) {
		this._flushRun(""), this.currentToken = {
			type: ne.DOCTYPE,
			name: e,
			forceQuirks: !1,
			publicId: null,
			systemId: null,
			location: this.currentLocation
		};
	}
	_createCharacterToken(e) {
		if (this.currentLocation) {
			const t = this.currentLocation.startOffset - this.preprocessor.droppedBufferSize;
			this.preprocessor.html[t] === `
` && this.preprocessor.html[t - 1] === "\r" && this.currentLocation.startOffset++;
		}
		this.currentCharacterToken = {
			type: e,
			chars: "",
			location: this.currentLocation
		};
	}
	_createAttr(e) {
		this._flushRun(""), this.currentAttr = {
			name: e,
			value: ""
		}, this.currentAttrLocation = this.getCurrentLocation(0);
	}
	_leaveAttrName() {
		var e, t;
		const n = this.currentToken, { name: r } = this.currentAttr, i = this.currentAttrNames;
		let s;
		if (i === null ? (s = Nc(n, r) !== null, !s && n.attrs.length === U_ && (this.currentAttrNames = new Set(n.attrs.map((a) => a.name)).add(r))) : (s = i.has(r), s || i.add(r)), s) this._err(x.duplicateAttribute);
		else if (n.attrs.push(this.currentAttr), n.location && this.currentAttrLocation) {
			const a = (e = (t = n.location).attrs) !== null && e !== void 0 ? e : t.attrs = Object.create(null);
			a[this.currentAttr.name] = this.currentAttrLocation, this._leaveAttrValue();
		}
	}
	_leaveAttrValue() {
		this.currentAttrLocation && (this.currentAttrLocation.endLine = this.preprocessor.line, this.currentAttrLocation.endCol = this.preprocessor.col, this.currentAttrLocation.endOffset = this.preprocessor.offset);
	}
	_flushRun(e) {
		if (this.runEnd === this.runStart && e.length === 0) return;
		const t = this.preprocessor.html.slice(this.runStart, this.runEnd), n = (t.length < 13 ? t : ` ${t}`.slice(1)) + e, r = this.currentToken;
		this.runStart = this.runEnd, r === null ? this.currentCharacterToken.chars += n : r.type === ne.COMMENT ? r.data += n : this.currentAttr.value += n;
	}
	_extendRun(e) {
		const { preprocessor: t } = this;
		if (e === p.LINE_FEED && t.html.charCodeAt(t.pos) !== p.LINE_FEED) this._flushRun(`
`), this.runStart = t.pos + 1;
		else {
			const n = t.pos - +(e > 65535);
			n !== this.runEnd && (this._flushRun(""), this.runStart = n);
		}
		this.runEnd = t.pos + 1;
	}
	_extendRunWith(e, t) {
		const { preprocessor: n } = this, r = n.codePointStart + 1 + t - e.length;
		r >= 0 && n.html.startsWith(e, r) ? r !== this.runEnd && (this._flushRun(""), this.runStart = r) : (this._flushRun(e), this.runStart = r + e.length), this.runEnd = r + e.length;
	}
	prepareToken(e) {
		this._emitCurrentCharacterToken(e.location), this.currentToken = null, e.location && (e.location.endLine = this.preprocessor.line, e.location.endCol = this.preprocessor.col + 1, e.location.endOffset = this.preprocessor.offset + 1), this.currentLocation = this.getCurrentLocation(-1);
	}
	emitCurrentTagToken() {
		const e = this.currentToken;
		this.currentAttrNames = null, this.prepareToken(e), e.tagID = cn(e.tagName), e.type === ne.START_TAG ? (this.lastStartTagName = e.tagName, this.handler.onStartTag(e)) : (e.attrs.length > 0 && this._err(x.endTagWithAttributes), e.selfClosing && this._err(x.endTagWithTrailingSolidus), this.handler.onEndTag(e)), this.preprocessor.dropParsedChunk();
	}
	emitCurrentComment(e) {
		this.prepareToken(e), this.handler.onComment(e), this.preprocessor.dropParsedChunk();
	}
	emitCurrentDoctype(e) {
		this.prepareToken(e), this.handler.onDoctype(e), this.preprocessor.dropParsedChunk();
	}
	_emitCurrentCharacterToken(e) {
		if (this._flushRun(""), this.currentCharacterToken) {
			switch (e && this.currentCharacterToken.location && (this.currentCharacterToken.location.endLine = e.startLine, this.currentCharacterToken.location.endCol = e.startCol, this.currentCharacterToken.location.endOffset = e.startOffset), this.currentCharacterToken.type) {
				case ne.CHARACTER:
					this.handler.onCharacter(this.currentCharacterToken);
					break;
				case ne.NULL_CHARACTER:
					this.handler.onNullCharacter(this.currentCharacterToken);
					break;
				case ne.WHITESPACE_CHARACTER: this.handler.onWhitespaceCharacter(this.currentCharacterToken);
			}
			this.currentCharacterToken = null;
		}
	}
	_emitEOFToken() {
		var e, t;
		const n = this.getCurrentLocation(0);
		n && (n.endLine = n.startLine, n.endCol = n.startCol, n.endOffset = n.startOffset), this._emitCurrentCharacterToken((t = (e = this.currentToken) === null || e === void 0 ? void 0 : e.location) !== null && t !== void 0 ? t : n), this.handler.onEof({
			type: ne.EOF,
			location: n
		}), this.active = !1;
	}
	_ensureCharacterToken(e) {
		if (this.currentCharacterToken) {
			if (this.currentCharacterToken.type === e) return;
			this.currentLocation = this.getCurrentLocation(0), this._emitCurrentCharacterToken(this.currentLocation), this.preprocessor.dropParsedChunk();
		}
		this._createCharacterToken(e);
	}
	_emitCodePoint(e) {
		const t = ds(e) ? ne.WHITESPACE_CHARACTER : e === p.NULL ? ne.NULL_CHARACTER : ne.CHARACTER, n = this.currentCharacterToken;
		(n === null || n.type !== t) && this._ensureCharacterToken(t), this._extendRun(e);
	}
	_emitChars(e, t = 0) {
		this.options.sourceCodeLocationInfo && t !== 0 && this.currentCharacterToken && this.currentCharacterToken.type !== ne.CHARACTER ? (this.currentLocation = this.getCurrentLocation(e.length - 1 - t), this._emitCurrentCharacterToken(this.currentLocation), this._createCharacterToken(ne.CHARACTER)) : this._ensureCharacterToken(ne.CHARACTER), this._extendRunWith(e, t);
	}
	_startCharacterReference() {
		this.returnState = this.state, this.state = g.CHARACTER_REFERENCE, this.entityStartPos = this.preprocessor.pos, this.entityDecoder.startEntity(this._isCharacterReferenceInAttribute() ? Re.Attribute : Re.Legacy);
	}
	_isCharacterReferenceInAttribute() {
		return this.returnState === g.ATTRIBUTE_VALUE_DOUBLE_QUOTED || this.returnState === g.ATTRIBUTE_VALUE_SINGLE_QUOTED || this.returnState === g.ATTRIBUTE_VALUE_UNQUOTED;
	}
	_flushCodePointConsumedAsCharacterReference(e) {
		this._isCharacterReferenceInAttribute() ? this._extendRun(e) : this._emitCodePoint(e);
	}
	_callState(e) {
		switch (this.state) {
			case g.DATA:
				this._stateData(e);
				break;
			case g.RCDATA:
				this._stateRcdata(e);
				break;
			case g.RAWTEXT:
				this._stateRawtext(e);
				break;
			case g.SCRIPT_DATA:
				this._stateScriptData(e);
				break;
			case g.PLAINTEXT:
				this._statePlaintext(e);
				break;
			case g.TAG_OPEN:
				this._stateTagOpen(e);
				break;
			case g.END_TAG_OPEN:
				this._stateEndTagOpen(e);
				break;
			case g.TAG_NAME:
				this._stateTagName(e);
				break;
			case g.RCDATA_LESS_THAN_SIGN:
				this._stateRcdataLessThanSign(e);
				break;
			case g.RCDATA_END_TAG_OPEN:
				this._stateRcdataEndTagOpen(e);
				break;
			case g.RCDATA_END_TAG_NAME:
				this._stateRcdataEndTagName(e);
				break;
			case g.RAWTEXT_LESS_THAN_SIGN:
				this._stateRawtextLessThanSign(e);
				break;
			case g.RAWTEXT_END_TAG_OPEN:
				this._stateRawtextEndTagOpen(e);
				break;
			case g.RAWTEXT_END_TAG_NAME:
				this._stateRawtextEndTagName(e);
				break;
			case g.SCRIPT_DATA_LESS_THAN_SIGN:
				this._stateScriptDataLessThanSign(e);
				break;
			case g.SCRIPT_DATA_END_TAG_OPEN:
				this._stateScriptDataEndTagOpen(e);
				break;
			case g.SCRIPT_DATA_END_TAG_NAME:
				this._stateScriptDataEndTagName(e);
				break;
			case g.SCRIPT_DATA_ESCAPE_START:
				this._stateScriptDataEscapeStart(e);
				break;
			case g.SCRIPT_DATA_ESCAPE_START_DASH:
				this._stateScriptDataEscapeStartDash(e);
				break;
			case g.SCRIPT_DATA_ESCAPED:
				this._stateScriptDataEscaped(e);
				break;
			case g.SCRIPT_DATA_ESCAPED_DASH:
				this._stateScriptDataEscapedDash(e);
				break;
			case g.SCRIPT_DATA_ESCAPED_DASH_DASH:
				this._stateScriptDataEscapedDashDash(e);
				break;
			case g.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN:
				this._stateScriptDataEscapedLessThanSign(e);
				break;
			case g.SCRIPT_DATA_ESCAPED_END_TAG_OPEN:
				this._stateScriptDataEscapedEndTagOpen(e);
				break;
			case g.SCRIPT_DATA_ESCAPED_END_TAG_NAME:
				this._stateScriptDataEscapedEndTagName(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPE_START:
				this._stateScriptDataDoubleEscapeStart(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPED:
				this._stateScriptDataDoubleEscaped(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPED_DASH:
				this._stateScriptDataDoubleEscapedDash(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH:
				this._stateScriptDataDoubleEscapedDashDash(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN:
				this._stateScriptDataDoubleEscapedLessThanSign(e);
				break;
			case g.SCRIPT_DATA_DOUBLE_ESCAPE_END:
				this._stateScriptDataDoubleEscapeEnd(e);
				break;
			case g.BEFORE_ATTRIBUTE_NAME:
				this._stateBeforeAttributeName(e);
				break;
			case g.ATTRIBUTE_NAME:
				this._stateAttributeName(e);
				break;
			case g.AFTER_ATTRIBUTE_NAME:
				this._stateAfterAttributeName(e);
				break;
			case g.BEFORE_ATTRIBUTE_VALUE:
				this._stateBeforeAttributeValue(e);
				break;
			case g.ATTRIBUTE_VALUE_DOUBLE_QUOTED:
				this._stateAttributeValueDoubleQuoted(e);
				break;
			case g.ATTRIBUTE_VALUE_SINGLE_QUOTED:
				this._stateAttributeValueSingleQuoted(e);
				break;
			case g.ATTRIBUTE_VALUE_UNQUOTED:
				this._stateAttributeValueUnquoted(e);
				break;
			case g.AFTER_ATTRIBUTE_VALUE_QUOTED:
				this._stateAfterAttributeValueQuoted(e);
				break;
			case g.SELF_CLOSING_START_TAG:
				this._stateSelfClosingStartTag(e);
				break;
			case g.BOGUS_COMMENT:
				this._stateBogusComment(e);
				break;
			case g.MARKUP_DECLARATION_OPEN:
				this._stateMarkupDeclarationOpen(e);
				break;
			case g.COMMENT_START:
				this._stateCommentStart(e);
				break;
			case g.COMMENT_START_DASH:
				this._stateCommentStartDash(e);
				break;
			case g.COMMENT:
				this._stateComment(e);
				break;
			case g.COMMENT_LESS_THAN_SIGN:
				this._stateCommentLessThanSign(e);
				break;
			case g.COMMENT_LESS_THAN_SIGN_BANG:
				this._stateCommentLessThanSignBang(e);
				break;
			case g.COMMENT_LESS_THAN_SIGN_BANG_DASH:
				this._stateCommentLessThanSignBangDash(e);
				break;
			case g.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH:
				this._stateCommentLessThanSignBangDashDash(e);
				break;
			case g.COMMENT_END_DASH:
				this._stateCommentEndDash(e);
				break;
			case g.COMMENT_END:
				this._stateCommentEnd(e);
				break;
			case g.COMMENT_END_BANG:
				this._stateCommentEndBang(e);
				break;
			case g.DOCTYPE:
				this._stateDoctype(e);
				break;
			case g.BEFORE_DOCTYPE_NAME:
				this._stateBeforeDoctypeName(e);
				break;
			case g.DOCTYPE_NAME:
				this._stateDoctypeName(e);
				break;
			case g.AFTER_DOCTYPE_NAME:
				this._stateAfterDoctypeName(e);
				break;
			case g.AFTER_DOCTYPE_PUBLIC_KEYWORD:
				this._stateAfterDoctypePublicKeyword(e);
				break;
			case g.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER:
				this._stateBeforeDoctypePublicIdentifier(e);
				break;
			case g.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED:
				this._stateDoctypePublicIdentifierDoubleQuoted(e);
				break;
			case g.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED:
				this._stateDoctypePublicIdentifierSingleQuoted(e);
				break;
			case g.AFTER_DOCTYPE_PUBLIC_IDENTIFIER:
				this._stateAfterDoctypePublicIdentifier(e);
				break;
			case g.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS:
				this._stateBetweenDoctypePublicAndSystemIdentifiers(e);
				break;
			case g.AFTER_DOCTYPE_SYSTEM_KEYWORD:
				this._stateAfterDoctypeSystemKeyword(e);
				break;
			case g.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER:
				this._stateBeforeDoctypeSystemIdentifier(e);
				break;
			case g.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED:
				this._stateDoctypeSystemIdentifierDoubleQuoted(e);
				break;
			case g.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED:
				this._stateDoctypeSystemIdentifierSingleQuoted(e);
				break;
			case g.AFTER_DOCTYPE_SYSTEM_IDENTIFIER:
				this._stateAfterDoctypeSystemIdentifier(e);
				break;
			case g.BOGUS_DOCTYPE:
				this._stateBogusDoctype(e);
				break;
			case g.CDATA_SECTION:
				this._stateCdataSection(e);
				break;
			case g.CDATA_SECTION_BRACKET:
				this._stateCdataSectionBracket(e);
				break;
			case g.CDATA_SECTION_END:
				this._stateCdataSectionEnd(e);
				break;
			case g.CHARACTER_REFERENCE:
				this._stateCharacterReference();
				break;
			case g.AMBIGUOUS_AMPERSAND:
				this._stateAmbiguousAmpersand(e);
				break;
			default: throw new Error("Unknown state");
		}
	}
	_stateData(e) {
		switch (e) {
			case p.LESS_THAN_SIGN:
				this.state = g.TAG_OPEN;
				break;
			case p.AMPERSAND:
				this._startCharacterReference();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitCodePoint(e);
				break;
			case p.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateRcdata(e) {
		switch (e) {
			case p.AMPERSAND:
				this._startCharacterReference();
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.RCDATA_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateRawtext(e) {
		switch (e) {
			case p.LESS_THAN_SIGN:
				this.state = g.RAWTEXT_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptData(e) {
		switch (e) {
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_statePlaintext(e) {
		switch (e) {
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateTagOpen(e) {
		if (Dt(e)) this._createStartTagToken(), this.state = g.TAG_NAME, this._stateTagName(e);
		else switch (e) {
			case p.EXCLAMATION_MARK:
				this.state = g.MARKUP_DECLARATION_OPEN;
				break;
			case p.SOLIDUS:
				this.state = g.END_TAG_OPEN;
				break;
			case p.QUESTION_MARK:
				this._err(x.unexpectedQuestionMarkInsteadOfTagName), this._createCommentToken(1), this.state = g.BOGUS_COMMENT, this._stateBogusComment(e);
				break;
			case p.EOF:
				this._err(x.eofBeforeTagName), this._emitChars("<", -1), this._emitEOFToken();
				break;
			default: this._err(x.invalidFirstCharacterOfTagName), this._emitChars("<", -1), this.state = g.DATA, this._stateData(e);
		}
	}
	_stateEndTagOpen(e) {
		if (Dt(e)) this._createEndTagToken(), this.state = g.TAG_NAME, this._stateTagName(e);
		else switch (e) {
			case p.GREATER_THAN_SIGN:
				this._err(x.missingEndTagName), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofBeforeTagName), this._emitChars("</", -1), this._emitEOFToken();
				break;
			default: this._err(x.invalidFirstCharacterOfTagName), this._createCommentToken(2), this.state = g.BOGUS_COMMENT, this._stateBogusComment(e);
		}
	}
	_stateTagName(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.BEFORE_ATTRIBUTE_NAME;
				break;
			case p.SOLIDUS:
				this.state = g.SELF_CLOSING_START_TAG;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentTagToken();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.tagName += "�";
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: t.tagName += String.fromCodePoint(On(e) ? mr(e) : e);
		}
	}
	_stateRcdataLessThanSign(e) {
		e === p.SOLIDUS ? this.state = g.RCDATA_END_TAG_OPEN : (this._emitChars("<", -1), this.state = g.RCDATA, this._stateRcdata(e));
	}
	_stateRcdataEndTagOpen(e) {
		Dt(e) ? (this.state = g.RCDATA_END_TAG_NAME, this._stateRcdataEndTagName(e)) : (this._emitChars("</", -1), this.state = g.RCDATA, this._stateRcdata(e));
	}
	handleSpecialEndTag(e) {
		if (!this.preprocessor.startsWith(this.lastStartTagName, !1)) return !this._ensureHibernation();
		this._createEndTagToken();
		const t = this.currentToken;
		switch (t.tagName = this.lastStartTagName, this.preprocessor.peek(this.lastStartTagName.length)) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: return this._advanceBy(this.lastStartTagName.length), this.state = g.BEFORE_ATTRIBUTE_NAME, !1;
			case p.SOLIDUS: return this._advanceBy(this.lastStartTagName.length), this.state = g.SELF_CLOSING_START_TAG, !1;
			case p.GREATER_THAN_SIGN: return this._advanceBy(this.lastStartTagName.length), this.emitCurrentTagToken(), this.state = g.DATA, !1;
			default: return this.currentToken = null, !this._ensureHibernation();
		}
	}
	_stateRcdataEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</", -1), this.state = g.RCDATA, this._stateRcdata(e));
	}
	_stateRawtextLessThanSign(e) {
		e === p.SOLIDUS ? this.state = g.RAWTEXT_END_TAG_OPEN : (this._emitChars("<", -1), this.state = g.RAWTEXT, this._stateRawtext(e));
	}
	_stateRawtextEndTagOpen(e) {
		Dt(e) ? (this.state = g.RAWTEXT_END_TAG_NAME, this._stateRawtextEndTagName(e)) : (this._emitChars("</", -1), this.state = g.RAWTEXT, this._stateRawtext(e));
	}
	_stateRawtextEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</", -1), this.state = g.RAWTEXT, this._stateRawtext(e));
	}
	_stateScriptDataLessThanSign(e) {
		switch (e) {
			case p.SOLIDUS:
				this.state = g.SCRIPT_DATA_END_TAG_OPEN;
				break;
			case p.EXCLAMATION_MARK:
				this.state = g.SCRIPT_DATA_ESCAPE_START, this._emitChars("<!");
				break;
			default: this._emitChars("<", -1), this.state = g.SCRIPT_DATA, this._stateScriptData(e);
		}
	}
	_stateScriptDataEndTagOpen(e) {
		Dt(e) ? (this.state = g.SCRIPT_DATA_END_TAG_NAME, this._stateScriptDataEndTagName(e)) : (this._emitChars("</", -1), this.state = g.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</", -1), this.state = g.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscapeStart(e) {
		e === p.HYPHEN_MINUS ? (this.state = g.SCRIPT_DATA_ESCAPE_START_DASH, this._emitChars("-")) : (this.state = g.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscapeStartDash(e) {
		e === p.HYPHEN_MINUS ? (this.state = g.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-")) : (this.state = g.SCRIPT_DATA, this._stateScriptData(e));
	}
	_stateScriptDataEscaped(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.SCRIPT_DATA_ESCAPED_DASH, this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedDash(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.SCRIPT_DATA_ESCAPED_DASH_DASH, this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this.state = g.SCRIPT_DATA_ESCAPED, this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = g.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedDashDash(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_ESCAPED_LESS_THAN_SIGN;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.SCRIPT_DATA, this._emitChars(">");
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this.state = g.SCRIPT_DATA_ESCAPED, this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = g.SCRIPT_DATA_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataEscapedLessThanSign(e) {
		e === p.SOLIDUS ? this.state = g.SCRIPT_DATA_ESCAPED_END_TAG_OPEN : Dt(e) ? (this._emitChars("<", -1), this.state = g.SCRIPT_DATA_DOUBLE_ESCAPE_START, this._stateScriptDataDoubleEscapeStart(e)) : (this._emitChars("<", -1), this.state = g.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataEscapedEndTagOpen(e) {
		Dt(e) ? (this.state = g.SCRIPT_DATA_ESCAPED_END_TAG_NAME, this._stateScriptDataEscapedEndTagName(e)) : (this._emitChars("</", -1), this.state = g.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataEscapedEndTagName(e) {
		this.handleSpecialEndTag(e) && (this._emitChars("</", -1), this.state = g.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataDoubleEscapeStart(e) {
		if (this.preprocessor.startsWith(Le.SCRIPT, !1) && vo(this.preprocessor.peek(Le.SCRIPT.length))) {
			this._emitCodePoint(e);
			for (let t = 0; t < Le.SCRIPT.length; t++) this._emitCodePoint(this._consume());
			this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED;
		} else this._ensureHibernation() || (this.state = g.SCRIPT_DATA_ESCAPED, this._stateScriptDataEscaped(e));
	}
	_stateScriptDataDoubleEscaped(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED_DASH, this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedDash(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED_DASH_DASH, this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedDashDash(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this._emitChars("-");
				break;
			case p.LESS_THAN_SIGN:
				this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED_LESS_THAN_SIGN, this._emitChars("<");
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.SCRIPT_DATA, this._emitChars(">");
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitChars("�");
				break;
			case p.EOF:
				this._err(x.eofInScriptHtmlCommentLikeText), this._emitEOFToken();
				break;
			default: this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._emitCodePoint(e);
		}
	}
	_stateScriptDataDoubleEscapedLessThanSign(e) {
		e === p.SOLIDUS ? (this.state = g.SCRIPT_DATA_DOUBLE_ESCAPE_END, this._emitChars("/")) : (this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
	}
	_stateScriptDataDoubleEscapeEnd(e) {
		if (this.preprocessor.startsWith(Le.SCRIPT, !1) && vo(this.preprocessor.peek(Le.SCRIPT.length))) {
			this._emitCodePoint(e);
			for (let t = 0; t < Le.SCRIPT.length; t++) this._emitCodePoint(this._consume());
			this.state = g.SCRIPT_DATA_ESCAPED;
		} else this._ensureHibernation() || (this.state = g.SCRIPT_DATA_DOUBLE_ESCAPED, this._stateScriptDataDoubleEscaped(e));
	}
	_stateBeforeAttributeName(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.SOLIDUS:
			case p.GREATER_THAN_SIGN:
			case p.EOF:
				this.state = g.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
				break;
			case p.EQUALS_SIGN:
				this._err(x.unexpectedEqualsSignBeforeAttributeName), this._createAttr("="), this.state = g.ATTRIBUTE_NAME;
				break;
			default: this._createAttr(""), this.state = g.ATTRIBUTE_NAME, this._stateAttributeName(e);
		}
	}
	_stateAttributeName(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
			case p.SOLIDUS:
			case p.GREATER_THAN_SIGN:
			case p.EOF:
				this._leaveAttrName(), this.state = g.AFTER_ATTRIBUTE_NAME, this._stateAfterAttributeName(e);
				break;
			case p.EQUALS_SIGN:
				this._leaveAttrName(), this.state = g.BEFORE_ATTRIBUTE_VALUE;
				break;
			case p.QUOTATION_MARK:
			case p.APOSTROPHE:
			case p.LESS_THAN_SIGN:
				this._err(x.unexpectedCharacterInAttributeName), this.currentAttr.name += String.fromCodePoint(e);
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this.currentAttr.name += "�";
				break;
			default: this.currentAttr.name += String.fromCodePoint(On(e) ? mr(e) : e);
		}
	}
	_stateAfterAttributeName(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.SOLIDUS:
				this.state = g.SELF_CLOSING_START_TAG;
				break;
			case p.EQUALS_SIGN:
				this.state = g.BEFORE_ATTRIBUTE_VALUE;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentTagToken();
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._createAttr(""), this.state = g.ATTRIBUTE_NAME, this._stateAttributeName(e);
		}
	}
	_stateBeforeAttributeValue(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.QUOTATION_MARK:
				this.state = g.ATTRIBUTE_VALUE_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				this.state = g.ATTRIBUTE_VALUE_SINGLE_QUOTED;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.missingAttributeValue), this.state = g.DATA, this.emitCurrentTagToken();
				break;
			default: this.state = g.ATTRIBUTE_VALUE_UNQUOTED, this._stateAttributeValueUnquoted(e);
		}
	}
	_stateAttributeValueDoubleQuoted(e) {
		switch (e) {
			case p.QUOTATION_MARK:
				this.state = g.AFTER_ATTRIBUTE_VALUE_QUOTED;
				break;
			case p.AMPERSAND:
				this._startCharacterReference();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._extendRunWith("�", 0);
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._extendRun(e);
		}
	}
	_stateAttributeValueSingleQuoted(e) {
		switch (e) {
			case p.APOSTROPHE:
				this.state = g.AFTER_ATTRIBUTE_VALUE_QUOTED;
				break;
			case p.AMPERSAND:
				this._startCharacterReference();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._extendRunWith("�", 0);
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._extendRun(e);
		}
	}
	_stateAttributeValueUnquoted(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this._leaveAttrValue(), this.state = g.BEFORE_ATTRIBUTE_NAME;
				break;
			case p.AMPERSAND:
				this._startCharacterReference();
				break;
			case p.GREATER_THAN_SIGN:
				this._leaveAttrValue(), this.state = g.DATA, this.emitCurrentTagToken();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._extendRunWith("�", 0);
				break;
			case p.QUOTATION_MARK:
			case p.APOSTROPHE:
			case p.LESS_THAN_SIGN:
			case p.EQUALS_SIGN:
			case p.GRAVE_ACCENT:
				this._err(x.unexpectedCharacterInUnquotedAttributeValue), this._extendRun(e);
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._extendRun(e);
		}
	}
	_stateAfterAttributeValueQuoted(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this._leaveAttrValue(), this.state = g.BEFORE_ATTRIBUTE_NAME;
				break;
			case p.SOLIDUS:
				this._leaveAttrValue(), this.state = g.SELF_CLOSING_START_TAG;
				break;
			case p.GREATER_THAN_SIGN:
				this._leaveAttrValue(), this.state = g.DATA, this.emitCurrentTagToken();
				break;
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._err(x.missingWhitespaceBetweenAttributes), this._leaveAttrValue(), this.state = g.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
		}
	}
	_stateSelfClosingStartTag(e) {
		switch (e) {
			case p.GREATER_THAN_SIGN: {
				const t = this.currentToken;
				t.selfClosing = !0, this.state = g.DATA, this.emitCurrentTagToken();
				break;
			}
			case p.EOF:
				this._err(x.eofInTag), this._emitEOFToken();
				break;
			default: this._err(x.unexpectedSolidusInTag), this.state = g.BEFORE_ATTRIBUTE_NAME, this._stateBeforeAttributeName(e);
		}
	}
	_stateBogusComment(e) {
		const t = this.currentToken;
		switch (e) {
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentComment(t);
				break;
			case p.EOF:
				this.emitCurrentComment(t), this._emitEOFToken();
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._extendRunWith("�", 0);
				break;
			default: this._extendRun(e);
		}
	}
	_stateMarkupDeclarationOpen(e) {
		this._consumeSequenceIfMatch(Le.DASH_DASH, !0) ? (this._createCommentToken(Le.DASH_DASH.length + 1), this.state = g.COMMENT_START) : this._consumeSequenceIfMatch(Le.DOCTYPE, !1) ? (this.currentLocation = this.getCurrentLocation(Le.DOCTYPE.length + 1), this.state = g.DOCTYPE) : this._consumeSequenceIfMatch(Le.CDATA_START, !0) ? this.inForeignNode ? this.state = g.CDATA_SECTION : (this._err(x.cdataInHtmlContent), this._createCommentToken(Le.CDATA_START.length + 1), this.currentToken.data = "[CDATA[", this.state = g.BOGUS_COMMENT) : this._ensureHibernation() || (this._err(x.incorrectlyOpenedComment), this._createCommentToken(2), this.state = g.BOGUS_COMMENT, this._stateBogusComment(e));
	}
	_stateCommentStart(e) {
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.COMMENT_START_DASH;
				break;
			case p.GREATER_THAN_SIGN: {
				this._err(x.abruptClosingOfEmptyComment), this.state = g.DATA;
				const t = this.currentToken;
				this.emitCurrentComment(t);
				break;
			}
			default: this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentStartDash(e) {
		const t = this.currentToken;
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.COMMENT_END;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.abruptClosingOfEmptyComment), this.state = g.DATA, this.emitCurrentComment(t);
				break;
			case p.EOF:
				this._err(x.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: this._extendRunWith("-", -1), this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateComment(e) {
		const t = this.currentToken;
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.COMMENT_END_DASH;
				break;
			case p.LESS_THAN_SIGN:
				this._extendRunWith("<", 0), this.state = g.COMMENT_LESS_THAN_SIGN;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._extendRunWith("�", 0);
				break;
			case p.EOF:
				this._err(x.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: this._extendRun(e);
		}
	}
	_stateCommentLessThanSign(e) {
		switch (e) {
			case p.EXCLAMATION_MARK:
				this._extendRunWith("!", 0), this.state = g.COMMENT_LESS_THAN_SIGN_BANG;
				break;
			case p.LESS_THAN_SIGN:
				this._extendRunWith("<", 0);
				break;
			default: this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentLessThanSignBang(e) {
		e === p.HYPHEN_MINUS ? this.state = g.COMMENT_LESS_THAN_SIGN_BANG_DASH : (this.state = g.COMMENT, this._stateComment(e));
	}
	_stateCommentLessThanSignBangDash(e) {
		e === p.HYPHEN_MINUS ? this.state = g.COMMENT_LESS_THAN_SIGN_BANG_DASH_DASH : (this.state = g.COMMENT_END_DASH, this._stateCommentEndDash(e));
	}
	_stateCommentLessThanSignBangDashDash(e) {
		e !== p.GREATER_THAN_SIGN && e !== p.EOF && this._err(x.nestedComment), this.state = g.COMMENT_END, this._stateCommentEnd(e);
	}
	_stateCommentEndDash(e) {
		const t = this.currentToken;
		switch (e) {
			case p.HYPHEN_MINUS:
				this.state = g.COMMENT_END;
				break;
			case p.EOF:
				this._err(x.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: this._extendRunWith("-", -1), this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentEnd(e) {
		const t = this.currentToken;
		switch (e) {
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentComment(t);
				break;
			case p.EXCLAMATION_MARK:
				this.state = g.COMMENT_END_BANG;
				break;
			case p.HYPHEN_MINUS:
				this._extendRunWith("-", -2);
				break;
			case p.EOF:
				this._err(x.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: this._extendRunWith("--", -1), this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateCommentEndBang(e) {
		const t = this.currentToken;
		switch (e) {
			case p.HYPHEN_MINUS:
				this._extendRunWith("--!", -1), this.state = g.COMMENT_END_DASH;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.incorrectlyClosedComment), this.state = g.DATA, this.emitCurrentComment(t);
				break;
			case p.EOF:
				this._err(x.eofInComment), this.emitCurrentComment(t), this._emitEOFToken();
				break;
			default: this._extendRunWith("--!", -1), this.state = g.COMMENT, this._stateComment(e);
		}
	}
	_stateDoctype(e) {
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.BEFORE_DOCTYPE_NAME;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
				break;
			case p.EOF: {
				this._err(x.eofInDoctype), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			}
			default: this._err(x.missingWhitespaceBeforeDoctypeName), this.state = g.BEFORE_DOCTYPE_NAME, this._stateBeforeDoctypeName(e);
		}
	}
	_stateBeforeDoctypeName(e) {
		if (On(e)) this._createDoctypeToken(String.fromCharCode(mr(e))), this.state = g.DOCTYPE_NAME;
		else switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), this._createDoctypeToken("�"), this.state = g.DOCTYPE_NAME;
				break;
			case p.GREATER_THAN_SIGN: {
				this._err(x.missingDoctypeName), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			}
			case p.EOF: {
				this._err(x.eofInDoctype), this._createDoctypeToken(null);
				const t = this.currentToken;
				t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			}
			default: this._createDoctypeToken(String.fromCodePoint(e)), this.state = g.DOCTYPE_NAME;
		}
	}
	_stateDoctypeName(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.AFTER_DOCTYPE_NAME;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.name += "�";
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.name += String.fromCodePoint(On(e) ? mr(e) : e);
		}
	}
	_stateAfterDoctypeName(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._consumeSequenceIfMatch(Le.PUBLIC, !1) ? this.state = g.AFTER_DOCTYPE_PUBLIC_KEYWORD : this._consumeSequenceIfMatch(Le.SYSTEM, !1) ? this.state = g.AFTER_DOCTYPE_SYSTEM_KEYWORD : this._ensureHibernation() || (this._err(x.invalidCharacterSequenceAfterDoctypeName), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e));
		}
	}
	_stateAfterDoctypePublicKeyword(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.BEFORE_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case p.QUOTATION_MARK:
				this._err(x.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = g.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				this._err(x.missingWhitespaceAfterDoctypePublicKeyword), t.publicId = "", this.state = g.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBeforeDoctypePublicIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.QUOTATION_MARK:
				t.publicId = "", this.state = g.DOCTYPE_PUBLIC_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				t.publicId = "", this.state = g.DOCTYPE_PUBLIC_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.missingDoctypePublicIdentifier), t.forceQuirks = !0, this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypePublicIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateDoctypePublicIdentifierDoubleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case p.QUOTATION_MARK:
				this.state = g.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.publicId += "�";
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.publicId += String.fromCodePoint(e);
		}
	}
	_stateDoctypePublicIdentifierSingleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case p.APOSTROPHE:
				this.state = g.AFTER_DOCTYPE_PUBLIC_IDENTIFIER;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.publicId += "�";
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.abruptDoctypePublicIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.publicId += String.fromCodePoint(e);
		}
	}
	_stateAfterDoctypePublicIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.BETWEEN_DOCTYPE_PUBLIC_AND_SYSTEM_IDENTIFIERS;
				break;
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.QUOTATION_MARK:
				this._err(x.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				this._err(x.missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers), t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBetweenDoctypePublicAndSystemIdentifiers(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.QUOTATION_MARK:
				t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateAfterDoctypeSystemKeyword(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED:
				this.state = g.BEFORE_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case p.QUOTATION_MARK:
				this._err(x.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				this._err(x.missingWhitespaceAfterDoctypeSystemKeyword), t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBeforeDoctypeSystemIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.QUOTATION_MARK:
				t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_DOUBLE_QUOTED;
				break;
			case p.APOSTROPHE:
				t.systemId = "", this.state = g.DOCTYPE_SYSTEM_IDENTIFIER_SINGLE_QUOTED;
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.missingDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.DATA, this.emitCurrentDoctype(t);
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.missingQuoteBeforeDoctypeSystemIdentifier), t.forceQuirks = !0, this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateDoctypeSystemIdentifierDoubleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case p.QUOTATION_MARK:
				this.state = g.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.systemId += "�";
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.systemId += String.fromCodePoint(e);
		}
	}
	_stateDoctypeSystemIdentifierSingleQuoted(e) {
		const t = this.currentToken;
		switch (e) {
			case p.APOSTROPHE:
				this.state = g.AFTER_DOCTYPE_SYSTEM_IDENTIFIER;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter), t.systemId += "�";
				break;
			case p.GREATER_THAN_SIGN:
				this._err(x.abruptDoctypeSystemIdentifier), t.forceQuirks = !0, this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: t.systemId += String.fromCodePoint(e);
		}
	}
	_stateAfterDoctypeSystemIdentifier(e) {
		const t = this.currentToken;
		switch (e) {
			case p.SPACE:
			case p.LINE_FEED:
			case p.TABULATION:
			case p.FORM_FEED: break;
			case p.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.EOF:
				this._err(x.eofInDoctype), t.forceQuirks = !0, this.emitCurrentDoctype(t), this._emitEOFToken();
				break;
			default: this._err(x.unexpectedCharacterAfterDoctypeSystemIdentifier), this.state = g.BOGUS_DOCTYPE, this._stateBogusDoctype(e);
		}
	}
	_stateBogusDoctype(e) {
		const t = this.currentToken;
		switch (e) {
			case p.GREATER_THAN_SIGN:
				this.emitCurrentDoctype(t), this.state = g.DATA;
				break;
			case p.NULL:
				this._err(x.unexpectedNullCharacter);
				break;
			case p.EOF: this.emitCurrentDoctype(t), this._emitEOFToken();
		}
	}
	_stateCdataSection(e) {
		switch (e) {
			case p.RIGHT_SQUARE_BRACKET:
				this.state = g.CDATA_SECTION_BRACKET;
				break;
			case p.EOF:
				this._err(x.eofInCdata), this._emitEOFToken();
				break;
			default: this._emitCodePoint(e);
		}
	}
	_stateCdataSectionBracket(e) {
		e === p.RIGHT_SQUARE_BRACKET ? this.state = g.CDATA_SECTION_END : (this._emitChars("]", -1), this.state = g.CDATA_SECTION, this._stateCdataSection(e));
	}
	_stateCdataSectionEnd(e) {
		switch (e) {
			case p.GREATER_THAN_SIGN:
				this.state = g.DATA;
				break;
			case p.RIGHT_SQUARE_BRACKET:
				this._emitChars("]", -2);
				break;
			default: this._emitChars("]]", -1), this.state = g.CDATA_SECTION, this._stateCdataSection(e);
		}
	}
	_stateCharacterReference() {
		let e = this.entityDecoder.write(this.preprocessor.html, this.preprocessor.pos);
		if (e < 0) if (this.preprocessor.lastChunkWritten) e = this.entityDecoder.end();
		else {
			this.active = !1, this.preprocessor.pos = this.preprocessor.html.length - 1, this.consumedAfterSnapshot = 0, this.preprocessor.endOfChunkHit = !0;
			return;
		}
		e === 0 ? (this.preprocessor.pos = this.entityStartPos, this._flushCodePointConsumedAsCharacterReference(p.AMPERSAND), this.state = !this._isCharacterReferenceInAttribute() && Mo(this.preprocessor.peek(1)) ? g.AMBIGUOUS_AMPERSAND : this.returnState) : this.state = this.returnState;
	}
	_stateAmbiguousAmpersand(e) {
		Mo(e) ? this._flushCodePointConsumedAsCharacterReference(e) : (e === p.SEMICOLON && this._err(x.unknownNamedCharacterReference), this.state = this.returnState, this._callState(e));
	}
};
const kc = /* @__PURE__ */ new Set([
	u.DD,
	u.DT,
	u.LI,
	u.OPTGROUP,
	u.OPTION,
	u.P,
	u.RB,
	u.RP,
	u.RT,
	u.RTC
]), Uo = /* @__PURE__ */ new Set([
	...kc,
	u.CAPTION,
	u.COLGROUP,
	u.TBODY,
	u.TD,
	u.TFOOT,
	u.TH,
	u.THEAD,
	u.TR
]), z_ = 64, Un = 256, _t = 512, rn = 768, yi = [
	u.H1,
	u.H2,
	u.H3,
	u.H4,
	u.H5,
	u.H6
], ms = [
	u.TBODY,
	u.TFOOT,
	u.THEAD
], W_ = [
	u.TR,
	u.TEMPLATE,
	u.HTML
], V_ = [
	...ms,
	u.TEMPLATE,
	u.HTML
], G_ = [
	u.TABLE,
	u.TEMPLATE,
	u.HTML
], Q_ = [u.TD, u.TH], kn = 1, pr = 2, kt = 4, Hn = 8, Nr = 16, xt = 32, Xe = new Uint8Array(rn);
for (const [e, t] of [
	[$.HTML, 0],
	[$.SVG, Un],
	[$.MATHML, _t]
]) for (const n of Oc[e]) Xe[t + n] = e === $.HTML && (n === u.ADDRESS || n === u.DIV || n === u.P) ? kn : 3;
for (const e of [
	u.APPLET,
	u.CAPTION,
	u.HTML,
	u.MARQUEE,
	u.OBJECT,
	u.TABLE,
	u.TD,
	u.TEMPLATE,
	u.TH,
	Un + u.DESC,
	Un + u.FOREIGN_OBJECT,
	Un + u.TITLE,
	_t + u.ANNOTATION_XML,
	_t + u.MI,
	_t + u.MN,
	_t + u.MO,
	_t + u.MS,
	_t + u.MTEXT
]) Xe[e] |= 28;
Xe[u.OL] |= Hn;
Xe[u.UL] |= Hn;
Xe[u.BUTTON] |= Nr;
Xe[u.TABLE] |= xt;
Xe[u.HTML] |= xt;
const wt = new Uint8Array(rn);
for (const e of [
	u.A,
	u.B,
	u.BIG,
	u.CODE,
	u.EM,
	u.FONT,
	u.I,
	u.NOBR,
	u.S,
	u.SMALL,
	u.STRIKE,
	u.STRONG,
	u.TT,
	u.U
]) wt[e] = 1;
function Tr(e, t) {
	if (t === u.UNKNOWN) return -1;
	switch (e) {
		case $.HTML: return t;
		case $.SVG: return Un + t;
		case $.MATHML: return _t + t;
		default: return -1;
	}
}
var K_ = class {
	get currentTmplContentOrNode() {
		return this._isInTemplate() ? this.treeAdapter.getTemplateContent(this.current) : this.current;
	}
	constructor(e, t, n) {
		this.treeAdapter = t, this.handler = n, this.items = [], this.tagIDs = [], this.stackTop = -1, this.depth = 0, this.tmplCount = 0, this.currentTagId = u.UNKNOWN, this.indexed = !1, this.below = [], this.above = [], this.keys = [], this.keyPrev = [], this.keyNext = [], this.keyTops = /* @__PURE__ */ new Int32Array(0), this.specials = [], this.listItemBoundaries = [], this.scopeBoundaries = [], this.htmlSlots = [], this.formattingSlots = /* @__PURE__ */ new Map(), this.current = e;
	}
	_indexOf(e) {
		if (this.indexed) {
			const t = this.formattingSlots.get(e);
			if (t !== void 0) return t;
			if (wt[cn(this.treeAdapter.getTagName(e))]) return -1;
		}
		return this.items.lastIndexOf(e, this.stackTop);
	}
	slotBelow(e) {
		return this.indexed ? this.below[e] : e - 1;
	}
	slotAbove(e) {
		return this.indexed ? this.above[e] : e === this.stackTop ? -1 : e + 1;
	}
	_isInTemplate() {
		return this.currentTagId === u.TEMPLATE && this.treeAdapter.getNamespaceURI(this.current) === $.HTML;
	}
	_updateCurrentElement() {
		this.current = this.items[this.stackTop], this.currentTagId = this.tagIDs[this.stackTop];
	}
	_nameKey(e, t, n) {
		var r, i;
		const s = `${e} ${t}`;
		let a = (r = this.nameKeys) === null || r === void 0 ? void 0 : r.get(s);
		if (a === void 0 && n && ((i = this.nameKeys) !== null && i !== void 0 || (this.nameKeys = /* @__PURE__ */ new Map()), a = rn + this.nameKeys.size, this.nameKeys.set(s, a), a === this.keyTops.length)) {
			const o = new Int32Array(2 * a).fill(-1);
			o.set(this.keyTops), this.keyTops = o;
		}
		return a ?? -1;
	}
	_indexAll() {
		this.indexed = !0, this.keyTops = new Int32Array(rn).fill(-1);
		for (let e = 0; e <= this.stackTop; e++) this._index(e, e - 1);
	}
	_index(e, t) {
		const n = this.items[e], r = this.tagIDs[e], i = this.treeAdapter.getNamespaceURI(n);
		let s = Tr(i, r);
		s === -1 && (s = this._nameKey(i, this.treeAdapter.getTagName(n), !0));
		const a = this.keyTops[s];
		this.keys[e] = s, this.keyPrev[e] = a, this.keyNext[e] = -1, a !== -1 && (this.keyNext[a] = e), this.keyTops[s] = e, this.above[e] = -1, this._link(e, t, i === $.HTML), wt[r] && this.formattingSlots.set(n, e);
	}
	_link(e, t, n) {
		const r = this.keys[e], i = r < rn ? Xe[r] : 0;
		this.below[e] = t, t === -1 ? (this.specials[e] = i & kn, this.listItemBoundaries[e] = (i & pr) >> 1, this.scopeBoundaries[e] = (i & kt) >> 2, this.htmlSlots[e] = n ? e : -1) : (this.above[t] = e, this.specials[e] = this.specials[t] + (i & kn), this.listItemBoundaries[e] = this.listItemBoundaries[t] + ((i & pr) >> 1), this.scopeBoundaries[e] = this.scopeBoundaries[t] + ((i & kt) >> 2), this.htmlSlots[e] = n ? e : this.htmlSlots[t]);
	}
	_unindex(e) {
		const t = this.keys[e], n = this.keyPrev[e], r = this.keyNext[e];
		n !== -1 && (this.keyNext[n] = r), r === -1 ? this.keyTops[t] = n : this.keyPrev[r] = n, wt[this.tagIDs[e]] && this.formattingSlots.delete(this.items[e]);
	}
	_move(e, t) {
		const n = this.items[e], r = this.keys[e], i = this.keyPrev[e], s = this.keyNext[e];
		this.items[t] = n, this.tagIDs[t] = this.tagIDs[e], this.keys[t] = r, this.keyPrev[t] = i, this.keyNext[t] = s, i !== -1 && (this.keyNext[i] = t), s === -1 ? this.keyTops[r] = t : this.keyPrev[s] = t, wt[this.tagIDs[t]] && this.formattingSlots.set(n, t);
	}
	indexOfTopmost(e) {
		if (this.indexed) return this.keyTops[e];
		for (let t = this.stackTop; t >= 0; t--) if (this.tagIDs[t] === e && this.treeAdapter.getNamespaceURI(this.items[t]) === $.HTML) return t;
		return -1;
	}
	indexOfTopmostOf(e) {
		if (this.indexed) {
			let t = -1;
			for (const n of e) this.keyTops[n] > t && (t = this.keyTops[n]);
			return t;
		}
		for (let t = this.stackTop; t >= 0; t--) if (e.includes(this.tagIDs[t]) && this.treeAdapter.getNamespaceURI(this.items[t]) === $.HTML) return t;
		return -1;
	}
	indexOfTopmostByName(e, t) {
		if (this.indexed) {
			let n = Tr(e, cn(t));
			return n === -1 && (n = this._nameKey(e, t, !1)), n === -1 ? -1 : this.keyTops[n];
		}
		for (let n = this.stackTop; n >= 0; n--) {
			const r = this.items[n];
			if (this.treeAdapter.getTagName(r) === t && this.treeAdapter.getNamespaceURI(r) === e) return n;
		}
		return -1;
	}
	indexOfTopmostHtmlElement() {
		if (this.indexed) return this.stackTop === -1 ? -1 : this.htmlSlots[this.stackTop];
		let e = this.stackTop;
		for (; e >= 0 && this.treeAdapter.getNamespaceURI(this.items[e]) !== $.HTML;) e--;
		return e;
	}
	_hasAbove(e, t) {
		for (let n = this.stackTop; n > e; n--) {
			const r = Tr(this.treeAdapter.getNamespaceURI(this.items[n]), this.tagIDs[n]);
			if (r !== -1 && Xe[r] & t) return !0;
		}
		return !1;
	}
	hasSpecialElementAbove(e) {
		return this.indexed ? this.specials[this.stackTop] !== this.specials[e] : this._hasAbove(e, kn);
	}
	hasListItemBoundaryAbove(e) {
		return this.indexed ? this.listItemBoundaries[this.stackTop] !== this.listItemBoundaries[e] : this._hasAbove(e, pr);
	}
	push(e, t) {
		const n = this.stackTop;
		this.stackTop++, this.depth++, this.items[this.stackTop] = e, this.current = e, this.tagIDs[this.stackTop] = t, this.currentTagId = t, this.indexed ? this._index(this.stackTop, n) : this.depth === z_ && this._indexAll(), this._isInTemplate() && this.tmplCount++, this.handler.onItemPush(e, t, !0);
	}
	_popCurrent() {
		this.tmplCount > 0 && this._isInTemplate() && this.tmplCount--, this.indexed ? (this._unindex(this.stackTop), this.stackTop = this.below[this.stackTop], this.stackTop !== -1 && (this.above[this.stackTop] = -1)) : this.stackTop--, this.depth--, this._updateCurrentElement();
	}
	pop() {
		const e = this.current;
		this._popCurrent(), this.handler.onItemPop(e, !0);
	}
	replace(e, t) {
		const n = this._indexOf(e);
		this.items[n] = t, this.indexed && wt[this.tagIDs[n]] && (this.formattingSlots.delete(e), this.formattingSlots.set(t, n)), n === this.stackTop && (this.current = t);
	}
	replaceFormattingElement(e, t, n, r) {
		const i = this.items[e];
		if (!this.indexed) {
			this.items.splice(e, 1), this.tagIDs.splice(e, 1), this.handler.onItemPop(i, !1), this.items.splice(t, 0, n), this.tagIDs.splice(t, 0, r), t === this.stackTop && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, t === this.stackTop);
			return;
		}
		const s = this.keys[e], a = this.below[e], o = this.above[t], l = [];
		for (let d = this.above[e]; d !== t; d = this.above[d]) l.push(d);
		const h = this.keyNext[e];
		this._unindex(e), this.items[e] = void 0, this.handler.onItemPop(i, !1);
		let E = t - 1;
		for (; l.length > 0 && l[l.length - 1] === E;) l.pop(), E--;
		for (let d = E + 1; d <= t; d++) this._move(d, d - 1);
		const f = h === -1 ? this.keyTops[s] : this.keyPrev[h];
		this.items[t] = n, this.tagIDs[t] = r, this.keys[t] = s, this.keyPrev[t] = f, this.keyNext[t] = h, f !== -1 && (this.keyNext[f] = t), h === -1 ? this.keyTops[s] = t : this.keyPrev[h] = t, wt[r] && this.formattingSlots.set(n, t);
		let m = a;
		for (const d of l) this._link(d, m, !0), m = d;
		for (let d = E; d < t; d++) this._link(d, m, !0), m = d;
		this._link(t, m, !0), o === -1 && this._updateCurrentElement(), this.current && this.currentTagId !== void 0 && this.handler.onItemPush(this.current, this.currentTagId, o === -1);
	}
	popUntilTagNamePopped(e) {
		this.shortenToLength(Math.max(this.indexOfTopmost(e), 0));
	}
	shortenToLength(e) {
		for (; this.stackTop >= e;) {
			const t = this.current;
			this._popCurrent(), this.handler.onItemPop(t, this.stackTop < e);
		}
	}
	popUntilElementPopped(e) {
		const t = this._indexOf(e);
		this.shortenToLength(Math.max(t, 0));
	}
	popUntilNumberedHeaderPopped() {
		this.shortenToLength(Math.max(this.indexOfTopmostOf(yi), 0));
	}
	popUntilTableCellPopped() {
		this.shortenToLength(Math.max(this.indexOfTopmostOf(Q_), 0));
	}
	popAllUpToHtmlElement() {
		this.tmplCount = 0, this.shortenToLength(1);
	}
	clearBackToTableContext() {
		this.shortenToLength(this.indexOfTopmostOf(G_) + 1);
	}
	clearBackToTableBodyContext() {
		this.shortenToLength(this.indexOfTopmostOf(V_) + 1);
	}
	clearBackToTableRowContext() {
		this.shortenToLength(this.indexOfTopmostOf(W_) + 1);
	}
	remove(e) {
		const t = this._indexOf(e);
		t !== -1 && this.removeAt(t);
	}
	removeAt(e) {
		if (e === this.stackTop) {
			this.pop();
			return;
		}
		const t = this.items[e];
		if (this.depth--, this.indexed) {
			const n = this.keys[e] < rn ? Xe[this.keys[e]] : 0, r = this.below[e], i = this.above[e];
			if (this._unindex(e), this.items[e] = void 0, this.below[i] = r, r !== -1 && (this.above[r] = i), n !== 0) for (let a = i; a !== -1; a = this.above[a]) this.specials[a] -= n & kn, this.listItemBoundaries[a] -= (n & pr) >> 1, this.scopeBoundaries[a] -= (n & kt) >> 2;
			const s = r === -1 ? -1 : this.htmlSlots[r];
			for (let a = i; a !== -1 && this.htmlSlots[a] === e; a = this.above[a]) this.htmlSlots[a] = s;
		} else this.items.splice(e, 1), this.tagIDs.splice(e, 1), this.stackTop--, this._updateCurrentElement();
		this.handler.onItemPop(t, !1);
	}
	tryPeekProperlyNestedBodyElement() {
		return this.stackTop >= 1 && this.tagIDs[1] === u.BODY ? this.items[1] : null;
	}
	contains(e) {
		return this._indexOf(e) > -1;
	}
	getCommonAncestor(e) {
		const t = this._indexOf(e), n = t === -1 ? -1 : this.slotBelow(t);
		return n === -1 ? null : this.items[n];
	}
	isRootHtmlElementCurrent() {
		return this.stackTop === 0 && this.tagIDs[0] === u.HTML;
	}
	_isInScope(e, t) {
		let n = -1;
		switch (t) {
			case Hn:
				n = Math.max(this.keyTops[u.OL], this.keyTops[u.UL]);
				break;
			case Nr:
				n = this.keyTops[u.BUTTON];
				break;
			case xt: return n = Math.max(this.keyTops[u.TABLE], this.keyTops[u.HTML]), e === -1 ? n === -1 : e >= n;
		}
		return e === -1 ? n === -1 && (this.stackTop === -1 || this.scopeBoundaries[this.stackTop] === 0) : e >= n && this.scopeBoundaries[this.stackTop] === this.scopeBoundaries[e];
	}
	_scanScope(e, t, n, r) {
		for (let i = this.stackTop; i >= 0; i--) {
			const s = Tr(this.treeAdapter.getNamespaceURI(this.items[i]), this.tagIDs[i]);
			if (s !== -1) {
				if ((t ? t.includes(s) : s === e) && (!r || this.items[i] === r)) return !0;
				if (Xe[s] & n) return !1;
			}
		}
		return !0;
	}
	hasInScope(e, t) {
		return this.indexed ? this._isInScope(t ? this._indexOf(t) : this.keyTops[e], kt) : this._scanScope(e, null, kt, t);
	}
	hasInListItemScope(e) {
		return this.indexed ? this._isInScope(this.keyTops[e], Hn) : this._scanScope(e, null, Hn);
	}
	hasInButtonScope(e) {
		return this.indexed ? this._isInScope(this.keyTops[e], Nr) : this._scanScope(e, null, Nr);
	}
	hasNumberedHeaderInScope() {
		return this.indexed ? this._isInScope(this.indexOfTopmostOf(yi), kt) : this._scanScope(u.UNKNOWN, yi, kt);
	}
	hasInTableScope(e) {
		return this.indexed ? this._isInScope(this.keyTops[e], xt) : this._scanScope(e, null, xt);
	}
	hasTableBodyContextInTableScope() {
		return this.indexed ? this._isInScope(this.indexOfTopmostOf(ms), xt) : this._scanScope(u.UNKNOWN, ms, xt);
	}
	hasInSelectScope(e) {
		for (let t = this.stackTop; t >= 0; t = this.slotBelow(t)) if (this.treeAdapter.getNamespaceURI(this.items[t]) === $.HTML) switch (this.tagIDs[t]) {
			case e: return !0;
			case u.OPTION:
			case u.OPTGROUP: break;
			default: return !1;
		}
		return !0;
	}
	generateImpliedEndTags() {
		for (; this.currentTagId !== void 0 && kc.has(this.currentTagId) && this.treeAdapter.getNamespaceURI(this.current) === $.HTML;) this.pop();
	}
	generateImpliedEndTagsThoroughly() {
		for (; this.currentTagId !== void 0 && Uo.has(this.currentTagId) && this.treeAdapter.getNamespaceURI(this.current) === $.HTML;) this.pop();
	}
	generateImpliedEndTagsWithExclusion(e) {
		for (; this.currentTagId !== void 0 && this.currentTagId !== e && Uo.has(this.currentTagId) && this.treeAdapter.getNamespaceURI(this.current) === $.HTML;) this.pop();
	}
};
const Ho = 3;
var Ve;
(function(e) {
	e[e.Marker = 0] = "Marker", e[e.Element = 1] = "Element";
})(Ve || (Ve = {}));
var X_ = class {
	constructor() {
		this.newest = null, this.bookmark = null, this.index = null, this.elementEntries = /* @__PURE__ */ new Map();
	}
	_insertElementEntry(e, t, n) {
		const r = n === null ? null : n.newer, i = {
			type: Ve.Element,
			element: e,
			token: t,
			older: n,
			newer: r,
			ark: null,
			olderSameTag: null,
			newerSameTag: null
		};
		return r === null ? this.newest = i : r.older = i, n !== null && (n.newer = i), this.index === null ? null : this._addToIndex(this.index, i);
	}
	_addToIndex(e, t) {
		const { tagName: n, attrs: r } = t.token, i = n + r.map(({ name: o, value: l }) => `\0${o}\0${l}`).sort().join("");
		let s = e.arks.get(i);
		s === void 0 && (s = {
			entries: [],
			key: i
		}, e.arks.set(i, s)), s.entries.push(t), t.ark = s, this.elementEntries.set(t.element, t);
		let a = e.tagNames.get(n);
		return a === void 0 && (a = { olderSameTag: null }, e.tagNames.set(n, a)), t.olderSameTag = a.olderSameTag, t.newerSameTag = a, a.olderSameTag !== null && (a.olderSameTag.newerSameTag = t), a.olderSameTag = t, s;
	}
	insertMarker() {
		if (this.index === null) for (let t = this.newest; t !== null && t.type === Ve.Element; t = t.older) this.elementEntries.set(t.element, t);
		const e = {
			type: Ve.Marker,
			older: this.newest,
			newer: null,
			outerIndex: this.index
		};
		this.newest !== null && (this.newest.newer = e), this.newest = e, this.index = null;
	}
	pushElement(e, t) {
		if (this.index === null) {
			let r = null, i = 0;
			for (let s = this.newest; s !== null && s.type === Ve.Element; s = s.older) r = s, i++;
			if (i >= Ho) {
				this.index = {
					arks: /* @__PURE__ */ new Map(),
					tagNames: /* @__PURE__ */ new Map()
				};
				for (let s = r; s !== null && s.type === Ve.Element; s = s.newer) this._addToIndex(this.index, s);
			}
		}
		const n = this._insertElementEntry(e, t, this.newest);
		n !== null && n.entries.length > Ho && this.removeEntry(n.entries[0]);
	}
	insertElementAfterBookmark(e, t) {
		const { bookmark: n } = this;
		this.bookmark = null, this._insertElementEntry(e, t, n);
	}
	removeEntry(e) {
		var t;
		if (!(e.newer === null ? this.newest !== e : e.newer.older !== e)) {
			if (this.elementEntries.delete(e.element), e.newer === null ? this.newest = e.older : e.newer.older = e.older, e.older !== null && (e.older.newer = e.newer), e.ark !== null) {
				const { entries: n, key: r } = e.ark;
				n.splice(n.indexOf(e), 1), n.length === 0 && ((t = this.index) === null || t === void 0 || t.arks.delete(r));
			}
			e.newerSameTag !== null && (e.newerSameTag.olderSameTag = e.olderSameTag, e.olderSameTag !== null && (e.olderSameTag.newerSameTag = e.newerSameTag));
		}
	}
	replaceElement(e, t) {
		this.elementEntries.delete(e.element) && this.elementEntries.set(t, e), e.element = t;
	}
	clearToLastMarker() {
		let e = this.newest;
		for (; e !== null && e.type === Ve.Element; e = e.older) this.elementEntries.delete(e.element);
		this.newest = e === null ? null : e.older, this.index = e === null ? null : e.outerIndex, this.newest !== null && (this.newest.newer = null);
	}
	getElementEntryInScopeWithTagName(e) {
		var t, n;
		if (this.index !== null) return (n = (t = this.index.tagNames.get(e)) === null || t === void 0 ? void 0 : t.olderSameTag) !== null && n !== void 0 ? n : null;
		for (let r = this.newest; r !== null && r.type === Ve.Element; r = r.older) if (r.token.tagName === e) return r;
		return null;
	}
	getElementEntry(e) {
		if (this.index === null) {
			for (let t = this.newest; t !== null && t.type === Ve.Element; t = t.older) if (t.element === e) return t;
		}
		return this.elementEntries.get(e);
	}
};
const Li = /* @__PURE__ */ new WeakMap(), At = {
	createDocument() {
		return {
			nodeName: "#document",
			mode: Ke.NO_QUIRKS,
			childNodes: []
		};
	},
	createDocumentFragment() {
		return {
			nodeName: "#document-fragment",
			childNodes: []
		};
	},
	createElement(e, t, n) {
		return {
			nodeName: e,
			tagName: e,
			attrs: n,
			namespaceURI: t,
			childNodes: [],
			parentNode: null
		};
	},
	createCommentNode(e) {
		return {
			nodeName: "#comment",
			data: e,
			parentNode: null
		};
	},
	createTextNode(e) {
		return {
			nodeName: "#text",
			value: e,
			parentNode: null
		};
	},
	appendChild(e, t) {
		e.childNodes.push(t), t.parentNode = e;
	},
	insertBefore(e, t, n) {
		const { childNodes: r } = e, i = r[r.length - 1] === n ? r.length - 1 : r.indexOf(n);
		r.splice(i, 0, t), t.parentNode = e;
	},
	setTemplateContent(e, t) {
		e.content = t;
	},
	getTemplateContent(e) {
		return e.content;
	},
	setDocumentType(e, t, n, r) {
		const i = e.childNodes.find((s) => s.nodeName === "#documentType");
		if (i) i.name = t, i.publicId = n, i.systemId = r;
		else {
			const s = {
				nodeName: "#documentType",
				name: t,
				publicId: n,
				systemId: r,
				parentNode: null
			};
			At.appendChild(e, s);
		}
	},
	setDocumentMode(e, t) {
		e.mode = t;
	},
	getDocumentMode(e) {
		return e.mode;
	},
	detachNode(e) {
		if (e.parentNode) {
			const { childNodes: t } = e.parentNode, n = t[t.length - 1] === e ? t.length - 1 : t.indexOf(e);
			t.splice(n, 1), e.parentNode = null;
		}
	},
	insertText(e, t) {
		if (e.childNodes.length > 0) {
			const n = e.childNodes[e.childNodes.length - 1];
			if (At.isTextNode(n)) {
				n.value += t;
				return;
			}
		}
		At.appendChild(e, At.createTextNode(t));
	},
	insertTextBefore(e, t, n) {
		const { childNodes: r } = e, i = r[(r[r.length - 1] === n ? r.length - 1 : r.indexOf(n)) - 1];
		i && At.isTextNode(i) ? i.value += t : At.insertBefore(e, At.createTextNode(t), n);
	},
	adoptAttributes(e, t) {
		if (t.length === 0 || t === e.attrs) return;
		const n = Li.get(e.attrs), r = n?.size === e.attrs.length && t.every(({ name: a }) => {
			var o;
			const l = n.get(a);
			return l === void 0 || ((o = e.attrs[l]) === null || o === void 0 ? void 0 : o.name) === a;
		}), i = r ? n : /* @__PURE__ */ new Map();
		if (!r) {
			for (let a = 0; a < e.attrs.length; a++) {
				const o = e.attrs[a];
				o !== void 0 && i.set(o.name, a);
			}
			Li.set(e.attrs, i);
		}
		const s = e.attrs.length;
		for (let a = 0; a < t.length; a++) i.has(t[a].name) || e.attrs.push(t[a]);
		for (let a = s; a < e.attrs.length; a++) i.set(e.attrs[a].name, a);
		i.size !== e.attrs.length && Li.delete(e.attrs);
	},
	getFirstChild(e) {
		return e.childNodes[0];
	},
	getChildNodes(e) {
		return e.childNodes;
	},
	getParentNode(e) {
		return e.parentNode;
	},
	getAttrList(e) {
		return e.attrs;
	},
	getTagName(e) {
		return e.tagName;
	},
	getNamespaceURI(e) {
		return e.namespaceURI;
	},
	getTextNodeContent(e) {
		return e.value;
	},
	getCommentNodeContent(e) {
		return e.data;
	},
	getDocumentTypeNodeName(e) {
		return e.name;
	},
	getDocumentTypeNodePublicId(e) {
		return e.publicId;
	},
	getDocumentTypeNodeSystemId(e) {
		return e.systemId;
	},
	isTextNode(e) {
		return e.nodeName === "#text";
	},
	isCommentNode(e) {
		return e.nodeName === "#comment";
	},
	isDocumentTypeNode(e) {
		return e.nodeName === "#documentType";
	},
	isElementNode(e) {
		return Object.prototype.hasOwnProperty.call(e, "tagName");
	},
	setNodeSourceCodeLocation(e, t) {
		e.sourceCodeLocation = t;
	},
	getNodeSourceCodeLocation(e) {
		return e.sourceCodeLocation;
	},
	updateNodeSourceCodeLocation(e, t) {
		e.sourceCodeLocation = {
			...e.sourceCodeLocation,
			...t
		};
	}
}, Rc = "html", j_ = "about:legacy-compat", J_ = "http://www.ibm.com/data/dtd/v11/ibmxhtml1-transitional.dtd", Bc = [
	"+//silmaril//dtd html pro v0r11 19970101//",
	"-//as//dtd html 3.0 aswedit + extensions//",
	"-//advasoft ltd//dtd html 3.0 aswedit + extensions//",
	"-//ietf//dtd html 2.0 level 1//",
	"-//ietf//dtd html 2.0 level 2//",
	"-//ietf//dtd html 2.0 strict level 1//",
	"-//ietf//dtd html 2.0 strict level 2//",
	"-//ietf//dtd html 2.0 strict//",
	"-//ietf//dtd html 2.0//",
	"-//ietf//dtd html 2.1e//",
	"-//ietf//dtd html 3.0//",
	"-//ietf//dtd html 3.2 final//",
	"-//ietf//dtd html 3.2//",
	"-//ietf//dtd html 3//",
	"-//ietf//dtd html level 0//",
	"-//ietf//dtd html level 1//",
	"-//ietf//dtd html level 2//",
	"-//ietf//dtd html level 3//",
	"-//ietf//dtd html strict level 0//",
	"-//ietf//dtd html strict level 1//",
	"-//ietf//dtd html strict level 2//",
	"-//ietf//dtd html strict level 3//",
	"-//ietf//dtd html strict//",
	"-//ietf//dtd html//",
	"-//metrius//dtd metrius presentational//",
	"-//microsoft//dtd internet explorer 2.0 html strict//",
	"-//microsoft//dtd internet explorer 2.0 html//",
	"-//microsoft//dtd internet explorer 2.0 tables//",
	"-//microsoft//dtd internet explorer 3.0 html strict//",
	"-//microsoft//dtd internet explorer 3.0 html//",
	"-//microsoft//dtd internet explorer 3.0 tables//",
	"-//netscape comm. corp.//dtd html//",
	"-//netscape comm. corp.//dtd strict html//",
	"-//o'reilly and associates//dtd html 2.0//",
	"-//o'reilly and associates//dtd html extended 1.0//",
	"-//o'reilly and associates//dtd html extended relaxed 1.0//",
	"-//sq//dtd html 2.0 hotmetal + extensions//",
	"-//softquad software//dtd hotmetal pro 6.0::19990601::extensions to html 4.0//",
	"-//softquad//dtd hotmetal pro 4.0::19971010::extensions to html 4.0//",
	"-//spyglass//dtd html 2.0 extended//",
	"-//sun microsystems corp.//dtd hotjava html//",
	"-//sun microsystems corp.//dtd hotjava strict html//",
	"-//w3c//dtd html 3 1995-03-24//",
	"-//w3c//dtd html 3.2 draft//",
	"-//w3c//dtd html 3.2 final//",
	"-//w3c//dtd html 3.2//",
	"-//w3c//dtd html 3.2s draft//",
	"-//w3c//dtd html 4.0 frameset//",
	"-//w3c//dtd html 4.0 transitional//",
	"-//w3c//dtd html experimental 19960712//",
	"-//w3c//dtd html experimental 970421//",
	"-//w3c//dtd w3 html//",
	"-//w3o//dtd w3 html 3.0//",
	"-//webtechs//dtd mozilla html 2.0//",
	"-//webtechs//dtd mozilla html//"
], Z_ = [
	...Bc,
	"-//w3c//dtd html 4.01 frameset//",
	"-//w3c//dtd html 4.01 transitional//"
], e1 = /* @__PURE__ */ new Set([
	"-//w3o//dtd w3 html strict 3.0//en//",
	"-/w3c/dtd html 4.0 transitional/en",
	"html"
]), Pc = ["-//w3c//dtd xhtml 1.0 frameset//", "-//w3c//dtd xhtml 1.0 transitional//"], t1 = [
	...Pc,
	"-//w3c//dtd html 4.01 frameset//",
	"-//w3c//dtd html 4.01 transitional//"
];
function $o(e, t) {
	return t.some((n) => e.startsWith(n));
}
function n1(e) {
	return e.name === Rc && e.publicId === null && (e.systemId === null || e.systemId === j_);
}
function r1(e) {
	if (e.name !== Rc) return Ke.QUIRKS;
	const { systemId: t } = e;
	if (t && t.toLowerCase() === J_) return Ke.QUIRKS;
	let { publicId: n } = e;
	if (n !== null) {
		if (n = n.toLowerCase(), e1.has(n)) return Ke.QUIRKS;
		let r = t === null ? Z_ : Bc;
		if ($o(n, r)) return Ke.QUIRKS;
		if (r = t === null ? Pc : t1, $o(n, r)) return Ke.LIMITED_QUIRKS;
	}
	return Ke.NO_QUIRKS;
}
const qo = {
	TEXT_HTML: "text/html",
	APPLICATION_XML: "application/xhtml+xml"
}, i1 = "definitionurl", s1 = "definitionURL", a1 = new Map([
	"attributeName",
	"attributeType",
	"baseFrequency",
	"baseProfile",
	"calcMode",
	"clipPathUnits",
	"diffuseConstant",
	"edgeMode",
	"filterUnits",
	"glyphRef",
	"gradientTransform",
	"gradientUnits",
	"kernelMatrix",
	"kernelUnitLength",
	"keyPoints",
	"keySplines",
	"keyTimes",
	"lengthAdjust",
	"limitingConeAngle",
	"markerHeight",
	"markerUnits",
	"markerWidth",
	"maskContentUnits",
	"maskUnits",
	"numOctaves",
	"pathLength",
	"patternContentUnits",
	"patternTransform",
	"patternUnits",
	"pointsAtX",
	"pointsAtY",
	"pointsAtZ",
	"preserveAlpha",
	"preserveAspectRatio",
	"primitiveUnits",
	"refX",
	"refY",
	"repeatCount",
	"repeatDur",
	"requiredExtensions",
	"requiredFeatures",
	"specularConstant",
	"specularExponent",
	"spreadMethod",
	"startOffset",
	"stdDeviation",
	"stitchTiles",
	"surfaceScale",
	"systemLanguage",
	"tableValues",
	"targetX",
	"targetY",
	"textLength",
	"viewBox",
	"viewTarget",
	"xChannelSelector",
	"yChannelSelector",
	"zoomAndPan"
].map((e) => [e.toLowerCase(), e])), o1 = /* @__PURE__ */ new Map([
	["xlink:actuate", {
		prefix: "xlink",
		name: "actuate",
		namespace: $.XLINK
	}],
	["xlink:arcrole", {
		prefix: "xlink",
		name: "arcrole",
		namespace: $.XLINK
	}],
	["xlink:href", {
		prefix: "xlink",
		name: "href",
		namespace: $.XLINK
	}],
	["xlink:role", {
		prefix: "xlink",
		name: "role",
		namespace: $.XLINK
	}],
	["xlink:show", {
		prefix: "xlink",
		name: "show",
		namespace: $.XLINK
	}],
	["xlink:title", {
		prefix: "xlink",
		name: "title",
		namespace: $.XLINK
	}],
	["xlink:type", {
		prefix: "xlink",
		name: "type",
		namespace: $.XLINK
	}],
	["xml:lang", {
		prefix: "xml",
		name: "lang",
		namespace: $.XML
	}],
	["xml:space", {
		prefix: "xml",
		name: "space",
		namespace: $.XML
	}],
	["xmlns", {
		prefix: "",
		name: "xmlns",
		namespace: $.XMLNS
	}],
	["xmlns:xlink", {
		prefix: "xmlns",
		name: "xlink",
		namespace: $.XMLNS
	}]
]), wc = new Map([
	"altGlyph",
	"altGlyphDef",
	"altGlyphItem",
	"animateColor",
	"animateMotion",
	"animateTransform",
	"clipPath",
	"feBlend",
	"feColorMatrix",
	"feComponentTransfer",
	"feComposite",
	"feConvolveMatrix",
	"feDiffuseLighting",
	"feDisplacementMap",
	"feDistantLight",
	"feFlood",
	"feFuncA",
	"feFuncB",
	"feFuncG",
	"feFuncR",
	"feGaussianBlur",
	"feImage",
	"feMerge",
	"feMergeNode",
	"feMorphology",
	"feOffset",
	"fePointLight",
	"feSpecularLighting",
	"feSpotLight",
	"feTile",
	"feTurbulence",
	"foreignObject",
	"glyphRef",
	"linearGradient",
	"radialGradient",
	"textPath"
].map((e) => [e.toLowerCase(), e])), u1 = /* @__PURE__ */ new Set([
	u.B,
	u.BIG,
	u.BLOCKQUOTE,
	u.BODY,
	u.BR,
	u.CENTER,
	u.CODE,
	u.DD,
	u.DIV,
	u.DL,
	u.DT,
	u.EM,
	u.EMBED,
	u.H1,
	u.H2,
	u.H3,
	u.H4,
	u.H5,
	u.H6,
	u.HEAD,
	u.HR,
	u.I,
	u.IMG,
	u.LI,
	u.LISTING,
	u.MENU,
	u.META,
	u.NOBR,
	u.OL,
	u.P,
	u.PRE,
	u.RUBY,
	u.S,
	u.SMALL,
	u.SPAN,
	u.STRONG,
	u.STRIKE,
	u.SUB,
	u.SUP,
	u.TABLE,
	u.TT,
	u.U,
	u.UL,
	u.VAR
]);
function l1(e) {
	const t = e.tagID;
	return t === u.FONT && e.attrs.some(({ name: n }) => n === qt.COLOR || n === qt.SIZE || n === qt.FACE) || u1.has(t);
}
function xc(e) {
	for (let t = 0; t < e.attrs.length; t++) if (e.attrs[t].name === i1) {
		e.attrs[t].name = s1;
		break;
	}
}
function Mc(e) {
	for (let t = 0; t < e.attrs.length; t++) {
		const n = a1.get(e.attrs[t].name);
		n != null && (e.attrs[t].name = n);
	}
}
function js(e) {
	for (let t = 0; t < e.attrs.length; t++) {
		const n = o1.get(e.attrs[t].name);
		n && (e.attrs[t].prefix = n.prefix, e.attrs[t].name = n.name, e.attrs[t].namespace = n.namespace);
	}
}
function c1(e) {
	const t = wc.get(e.tagName);
	t != null && (e.tagName = t, e.tagID = cn(e.tagName));
}
function h1(e, t) {
	return t === $.MATHML && (e === u.MI || e === u.MO || e === u.MN || e === u.MS || e === u.MTEXT);
}
function E1(e, t, n) {
	if (t === $.MATHML && e === u.ANNOTATION_XML) {
		for (let r = 0; r < n.length; r++) if (n[r].name === qt.ENCODING) {
			const i = n[r].value.toLowerCase();
			return i === qo.TEXT_HTML || i === qo.APPLICATION_XML;
		}
	}
	return t === $.SVG && (e === u.FOREIGN_OBJECT || e === u.DESC || e === u.TITLE);
}
function Yo(e, t, n, r) {
	return (!r || r === $.HTML) && E1(e, t, n) || (!r || r === $.MATHML) && h1(e, t);
}
const f1 = [
	u.TR,
	u.TBODY,
	u.THEAD,
	u.TFOOT,
	u.CAPTION,
	u.COLGROUP,
	u.TABLE,
	u.FRAMESET,
	u.SELECT,
	u.TEMPLATE,
	u.TD,
	u.TH,
	u.HEAD,
	u.BODY,
	u.HTML
], d1 = "hidden", m1 = [], p1 = 8, T1 = 3;
var _;
(function(e) {
	e[e.INITIAL = 0] = "INITIAL", e[e.BEFORE_HTML = 1] = "BEFORE_HTML", e[e.BEFORE_HEAD = 2] = "BEFORE_HEAD", e[e.IN_HEAD = 3] = "IN_HEAD", e[e.IN_HEAD_NO_SCRIPT = 4] = "IN_HEAD_NO_SCRIPT", e[e.AFTER_HEAD = 5] = "AFTER_HEAD", e[e.IN_BODY = 6] = "IN_BODY", e[e.TEXT = 7] = "TEXT", e[e.IN_TABLE = 8] = "IN_TABLE", e[e.IN_TABLE_TEXT = 9] = "IN_TABLE_TEXT", e[e.IN_CAPTION = 10] = "IN_CAPTION", e[e.IN_COLUMN_GROUP = 11] = "IN_COLUMN_GROUP", e[e.IN_TABLE_BODY = 12] = "IN_TABLE_BODY", e[e.IN_ROW = 13] = "IN_ROW", e[e.IN_CELL = 14] = "IN_CELL", e[e.IN_SELECT = 15] = "IN_SELECT", e[e.IN_SELECT_IN_TABLE = 16] = "IN_SELECT_IN_TABLE", e[e.IN_TEMPLATE = 17] = "IN_TEMPLATE", e[e.AFTER_BODY = 18] = "AFTER_BODY", e[e.IN_FRAMESET = 19] = "IN_FRAMESET", e[e.AFTER_FRAMESET = 20] = "AFTER_FRAMESET", e[e.AFTER_AFTER_BODY = 21] = "AFTER_AFTER_BODY", e[e.AFTER_AFTER_FRAMESET = 22] = "AFTER_AFTER_FRAMESET";
})(_ || (_ = {}));
const g1 = {
	startLine: -1,
	startCol: -1,
	startOffset: -1,
	endLine: -1,
	endCol: -1,
	endOffset: -1
}, vc = /* @__PURE__ */ new Set([
	u.TABLE,
	u.TBODY,
	u.TFOOT,
	u.THEAD,
	u.TR
]), zo = {
	scriptingEnabled: !0,
	sourceCodeLocationInfo: !1,
	treeAdapter: At,
	onParseError: null
};
var Uc = class {
	constructor(e, t, n = null, r = null) {
		this.fragmentContext = n, this.scriptHandler = r, this.currentToken = null, this.stopped = !1, this.insertionMode = _.INITIAL, this.originalInsertionMode = _.INITIAL, this.headElement = null, this.formElement = null, this.currentNotInHTML = !1, this.tmplInsertionModeStack = [], this.pendingCharacterTokens = [], this.hasNonWhitespacePendingCharacterToken = !1, this.framesetOk = !0, this.skipNextNewLine = !1, this.fosterParentingEnabled = !1, this.options = {
			...zo,
			...e
		}, this.treeAdapter = this.options.treeAdapter, this.onParseError = this.options.onParseError, this.onParseError && (this.options.sourceCodeLocationInfo = !0), this.document = t ?? this.treeAdapter.createDocument(), this.tokenizer = new Y_(this.options, this), this.activeFormattingElements = new X_(), this.fragmentContextID = n ? cn(this.treeAdapter.getTagName(n)) : u.UNKNOWN, this._setContextModes(n ?? this.document, this.fragmentContextID), this.openElements = new K_(this.document, this.treeAdapter, this);
	}
	static parse(e, t) {
		const n = new this(t);
		return n.tokenizer.write(e, !0), n.document;
	}
	static getFragmentParser(e, t) {
		const n = {
			...zo,
			...t
		};
		e != null || (e = n.treeAdapter.createElement(R.TEMPLATE, $.HTML, []));
		const r = n.treeAdapter.createElement("documentmock", $.HTML, []), i = new this(n, r, e);
		return i.fragmentContextID === u.TEMPLATE && i.tmplInsertionModeStack.push(_.IN_TEMPLATE), i._initTokenizerForFragmentParsing(), i._insertFakeRootElement(), i._resetInsertionMode(), i._findFormInFragmentContext(), i;
	}
	getFragment() {
		const e = this.treeAdapter.getFirstChild(this.document), t = this.treeAdapter.createDocumentFragment();
		return this._adoptNodes(e, t), t;
	}
	_err(e, t, n) {
		var r;
		if (!this.onParseError) return;
		const i = (r = e.location) !== null && r !== void 0 ? r : g1, s = {
			code: t,
			startLine: i.startLine,
			startCol: i.startCol,
			startOffset: i.startOffset,
			endLine: n ? i.startLine : i.endLine,
			endCol: n ? i.startCol : i.endCol,
			endOffset: n ? i.startOffset : i.endOffset
		};
		this.onParseError(s);
	}
	onItemPush(e, t, n) {
		var r, i;
		(i = (r = this.treeAdapter).onItemPush) === null || i === void 0 || i.call(r, e), n && this.openElements.stackTop > 0 && this._setContextModes(e, t);
	}
	onItemPop(e, t) {
		var n, r, i;
		if (this.options.sourceCodeLocationInfo && this._setEndLocation(e, this.currentToken), (r = (n = this.treeAdapter).onItemPop) === null || r === void 0 || r.call(n, e, this.openElements.current), (i = this.annotationXmlIntegrationPoints) === null || i === void 0 || i.delete(e), t) {
			let s, a;
			this.openElements.stackTop === 0 && this.fragmentContext ? (s = this.fragmentContext, a = this.fragmentContextID) : {current: s, currentTagId: a} = this.openElements, this._setContextModes(s, a);
		}
	}
	_setContextModes(e, t) {
		const n = e === this.document || e && this.treeAdapter.getNamespaceURI(e) === $.HTML;
		this.currentNotInHTML = !n, this.tokenizer.inForeignNode = !n && e !== void 0 && t !== void 0 && !this._isIntegrationPoint(t, e);
	}
	_switchToTextParsing(e, t) {
		this._insertElement(e, $.HTML), this.tokenizer.state = t, this.originalInsertionMode = this.insertionMode, this.insertionMode = _.TEXT;
	}
	switchToPlaintextParsing() {
		this.insertionMode = _.TEXT, this.originalInsertionMode = _.IN_BODY, this.tokenizer.state = Be.PLAINTEXT;
	}
	_getAdjustedCurrentElement() {
		return this.openElements.stackTop === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.current;
	}
	_findFormInFragmentContext() {
		let e = this.fragmentContext;
		for (; e;) {
			if (this.treeAdapter.getTagName(e) === R.FORM && this.treeAdapter.getNamespaceURI(e) === $.HTML) {
				this.formElement = e;
				break;
			}
			e = this.treeAdapter.getParentNode(e);
		}
	}
	_initTokenizerForFragmentParsing() {
		if (!(!this.fragmentContext || this.treeAdapter.getNamespaceURI(this.fragmentContext) !== $.HTML)) switch (this.fragmentContextID) {
			case u.TITLE:
			case u.TEXTAREA:
				this.tokenizer.state = Be.RCDATA;
				break;
			case u.STYLE:
			case u.XMP:
			case u.IFRAME:
			case u.NOEMBED:
			case u.NOFRAMES:
			case u.NOSCRIPT:
				this.tokenizer.state = Be.RAWTEXT;
				break;
			case u.SCRIPT:
				this.tokenizer.state = Be.SCRIPT_DATA;
				break;
			case u.PLAINTEXT: this.tokenizer.state = Be.PLAINTEXT;
		}
	}
	_setDocumentType(e) {
		const t = e.name || "", n = e.publicId || "", r = e.systemId || "";
		if (this.treeAdapter.setDocumentType(this.document, t, n, r), e.location) {
			const i = this.treeAdapter.getChildNodes(this.document).find((s) => this.treeAdapter.isDocumentTypeNode(s));
			i && this.treeAdapter.setNodeSourceCodeLocation(i, e.location);
		}
	}
	_attachElementToTree(e, t, n) {
		if (this.options.sourceCodeLocationInfo) {
			const r = t && {
				...t,
				startTag: t
			};
			this.treeAdapter.setNodeSourceCodeLocation(e, r);
		}
		n.beforeElement ? this.treeAdapter.insertBefore(n.parent, e, n.beforeElement) : this.treeAdapter.appendChild(n.parent, e);
	}
	_getInsertionLocation() {
		var e;
		return this._shouldFosterParentOnInsertion() ? this._findFosterParentingLocation() : {
			parent: (e = this.openElements.currentTmplContentOrNode) !== null && e !== void 0 ? e : this.document,
			beforeElement: null
		};
	}
	_createElement(e, t, n, r) {
		var i, s;
		const a = this.treeAdapter.createElement(e, t, n);
		return (s = (i = this.treeAdapter).onElementCreated) === null || s === void 0 || s.call(i, a, {
			intendedParent: r,
			formElement: this.formElement,
			isInTemplate: this.openElements.tmplCount > 0
		}), a;
	}
	_appendElement(e, t) {
		const n = this._getInsertionLocation(), r = this._createElement(e.tagName, t, e.attrs, n.parent);
		this._attachElementToTree(r, e.location, n);
	}
	_insertElement(e, t) {
		const n = this._getInsertionLocation(), r = this._createElement(e.tagName, t, e.attrs, n.parent);
		this._attachElementToTree(r, e.location, n), this.openElements.push(r, e.tagID);
	}
	_insertFakeElement(e, t) {
		const n = this._getInsertionLocation(), r = this._createElement(e, $.HTML, [], n.parent);
		this._attachElementToTree(r, null, n), this.openElements.push(r, t);
	}
	_insertTemplate(e) {
		const t = this._getInsertionLocation(), n = this._createElement(e.tagName, $.HTML, e.attrs, t.parent), r = this.treeAdapter.createDocumentFragment();
		this.treeAdapter.setTemplateContent(n, r), this._attachElementToTree(n, e.location, t), this.openElements.push(n, e.tagID), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(r, null);
	}
	_insertFakeRootElement() {
		const e = this._createElement(R.HTML, $.HTML, [], this.document);
		this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(e, null), this.treeAdapter.appendChild(this.document, e), this.openElements.push(e, u.HTML);
	}
	_appendCommentNode(e, t) {
		const n = this.treeAdapter.createCommentNode(e.data);
		this.treeAdapter.appendChild(t, n), this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(n, e.location);
	}
	_insertCharacters(e) {
		let t, n;
		if (this._shouldFosterParentOnInsertion() ? ({parent: t, beforeElement: n} = this._findFosterParentingLocation(), n ? this.treeAdapter.insertTextBefore(t, e.chars, n) : this.treeAdapter.insertText(t, e.chars)) : (t = this.openElements.currentTmplContentOrNode, this.treeAdapter.insertText(t, e.chars)), !e.location) return;
		const r = this.treeAdapter.getChildNodes(t), i = r[(n ? r.lastIndexOf(n) : r.length) - 1];
		if (this.treeAdapter.getNodeSourceCodeLocation(i)) {
			const { endLine: s, endCol: a, endOffset: o } = e.location;
			this.treeAdapter.updateNodeSourceCodeLocation(i, {
				endLine: s,
				endCol: a,
				endOffset: o
			});
		} else this.options.sourceCodeLocationInfo && this.treeAdapter.setNodeSourceCodeLocation(i, e.location);
	}
	_adoptNodes(e, t) {
		const n = [...this.treeAdapter.getChildNodes(e)];
		for (let r = n.length - 1; r >= 0; r--) this.treeAdapter.detachNode(n[r]);
		for (const r of n) this.treeAdapter.appendChild(t, r);
	}
	_setEndLocation(e, t) {
		if (this.treeAdapter.getNodeSourceCodeLocation(e) && t.location) {
			const n = t.location, r = this.treeAdapter.getTagName(e), i = t.type === ne.END_TAG && r === t.tagName ? {
				endTag: { ...n },
				endLine: n.endLine,
				endCol: n.endCol,
				endOffset: n.endOffset
			} : {
				endLine: n.startLine,
				endCol: n.startCol,
				endOffset: n.startOffset
			};
			this.treeAdapter.updateNodeSourceCodeLocation(e, i);
		}
	}
	shouldProcessStartTagTokenInForeignContent(e) {
		if (!this.currentNotInHTML) return !1;
		let t, n;
		return this.openElements.stackTop === 0 && this.fragmentContext ? (t = this.fragmentContext, n = this.fragmentContextID) : {current: t, currentTagId: n} = this.openElements, e.tagID === u.SVG && this.treeAdapter.getTagName(t) === R.ANNOTATION_XML && this.treeAdapter.getNamespaceURI(t) === $.MATHML ? !1 : this.tokenizer.inForeignNode || (e.tagID === u.MGLYPH || e.tagID === u.MALIGNMARK) && n !== void 0 && !this._isIntegrationPoint(n, t, $.HTML);
	}
	_processToken(e) {
		switch (e.type) {
			case ne.CHARACTER:
				this.onCharacter(e);
				break;
			case ne.NULL_CHARACTER:
				this.onNullCharacter(e);
				break;
			case ne.COMMENT:
				this.onComment(e);
				break;
			case ne.DOCTYPE:
				this.onDoctype(e);
				break;
			case ne.START_TAG:
				this._processStartTag(e);
				break;
			case ne.END_TAG:
				this.onEndTag(e);
				break;
			case ne.EOF:
				this.onEof(e);
				break;
			case ne.WHITESPACE_CHARACTER: this.onWhitespaceCharacter(e);
		}
	}
	_isIntegrationPoint(e, t, n) {
		var r;
		const i = this.treeAdapter.getNamespaceURI(t);
		if (e === u.ANNOTATION_XML && i === $.MATHML && n !== $.MATHML) {
			const s = (r = this.annotationXmlIntegrationPoints) !== null && r !== void 0 ? r : this.annotationXmlIntegrationPoints = /* @__PURE__ */ new Map();
			let a = s.get(t);
			return a === void 0 && (a = Yo(e, i, this.treeAdapter.getAttrList(t)), s.set(t, a)), a;
		}
		return Yo(e, i, m1, n);
	}
	_reconstructActiveFormattingElements() {
		let e = null;
		for (let t = this.activeFormattingElements.newest; t !== null && t.type === Ve.Element && !this.openElements.contains(t.element); t = t.older) e = t;
		for (let t = e; t !== null && t.type === Ve.Element; t = t.newer) this._insertElement(t.token, this.treeAdapter.getNamespaceURI(t.element)), this.activeFormattingElements.replaceElement(t, this.openElements.current);
	}
	_closeTableCell() {
		this.openElements.generateImpliedEndTags(), this.openElements.popUntilTableCellPopped(), this.activeFormattingElements.clearToLastMarker(), this.insertionMode = _.IN_ROW;
	}
	_closePElement() {
		this.openElements.generateImpliedEndTagsWithExclusion(u.P), this.openElements.popUntilTagNamePopped(u.P);
	}
	_resetInsertionMode() {
		const e = this.openElements.indexOfTopmostOf(f1), t = e === 0 && this.fragmentContext ? this.fragmentContextID : this.openElements.tagIDs[e], n = e === 0 && this.fragmentContext ? this.fragmentContext : this.openElements.items[e];
		if (n !== void 0 && this.treeAdapter.getNamespaceURI(n) === $.HTML) switch (t) {
			case u.TR:
				this.insertionMode = _.IN_ROW;
				return;
			case u.TBODY:
			case u.THEAD:
			case u.TFOOT:
				this.insertionMode = _.IN_TABLE_BODY;
				return;
			case u.CAPTION:
				this.insertionMode = _.IN_CAPTION;
				return;
			case u.COLGROUP:
				this.insertionMode = _.IN_COLUMN_GROUP;
				return;
			case u.TABLE:
				this.insertionMode = _.IN_TABLE;
				return;
			case u.BODY:
				this.insertionMode = _.IN_BODY;
				return;
			case u.FRAMESET:
				this.insertionMode = _.IN_FRAMESET;
				return;
			case u.SELECT:
				this._resetInsertionModeForSelect(e);
				return;
			case u.TEMPLATE:
				this.insertionMode = this.tmplInsertionModeStack[this.tmplInsertionModeStack.length - 1];
				return;
			case u.HTML:
				this.insertionMode = this.headElement ? _.AFTER_HEAD : _.BEFORE_HEAD;
				return;
			case u.TD:
			case u.TH:
				if (e > 0) {
					this.insertionMode = _.IN_CELL;
					return;
				}
				break;
			case u.HEAD: if (e > 0) {
				this.insertionMode = _.IN_HEAD;
				return;
			}
		}
		this.insertionMode = _.IN_BODY;
	}
	_resetInsertionModeForSelect(e) {
		if (e > 0) {
			const t = this.openElements.indexOfTopmost(u.TABLE);
			if (t > 0 && t > this.openElements.indexOfTopmost(u.TEMPLATE)) {
				this.insertionMode = _.IN_SELECT_IN_TABLE;
				return;
			}
		}
		this.insertionMode = _.IN_SELECT;
	}
	_isElementCausesFosterParenting(e) {
		return vc.has(e);
	}
	_shouldFosterParentOnInsertion() {
		return this.fosterParentingEnabled && this.openElements.currentTagId !== void 0 && this._isElementCausesFosterParenting(this.openElements.currentTagId);
	}
	_findFosterParentingLocation() {
		const { openElements: e } = this, t = e.indexOfTopmost(u.TABLE), n = e.indexOfTopmost(u.TEMPLATE);
		if (n > t) return {
			parent: this.treeAdapter.getTemplateContent(e.items[n]),
			beforeElement: null
		};
		if (t !== -1) {
			const r = e.items[t], i = this.treeAdapter.getParentNode(r);
			return i ? {
				parent: i,
				beforeElement: r
			} : {
				parent: e.items[e.slotBelow(t)],
				beforeElement: null
			};
		}
		return {
			parent: e.items[0],
			beforeElement: null
		};
	}
	_fosterParentElement(e) {
		const t = this._findFosterParentingLocation();
		t.beforeElement ? this.treeAdapter.insertBefore(t.parent, e, t.beforeElement) : this.treeAdapter.appendChild(t.parent, e);
	}
	_isSpecialElement(e, t) {
		const n = this.treeAdapter.getNamespaceURI(e);
		return Oc[n].has(t);
	}
	onCharacter(e) {
		if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
			QN(this, e);
			return;
		}
		switch (this.insertionMode) {
			case _.INITIAL:
				Sn(this, e);
				break;
			case _.BEFORE_HTML:
				$n(this, e);
				break;
			case _.BEFORE_HEAD:
				qn(this, e);
				break;
			case _.IN_HEAD:
				Yn(this, e);
				break;
			case _.IN_HEAD_NO_SCRIPT:
				zn(this, e);
				break;
			case _.AFTER_HEAD:
				Wn(this, e);
				break;
			case _.IN_BODY:
			case _.IN_CAPTION:
			case _.IN_CELL:
			case _.IN_TEMPLATE:
				$c(this, e);
				break;
			case _.TEXT:
			case _.IN_SELECT:
			case _.IN_SELECT_IN_TABLE:
				this._insertCharacters(e);
				break;
			case _.IN_TABLE:
			case _.IN_TABLE_BODY:
			case _.IN_ROW:
				Oi(this, e);
				break;
			case _.IN_TABLE_TEXT:
				Gc(this, e);
				break;
			case _.IN_COLUMN_GROUP:
				Mr(this, e);
				break;
			case _.AFTER_BODY:
				vr(this, e);
				break;
			case _.AFTER_AFTER_BODY: Ir(this, e);
		}
	}
	onNullCharacter(e) {
		if (this.skipNextNewLine = !1, this.tokenizer.inForeignNode) {
			GN(this, e);
			return;
		}
		switch (this.insertionMode) {
			case _.INITIAL:
				Sn(this, e);
				break;
			case _.BEFORE_HTML:
				$n(this, e);
				break;
			case _.BEFORE_HEAD:
				qn(this, e);
				break;
			case _.IN_HEAD:
				Yn(this, e);
				break;
			case _.IN_HEAD_NO_SCRIPT:
				zn(this, e);
				break;
			case _.AFTER_HEAD:
				Wn(this, e);
				break;
			case _.TEXT:
				this._insertCharacters(e);
				break;
			case _.IN_TABLE:
			case _.IN_TABLE_BODY:
			case _.IN_ROW:
				Oi(this, e);
				break;
			case _.IN_COLUMN_GROUP:
				Mr(this, e);
				break;
			case _.AFTER_BODY:
				vr(this, e);
				break;
			case _.AFTER_AFTER_BODY: Ir(this, e);
		}
	}
	onComment(e) {
		if (this.skipNextNewLine = !1, this.currentNotInHTML) {
			ps(this, e);
			return;
		}
		switch (this.insertionMode) {
			case _.INITIAL:
			case _.BEFORE_HTML:
			case _.BEFORE_HEAD:
			case _.IN_HEAD:
			case _.IN_HEAD_NO_SCRIPT:
			case _.AFTER_HEAD:
			case _.IN_BODY:
			case _.IN_TABLE:
			case _.IN_CAPTION:
			case _.IN_COLUMN_GROUP:
			case _.IN_TABLE_BODY:
			case _.IN_ROW:
			case _.IN_CELL:
			case _.IN_SELECT:
			case _.IN_SELECT_IN_TABLE:
			case _.IN_TEMPLATE:
			case _.IN_FRAMESET:
			case _.AFTER_FRAMESET:
				ps(this, e);
				break;
			case _.IN_TABLE_TEXT:
				Fn(this, e);
				break;
			case _.AFTER_BODY:
				b1(this, e);
				break;
			case _.AFTER_AFTER_BODY:
			case _.AFTER_AFTER_FRAMESET: S1(this, e);
		}
	}
	onDoctype(e) {
		switch (this.skipNextNewLine = !1, this.insertionMode) {
			case _.INITIAL:
				F1(this, e);
				break;
			case _.BEFORE_HEAD:
			case _.IN_HEAD:
			case _.IN_HEAD_NO_SCRIPT:
			case _.AFTER_HEAD:
				this._err(e, x.misplacedDoctype);
				break;
			case _.IN_TABLE_TEXT: Fn(this, e);
		}
	}
	onStartTag(e) {
		this.skipNextNewLine = !1, this.currentToken = e, this._processStartTag(e), e.selfClosing && !e.ackSelfClosing && this._err(e, x.nonVoidHtmlElementStartTagWithTrailingSolidus);
	}
	_processStartTag(e) {
		this.shouldProcessStartTagTokenInForeignContent(e) ? KN(this, e) : this._startTagOutsideForeignContent(e);
	}
	_startTagOutsideForeignContent(e) {
		switch (this.insertionMode) {
			case _.INITIAL:
				Sn(this, e);
				break;
			case _.BEFORE_HTML:
				y1(this, e);
				break;
			case _.BEFORE_HEAD:
				O1(this, e);
				break;
			case _.IN_HEAD:
				tt(this, e);
				break;
			case _.IN_HEAD_NO_SCRIPT:
				B1(this, e);
				break;
			case _.AFTER_HEAD:
				w1(this, e);
				break;
			case _.IN_BODY:
				Ne(this, e);
				break;
			case _.IN_TABLE:
				hn(this, e);
				break;
			case _.IN_TABLE_TEXT:
				Fn(this, e);
				break;
			case _.IN_CAPTION:
				kN(this, e);
				break;
			case _.IN_COLUMN_GROUP:
				ea(this, e);
				break;
			case _.IN_TABLE_BODY:
				Jr(this, e);
				break;
			case _.IN_ROW:
				Zr(this, e);
				break;
			case _.IN_CELL:
				PN(this, e);
				break;
			case _.IN_SELECT:
				Xc(this, e);
				break;
			case _.IN_SELECT_IN_TABLE:
				xN(this, e);
				break;
			case _.IN_TEMPLATE:
				vN(this, e);
				break;
			case _.AFTER_BODY:
				HN(this, e);
				break;
			case _.IN_FRAMESET:
				$N(this, e);
				break;
			case _.AFTER_FRAMESET:
				YN(this, e);
				break;
			case _.AFTER_AFTER_BODY:
				WN(this, e);
				break;
			case _.AFTER_AFTER_FRAMESET: VN(this, e);
		}
	}
	onEndTag(e) {
		this.skipNextNewLine = !1, this.currentToken = e, this.currentNotInHTML ? XN(this, e) : this._endTagOutsideForeignContent(e);
	}
	_endTagOutsideForeignContent(e) {
		switch (this.insertionMode) {
			case _.INITIAL:
				Sn(this, e);
				break;
			case _.BEFORE_HTML:
				L1(this, e);
				break;
			case _.BEFORE_HEAD:
				k1(this, e);
				break;
			case _.IN_HEAD:
				R1(this, e);
				break;
			case _.IN_HEAD_NO_SCRIPT:
				P1(this, e);
				break;
			case _.AFTER_HEAD:
				x1(this, e);
				break;
			case _.IN_BODY:
				jr(this, e);
				break;
			case _.TEXT:
				CN(this, e);
				break;
			case _.IN_TABLE:
				Xn(this, e);
				break;
			case _.IN_TABLE_TEXT:
				Fn(this, e);
				break;
			case _.IN_CAPTION:
				RN(this, e);
				break;
			case _.IN_COLUMN_GROUP:
				BN(this, e);
				break;
			case _.IN_TABLE_BODY:
				Ts(this, e);
				break;
			case _.IN_ROW:
				Kc(this, e);
				break;
			case _.IN_CELL:
				wN(this, e);
				break;
			case _.IN_SELECT:
				jc(this, e);
				break;
			case _.IN_SELECT_IN_TABLE:
				MN(this, e);
				break;
			case _.IN_TEMPLATE:
				UN(this, e);
				break;
			case _.AFTER_BODY:
				Zc(this, e);
				break;
			case _.IN_FRAMESET:
				qN(this, e);
				break;
			case _.AFTER_FRAMESET:
				zN(this, e);
				break;
			case _.AFTER_AFTER_BODY: Ir(this, e);
		}
	}
	onEof(e) {
		switch (this.insertionMode) {
			case _.INITIAL:
				Sn(this, e);
				break;
			case _.BEFORE_HTML:
				$n(this, e);
				break;
			case _.BEFORE_HEAD:
				qn(this, e);
				break;
			case _.IN_HEAD:
				Yn(this, e);
				break;
			case _.IN_HEAD_NO_SCRIPT:
				zn(this, e);
				break;
			case _.AFTER_HEAD:
				Wn(this, e);
				break;
			case _.IN_BODY:
			case _.IN_TABLE:
			case _.IN_CAPTION:
			case _.IN_COLUMN_GROUP:
			case _.IN_TABLE_BODY:
			case _.IN_ROW:
			case _.IN_CELL:
			case _.IN_SELECT:
			case _.IN_SELECT_IN_TABLE:
				Wc(this, e);
				break;
			case _.TEXT:
				_N(this, e);
				break;
			case _.IN_TABLE_TEXT:
				Fn(this, e);
				break;
			case _.IN_TEMPLATE:
				Jc(this, e);
				break;
			case _.AFTER_BODY:
			case _.IN_FRAMESET:
			case _.AFTER_FRAMESET:
			case _.AFTER_AFTER_BODY:
			case _.AFTER_AFTER_FRAMESET: Zs(this, e);
		}
	}
	onWhitespaceCharacter(e) {
		if (this.skipNextNewLine && (this.skipNextNewLine = !1, e.chars.charCodeAt(0) === p.LINE_FEED)) {
			if (e.chars.length === 1) return;
			e.chars = e.chars.substr(1);
		}
		if (this.tokenizer.inForeignNode) {
			this._insertCharacters(e);
			return;
		}
		switch (this.insertionMode) {
			case _.IN_HEAD:
			case _.IN_HEAD_NO_SCRIPT:
			case _.AFTER_HEAD:
			case _.TEXT:
			case _.IN_COLUMN_GROUP:
			case _.IN_SELECT:
			case _.IN_SELECT_IN_TABLE:
			case _.IN_FRAMESET:
			case _.AFTER_FRAMESET:
				this._insertCharacters(e);
				break;
			case _.IN_BODY:
			case _.IN_CAPTION:
			case _.IN_CELL:
			case _.IN_TEMPLATE:
			case _.AFTER_BODY:
			case _.AFTER_AFTER_BODY:
			case _.AFTER_AFTER_FRAMESET:
				Hc(this, e);
				break;
			case _.IN_TABLE:
			case _.IN_TABLE_BODY:
			case _.IN_ROW:
				Oi(this, e);
				break;
			case _.IN_TABLE_TEXT: Vc(this, e);
		}
	}
};
function D1(e, t) {
	let n = e.activeFormattingElements.getElementEntryInScopeWithTagName(t.tagName);
	return n ? e.openElements.contains(n.element) ? e.openElements.hasInScope(t.tagID, n.element) || (n = null) : (e.activeFormattingElements.removeEntry(n), n = null) : zc(e, t), n;
}
function A1(e, t) {
	const { openElements: n } = e, r = n._indexOf(t.element);
	for (let i = n.slotAbove(r); i !== -1; i = n.slotAbove(i)) if (e._isSpecialElement(n.items[i], n.tagIDs[i])) return i;
	return n.shortenToLength(r), e.activeFormattingElements.removeEntry(t), -1;
}
function C1(e, t, n) {
	const r = e.openElements.items[t];
	let i = r, s = e.openElements.slotBelow(t);
	const a = e.openElements.getCommonAncestor(n);
	for (let o = 0, l = s; e.openElements.items[l] !== n; o++, l = s) {
		let h = e.openElements.items[l];
		s = e.openElements.slotBelow(l);
		const E = e.activeFormattingElements.getElementEntry(h), f = E && o >= T1;
		!E || f ? (f && e.activeFormattingElements.removeEntry(E), e.openElements.removeAt(l)) : (h = _1(e, E, a), i === r && (e.activeFormattingElements.bookmark = E), e.treeAdapter.detachNode(i), e.treeAdapter.appendChild(h, i), i = h);
	}
	return i;
}
function _1(e, t, n) {
	const r = e.treeAdapter.getNamespaceURI(t.element), i = e._createElement(t.token.tagName, r, t.token.attrs, n);
	return e.openElements.replace(t.element, i), e.activeFormattingElements.replaceElement(t, i), i;
}
function N1(e, t, n) {
	const i = cn(e.treeAdapter.getTagName(t));
	if (e._isElementCausesFosterParenting(i)) e._fosterParentElement(n);
	else {
		const s = e.treeAdapter.getNamespaceURI(t);
		i === u.TEMPLATE && s === $.HTML && (t = e.treeAdapter.getTemplateContent(t)), e.treeAdapter.appendChild(t, n);
	}
}
function I1(e, t, n) {
	const r = e.treeAdapter.getNamespaceURI(n.element), { token: i } = n, s = e._createElement(i.tagName, r, i.attrs, t);
	e._adoptNodes(t, s), e.treeAdapter.appendChild(t, s), e.activeFormattingElements.insertElementAfterBookmark(s, i), e.activeFormattingElements.removeEntry(n);
	const a = e.openElements._indexOf(n.element);
	let o = e.openElements.slotAbove(a);
	for (; e.openElements.items[o] !== t;) o = e.openElements.slotAbove(o);
	e.openElements.replaceFormattingElement(a, o, s, i.tagID);
}
function Js(e, t) {
	const { current: n, currentTagId: r } = e.openElements;
	if (r === t.tagID && e.treeAdapter.getNamespaceURI(n) === $.HTML && !e.activeFormattingElements.getElementEntry(n)) {
		e.openElements.pop();
		return;
	}
	for (let i = 0; i < p1; i++) {
		const s = D1(e, t);
		if (!s) break;
		const a = A1(e, s);
		if (a === -1) break;
		const o = e.openElements.items[a];
		e.activeFormattingElements.bookmark = s;
		const l = C1(e, a, s.element), h = e.openElements.getCommonAncestor(s.element);
		e.treeAdapter.detachNode(l), h && N1(e, h, l), I1(e, o, s);
	}
}
function ps(e, t) {
	e._appendCommentNode(t, e.openElements.currentTmplContentOrNode);
}
function b1(e, t) {
	e._appendCommentNode(t, e.openElements.items[0]);
}
function S1(e, t) {
	e._appendCommentNode(t, e.document);
}
function Zs(e, t) {
	if (e.stopped = !0, t.location) {
		const n = e.fragmentContext ? 0 : 2;
		for (let r = e.openElements.stackTop; r >= n; r = e.openElements.slotBelow(r)) e._setEndLocation(e.openElements.items[r], t);
		if (!e.fragmentContext && e.openElements.stackTop >= 0) {
			const r = e.openElements.items[0], i = e.treeAdapter.getNodeSourceCodeLocation(r);
			if (i && !i.endTag && (e._setEndLocation(r, t), e.openElements.stackTop >= 1)) {
				const s = e.openElements.items[1], a = e.treeAdapter.getNodeSourceCodeLocation(s);
				a && !a.endTag && e._setEndLocation(s, t);
			}
		}
	}
}
function F1(e, t) {
	e._setDocumentType(t);
	const n = t.forceQuirks ? Ke.QUIRKS : r1(t);
	n1(t) || e._err(t, x.nonConformingDoctype), e.treeAdapter.setDocumentMode(e.document, n), e.insertionMode = _.BEFORE_HTML;
}
function Sn(e, t) {
	e._err(t, x.missingDoctype, !0), e.treeAdapter.setDocumentMode(e.document, Ke.QUIRKS), e.insertionMode = _.BEFORE_HTML, e._processToken(t);
}
function y1(e, t) {
	t.tagID === u.HTML ? (e._insertElement(t, $.HTML), e.insertionMode = _.BEFORE_HEAD) : $n(e, t);
}
function L1(e, t) {
	const n = t.tagID;
	(n === u.HTML || n === u.HEAD || n === u.BODY || n === u.BR) && $n(e, t);
}
function $n(e, t) {
	e._insertFakeRootElement(), e.insertionMode = _.BEFORE_HEAD, e._processToken(t);
}
function O1(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.HEAD:
			e._insertElement(t, $.HTML), e.headElement = e.openElements.current, e.insertionMode = _.IN_HEAD;
			break;
		default: qn(e, t);
	}
}
function k1(e, t) {
	const n = t.tagID;
	n === u.HEAD || n === u.BODY || n === u.HTML || n === u.BR ? qn(e, t) : e._err(t, x.endTagWithoutMatchingOpenElement);
}
function qn(e, t) {
	e._insertFakeElement(R.HEAD, u.HEAD), e.headElement = e.openElements.current, e.insertionMode = _.IN_HEAD, e._processToken(t);
}
function tt(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.BASE:
		case u.BASEFONT:
		case u.BGSOUND:
		case u.LINK:
		case u.META:
			e._appendElement(t, $.HTML), t.ackSelfClosing = !0;
			break;
		case u.TITLE:
			e._switchToTextParsing(t, Be.RCDATA);
			break;
		case u.NOSCRIPT:
			e.options.scriptingEnabled ? e._switchToTextParsing(t, Be.RAWTEXT) : (e._insertElement(t, $.HTML), e.insertionMode = _.IN_HEAD_NO_SCRIPT);
			break;
		case u.NOFRAMES:
		case u.STYLE:
			e._switchToTextParsing(t, Be.RAWTEXT);
			break;
		case u.SCRIPT:
			e._switchToTextParsing(t, Be.SCRIPT_DATA);
			break;
		case u.TEMPLATE:
			e._insertTemplate(t), e.activeFormattingElements.insertMarker(), e.framesetOk = !1, e.insertionMode = _.IN_TEMPLATE, e.tmplInsertionModeStack.push(_.IN_TEMPLATE);
			break;
		case u.HEAD:
			e._err(t, x.misplacedStartTagForHeadElement);
			break;
		default: Yn(e, t);
	}
}
function R1(e, t) {
	switch (t.tagID) {
		case u.HEAD:
			e.openElements.pop(), e.insertionMode = _.AFTER_HEAD;
			break;
		case u.BODY:
		case u.BR:
		case u.HTML:
			Yn(e, t);
			break;
		case u.TEMPLATE:
			Qt(e, t);
			break;
		default: e._err(t, x.endTagWithoutMatchingOpenElement);
	}
}
function Qt(e, t) {
	e.openElements.tmplCount > 0 ? (e.openElements.generateImpliedEndTagsThoroughly(), e.openElements.currentTagId !== u.TEMPLATE && e._err(t, x.closingOfElementWithOpenChildElements), e.openElements.popUntilTagNamePopped(u.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.pop(), e._resetInsertionMode()) : e._err(t, x.endTagWithoutMatchingOpenElement);
}
function Yn(e, t) {
	e.openElements.pop(), e.insertionMode = _.AFTER_HEAD, e._processToken(t);
}
function B1(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.BASEFONT:
		case u.BGSOUND:
		case u.HEAD:
		case u.LINK:
		case u.META:
		case u.NOFRAMES:
		case u.STYLE:
			tt(e, t);
			break;
		case u.NOSCRIPT:
			e._err(t, x.nestedNoscriptInHead);
			break;
		default: zn(e, t);
	}
}
function P1(e, t) {
	switch (t.tagID) {
		case u.NOSCRIPT:
			e.openElements.pop(), e.insertionMode = _.IN_HEAD;
			break;
		case u.BR:
			zn(e, t);
			break;
		default: e._err(t, x.endTagWithoutMatchingOpenElement);
	}
}
function zn(e, t) {
	const n = t.type === ne.EOF ? x.openElementsLeftAfterEof : x.disallowedContentInNoscriptInHead;
	e._err(t, n), e.openElements.pop(), e.insertionMode = _.IN_HEAD, e._processToken(t);
}
function w1(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.BODY:
			e._insertElement(t, $.HTML), e.framesetOk = !1, e.insertionMode = _.IN_BODY;
			break;
		case u.FRAMESET:
			e._insertElement(t, $.HTML), e.insertionMode = _.IN_FRAMESET;
			break;
		case u.BASE:
		case u.BASEFONT:
		case u.BGSOUND:
		case u.LINK:
		case u.META:
		case u.NOFRAMES:
		case u.SCRIPT:
		case u.STYLE:
		case u.TEMPLATE:
		case u.TITLE:
			e._err(t, x.abandonedHeadElementChild), e.openElements.push(e.headElement, u.HEAD), tt(e, t), e.openElements.remove(e.headElement);
			break;
		case u.HEAD:
			e._err(t, x.misplacedStartTagForHeadElement);
			break;
		default: Wn(e, t);
	}
}
function x1(e, t) {
	switch (t.tagID) {
		case u.BODY:
		case u.HTML:
		case u.BR:
			Wn(e, t);
			break;
		case u.TEMPLATE:
			Qt(e, t);
			break;
		default: e._err(t, x.endTagWithoutMatchingOpenElement);
	}
}
function Wn(e, t) {
	e._insertFakeElement(R.BODY, u.BODY), e.insertionMode = _.IN_BODY, Xr(e, t);
}
function Xr(e, t) {
	switch (t.type) {
		case ne.CHARACTER:
			$c(e, t);
			break;
		case ne.WHITESPACE_CHARACTER:
			Hc(e, t);
			break;
		case ne.COMMENT:
			ps(e, t);
			break;
		case ne.START_TAG:
			Ne(e, t);
			break;
		case ne.END_TAG:
			jr(e, t);
			break;
		case ne.EOF: Wc(e, t);
	}
}
function Hc(e, t) {
	e._reconstructActiveFormattingElements(), e._insertCharacters(t);
}
function $c(e, t) {
	e._reconstructActiveFormattingElements(), e._insertCharacters(t), e.framesetOk = !1;
}
function M1(e, t) {
	e.openElements.tmplCount === 0 && e.treeAdapter.adoptAttributes(e.openElements.items[0], t.attrs);
}
function v1(e, t) {
	const n = e.openElements.tryPeekProperlyNestedBodyElement();
	n && e.openElements.tmplCount === 0 && (e.framesetOk = !1, e.treeAdapter.adoptAttributes(n, t.attrs));
}
function U1(e, t) {
	const n = e.openElements.tryPeekProperlyNestedBodyElement();
	e.framesetOk && n && (e.treeAdapter.detachNode(n), e.openElements.popAllUpToHtmlElement(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_FRAMESET);
}
function H1(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML);
}
function $1(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e.openElements.currentTagId !== void 0 && v_.has(e.openElements.currentTagId) && e.openElements.pop(), e._insertElement(t, $.HTML);
}
function q1(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML), e.skipNextNewLine = !0, e.framesetOk = !1;
}
function Y1(e, t) {
	const n = e.openElements.tmplCount > 0;
	(!e.formElement || n) && (e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML), n || (e.formElement = e.openElements.current));
}
function z1(e, t) {
	e.framesetOk = !1;
	const n = t.tagID === u.LI ? e.openElements.indexOfTopmost(u.LI) : Math.max(e.openElements.indexOfTopmost(u.DD), e.openElements.indexOfTopmost(u.DT));
	if (n !== -1 && !e.openElements.hasListItemBoundaryAbove(n)) {
		const r = e.openElements.tagIDs[n];
		e.openElements.generateImpliedEndTagsWithExclusion(r), e.openElements.popUntilTagNamePopped(r);
	}
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML);
}
function W1(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML), e.tokenizer.state = Be.PLAINTEXT;
}
function V1(e, t) {
	e.openElements.hasInScope(u.BUTTON) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(u.BUTTON)), e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML), e.framesetOk = !1;
}
function G1(e, t) {
	const n = e.activeFormattingElements.getElementEntryInScopeWithTagName(R.A);
	n && (Js(e, t), e.openElements.remove(n.element), e.activeFormattingElements.removeEntry(n)), e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function Q1(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function K1(e, t) {
	e._reconstructActiveFormattingElements(), e.openElements.hasInScope(u.NOBR) && (Js(e, t), e._reconstructActiveFormattingElements()), e._insertElement(t, $.HTML), e.activeFormattingElements.pushElement(e.openElements.current, t);
}
function X1(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML), e.activeFormattingElements.insertMarker(), e.framesetOk = !1;
}
function j1(e, t) {
	e.treeAdapter.getDocumentMode(e.document) !== Ke.QUIRKS && e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._insertElement(t, $.HTML), e.framesetOk = !1, e.insertionMode = _.IN_TABLE;
}
function qc(e, t) {
	e._reconstructActiveFormattingElements(), e._appendElement(t, $.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function Yc(e) {
	const t = Nc(e, qt.TYPE);
	return t != null && t.toLowerCase() === d1;
}
function J1(e, t) {
	e._reconstructActiveFormattingElements(), e._appendElement(t, $.HTML), Yc(t) || (e.framesetOk = !1), t.ackSelfClosing = !0;
}
function Z1(e, t) {
	e._appendElement(t, $.HTML), t.ackSelfClosing = !0;
}
function eN(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._appendElement(t, $.HTML), e.framesetOk = !1, t.ackSelfClosing = !0;
}
function tN(e, t) {
	t.tagName = R.IMG, t.tagID = u.IMG, qc(e, t);
}
function nN(e, t) {
	e._insertElement(t, $.HTML), e.skipNextNewLine = !0, e.tokenizer.state = Be.RCDATA, e.originalInsertionMode = e.insertionMode, e.framesetOk = !1, e.insertionMode = _.TEXT;
}
function rN(e, t) {
	e.openElements.hasInButtonScope(u.P) && e._closePElement(), e._reconstructActiveFormattingElements(), e.framesetOk = !1, e._switchToTextParsing(t, Be.RAWTEXT);
}
function iN(e, t) {
	e.framesetOk = !1, e._switchToTextParsing(t, Be.RAWTEXT);
}
function Wo(e, t) {
	e._switchToTextParsing(t, Be.RAWTEXT);
}
function sN(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML), e.framesetOk = !1, e.insertionMode = e.insertionMode === _.IN_TABLE || e.insertionMode === _.IN_CAPTION || e.insertionMode === _.IN_TABLE_BODY || e.insertionMode === _.IN_ROW || e.insertionMode === _.IN_CELL ? _.IN_SELECT_IN_TABLE : _.IN_SELECT;
}
function aN(e, t) {
	e.openElements.currentTagId === u.OPTION && e.openElements.pop(), e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML);
}
function oN(e, t) {
	e.openElements.hasInScope(u.RUBY) && e.openElements.generateImpliedEndTags(), e._insertElement(t, $.HTML);
}
function uN(e, t) {
	e.openElements.hasInScope(u.RUBY) && e.openElements.generateImpliedEndTagsWithExclusion(u.RTC), e._insertElement(t, $.HTML);
}
function lN(e, t) {
	e._reconstructActiveFormattingElements(), xc(t), js(t), t.selfClosing ? e._appendElement(t, $.MATHML) : e._insertElement(t, $.MATHML), t.ackSelfClosing = !0;
}
function cN(e, t) {
	e._reconstructActiveFormattingElements(), Mc(t), js(t), t.selfClosing ? e._appendElement(t, $.SVG) : e._insertElement(t, $.SVG), t.ackSelfClosing = !0;
}
function Vo(e, t) {
	e._reconstructActiveFormattingElements(), e._insertElement(t, $.HTML);
}
function Ne(e, t) {
	switch (t.tagID) {
		case u.I:
		case u.S:
		case u.B:
		case u.U:
		case u.EM:
		case u.TT:
		case u.BIG:
		case u.CODE:
		case u.FONT:
		case u.SMALL:
		case u.STRIKE:
		case u.STRONG:
			Q1(e, t);
			break;
		case u.A:
			G1(e, t);
			break;
		case u.H1:
		case u.H2:
		case u.H3:
		case u.H4:
		case u.H5:
		case u.H6:
			$1(e, t);
			break;
		case u.P:
		case u.DL:
		case u.OL:
		case u.UL:
		case u.DIV:
		case u.DIR:
		case u.NAV:
		case u.MAIN:
		case u.MENU:
		case u.ASIDE:
		case u.CENTER:
		case u.FIGURE:
		case u.FOOTER:
		case u.HEADER:
		case u.HGROUP:
		case u.DIALOG:
		case u.DETAILS:
		case u.ADDRESS:
		case u.ARTICLE:
		case u.SEARCH:
		case u.SECTION:
		case u.SUMMARY:
		case u.FIELDSET:
		case u.BLOCKQUOTE:
		case u.FIGCAPTION:
			H1(e, t);
			break;
		case u.LI:
		case u.DD:
		case u.DT:
			z1(e, t);
			break;
		case u.BR:
		case u.IMG:
		case u.WBR:
		case u.AREA:
		case u.EMBED:
		case u.KEYGEN:
			qc(e, t);
			break;
		case u.HR:
			eN(e, t);
			break;
		case u.RB:
		case u.RTC:
			oN(e, t);
			break;
		case u.RT:
		case u.RP:
			uN(e, t);
			break;
		case u.PRE:
		case u.LISTING:
			q1(e, t);
			break;
		case u.XMP:
			rN(e, t);
			break;
		case u.SVG:
			cN(e, t);
			break;
		case u.HTML:
			M1(e, t);
			break;
		case u.BASE:
		case u.LINK:
		case u.META:
		case u.STYLE:
		case u.TITLE:
		case u.SCRIPT:
		case u.BGSOUND:
		case u.BASEFONT:
		case u.TEMPLATE:
			tt(e, t);
			break;
		case u.BODY:
			v1(e, t);
			break;
		case u.FORM:
			Y1(e, t);
			break;
		case u.NOBR:
			K1(e, t);
			break;
		case u.MATH:
			lN(e, t);
			break;
		case u.TABLE:
			j1(e, t);
			break;
		case u.INPUT:
			J1(e, t);
			break;
		case u.PARAM:
		case u.TRACK:
		case u.SOURCE:
			Z1(e, t);
			break;
		case u.IMAGE:
			tN(e, t);
			break;
		case u.BUTTON:
			V1(e, t);
			break;
		case u.APPLET:
		case u.OBJECT:
		case u.MARQUEE:
			X1(e, t);
			break;
		case u.IFRAME:
			iN(e, t);
			break;
		case u.SELECT:
			sN(e, t);
			break;
		case u.OPTION:
		case u.OPTGROUP:
			aN(e, t);
			break;
		case u.NOEMBED:
		case u.NOFRAMES:
			Wo(e, t);
			break;
		case u.FRAMESET:
			U1(e, t);
			break;
		case u.TEXTAREA:
			nN(e, t);
			break;
		case u.NOSCRIPT:
			e.options.scriptingEnabled ? Wo(e, t) : Vo(e, t);
			break;
		case u.PLAINTEXT:
			W1(e, t);
			break;
		case u.COL:
		case u.TH:
		case u.TD:
		case u.TR:
		case u.HEAD:
		case u.FRAME:
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
		case u.CAPTION:
		case u.COLGROUP: break;
		default: Vo(e, t);
	}
}
function hN(e, t) {
	if (e.openElements.hasInScope(u.BODY) && (e.insertionMode = _.AFTER_BODY, e.options.sourceCodeLocationInfo)) {
		const n = e.openElements.tryPeekProperlyNestedBodyElement();
		n && e._setEndLocation(n, t);
	}
}
function EN(e, t) {
	e.openElements.hasInScope(u.BODY) && (e.insertionMode = _.AFTER_BODY, Zc(e, t));
}
function fN(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n));
}
function dN(e) {
	const t = e.openElements.tmplCount > 0, { formElement: n } = e;
	t || (e.formElement = null), (n || t) && e.openElements.hasInScope(u.FORM) && (e.openElements.generateImpliedEndTags(), t ? e.openElements.popUntilTagNamePopped(u.FORM) : n && e.openElements.remove(n));
}
function mN(e) {
	e.openElements.hasInButtonScope(u.P) || e._insertFakeElement(R.P, u.P), e._closePElement();
}
function pN(e) {
	e.openElements.hasInListItemScope(u.LI) && (e.openElements.generateImpliedEndTagsWithExclusion(u.LI), e.openElements.popUntilTagNamePopped(u.LI));
}
function TN(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTagsWithExclusion(n), e.openElements.popUntilTagNamePopped(n));
}
function gN(e) {
	e.openElements.hasNumberedHeaderInScope() && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilNumberedHeaderPopped());
}
function DN(e, t) {
	const n = t.tagID;
	e.openElements.hasInScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker());
}
function AN(e) {
	e._reconstructActiveFormattingElements(), e._insertFakeElement(R.BR, u.BR), e.openElements.pop(), e.framesetOk = !1;
}
function zc(e, t) {
	const n = t.tagID, r = n === u.UNKNOWN ? e.openElements.indexOfTopmostByName($.HTML, t.tagName) : e.openElements.indexOfTopmost(n);
	r > 0 && !e.openElements.hasSpecialElementAbove(r) && (e.openElements.generateImpliedEndTagsWithExclusion(n), e.openElements.stackTop >= r && e.openElements.shortenToLength(r));
}
function jr(e, t) {
	switch (t.tagID) {
		case u.A:
		case u.B:
		case u.I:
		case u.S:
		case u.U:
		case u.EM:
		case u.TT:
		case u.BIG:
		case u.CODE:
		case u.FONT:
		case u.NOBR:
		case u.SMALL:
		case u.STRIKE:
		case u.STRONG:
			Js(e, t);
			break;
		case u.P:
			mN(e);
			break;
		case u.DL:
		case u.UL:
		case u.OL:
		case u.DIR:
		case u.DIV:
		case u.NAV:
		case u.PRE:
		case u.MAIN:
		case u.MENU:
		case u.ASIDE:
		case u.BUTTON:
		case u.CENTER:
		case u.FIGURE:
		case u.FOOTER:
		case u.HEADER:
		case u.HGROUP:
		case u.DIALOG:
		case u.ADDRESS:
		case u.ARTICLE:
		case u.DETAILS:
		case u.SEARCH:
		case u.SECTION:
		case u.SUMMARY:
		case u.LISTING:
		case u.FIELDSET:
		case u.BLOCKQUOTE:
		case u.FIGCAPTION:
			fN(e, t);
			break;
		case u.LI:
			pN(e);
			break;
		case u.DD:
		case u.DT:
			TN(e, t);
			break;
		case u.H1:
		case u.H2:
		case u.H3:
		case u.H4:
		case u.H5:
		case u.H6:
			gN(e);
			break;
		case u.BR:
			AN(e);
			break;
		case u.BODY:
			hN(e, t);
			break;
		case u.HTML:
			EN(e, t);
			break;
		case u.FORM:
			dN(e);
			break;
		case u.APPLET:
		case u.OBJECT:
		case u.MARQUEE:
			DN(e, t);
			break;
		case u.TEMPLATE:
			Qt(e, t);
			break;
		default: zc(e, t);
	}
}
function Wc(e, t) {
	e.tmplInsertionModeStack.length > 0 ? Jc(e, t) : Zs(e, t);
}
function CN(e, t) {
	var n;
	t.tagID === u.SCRIPT && ((n = e.scriptHandler) === null || n === void 0 || n.call(e, e.openElements.current)), e.openElements.pop(), e.insertionMode = e.originalInsertionMode;
}
function _N(e, t) {
	e._err(t, x.eofInElementThatCanContainOnlyText), e.openElements.pop(), e.insertionMode = e.originalInsertionMode, e.onEof(t);
}
function Oi(e, t) {
	if (e.openElements.currentTagId !== void 0 && vc.has(e.openElements.currentTagId)) switch (e.pendingCharacterTokens.length = 0, e.hasNonWhitespacePendingCharacterToken = !1, e.originalInsertionMode = e.insertionMode, e.insertionMode = _.IN_TABLE_TEXT, t.type) {
		case ne.CHARACTER:
			Gc(e, t);
			break;
		case ne.WHITESPACE_CHARACTER: Vc(e, t);
	}
	else ir(e, t);
}
function NN(e, t) {
	e.openElements.clearBackToTableContext(), e.activeFormattingElements.insertMarker(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_CAPTION;
}
function IN(e, t) {
	e.openElements.clearBackToTableContext(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_COLUMN_GROUP;
}
function bN(e, t) {
	e.openElements.clearBackToTableContext(), e._insertFakeElement(R.COLGROUP, u.COLGROUP), e.insertionMode = _.IN_COLUMN_GROUP, ea(e, t);
}
function SN(e, t) {
	e.openElements.clearBackToTableContext(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_TABLE_BODY;
}
function FN(e, t) {
	e.openElements.clearBackToTableContext(), e._insertFakeElement(R.TBODY, u.TBODY), e.insertionMode = _.IN_TABLE_BODY, Jr(e, t);
}
function yN(e, t) {
	e.openElements.hasInTableScope(u.TABLE) && (e.openElements.popUntilTagNamePopped(u.TABLE), e._resetInsertionMode(), e._processStartTag(t));
}
function LN(e, t) {
	Yc(t) ? e._appendElement(t, $.HTML) : ir(e, t), t.ackSelfClosing = !0;
}
function ON(e, t) {
	!e.formElement && e.openElements.tmplCount === 0 && (e._insertElement(t, $.HTML), e.formElement = e.openElements.current, e.openElements.pop());
}
function hn(e, t) {
	switch (t.tagID) {
		case u.TD:
		case u.TH:
		case u.TR:
			FN(e, t);
			break;
		case u.STYLE:
		case u.SCRIPT:
		case u.TEMPLATE:
			tt(e, t);
			break;
		case u.COL:
			bN(e, t);
			break;
		case u.FORM:
			ON(e, t);
			break;
		case u.TABLE:
			yN(e, t);
			break;
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
			SN(e, t);
			break;
		case u.INPUT:
			LN(e, t);
			break;
		case u.CAPTION:
			NN(e, t);
			break;
		case u.COLGROUP:
			IN(e, t);
			break;
		default: ir(e, t);
	}
}
function Xn(e, t) {
	switch (t.tagID) {
		case u.TABLE:
			e.openElements.hasInTableScope(u.TABLE) && (e.openElements.popUntilTagNamePopped(u.TABLE), e._resetInsertionMode());
			break;
		case u.TEMPLATE:
			Qt(e, t);
			break;
		case u.BODY:
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.HTML:
		case u.TBODY:
		case u.TD:
		case u.TFOOT:
		case u.TH:
		case u.THEAD:
		case u.TR: break;
		default: ir(e, t);
	}
}
function ir(e, t) {
	const n = e.fosterParentingEnabled;
	e.fosterParentingEnabled = !0, Xr(e, t), e.fosterParentingEnabled = n;
}
function Vc(e, t) {
	e.pendingCharacterTokens.push(t);
}
function Gc(e, t) {
	e.pendingCharacterTokens.push(t), e.hasNonWhitespacePendingCharacterToken = !0;
}
function Fn(e, t) {
	let n = 0;
	if (e.hasNonWhitespacePendingCharacterToken) for (; n < e.pendingCharacterTokens.length; n++) ir(e, e.pendingCharacterTokens[n]);
	else for (; n < e.pendingCharacterTokens.length; n++) e._insertCharacters(e.pendingCharacterTokens[n]);
	e.insertionMode = e.originalInsertionMode, e._processToken(t);
}
const Qc = /* @__PURE__ */ new Set([
	u.CAPTION,
	u.COL,
	u.COLGROUP,
	u.TBODY,
	u.TD,
	u.TFOOT,
	u.TH,
	u.THEAD,
	u.TR
]);
function kN(e, t) {
	const n = t.tagID;
	Qc.has(n) ? e.openElements.hasInTableScope(u.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(u.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = _.IN_TABLE, hn(e, t)) : Ne(e, t);
}
function RN(e, t) {
	const n = t.tagID;
	switch (n) {
		case u.CAPTION:
		case u.TABLE:
			e.openElements.hasInTableScope(u.CAPTION) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(u.CAPTION), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = _.IN_TABLE, n === u.TABLE && Xn(e, t));
			break;
		case u.BODY:
		case u.COL:
		case u.COLGROUP:
		case u.HTML:
		case u.TBODY:
		case u.TD:
		case u.TFOOT:
		case u.TH:
		case u.THEAD:
		case u.TR: break;
		default: jr(e, t);
	}
}
function ea(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.COL:
			e._appendElement(t, $.HTML), t.ackSelfClosing = !0;
			break;
		case u.TEMPLATE:
			tt(e, t);
			break;
		default: Mr(e, t);
	}
}
function BN(e, t) {
	switch (t.tagID) {
		case u.COLGROUP:
			e.openElements.currentTagId === u.COLGROUP && (e.openElements.pop(), e.insertionMode = _.IN_TABLE);
			break;
		case u.TEMPLATE:
			Qt(e, t);
			break;
		case u.COL: break;
		default: Mr(e, t);
	}
}
function Mr(e, t) {
	e.openElements.currentTagId === u.COLGROUP && (e.openElements.pop(), e.insertionMode = _.IN_TABLE, e._processToken(t));
}
function Jr(e, t) {
	switch (t.tagID) {
		case u.TR:
			e.openElements.clearBackToTableBodyContext(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_ROW;
			break;
		case u.TH:
		case u.TD:
			e.openElements.clearBackToTableBodyContext(), e._insertFakeElement(R.TR, u.TR), e.insertionMode = _.IN_ROW, Zr(e, t);
			break;
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
			e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE, hn(e, t));
			break;
		default: hn(e, t);
	}
}
function Ts(e, t) {
	const n = t.tagID;
	switch (t.tagID) {
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
			e.openElements.hasInTableScope(n) && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE);
			break;
		case u.TABLE:
			e.openElements.hasTableBodyContextInTableScope() && (e.openElements.clearBackToTableBodyContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE, Xn(e, t));
			break;
		case u.BODY:
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.HTML:
		case u.TD:
		case u.TH:
		case u.TR: break;
		default: Xn(e, t);
	}
}
function Zr(e, t) {
	switch (t.tagID) {
		case u.TH:
		case u.TD:
			e.openElements.clearBackToTableRowContext(), e._insertElement(t, $.HTML), e.insertionMode = _.IN_CELL, e.activeFormattingElements.insertMarker();
			break;
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
		case u.TR:
			e.openElements.hasInTableScope(u.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, Jr(e, t));
			break;
		default: hn(e, t);
	}
}
function Kc(e, t) {
	switch (t.tagID) {
		case u.TR:
			e.openElements.hasInTableScope(u.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY);
			break;
		case u.TABLE:
			e.openElements.hasInTableScope(u.TR) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, Ts(e, t));
			break;
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
			(e.openElements.hasInTableScope(t.tagID) || e.openElements.hasInTableScope(u.TR)) && (e.openElements.clearBackToTableRowContext(), e.openElements.pop(), e.insertionMode = _.IN_TABLE_BODY, Ts(e, t));
			break;
		case u.BODY:
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.HTML:
		case u.TD:
		case u.TH: break;
		default: Xn(e, t);
	}
}
function PN(e, t) {
	const n = t.tagID;
	Qc.has(n) ? (e.openElements.hasInTableScope(u.TD) || e.openElements.hasInTableScope(u.TH)) && (e._closeTableCell(), Zr(e, t)) : Ne(e, t);
}
function wN(e, t) {
	const n = t.tagID;
	switch (n) {
		case u.TD:
		case u.TH:
			e.openElements.hasInTableScope(n) && (e.openElements.generateImpliedEndTags(), e.openElements.popUntilTagNamePopped(n), e.activeFormattingElements.clearToLastMarker(), e.insertionMode = _.IN_ROW);
			break;
		case u.TABLE:
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
		case u.TR:
			e.openElements.hasInTableScope(n) && (e._closeTableCell(), Kc(e, t));
			break;
		case u.BODY:
		case u.CAPTION:
		case u.COL:
		case u.COLGROUP:
		case u.HTML: break;
		default: jr(e, t);
	}
}
function Xc(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.OPTION:
			e.openElements.currentTagId === u.OPTION && e.openElements.pop(), e._insertElement(t, $.HTML);
			break;
		case u.OPTGROUP:
			e.openElements.currentTagId === u.OPTION && e.openElements.pop(), e.openElements.currentTagId === u.OPTGROUP && e.openElements.pop(), e._insertElement(t, $.HTML);
			break;
		case u.HR:
			e.openElements.currentTagId === u.OPTION && e.openElements.pop(), e.openElements.currentTagId === u.OPTGROUP && e.openElements.pop(), e._appendElement(t, $.HTML), t.ackSelfClosing = !0;
			break;
		case u.INPUT:
		case u.KEYGEN:
		case u.TEXTAREA:
		case u.SELECT:
			e.openElements.hasInSelectScope(u.SELECT) && (e.openElements.popUntilTagNamePopped(u.SELECT), e._resetInsertionMode(), t.tagID !== u.SELECT && e._processStartTag(t));
			break;
		case u.SCRIPT:
		case u.TEMPLATE: tt(e, t);
	}
}
function jc(e, t) {
	switch (t.tagID) {
		case u.OPTGROUP:
			e.openElements.stackTop > 0 && e.openElements.currentTagId === u.OPTION && e.openElements.tagIDs[e.openElements.slotBelow(e.openElements.stackTop)] === u.OPTGROUP && e.openElements.pop(), e.openElements.currentTagId === u.OPTGROUP && e.openElements.pop();
			break;
		case u.OPTION:
			e.openElements.currentTagId === u.OPTION && e.openElements.pop();
			break;
		case u.SELECT:
			e.openElements.hasInSelectScope(u.SELECT) && (e.openElements.popUntilTagNamePopped(u.SELECT), e._resetInsertionMode());
			break;
		case u.TEMPLATE: Qt(e, t);
	}
}
function xN(e, t) {
	const n = t.tagID;
	n === u.CAPTION || n === u.TABLE || n === u.TBODY || n === u.TFOOT || n === u.THEAD || n === u.TR || n === u.TD || n === u.TH ? (e.openElements.popUntilTagNamePopped(u.SELECT), e._resetInsertionMode(), e._processStartTag(t)) : Xc(e, t);
}
function MN(e, t) {
	const n = t.tagID;
	n === u.CAPTION || n === u.TABLE || n === u.TBODY || n === u.TFOOT || n === u.THEAD || n === u.TR || n === u.TD || n === u.TH ? e.openElements.hasInTableScope(n) && (e.openElements.popUntilTagNamePopped(u.SELECT), e._resetInsertionMode(), e.onEndTag(t)) : jc(e, t);
}
function vN(e, t) {
	switch (t.tagID) {
		case u.BASE:
		case u.BASEFONT:
		case u.BGSOUND:
		case u.LINK:
		case u.META:
		case u.NOFRAMES:
		case u.SCRIPT:
		case u.STYLE:
		case u.TEMPLATE:
		case u.TITLE:
			tt(e, t);
			break;
		case u.CAPTION:
		case u.COLGROUP:
		case u.TBODY:
		case u.TFOOT:
		case u.THEAD:
			e.tmplInsertionModeStack[e.tmplInsertionModeStack.length - 1] = _.IN_TABLE, e.insertionMode = _.IN_TABLE, hn(e, t);
			break;
		case u.COL:
			e.tmplInsertionModeStack[e.tmplInsertionModeStack.length - 1] = _.IN_COLUMN_GROUP, e.insertionMode = _.IN_COLUMN_GROUP, ea(e, t);
			break;
		case u.TR:
			e.tmplInsertionModeStack[e.tmplInsertionModeStack.length - 1] = _.IN_TABLE_BODY, e.insertionMode = _.IN_TABLE_BODY, Jr(e, t);
			break;
		case u.TD:
		case u.TH:
			e.tmplInsertionModeStack[e.tmplInsertionModeStack.length - 1] = _.IN_ROW, e.insertionMode = _.IN_ROW, Zr(e, t);
			break;
		default: e.tmplInsertionModeStack[e.tmplInsertionModeStack.length - 1] = _.IN_BODY, e.insertionMode = _.IN_BODY, Ne(e, t);
	}
}
function UN(e, t) {
	t.tagID === u.TEMPLATE && Qt(e, t);
}
function Jc(e, t) {
	if (e.openElements.tmplCount > 0) {
		do
			e.openElements.popUntilTagNamePopped(u.TEMPLATE), e.activeFormattingElements.clearToLastMarker(), e.tmplInsertionModeStack.pop();
		while (e.openElements.tmplCount > 0);
		e._resetInsertionMode(), e.onEof(t);
	} else Zs(e, t);
}
function HN(e, t) {
	t.tagID === u.HTML ? Ne(e, t) : vr(e, t);
}
function Zc(e, t) {
	var n;
	if (t.tagID === u.HTML) {
		if (e.fragmentContext || (e.insertionMode = _.AFTER_AFTER_BODY), e.options.sourceCodeLocationInfo && e.openElements.tagIDs[0] === u.HTML) {
			e._setEndLocation(e.openElements.items[0], t);
			const r = e.openElements.items[1];
			r && ((n = e.treeAdapter.getNodeSourceCodeLocation(r)) === null || n === void 0 || !n.endTag) && e._setEndLocation(r, t);
		}
	} else vr(e, t);
}
function vr(e, t) {
	e.insertionMode = _.IN_BODY, Xr(e, t);
}
function $N(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.FRAMESET:
			e._insertElement(t, $.HTML);
			break;
		case u.FRAME:
			e._appendElement(t, $.HTML), t.ackSelfClosing = !0;
			break;
		case u.NOFRAMES: tt(e, t);
	}
}
function qN(e, t) {
	t.tagID === u.FRAMESET && !e.openElements.isRootHtmlElementCurrent() && (e.openElements.pop(), !e.fragmentContext && e.openElements.currentTagId !== u.FRAMESET && (e.insertionMode = _.AFTER_FRAMESET));
}
function YN(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.NOFRAMES: tt(e, t);
	}
}
function zN(e, t) {
	t.tagID === u.HTML && (e.insertionMode = _.AFTER_AFTER_FRAMESET);
}
function WN(e, t) {
	t.tagID === u.HTML ? Ne(e, t) : Ir(e, t);
}
function Ir(e, t) {
	e.insertionMode = _.IN_BODY, Xr(e, t);
}
function VN(e, t) {
	switch (t.tagID) {
		case u.HTML:
			Ne(e, t);
			break;
		case u.NOFRAMES: tt(e, t);
	}
}
function GN(e, t) {
	t.chars = "�", e._insertCharacters(t);
}
function QN(e, t) {
	e._insertCharacters(t), e.framesetOk = !1;
}
function eh(e) {
	for (; e.treeAdapter.getNamespaceURI(e.openElements.current) !== $.HTML && e.openElements.currentTagId !== void 0 && !e._isIntegrationPoint(e.openElements.currentTagId, e.openElements.current);) e.openElements.pop();
}
function KN(e, t) {
	if (l1(t)) eh(e), e._startTagOutsideForeignContent(t);
	else {
		const n = e._getAdjustedCurrentElement(), r = e.treeAdapter.getNamespaceURI(n);
		r === $.MATHML ? xc(t) : r === $.SVG && (c1(t), Mc(t)), js(t), t.selfClosing ? e._appendElement(t, r) : e._insertElement(t, r), t.ackSelfClosing = !0;
	}
}
function XN(e, t) {
	if (t.tagID === u.P || t.tagID === u.BR) {
		eh(e), e._endTagOutsideForeignContent(t);
		return;
	}
	if (e.openElements.stackTop === 0) return;
	const { tagName: n } = t, r = wc.get(n), i = e.fragmentContext ? e.treeAdapter.getNamespaceURI(e.fragmentContext) : $.HTML, s = Math.max(e.openElements.indexOfTopmostByName($.SVG, n), e.openElements.indexOfTopmostByName($.MATHML, n), r === void 0 ? -1 : e.openElements.indexOfTopmostByName($.SVG, r), i === $.HTML || i === $.SVG || i === $.MATHML ? -1 : e.openElements.indexOfTopmostByName(i, n));
	s > e.openElements.indexOfTopmostHtmlElement() ? (t.tagName = e.treeAdapter.getTagName(e.openElements.items[s]), e.openElements.shortenToLength(s)) : e._endTagOutsideForeignContent(t);
}
R.AREA, R.BASE, R.BASEFONT, R.BGSOUND, R.BR, R.COL, R.EMBED, R.FRAME, R.HR, R.IMG, R.INPUT, R.KEYGEN, R.LINK, R.META, R.PARAM, R.SOURCE, R.TRACK, R.WBR;
function jN(e, t) {
	return Uc.parse(e, t);
}
function JN(e, t, n) {
	typeof e == "string" && (n = t, t = e, e = null);
	const r = Uc.getFragmentParser(e, n);
	return r.tokenizer.write(t, !0), r.getFragment();
}
var th = class extends Error {
	constructor(e, t, n) {
		super(), typeof t == "string" && (n = t, t = void 0);
		let r = "", i = {}, s = !1;
		if (t && ("line" in t && "column" in t ? i = { place: t } : "start" in t && "end" in t ? i = { place: t } : "type" in t ? i = {
			ancestors: [t],
			place: t.position
		} : i = { ...t }), typeof e == "string" ? r = e : !i.cause && e && (s = !0, r = e.message, i.cause = e), !i.ruleId && !i.source && typeof n == "string") {
			const o = n.indexOf(":");
			o === -1 ? i.ruleId = n : (i.source = n.slice(0, o), i.ruleId = n.slice(o + 1));
		}
		if (!i.place && i.ancestors) {
			const o = i.ancestors[i.ancestors.length - 1];
			o && (i.place = o.position);
		}
		const a = i.place && "start" in i.place ? i.place.start : i.place;
		this.ancestors = i.ancestors || void 0, this.cause = i.cause || void 0, this.column = a ? a.column : void 0, this.fatal = void 0, this.file = "", this.message = r, this.line = a ? a.line : void 0, this.name = on(i.place) || "1:1", this.place = i.place || void 0, this.reason = this.message, this.ruleId = i.ruleId || void 0, this.source = i.source || void 0, this.stack = s && i.cause && typeof i.cause.stack == "string" ? i.cause.stack : "", this.actual = void 0, this.expected = void 0, this.note = void 0, this.url = void 0;
	}
};
Object.defineProperties(th.prototype, {
	file: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	name: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	reason: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	message: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	stack: {
		configurable: !0,
		enumerable: !0,
		value: "",
		writable: !0
	},
	column: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	line: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	ancestors: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	cause: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	fatal: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	place: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	ruleId: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	},
	source: {
		configurable: !0,
		enumerable: !0,
		writable: !0
	}
});
const ZN = {
	abandonedHeadElementChild: {
		reason: "Unexpected metadata element after head",
		description: "Unexpected element after head. Expected the element before `</head>`",
		url: !1
	},
	abruptClosingOfEmptyComment: {
		reason: "Unexpected abruptly closed empty comment",
		description: "Unexpected `>` or `->`. Expected `-->` to close comments"
	},
	abruptDoctypePublicIdentifier: {
		reason: "Unexpected abruptly closed public identifier",
		description: "Unexpected `>`. Expected a closing `\"` or `'` after the public identifier"
	},
	abruptDoctypeSystemIdentifier: {
		reason: "Unexpected abruptly closed system identifier",
		description: "Unexpected `>`. Expected a closing `\"` or `'` after the identifier identifier"
	},
	absenceOfDigitsInNumericCharacterReference: {
		reason: "Unexpected non-digit at start of numeric character reference",
		description: "Unexpected `%c`. Expected `[0-9]` for decimal references or `[0-9a-fA-F]` for hexadecimal references"
	},
	cdataInHtmlContent: {
		reason: "Unexpected CDATA section in HTML",
		description: "Unexpected `<![CDATA[` in HTML. Remove it, use a comment, or encode special characters instead"
	},
	characterReferenceOutsideUnicodeRange: {
		reason: "Unexpected too big numeric character reference",
		description: "Unexpectedly high character reference. Expected character references to be at most hexadecimal 10ffff (or decimal 1114111)"
	},
	closingOfElementWithOpenChildElements: {
		reason: "Unexpected closing tag with open child elements",
		description: "Unexpectedly closing tag. Expected other tags to be closed first",
		url: !1
	},
	controlCharacterInInputStream: {
		reason: "Unexpected control character",
		description: "Unexpected control character `%x`. Expected a non-control code point, 0x00, or ASCII whitespace"
	},
	controlCharacterReference: {
		reason: "Unexpected control character reference",
		description: "Unexpectedly control character in reference. Expected a non-control code point, 0x00, or ASCII whitespace"
	},
	disallowedContentInNoscriptInHead: {
		reason: "Disallowed content inside `<noscript>` in `<head>`",
		description: "Unexpected text character `%c`. Only use text in `<noscript>`s in `<body>`",
		url: !1
	},
	duplicateAttribute: {
		reason: "Unexpected duplicate attribute",
		description: "Unexpectedly double attribute. Expected attributes to occur only once"
	},
	endTagWithAttributes: {
		reason: "Unexpected attribute on closing tag",
		description: "Unexpected attribute. Expected `>` instead"
	},
	endTagWithTrailingSolidus: {
		reason: "Unexpected slash at end of closing tag",
		description: "Unexpected `%c-1`. Expected `>` instead"
	},
	endTagWithoutMatchingOpenElement: {
		reason: "Unexpected unopened end tag",
		description: "Unexpected end tag. Expected no end tag or another end tag",
		url: !1
	},
	eofBeforeTagName: {
		reason: "Unexpected end of file",
		description: "Unexpected end of file. Expected tag name instead"
	},
	eofInCdata: {
		reason: "Unexpected end of file in CDATA",
		description: "Unexpected end of file. Expected `]]>` to close the CDATA"
	},
	eofInComment: {
		reason: "Unexpected end of file in comment",
		description: "Unexpected end of file. Expected `-->` to close the comment"
	},
	eofInDoctype: {
		reason: "Unexpected end of file in doctype",
		description: "Unexpected end of file. Expected a valid doctype (such as `<!doctype html>`)"
	},
	eofInElementThatCanContainOnlyText: {
		reason: "Unexpected end of file in element that can only contain text",
		description: "Unexpected end of file. Expected text or a closing tag",
		url: !1
	},
	eofInScriptHtmlCommentLikeText: {
		reason: "Unexpected end of file in comment inside script",
		description: "Unexpected end of file. Expected `-->` to close the comment"
	},
	eofInTag: {
		reason: "Unexpected end of file in tag",
		description: "Unexpected end of file. Expected `>` to close the tag"
	},
	incorrectlyClosedComment: {
		reason: "Incorrectly closed comment",
		description: "Unexpected `%c-1`. Expected `-->` to close the comment"
	},
	incorrectlyOpenedComment: {
		reason: "Incorrectly opened comment",
		description: "Unexpected `%c`. Expected `<!--` to open the comment"
	},
	invalidCharacterSequenceAfterDoctypeName: {
		reason: "Invalid sequence after doctype name",
		description: "Unexpected sequence at `%c`. Expected `public` or `system`"
	},
	invalidFirstCharacterOfTagName: {
		reason: "Invalid first character in tag name",
		description: "Unexpected `%c`. Expected an ASCII letter instead"
	},
	misplacedDoctype: {
		reason: "Misplaced doctype",
		description: "Unexpected doctype. Expected doctype before head",
		url: !1
	},
	misplacedStartTagForHeadElement: {
		reason: "Misplaced `<head>` start tag",
		description: "Unexpected start tag `<head>`. Expected `<head>` directly after doctype",
		url: !1
	},
	missingAttributeValue: {
		reason: "Missing attribute value",
		description: "Unexpected `%c-1`. Expected an attribute value or no `%c-1` instead"
	},
	missingDoctype: {
		reason: "Missing doctype before other content",
		description: "Expected a `<!doctype html>` before anything else",
		url: !1
	},
	missingDoctypeName: {
		reason: "Missing doctype name",
		description: "Unexpected doctype end at `%c`. Expected `html` instead"
	},
	missingDoctypePublicIdentifier: {
		reason: "Missing public identifier in doctype",
		description: "Unexpected `%c`. Expected identifier for `public` instead"
	},
	missingDoctypeSystemIdentifier: {
		reason: "Missing system identifier in doctype",
		description: "Unexpected `%c`. Expected identifier for `system` instead (suggested: `\"about:legacy-compat\"`)"
	},
	missingEndTagName: {
		reason: "Missing name in end tag",
		description: "Unexpected `%c`. Expected an ASCII letter instead"
	},
	missingQuoteBeforeDoctypePublicIdentifier: {
		reason: "Missing quote before public identifier in doctype",
		description: "Unexpected `%c`. Expected `\"` or `'` instead"
	},
	missingQuoteBeforeDoctypeSystemIdentifier: {
		reason: "Missing quote before system identifier in doctype",
		description: "Unexpected `%c`. Expected `\"` or `'` instead"
	},
	missingSemicolonAfterCharacterReference: {
		reason: "Missing semicolon after character reference",
		description: "Unexpected `%c`. Expected `;` instead"
	},
	missingWhitespaceAfterDoctypePublicKeyword: {
		reason: "Missing whitespace after public identifier in doctype",
		description: "Unexpected `%c`. Expected ASCII whitespace instead"
	},
	missingWhitespaceAfterDoctypeSystemKeyword: {
		reason: "Missing whitespace after system identifier in doctype",
		description: "Unexpected `%c`. Expected ASCII whitespace instead"
	},
	missingWhitespaceBeforeDoctypeName: {
		reason: "Missing whitespace before doctype name",
		description: "Unexpected `%c`. Expected ASCII whitespace instead"
	},
	missingWhitespaceBetweenAttributes: {
		reason: "Missing whitespace between attributes",
		description: "Unexpected `%c`. Expected ASCII whitespace instead"
	},
	missingWhitespaceBetweenDoctypePublicAndSystemIdentifiers: {
		reason: "Missing whitespace between public and system identifiers in doctype",
		description: "Unexpected `%c`. Expected ASCII whitespace instead"
	},
	nestedComment: {
		reason: "Unexpected nested comment",
		description: "Unexpected `<!--`. Expected `-->`"
	},
	nestedNoscriptInHead: {
		reason: "Unexpected nested `<noscript>` in `<head>`",
		description: "Unexpected `<noscript>`. Expected a closing tag or a meta element",
		url: !1
	},
	nonConformingDoctype: {
		reason: "Unexpected non-conforming doctype declaration",
		description: "Expected `<!doctype html>` or `<!doctype html system \"about:legacy-compat\">`",
		url: !1
	},
	nonVoidHtmlElementStartTagWithTrailingSolidus: {
		reason: "Unexpected trailing slash on start tag of non-void element",
		description: "Unexpected `/`. Expected `>` instead"
	},
	noncharacterCharacterReference: {
		reason: "Unexpected noncharacter code point referenced by character reference",
		description: "Unexpected code point. Do not use noncharacters in HTML"
	},
	noncharacterInInputStream: {
		reason: "Unexpected noncharacter character",
		description: "Unexpected code point `%x`. Do not use noncharacters in HTML"
	},
	nullCharacterReference: {
		reason: "Unexpected NULL character referenced by character reference",
		description: "Unexpected code point. Do not use NULL characters in HTML"
	},
	openElementsLeftAfterEof: {
		reason: "Unexpected end of file",
		description: "Unexpected end of file. Expected closing tag instead",
		url: !1
	},
	surrogateCharacterReference: {
		reason: "Unexpected surrogate character referenced by character reference",
		description: "Unexpected code point. Do not use lone surrogate characters in HTML"
	},
	surrogateInInputStream: {
		reason: "Unexpected surrogate character",
		description: "Unexpected code point `%x`. Do not use lone surrogate characters in HTML"
	},
	unexpectedCharacterAfterDoctypeSystemIdentifier: {
		reason: "Invalid character after system identifier in doctype",
		description: "Unexpected character at `%c`. Expected `>`"
	},
	unexpectedCharacterInAttributeName: {
		reason: "Unexpected character in attribute name",
		description: "Unexpected `%c`. Expected whitespace, `/`, `>`, `=`, or probably an ASCII letter"
	},
	unexpectedCharacterInUnquotedAttributeValue: {
		reason: "Unexpected character in unquoted attribute value",
		description: "Unexpected `%c`. Quote the attribute value to include it"
	},
	unexpectedEqualsSignBeforeAttributeName: {
		reason: "Unexpected equals sign before attribute name",
		description: "Unexpected `%c`. Add an attribute name before it"
	},
	unexpectedNullCharacter: {
		reason: "Unexpected NULL character",
		description: "Unexpected code point `%x`. Do not use NULL characters in HTML"
	},
	unexpectedQuestionMarkInsteadOfTagName: {
		reason: "Unexpected question mark instead of tag name",
		description: "Unexpected `%c`. Expected an ASCII letter instead"
	},
	unexpectedSolidusInTag: {
		reason: "Unexpected slash in tag",
		description: "Unexpected `%c-1`. Expected it followed by `>` or in a quoted attribute value"
	},
	unknownNamedCharacterReference: {
		reason: "Unexpected unknown named character reference",
		description: "Unexpected character reference. Expected known named character references"
	}
}, eI = "https://html.spec.whatwg.org/multipage/parsing.html#parse-error-", tI = /-[a-z]/g, nI = /%c(?:([+-])(\d+))?/g, rI = /%x/g, iI = {
	2: !0,
	1: !1,
	0: null
}, sI = {};
function nh(e, t) {
	const n = t || sI, { onerror: r } = n, i = e instanceof cs ? e : new cs(e), s = n.fragment ? JN : jN, a = String(i);
	return Ou(s(a, {
		sourceCodeLocationInfo: !0,
		onParseError: n.onerror ? l : null,
		scriptingEnabled: !1
	}), {
		file: i,
		space: n.space,
		verbose: n.verbose
	});
	function l(h) {
		const { code: E } = h, f = aI(E), m = n[f] ?? !0, d = typeof m == "number" ? m : m ? 1 : 0;
		if (d) {
			const S = ZN[f], y = new th(D(S.reason), {
				place: {
					start: {
						line: h.startLine,
						column: h.startCol,
						offset: h.startOffset
					},
					end: {
						line: h.endLine,
						column: h.endCol,
						offset: h.endOffset
					}
				},
				ruleId: E,
				source: "hast-util-from-html"
			});
			i.path && (y.file = i.path, y.name = i.path + ":" + y.name), y.fatal = iI[d], y.note = D(S.description), y.url = S.url === !1 ? void 0 : eI + E, r(y);
		}
		function D(S) {
			return S.replace(nI, y).replace(rI, N);
			function y(F, B, M) {
				const U = (M ? Number(M) : 0) * (B === "-" ? -1 : 1);
				return uI(a.charAt(h.startOffset + U));
			}
			function N() {
				return lI(a.charCodeAt(h.startOffset));
			}
		}
	}
}
function aI(e) {
	return e.replace(tI, oI);
}
function oI(e) {
	return e.charAt(1).toUpperCase();
}
function uI(e) {
	return e === "`" ? "` ` `" : e;
}
function lI(e) {
	return "0x" + e.toString(16).toUpperCase();
}
const cI = {
	note: {
		title: "NOTE",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 14 16\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M6.3 5.69a.942.942 0 0 1-.28-.7c0-.28.09-.52.28-.7.19-.18.42-.28.7-.28.28 0 .52.09.7.28.18.19.28.42.28.7 0 .28-.09.52-.28.7a1 1 0 0 1-.7.3c-.28 0-.52-.11-.7-.3zM8 7.99c-.02-.25-.11-.48-.31-.69-.2-.19-.42-.3-.69-.31H6c-.27.02-.48.13-.69.31-.2.2-.3.44-.31.69h1v3c.02.27.11.5.31.69.2.2.42.31.69.31h1c.27 0 .48-.11.69-.31.2-.19.3-.42.31-.69H8V7.98v.01zM7 2.3c-3.14 0-5.7 2.54-5.7 5.68 0 3.14 2.56 5.7 5.7 5.7s5.7-2.55 5.7-5.7c0-3.15-2.56-5.69-5.7-5.69v.01zM7 .98c3.86 0 7 3.14 7 7s-3.14 7-7 7-7-3.12-7-7 3.14-7 7-7z\"></path></svg>"
	},
	tip: {
		title: "TIP",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 12 16\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M6.5 0C3.48 0 1 2.19 1 5c0 .92.55 2.25 1 3 1.34 2.25 1.78 2.78 2 4v1h5v-1c.22-1.22.66-1.75 2-4 .45-.75 1-2.08 1-3 0-2.81-2.48-5-5.5-5zm3.64 7.48c-.25.44-.47.8-.67 1.11-.86 1.41-1.25 2.06-1.45 3.23-.02.05-.02.11-.02.17H5c0-.06 0-.13-.02-.17-.2-1.17-.59-1.83-1.45-3.23-.2-.31-.42-.67-.67-1.11C2.44 6.78 2 5.65 2 5c0-2.2 2.02-4 4.5-4 1.22 0 2.36.42 3.22 1.19C10.55 2.94 11 3.94 11 5c0 .66-.44 1.78-.86 2.48zM4 14h5c-.23 1.14-1.3 2-2.5 2s-2.27-.86-2.5-2z\"></path></svg>"
	},
	info: {
		title: "INFO",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 14 16\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M7 2.3c3.14 0 5.7 2.56 5.7 5.7s-2.56 5.7-5.7 5.7A5.71 5.71 0 0 1 1.3 8c0-3.14 2.56-5.7 5.7-5.7zM7 1C3.14 1 0 4.14 0 8s3.14 7 7 7 7-3.14 7-7-3.14-7-7-7zm1 3H6v5h2V4zm0 6H6v2h2v-2z\"></path></svg>"
	},
	warning: {
		title: "WARNING",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 16 16\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M8.893 1.5c-.183-.31-.52-.5-.887-.5s-.703.19-.886.5L.138 13.499a.98.98 0 0 0 0 1.001c.193.31.53.501.886.501h13.964c.367 0 .704-.19.877-.5a1.03 1.03 0 0 0 .01-1.002L8.893 1.5zm.133 11.497H6.987v-2.003h2.039v2.003zm0-3.004H6.987V5.987h2.039v4.006z\"></path></svg>"
	},
	danger: {
		title: "DANGER",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 12 16\" fill=\"currentColor\" fill-rule=\"evenodd\"><path d=\"M5.05.31c.81 2.17.41 3.38-.52 4.31C3.55 5.67 1.98 6.45.9 7.98c-1.45 2.05-1.7 6.53 3.53 7.7-2.2-1.16-2.67-4.52-.3-6.61-.61 2.03.53 3.33 1.94 2.86 1.39-.47 2.3.53 2.27 1.67-.02.78-.31 1.44-1.13 1.81 3.42-.59 4.78-3.42 4.78-5.56 0-2.84-2.53-3.22-1.25-5.61-1.52.13-2.03 1.13-1.89 2.75.09 1.08-1.02 1.8-1.86 1.33-.67-.41-.66-1.19-.06-1.78C8.18 5.31 8.68 2.45 5.05.32L5.03.3l.02.01z\"></path></svg>"
	}
}, hI = {
	note: {
		title: "Note",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8Zm8-6.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM6.5 7.75A.75.75 0 0 1 7.25 7h1a.75.75 0 0 1 .75.75v2.75h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5h.25v-2h-.25a.75.75 0 0 1-.75-.75ZM8 6a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z\"></path></svg>"
	},
	tip: {
		title: "Tip",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M8 1.5c-2.363 0-4 1.69-4 3.75 0 .984.424 1.625.984 2.304l.214.253c.223.264.47.556.673.848.284.411.537.896.621 1.49a.75.75 0 0 1-1.484.211c-.04-.282-.163-.547-.37-.847a8.456 8.456 0 0 0-.542-.68c-.084-.1-.173-.205-.268-.32C3.201 7.75 2.5 6.766 2.5 5.25 2.5 2.31 4.863 0 8 0s5.5 2.31 5.5 5.25c0 1.516-.701 2.5-1.328 3.259-.095.115-.184.22-.268.319-.207.245-.383.453-.541.681-.208.3-.33.565-.37.847a.751.751 0 0 1-1.485-.212c.084-.593.337-1.078.621-1.489.203-.292.45-.584.673-.848.075-.088.147-.173.213-.253.561-.679.985-1.32.985-2.304 0-2.06-1.637-3.75-4-3.75ZM5.75 12h4.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5ZM6 15.25a.75.75 0 0 1 .75-.75h2.5a.75.75 0 0 1 0 1.5h-2.5a.75.75 0 0 1-.75-.75Z\"></path></svg>"
	},
	important: {
		title: "Important",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M0 1.75C0 .784.784 0 1.75 0h12.5C15.216 0 16 .784 16 1.75v9.5A1.75 1.75 0 0 1 14.25 13H8.06l-2.573 2.573A1.458 1.458 0 0 1 3 14.543V13H1.75A1.75 1.75 0 0 1 0 11.25Zm1.75-.25a.25.25 0 0 0-.25.25v9.5c0 .138.112.25.25.25h2a.75.75 0 0 1 .75.75v2.19l2.72-2.72a.749.749 0 0 1 .53-.22h6.5a.25.25 0 0 0 .25-.25v-9.5a.25.25 0 0 0-.25-.25Zm7 2.25v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 9a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z\"></path></svg>"
	},
	warning: {
		title: "Warning",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M6.457 1.047c.659-1.234 2.427-1.234 3.086 0l6.082 11.378A1.75 1.75 0 0 1 14.082 15H1.918a1.75 1.75 0 0 1-1.543-2.575Zm1.763.707a.25.25 0 0 0-.44 0L1.698 13.132a.25.25 0 0 0 .22.368h12.164a.25.25 0 0 0 .22-.368Zm.53 3.996v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 1.5 0ZM9 11a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z\"></path></svg>"
	},
	caution: {
		title: "Caution",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 16 16\" fill=\"currentColor\"><path d=\"M4.47.22A.749.749 0 0 1 5 0h6c.199 0 .389.079.53.22l4.25 4.25c.141.14.22.331.22.53v6a.749.749 0 0 1-.22.53l-4.25 4.25A.749.749 0 0 1 11 16H5a.749.749 0 0 1-.53-.22L.22 11.53A.749.749 0 0 1 0 11V5c0-.199.079-.389.22-.53Zm.84 1.28L1.5 5.31v5.38l3.81 3.81h5.38l3.81-3.81V5.31L10.69 1.5ZM8 4a.75.75 0 0 1 .75.75v3.5a.75.75 0 0 1-1.5 0v-3.5A.75.75 0 0 1 8 4Zm0 8a1 1 0 1 1 0-2 1 1 0 0 1 0 2Z\"></path></svg>"
	}
}, ki = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polyline points=\"20 6 9 17 4 12\"></polyline></svg>", Ri = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\" ry=\"1\"></rect><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"></path><path d=\"M12 11h4\"></path><path d=\"M12 16h4\"></path><path d=\"M8 11h.01\"></path><path d=\"M8 16h.01\"></path></svg>", Bi = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z\"></path></svg>", Pi = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"></line><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"></line></svg>", wi = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z\"></path><line x1=\"12\" y1=\"9\" x2=\"12\" y2=\"13\"></line><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"></line></svg>", xi = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"></path><line x1=\"12\" y1=\"17\" x2=\"12.01\" y2=\"17\"></line></svg>", Go = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><polygon points=\"13 2 3 14 12 14 11 22 21 10 12 10 13 2\"></polygon></svg>", Qo = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z\"></path><path d=\"M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z\"></path></svg>", TI = {
	note: {
		title: "Note",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"18\" y1=\"2\" x2=\"22\" y2=\"6\"></line><path d=\"M7.5 20.5 19 9l-4-4L3.5 16.5 2 22z\"></path></svg>"
	},
	abstract: {
		title: "Abstract",
		indicator: Ri
	},
	summary: {
		title: "Summary",
		indicator: Ri
	},
	tldr: {
		title: "Tldr",
		indicator: Ri
	},
	info: {
		title: "Info",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"10\"></circle><line x1=\"12\" y1=\"16\" x2=\"12\" y2=\"12\"></line><line x1=\"12\" y1=\"8\" x2=\"12.01\" y2=\"8\"></line></svg>"
	},
	todo: {
		title: "Todo",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z\"></path><path d=\"m9 12 2 2 4-4\"></path></svg>"
	},
	tip: {
		title: "Tip",
		indicator: Bi
	},
	hint: {
		title: "Hint",
		indicator: Bi
	},
	important: {
		title: "Important",
		indicator: Bi
	},
	success: {
		title: "Success",
		indicator: ki
	},
	check: {
		title: "Check",
		indicator: ki
	},
	done: {
		title: "Done",
		indicator: ki
	},
	question: {
		title: "Question",
		indicator: xi
	},
	help: {
		title: "Help",
		indicator: xi
	},
	faq: {
		title: "Faq",
		indicator: xi
	},
	warning: {
		title: "Warning",
		indicator: wi
	},
	attention: {
		title: "Attention",
		indicator: wi
	},
	caution: {
		title: "Caution",
		indicator: wi
	},
	failure: {
		title: "Failure",
		indicator: Pi
	},
	missing: {
		title: "Missing",
		indicator: Pi
	},
	fail: {
		title: "Fail",
		indicator: Pi
	},
	danger: {
		title: "Danger",
		indicator: Go
	},
	error: {
		title: "Error",
		indicator: Go
	},
	bug: {
		title: "Bug",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect width=\"8\" height=\"14\" x=\"8\" y=\"6\" rx=\"4\"></rect><path d=\"m19 7-3 2\"></path><path d=\"m5 7 3 2\"></path><path d=\"m19 19-3-2\"></path><path d=\"m5 19 3-2\"></path><path d=\"M20 13h-4\"></path><path d=\"M4 13h4\"></path><path d=\"m10 4 1 2\"></path><path d=\"m14 4-1 2\"></path></svg>"
	},
	example: {
		title: "Example",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><line x1=\"8\" y1=\"6\" x2=\"21\" y2=\"6\"></line><line x1=\"8\" y1=\"12\" x2=\"21\" y2=\"12\"></line><line x1=\"8\" y1=\"18\" x2=\"21\" y2=\"18\"></line><line x1=\"3\" y1=\"6\" x2=\"3.01\" y2=\"6\"></line><line x1=\"3\" y1=\"12\" x2=\"3.01\" y2=\"12\"></line><line x1=\"3\" y1=\"18\" x2=\"3.01\" y2=\"18\"></line></svg>"
	},
	quote: {
		title: "Quote",
		indicator: Qo
	},
	cite: {
		title: "Cite",
		indicator: Qo
	}
}, gI = {
	note: {
		title: "NOTE",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><g><circle cx=\"12\" cy=\"12\" r=\"10\"/><path d=\"M12 16v-4m0-4h.01\"/></g></svg>"
	},
	tip: {
		title: "TIP",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 14c.2-1 .7-1.7 1.5-2.5c1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5c.7.7 1.3 1.5 1.5 2.5m0 4h6m-5 4h4\"/></svg>"
	},
	important: {
		title: "IMPORTANT",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2zm-9-8v2m0 4h.01\"/></svg>"
	},
	warning: {
		title: "WARNING",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m21.73 18l-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3M12 9v4m0 4h.01\"/></svg>"
	},
	caution: {
		title: "CAUTION",
		indicator: "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 16h.01M12 8v4m3.312-10a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586l-4.688-4.688A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2z\"/></svg>"
	}
}, gr = /\[!(?<type>[\w-]+)](?<collapsable>[+-]?)\s*(?<title>.*)/g, Ko = /(?<prefix>[^\n]*)\n(?<suffix>[\S\s]*)/g, Mi = {
	github: hI,
	obsidian: TI,
	vitepress: gI,
	docusaurus: cI
}, Mt = {
	container: "callout",
	title: "callout-title",
	content: "callout-content",
	titleIcon: "callout-title-icon",
	foldIcon: "callout-fold-icon",
	titleText: "callout-title-text"
};
function Zt(e, t, n) {
	return typeof e == "function" ? e(t, n) : e;
}
function Xo(e) {
	const t = {};
	for (const n of Object.keys(e)) t[n.toLowerCase()] = e[n];
	return t;
}
function DI(e) {
	const t = {
		theme: "obsidian",
		callouts: Mi.obsidian,
		aliases: {},
		showIndicator: !0,
		tags: {
			nonCollapsibleContainerTagName: "div",
			nonCollapsibleTitleTagName: "div",
			contentTagName: "div",
			titleIconTagName: "div",
			titleTextTagName: "div",
			foldIconTagName: "div"
		},
		props: {
			containerProps: null,
			titleProps: null,
			contentProps: null,
			titleIconProps: null,
			titleTextProps: null,
			foldIconProps: null
		}
	};
	if (e) {
		const { theme: n, callouts: r, aliases: i } = e;
		r && (e.callouts = Xo(r)), i && (e.aliases = Xo(i));
		const s = n ? Mi[n] : Mi.obsidian, a = { ...s };
		if (e.callouts) for (const o of Object.keys(e.callouts)) a[o] = {
			...s[o],
			...e.callouts[o]
		};
		return {
			theme: e.theme ?? t.theme,
			callouts: a,
			aliases: {
				...t.aliases,
				...e.aliases
			},
			showIndicator: e.showIndicator ?? t.showIndicator,
			tags: {
				...t.tags,
				...e.tags
			},
			props: {
				...t.props,
				...e.props
			}
		};
	}
	return t;
}
function AI(e, t) {
	if (Object.keys(t).length === 0) return {};
	const n = structuredClone(e), r = {};
	for (const [i, s] of Object.entries(t)) {
		const a = i.toLowerCase();
		if (n[a]) {
			const o = /* @__PURE__ */ new Set();
			for (const l of s) {
				const h = l.toLowerCase();
				o.has(h) || (r[h] = a, o.add(h));
			}
		}
	}
	return r;
}
function CI(e) {
	return e.filter((t) => !(t.type === "element" && t.tagName === "br"));
}
function _I(e) {
	for (const [t, n] of e.entries()) if (n.type === "text" && n.value.includes(`
`)) return t;
	return -1;
}
function jo(e) {
	return e.type === "text";
}
function NI(e) {
	const t = e.findIndex((n) => !jo(n));
	if (t === -1) {
		if (e.length > 1) {
			const n = e.map((i) => i.value || "").join(""), r = e[0];
			r.value = n, delete r.position, e.splice(1);
		}
		return;
	}
	if (t > 1) {
		let n = "";
		for (let i = 0; i < t; i++) {
			const s = e[i];
			jo(s) && (n += s.value);
		}
		const r = e[0];
		r.value = n, delete r.position, e.splice(1, t - 1);
	}
}
function vt(e, t) {
	const n = e ? { ...e } : {}, r = /* @__PURE__ */ new Set(), i = (s) => {
		if (typeof s == "string") for (const a of s.split(/\s+/)) a && r.add(a);
		else if (Array.isArray(s)) for (const a of s) typeof a == "string" && a && r.add(a);
	};
	return !n.class && !n.className && r.add(t), n.class !== void 0 && n.class !== null && (i(n.class), delete n.class), n.className !== void 0 && n.className !== null && (i(n.className), delete n.className), n.className = [...r], n;
}
function II(e, t, n, r) {
	const i = e[t]?.indicator;
	if (!i) return null;
	const s = nh(i, {
		space: "svg",
		fragment: !0
	}), a = vt(r, Mt.titleIcon);
	return a["aria-hidden"] = "true", le(n, a, s);
}
function bI(e, t) {
	const n = nh("<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"1em\" height=\"1em\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"m6 9 6 6 6-6\"></path></svg>", {
		space: "svg",
		fragment: !0
	}), r = vt(t, Mt.foldIcon);
	return r["aria-hidden"] = "true", le(e, r, n);
}
const SI = (e) => {
	const { theme: t, callouts: n, aliases: r, showIndicator: i, tags: s, props: a } = DI(e), { nonCollapsibleContainerTagName: o, nonCollapsibleTitleTagName: l, contentTagName: h, titleIconTagName: E, titleTextTagName: f, foldIconTagName: m } = s, { containerProps: d, titleProps: D, contentProps: S, titleIconProps: y, titleTextProps: N, foldIconProps: F } = a;
	return (B) => {
		Ae(B, "element", (M) => {
			if (!Mn(M, "blockquote") || (M.children = M.children.filter((Fe) => !(Fe.type === "text" && Fe.value === `
`)), M.children.length === 0) || !Mn(M.children[0], "p")) return;
			const U = M.children[0];
			if (U.children.length === 0 || U.children[0].type !== "text") return;
			const P = AI(n, r), X = gr.exec(U.children[0].value);
			gr.lastIndex = 0;
			const J = X?.groups?.type.toLowerCase();
			if (!J || !(J in n || J in P)) return;
			U.children = CI(U.children);
			const H = _I(U.children);
			if (H !== -1) {
				const Fe = U.children[H];
				if (Fe.type !== "text") return;
				const at = Ko.exec(Fe.value);
				if (Ko.lastIndex = 0, at?.groups) {
					const { prefix: de, suffix: dt } = at.groups, qe = [...M.children[0].children.slice(0, H), ...de ? [{
						type: "text",
						value: de
					}] : []];
					if (dt) {
						const nt = le("p", dt, M.children[0].children.slice(H + 1));
						M.children = [
							{
								...U,
								children: qe
							},
							nt,
							...M.children.slice(1)
						];
					} else {
						const nt = le("p", M.children[0].children.slice(H + 1));
						M.children = [
							{
								...U,
								children: qe
							},
							nt,
							...M.children.slice(1)
						];
					}
				}
			}
			const L = J in n && !(J in P) ? J : P[J], W = Zt(d, M, L), K = Zt(D, M, L), j = Zt(S, M, L), ie = Zt(y, M, L), O = Zt(N, M, L), se = Zt(F, M, L), he = M.children[0];
			if (!Mn(he)) return;
			const Ie = he.children[0];
			if (Ie.type !== "text") return;
			NI(he.children);
			const He = gr.exec(Ie.value);
			if (gr.lastIndex = 0, !He?.groups) return;
			const { title: I, collapsable: Se } = He.groups;
			I ? Ie.value = I : he.children.shift(), he.tagName = f, he.properties = vt(O, Mt.titleText), M.tagName = Se ? "details" : o, M.properties = vt(W, Mt.container), M.properties["data-callout"] = L, M.properties["data-collapsible"] = Se ? "true" : "false", M.properties.open = Se === "+" ? "open" : void 0;
			const $e = t === "github" || t === "obsidian" ? L.charAt(0).toUpperCase() + L.slice(1) : L.toUpperCase(), b = n[L].title?.trim();
			M.children = [le(Se ? "summary" : l, vt(K, Mt.title), [
				i ? II(n, L, E, ie) : null,
				he.children.length > 0 ? he : le(f, vt(O, Mt.titleText), b === "" ? $e : b ?? $e),
				Se ? bI(m, se) : null
			]), le(h, vt(j, Mt.content), M.children.slice(1))];
		});
	};
}, gs = (e, t) => {
	if (e.includes(`
`)) return e.split(`
`).map((a) => gs(a, t)).join(`
`);
	if (t === "npm") return e;
	if (e.trim() === "npm ci") return t === "yarn" ? "yarn install --immutable" : `${t} install --frozen-lockfile`;
	const n = e.trim().match(/^npm\s+(?:install|i)\s+(.+)$/);
	if (n) return `${t} add ${n[1]}`;
	const r = e.trim().match(/^npm\s+(?:uninstall|remove|rm)\s+(.+)$/);
	if (r) return `${t} remove ${r[1]}`;
	const i = e.trim().match(/^npm\s+run\s+(.+)$/);
	if (i) return `${t} run ${i[1]}`;
	const s = e.trim().match(/^npx\s+(.+)$/);
	return s ? t === "bun" ? `bunx ${s[1]}` : `${t} dlx ${s[1]}` : e;
}, Jo = (e) => ({
	type: "paragraph",
	children: [{
		type: "text",
		value: e
	}]
}), rh = (e, t, n) => {
	for (let r = 0; r < e.children.length; r += 1) {
		const i = e.children[r];
		if (i.type !== "code" || i.meta?.trim() !== "npm2yarn") {
			"children" in i && rh(i, t, n);
			continue;
		}
		const s = i;
		for (const a of s.value.split(`
`)) {
			const o = a.trim();
			/^(?:npm|npx)\s/.test(o) && gs(o, "pnpm") === o && n(o, s);
		}
		e.children.splice(r, 1, Jo("::: code-group"), ...t.map((a) => ({
			type: "code",
			lang: s.lang,
			meta: `[${a}]`,
			value: gs(s.value, a)
		})), Jo(":::")), r += t.length + 1;
	}
}, FI = (e = {}) => {
	const t = e.packageManagers ?? [
		"npm",
		"pnpm",
		"yarn",
		"bun"
	], n = e.diagnostics ?? "warn";
	return (r, i) => rh(r, t, (s, a) => {
		if (n === "silent") return;
		const o = `Unable to translate npm command: "${s}".`;
		n === "error" ? i.fail(o, a.position, "rehype-code-group:package-manager") : i.message(o, a.position, "rehype-code-group:package-manager");
	});
}, Zo = (e) => e.type === "paragraph" && e.children.length === 1 && e.children[0].type === "text" ? e.children[0].value.trim() : void 0, ih = (e, t) => {
	for (let n = 0; n < e.children.length; n += 1) {
		const r = e.children[n];
		if (Zo(r) !== "::: code-group") {
			"children" in r && ih(r, t);
			continue;
		}
		let i = n + 1;
		for (; i < e.children.length && Zo(e.children[i]) !== ":::";) i += 1;
		if (i >= e.children.length) continue;
		const s = e.children.slice(n + 1, i);
		if (s.length === 0 || s.some((l) => l.type !== "code")) continue;
		const a = s.map((l) => {
			const h = l.meta?.trim(), E = h?.match(/(?:^|\s)\[([^\]]+)\](?:\s|$)/);
			return E ? {
				block: l,
				label: E[1],
				remainingMeta: h?.replace(E[0], " ").trim() || void 0
			} : void 0;
		});
		if (a.some((l) => !l)) continue;
		for (const l of a) l && t.setMeta(l.block, l.remainingMeta);
		const o = a.map((l) => l?.label ?? "");
		t.setParagraphText(r, `::: code-group labels=[${o.map((l) => JSON.stringify(l)).join(", ")}]`);
	}
}, yI = () => (e) => {
	ih(e, {
		setMeta: (t, n) => {
			t.meta = n;
		},
		setParagraphText: (t, n) => {
			t.children = [{
				type: "text",
				value: n
			}];
		}
	});
}, LI = function(e) {
	const { components: t = {} } = e;
	return (n, r) => {
		const i = {
			tree: n,
			vfile: r,
			processor: this
		};
		Ae(n, (s, a, o) => {
			if (!Mn(s)) return;
			const l = t[s.tagName];
			if (l && o && a != null) {
				let h = l(s.properties || {}, s.children, i);
				if (h == null ? h = [] : Array.isArray(h) || (h = [h]), !h.every(OI)) throw new Error(`rehype-components: Component function is expected to return ElementContent or an array of ElementContent, but got ${JSON.stringify(h)}.`);
				return o.children.splice(a, 1, ...h), [bt, a];
			}
		});
	};
};
function OI(e) {
	return !!(Mn(e) || kI(e, "type") && (e.type === "text" || e.type === "comment"));
}
function kI(e, t) {
	return typeof e == "object" && e !== null && t in e;
}
const RI = /[\0-\x1F!-,\.\/:-@\[-\^`\{-\xA9\xAB-\xB4\xB6-\xB9\xBB-\xBF\xD7\xF7\u02C2-\u02C5\u02D2-\u02DF\u02E5-\u02EB\u02ED\u02EF-\u02FF\u0375\u0378\u0379\u037E\u0380-\u0385\u0387\u038B\u038D\u03A2\u03F6\u0482\u0530\u0557\u0558\u055A-\u055F\u0589-\u0590\u05BE\u05C0\u05C3\u05C6\u05C8-\u05CF\u05EB-\u05EE\u05F3-\u060F\u061B-\u061F\u066A-\u066D\u06D4\u06DD\u06DE\u06E9\u06FD\u06FE\u0700-\u070F\u074B\u074C\u07B2-\u07BF\u07F6-\u07F9\u07FB\u07FC\u07FE\u07FF\u082E-\u083F\u085C-\u085F\u086B-\u089F\u08B5\u08C8-\u08D2\u08E2\u0964\u0965\u0970\u0984\u098D\u098E\u0991\u0992\u09A9\u09B1\u09B3-\u09B5\u09BA\u09BB\u09C5\u09C6\u09C9\u09CA\u09CF-\u09D6\u09D8-\u09DB\u09DE\u09E4\u09E5\u09F2-\u09FB\u09FD\u09FF\u0A00\u0A04\u0A0B-\u0A0E\u0A11\u0A12\u0A29\u0A31\u0A34\u0A37\u0A3A\u0A3B\u0A3D\u0A43-\u0A46\u0A49\u0A4A\u0A4E-\u0A50\u0A52-\u0A58\u0A5D\u0A5F-\u0A65\u0A76-\u0A80\u0A84\u0A8E\u0A92\u0AA9\u0AB1\u0AB4\u0ABA\u0ABB\u0AC6\u0ACA\u0ACE\u0ACF\u0AD1-\u0ADF\u0AE4\u0AE5\u0AF0-\u0AF8\u0B00\u0B04\u0B0D\u0B0E\u0B11\u0B12\u0B29\u0B31\u0B34\u0B3A\u0B3B\u0B45\u0B46\u0B49\u0B4A\u0B4E-\u0B54\u0B58-\u0B5B\u0B5E\u0B64\u0B65\u0B70\u0B72-\u0B81\u0B84\u0B8B-\u0B8D\u0B91\u0B96-\u0B98\u0B9B\u0B9D\u0BA0-\u0BA2\u0BA5-\u0BA7\u0BAB-\u0BAD\u0BBA-\u0BBD\u0BC3-\u0BC5\u0BC9\u0BCE\u0BCF\u0BD1-\u0BD6\u0BD8-\u0BE5\u0BF0-\u0BFF\u0C0D\u0C11\u0C29\u0C3A-\u0C3C\u0C45\u0C49\u0C4E-\u0C54\u0C57\u0C5B-\u0C5F\u0C64\u0C65\u0C70-\u0C7F\u0C84\u0C8D\u0C91\u0CA9\u0CB4\u0CBA\u0CBB\u0CC5\u0CC9\u0CCE-\u0CD4\u0CD7-\u0CDD\u0CDF\u0CE4\u0CE5\u0CF0\u0CF3-\u0CFF\u0D0D\u0D11\u0D45\u0D49\u0D4F-\u0D53\u0D58-\u0D5E\u0D64\u0D65\u0D70-\u0D79\u0D80\u0D84\u0D97-\u0D99\u0DB2\u0DBC\u0DBE\u0DBF\u0DC7-\u0DC9\u0DCB-\u0DCE\u0DD5\u0DD7\u0DE0-\u0DE5\u0DF0\u0DF1\u0DF4-\u0E00\u0E3B-\u0E3F\u0E4F\u0E5A-\u0E80\u0E83\u0E85\u0E8B\u0EA4\u0EA6\u0EBE\u0EBF\u0EC5\u0EC7\u0ECE\u0ECF\u0EDA\u0EDB\u0EE0-\u0EFF\u0F01-\u0F17\u0F1A-\u0F1F\u0F2A-\u0F34\u0F36\u0F38\u0F3A-\u0F3D\u0F48\u0F6D-\u0F70\u0F85\u0F98\u0FBD-\u0FC5\u0FC7-\u0FFF\u104A-\u104F\u109E\u109F\u10C6\u10C8-\u10CC\u10CE\u10CF\u10FB\u1249\u124E\u124F\u1257\u1259\u125E\u125F\u1289\u128E\u128F\u12B1\u12B6\u12B7\u12BF\u12C1\u12C6\u12C7\u12D7\u1311\u1316\u1317\u135B\u135C\u1360-\u137F\u1390-\u139F\u13F6\u13F7\u13FE-\u1400\u166D\u166E\u1680\u169B-\u169F\u16EB-\u16ED\u16F9-\u16FF\u170D\u1715-\u171F\u1735-\u173F\u1754-\u175F\u176D\u1771\u1774-\u177F\u17D4-\u17D6\u17D8-\u17DB\u17DE\u17DF\u17EA-\u180A\u180E\u180F\u181A-\u181F\u1879-\u187F\u18AB-\u18AF\u18F6-\u18FF\u191F\u192C-\u192F\u193C-\u1945\u196E\u196F\u1975-\u197F\u19AC-\u19AF\u19CA-\u19CF\u19DA-\u19FF\u1A1C-\u1A1F\u1A5F\u1A7D\u1A7E\u1A8A-\u1A8F\u1A9A-\u1AA6\u1AA8-\u1AAF\u1AC1-\u1AFF\u1B4C-\u1B4F\u1B5A-\u1B6A\u1B74-\u1B7F\u1BF4-\u1BFF\u1C38-\u1C3F\u1C4A-\u1C4C\u1C7E\u1C7F\u1C89-\u1C8F\u1CBB\u1CBC\u1CC0-\u1CCF\u1CD3\u1CFB-\u1CFF\u1DFA\u1F16\u1F17\u1F1E\u1F1F\u1F46\u1F47\u1F4E\u1F4F\u1F58\u1F5A\u1F5C\u1F5E\u1F7E\u1F7F\u1FB5\u1FBD\u1FBF-\u1FC1\u1FC5\u1FCD-\u1FCF\u1FD4\u1FD5\u1FDC-\u1FDF\u1FED-\u1FF1\u1FF5\u1FFD-\u203E\u2041-\u2053\u2055-\u2070\u2072-\u207E\u2080-\u208F\u209D-\u20CF\u20F1-\u2101\u2103-\u2106\u2108\u2109\u2114\u2116-\u2118\u211E-\u2123\u2125\u2127\u2129\u212E\u213A\u213B\u2140-\u2144\u214A-\u214D\u214F-\u215F\u2189-\u24B5\u24EA-\u2BFF\u2C2F\u2C5F\u2CE5-\u2CEA\u2CF4-\u2CFF\u2D26\u2D28-\u2D2C\u2D2E\u2D2F\u2D68-\u2D6E\u2D70-\u2D7E\u2D97-\u2D9F\u2DA7\u2DAF\u2DB7\u2DBF\u2DC7\u2DCF\u2DD7\u2DDF\u2E00-\u2E2E\u2E30-\u3004\u3008-\u3020\u3030\u3036\u3037\u303D-\u3040\u3097\u3098\u309B\u309C\u30A0\u30FB\u3100-\u3104\u3130\u318F-\u319F\u31C0-\u31EF\u3200-\u33FF\u4DC0-\u4DFF\u9FFD-\u9FFF\uA48D-\uA4CF\uA4FE\uA4FF\uA60D-\uA60F\uA62C-\uA63F\uA673\uA67E\uA6F2-\uA716\uA720\uA721\uA789\uA78A\uA7C0\uA7C1\uA7CB-\uA7F4\uA828-\uA82B\uA82D-\uA83F\uA874-\uA87F\uA8C6-\uA8CF\uA8DA-\uA8DF\uA8F8-\uA8FA\uA8FC\uA92E\uA92F\uA954-\uA95F\uA97D-\uA97F\uA9C1-\uA9CE\uA9DA-\uA9DF\uA9FF\uAA37-\uAA3F\uAA4E\uAA4F\uAA5A-\uAA5F\uAA77-\uAA79\uAAC3-\uAADA\uAADE\uAADF\uAAF0\uAAF1\uAAF7-\uAB00\uAB07\uAB08\uAB0F\uAB10\uAB17-\uAB1F\uAB27\uAB2F\uAB5B\uAB6A-\uAB6F\uABEB\uABEE\uABEF\uABFA-\uABFF\uD7A4-\uD7AF\uD7C7-\uD7CA\uD7FC-\uD7FF\uE000-\uF8FF\uFA6E\uFA6F\uFADA-\uFAFF\uFB07-\uFB12\uFB18-\uFB1C\uFB29\uFB37\uFB3D\uFB3F\uFB42\uFB45\uFBB2-\uFBD2\uFD3E-\uFD4F\uFD90\uFD91\uFDC8-\uFDEF\uFDFC-\uFDFF\uFE10-\uFE1F\uFE30-\uFE32\uFE35-\uFE4C\uFE50-\uFE6F\uFE75\uFEFD-\uFF0F\uFF1A-\uFF20\uFF3B-\uFF3E\uFF40\uFF5B-\uFF65\uFFBF-\uFFC1\uFFC8\uFFC9\uFFD0\uFFD1\uFFD8\uFFD9\uFFDD-\uFFFF]|\uD800[\uDC0C\uDC27\uDC3B\uDC3E\uDC4E\uDC4F\uDC5E-\uDC7F\uDCFB-\uDD3F\uDD75-\uDDFC\uDDFE-\uDE7F\uDE9D-\uDE9F\uDED1-\uDEDF\uDEE1-\uDEFF\uDF20-\uDF2C\uDF4B-\uDF4F\uDF7B-\uDF7F\uDF9E\uDF9F\uDFC4-\uDFC7\uDFD0\uDFD6-\uDFFF]|\uD801[\uDC9E\uDC9F\uDCAA-\uDCAF\uDCD4-\uDCD7\uDCFC-\uDCFF\uDD28-\uDD2F\uDD64-\uDDFF\uDF37-\uDF3F\uDF56-\uDF5F\uDF68-\uDFFF]|\uD802[\uDC06\uDC07\uDC09\uDC36\uDC39-\uDC3B\uDC3D\uDC3E\uDC56-\uDC5F\uDC77-\uDC7F\uDC9F-\uDCDF\uDCF3\uDCF6-\uDCFF\uDD16-\uDD1F\uDD3A-\uDD7F\uDDB8-\uDDBD\uDDC0-\uDDFF\uDE04\uDE07-\uDE0B\uDE14\uDE18\uDE36\uDE37\uDE3B-\uDE3E\uDE40-\uDE5F\uDE7D-\uDE7F\uDE9D-\uDEBF\uDEC8\uDEE7-\uDEFF\uDF36-\uDF3F\uDF56-\uDF5F\uDF73-\uDF7F\uDF92-\uDFFF]|\uD803[\uDC49-\uDC7F\uDCB3-\uDCBF\uDCF3-\uDCFF\uDD28-\uDD2F\uDD3A-\uDE7F\uDEAA\uDEAD-\uDEAF\uDEB2-\uDEFF\uDF1D-\uDF26\uDF28-\uDF2F\uDF51-\uDFAF\uDFC5-\uDFDF\uDFF7-\uDFFF]|\uD804[\uDC47-\uDC65\uDC70-\uDC7E\uDCBB-\uDCCF\uDCE9-\uDCEF\uDCFA-\uDCFF\uDD35\uDD40-\uDD43\uDD48-\uDD4F\uDD74\uDD75\uDD77-\uDD7F\uDDC5-\uDDC8\uDDCD\uDDDB\uDDDD-\uDDFF\uDE12\uDE38-\uDE3D\uDE3F-\uDE7F\uDE87\uDE89\uDE8E\uDE9E\uDEA9-\uDEAF\uDEEB-\uDEEF\uDEFA-\uDEFF\uDF04\uDF0D\uDF0E\uDF11\uDF12\uDF29\uDF31\uDF34\uDF3A\uDF45\uDF46\uDF49\uDF4A\uDF4E\uDF4F\uDF51-\uDF56\uDF58-\uDF5C\uDF64\uDF65\uDF6D-\uDF6F\uDF75-\uDFFF]|\uD805[\uDC4B-\uDC4F\uDC5A-\uDC5D\uDC62-\uDC7F\uDCC6\uDCC8-\uDCCF\uDCDA-\uDD7F\uDDB6\uDDB7\uDDC1-\uDDD7\uDDDE-\uDDFF\uDE41-\uDE43\uDE45-\uDE4F\uDE5A-\uDE7F\uDEB9-\uDEBF\uDECA-\uDEFF\uDF1B\uDF1C\uDF2C-\uDF2F\uDF3A-\uDFFF]|\uD806[\uDC3B-\uDC9F\uDCEA-\uDCFE\uDD07\uDD08\uDD0A\uDD0B\uDD14\uDD17\uDD36\uDD39\uDD3A\uDD44-\uDD4F\uDD5A-\uDD9F\uDDA8\uDDA9\uDDD8\uDDD9\uDDE2\uDDE5-\uDDFF\uDE3F-\uDE46\uDE48-\uDE4F\uDE9A-\uDE9C\uDE9E-\uDEBF\uDEF9-\uDFFF]|\uD807[\uDC09\uDC37\uDC41-\uDC4F\uDC5A-\uDC71\uDC90\uDC91\uDCA8\uDCB7-\uDCFF\uDD07\uDD0A\uDD37-\uDD39\uDD3B\uDD3E\uDD48-\uDD4F\uDD5A-\uDD5F\uDD66\uDD69\uDD8F\uDD92\uDD99-\uDD9F\uDDAA-\uDEDF\uDEF7-\uDFAF\uDFB1-\uDFFF]|\uD808[\uDF9A-\uDFFF]|\uD809[\uDC6F-\uDC7F\uDD44-\uDFFF]|[\uD80A\uD80B\uD80E-\uD810\uD812-\uD819\uD824-\uD82B\uD82D\uD82E\uD830-\uD833\uD837\uD839\uD83D\uD83F\uD87B-\uD87D\uD87F\uD885-\uDB3F\uDB41-\uDBFF][\uDC00-\uDFFF]|\uD80D[\uDC2F-\uDFFF]|\uD811[\uDE47-\uDFFF]|\uD81A[\uDE39-\uDE3F\uDE5F\uDE6A-\uDECF\uDEEE\uDEEF\uDEF5-\uDEFF\uDF37-\uDF3F\uDF44-\uDF4F\uDF5A-\uDF62\uDF78-\uDF7C\uDF90-\uDFFF]|\uD81B[\uDC00-\uDE3F\uDE80-\uDEFF\uDF4B-\uDF4E\uDF88-\uDF8E\uDFA0-\uDFDF\uDFE2\uDFE5-\uDFEF\uDFF2-\uDFFF]|\uD821[\uDFF8-\uDFFF]|\uD823[\uDCD6-\uDCFF\uDD09-\uDFFF]|\uD82C[\uDD1F-\uDD4F\uDD53-\uDD63\uDD68-\uDD6F\uDEFC-\uDFFF]|\uD82F[\uDC6B-\uDC6F\uDC7D-\uDC7F\uDC89-\uDC8F\uDC9A-\uDC9C\uDC9F-\uDFFF]|\uD834[\uDC00-\uDD64\uDD6A-\uDD6C\uDD73-\uDD7A\uDD83\uDD84\uDD8C-\uDDA9\uDDAE-\uDE41\uDE45-\uDFFF]|\uD835[\uDC55\uDC9D\uDCA0\uDCA1\uDCA3\uDCA4\uDCA7\uDCA8\uDCAD\uDCBA\uDCBC\uDCC4\uDD06\uDD0B\uDD0C\uDD15\uDD1D\uDD3A\uDD3F\uDD45\uDD47-\uDD49\uDD51\uDEA6\uDEA7\uDEC1\uDEDB\uDEFB\uDF15\uDF35\uDF4F\uDF6F\uDF89\uDFA9\uDFC3\uDFCC\uDFCD]|\uD836[\uDC00-\uDDFF\uDE37-\uDE3A\uDE6D-\uDE74\uDE76-\uDE83\uDE85-\uDE9A\uDEA0\uDEB0-\uDFFF]|\uD838[\uDC07\uDC19\uDC1A\uDC22\uDC25\uDC2B-\uDCFF\uDD2D-\uDD2F\uDD3E\uDD3F\uDD4A-\uDD4D\uDD4F-\uDEBF\uDEFA-\uDFFF]|\uD83A[\uDCC5-\uDCCF\uDCD7-\uDCFF\uDD4C-\uDD4F\uDD5A-\uDFFF]|\uD83B[\uDC00-\uDDFF\uDE04\uDE20\uDE23\uDE25\uDE26\uDE28\uDE33\uDE38\uDE3A\uDE3C-\uDE41\uDE43-\uDE46\uDE48\uDE4A\uDE4C\uDE50\uDE53\uDE55\uDE56\uDE58\uDE5A\uDE5C\uDE5E\uDE60\uDE63\uDE65\uDE66\uDE6B\uDE73\uDE78\uDE7D\uDE7F\uDE8A\uDE9C-\uDEA0\uDEA4\uDEAA\uDEBC-\uDFFF]|\uD83C[\uDC00-\uDD2F\uDD4A-\uDD4F\uDD6A-\uDD6F\uDD8A-\uDFFF]|\uD83E[\uDC00-\uDFEF\uDFFA-\uDFFF]|\uD869[\uDEDE-\uDEFF]|\uD86D[\uDF35-\uDF3F]|\uD86E[\uDC1E\uDC1F]|\uD873[\uDEA2-\uDEAF]|\uD87A[\uDFE1-\uDFFF]|\uD87E[\uDE1E-\uDFFF]|\uD884[\uDF4B-\uDFFF]|\uDB40[\uDC00-\uDCFF\uDDF0-\uDFFF]/g, BI = Object.hasOwnProperty;
var PI = class {
	constructor() {
		this.occurrences, this.reset();
	}
	slug(e, t) {
		const n = this;
		let r = sh(e, t === !0);
		const i = r;
		for (; BI.call(n.occurrences, r);) n.occurrences[i]++, r = i + "-" + n.occurrences[i];
		return n.occurrences[r] = 0, r;
	}
	reset() {
		this.occurrences = Object.create(null);
	}
};
function sh(e, t) {
	return typeof e != "string" ? "" : (t || (e = e.toLowerCase()), e.replace(RI, "").replace(/ /g, "-"));
}
const wI = {}, eu = new PI();
function xI(e) {
	const t = (e || wI).prefix || "";
	return function(n) {
		eu.reset(), Ae(n, "element", function(r) {
			Tc(r) && !r.properties.id && (r.properties.id = t + eu.slug(jn(r)));
		});
	};
}
const MI = /\r\n?|\n/g, vI = /^(?<indent>[ \t]*)(?<marker>!{3}|\?{3})(?<open>\+?) ?(?<classes>[\w-]+(?: +[\w-]+)*)(?: +"(?<title>.*?)")? *$/, UI = /^[ \t]{0,3}(?<marker>`{3,}|~{3,})/;
function HI(e) {
	return typeof e == "object" && e !== null && "toString" in e && typeof e.toString == "function";
}
function $I(e) {
	return typeof e == "object" && e !== null;
}
function qI(e) {
	return e.type === "listItem" && typeof e.position?.start?.line == "number" && typeof e.position?.end?.line == "number";
}
function YI(e) {
	if (!HI(e)) return;
	if (typeof e.value == "string") return e.value;
	if (e.value instanceof Uint8Array) return new TextDecoder().decode(e.value);
	const t = e.toString();
	return t.length > 0 ? t : void 0;
}
function zI(e) {
	const t = [];
	let n = 0, r = 1;
	for (const i of e.matchAll(MI)) {
		const { index: s } = i;
		t.push({
			value: e.slice(n, s),
			ending: i[0],
			line: r
		}), n = s + i[0].length, r += 1;
	}
	return n < e.length && t.push({
		value: e.slice(n),
		ending: "",
		line: r
	}), t;
}
function ah(e) {
	return /^[ \t]*/.exec(e)?.[0] ?? "";
}
function tu(e) {
	let t = 0;
	for (const n of e) t += n === "	" ? 4 : 1;
	return t;
}
function ta(e) {
	return /^[ \t]*$/.test(e);
}
function WI(e, t) {
	return t.length > 0 && e.startsWith(t) ? e.slice(t.length) : e;
}
function VI(e, t) {
	let n = 0;
	for (; n < e.length && n < t.length && e[n] === t[n];) n += 1;
	return e.slice(0, n);
}
function GI(e) {
	let t;
	for (const n of e) {
		if (ta(n.value)) continue;
		const r = ah(n.value);
		if (t = t === void 0 ? r : VI(t, r), t.length === 0) break;
	}
	return t ?? "";
}
function QI(e, t) {
	return t.length > 0 && e.startsWith(t) ? e.slice(t.length) : e;
}
function KI(e) {
	const t = vI.exec(e);
	if (!t?.groups) return;
	const [n] = t.groups.classes.toLowerCase().split(" "), { title: r } = t.groups;
	return {
		indent: t.groups.indent,
		marker: t.groups.marker,
		open: t.groups.open,
		type: n,
		title: r === void 0 || r === "" ? void 0 : r
	};
}
function XI(e) {
	const t = e.marker === "!!!" ? "" : e.open === "+" ? "+" : "-", n = e.title === void 0 ? "" : ` ${e.title}`;
	return `> [!${e.type}]${t}${n}`;
}
function jI(e) {
	return e.length > 0 ? `> ${e}` : ">";
}
function JI(e, t) {
	return t.has(e);
}
function ZI(e, t, n) {
	return JI(e.line, n) ? t.indent : "";
}
function eb(e, t, n) {
	const r = tu(n.indent);
	let i = t + 1;
	for (; i < e.length; i += 1) {
		const { value: s } = e[i];
		if (!ta(s) && tu(ah(s)) <= r) break;
	}
	return i;
}
function tb(e, t, n, r) {
	let i = eb(e, t, n);
	for (; i > t + 1 && ta(e[i - 1].value);) i -= 1;
	const s = e.slice(t + 1, i).map((h) => ({
		value: WI(h.value, n.indent),
		ending: h.ending,
		line: h.line
	})), a = GI(s), o = oh(s.map((h) => ({
		value: QI(h.value, a),
		ending: h.ending,
		line: h.line
	})), r), l = ZI(e[t], n, r);
	return e.splice(t, i - t, {
		value: `${l}${XI(n)}`,
		ending: e[t].ending,
		line: e[t].line
	}, ...o.map((h) => ({
		value: `${l}${jI(h.value)}`,
		ending: h.ending,
		line: h.line
	}))), t + o.length + 1;
}
function nb(e) {
	return e.map((t) => t.value + t.ending).join("");
}
function oh(e, t) {
	let n;
	for (let r = 0; r < e.length;) {
		const i = UI.exec(e[r].value);
		if (n) {
			i?.groups?.marker.startsWith(n) && (n = void 0), r += 1;
			continue;
		}
		if (i?.groups) {
			n = i.groups.marker[0], r += 1;
			continue;
		}
		const s = KI(e[r].value);
		if (!s) {
			r += 1;
			continue;
		}
		r = tb(e, r, s, t);
	}
	return e;
}
function uh(e, t = /* @__PURE__ */ new Set()) {
	if (!$I(e)) return t;
	if (qI(e)) {
		const { position: { start: { line: n }, end: { line: r } } } = e;
		for (let i = n; i <= r; i += 1) t.add(i);
	}
	if (Array.isArray(e.children)) for (const n of e.children) uh(n, t);
	return t;
}
function rb(e, t) {
	const n = zI(e);
	return oh(n, uh(t)), nb(n);
}
function ib(e, t) {
	e.children = t.children, e.position = t.position;
}
function sb(e) {
	return typeof e == "object" && e !== null && "type" in e && e.type === "root" && "children" in e && Array.isArray(e.children);
}
const ab = function() {
	return (e, t) => {
		const n = YI(t);
		if (!n) return;
		const r = rb(n, e);
		if (r === n) return;
		const i = this.parse(r);
		sb(i) && ib(e, i);
	};
}, nu = {
	0: "�",
	128: "€",
	130: "‚",
	131: "ƒ",
	132: "„",
	133: "…",
	134: "†",
	135: "‡",
	136: "ˆ",
	137: "‰",
	138: "Š",
	139: "‹",
	140: "Œ",
	142: "Ž",
	145: "‘",
	146: "’",
	147: "“",
	148: "”",
	149: "•",
	150: "–",
	151: "—",
	152: "˜",
	153: "™",
	154: "š",
	155: "›",
	156: "œ",
	158: "ž",
	159: "Ÿ"
};
function lh(e) {
	const t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 48 && t <= 57;
}
function ob(e) {
	const t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 102 || t >= 65 && t <= 70 || t >= 48 && t <= 57;
}
function ub(e) {
	const t = typeof e == "string" ? e.charCodeAt(0) : e;
	return t >= 97 && t <= 122 || t >= 65 && t <= 90;
}
function ru(e) {
	return ub(e) || lh(e);
}
const lb = [
	"",
	"Named character references must be terminated by a semicolon",
	"Numeric character references must be terminated by a semicolon",
	"Named character references cannot be empty",
	"Numeric character references cannot be empty",
	"Named character references must be known",
	"Numeric character references cannot be disallowed",
	"Numeric character references cannot be outside the permissible Unicode range"
];
function na(e, t) {
	const n = t || {}, r = typeof n.additional == "string" ? n.additional.charCodeAt(0) : n.additional, i = [];
	let s = 0, a = -1, o = "", l, h;
	n.position && ("start" in n.position || "indent" in n.position ? (h = n.position.indent, l = n.position.start) : l = n.position);
	let E = (l ? l.line : 0) || 1, f = (l ? l.column : 0) || 1, m = D(), d;
	for (s--; ++s <= e.length;) if (d === 10 && (f = (h ? h[a] : 0) || 1), d = e.charCodeAt(s), d === 38) {
		const N = e.charCodeAt(s + 1);
		if (N === 9 || N === 10 || N === 12 || N === 32 || N === 38 || N === 60 || Number.isNaN(N) || r && N === r) {
			o += String.fromCharCode(d), f++;
			continue;
		}
		const F = s + 1;
		let B = F, M = F, U;
		if (N === 35) {
			M = ++B;
			const j = e.charCodeAt(M);
			j === 88 || j === 120 ? (U = "hexadecimal", M = ++B) : U = "decimal";
		} else U = "named";
		let P = "", X = "", J = "";
		const H = U === "named" ? ru : U === "decimal" ? lh : ob;
		for (M--; ++M <= e.length;) {
			const j = e.charCodeAt(M);
			if (!H(j)) break;
			J += String.fromCharCode(j), U === "named" && Tl.includes(J) && (P = J, X = Kn(J));
		}
		let L = e.charCodeAt(M) === 59;
		if (L) {
			M++;
			const j = U === "named" ? Kn(J) : !1;
			j && (P = J, X = j);
		}
		let W = 1 + M - F, K = "";
		if (!(!L && n.nonTerminated === !1)) if (!J) U !== "named" && S(4, W);
		else if (U === "named") {
			if (L && !X) S(5, 1);
			else if (P !== J && (M = B + P.length, W = 1 + M - B, L = !1), !L) {
				const j = P ? 1 : 3;
				if (n.attribute) {
					const ie = e.charCodeAt(M);
					ie === 61 ? (S(j, W), X = "") : ru(ie) ? X = "" : S(j, W);
				} else S(j, W);
			}
			K = X;
		} else {
			L || S(2, W);
			let j = Number.parseInt(J, U === "hexadecimal" ? 16 : 10);
			if (cb(j)) S(7, W), K = "�";
			else if (j in nu) S(6, W), K = nu[j];
			else {
				let ie = "";
				hb(j) && S(6, W), j > 65535 && (j -= 65536, ie += String.fromCharCode(j >>> 10 | 55296), j = 56320 | j & 1023), K = ie + String.fromCharCode(j);
			}
		}
		if (K) {
			y(), m = D(), s = M - 1, f += M - F + 1, i.push(K);
			const j = D();
			j.offset++, n.reference && n.reference.call(n.referenceContext || void 0, K, {
				start: m,
				end: j
			}, e.slice(F - 1, M)), m = j;
		} else J = e.slice(F - 1, M), o += J, f += J.length, s = M - 1;
	} else d === 10 && (E++, a++, f = 0), Number.isNaN(d) ? y() : (o += String.fromCharCode(d), f++);
	return i.join("");
	function D() {
		return {
			line: E,
			column: f,
			offset: s + ((l ? l.offset : 0) || 0)
		};
	}
	function S(N, F) {
		let B;
		n.warning && (B = D(), B.column += F, B.offset += F, n.warning.call(n.warningContext || void 0, lb[N], B, N));
	}
	function y() {
		o && (i.push(o), n.text && n.text.call(n.textContext || void 0, o, {
			start: m,
			end: D()
		}), o = "");
	}
}
function cb(e) {
	return e >= 55296 && e <= 57343 || e > 1114111;
}
function hb(e) {
	return e >= 1 && e <= 8 || e === 11 || e >= 13 && e <= 31 || e >= 127 && e <= 159 || e >= 64976 && e <= 65007 || (e & 65535) === 65535 || (e & 65535) === 65534;
}
const Eb = {}.hasOwnProperty, fb = {}, iu = /^[^\t\n\r "#'.<=>`}]+$/, db = /^[^\t\n\r "'<=>`}]+$/;
function mb() {
	return {
		canContainEols: ["textDirective"],
		enter: {
			directiveContainer: Tb,
			directiveContainerAttributes: Ui,
			directiveContainerLabel: Ab,
			directiveLeaf: gb,
			directiveLeafAttributes: Ui,
			directiveText: Db,
			directiveTextAttributes: Ui
		},
		exit: {
			directiveContainer: Wi,
			directiveContainerAttributeClassValue: $i,
			directiveContainerAttributeIdValue: Hi,
			directiveContainerAttributeName: Yi,
			directiveContainerAttributeValue: qi,
			directiveContainerAttributes: zi,
			directiveContainerLabel: Cb,
			directiveContainerName: vi,
			directiveLeaf: Wi,
			directiveLeafAttributeClassValue: $i,
			directiveLeafAttributeIdValue: Hi,
			directiveLeafAttributeName: Yi,
			directiveLeafAttributeValue: qi,
			directiveLeafAttributes: zi,
			directiveLeafName: vi,
			directiveText: Wi,
			directiveTextAttributeClassValue: $i,
			directiveTextAttributeIdValue: Hi,
			directiveTextAttributeName: Yi,
			directiveTextAttributeValue: qi,
			directiveTextAttributes: zi,
			directiveTextName: vi
		}
	};
}
function pb(e) {
	const t = e || fb;
	if (t.quote !== "\"" && t.quote !== "'" && t.quote !== null && t.quote !== void 0) throw new Error("Invalid quote `" + t.quote + "`, expected `'` or `\"`");
	return n.peek = _b, {
		handlers: {
			containerDirective: n,
			leafDirective: n,
			textDirective: n
		},
		unsafe: [
			{
				character: "\r",
				inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
			},
			{
				character: `
`,
				inConstruct: ["leafDirectiveLabel", "containerDirectiveLabel"]
			},
			{
				before: "[^:]",
				character: ":",
				after: "[A-Za-z]",
				inConstruct: ["phrasing"]
			},
			{
				atBreak: !0,
				character: ":",
				after: ":"
			}
		]
	};
	function n(s, a, o, l) {
		const h = o.createTracker(l), E = Nb(s), f = o.enter(s.type);
		let m = h.move(E + (s.name || "")), d;
		if (s.type === "containerDirective") {
			const D = (s.children || [])[0];
			d = su(D) ? D : void 0;
		} else d = s;
		if (d && d.children && d.children.length > 0) {
			const D = o.enter("label"), S = `${s.type}Label`, y = o.enter(S);
			m += h.move("["), m += h.move(o.containerPhrasing(d, {
				...h.current(),
				before: m,
				after: "]"
			})), m += h.move("]"), y(), D();
		}
		if (m += h.move(r(s, o)), s.type === "containerDirective") {
			const D = (s.children || [])[0];
			let S = s;
			su(D) && (S = Object.assign({}, s, { children: s.children.slice(1) })), S && S.children && S.children.length > 0 && (m += h.move(`
`), m += h.move(o.containerFlow(S, h.current()))), m += h.move(`
` + E);
		}
		return f(), m;
	}
	function r(s, a) {
		const o = s.attributes || {}, l = [];
		let h, E, f, m;
		for (m in o) if (Eb.call(o, m) && o[m] !== void 0 && o[m] !== null) {
			const d = String(o[m]);
			if (m === "id") f = t.preferShortcut !== !1 && iu.test(d) ? "#" + d : i("id", d, s, a);
			else if (m === "class") {
				const D = d.split(/[\t\n\r ]+/g), S = [], y = [];
				let N = -1;
				for (; ++N < D.length;) (t.preferShortcut !== !1 && iu.test(D[N]) ? y : S).push(D[N]);
				h = S.length > 0 ? i("class", S.join(" "), s, a) : "", E = y.length > 0 ? "." + y.join(".") : "";
			} else l.push(i(m, d, s, a));
		}
		return h && l.unshift(h), E && l.unshift(E), f && l.unshift(f), l.length > 0 ? "{" + l.join(" ") + "}" : "";
	}
	function i(s, a, o, l) {
		if (t.collapseEmptyAttributes !== !1 && !a) return s;
		if (t.preferUnquoted && db.test(a)) return s + "=" + a;
		const h = t.quote || l.options.quote || "\"", E = h === "\"" ? "'" : "\"", f = t.quoteSmart && ln(a, h) > ln(a, E) ? E : h, m = o.type === "textDirective" ? [f] : [
			f,
			`
`,
			"\r"
		];
		return s + "=" + f + lp(a, { subset: m }) + f;
	}
}
function Tb(e) {
	ra.call(this, "containerDirective", e);
}
function gb(e) {
	ra.call(this, "leafDirective", e);
}
function Db(e) {
	ra.call(this, "textDirective", e);
}
function ra(e, t) {
	this.enter({
		type: e,
		name: "",
		attributes: {},
		children: []
	}, t);
}
function vi(e) {
	const t = this.stack[this.stack.length - 1];
	t.type === "containerDirective" || t.type === "leafDirective" || t.type, t.name = this.sliceSerialize(e);
}
function Ab(e) {
	this.enter({
		type: "paragraph",
		data: { directiveLabel: !0 },
		children: []
	}, e);
}
function Cb(e) {
	this.exit(e);
}
function Ui() {
	this.data.directiveAttributes = [], this.buffer();
}
function Hi(e) {
	this.data.directiveAttributes.push(["id", na(this.sliceSerialize(e), { attribute: !0 })]);
}
function $i(e) {
	this.data.directiveAttributes.push(["class", na(this.sliceSerialize(e), { attribute: !0 })]);
}
function qi(e) {
	const t = this.data.directiveAttributes;
	t[t.length - 1][1] = na(this.sliceSerialize(e), { attribute: !0 });
}
function Yi(e) {
	this.data.directiveAttributes.push([this.sliceSerialize(e), ""]);
}
function zi() {
	const e = this.data.directiveAttributes, t = {};
	let n = -1;
	for (; ++n < e.length;) {
		const i = e[n];
		i[0] === "class" && t.class ? t.class += " " + i[1] : t[i[0]] = i[1];
	}
	this.data.directiveAttributes = void 0, this.resume();
	const r = this.stack[this.stack.length - 1];
	r.type === "containerDirective" || r.type === "leafDirective" || r.type, r.attributes = t;
}
function Wi(e) {
	this.exit(e);
}
function _b() {
	return ":";
}
function su(e) {
	return !!(e && e.type === "paragraph" && e.data && e.data.directiveLabel);
}
function Nb(e) {
	let t = 0;
	return e.type === "containerDirective" ? (Sr(e, function(n, r) {
		if (n.type === "containerDirective") {
			let i = r.length, s = 0;
			for (; i--;) r[i].type === "containerDirective" && s++;
			s > t && (t = s);
		}
	}), t += 3) : e.type === "leafDirective" ? t = 2 : t = 1, ":".repeat(t);
}
function ia(e, t, n, r, i, s, a, o, l, h, E, f, m, d, D) {
	let S, y;
	return N;
	function N(O) {
		return e.enter(r), e.enter(i), e.consume(O), e.exit(i), F;
	}
	function F(O) {
		return O === 35 ? (S = a, B(O)) : O === 46 ? (S = o, B(O)) : D && te(O) ? Ue(e, F, "whitespace")(O) : !D && ae(O) ? ht(e, F)(O) : O === null || Q(O) || Ze(O) || St(O) && O !== 45 && O !== 95 ? ie(O) : (e.enter(s), e.enter(l), e.consume(O), P);
	}
	function B(O) {
		const se = S + "Marker";
		return e.enter(s), e.enter(S), e.enter(se), e.consume(O), e.exit(se), M;
	}
	function M(O) {
		if (O === null || O === 34 || O === 35 || O === 39 || O === 46 || O === 60 || O === 61 || O === 62 || O === 96 || O === 125 || ae(O)) return n(O);
		const se = S + "Value";
		return e.enter(se), e.consume(O), U;
	}
	function U(O) {
		if (O === null || O === 34 || O === 39 || O === 60 || O === 61 || O === 62 || O === 96) return n(O);
		if (O === 35 || O === 46 || O === 125 || ae(O)) {
			const se = S + "Value";
			return e.exit(se), e.exit(S), e.exit(s), F(O);
		}
		return e.consume(O), U;
	}
	function P(O) {
		return O === null || Q(O) || Ze(O) || St(O) && O !== 45 && O !== 46 && O !== 58 && O !== 95 ? (e.exit(l), D && te(O) ? Ue(e, X, "whitespace")(O) : !D && ae(O) ? ht(e, X)(O) : X(O)) : (e.consume(O), P);
	}
	function X(O) {
		return O === 61 ? (e.enter(h), e.consume(O), e.exit(h), J) : (e.exit(s), F(O));
	}
	function J(O) {
		return O === null || O === 60 || O === 61 || O === 62 || O === 96 || O === 125 || D && Q(O) ? n(O) : O === 34 || O === 39 ? (e.enter(E), e.enter(m), e.consume(O), e.exit(m), y = O, L) : D && te(O) ? Ue(e, J, "whitespace")(O) : !D && ae(O) ? ht(e, J)(O) : (e.enter(f), e.enter(d), e.consume(O), y = void 0, H);
	}
	function H(O) {
		return O === null || O === 34 || O === 39 || O === 60 || O === 61 || O === 62 || O === 96 ? n(O) : O === 125 || ae(O) ? (e.exit(d), e.exit(f), e.exit(s), F(O)) : (e.consume(O), H);
	}
	function L(O) {
		return O === y ? (e.enter(m), e.consume(O), e.exit(m), e.exit(E), e.exit(s), j) : (e.enter(f), W(O));
	}
	function W(O) {
		return O === y ? (e.exit(f), L(O)) : O === null ? n(O) : Q(O) ? D ? n(O) : ht(e, W)(O) : (e.enter(d), e.consume(O), K);
	}
	function K(O) {
		return O === y || O === null || Q(O) ? (e.exit(d), W(O)) : (e.consume(O), K);
	}
	function j(O) {
		return O === 125 || ae(O) ? F(O) : ie(O);
	}
	function ie(O) {
		return O === 125 ? (e.enter(i), e.consume(O), e.exit(i), e.exit(r), t) : n(O);
	}
}
function sa(e, t, n, r, i, s, a) {
	let o = 0, l = 0, h;
	return E;
	function E(y) {
		return e.enter(r), e.enter(i), e.consume(y), e.exit(i), f;
	}
	function f(y) {
		return y === 93 ? (e.enter(i), e.consume(y), e.exit(i), e.exit(r), t) : (e.enter(s), m(y));
	}
	function m(y) {
		if (y === 93 && !l) return S(y);
		const N = e.enter("chunkText", {
			_contentTypeTextTrailing: !0,
			contentType: "text",
			previous: h
		});
		return h && (h.next = N), h = N, d(y);
	}
	function d(y) {
		return y === null || o > 999 || y === 91 && ++l > 32 ? n(y) : y === 93 && !l-- ? (e.exit("chunkText"), S(y)) : Q(y) ? a ? n(y) : (e.consume(y), e.exit("chunkText"), m) : (e.consume(y), y === 92 ? D : d);
	}
	function D(y) {
		return y === 91 || y === 92 || y === 93 ? (e.consume(y), o++, d) : d(y);
	}
	function S(y) {
		return e.exit(s), e.enter(i), e.consume(y), e.exit(i), e.exit(r), t;
	}
}
function aa(e, t, n, r) {
	const i = this;
	return s;
	function s(o) {
		return o === null || Q(o) || St(o) || Ze(o) ? n(o) : (e.enter(r), e.consume(o), a);
	}
	function a(o) {
		return o === null || Q(o) || Ze(o) || St(o) && o !== 45 && o !== 95 ? (e.exit(r), i.previous === 45 || i.previous === 95 ? n(o) : t(o)) : (e.consume(o), a);
	}
}
const Ib = {
	tokenize: Fb,
	concrete: !0
}, bb = {
	tokenize: yb,
	partial: !0
}, Sb = {
	tokenize: Lb,
	partial: !0
}, Dr = {
	tokenize: Ob,
	partial: !0
};
function Fb(e, t, n) {
	const r = this, i = r.events[r.events.length - 1], s = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0;
	let a = 0, o;
	return l;
	function l(H) {
		return e.enter("directiveContainer"), e.enter("directiveContainerFence"), e.enter("directiveContainerSequence"), h(H);
	}
	function h(H) {
		return H === 58 ? (e.consume(H), a++, h) : a < 3 ? n(H) : (e.exit("directiveContainerSequence"), aa.call(r, e, E, n, "directiveContainerName")(H));
	}
	function E(H) {
		return H === 91 ? e.attempt(bb, f, f)(H) : f(H);
	}
	function f(H) {
		return H === 123 ? e.attempt(Sb, m, m)(H) : m(H);
	}
	function m(H) {
		return Ue(e, d, "whitespace")(H);
	}
	function d(H) {
		return e.exit("directiveContainerFence"), H === null ? X(H) : Q(H) ? r.interrupt ? t(H) : e.attempt(Dr, D, X)(H) : n(H);
	}
	function D(H) {
		return H === null ? X(H) : Q(H) ? e.check(Dr, B, X)(H) : (e.enter("directiveContainerContent"), S(H));
	}
	function S(H) {
		return e.attempt({
			tokenize: J,
			partial: !0
		}, P, s ? Ue(e, y, "linePrefix", s + 1) : y)(H);
	}
	function y(H) {
		return H === null ? P(H) : Q(H) ? e.check(Dr, F, P)(H) : F(H);
	}
	function N(H) {
		if (H === null) {
			const L = e.exit("chunkDocument");
			return r.parser.lazy[L.start.line] = !1, P(H);
		}
		return Q(H) ? e.check(Dr, M, U)(H) : (e.consume(H), N);
	}
	function F(H) {
		const L = e.enter("chunkDocument", {
			contentType: "document",
			previous: o
		});
		return o && (o.next = L), o = L, N(H);
	}
	function B(H) {
		return e.enter("directiveContainerContent"), S(H);
	}
	function M(H) {
		e.consume(H);
		const L = e.exit("chunkDocument");
		return r.parser.lazy[L.start.line] = !1, S;
	}
	function U(H) {
		const L = e.exit("chunkDocument");
		return r.parser.lazy[L.start.line] = !1, P(H);
	}
	function P(H) {
		return e.exit("directiveContainerContent"), X(H);
	}
	function X(H) {
		return e.exit("directiveContainer"), t(H);
	}
	function J(H, L, W) {
		let K = 0;
		return Ue(H, j, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
		function j(se) {
			return H.enter("directiveContainerFence"), H.enter("directiveContainerSequence"), ie(se);
		}
		function ie(se) {
			return se === 58 ? (H.consume(se), K++, ie) : K < a ? W(se) : (H.exit("directiveContainerSequence"), Ue(H, O, "whitespace")(se));
		}
		function O(se) {
			return se === null || Q(se) ? (H.exit("directiveContainerFence"), L(se)) : W(se);
		}
	}
}
function yb(e, t, n) {
	return sa(e, t, n, "directiveContainerLabel", "directiveContainerLabelMarker", "directiveContainerLabelString", !0);
}
function Lb(e, t, n) {
	return ia(e, t, n, "directiveContainerAttributes", "directiveContainerAttributesMarker", "directiveContainerAttribute", "directiveContainerAttributeId", "directiveContainerAttributeClass", "directiveContainerAttributeName", "directiveContainerAttributeInitializerMarker", "directiveContainerAttributeValueLiteral", "directiveContainerAttributeValue", "directiveContainerAttributeValueMarker", "directiveContainerAttributeValueData", !0);
}
function Ob(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), s;
	}
	function s(a) {
		return r.parser.lazy[r.now().line] ? n(a) : t(a);
	}
}
const kb = { tokenize: Pb }, Rb = {
	tokenize: wb,
	partial: !0
}, Bb = {
	tokenize: xb,
	partial: !0
};
function Pb(e, t, n) {
	const r = this;
	return i;
	function i(E) {
		return e.enter("directiveLeaf"), e.enter("directiveLeafSequence"), e.consume(E), s;
	}
	function s(E) {
		return E === 58 ? (e.consume(E), e.exit("directiveLeafSequence"), aa.call(r, e, a, n, "directiveLeafName")) : n(E);
	}
	function a(E) {
		return E === 91 ? e.attempt(Rb, o, o)(E) : o(E);
	}
	function o(E) {
		return E === 123 ? e.attempt(Bb, l, l)(E) : l(E);
	}
	function l(E) {
		return Ue(e, h, "whitespace")(E);
	}
	function h(E) {
		return E === null || Q(E) ? (e.exit("directiveLeaf"), t(E)) : n(E);
	}
}
function wb(e, t, n) {
	return sa(e, t, n, "directiveLeafLabel", "directiveLeafLabelMarker", "directiveLeafLabelString", !0);
}
function xb(e, t, n) {
	return ia(e, t, n, "directiveLeafAttributes", "directiveLeafAttributesMarker", "directiveLeafAttribute", "directiveLeafAttributeId", "directiveLeafAttributeClass", "directiveLeafAttributeName", "directiveLeafAttributeInitializerMarker", "directiveLeafAttributeValueLiteral", "directiveLeafAttributeValue", "directiveLeafAttributeValueMarker", "directiveLeafAttributeValueData", !0);
}
const Mb = {
	tokenize: $b,
	previous: Hb
}, vb = {
	tokenize: qb,
	partial: !0
}, Ub = {
	tokenize: Yb,
	partial: !0
};
function Hb(e) {
	return e !== 58 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function $b(e, t, n) {
	const r = this;
	return i;
	function i(l) {
		return e.enter("directiveText"), e.enter("directiveTextMarker"), e.consume(l), e.exit("directiveTextMarker"), aa.call(r, e, s, n, "directiveTextName");
	}
	function s(l) {
		return l === 58 ? n(l) : l === 91 ? e.attempt(vb, a, a)(l) : a(l);
	}
	function a(l) {
		return l === 123 ? e.attempt(Ub, o, o)(l) : o(l);
	}
	function o(l) {
		return e.exit("directiveText"), t(l);
	}
}
function qb(e, t, n) {
	return sa(e, t, n, "directiveTextLabel", "directiveTextLabelMarker", "directiveTextLabelString");
}
function Yb(e, t, n) {
	return ia(e, t, n, "directiveTextAttributes", "directiveTextAttributesMarker", "directiveTextAttribute", "directiveTextAttributeId", "directiveTextAttributeClass", "directiveTextAttributeName", "directiveTextAttributeInitializerMarker", "directiveTextAttributeValueLiteral", "directiveTextAttributeValue", "directiveTextAttributeValueMarker", "directiveTextAttributeValueData");
}
function zb() {
	return {
		text: { 58: Mb },
		flow: { 58: [Ib, kb] }
	};
}
function Wb() {
	const e = this.data(), t = e.micromarkExtensions || (e.micromarkExtensions = []), n = e.fromMarkdownExtensions || (e.fromMarkdownExtensions = []), r = e.toMarkdownExtensions || (e.toMarkdownExtensions = []);
	t.push(zb()), n.push(mb()), r.push(pb());
}
function Vb() {
	return {
		enter: {
			mathFlow: e,
			mathFlowFenceMeta: t,
			mathText: s
		},
		exit: {
			mathFlow: i,
			mathFlowFence: r,
			mathFlowFenceMeta: n,
			mathFlowValue: o,
			mathText: a,
			mathTextData: o
		}
	};
	function e(l) {
		this.enter({
			type: "math",
			meta: null,
			value: "",
			data: {
				hName: "pre",
				hChildren: [{
					type: "element",
					tagName: "code",
					properties: { className: ["language-math", "math-display"] },
					children: []
				}]
			}
		}, l);
	}
	function t() {
		this.buffer();
	}
	function n() {
		const l = this.resume(), h = this.stack[this.stack.length - 1];
		h.type, h.meta = l;
	}
	function r() {
		this.data.mathFlowInside || (this.buffer(), this.data.mathFlowInside = !0);
	}
	function i(l) {
		const h = this.resume().replace(/^(\r?\n|\r)|(\r?\n|\r)$/g, ""), E = this.stack[this.stack.length - 1];
		E.type, this.exit(l), E.value = h;
		const f = E.data.hChildren[0];
		f.type, f.tagName, f.children.push({
			type: "text",
			value: h
		}), this.data.mathFlowInside = void 0;
	}
	function s(l) {
		this.enter({
			type: "inlineMath",
			value: "",
			data: {
				hName: "code",
				hProperties: { className: ["language-math", "math-inline"] },
				hChildren: []
			}
		}, l), this.buffer();
	}
	function a(l) {
		const h = this.resume(), E = this.stack[this.stack.length - 1];
		E.type, this.exit(l), E.value = h, E.data.hChildren.push({
			type: "text",
			value: h
		});
	}
	function o(l) {
		this.config.enter.data.call(this, l), this.config.exit.data.call(this, l);
	}
}
function Gb(e) {
	let t = (e || {}).singleDollarTextMath;
	return t == null && (t = !0), r.peek = i, {
		unsafe: [
			{
				character: "\r",
				inConstruct: "mathFlowMeta"
			},
			{
				character: `
`,
				inConstruct: "mathFlowMeta"
			},
			{
				character: "$",
				after: t ? void 0 : "\\$",
				inConstruct: "phrasing"
			},
			{
				character: "$",
				inConstruct: "mathFlowMeta"
			},
			{
				atBreak: !0,
				character: "$",
				after: "\\$"
			}
		],
		handlers: {
			math: n,
			inlineMath: r
		}
	};
	function n(s, a, o, l) {
		const h = s.value || "", E = o.createTracker(l), f = "$".repeat(Math.max(Sl(h, "$") + 1, 2)), m = o.enter("mathFlow");
		let d = E.move(f);
		if (s.meta) {
			const D = o.enter("mathFlowMeta");
			d += E.move(o.safe(s.meta, {
				after: `
`,
				before: d,
				encode: ["$"],
				...E.current()
			})), D();
		}
		return d += E.move(`
`), h && (d += E.move(h + `
`)), d += E.move(f), m(), d;
	}
	function r(s, a, o) {
		let l = s.value || "", h = 1;
		for (t || h++; new RegExp("(^|[^$])" + "\\$".repeat(h) + "([^$]|$)").test(l);) h++;
		const E = "$".repeat(h);
		/[^ \r\n]/.test(l) && (/^[ \r\n]/.test(l) && /[ \r\n]$/.test(l) || /^\$|\$$/.test(l)) && (l = " " + l + " ");
		let f = -1;
		for (; ++f < o.unsafe.length;) {
			const m = o.unsafe[f];
			if (!m.atBreak) continue;
			const d = o.compilePattern(m);
			let D;
			for (; D = d.exec(l);) {
				let S = D.index;
				l.codePointAt(S) === 10 && l.codePointAt(S - 1) === 13 && S--, l = l.slice(0, S) + " " + l.slice(D.index + 1);
			}
		}
		return E + l + E;
	}
	function i() {
		return "$";
	}
}
const Qb = {
	tokenize: Kb,
	concrete: !0,
	name: "mathFlow"
}, au = {
	tokenize: Xb,
	partial: !0
};
function Kb(e, t, n) {
	const r = this, i = r.events[r.events.length - 1], s = i && i[1].type === "linePrefix" ? i[2].sliceSerialize(i[1], !0).length : 0;
	let a = 0;
	return o;
	function o(F) {
		return e.enter("mathFlow"), e.enter("mathFlowFence"), e.enter("mathFlowFenceSequence"), l(F);
	}
	function l(F) {
		return F === 36 ? (e.consume(F), a++, l) : a < 2 ? n(F) : (e.exit("mathFlowFenceSequence"), Ue(e, h, "whitespace")(F));
	}
	function h(F) {
		return F === null || Q(F) ? f(F) : (e.enter("mathFlowFenceMeta"), e.enter("chunkString", { contentType: "string" }), E(F));
	}
	function E(F) {
		return F === null || Q(F) ? (e.exit("chunkString"), e.exit("mathFlowFenceMeta"), f(F)) : F === 36 ? n(F) : (e.consume(F), E);
	}
	function f(F) {
		return e.exit("mathFlowFence"), r.interrupt ? t(F) : e.attempt(au, m, y)(F);
	}
	function m(F) {
		return e.attempt({
			tokenize: N,
			partial: !0
		}, y, d)(F);
	}
	function d(F) {
		return (s ? Ue(e, D, "linePrefix", s + 1) : D)(F);
	}
	function D(F) {
		return F === null ? y(F) : Q(F) ? e.attempt(au, m, y)(F) : (e.enter("mathFlowValue"), S(F));
	}
	function S(F) {
		return F === null || Q(F) ? (e.exit("mathFlowValue"), D(F)) : (e.consume(F), S);
	}
	function y(F) {
		return e.exit("mathFlow"), t(F);
	}
	function N(F, B, M) {
		let U = 0;
		return Ue(F, P, "linePrefix", r.parser.constructs.disable.null.includes("codeIndented") ? void 0 : 4);
		function P(H) {
			return F.enter("mathFlowFence"), F.enter("mathFlowFenceSequence"), X(H);
		}
		function X(H) {
			return H === 36 ? (U++, F.consume(H), X) : U < a ? M(H) : (F.exit("mathFlowFenceSequence"), Ue(F, J, "whitespace")(H));
		}
		function J(H) {
			return H === null || Q(H) ? (F.exit("mathFlowFence"), B(H)) : M(H);
		}
	}
}
function Xb(e, t, n) {
	const r = this;
	return i;
	function i(a) {
		return a === null ? t(a) : (e.enter("lineEnding"), e.consume(a), e.exit("lineEnding"), s);
	}
	function s(a) {
		return r.parser.lazy[r.now().line] ? n(a) : t(a);
	}
}
function jb(e) {
	let t = (e || {}).singleDollarTextMath;
	return t == null && (t = !0), {
		tokenize: n,
		resolve: Jb,
		previous: Zb,
		name: "mathText"
	};
	function n(r, i, s) {
		let a = 0, o, l;
		return h;
		function h(D) {
			return r.enter("mathText"), r.enter("mathTextSequence"), E(D);
		}
		function E(D) {
			return D === 36 ? (r.consume(D), a++, E) : a < 2 && !t ? s(D) : (r.exit("mathTextSequence"), f(D));
		}
		function f(D) {
			return D === null ? s(D) : D === 36 ? (l = r.enter("mathTextSequence"), o = 0, d(D)) : D === 32 ? (r.enter("space"), r.consume(D), r.exit("space"), f) : Q(D) ? (r.enter("lineEnding"), r.consume(D), r.exit("lineEnding"), f) : (r.enter("mathTextData"), m(D));
		}
		function m(D) {
			return D === null || D === 32 || D === 36 || Q(D) ? (r.exit("mathTextData"), f(D)) : (r.consume(D), m);
		}
		function d(D) {
			return D === 36 ? (r.consume(D), o++, d) : o === a ? (r.exit("mathTextSequence"), r.exit("mathText"), i(D)) : (l.type = "mathTextData", m(D));
		}
	}
}
function Jb(e) {
	let t = e.length - 4, n = 3, r, i;
	if ((e[n][1].type === "lineEnding" || e[n][1].type === "space") && (e[t][1].type === "lineEnding" || e[t][1].type === "space")) {
		for (r = n; ++r < t;) if (e[r][1].type === "mathTextData") {
			e[t][1].type = "mathTextPadding", e[n][1].type = "mathTextPadding", n += 2, t -= 2;
			break;
		}
	}
	for (r = n - 1, t++; ++r <= t;) i === void 0 ? r !== t && e[r][1].type !== "lineEnding" && (i = r) : (r === t || e[r][1].type === "lineEnding") && (e[i][1].type = "mathTextData", r !== i + 2 && (e[i][1].end = e[r - 1][1].end, e.splice(i + 2, r - i - 2), t -= r - i - 2, r = i + 2), i = void 0);
	return e;
}
function Zb(e) {
	return e !== 36 || this.events[this.events.length - 1][1].type === "characterEscape";
}
function eS(e) {
	return {
		flow: { 36: Qb },
		text: { 36: jb(e) }
	};
}
const tS = {};
function nS(e) {
	const t = this, n = e || tS, r = t.data(), i = r.micromarkExtensions || (r.micromarkExtensions = []), s = r.fromMarkdownExtensions || (r.fromMarkdownExtensions = []), a = r.toMarkdownExtensions || (r.toMarkdownExtensions = []);
	i.push(eS(n)), s.push(Vb()), a.push(Gb(n));
}
const oa = (function(e) {
	if (e == null) return aS;
	if (typeof e == "string") return sS(e);
	if (typeof e == "object") return Array.isArray(e) ? rS(e) : iS(e);
	if (typeof e == "function") return ei(e);
	throw new Error("Expected function, string, or object as test");
});
function rS(e) {
	const t = [];
	let n = -1;
	for (; ++n < e.length;) t[n] = oa(e[n]);
	return ei(r);
	function r(...i) {
		let s = -1;
		for (; ++s < t.length;) if (t[s].call(this, ...i)) return !0;
		return !1;
	}
}
function iS(e) {
	return ei(t);
	function t(n) {
		let r;
		for (r in e) if (n[r] !== e[r]) return !1;
		return !0;
	}
}
function sS(e) {
	return ei(t);
	function t(n) {
		return n && n.type === e;
	}
}
function ei(e) {
	return t;
	function t(n, ...r) {
		return !!(n && typeof n == "object" && "type" in n && e.call(this, n, ...r));
	}
}
function aS() {
	return !0;
}
const oS = (function(e, t, n) {
	const r = oa(n);
	if (!e || !e.type || !e.children) throw new Error("Expected parent node");
	if (typeof t == "number") {
		if (t < 0 || t === Number.POSITIVE_INFINITY) throw new Error("Expected positive finite number as index");
	} else if (t = e.children.indexOf(t), t < 0) throw new Error("Expected child node or index");
	for (; ++t < e.children.length;) if (r(e.children[t], t, e)) return e.children[t];
	return null;
});
const uS = (function(e, t, n, r) {
	typeof t == "function" && typeof n != "function" && (r = n, n = t, t = null);
	const i = oa(t), s = r ? -1 : 1;
	a(e, void 0, [])();
	function a(o, l, h) {
		const E = o && typeof o == "object" ? o : {};
		if (typeof E.type == "string") {
			const m = typeof E.tagName == "string" ? E.tagName : typeof E.name == "string" ? E.name : void 0;
			Object.defineProperty(f, "name", { value: "node (" + (o.type + (m ? "<" + m + ">" : "")) + ")" });
		}
		return f;
		function f() {
			let m = [], d, D, S;
			if ((!t || i(o, l, h[h.length - 1] || null)) && (m = lS(n(o, h)), m[0] === !1)) return m;
			if (o.children && m[0] !== "skip") for (D = (r ? o.children.length : -1) + s, S = h.concat(o); D > -1 && D < o.children.length;) {
				if (d = a(o.children[D], D, S)(), d[0] === !1) return d;
				D = typeof d[1] == "number" ? d[1] : D + s;
			}
			return m;
		}
	}
});
function lS(e) {
	return Array.isArray(e) ? e : typeof e == "number" ? [!0, e] : [e];
}
const cS = (function(e, t, n, r) {
	typeof t == "function" && typeof n != "function" && (r = n, n = t, t = null), uS(e, t, i, r);
	function i(s, a) {
		const o = a[a.length - 1];
		return n(s, o ? o.children.indexOf(s) : null, o);
	}
}), hS = 6;
function ES() {
	return fS;
}
function fS(e) {
	for (let t = hS; t > 0; t--) cS(e, (n) => n.type === "heading" && n.depth === t, dS);
}
function dS(e, t, n) {
	const r = e, i = t, s = r.depth, o = oS(n, r, (E) => E.type === "heading" && E.depth <= s || E.type === "export"), l = n.children.indexOf(o), h = {
		type: "section",
		depth: s,
		children: n.children.slice(i, l > 0 ? l : void 0),
		data: { hName: "section" }
	};
	n.children.splice(i, h.children.length, h);
}
const mS = [
	"true",
	"1",
	"on",
	"yes",
	"enable",
	"enabled"
], pS = [
	"false",
	"0",
	"off",
	"no",
	"disable",
	"disabled"
];
function TS(e) {
	if (typeof e != "string") return;
	const t = e.trim().toLowerCase();
	if (mS.includes(t)) return !0;
	if (pS.includes(t)) return !1;
}
function gS(e) {
	const t = `PUBLIC_PAGES_${e.toUpperCase()}`;
	try {
		return {
			ASSETS_PREFIX: void 0,
			BASE_URL: "/",
			DEV: !1,
			FIREFLY_DYNAMIC: "1",
			MODE: "production",
			PROD: !0,
			SITE: "https://blog.GuFengQwQ.top",
			SSR: !1
		}[t];
	} catch {
		return typeof process > "u" ? void 0 : {}[t];
	}
}
function DS(e) {
	const t = { ...e };
	for (const n of Object.keys(t)) {
		const r = TS(gS(n));
		r !== void 0 && (t[n] = r);
	}
	return t;
}
function AS() {
	try {
		return;
	} catch {
		return typeof process > "u" ? void 0 : {}.PUBLIC_SITE_LANG;
	}
}
function CS(e) {
	if (!e) return;
	const t = e.toLowerCase();
	if (t === "zh_cn" || t === "zh-cn") return "zh_CN";
	if (t === "zh_tw" || t === "zh-tw") return "zh_TW";
	if (t === "ja" || t === "ja_jp" || t === "ja-jp") return "ja";
	if (t === "ru" || t === "ru_ru" || t === "ru-ru") return "ru";
	if (t === "ko" || t === "ko_kr" || t === "ko-kr") return "ko";
	if (t === "es" || t === "es_es" || t === "es-es") return "es";
	if (t === "en" || t === "en_us" || t === "en_gb" || t === "en-us" || t === "en-gb") return "en";
}
function _S(e) {
	return CS(AS()) ?? e;
}
function Rt() {
	return globalThis.__firefly?.settings() ?? (typeof window < "u" ? window.__fireflyDisplay : void 0);
}
const NS = _S("zh_CN"), ou = DS({
	friends: !0,
	guestbook: !1,
	dynamic: !1,
	projects: !1,
	gallery: !1,
	booknav: !1,
	bilibili: !0,
	bangumi: !1,
	vndb: !1,
	mal: !1,
	sponsor: !1
}), br = {
	get title() {
		return globalThis.__firefly?.settings().title || "笨比小枫的小站";
	},
	get subtitle() {
		return globalThis.__firefly?.settings().subtitle || "GuFengQwQ";
	},
	site_url: "https://blog.GuFengQwQ.top",
	get description() {
		return globalThis.__firefly?.settings().description || "一个沉迷算法竞赛的博客";
	},
	get keywords() {
		return globalThis.__firefly?.settings().keywords.split(/[,，]/).map((e) => e.trim()).filter(Boolean) ?? [
			"GuFengQwQ",
			"算法竞赛",
			"competitive-programming",
			"算法",
			"数据结构",
			"ACGN",
			"博客",
			"技术博客",
			"静态博客"
		];
	},
	themeColor: {
		get hue() {
			return Rt()?.hue ?? 250;
		},
		get lightHue() {
			return Rt()?.lightHue ?? 2;
		},
		get defaultMode() {
			return Rt()?.themeMode ?? "system";
		}
	},
	get pageWidth() {
		return globalThis.__firefly?.settings().pageWidth ?? 100;
	},
	card: {
		get border() {
			return Rt()?.cardBorder ?? !1;
		},
		get followTheme() {
			return Rt()?.cardFollowTheme ?? !1;
		}
	},
	favicon: [{
		src: "/favicon/Hikari-64x64.webp",
		theme: "light",
		sizes: "64x64"
	}, {
		src: "/favicon/Tairitsu-64x64.webp",
		theme: "dark",
		sizes: "64x64"
	}],
	navbar: {
		logo: {
			type: "image",
			value: "assets/images/logo/Hikari-64x64.webp",
			valueDark: "assets/images/logo/Tairitsu-64x64.webp",
			alt: "Logo"
		},
		get title() {
			return globalThis.__firefly?.settings().subtitle || "GuFengQwQ";
		},
		get widthFull() {
			return globalThis.__firefly?.settings().navbarFull ?? !1;
		},
		get menuAlign() {
			return globalThis.__firefly?.settings().menuAlign ?? "center";
		},
		get followTheme() {
			return globalThis.__firefly?.settings().navbarFollowTheme ?? !1;
		},
		navbarMode: "dynamic"
	},
	get siteStartDate() {
		return globalThis.__firefly?.settings().siteStartDate ?? "2006-08-17";
	},
	timezone: "Asia/Shanghai",
	get categoryBar() {
		return globalThis.__firefly?.settings().categoryBar ?? !0;
	},
	get categoryStyle() {
		return globalThis.__firefly?.settings().categoryStyle ?? "rectangle";
	},
	get tagStyle() {
		return globalThis.__firefly?.settings().tagStyle ?? "pill";
	},
	get foldArticle() {
		return globalThis.__firefly?.settings().foldArticle ?? !0;
	},
	postListLayout: {
		get defaultMode() {
			return Rt()?.defaultLayout ?? "list";
		},
		get mobileDefaultMode() {
			return Rt()?.mobileLayout ?? "grid";
		},
		get coverPosition() {
			return globalThis.__firefly?.settings().coverPosition ?? "right";
		},
		get descriptionLines() {
			return globalThis.__firefly?.settings().descriptionLines ?? 2;
		},
		showStatsIcons: !0,
		tagsPosition: "bottom",
		tagsBottomStyle: "chip",
		meta: {
			showPublished: !0,
			showCategory: !0,
			showTags: !0,
			tagCount: 3,
			showWords: !0,
			showReadingTime: !1
		},
		stats: {
			showPublished: !0,
			showWords: !0,
			showReadingTime: !1
		},
		grid: {
			masonry: !1,
			columnWidth: 320,
			coverFullWidth: !0
		}
	},
	pagination: { get postsPerPage() {
		return globalThis.__firefly?.settings().postsPerPage ?? 10;
	} },
	post: {
		rehypeCallouts: {
			theme: "github",
			enablePythonMarkdownAdmonitions: !1
		},
		get showLastModified() {
			return globalThis.__firefly?.settings().showLastModified ?? !1;
		},
		get outdatedThreshold() {
			return globalThis.__firefly?.settings().outdatedThreshold ?? 30;
		},
		get share() {
			return globalThis.__firefly?.settings().share ?? !1;
		},
		get postNavigation() {
			return globalThis.__firefly?.settings().postNavigation ?? !1;
		},
		get relatedPosts() {
			return globalThis.__firefly?.settings().relatedPosts ?? !1;
		},
		get randomPosts() {
			return globalThis.__firefly?.settings().randomPosts ?? !1;
		},
		generateOgImages: !1,
		immersiveReading: {
			enable: !1,
			defaultOn: !1,
			tocEnabled: !0,
			tocPosition: "left"
		}
	},
	bilibili: { get uid() {
		return globalThis.__firefly?.settings().bilibiliUid ?? "408272116";
	} },
	bangumi: {
		userId: "1308339",
		mode: "dynamic",
		apiUrl: "https://api.bangumi.pro",
		subjectBaseUrl: "https://api.bangumi.pro/subject/",
		categoryOrder: [
			"anime",
			"book",
			"music",
			"game"
		],
		nsfw: "hide"
	},
	vndb: {
		userId: "u358128",
		mode: "static",
		downloadCovers: !1,
		apiUrl: "https://api.vndb.org/kana",
		vnBaseUrl: "https://vndb.org/",
		apiToken: "",
		nsfw: "hide"
	},
	mal: {
		username: "cuteleaf",
		clientId: "	0ef34371450f9c6c809deaadec6aa8f3",
		apiUrl: "https://api.myanimelist.net/v2",
		animeBaseUrl: "https://myanimelist.net/anime/",
		mangaBaseUrl: "https://myanimelist.net/manga/",
		nsfw: "hide"
	},
	imageOptimization: {
		formats: "webp",
		preserveOriginalWebp: !0,
		quality: 85,
		noReferrerDomains: [
			"*.hdslb.com",
			"*.bilibili.com",
			"*.myanimelist.net",
			"*.vndb.org"
		]
	},
	feed: { get contentMode() {
		return globalThis.__firefly?.settings().feedMode ?? "full";
	} },
	lang: NS,
	get pages() {
		const e = globalThis.__firefly?.settings();
		return e ? {
			...ou,
			friends: e.friendsEnabled,
			guestbook: e.guestbookEnabled,
			bilibili: e.bilibiliEnabled
		} : ou;
	}
};
var IS = {
	"cuteleaf/firefly": {
		description: "🍀Firefly, fresh and aesthetic Astro blog theme template. ",
		language: "Astro",
		avatarUrl: "https://avatars.githubusercontent.com/u/43440669?v=4",
		license: "MIT"
	},
	"saicaca/fuwari": {
		description: "✨A static blog template built with Astro. ",
		language: "Astro",
		avatarUrl: "https://avatars.githubusercontent.com/u/25200299?v=4",
		license: "MIT"
	}
};
const bS = /^[a-zA-Z0-9_.-]+\/[a-zA-Z0-9_.-]+$/;
function SS(e) {
	return typeof e == "string" && bS.test(e);
}
function FS(e, t) {
	if (Array.isArray(t) && t.length !== 0) return le("div", { class: "hidden" }, ["Invalid directive. (\"github\" directive must be leaf type \"::github{repo=\"owner/repo\"}\")"]);
	if (!SS(e.repo)) return le("div", { class: "hidden" }, "Invalid repository. (\"repo\" attributte must be in the format \"owner/repo\")");
	const n = e.repo, r = `GC${Math.random().toString(36).slice(-6)}`, i = IS[n.toLowerCase()] ?? null, s = i !== null, a = i?.avatarUrl ? `${i.avatarUrl}${i.avatarUrl.includes("?") ? "&" : "?"}s=32` : null, o = a ? `background-image: url("${a}"); background-color: transparent;` : void 0, l = le(`div#${r}-avatar`, {
		class: "gc-avatar",
		style: o
	}), h = le(`span#${r}-language`, { class: "gc-language" }, i?.language ?? "Unavailable"), E = le("div", { class: "gc-titlebar" }, [le("div", { class: "gc-titlebar-left" }, [
		le("div", { class: "gc-owner" }, [l, le("div", { class: "gc-user" }, n.split("/")[0])]),
		le("div", { class: "gc-divider" }, "/"),
		le("div", { class: "gc-repo" }, n.split("/")[1])
	]), le("div", { class: "github-logo" })]), f = le(`div#${r}-description`, { class: "gc-description" }, s ? i.description || "Description not set" : "Repository details unavailable"), m = le(`div#${r}-stars`, { class: "gc-stars" }, "—"), d = le(`div#${r}-forks`, { class: "gc-forks" }, "—"), D = le(`div#${r}-license`, { class: "gc-license" }, s ? i.license || "no-license" : "—");
	return le(`a#${r}-card`, {
		class: `card-github${s ? "" : " fetch-error"} no-styling`,
		href: `https://github.com/${n}`,
		target: "_blank",
		repo: n
	}, [
		E,
		f,
		le("div", { class: "gc-infobar" }, [
			m,
			d,
			D,
			h
		])
	]);
}
function yS(e = {}) {
	const t = e.siteUrl || "";
	let n = "";
	try {
		n = new URL(t).host;
	} catch {}
	return (r) => {
		Ae(r, "element", (i) => {
			if (i.tagName !== "a") return;
			const s = i.properties?.href;
			if (typeof s == "string" && !(!s.startsWith("http://") && !s.startsWith("https://"))) {
				if (n) try {
					if (new URL(s).host === n) return;
				} catch {}
				i.properties.target = "_blank", i.properties.rel = "noopener noreferrer";
			}
		});
	};
}
const { randomCoverImage: Ut } = {
	get enableInPost() {
		return globalThis.__firefly?.settings().showCover ?? !0;
	},
	get enableInPostOverlay() {
		return globalThis.__firefly?.settings().coverOverlay ?? !1;
	},
	get showLoading() {
		return globalThis.__firefly?.settings().coverLoading ?? !1;
	},
	randomCoverImage: {
		enable: !1,
		apis: [
			"https://t.alcy.cc/pc",
			"https://www.dmoe.cc/random.php",
			"https://uapis.cn/api/v1/random/image?category=acg&type=pc"
		]
	}
};
function ch(e) {
	return e ? Math.abs(e.split("").reduce((t, n) => (t << 5) - t + n.charCodeAt(0) | 0, 0)) : 0;
}
function hh(e, t) {
	return t === 0 ? e : `${e}${e.includes("?") ? "&" : "?"}v=${t}`;
}
function OS(e, t) {
	if (!e || e === "") return "";
	if (e !== "api") return e;
	if (!Ut.enable || !Ut.apis || Ut.apis.length === 0) return "";
	const n = ch(t);
	return hh(Ut.apis[0], n);
}
function kS(e, t) {
	if (e !== "api" || !Ut.enable || !Ut.apis) return [];
	const n = ch(t);
	return Ut.apis.map((r) => hh(r, n));
}
function RS(e) {
	if (!e.startsWith("http")) return !1;
	const t = br.imageOptimization?.noReferrerDomains || [];
	if (t.length === 0) return !1;
	try {
		const n = new URL(e).hostname;
		return t.some((r) => {
			const i = r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\*/g, ".*");
			return new RegExp(`^${i}$`).test(n);
		});
	} catch {
		return !1;
	}
}
function BS() {
	return (e) => {
		Ae(e, "element", (t, n, r) => {
			if (t.tagName !== "img") return;
			const i = t.properties?.className;
			if ((Array.isArray(i) ? i : typeof i == "string" ? i.split(/\s+/) : []).includes("plantuml-image")) return;
			const s = { ...t.properties };
			s.src && RS(s.src) && (s.referrerpolicy = "no-referrer");
			const a = s.alt;
			if (!a || a.trim() === "") {
				t.properties = s;
				return;
			}
			const o = le("figure", [le("img", { ...s }), le("figcaption", a)]), l = le("center", o);
			r && typeof n == "number" && (r.children[n] = l);
		});
	};
}
function PS(e = {}) {
	const t = e.domains || [];
	if (t.length === 0) return () => {};
	function n(r) {
		if (typeof r != "string" || !r.startsWith("http")) return !1;
		try {
			const i = new URL(r).hostname;
			return t.some((s) => {
				const a = s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/\\\*/g, ".*");
				return new RegExp(`^${a}$`).test(i);
			});
		} catch {
			return !1;
		}
	}
	return (r) => {
		Ae(r, "element", (i) => {
			i.tagName === "img" && (i.properties?.referrerPolicy || i.properties?.referrerpolicy || n(i.properties?.src) && (i.properties.referrerPolicy = "no-referrer"));
		});
	};
}
const wS = [
	"note",
	"tip",
	"important",
	"warning",
	"caution",
	"abstract",
	"summary",
	"tldr",
	"info",
	"todo",
	"success",
	"check",
	"done",
	"question",
	"help",
	"faq",
	"attention",
	"failure",
	"missing",
	"fail",
	"danger",
	"error",
	"bug",
	"example",
	"quote",
	"cite"
];
function xS() {
	return (e) => {
		Ae(e, (t) => {
			if (t.type === "containerDirective" || t.type === "leafDirective" || t.type === "textDirective") {
				const n = t.name ? t.name.toLowerCase() : "";
				if (t.type === "containerDirective" && wS.includes(n)) {
					const r = n.toUpperCase(), i = t.children[0];
					i?.data?.directiveLabel ? i.children.length > 0 && i.children[0].type === "text" ? i.children[0].value = `[!${r}] ${i.children[0].value}` : i.children.unshift({
						type: "text",
						value: `[!${r}] `
					}) : t.children.unshift({
						type: "paragraph",
						children: [{
							type: "text",
							value: `[!${r}]`
						}]
					}), t.type = "blockquote", t.data = t.data || {}, t.data.hName = "blockquote", delete t.data.hProperties;
				} else {
					const r = t.data || {};
					t.data = r, t.attributes = t.attributes || {}, t.children.length > 0 && t.children[0].data && t.children[0].data.directiveLabel && (t.attributes["has-directive-label"] = !0);
					const i = le(t.name, t.attributes);
					r.hName = i.tagName, r.hProperties = i.properties;
				}
			}
		});
	};
}
const MS = /* @__PURE__ */ new Set([
	"root",
	"blockquote",
	"containerDirective",
	"list",
	"listItem",
	"mdxJsxFlowElement"
]);
function Eh(e) {
	const t = e || 2;
	return t === 1 ? "md:grid-cols-1" : t === 2 ? "md:grid-cols-2" : t === 3 ? "md:grid-cols-3" : "md:grid-cols-4";
}
function vS(e) {
	let t = 0;
	return e.forEach((n) => {
		Ae(n, "image", () => {
			t++;
		});
	}), t;
}
function US(e) {
	return {
		type: "paragraph",
		data: {
			hName: "div",
			hProperties: { className: [
				"image-grid",
				"grid",
				"grid-cols-1",
				Eh(vS(e)),
				"gap-4",
				"my-4"
			] }
		},
		children: e
	};
}
function HS(e) {
	const t = e.children[0];
	if (t?.type !== "text") return null;
	const n = t.value.match(/^([\s\S]*?)\n[ \t]*\[grid\][ \t]*(?=\n|$)/);
	return !n || n[1].trim() === "" ? null : (t.value = t.value.slice(n[1].length + 1), {
		type: "paragraph",
		children: [{
			type: "text",
			value: n[1]
		}]
	});
}
function $S(e) {
	const t = e.children[e.children.length - 1];
	if (t?.type !== "text") return null;
	const n = t.value.match(/\[\/grid\][ \t]*\n([\s\S]+)$/);
	return !n || n[1].trim() === "" ? null : (t.value = t.value.slice(0, t.value.length - n[1].length).trimEnd(), {
		type: "paragraph",
		children: [{
			type: "text",
			value: n[1]
		}]
	});
}
function qS(e) {
	const t = [];
	for (const n of e) {
		if (n.type !== "paragraph" || n.children.length === 0) {
			t.push(n);
			continue;
		}
		const r = HS(n), i = $S(n);
		r && t.push(r), t.push(n), i && t.push(i);
	}
	return t;
}
function YS(e) {
	const t = qS(e), n = [];
	let r = !1, i = [];
	for (let s = 0; s < t.length; s++) {
		const a = t[s];
		if (a.type === "paragraph" && a.children.length > 0) {
			const o = a.children[0], l = a.children[a.children.length - 1];
			let h = !1, E = !1;
			if (o.type === "text" && o.value.trim().startsWith("[grid]") && (h = !0), l.type === "text" && l.value.trim().endsWith("[/grid]") && (E = !0), h && E && !r) {
				o.value = o.value.replace(/^\s*\[grid\]\s*/, ""), l.value = l.value.replace(/\s*\[\/grid\]\s*$/, "");
				const f = Eh(a.children.filter((m) => m.type === "image" || m.type === "link" && m.children && m.children.some((d) => d.type === "image")).length || 2);
				n.push({
					type: "paragraph",
					data: {
						hName: "div",
						hProperties: { className: [
							"image-grid",
							"grid",
							"grid-cols-1",
							f,
							"gap-4",
							"my-4"
						] }
					},
					children: a.children.filter((m) => m.type !== "text" || m.value.trim() !== "")
				});
				continue;
			}
			if (!r && h) {
				r = !0, o.value = o.value.replace(/^\s*\[grid\]\s*/, ""), a.children.length === 1 && o.value.trim() === "" || i.push(a);
				continue;
			}
			if (r && E) {
				r = !1, l.value = l.value.replace(/\s*\[\/grid\]\s*$/, ""), a.children.length === 1 && l.value.trim() === "" || i.push(a), n.push(US(i)), i = [];
				continue;
			}
		}
		r ? i.push(a) : n.push(a);
	}
	return r && n.push(...i), n;
}
function zS() {
	return (e) => {
		const t = (n) => {
			if (Array.isArray(n.children)) for (const r of n.children) t(r);
			MS.has(n.type) && Array.isArray(n.children) && (n.children = YS(n.children));
		};
		t(e);
	};
}
const fh = /\.(?:md|mdx|markdown)$/i, WS = /!?\[\[([^[\]\n]+)\]\]/g, VS = /^\[\[([^[\]\n]+)\]\]$/, GS = /* @__PURE__ */ new Set([
	"link",
	"linkReference",
	"mdxJsxFlowElement",
	"mdxJsxTextElement"
]);
function QS(e) {
	const t = e.trim().replaceAll("\\", "/").replace(/^\.?\//, "").replace(/\/+$/, "").replace(fh, "").split("/").filter(Boolean);
	if (t.length === 0 || t.some((r) => r === "." || r === "..")) return "";
	const n = t[0] === "posts" ? t.slice(1) : t;
	return n.length > 0 ? n.join("/") : "";
}
function dh(e) {
	const t = e.split("/");
	t.at(-1)?.toLowerCase() === "index" && t.pop();
	const n = t.map((r) => encodeURIComponent(r)).join("/");
	return `/posts/${n ? `${n}/` : ""}`;
}
function mh(e) {
	return (typeof e.data.slug == "string" ? e.data.slug.trim() : "") || e.contentPath;
}
function ph(e, t) {
	if (t.posts instanceof Map) {
		const n = t.posts.get(e);
		return n ? {
			contentPath: n.slug,
			data: n
		} : null;
	}
	return t.files.readPostMeta?.(e);
}
function KS(e) {
	if (e instanceof Date && !Number.isNaN(e.getTime())) return e.toISOString().slice(0, 10);
	if (typeof e == "string") {
		const t = e.match(/^\d{4}-\d{2}-\d{2}/);
		if (t) return t[0];
	}
	return "";
}
function uu(e, t) {
	return We("img", {
		src: e,
		alt: "",
		loading: "lazy",
		decoding: "async",
		...t
	}, []);
}
function XS(e, t, n) {
	const r = typeof e.data.image == "string" ? e.data.image.trim() : "";
	if (!r) return null;
	if (r === "api") {
		const i = t.replace(/\/index$/i, ""), s = OS(r, i);
		if (!s) return null;
		const a = kS(r, i);
		return We("div", {
			class: "cover-image-container",
			dataApiUrls: a.length > 0 ? JSON.stringify(a) : void 0
		}, [uu(s, {
			dataCoverImg: "true",
			dataRemote: "true"
		})]);
	}
	return /^(?:https?:)?\/\//i.test(r) || r.startsWith("/") ? uu(r) : n.posts instanceof Map ? null : n.files.localCover?.(e, r, n.file);
}
function Th(e) {
	const t = e.indexOf("|"), n = (t === -1 ? e : e.slice(0, t)).trim(), r = t === -1 ? "" : e.slice(t + 1).trim();
	if (!n) return null;
	const i = n.indexOf("#"), s = i === -1 ? n : n.slice(0, i).trim(), a = i === -1 ? "" : n.slice(i + 1).trim(), o = s ? QS(s) : "";
	return s && !o || !o && !a ? null : {
		destination: n,
		alias: r,
		contentPath: o,
		heading: a
	};
}
function gh(e, t) {
	if (!e.alias) return "";
	const n = /* @__PURE__ */ new Set([
		e.destination,
		e.contentPath,
		e.contentPath.split("/").at(-1)
	]);
	return t && (n.add(t.contentPath), n.add(t.contentPath.split("/").at(-1))), n.has(e.alias) ? "" : e.alias;
}
function We(e, t, n) {
	return {
		type: "paragraph",
		data: {
			hName: e,
			hProperties: t
		},
		children: n
	};
}
function tn(e) {
	return {
		type: "text",
		value: e
	};
}
function jS(e, t) {
	const n = ph(e.contentPath, t);
	if (!n) return null;
	const r = mh(n), i = gh(e, n) || (typeof n.data.title == "string" && n.data.title ? n.data.title : r), s = typeof n.data.password == "string" && n.data.password.length > 0, a = typeof n.data.description == "string" ? n.data.description.trim() : "", o = KS(n.data.published), l = typeof n.data.category == "string" ? n.data.category.trim() : "", h = Array.isArray(n.data.tags) ? n.data.tags.filter((D) => typeof D == "string" && D) : [], E = [];
	o && E.push(We("span", { class: "wlc-date" }, [tn(o)])), l && E.push(We("span", { class: "wlc-category" }, [tn(l)])), h.length > 0 && E.push(We("span", { class: "wlc-tags" }, h.map((D) => We("span", { class: "wlc-tag" }, [tn(`#${D}`)]))));
	const f = [We("div", { class: `wlc-title${s ? " wlc-encrypted" : ""}` }, [tn(i)])];
	a && f.push(We("div", { class: "wlc-description" }, [tn(a)])), E.length > 0 && f.push(We("div", { class: "wlc-meta" }, E));
	const m = [We("div", { class: "wlc-info" }, f)], d = XS(n, r, t);
	return d && m.push(We("div", { class: "wlc-cover" }, [d])), We("a", {
		class: "card-wiki-link no-styling",
		href: dh(r)
	}, m);
}
function JS(e, t) {
	const n = Th(e);
	if (!n) return null;
	const r = n.contentPath ? ph(n.contentPath, t) : null, i = typeof r?.data.title == "string" && r.data.title ? r.data.title : "";
	let s = gh(n, r);
	if (!s) if (n.contentPath) {
		const a = i || n.destination.replace(fh, "");
		s = n.heading ? `${a}#${n.heading}` : a;
	} else s = n.heading;
	return {
		type: "link",
		url: `${n.contentPath ? dh(r ? mh(r) : n.contentPath) : ""}${n.heading ? `#${sh(n.heading)}` : ""}`,
		children: [tn(s)]
	};
}
function ZS(e, t) {
	const n = [];
	let r = 0, i = !1;
	for (const s of e.matchAll(WS)) {
		if (s[0].startsWith("!")) continue;
		const a = JS(s[1], t);
		if (!a) continue;
		const o = s.index;
		o > r && n.push({
			type: "text",
			value: e.slice(r, o)
		}), n.push(a), r = o + s[0].length, i = !0;
	}
	return i ? (r < e.length && n.push({
		type: "text",
		value: e.slice(r)
	}), n) : null;
}
function eF(e, t) {
	if (e.type !== "paragraph" || e.children?.length !== 1) return null;
	const n = e.children[0];
	if (n.type !== "text") return null;
	const r = n.value.trim().match(VS);
	if (!r) return null;
	const i = Th(r[1]);
	return !i || i.heading || !i.contentPath ? null : jS(i, t);
}
function Dh(e, t) {
	if (!(GS.has(e.type) || !Array.isArray(e.children))) for (let n = 0; n < e.children.length; n++) {
		const r = e.children[n], i = eF(r, t);
		if (i) {
			e.children[n] = i;
			continue;
		}
		if (r.type === "text") {
			const s = ZS(r.value, t);
			s && (e.children.splice(n, 1, ...s), n += s.length - 1);
			continue;
		}
		Dh(r, t);
	}
}
function tF(e = {}) {
	return (t, n) => {
		Dh(t, {
			posts: n?.data?.astro?.frontmatter?.studioPosts,
			files: e,
			file: n
		});
	};
}
function nF({ studio: e, readingTime: t, excerpt: n, wiki: r = tF, math: i, groups: s, diagramMarkers: a = [], diagramRenderers: o = [], email: l }) {
	const { theme: h, enablePythonMarkdownAdmonitions: E } = br.post.rehypeCallouts, f = e && h === "github" ? {
		note: [
			"info",
			"quote",
			"cite",
			"abstract",
			"summary",
			"tldr"
		],
		tip: [
			"success",
			"check",
			"done",
			"question",
			"help",
			"faq"
		],
		important: ["example", "todo"],
		warning: ["attention", "missing"],
		caution: [
			"failure",
			"fail",
			"danger",
			"error",
			"bug"
		]
	} : {};
	return {
		remarkPlugins: [
			...e || E !== !1 ? [ab] : [],
			FI,
			yI,
			nS,
			...t ? [t] : [],
			r,
			zS,
			...n ? [n] : [],
			Wb,
			ES,
			xS,
			...a
		],
		rehypePlugins: [
			i,
			[SI, {
				theme: h,
				aliases: f
			}],
			xI,
			s,
			...o,
			BS,
			[PS, { domains: br.imageOptimization?.noReferrerDomains || [] }],
			[yS, { siteUrl: br.site_url }],
			...l ? [l] : [],
			[LI, { components: { github: FS } }],
			[d_, {
				behavior: "append",
				properties: { className: ["anchor"] },
				content: {
					type: "element",
					tagName: "span",
					properties: {
						className: ["anchor-icon"],
						"data-pagefind-ignore": !0
					},
					children: [{
						type: "text",
						value: "#"
					}]
				}
			}]
		]
	};
}
const rF = /^[\p{L}\p{N}_-]+(?:\/[\p{L}\p{N}_-]+)*$/u, iF = (e) => `/posts/${e}/`, yn = sn.attributes ?? {}, sF = {
	...sn,
	tagNames: [
		...sn.tagNames ?? [],
		"github",
		"spoiler",
		"mark",
		"abbr",
		"figcaption",
		"figure",
		"center"
	],
	clobberPrefix: "",
	attributes: {
		...yn,
		"*": [...(yn["*"] ?? []).filter((e) => e !== "id" && e !== "name"), [
			"id",
			/^user-content-/,
			"footnote-label"
		]],
		a: [[
			"className",
			"card-wiki-link",
			"no-styling",
			"data-footnote-backref"
		], ...yn.a],
		github: ["repo"],
		code: ["metastring", [
			"className",
			/^language-/,
			"math-inline",
			"math-display"
		]],
		div: [
			...yn.div,
			[
				"className",
				"mermaid-container",
				"plantuml-container",
				"image-grid",
				"grid",
				"grid-cols-1",
				/^md:grid-cols-[1-4]$/,
				"gap-4",
				"my-4",
				/^wlc-/,
				"cover-image-container"
			],
			"dataMermaidCode",
			"dataPlantumlLight",
			"dataPlantumlDark",
			"dataPlantumlAlt"
		],
		span: [["className", /^wlc-/]],
		img: [
			...yn.img,
			"loading",
			"decoding"
		]
	},
	protocols: {
		...sn.protocols,
		dataPlantumlLight: ["http", "https"],
		dataPlantumlDark: ["http", "https"]
	},
	strip: [
		"script",
		"style",
		"iframe",
		"object"
	]
}, aF = () => (e, t) => {
	t.data.astro ??= {}, t.data.astro.localImagePaths = [], t.data.astro.remoteImagePaths = [], Ae(e, "element", (n) => {
		const r = n.data && "meta" in n.data ? n.data.meta : null;
		n.tagName === "code" && typeof r == "string" && (n.properties.metastring = r);
	});
}, oF = () => (e, t) => {
	const n = t.data.astro?.frontmatter?.assetRoot;
	if (!n) return;
	const r = new URL(iF(n), "https://post.invalid");
	Ae(e, "element", (i) => {
		const s = i.tagName === "a" ? "href" : "src", a = i.properties[s];
		if (typeof a != "string" || !a || /^(?:[/?#\\]|[a-z][\w+.-]*:)/i.test(a)) return;
		let o;
		try {
			o = new URL(a, r);
		} catch {
			return;
		}
		o.origin !== r.origin || o.pathname.startsWith("//") || s === "href" && !/\.[^./]+$/.test(o.pathname) || (i.properties[s] = o.pathname + o.search + o.hash);
	});
};
function uF(e) {
	const t = new Map(e.map((r) => [r.slug, r])), n = /* @__PURE__ */ new Map();
	for (const r of e) {
		const i = r.slug.split("/").at(-1);
		i && n.set(i, n.has(i) ? null : r);
	}
	for (const [r, i] of n) i && !t.has(r) && t.set(r, i);
	return t;
}
const lF = () => async (e, t) => {
	if (!/\$|\bmath\b/.test(String(t.value))) return;
	const [{ default: n }] = await Promise.all([import("./rehype-katex-DiTR_REo.js"), import("./mhchem-BHfaRJ49.js")]);
	n()(e, t);
}, cF = () => async (e) => {
	let t = !1;
	if (Ae(e, "element", (n) => {
		if (n.tagName !== "pre") return;
		const r = n.children[0];
		if (r?.type !== "element" || r.tagName !== "code") return;
		const i = String(r.properties.className ?? "").toLowerCase(), s = i === "language-mermaid" ? "mermaid" : i === "language-plantuml" ? "plantuml" : null;
		if (!s) {
			t = !0;
			return;
		}
		const a = r.children[0];
		return n.tagName = "div", n.properties = {
			className: [`${s}-diagram`],
			[`data-${s}`]: a?.type === "text" ? a.value.replace(/\n$/, "") : ""
		}, n.children = [], bt;
	}), t) {
		const { highlightPreview: n } = await import("./preview-code-Uqxp2_88.js");
		await n(e);
	}
};
let Ds = Cs;
const lu = nF({
	studio: !0,
	math: lF,
	groups: [dE, {
		assets: "none",
		labelResolver: (e) => Ds(e)
	}]
}), hF = uc().use(EC).use(wA).use(r_).use(lu.remarkPlugins).use(QC, { allowDangerousHtml: !0 }).use(aF).use(Mm).use(Gm, sF).use(oF).use(lu.rehypePlugins).use(cF).use(Zp);
async function EF({ source: e, slug: t, assetRoot: n = t, posts: r = [] }) {
	if (!e.trim()) return "";
	Ds === Cs && e.includes("code-group") && /:[a-z0-9_+-]+:/i.test(e) && (Ds = (await import("./emoji-DbBIMi6j.js")).fullEmojiResolver);
	const i = {
		slug: t,
		assetRoot: rF.test(n) ? n : "preview",
		studioPosts: e.includes("[[") ? uF(r) : /* @__PURE__ */ new Map()
	};
	return String(await hF.process({
		value: e,
		data: { astro: { frontmatter: i } }
	}));
}
self.onmessage = async ({ data: e }) => {
	try {
		const t = await EF(e);
		self.postMessage({ value: t });
	} catch (t) {
		self.postMessage({ error: t instanceof Error ? t.message : "Markdown 本地渲染失败" });
	}
};
export { Ur as a, cu as c, Ae as i, dF as l, qs as n, Ph as o, le as r, fF as s, nh as t, wh as u };
