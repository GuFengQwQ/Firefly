var I = class {
	__destroy_into_raw() {
		const n = this.__wbg_ptr;
		return this.__wbg_ptr = 0, E.unregister(this), n;
	}
	free() {
		const n = this.__destroy_into_raw();
		e.__wbg_editorsession_free(n, 0);
	}
	codeActions() {
		const n = e.editorsession_codeActions(this.__wbg_ptr);
		if (n[2]) throw f(n[1]);
		return f(n[0]);
	}
	completions(n, _) {
		const r = e.editorsession_completions(this.__wbg_ptr, n, _);
		if (r[2]) throw f(r[1]);
		return f(r[0]);
	}
	definition(n, _) {
		const r = e.editorsession_definition(this.__wbg_ptr, n, _);
		if (r[2]) throw f(r[1]);
		return f(r[0]);
	}
	diagnostics() {
		const n = e.editorsession_diagnostics(this.__wbg_ptr);
		if (n[2]) throw f(n[1]);
		return f(n[0]);
	}
	diagramDetection() {
		const n = e.editorsession_diagramDetection(this.__wbg_ptr);
		if (n[2]) throw f(n[1]);
		return f(n[0]);
	}
	documentSymbols() {
		const n = e.editorsession_documentSymbols(this.__wbg_ptr);
		if (n[2]) throw f(n[1]);
		return f(n[0]);
	}
	hover(n, _) {
		const r = e.editorsession_hover(this.__wbg_ptr, n, _);
		if (r[2]) throw f(r[1]);
		return f(r[0]);
	}
	constructor(n, _, r, t) {
		const o = +_;
		let c, i, l, a, d, b;
		try {
			c = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
		} catch (h) {
			throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), h;
		}
		const s = e.editorsession_new(c, i, o, l, a, d, b);
		if (s[2]) throw f(s[1]);
		return this.__wbg_ptr = s[0], E.register(this, this.__wbg_ptr, this), this;
	}
	prepareRename(n, _) {
		const r = e.editorsession_prepareRename(this.__wbg_ptr, n, _);
		if (r[2]) throw f(r[1]);
		return f(r[0]);
	}
	references(n, _, r) {
		const t = e.editorsession_references(this.__wbg_ptr, n, _, r);
		if (t[2]) throw f(t[1]);
		return f(t[0]);
	}
	rename(n, _, r) {
		const t = +n, o = +_, c = g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = e.editorsession_rename(this.__wbg_ptr, t, o, c, i);
		if (l[2]) throw f(l[1]);
		return f(l[0]);
	}
	searchDocumentSymbols(n) {
		const _ = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), r = w, t = e.editorsession_searchDocumentSymbols(this.__wbg_ptr, _, r);
		if (t[2]) throw f(t[1]);
		return f(t[0]);
	}
	update(n, _) {
		const r = +_, t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = e.editorsession_update(this.__wbg_ptr, t, o, r);
		if (c[1]) throw f(c[0]);
	}
	get uri() {
		let n, _;
		try {
			const r = e.editorsession_uri(this.__wbg_ptr);
			return n = r[0], _ = r[1], m(r[0], r[1]);
		} finally {
			e.__wbindgen_free(n, _, 1);
		}
	}
	get version() {
		return e.editorsession_version(this.__wbg_ptr);
	}
};
Symbol.dispose && (I.prototype[Symbol.dispose] = I.prototype.free);
var z = class {
	__destroy_into_raw() {
		const n = this.__wbg_ptr;
		return this.__wbg_ptr = 0, G.unregister(this), n;
	}
	free() {
		const n = this.__destroy_into_raw();
		e.__wbg_preparedsource_free(n, 0);
	}
	edgeGeometryJsonWithTextMeasurer(n, _) {
		let r, t;
		try {
			var o = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
			const a = e.preparedsource_edgeGeometryJsonWithTextMeasurer(this.__wbg_ptr, o, c, _);
			var i = a[0], l = a[1];
			if (a[3]) throw i = 0, l = 0, f(a[2]);
			return r = i, t = l, m(i, l);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
	edgeGeometryJson(n) {
		let _, r;
		try {
			var t = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w;
			const l = e.preparedsource_edgeGeometryJson(this.__wbg_ptr, t, o);
			var c = l[0], i = l[1];
			if (l[3]) throw c = 0, i = 0, f(l[2]);
			return _ = c, r = i, m(c, i);
		} finally {
			e.__wbindgen_free(_, r, 1);
		}
	}
	layoutJsonWithTextMeasurer(n, _) {
		let r, t;
		try {
			var o = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
			const a = e.preparedsource_layoutJsonWithTextMeasurer(this.__wbg_ptr, o, c, _);
			var i = a[0], l = a[1];
			if (a[3]) throw i = 0, l = 0, f(a[2]);
			return r = i, t = l, m(i, l);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
	layoutJson(n) {
		let _, r;
		try {
			var t = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w;
			const l = e.preparedsource_layoutJson(this.__wbg_ptr, t, o);
			var c = l[0], i = l[1];
			if (l[3]) throw c = 0, i = 0, f(l[2]);
			return _ = c, r = i, m(c, i);
		} finally {
			e.__wbindgen_free(_, r, 1);
		}
	}
	constructor(n, _) {
		let r, t, o, c;
		try {
			r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
		} catch (l) {
			throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
		}
		const i = e.preparedsource_new(r, t, o, c);
		if (i[2]) throw f(i[1]);
		return this.__wbg_ptr = i[0], G.register(this, this.__wbg_ptr, this), this;
	}
	renderSvgResultWithTextMeasurer(n, _) {
		var r = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w;
		const o = e.preparedsource_renderSvgResultWithTextMeasurer(this.__wbg_ptr, r, t, _);
		if (o[2]) throw f(o[1]);
		return f(o[0]);
	}
	renderSvgResult(n) {
		var _ = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), r = w;
		const t = e.preparedsource_renderSvgResult(this.__wbg_ptr, _, r);
		if (t[2]) throw f(t[1]);
		return f(t[0]);
	}
	renderSvgWithTextMeasurer(n, _) {
		let r, t;
		try {
			var o = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
			const a = e.preparedsource_renderSvgWithTextMeasurer(this.__wbg_ptr, o, c, _);
			var i = a[0], l = a[1];
			if (a[3]) throw i = 0, l = 0, f(a[2]);
			return r = i, t = l, m(i, l);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
	renderSvg(n) {
		let _, r;
		try {
			var t = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w;
			const l = e.preparedsource_renderSvg(this.__wbg_ptr, t, o);
			var c = l[0], i = l[1];
			if (l[3]) throw c = 0, i = 0, f(l[2]);
			return _ = c, r = i, m(c, i);
		} finally {
			e.__wbindgen_free(_, r, 1);
		}
	}
};
Symbol.dispose && (z.prototype[Symbol.dispose] = z.prototype.free);
var O = class {
	__destroy_into_raw() {
		const n = this.__wbg_ptr;
		return this.__wbg_ptr = 0, B.unregister(this), n;
	}
	free() {
		const n = this.__destroy_into_raw();
		e.__wbg_rendersession_free(n, 0);
	}
	edgeGeometryJsonWithTextMeasurer(n, _, r) {
		let t, o;
		try {
			let l, a, d, b;
			try {
				l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
			} catch (h) {
				throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
			}
			const s = e.rendersession_edgeGeometryJsonWithTextMeasurer(this.__wbg_ptr, l, a, d, b, r);
			var c = s[0], i = s[1];
			if (s[3]) throw c = 0, i = 0, f(s[2]);
			return t = c, o = i, m(c, i);
		} finally {
			e.__wbindgen_free(t, o, 1);
		}
	}
	edgeGeometryJson(n, _) {
		let r, t;
		try {
			let i, l, a, d;
			try {
				i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
			} catch (s) {
				throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
			}
			const b = e.rendersession_edgeGeometryJson(this.__wbg_ptr, i, l, a, d);
			var o = b[0], c = b[1];
			if (b[3]) throw o = 0, c = 0, f(b[2]);
			return r = o, t = c, m(o, c);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
	layoutJsonWithTextMeasurer(n, _, r) {
		let t, o;
		try {
			let l, a, d, b;
			try {
				l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
			} catch (h) {
				throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
			}
			const s = e.rendersession_layoutJsonWithTextMeasurer(this.__wbg_ptr, l, a, d, b, r);
			var c = s[0], i = s[1];
			if (s[3]) throw c = 0, i = 0, f(s[2]);
			return t = c, o = i, m(c, i);
		} finally {
			e.__wbindgen_free(t, o, 1);
		}
	}
	layoutJson(n, _) {
		let r, t;
		try {
			let i, l, a, d;
			try {
				i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
			} catch (s) {
				throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
			}
			const b = e.rendersession_layoutJson(this.__wbg_ptr, i, l, a, d);
			var o = b[0], c = b[1];
			if (b[3]) throw o = 0, c = 0, f(b[2]);
			return r = o, t = c, m(o, c);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
	constructor(n) {
		var _ = u(n) ? 0 : g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), r = w;
		const t = e.rendersession_new(_, r);
		if (t[2]) throw f(t[1]);
		return this.__wbg_ptr = t[0], B.register(this, this.__wbg_ptr, this), this;
	}
	renderSvgResultWithTextMeasurer(n, _, r) {
		let t, o, c, i;
		try {
			t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w;
		} catch (a) {
			throw c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), a;
		}
		const l = e.rendersession_renderSvgResultWithTextMeasurer(this.__wbg_ptr, t, o, c, i, r);
		if (l[2]) throw f(l[1]);
		return f(l[0]);
	}
	renderSvgResult(n, _) {
		let r, t, o, c;
		try {
			r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
		} catch (l) {
			throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
		}
		const i = e.rendersession_renderSvgResult(this.__wbg_ptr, r, t, o, c);
		if (i[2]) throw f(i[1]);
		return f(i[0]);
	}
	renderSvgWithTextMeasurer(n, _, r) {
		let t, o;
		try {
			let l, a, d, b;
			try {
				l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
			} catch (h) {
				throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
			}
			const s = e.rendersession_renderSvgWithTextMeasurer(this.__wbg_ptr, l, a, d, b, r);
			var c = s[0], i = s[1];
			if (s[3]) throw c = 0, i = 0, f(s[2]);
			return t = c, o = i, m(c, i);
		} finally {
			e.__wbindgen_free(t, o, 1);
		}
	}
	renderSvg(n, _) {
		let r, t;
		try {
			let i, l, a, d;
			try {
				i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
			} catch (s) {
				throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
			}
			const b = e.rendersession_renderSvg(this.__wbg_ptr, i, l, a, d);
			var o = b[0], c = b[1];
			if (b[3]) throw o = 0, c = 0, f(b[2]);
			return r = o, t = c, m(o, c);
		} finally {
			e.__wbindgen_free(r, t, 1);
		}
	}
};
Symbol.dispose && (O.prototype[Symbol.dispose] = O.prototype.free);
function X(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.analysisFacts(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function Y(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.analyze(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function K(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.analyzeDocument(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function Q(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.analyzeDocumentFacts(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function Z(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.analyzeJson(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function j() {
	const n = e.asciiCapabilities();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function ee() {
	const n = e.asciiSupportedDiagrams();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function ne(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.describeThemeSupport(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function re() {
	const n = e.diagramFamilyCapabilities();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function _e(n, _) {
	let r, t;
	try {
		let i, l, a, d;
		try {
			i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
		} catch (s) {
			throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
		}
		const b = e.edgeGeometryJson(i, l, a, d);
		var o = b[0], c = b[1];
		if (b[3]) throw o = 0, c = 0, f(b[2]);
		return r = o, t = c, m(o, c);
	} finally {
		e.__wbindgen_free(r, t, 1);
	}
}
function te(n, _, r) {
	let t, o;
	try {
		let l, a, d, b;
		try {
			l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
		} catch (h) {
			throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
		}
		const s = e.edgeGeometryJsonWithTextMeasurer(l, a, d, b, r);
		var c = s[0], i = s[1];
		if (s[3]) throw c = 0, i = 0, f(s[2]);
		return t = c, o = i, m(c, i);
	} finally {
		e.__wbindgen_free(t, o, 1);
	}
}
function ie(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.editorCodeActions(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function oe() {
	const n = e.editorCompletionTriggerCharacters();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function le(n, _, r, t, o) {
	const c = +_, i = +r;
	let l, a, d, b, s, h;
	try {
		l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w, s = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), h = w;
	} catch (p) {
		throw s && e.__wbindgen_free(s, h * 1, 1), d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), p;
	}
	const y = e.editorCompletions(l, a, c, i, d, b, s, h);
	if (y[2]) throw f(y[1]);
	return f(y[0]);
}
function ce(n, _, r, t, o) {
	const c = +_, i = +r;
	let l, a, d, b, s, h;
	try {
		l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w, s = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), h = w;
	} catch (p) {
		throw s && e.__wbindgen_free(s, h * 1, 1), d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), p;
	}
	const y = e.editorDefinition(l, a, c, i, d, b, s, h);
	if (y[2]) throw f(y[1]);
	return f(y[0]);
}
function ae(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.editorDiagnostics(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function de(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.editorDiagramDetection(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function fe(n, _, r) {
	let t, o, c, i, l, a;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w, l = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w;
	} catch (b) {
		throw l && e.__wbindgen_free(l, a * 1, 1), c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), b;
	}
	const d = e.editorDocumentSymbols(t, o, c, i, l, a);
	if (d[2]) throw f(d[1]);
	return f(d[0]);
}
function we(n, _, r, t, o) {
	const c = +_, i = +r;
	let l, a, d, b, s, h;
	try {
		l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w, s = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), h = w;
	} catch (p) {
		throw s && e.__wbindgen_free(s, h * 1, 1), d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), p;
	}
	const y = e.editorHover(l, a, c, i, d, b, s, h);
	if (y[2]) throw f(y[1]);
	return f(y[0]);
}
function ge(n, _, r, t, o) {
	const c = +_, i = +r;
	let l, a, d, b, s, h;
	try {
		l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w, s = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), h = w;
	} catch (p) {
		throw s && e.__wbindgen_free(s, h * 1, 1), d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), p;
	}
	const y = e.editorPrepareRename(l, a, c, i, d, b, s, h);
	if (y[2]) throw f(y[1]);
	return f(y[0]);
}
function be(n, _, r, t, o, c) {
	const i = +_, l = +r, a = +t;
	let d, b, s, h, y, p;
	try {
		d = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w, s = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), h = w, y = u(c) ? 0 : g(c, e.__wbindgen_malloc, e.__wbindgen_realloc), p = w;
	} catch (x) {
		throw y && e.__wbindgen_free(y, p * 1, 1), s && e.__wbindgen_free(s, h * 1, 1), d && e.__wbindgen_free(d, b * 1, 1), x;
	}
	const S = e.editorReferences(d, b, i, l, a, s, h, y, p);
	if (S[2]) throw f(S[1]);
	return f(S[0]);
}
function se(n, _, r, t, o, c) {
	const i = +_, l = +r;
	let a, d, b, s, h, y, p, S;
	try {
		a = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w, b = g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), s = w, h = u(o) ? 0 : g(o, e.__wbindgen_malloc, e.__wbindgen_realloc), y = w, p = u(c) ? 0 : g(c, e.__wbindgen_malloc, e.__wbindgen_realloc), S = w;
	} catch (L) {
		throw p && e.__wbindgen_free(p, S * 1, 1), h && e.__wbindgen_free(h, y * 1, 1), b && e.__wbindgen_free(b, s * 1, 1), a && e.__wbindgen_free(a, d * 1, 1), L;
	}
	const x = e.editorRename(a, d, i, l, b, s, h, y, p, S);
	if (x[2]) throw f(x[1]);
	return f(x[0]);
}
function ue(n, _, r, t) {
	let o, c, i, l, a, d, b, s;
	try {
		o = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w, i = g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(r) ? 0 : g(r, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w, b = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), s = w;
	} catch (y) {
		throw b && e.__wbindgen_free(b, s * 1, 1), a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), o && e.__wbindgen_free(o, c * 1, 1), y;
	}
	const h = e.editorSearchDocumentSymbols(o, c, i, l, a, d, b, s);
	if (h[2]) throw f(h[1]);
	return f(h[0]);
}
function he(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.exportThemePreset(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function ye(n, _) {
	let r, t;
	try {
		let i, l, a, d;
		try {
			i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
		} catch (s) {
			throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
		}
		const b = e.layoutJson(i, l, a, d);
		var o = b[0], c = b[1];
		if (b[3]) throw o = 0, c = 0, f(b[2]);
		return r = o, t = c, m(o, c);
	} finally {
		e.__wbindgen_free(r, t, 1);
	}
}
function me(n, _, r) {
	let t, o;
	try {
		let l, a, d, b;
		try {
			l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
		} catch (h) {
			throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
		}
		const s = e.layoutJsonWithTextMeasurer(l, a, d, b, r);
		var c = s[0], i = s[1];
		if (s[3]) throw c = 0, i = 0, f(s[2]);
		return t = c, o = i, m(c, i);
	} finally {
		e.__wbindgen_free(t, o, 1);
	}
}
function pe() {
	const n = e.lintRuleCatalog();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function ve(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.materializeTheme(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function Se() {
	let n, _;
	try {
		const r = e.packageVersion();
		return n = r[0], _ = r[1], m(r[0], r[1]);
	} finally {
		e.__wbindgen_free(n, _, 1);
	}
}
function Te(n, _) {
	let r, t;
	try {
		let i, l, a, d;
		try {
			i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
		} catch (s) {
			throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
		}
		const b = e.parseJson(i, l, a, d);
		var o = b[0], c = b[1];
		if (b[3]) throw o = 0, c = 0, f(b[2]);
		return r = o, t = c, m(o, c);
	} finally {
		e.__wbindgen_free(r, t, 1);
	}
}
function xe(n, _) {
	let r, t;
	try {
		let i, l, a, d;
		try {
			i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
		} catch (s) {
			throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
		}
		const b = e.renderAscii(i, l, a, d);
		var o = b[0], c = b[1];
		if (b[3]) throw o = 0, c = 0, f(b[2]);
		return r = o, t = c, m(o, c);
	} finally {
		e.__wbindgen_free(r, t, 1);
	}
}
function Re(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.renderAsciiResult(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function We(n, _) {
	let r, t;
	try {
		let i, l, a, d;
		try {
			i = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), l = w, a = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), d = w;
		} catch (s) {
			throw a && e.__wbindgen_free(a, d * 1, 1), i && e.__wbindgen_free(i, l * 1, 1), s;
		}
		const b = e.renderSvg(i, l, a, d);
		var o = b[0], c = b[1];
		if (b[3]) throw o = 0, c = 0, f(b[2]);
		return r = o, t = c, m(o, c);
	} finally {
		e.__wbindgen_free(r, t, 1);
	}
}
function Ae(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.renderSvgResult(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function Me(n, _, r) {
	let t, o, c, i;
	try {
		t = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), o = w, c = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), i = w;
	} catch (a) {
		throw c && e.__wbindgen_free(c, i * 1, 1), t && e.__wbindgen_free(t, o * 1, 1), a;
	}
	const l = e.renderSvgResultWithTextMeasurer(t, o, c, i, r);
	if (l[2]) throw f(l[1]);
	return f(l[0]);
}
function De(n, _, r) {
	let t, o;
	try {
		let l, a, d, b;
		try {
			l = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), a = w, d = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), b = w;
		} catch (h) {
			throw d && e.__wbindgen_free(d, b * 1, 1), l && e.__wbindgen_free(l, a * 1, 1), h;
		}
		const s = e.renderSvgWithTextMeasurer(l, a, d, b, r);
		var c = s[0], i = s[1];
		if (s[3]) throw c = 0, i = 0, f(s[2]);
		return t = c, o = i, m(c, i);
	} finally {
		e.__wbindgen_free(t, o, 1);
	}
}
function Je() {
	const n = e.runtimeCatalog();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function Ce() {
	e.start();
}
function Fe() {
	const n = e.supportedDiagrams();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function Ie() {
	const n = e.supportedThemes();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function ze(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.svgPlanJson(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function Oe() {
	const n = e.themeCatalog();
	if (n[2]) throw f(n[1]);
	return f(n[0]);
}
function Ee() {
	return e.transportApiVersion() >>> 0;
}
function Ge(n, _) {
	let r, t, o, c;
	try {
		r = g(n, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w, o = u(_) ? 0 : g(_, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
	} catch (l) {
		throw o && e.__wbindgen_free(o, c * 1, 1), r && e.__wbindgen_free(r, t * 1, 1), l;
	}
	const i = e.validate(r, t, o, c);
	if (i[2]) throw f(i[1]);
	return f(i[0]);
}
function P() {
	return {
		__proto__: null,
		"./merman_wasm_bg.js": {
			__proto__: null,
			__wbg_Error_208446807d0d1e30: function(n, _) {
				return Error(m(n, _));
			},
			__wbg_Number_ff192a72a0dcdf6d: function(n) {
				return Number(n);
			},
			__wbg_String_8564e559799eccda: function(n, _) {
				const r = g(String(_), e.__wbindgen_malloc, e.__wbindgen_realloc), t = w;
				v().setInt32((n >>> 0) + 4, t, !0), v().setInt32(n >>> 0, r, !0);
			},
			__wbg___wbindgen_bigint_get_as_i64_11da4b52cd0aedef: function(n, _) {
				const r = _, t = typeof r == "bigint" ? r : void 0;
				v().setBigInt64((n >>> 0) + 8, u(t) ? BigInt(0) : t, !0), v().setInt32(n >>> 0, !u(t), !0);
			},
			__wbg___wbindgen_boolean_get_4f1baf9a00be3c74: function(n) {
				const _ = n, r = typeof _ == "boolean" ? _ : void 0;
				return u(r) ? 0xffffff : r ? 1 : 0;
			},
			__wbg___wbindgen_debug_string_f249a2a76caa9a55: function(n, _) {
				const r = g(U(_), e.__wbindgen_malloc, e.__wbindgen_realloc), t = w;
				v().setInt32((n >>> 0) + 4, t, !0), v().setInt32(n >>> 0, r, !0);
			},
			__wbg___wbindgen_in_3f58a9d3b3a7eed2: function(n, _) {
				return n in _;
			},
			__wbg___wbindgen_is_bigint_5fa10641e039d3ef: function(n) {
				return typeof n == "bigint";
			},
			__wbg___wbindgen_is_null_c22311b1cc228e3a: function(n) {
				return n === null;
			},
			__wbg___wbindgen_is_object_8b968c3ab8e96595: function(n) {
				const _ = n;
				return typeof _ == "object" && _ !== null;
			},
			__wbg___wbindgen_is_string_fc456fee5d3317de: function(n) {
				return typeof n == "string";
			},
			__wbg___wbindgen_is_undefined_be5b34249ff1fc15: function(n) {
				return n === void 0;
			},
			__wbg___wbindgen_jsval_eq_38d7bfbe4cc84039: function(n, _) {
				return n === _;
			},
			__wbg___wbindgen_jsval_loose_eq_b2f214e2e4b30e36: function(n, _) {
				return n == _;
			},
			__wbg___wbindgen_number_get_934b640d0889af78: function(n, _) {
				const r = _, t = typeof r == "number" ? r : void 0;
				v().setFloat64((n >>> 0) + 8, u(t) ? 0 : t, !0), v().setInt32(n >>> 0, !u(t), !0);
			},
			__wbg___wbindgen_string_get_7ce8eee7fd327545: function(n, _) {
				const r = _, t = typeof r == "string" ? r : void 0;
				var o = u(t) ? 0 : g(t, e.__wbindgen_malloc, e.__wbindgen_realloc), c = w;
				v().setInt32((n >>> 0) + 4, c, !0), v().setInt32(n >>> 0, o, !0);
			},
			__wbg___wbindgen_throw_4c88d8bf264fd984: function(n, _) {
				throw new Error(m(n, _));
			},
			__wbg_call_a410eb4b59ed5965: function() {
				return C(function(n, _, r) {
					return n.call(_, r);
				}, arguments);
			},
			__wbg_error_757e9472f8410341: function(n, _) {
				let r, t;
				try {
					r = n, t = _, console.error(m(n, _));
				} finally {
					e.__wbindgen_free(r, t, 1);
				}
			},
			__wbg_fromCodePoint_84793ae8d520c4b9: function() {
				return C(function(n) {
					return String.fromCodePoint(n >>> 0);
				}, arguments);
			},
			__wbg_get_2080c49015e35254: function() {
				return C(function(n, _) {
					return Reflect.get(n, _);
				}, arguments);
			},
			__wbg_get_with_ref_key_fc601247060b7204: function(n, _) {
				return n[_];
			},
			__wbg_instanceof_ArrayBuffer_12cdaa4161423e6b: function(n) {
				let _;
				try {
					_ = n instanceof ArrayBuffer;
				} catch {
					_ = !1;
				}
				return _;
			},
			__wbg_instanceof_Uint8Array_d7aeb0dcb3108fea: function(n) {
				let _;
				try {
					_ = n instanceof Uint8Array;
				} catch {
					_ = !1;
				}
				return _;
			},
			__wbg_isSafeInteger_1a35ba4d31e71d38: function(n) {
				return Number.isSafeInteger(n);
			},
			__wbg_length_186163212ffe79c3: function(n) {
				return n.length;
			},
			__wbg_new_13de428334042d26: function(n) {
				return new Uint8Array(n);
			},
			__wbg_new_37eb45aaf5eeb820: function() {
				return new Array();
			},
			__wbg_new_7075786089b89c5e: function() {
				return /* @__PURE__ */ new Map();
			},
			__wbg_new_bb74001155cb8ca8: function() {
				return /* @__PURE__ */ new Error();
			},
			__wbg_new_cd4348290afae586: function() {
				return /* @__PURE__ */ new Object();
			},
			__wbg_now_e7c6795a7f81e10f: function(n) {
				return n.now();
			},
			__wbg_performance_7e4e4494fdc9d07a: function(n) {
				return n.performance;
			},
			__wbg_prototypesetcall_13162965d1fe7aa3: function(n, _, r) {
				Uint8Array.prototype.set.call(N(n, _), r);
			},
			__wbg_set_8282f7e0d2d01336: function(n, _, r) {
				return n.set(_, r);
			},
			__wbg_set_d2d33b52458e984a: function(n, _, r) {
				n[_ >>> 0] = r;
			},
			__wbg_set_e4b9a833d288759a: function(n, _, r) {
				n[_] = r;
			},
			__wbg_stack_575c4e0918581b9c: function(n, _) {
				const r = g(_.stack, e.__wbindgen_malloc, e.__wbindgen_realloc), t = w;
				v().setInt32((n >>> 0) + 4, t, !0), v().setInt32(n >>> 0, r, !0);
			},
			__wbg_static_accessor_GLOBAL_THIS_003ee833af9699fc: function() {
				const n = typeof globalThis > "u" ? void 0 : globalThis;
				return u(n) ? 0 : W(n);
			},
			__wbg_static_accessor_GLOBAL_e4293fb22cbe77da: function() {
				const n = typeof global > "u" ? void 0 : global;
				return u(n) ? 0 : W(n);
			},
			__wbg_static_accessor_SELF_53bb20457401453d: function() {
				const n = typeof self > "u" ? void 0 : self;
				return u(n) ? 0 : W(n);
			},
			__wbg_static_accessor_WINDOW_b5e0810bfecb7feb: function() {
				const n = typeof window > "u" ? void 0 : window;
				return u(n) ? 0 : W(n);
			},
			__wbindgen_generic_0000000000000001: function(n) {
				return n;
			},
			__wbindgen_generic_0000000000000002: function(n) {
				return n;
			},
			__wbindgen_generic_0000000000000003: function(n, _) {
				return m(n, _);
			},
			__wbindgen_generic_0000000000000004: function(n) {
				return BigInt.asUintN(64, n);
			},
			__wbindgen_init_externref_table: function() {
				const n = e.__wbindgen_externrefs;
				n.set(0, void 0), n.set(1024, void 0), n.set(1025, null), n.set(1026, !0), n.set(1027, !1);
			}
		}
	};
}
const E = typeof FinalizationRegistry > "u" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((n) => e.__wbg_editorsession_free(n, 1)), G = typeof FinalizationRegistry > "u" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((n) => e.__wbg_preparedsource_free(n, 1)), B = typeof FinalizationRegistry > "u" ? {
	register: () => {},
	unregister: () => {}
} : new FinalizationRegistry((n) => e.__wbg_rendersession_free(n, 1));
function W(n) {
	const _ = e.__externref_table_alloc();
	return e.__wbindgen_externrefs.set(_, n), _;
}
function U(n) {
	switch (typeof n) {
		case "number":
		case "boolean":
		case "undefined": return `${n}`;
		case "string": return JSON.stringify(n);
		case "bigint": return `${n}n`;
		case "symbol": return n.description !== void 0 ? `Symbol(${n.description})` : "Symbol";
		case "function": return typeof n.name == "string" && n.name !== "" ? `Function(${n.name})` : "Function";
		case "object": {
			if (n === null) return "null";
			if (Array.isArray(n)) return "[" + Array.from(n, U).join(", ") + "]";
			if (n instanceof Error) return `${n.name}: ${n.message}
${n.stack}`;
			const _ = toString.call(n), r = /\[object ([^\]]+)\]/.exec(_)?.[1];
			if (r === void 0) return _;
			if (r === "Object") try {
				return "Object(" + JSON.stringify(n) + ")";
			} catch {
				return "Object";
			}
			return r;
		}
	}
}
function N(n, _) {
	return n = n >>> 0, M().subarray(n / 1, n / 1 + _);
}
let T = null;
function v() {
	return (T === null || T.buffer.detached === !0 || T.buffer.detached === void 0 && T.buffer !== e.memory.buffer) && (T = new DataView(e.memory.buffer)), T;
}
function m(n, _) {
	return n = n >>> 0, V(M().subarray(n, n + _));
}
let A = null;
function M() {
	return (A === null || A.byteLength === 0) && (A = new Uint8Array(e.memory.buffer)), A;
}
function C(n, _) {
	try {
		return n.apply(this, _);
	} catch (r) {
		const t = W(r);
		e.__wbindgen_exn_store(t);
	}
}
function u(n) {
	return n == null;
}
function g(n, _, r) {
	if (r === void 0) {
		const l = D.encode(n), a = _(l.length, 1) >>> 0;
		return M().subarray(a, a + l.length).set(l), w = l.length, a;
	}
	let t = n.length, o = _(t, 1) >>> 0;
	const c = M();
	let i = 0;
	for (; i < t; i++) {
		const l = n.charCodeAt(i);
		if (l > 127) break;
		c[o + i] = l;
	}
	if (i !== t) {
		i !== 0 && (n = n.slice(i)), o = r(o, t, t = i + n.length * 3, 1) >>> 0;
		const l = M().subarray(o + i, o + t), a = D.encodeInto(n, l);
		i += a.written, o = r(o, t, i, 1) >>> 0;
	}
	return w = i, o;
}
function f(n) {
	const _ = e.__wbindgen_externrefs.get(n);
	return e.__externref_table_dealloc(n), _;
}
let J = new TextDecoder("utf-8", { ignoreBOM: !0 });
J.decode();
const $ = 0x7ff00000;
let F = 0;
function V(n) {
	return F += n.length, F >= $ && (J = new TextDecoder("utf-8", { ignoreBOM: !0 }), J.decode(), F = n.length), J.decode(n);
}
const D = new TextEncoder();
"encodeInto" in D || (D.encodeInto = function(n, _) {
	const r = D.encode(n);
	return _.set(r), {
		read: n.length,
		written: r.length
	};
});
let w = 0, e;
function k(n, _) {
	return e = n.exports, T = null, A = null, e.__wbindgen_start(), e;
}
async function q(n, _) {
	if (typeof Response == "function" && n instanceof Response) {
		if (!n.ok) throw new Error(`failed to fetch Wasm: ${n.status} ${n.statusText} fetching '${n.url}'`);
		if (typeof WebAssembly.instantiateStreaming == "function") try {
			return await WebAssembly.instantiateStreaming(n, _);
		} catch (o) {
			if (r(n.type) && n.headers.get("Content-Type") !== "application/wasm") console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", o);
			else throw o;
		}
		const t = await n.arrayBuffer();
		return await WebAssembly.instantiate(t, _);
	} else {
		const t = await WebAssembly.instantiate(n, _);
		return t instanceof WebAssembly.Instance ? {
			instance: t,
			module: n
		} : t;
	}
	function r(t) {
		switch (t) {
			case "basic":
			case "cors":
			case "default": return !0;
		}
		return !1;
	}
}
function Be(n) {
	if (e !== void 0) return e;
	n !== void 0 && (Object.getPrototypeOf(n) === Object.prototype ? {module: n} = n : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
	const _ = P();
	return n instanceof WebAssembly.Module || (n = new WebAssembly.Module(n)), k(new WebAssembly.Instance(n, _), n);
}
let R;
async function Pe(n) {
	return e !== void 0 ? e : (R === void 0 && (R = H(n), R.catch(() => {
		R = void 0;
	})), R);
}
async function H(n) {
	n !== void 0 && (Object.getPrototypeOf(n) === Object.prototype ? {module_or_path: n} = n : console.warn("using deprecated parameters for the initialization function; pass a single object instead"));
	const _ = P();
	(typeof n == "string" || typeof Request == "function" && n instanceof Request || typeof URL == "function" && n instanceof URL) && (n = fetch(n));
	const { instance: r, module: t } = await q(await n, _);
	return k(r, t);
}
export { I as EditorSession, z as PreparedSource, O as RenderSession, X as analysisFacts, Y as analyze, K as analyzeDocument, Q as analyzeDocumentFacts, Z as analyzeJson, j as asciiCapabilities, ee as asciiSupportedDiagrams, Pe as default, ne as describeThemeSupport, re as diagramFamilyCapabilities, _e as edgeGeometryJson, te as edgeGeometryJsonWithTextMeasurer, ie as editorCodeActions, oe as editorCompletionTriggerCharacters, le as editorCompletions, ce as editorDefinition, ae as editorDiagnostics, de as editorDiagramDetection, fe as editorDocumentSymbols, we as editorHover, ge as editorPrepareRename, be as editorReferences, se as editorRename, ue as editorSearchDocumentSymbols, he as exportThemePreset, Be as initSync, ye as layoutJson, me as layoutJsonWithTextMeasurer, pe as lintRuleCatalog, ve as materializeTheme, Se as packageVersion, Te as parseJson, xe as renderAscii, Re as renderAsciiResult, We as renderSvg, Ae as renderSvgResult, Me as renderSvgResultWithTextMeasurer, De as renderSvgWithTextMeasurer, Je as runtimeCatalog, Ce as start, Fe as supportedDiagrams, Ie as supportedThemes, ze as svgPlanJson, Oe as themeCatalog, Ee as transportApiVersion, Ge as validate };
