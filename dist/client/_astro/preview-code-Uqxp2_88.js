import { i as Ft, o as Gt, r as P, t as Kt, u as Wt } from "./editor-worker-BEH-qgbU.js";
var qt = Gt(((g, S) => {
	function b(e) {
		return e instanceof Map ? e.clear = e.delete = e.set = function() {
			throw new Error("map is read-only");
		} : e instanceof Set && (e.add = e.clear = e.delete = function() {
			throw new Error("set is read-only");
		}), Object.freeze(e), Object.getOwnPropertyNames(e).forEach((t) => {
			const i = e[t], f = typeof i;
			(f === "object" || f === "function") && !Object.isFrozen(i) && b(i);
		}), e;
	}
	var A = class {
		constructor(e) {
			e.data === void 0 && (e.data = {}), this.data = e.data, this.isMatchIgnored = !1;
		}
		ignoreMatch() {
			this.isMatchIgnored = !0;
		}
	};
	function p(e) {
		return e.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;");
	}
	function h(e, ...t) {
		const i = Object.create(null);
		for (const f in e) i[f] = e[f];
		return t.forEach(function(f) {
			for (const v in f) i[v] = f[v];
		}), i;
	}
	const E = "</span>", w = (e) => !!e.scope, M = (e, { prefix: t }) => {
		if (e.startsWith("language:")) return e.replace("language:", "language-");
		if (e.includes(".")) {
			const i = e.split(".");
			return [`${t}${i.shift()}`, ...i.map((f, v) => `${f}${"_".repeat(v + 1)}`)].join(" ");
		}
		return `${t}${e}`;
	};
	var m = class {
		constructor(e, t) {
			this.buffer = "", this.classPrefix = t.classPrefix, e.walk(this);
		}
		addText(e) {
			this.buffer += p(e);
		}
		openNode(e) {
			if (!w(e)) return;
			const t = M(e.scope, { prefix: this.classPrefix });
			this.span(t);
		}
		closeNode(e) {
			w(e) && (this.buffer += E);
		}
		value() {
			return this.buffer;
		}
		span(e) {
			this.buffer += `<span class="${e}">`;
		}
	};
	const O = (e = {}) => {
		const t = { children: [] };
		return Object.assign(t, e), t;
	};
	var U = class qe {
		constructor() {
			this.rootNode = O(), this.stack = [this.rootNode];
		}
		get top() {
			return this.stack[this.stack.length - 1];
		}
		get root() {
			return this.rootNode;
		}
		add(t) {
			this.top.children.push(t);
		}
		openNode(t) {
			const i = O({ scope: t });
			this.add(i), this.stack.push(i);
		}
		closeNode() {
			if (this.stack.length > 1) return this.stack.pop();
		}
		closeAllNodes() {
			for (; this.closeNode(););
		}
		toJSON() {
			return JSON.stringify(this.rootNode, null, 4);
		}
		walk(t) {
			return this.constructor._walk(t, this.rootNode);
		}
		static _walk(t, i) {
			return typeof i == "string" ? t.addText(i) : i.children && (t.openNode(i), i.children.forEach((f) => this._walk(t, f)), t.closeNode(i)), t;
		}
		static _collapse(t) {
			typeof t != "string" && t.children && (t.children.every((i) => typeof i == "string") ? t.children = [t.children.join("")] : t.children.forEach((i) => {
				qe._collapse(i);
			}));
		}
	}, z = class extends U {
		constructor(e) {
			super(), this.options = e;
		}
		addText(e) {
			e !== "" && this.add(e);
		}
		startScope(e) {
			this.openNode(e);
		}
		endScope() {
			this.closeNode();
		}
		__addSublanguage(e, t) {
			const i = e.root;
			t && (i.scope = `language:${t}`), this.add(i);
		}
		toHTML() {
			return new m(this, this.options).value();
		}
		finalize() {
			return this.closeAllNodes(), !0;
		}
	};
	function $(e) {
		return e ? typeof e == "string" ? e : e.source : null;
	}
	function X(e) {
		return D("(?=", e, ")");
	}
	function H(e) {
		return D("(?:", e, ")*");
	}
	function L(e) {
		return D("(?:", e, ")?");
	}
	function D(...e) {
		return e.map((t) => $(t)).join("");
	}
	function Z(e) {
		const t = e[e.length - 1];
		return typeof t == "object" && t.constructor === Object ? (e.splice(e.length - 1, 1), t) : {};
	}
	function V(...e) {
		return "(" + (Z(e).capture ? "" : "?:") + e.map((t) => $(t)).join("|") + ")";
	}
	function ee(e) {
		return new RegExp(e.toString() + "|").exec("").length - 1;
	}
	function Xe(e, t) {
		const i = e && e.exec(t);
		return i && i.index === 0;
	}
	const Ye = /\[(?:[^\\\]]|\\.)*\]|\(\??|\\([1-9][0-9]*)|\\./;
	function he(e, { joinWith: t }) {
		let i = 0;
		return e.map((f) => {
			i += 1;
			const v = i;
			let k = $(f), a = "";
			for (; k.length > 0;) {
				const r = Ye.exec(k);
				if (!r) {
					a += k;
					break;
				}
				a += k.substring(0, r.index), k = k.substring(r.index + r[0].length), r[0][0] === "\\" && r[1] ? a += "\\" + String(Number(r[1]) + v) : (a += r[0], r[0] === "(" && i++);
			}
			return a;
		}).map((f) => `(${f})`).join(t);
	}
	const Ze = /\b\B/, xe = "[a-zA-Z]\\w*", Ne = "[a-zA-Z_]\\w*", Se = "\\b\\d+(\\.\\d+)?", Me = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)", Oe = "\\b(0b[01]+)", Ve = "!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~", Je = (e = {}) => {
		const t = /^#![ ]*\//;
		return e.binary && (e.begin = D(t, /.*\b/, e.binary, /\b.*/)), h({
			scope: "meta",
			begin: t,
			end: /$/,
			relevance: 0,
			"on:begin": (i, f) => {
				i.index !== 0 && f.ignoreMatch();
			}
		}, e);
	}, ie = {
		begin: "\\\\[\\s\\S]",
		relevance: 0
	}, Qe = {
		scope: "string",
		begin: "'",
		end: "'",
		illegal: "\\n",
		contains: [ie]
	}, et = {
		scope: "string",
		begin: "\"",
		end: "\"",
		illegal: "\\n",
		contains: [ie]
	}, tt = { begin: /\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/ }, ae = function(e, t, i = {}) {
		const f = h({
			scope: "comment",
			begin: e,
			end: t,
			contains: []
		}, i);
		f.contains.push({
			scope: "doctag",
			begin: "[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)",
			end: /(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,
			excludeBegin: !0,
			relevance: 0
		});
		const v = V("I", "a", "is", "so", "us", "to", "at", "if", "in", "it", "on", /[A-Za-z]+['](d|ve|re|ll|t|s|n)/, /[A-Za-z]+[-][a-z]+/, /[A-Za-z][a-z]{2,}/);
		return f.contains.push({ begin: D(/[ ]+/, "(", v, /[.]?[:]?([.][ ]|[ ])/, "){3}") }), f;
	}, nt = ae("//", "$"), st = ae("/\\*", "\\*/"), it = ae("#", "$");
	var ce = Object.freeze({
		__proto__: null,
		APOS_STRING_MODE: Qe,
		BACKSLASH_ESCAPE: ie,
		BINARY_NUMBER_MODE: {
			scope: "number",
			begin: Oe,
			relevance: 0
		},
		BINARY_NUMBER_RE: Oe,
		COMMENT: ae,
		C_BLOCK_COMMENT_MODE: st,
		C_LINE_COMMENT_MODE: nt,
		C_NUMBER_MODE: {
			scope: "number",
			begin: Me,
			relevance: 0
		},
		C_NUMBER_RE: Me,
		END_SAME_AS_BEGIN: function(e) {
			return Object.assign(e, {
				"on:begin": (t, i) => {
					i.data._beginMatch = t[1];
				},
				"on:end": (t, i) => {
					i.data._beginMatch !== t[1] && i.ignoreMatch();
				}
			});
		},
		HASH_COMMENT_MODE: it,
		IDENT_RE: xe,
		MATCH_NOTHING_RE: Ze,
		METHOD_GUARD: {
			begin: "\\.\\s*[a-zA-Z_]\\w*",
			relevance: 0
		},
		NUMBER_MODE: {
			scope: "number",
			begin: Se,
			relevance: 0
		},
		NUMBER_RE: Se,
		PHRASAL_WORDS_MODE: tt,
		QUOTE_STRING_MODE: et,
		REGEXP_MODE: {
			scope: "regexp",
			begin: /\/(?=[^/\n]*\/)/,
			end: /\/[gimuy]*/,
			contains: [ie, {
				begin: /\[/,
				end: /\]/,
				relevance: 0,
				contains: [ie]
			}]
		},
		RE_STARTERS_RE: Ve,
		SHEBANG: Je,
		TITLE_MODE: {
			scope: "title",
			begin: xe,
			relevance: 0
		},
		UNDERSCORE_IDENT_RE: Ne,
		UNDERSCORE_TITLE_MODE: {
			scope: "title",
			begin: Ne,
			relevance: 0
		}
	});
	function rt(e, t) {
		e.input[e.index - 1] === "." && t.ignoreMatch();
	}
	function at(e, t) {
		e.className !== void 0 && (e.scope = e.className, delete e.className);
	}
	function ct(e, t) {
		t && e.beginKeywords && (e.begin = "\\b(" + e.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", e.__beforeBegin = rt, e.keywords = e.keywords || e.beginKeywords, delete e.beginKeywords, e.relevance === void 0 && (e.relevance = 0));
	}
	function ot(e, t) {
		Array.isArray(e.illegal) && (e.illegal = V(...e.illegal));
	}
	function lt(e, t) {
		if (e.match) {
			if (e.begin || e.end) throw new Error("begin & end are not supported with match");
			e.begin = e.match, delete e.match;
		}
	}
	function ut(e, t) {
		e.relevance === void 0 && (e.relevance = 1);
	}
	const ft = (e, t) => {
		if (!e.beforeMatch) return;
		if (e.starts) throw new Error("beforeMatch cannot be used with starts");
		const i = Object.assign({}, e);
		Object.keys(e).forEach((f) => {
			delete e[f];
		}), e.keywords = i.keywords, e.begin = D(i.beforeMatch, X(i.begin)), e.starts = {
			relevance: 0,
			contains: [Object.assign(i, { endsParent: !0 })]
		}, e.relevance = 0, delete i.beforeMatch;
	}, gt = [
		"of",
		"and",
		"for",
		"in",
		"not",
		"or",
		"if",
		"then",
		"parent",
		"list",
		"value"
	], pt = "keyword";
	function ve(e, t, i = pt) {
		const f = Object.create(null);
		return typeof e == "string" ? v(i, e.split(" ")) : Array.isArray(e) ? v(i, e) : Object.keys(e).forEach(function(k) {
			Object.assign(f, ve(e[k], t, k));
		}), f;
		function v(k, a) {
			t && (a = a.map((r) => r.toLowerCase())), a.forEach(function(r) {
				const l = r.split("|");
				f[l[0]] = [k, ht(l[0], l[1])];
			});
		}
	}
	function ht(e, t) {
		return t ? Number(t) : dt(e) ? 0 : 1;
	}
	function dt(e) {
		return gt.includes(e.toLowerCase());
	}
	const ke = {}, J = (e) => {
		console.error(e);
	}, Ae = (e, ...t) => {
		console.log(`WARN: ${e}`, ...t);
	}, te = (e, t) => {
		ke[`${e}/${t}`] || (console.log(`Deprecated as of ${e}. ${t}`), ke[`${e}/${t}`] = !0);
	}, oe = /* @__PURE__ */ new Error();
	function Re(e, t, { key: i }) {
		let f = 0;
		const v = e[i], k = {}, a = {};
		for (let r = 1; r <= t.length; r++) a[r + f] = v[r], k[r + f] = !0, f += ee(t[r - 1]);
		e[i] = a, e[i]._emit = k, e[i]._multi = !0;
	}
	function _t(e) {
		if (Array.isArray(e.begin)) {
			if (e.skip || e.excludeBegin || e.returnBegin) throw J("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), oe;
			if (typeof e.beginScope != "object" || e.beginScope === null) throw J("beginScope must be object"), oe;
			Re(e, e.begin, { key: "beginScope" }), e.begin = he(e.begin, { joinWith: "" });
		}
	}
	function bt(e) {
		if (Array.isArray(e.end)) {
			if (e.skip || e.excludeEnd || e.returnEnd) throw J("skip, excludeEnd, returnEnd not compatible with endScope: {}"), oe;
			if (typeof e.endScope != "object" || e.endScope === null) throw J("endScope must be object"), oe;
			Re(e, e.end, { key: "endScope" }), e.end = he(e.end, { joinWith: "" });
		}
	}
	function Et(e) {
		e.scope && typeof e.scope == "object" && e.scope !== null && (e.beginScope = e.scope, delete e.scope);
	}
	function mt(e) {
		Et(e), typeof e.beginScope == "string" && (e.beginScope = { _wrap: e.beginScope }), typeof e.endScope == "string" && (e.endScope = { _wrap: e.endScope }), _t(e), bt(e);
	}
	function wt(e) {
		function t(a, r) {
			return new RegExp($(a), "m" + (e.case_insensitive ? "i" : "") + (e.unicodeRegex ? "u" : "") + (r ? "g" : ""));
		}
		class i {
			constructor() {
				this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0;
			}
			addRule(r, l) {
				l.position = this.position++, this.matchIndexes[this.matchAt] = l, this.regexes.push([l, r]), this.matchAt += ee(r) + 1;
			}
			compile() {
				this.regexes.length === 0 && (this.exec = () => null);
				const r = this.regexes.map((l) => l[1]);
				this.matcherRe = t(he(r, { joinWith: "|" }), !0), this.lastIndex = 0;
			}
			exec(r) {
				this.matcherRe.lastIndex = this.lastIndex;
				const l = this.matcherRe.exec(r);
				if (!l) return null;
				const I = l.findIndex((re, _e) => _e > 0 && re !== void 0), R = this.matchIndexes[I];
				return l.splice(0, I), Object.assign(l, R);
			}
		}
		class f {
			constructor() {
				this.rules = [], this.multiRegexes = [], this.count = 0, this.lastIndex = 0, this.regexIndex = 0;
			}
			getMatcher(r) {
				if (this.multiRegexes[r]) return this.multiRegexes[r];
				const l = new i();
				return this.rules.slice(r).forEach(([I, R]) => l.addRule(I, R)), l.compile(), this.multiRegexes[r] = l, l;
			}
			resumingScanAtSamePosition() {
				return this.regexIndex !== 0;
			}
			considerAll() {
				this.regexIndex = 0;
			}
			addRule(r, l) {
				this.rules.push([r, l]), l.type === "begin" && this.count++;
			}
			exec(r) {
				const l = this.getMatcher(this.regexIndex);
				l.lastIndex = this.lastIndex;
				let I = l.exec(r);
				if (this.resumingScanAtSamePosition() && !(I && I.index === this.lastIndex)) {
					const R = this.getMatcher(0);
					R.lastIndex = this.lastIndex + 1, I = R.exec(r);
				}
				return I && (this.regexIndex += I.position + 1, this.regexIndex === this.count && this.considerAll()), I;
			}
		}
		function v(a) {
			const r = new f();
			return a.contains.forEach((l) => r.addRule(l.begin, {
				rule: l,
				type: "begin"
			})), a.terminatorEnd && r.addRule(a.terminatorEnd, { type: "end" }), a.illegal && r.addRule(a.illegal, { type: "illegal" }), r;
		}
		function k(a, r) {
			const l = a;
			if (a.isCompiled) return l;
			[
				at,
				lt,
				mt,
				ft
			].forEach((R) => R(a, r)), e.compilerExtensions.forEach((R) => R(a, r)), a.__beforeBegin = null, [
				ct,
				ot,
				ut
			].forEach((R) => R(a, r)), a.isCompiled = !0;
			let I = null;
			return typeof a.keywords == "object" && a.keywords.$pattern && (a.keywords = Object.assign({}, a.keywords), I = a.keywords.$pattern, delete a.keywords.$pattern), I = I || /\w+/, a.keywords && (a.keywords = ve(a.keywords, e.case_insensitive)), l.keywordPatternRe = t(I, !0), r && (a.begin || (a.begin = /\B|\b/), l.beginRe = t(l.begin), !a.end && !a.endsWithParent && (a.end = /\B|\b/), a.end && (l.endRe = t(l.end)), l.terminatorEnd = $(l.end) || "", a.endsWithParent && r.terminatorEnd && (l.terminatorEnd += (a.end ? "|" : "") + r.terminatorEnd)), a.illegal && (l.illegalRe = t(a.illegal)), a.contains || (a.contains = []), a.contains = [].concat(...a.contains.map(function(R) {
				return yt(R === "self" ? a : R);
			})), a.contains.forEach(function(R) {
				k(R, l);
			}), a.starts && k(a.starts, r), l.matcher = v(l), l;
		}
		if (e.compilerExtensions || (e.compilerExtensions = []), e.contains && e.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
		return e.classNameAliases = h(e.classNameAliases || {}), k(e);
	}
	function Te(e) {
		return e ? e.endsWithParent || Te(e.starts) : !1;
	}
	function yt(e) {
		return e.variants && !e.cachedVariants && (e.cachedVariants = e.variants.map(function(t) {
			return h(e, { variants: null }, t);
		})), e.cachedVariants ? e.cachedVariants : Te(e) ? h(e, { starts: e.starts ? h(e.starts) : null }) : Object.isFrozen(e) ? h(e) : e;
	}
	var xt = "11.11.1", Nt = class extends Error {
		constructor(e, t) {
			super(e), this.name = "HTMLInjectionError", this.html = t;
		}
	};
	const de = p, Ie = h, Ce = Symbol("nomatch"), St = 7, Le = function(e) {
		const t = Object.create(null), i = Object.create(null), f = [];
		let v = !0;
		const k = "Could not find the language '{}', did you forget to load/include a language module?", a = {
			disableAutodetect: !0,
			name: "Plain text",
			contains: []
		};
		let r = {
			ignoreUnescapedHTML: !1,
			throwUnescapedHTML: !1,
			noHighlightRe: /^(no-?highlight)$/i,
			languageDetectRe: /\blang(?:uage)?-([\w-]+)\b/i,
			classPrefix: "hljs-",
			cssSelector: "pre code",
			languages: null,
			__emitter: z
		};
		function l(n) {
			return r.noHighlightRe.test(n);
		}
		function I(n) {
			let o = n.className + " ";
			o += n.parentNode ? n.parentNode.className : "";
			const _ = r.languageDetectRe.exec(o);
			if (_) {
				const x = Y(_[1]);
				return x || (Ae(k.replace("{}", _[1])), Ae("Falling back to no-highlight mode for this block.", n)), x ? _[1] : "no-highlight";
			}
			return o.split(/\s+/).find((x) => l(x) || Y(x));
		}
		function R(n, o, _) {
			let x = "", T = "";
			typeof o == "object" ? (x = n, _ = o.ignoreIllegals, T = o.language) : (te("10.7.0", "highlight(lang, code, ...args) has been deprecated."), te("10.7.0", `Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`), T = n, x = o), _ === void 0 && (_ = !0);
			const F = {
				code: x,
				language: T
			};
			ue("before:highlight", F);
			const K = F.result ? F.result : re(F.language, F.code, _);
			return K.code = F.code, ue("after:highlight", K), K;
		}
		function re(n, o, _, x) {
			const T = Object.create(null);
			function F(s, c) {
				return s.keywords[c];
			}
			function K() {
				if (!u.keywords) {
					C.addText(N);
					return;
				}
				let s = 0;
				u.keywordPatternRe.lastIndex = 0;
				let c = u.keywordPatternRe.exec(N), d = "";
				for (; c;) {
					d += N.substring(s, c.index);
					const y = G.case_insensitive ? c[0].toLowerCase() : c[0], B = F(u, y);
					if (B) {
						const [q, $t] = B;
						if (C.addText(d), d = "", T[y] = (T[y] || 0) + 1, T[y] <= St && (pe += $t), q.startsWith("_")) d += c[0];
						else {
							const jt = G.classNameAliases[q] || q;
							fe(c[0], jt);
						}
					} else d += c[0];
					s = u.keywordPatternRe.lastIndex, c = u.keywordPatternRe.exec(N);
				}
				d += N.substring(s), C.addText(d);
			}
			function W() {
				if (N === "") return;
				let s = null;
				if (typeof u.subLanguage == "string") {
					if (!t[u.subLanguage]) {
						C.addText(N);
						return;
					}
					s = re(u.subLanguage, N, !0, je[u.subLanguage]), je[u.subLanguage] = s._top;
				} else s = be(N, u.subLanguage.length ? u.subLanguage : null);
				u.relevance > 0 && (pe += s.relevance), C.__addSublanguage(s._emitter, s.language);
			}
			function j() {
				u.subLanguage != null ? W() : K(), N = "";
			}
			function fe(s, c) {
				s !== "" && (C.startScope(c), C.addText(s), C.endScope());
			}
			function Ue(s, c) {
				let d = 1;
				const y = c.length - 1;
				for (; d <= y;) {
					if (!s._emit[d]) {
						d++;
						continue;
					}
					const B = G.classNameAliases[s[d]] || s[d], q = c[d];
					B ? fe(q, B) : (N = q, K(), N = ""), d++;
				}
			}
			function He(s, c) {
				return s.scope && typeof s.scope == "string" && C.openNode(G.classNameAliases[s.scope] || s.scope), s.beginScope && (s.beginScope._wrap ? (fe(N, G.classNameAliases[s.beginScope._wrap] || s.beginScope._wrap), N = "") : s.beginScope._multi && (Ue(s.beginScope, c), N = "")), u = Object.create(s, { parent: { value: u } }), u;
			}
			function ze(s, c, d) {
				let y = Xe(s.endRe, d);
				if (y) {
					if (s["on:end"]) {
						const B = new A(s);
						s["on:end"](c, B), B.isMatchIgnored && (y = !1);
					}
					if (y) {
						for (; s.endsParent && s.parent;) s = s.parent;
						return s;
					}
				}
				if (s.endsWithParent) return ze(s.parent, c, d);
			}
			function Dt(s) {
				return u.matcher.regexIndex === 0 ? (N += s[0], 1) : (ye = !0, 0);
			}
			function Pt(s) {
				const c = s[0], d = s.rule, y = new A(d), B = [d.__beforeBegin, d["on:begin"]];
				for (const q of B) if (q && (q(s, y), y.isMatchIgnored)) return Dt(c);
				return d.skip ? N += c : (d.excludeBegin && (N += c), j(), !d.returnBegin && !d.excludeBegin && (N = c)), He(d, s), d.returnBegin ? 0 : c.length;
			}
			function Ut(s) {
				const c = s[0], d = o.substring(s.index), y = ze(u, s, d);
				if (!y) return Ce;
				const B = u;
				u.endScope && u.endScope._wrap ? (j(), fe(c, u.endScope._wrap)) : u.endScope && u.endScope._multi ? (j(), Ue(u.endScope, s)) : B.skip ? N += c : (B.returnEnd || B.excludeEnd || (N += c), j(), B.excludeEnd && (N = c));
				do
					u.scope && C.closeNode(), !u.skip && !u.subLanguage && (pe += u.relevance), u = u.parent;
				while (u !== y.parent);
				return y.starts && He(y.starts, s), B.returnEnd ? 0 : c.length;
			}
			function Ht() {
				const s = [];
				for (let c = u; c !== G; c = c.parent) c.scope && s.unshift(c.scope);
				s.forEach((c) => C.openNode(c));
			}
			let ge = {};
			function $e(s, c) {
				const d = c && c[0];
				if (N += s, d == null) return j(), 0;
				if (ge.type === "begin" && c.type === "end" && ge.index === c.index && d === "") {
					if (N += o.slice(c.index, c.index + 1), !v) {
						const y = /* @__PURE__ */ new Error(`0 width match regex (${n})`);
						throw y.languageName = n, y.badRule = ge.rule, y;
					}
					return 1;
				}
				if (ge = c, c.type === "begin") return Pt(c);
				if (c.type === "illegal" && !_) {
					const y = /* @__PURE__ */ new Error("Illegal lexeme \"" + d + "\" for mode \"" + (u.scope || "<unnamed>") + "\"");
					throw y.mode = u, y;
				} else if (c.type === "end") {
					const y = Ut(c);
					if (y !== Ce) return y;
				}
				if (c.type === "illegal" && d === "") return N += `
`, 1;
				if (we > 1e5 && we > c.index * 3) throw new Error("potential infinite loop, way more iterations than matches");
				return N += d, d.length;
			}
			const G = Y(n);
			if (!G) throw J(k.replace("{}", n)), /* @__PURE__ */ new Error("Unknown language: \"" + n + "\"");
			const zt = wt(G);
			let me = "", u = x || zt;
			const je = {}, C = new r.__emitter(r);
			Ht();
			let N = "", pe = 0, Q = 0, we = 0, ye = !1;
			try {
				if (G.__emitTokens) G.__emitTokens(o, C);
				else {
					for (u.matcher.considerAll();;) {
						we++, ye ? ye = !1 : u.matcher.considerAll(), u.matcher.lastIndex = Q;
						const s = u.matcher.exec(o);
						if (!s) break;
						const c = $e(o.substring(Q, s.index), s);
						Q = s.index + c;
					}
					$e(o.substring(Q));
				}
				return C.finalize(), me = C.toHTML(), {
					language: n,
					value: me,
					relevance: pe,
					illegal: !1,
					_emitter: C,
					_top: u
				};
			} catch (s) {
				if (s.message && s.message.includes("Illegal")) return {
					language: n,
					value: de(o),
					illegal: !0,
					relevance: 0,
					_illegalBy: {
						message: s.message,
						index: Q,
						context: o.slice(Q - 100, Q + 100),
						mode: s.mode,
						resultSoFar: me
					},
					_emitter: C
				};
				if (v) return {
					language: n,
					value: de(o),
					illegal: !1,
					relevance: 0,
					errorRaised: s,
					_emitter: C,
					_top: u
				};
				throw s;
			}
		}
		function _e(n) {
			const o = {
				value: de(n),
				illegal: !1,
				relevance: 0,
				_top: a,
				_emitter: new r.__emitter(r)
			};
			return o._emitter.addText(n), o;
		}
		function be(n, o) {
			o = o || r.languages || Object.keys(t);
			const _ = _e(n), x = o.filter(Y).filter(Pe).map((W) => re(W, n, !1));
			x.unshift(_);
			const [T, F] = x.sort((W, j) => {
				if (W.relevance !== j.relevance) return j.relevance - W.relevance;
				if (W.language && j.language) {
					if (Y(W.language).supersetOf === j.language) return 1;
					if (Y(j.language).supersetOf === W.language) return -1;
				}
				return 0;
			}), K = T;
			return K.secondBest = F, K;
		}
		function Mt(n, o, _) {
			const x = o && i[o] || _;
			n.classList.add("hljs"), n.classList.add(`language-${x}`);
		}
		function Ee(n) {
			let o = null;
			const _ = I(n);
			if (l(_)) return;
			if (ue("before:highlightElement", {
				el: n,
				language: _
			}), n.dataset.highlighted) {
				console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", n);
				return;
			}
			if (n.children.length > 0 && (r.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element with unescaped HTML:"), console.warn(n)), r.throwUnescapedHTML)) throw new Nt("One of your code blocks includes unescaped HTML.", n.innerHTML);
			o = n;
			const x = o.textContent, T = _ ? R(x, {
				language: _,
				ignoreIllegals: !0
			}) : be(x);
			n.innerHTML = T.value, n.dataset.highlighted = "yes", Mt(n, _, T.language), n.result = {
				language: T.language,
				re: T.relevance,
				relevance: T.relevance
			}, T.secondBest && (n.secondBest = {
				language: T.secondBest.language,
				relevance: T.secondBest.relevance
			}), ue("after:highlightElement", {
				el: n,
				result: T,
				text: x
			});
		}
		function Ot(n) {
			r = Ie(r, n);
		}
		const vt = () => {
			le(), te("10.6.0", "initHighlighting() deprecated.  Use highlightAll() now.");
		};
		function kt() {
			le(), te("10.6.0", "initHighlightingOnLoad() deprecated.  Use highlightAll() now.");
		}
		let Be = !1;
		function le() {
			function n() {
				le();
			}
			if (document.readyState === "loading") {
				Be || window.addEventListener("DOMContentLoaded", n, !1), Be = !0;
				return;
			}
			document.querySelectorAll(r.cssSelector).forEach(Ee);
		}
		function At(n, o) {
			let _ = null;
			try {
				_ = o(e);
			} catch (x) {
				if (J("Language definition for '{}' could not be registered.".replace("{}", n)), v) J(x);
				else throw x;
				_ = a;
			}
			_.name || (_.name = n), t[n] = _, _.rawDefinition = o.bind(null, e), _.aliases && De(_.aliases, { languageName: n });
		}
		function Rt(n) {
			delete t[n];
			for (const o of Object.keys(i)) i[o] === n && delete i[o];
		}
		function Tt() {
			return Object.keys(t);
		}
		function Y(n) {
			return n = (n || "").toLowerCase(), t[n] || t[i[n]];
		}
		function De(n, { languageName: o }) {
			typeof n == "string" && (n = [n]), n.forEach((_) => {
				i[_.toLowerCase()] = o;
			});
		}
		function Pe(n) {
			const o = Y(n);
			return o && !o.disableAutodetect;
		}
		function It(n) {
			n["before:highlightBlock"] && !n["before:highlightElement"] && (n["before:highlightElement"] = (o) => {
				n["before:highlightBlock"](Object.assign({ block: o.el }, o));
			}), n["after:highlightBlock"] && !n["after:highlightElement"] && (n["after:highlightElement"] = (o) => {
				n["after:highlightBlock"](Object.assign({ block: o.el }, o));
			});
		}
		function Ct(n) {
			It(n), f.push(n);
		}
		function Lt(n) {
			const o = f.indexOf(n);
			o !== -1 && f.splice(o, 1);
		}
		function ue(n, o) {
			const _ = n;
			f.forEach(function(x) {
				x[_] && x[_](o);
			});
		}
		function Bt(n) {
			return te("10.7.0", "highlightBlock will be removed entirely in v12.0"), te("10.7.0", "Please use highlightElement now."), Ee(n);
		}
		Object.assign(e, {
			highlight: R,
			highlightAuto: be,
			highlightAll: le,
			highlightElement: Ee,
			highlightBlock: Bt,
			configure: Ot,
			initHighlighting: vt,
			initHighlightingOnLoad: kt,
			registerLanguage: At,
			unregisterLanguage: Rt,
			listLanguages: Tt,
			getLanguage: Y,
			registerAliases: De,
			autoDetection: Pe,
			inherit: Ie,
			addPlugin: Ct,
			removePlugin: Lt
		}), e.debugMode = function() {
			v = !1;
		}, e.safeMode = function() {
			v = !0;
		}, e.versionString = xt, e.regex = {
			concat: D,
			lookahead: X,
			either: V,
			optional: L,
			anyNumberOfTimes: H
		};
		for (const n in ce) typeof ce[n] == "object" && b(ce[n]);
		return Object.assign(e, ce), e;
	}, ne = Le({});
	ne.newInstance = () => Le({}), S.exports = ne, ne.HighlightJS = ne, ne.default = ne;
})), se = Wt(qt()).default;
function Yt(g) {
	const S = g.regex, b = {}, A = {
		begin: /\$\{/,
		end: /\}/,
		contains: ["self", {
			begin: /:-/,
			contains: [b]
		}]
	};
	Object.assign(b, {
		className: "variable",
		variants: [{ begin: S.concat(/\$[\w\d#@][\w\d_]*/, "(?![\\w\\d])(?![$])") }, A]
	});
	const p = {
		className: "subst",
		begin: /\$\(/,
		end: /\)/,
		contains: [g.BACKSLASH_ESCAPE]
	}, h = g.inherit(g.COMMENT(), {
		match: [/(^|\s)/, /#.*$/],
		scope: { 2: "comment" }
	}), E = {
		begin: /<<-?\s*(?=\w+)/,
		starts: { contains: [g.END_SAME_AS_BEGIN({
			begin: /(\w+)/,
			end: /(\w+)/,
			className: "string"
		})] }
	}, w = {
		className: "string",
		begin: /"/,
		end: /"/,
		contains: [
			g.BACKSLASH_ESCAPE,
			b,
			p
		]
	};
	p.contains.push(w);
	const M = { match: /\\"/ }, m = {
		className: "string",
		begin: /'/,
		end: /'/
	}, O = { match: /\\'/ }, U = {
		begin: /\$?\(\(/,
		end: /\)\)/,
		contains: [
			{
				begin: /\d+#[0-9a-f]+/,
				className: "number"
			},
			g.NUMBER_MODE,
			b
		]
	}, z = g.SHEBANG({
		binary: `(${[
			"fish",
			"bash",
			"zsh",
			"sh",
			"csh",
			"ksh",
			"tcsh",
			"dash",
			"scsh"
		].join("|")})`,
		relevance: 10
	}), $ = {
		className: "function",
		begin: /\w[\w\d_]*\s*\(\s*\)\s*\{/,
		returnBegin: !0,
		contains: [g.inherit(g.TITLE_MODE, { begin: /\w[\w\d_]*/ })],
		relevance: 0
	}, X = [
		"if",
		"then",
		"else",
		"elif",
		"fi",
		"time",
		"for",
		"while",
		"until",
		"in",
		"do",
		"done",
		"case",
		"esac",
		"coproc",
		"function",
		"select"
	], H = ["true", "false"], L = { match: /(\/[a-z._-]+)+/ }, D = [
		"break",
		"cd",
		"continue",
		"eval",
		"exec",
		"exit",
		"export",
		"getopts",
		"hash",
		"pwd",
		"readonly",
		"return",
		"shift",
		"test",
		"times",
		"trap",
		"umask",
		"unset"
	], Z = [
		"alias",
		"bind",
		"builtin",
		"caller",
		"command",
		"declare",
		"echo",
		"enable",
		"help",
		"let",
		"local",
		"logout",
		"mapfile",
		"printf",
		"read",
		"readarray",
		"source",
		"sudo",
		"type",
		"typeset",
		"ulimit",
		"unalias"
	], V = [
		"autoload",
		"bg",
		"bindkey",
		"bye",
		"cap",
		"chdir",
		"clone",
		"comparguments",
		"compcall",
		"compctl",
		"compdescribe",
		"compfiles",
		"compgroups",
		"compquote",
		"comptags",
		"comptry",
		"compvalues",
		"dirs",
		"disable",
		"disown",
		"echotc",
		"echoti",
		"emulate",
		"fc",
		"fg",
		"float",
		"functions",
		"getcap",
		"getln",
		"history",
		"integer",
		"jobs",
		"kill",
		"limit",
		"log",
		"noglob",
		"popd",
		"print",
		"pushd",
		"pushln",
		"rehash",
		"sched",
		"setcap",
		"setopt",
		"stat",
		"suspend",
		"ttyctl",
		"unfunction",
		"unhash",
		"unlimit",
		"unsetopt",
		"vared",
		"wait",
		"whence",
		"where",
		"which",
		"zcompile",
		"zformat",
		"zftp",
		"zle",
		"zmodload",
		"zparseopts",
		"zprof",
		"zpty",
		"zregexparse",
		"zsocket",
		"zstyle",
		"ztcp"
	], ee = [
		"chcon",
		"chgrp",
		"chown",
		"chmod",
		"cp",
		"dd",
		"df",
		"dir",
		"dircolors",
		"ln",
		"ls",
		"mkdir",
		"mkfifo",
		"mknod",
		"mktemp",
		"mv",
		"realpath",
		"rm",
		"rmdir",
		"shred",
		"sync",
		"touch",
		"truncate",
		"vdir",
		"b2sum",
		"base32",
		"base64",
		"cat",
		"cksum",
		"comm",
		"csplit",
		"cut",
		"expand",
		"fmt",
		"fold",
		"head",
		"join",
		"md5sum",
		"nl",
		"numfmt",
		"od",
		"paste",
		"ptx",
		"pr",
		"sha1sum",
		"sha224sum",
		"sha256sum",
		"sha384sum",
		"sha512sum",
		"shuf",
		"sort",
		"split",
		"sum",
		"tac",
		"tail",
		"tr",
		"tsort",
		"unexpand",
		"uniq",
		"wc",
		"arch",
		"basename",
		"chroot",
		"date",
		"dirname",
		"du",
		"echo",
		"env",
		"expr",
		"factor",
		"groups",
		"hostid",
		"id",
		"link",
		"logname",
		"nice",
		"nohup",
		"nproc",
		"pathchk",
		"pinky",
		"printenv",
		"printf",
		"pwd",
		"readlink",
		"runcon",
		"seq",
		"sleep",
		"stat",
		"stdbuf",
		"stty",
		"tee",
		"test",
		"timeout",
		"tty",
		"uname",
		"unlink",
		"uptime",
		"users",
		"who",
		"whoami",
		"yes"
	];
	return {
		name: "Bash",
		aliases: ["sh", "zsh"],
		keywords: {
			$pattern: /\b[a-z][a-z0-9._-]+\b/,
			keyword: X,
			literal: H,
			built_in: [
				...D,
				...Z,
				"set",
				"shopt",
				...V,
				...ee
			]
		},
		contains: [
			z,
			g.SHEBANG(),
			$,
			U,
			h,
			E,
			L,
			w,
			M,
			m,
			O,
			b
		]
	};
}
function Zt(g) {
	const S = g.regex, b = g.COMMENT("//", "$", { contains: [{ begin: /\\\n/ }] }), A = "decltype\\(auto\\)", p = "[a-zA-Z_]\\w*::", h = "(?!struct)(decltype\\(auto\\)|" + S.optional(p) + "[a-zA-Z_]\\w*" + S.optional("<[^<>]+>") + ")", E = {
		className: "type",
		begin: "\\b[a-z\\d_]*_t\\b"
	}, w = {
		className: "string",
		variants: [
			{
				begin: "(u8?|U|L)?\"",
				end: "\"",
				illegal: "\\n",
				contains: [g.BACKSLASH_ESCAPE]
			},
			{
				begin: "(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)",
				end: "'",
				illegal: "."
			},
			g.END_SAME_AS_BEGIN({
				begin: /(?:u8?|U|L)?R"([^()\\ ]{0,16})\(/,
				end: /\)([^()\\ ]{0,16})"/
			})
		]
	}, M = {
		className: "number",
		variants: [{ begin: "[+-]?(?:(?:[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)" }, { begin: "[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)" }],
		relevance: 0
	}, m = {
		className: "meta",
		begin: /#\s*[a-z]+\b/,
		end: /$/,
		keywords: { keyword: "if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include" },
		contains: [
			{
				begin: /\\\n/,
				relevance: 0
			},
			g.inherit(w, { className: "string" }),
			{
				className: "string",
				begin: /<.*?>/
			},
			b,
			g.C_BLOCK_COMMENT_MODE
		]
	}, O = {
		className: "title",
		begin: S.optional(p) + g.IDENT_RE,
		relevance: 0
	}, U = S.optional(p) + g.IDENT_RE + "\\s*\\(", z = [
		"alignas",
		"alignof",
		"and",
		"and_eq",
		"asm",
		"atomic_cancel",
		"atomic_commit",
		"atomic_noexcept",
		"auto",
		"bitand",
		"bitor",
		"break",
		"case",
		"catch",
		"class",
		"co_await",
		"co_return",
		"co_yield",
		"compl",
		"concept",
		"const_cast|10",
		"consteval",
		"constexpr",
		"constinit",
		"continue",
		"decltype",
		"default",
		"delete",
		"do",
		"dynamic_cast|10",
		"else",
		"enum",
		"explicit",
		"export",
		"extern",
		"false",
		"final",
		"for",
		"friend",
		"goto",
		"if",
		"import",
		"inline",
		"module",
		"mutable",
		"namespace",
		"new",
		"noexcept",
		"not",
		"not_eq",
		"nullptr",
		"operator",
		"or",
		"or_eq",
		"override",
		"private",
		"protected",
		"public",
		"reflexpr",
		"register",
		"reinterpret_cast|10",
		"requires",
		"return",
		"sizeof",
		"static_assert",
		"static_cast|10",
		"struct",
		"switch",
		"synchronized",
		"template",
		"this",
		"thread_local",
		"throw",
		"transaction_safe",
		"transaction_safe_dynamic",
		"true",
		"try",
		"typedef",
		"typeid",
		"typename",
		"union",
		"using",
		"virtual",
		"volatile",
		"while",
		"xor",
		"xor_eq"
	], $ = [
		"bool",
		"char",
		"char16_t",
		"char32_t",
		"char8_t",
		"double",
		"float",
		"int",
		"long",
		"short",
		"void",
		"wchar_t",
		"unsigned",
		"signed",
		"const",
		"static"
	], X = [
		"any",
		"auto_ptr",
		"barrier",
		"binary_semaphore",
		"bitset",
		"complex",
		"condition_variable",
		"condition_variable_any",
		"counting_semaphore",
		"deque",
		"false_type",
		"flat_map",
		"flat_set",
		"future",
		"imaginary",
		"initializer_list",
		"istringstream",
		"jthread",
		"latch",
		"lock_guard",
		"multimap",
		"multiset",
		"mutex",
		"optional",
		"ostringstream",
		"packaged_task",
		"pair",
		"promise",
		"priority_queue",
		"queue",
		"recursive_mutex",
		"recursive_timed_mutex",
		"scoped_lock",
		"set",
		"shared_future",
		"shared_lock",
		"shared_mutex",
		"shared_timed_mutex",
		"shared_ptr",
		"stack",
		"string_view",
		"stringstream",
		"timed_mutex",
		"thread",
		"true_type",
		"tuple",
		"unique_lock",
		"unique_ptr",
		"unordered_map",
		"unordered_multimap",
		"unordered_multiset",
		"unordered_set",
		"variant",
		"vector",
		"weak_ptr",
		"wstring",
		"wstring_view"
	], H = [
		"abort",
		"abs",
		"acos",
		"apply",
		"as_const",
		"asin",
		"atan",
		"atan2",
		"calloc",
		"ceil",
		"cerr",
		"cin",
		"clog",
		"cos",
		"cosh",
		"cout",
		"declval",
		"endl",
		"exchange",
		"exit",
		"exp",
		"fabs",
		"floor",
		"fmod",
		"forward",
		"fprintf",
		"fputs",
		"free",
		"frexp",
		"fscanf",
		"future",
		"invoke",
		"isalnum",
		"isalpha",
		"iscntrl",
		"isdigit",
		"isgraph",
		"islower",
		"isprint",
		"ispunct",
		"isspace",
		"isupper",
		"isxdigit",
		"labs",
		"launder",
		"ldexp",
		"log",
		"log10",
		"make_pair",
		"make_shared",
		"make_shared_for_overwrite",
		"make_tuple",
		"make_unique",
		"malloc",
		"memchr",
		"memcmp",
		"memcpy",
		"memset",
		"modf",
		"move",
		"pow",
		"printf",
		"putchar",
		"puts",
		"realloc",
		"scanf",
		"sin",
		"sinh",
		"snprintf",
		"sprintf",
		"sqrt",
		"sscanf",
		"std",
		"stderr",
		"stdin",
		"stdout",
		"strcat",
		"strchr",
		"strcmp",
		"strcpy",
		"strcspn",
		"strlen",
		"strncat",
		"strncmp",
		"strncpy",
		"strpbrk",
		"strrchr",
		"strspn",
		"strstr",
		"swap",
		"tan",
		"tanh",
		"terminate",
		"to_underlying",
		"tolower",
		"toupper",
		"vfprintf",
		"visit",
		"vprintf",
		"vsprintf"
	], L = {
		type: $,
		keyword: z,
		literal: [
			"NULL",
			"false",
			"nullopt",
			"nullptr",
			"true"
		],
		built_in: ["_Pragma"],
		_type_hints: X
	}, D = {
		className: "function.dispatch",
		relevance: 0,
		keywords: { _hint: H },
		begin: S.concat(/\b/, /(?!decltype)/, /(?!if)/, /(?!for)/, /(?!switch)/, /(?!while)/, g.IDENT_RE, S.lookahead(/(<[^<>]+>|)\s*\(/))
	}, Z = [
		D,
		m,
		E,
		b,
		g.C_BLOCK_COMMENT_MODE,
		M,
		w
	], V = {
		variants: [
			{
				begin: /=/,
				end: /;/
			},
			{
				begin: /\(/,
				end: /\)/
			},
			{
				beginKeywords: "new throw return else",
				end: /;/
			}
		],
		keywords: L,
		contains: Z.concat([{
			begin: /\(/,
			end: /\)/,
			keywords: L,
			contains: Z.concat(["self"]),
			relevance: 0
		}]),
		relevance: 0
	}, ee = {
		className: "function",
		begin: "(" + h + "[\\*&\\s]+)+" + U,
		returnBegin: !0,
		end: /[{;=]/,
		excludeEnd: !0,
		keywords: L,
		illegal: /[^\w\s\*&:<>.]/,
		contains: [
			{
				begin: A,
				keywords: L,
				relevance: 0
			},
			{
				begin: U,
				returnBegin: !0,
				contains: [O],
				relevance: 0
			},
			{
				begin: /::/,
				relevance: 0
			},
			{
				begin: /:/,
				endsWithParent: !0,
				contains: [w, M]
			},
			{
				relevance: 0,
				match: /,/
			},
			{
				className: "params",
				begin: /\(/,
				end: /\)/,
				keywords: L,
				relevance: 0,
				contains: [
					b,
					g.C_BLOCK_COMMENT_MODE,
					w,
					M,
					E,
					{
						begin: /\(/,
						end: /\)/,
						keywords: L,
						relevance: 0,
						contains: [
							"self",
							b,
							g.C_BLOCK_COMMENT_MODE,
							w,
							M,
							E
						]
					}
				]
			},
			E,
			b,
			g.C_BLOCK_COMMENT_MODE,
			m
		]
	};
	return {
		name: "C++",
		aliases: [
			"cc",
			"c++",
			"h++",
			"hpp",
			"hh",
			"hxx",
			"cxx"
		],
		keywords: L,
		illegal: "</",
		classNameAliases: { "function.dispatch": "built_in" },
		contains: [].concat(V, ee, D, Z, [
			m,
			{
				begin: "\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)",
				end: ">",
				keywords: L,
				contains: ["self", E]
			},
			{
				begin: g.IDENT_RE + "::",
				keywords: L
			},
			{
				match: [
					/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,
					/\s+/,
					/\w+/
				],
				className: {
					1: "keyword",
					3: "title.class"
				}
			}
		])
	};
}
se.registerLanguage("cpp", Zt);
se.registerLanguage("bash", Yt);
const Fe = {
	c: () => import("./c-DkPAjL1x.js"),
	css: () => import("./css-GTKj1jzX.js"),
	diff: () => import("./diff-Cf1lj8lb.js"),
	dockerfile: () => import("./dockerfile-BHZjqrFT.js"),
	go: () => import("./go-MkmM2Dvs.js"),
	ini: () => import("./ini-B9Tu63wn.js"),
	java: () => import("./java-Ddg1EzrB.js"),
	javascript: () => import("./javascript-ByPz9kE2.js"),
	json: () => import("./json-56wd4ukE.js"),
	nginx: () => import("./nginx-BRoaNm-C.js"),
	powershell: () => import("./powershell-B_4n2cXi.js"),
	python: () => import("./python-CameUbuh.js"),
	rust: () => import("./rust-DLvMFbZK.js"),
	sql: () => import("./sql-F5_apH8e.js"),
	typescript: () => import("./typescript-BCjLqAhh.js"),
	xml: () => import("./xml-C2ld-n9l.js"),
	yaml: () => import("./yaml-D3uUJEZr.js")
}, Ge = {
	"c++": "cpp",
	cc: "cpp",
	hpp: "cpp",
	sh: "bash",
	shell: "bash",
	zsh: "bash",
	shellsession: "bash",
	docker: "dockerfile",
	golang: "go",
	toml: "ini",
	js: "javascript",
	jsx: "javascript",
	jsonc: "json",
	ps1: "powershell",
	py: "python",
	rs: "rust",
	ts: "typescript",
	tsx: "typescript",
	html: "xml",
	vue: "xml",
	yml: "yaml"
};
let Ke = /* @__PURE__ */ new Map();
function Vt(g, S) {
	const b = () => g.split(`
`).map((E) => [{
		type: "text",
		value: E
	}]);
	if (!se.getLanguage(S)) return b();
	const A = se.highlight(g, {
		language: S,
		ignoreIllegals: !0
	});
	if (A.errorRaised) return b();
	const p = [[]];
	function h(E, w = []) {
		if (E.type === "element" || E.type === "root") {
			const M = E.type === "element" ? E.properties.className ?? w : w;
			for (const m of E.children) h(m, M);
		} else if (E.type === "text") {
			const M = E.value.split(`
`);
			for (let m = 0; m < M.length; m++) {
				m && p.push([]);
				const O = M[m];
				O && p[p.length - 1].push(w.length ? P("span", { className: w }, O) : {
					type: "text",
					value: O
				});
			}
		}
	}
	return h(Kt(A.value, { fragment: !0 })), p;
}
function Jt(g, S) {
	const b = /* @__PURE__ */ new Map(), A = /* @__PURE__ */ new Set();
	for (const [, p, h] of g.matchAll(/(?:^|\s)(?:(ins|del|add|rem|mark|collapse)=)?\{(?:["'][^"']*["']:\s*)?([\d,\s-]+)\}/g)) {
		const E = p === "add" ? "ins" : p === "rem" ? "del" : p || "mark";
		for (const w of h.split(",")) {
			const [M, m = M] = w.split("-").map(Number);
			for (let O = Math.max(1, M); O <= Math.min(m, S); O++) E === "collapse" ? A.add(O) : b.set(O, E);
		}
	}
	return {
		marks: b,
		folds: A
	};
}
function We(g, S, b, A) {
	const p = /(?:^|\s)title=(?:"([^"]*)"|'([^']*)'|(\S+))/.exec(b)?.slice(1).find(Boolean), h = Number(/\bstartLineNumber=(\d+)/.exec(b)?.[1] ?? 1), E = S !== "shellsession" && !/\bshowLineNumbers=false\b/.test(b), { marks: w, folds: M } = Jt(b, A.length), m = S === "diff" || /\buseDiffSyntax(?![=]false)\b/.test(b), O = m ? g.split(`
`) : [], U = A.length ? P("code") : P("code.plain", g);
	let z;
	A.forEach((X, H) => {
		const L = w.get(H + 1) ?? (O[H]?.startsWith("+") ? "ins" : O[H]?.startsWith("-") ? "del" : ""), D = P("div.ec-line", { className: L ? ["highlight", L] : [] }, E ? P("div.gutter", P("div.ln", { ariaHidden: "true" }, String(h + H))) : null, P("div.code", { dataDiffSign: m && /^[+-]/.test(O[H]) ? "" : void 0 }, X));
		M.has(H + 1) ? (z || (z = P("details", P("summary", "展开折叠代码")), U.children.push(z)), z.children.push(D)) : (z = void 0, U.children.push(D));
	});
	const $ = S === "cpp" ? "C++" : S;
	return P("div.expressive-code", P("figure.frame", { className: p ? ["has-title"] : [] }, p && P("figcaption.header", P("span.title", p)), P("pre", {
		dataLanguage: $ || void 0,
		className: /\bwrap(?![=]false)\b/.test(b) ? ["wrap"] : [],
		style: `--ln-width:${Math.max(2, String(h + A.length - 1).length)}ch`
	}, U)));
}
async function ln(g) {
	const S = [];
	Ft(g, "element", (p) => {
		if (p.tagName !== "pre" || p.children.length !== 1) return;
		const h = p.children[0];
		if (h.type !== "element" || h.tagName !== "code" || h.children.length !== 1) return;
		const E = h.children[0];
		if (E.type !== "text") return;
		const w = h.properties.className?.find((U) => U.startsWith("language-"))?.slice(9).toLowerCase() ?? "", M = String(h.properties.metastring ?? "").slice(0, 4096), m = w === "diff" ? /\blang=["']?([\w+-]+)/.exec(M)?.[1] ?? w : w, O = Object.hasOwn(Ge, m) ? Ge[m] : m;
		S.push({
			node: p,
			source: E.value.replace(/\n$/, ""),
			lang: w,
			language: O,
			meta: M
		});
	}), await Promise.all([...new Set(S.map((p) => p.language))].map(async (p) => {
		if (!Object.hasOwn(Fe, p) || se.getLanguage(p)) return;
		const h = await Fe[p]().catch(() => null);
		h && se.registerLanguage(p, h.default);
	}));
	const b = /* @__PURE__ */ new Map();
	let A = 131072;
	for (const { node: p, source: h, lang: E, language: w, meta: M } of S) {
		if (h.length > 65536 || h.split(`
`, 4097).length > 4096) {
			Object.assign(p, We(h, E, M, []));
			continue;
		}
		const m = `${w}\0${h}`, O = b.get(m) ?? Ke.get(m) ?? Vt(h, w);
		A >= m.length && b.size < 100 && !b.has(m) && (b.set(m, O), A -= m.length), Object.assign(p, We(h, E, M, O));
	}
	Ke = b;
}
export { ln as highlightPreview };
