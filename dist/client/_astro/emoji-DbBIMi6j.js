import { c as x0, l as j0, o as m, s as q0, u as j } from "./editor-worker-BEH-qgbU.js";
var M0 = m(((s, i) => {
	Object.defineProperty(s, "__esModule", { value: !0 });
	const l = [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array",
		"BigInt64Array",
		"BigUint64Array"
	];
	function _(a) {
		return l.includes(a);
	}
	const n = [
		"Function",
		"Generator",
		"AsyncGenerator",
		"GeneratorFunction",
		"AsyncGeneratorFunction",
		"AsyncFunction",
		"Observable",
		"Array",
		"Buffer",
		"Blob",
		"Object",
		"RegExp",
		"Date",
		"Error",
		"Map",
		"Set",
		"WeakMap",
		"WeakSet",
		"ArrayBuffer",
		"SharedArrayBuffer",
		"DataView",
		"Promise",
		"URL",
		"FormData",
		"URLSearchParams",
		"HTMLElement",
		...l
	];
	function f(a) {
		return n.includes(a);
	}
	const x = [
		"null",
		"undefined",
		"string",
		"number",
		"bigint",
		"boolean",
		"symbol"
	];
	function h(a) {
		return x.includes(a);
	}
	function y(a) {
		return (t) => typeof t === a;
	}
	const { toString: u } = Object.prototype, d = (a) => {
		const t = u.call(a).slice(8, -1);
		if (/HTML\w+Element/.test(t) && e.domElement(a)) return "HTMLElement";
		if (f(t)) return t;
	}, o = (a) => (t) => d(t) === a;
	function e(a) {
		if (a === null) return "null";
		switch (typeof a) {
			case "undefined": return "undefined";
			case "string": return "string";
			case "number": return "number";
			case "boolean": return "boolean";
			case "function": return "Function";
			case "bigint": return "bigint";
			case "symbol": return "symbol";
		}
		if (e.observable(a)) return "Observable";
		if (e.array(a)) return "Array";
		if (e.buffer(a)) return "Buffer";
		const t = d(a);
		if (t) return t;
		if (a instanceof String || a instanceof Boolean || a instanceof Number) throw new TypeError("Please don't use object wrappers for primitive types");
		return "Object";
	}
	e.undefined = y("undefined"), e.string = y("string");
	const q = y("number");
	e.number = (a) => q(a) && !e.nan(a), e.bigint = y("bigint"), e.function_ = y("function"), e.null_ = (a) => a === null, e.class_ = (a) => e.function_(a) && a.toString().startsWith("class "), e.boolean = (a) => a === !0 || a === !1, e.symbol = y("symbol"), e.numericString = (a) => e.string(a) && !e.emptyStringOrWhitespace(a) && !Number.isNaN(Number(a)), e.array = (a, t) => Array.isArray(a) ? e.function_(t) ? a.every(t) : !0 : !1, e.buffer = (a) => {
		var t, c, k, p;
		return (p = (k = (c = (t = a) === null || t === void 0 ? void 0 : t.constructor) === null || c === void 0 ? void 0 : c.isBuffer) === null || k === void 0 ? void 0 : k.call(c, a)) !== null && p !== void 0 ? p : !1;
	}, e.blob = (a) => o("Blob")(a), e.nullOrUndefined = (a) => e.null_(a) || e.undefined(a), e.object = (a) => !e.null_(a) && (typeof a == "object" || e.function_(a)), e.iterable = (a) => {
		var t;
		return e.function_((t = a) === null || t === void 0 ? void 0 : t[Symbol.iterator]);
	}, e.asyncIterable = (a) => {
		var t;
		return e.function_((t = a) === null || t === void 0 ? void 0 : t[Symbol.asyncIterator]);
	}, e.generator = (a) => {
		var t, c;
		return e.iterable(a) && e.function_((t = a) === null || t === void 0 ? void 0 : t.next) && e.function_((c = a) === null || c === void 0 ? void 0 : c.throw);
	}, e.asyncGenerator = (a) => e.asyncIterable(a) && e.function_(a.next) && e.function_(a.throw), e.nativePromise = (a) => o("Promise")(a);
	const A = (a) => {
		var t, c;
		return e.function_((t = a) === null || t === void 0 ? void 0 : t.then) && e.function_((c = a) === null || c === void 0 ? void 0 : c.catch);
	};
	e.promise = (a) => e.nativePromise(a) || A(a), e.generatorFunction = o("GeneratorFunction"), e.asyncGeneratorFunction = (a) => d(a) === "AsyncGeneratorFunction", e.asyncFunction = (a) => d(a) === "AsyncFunction", e.boundFunction = (a) => e.function_(a) && !a.hasOwnProperty("prototype"), e.regExp = o("RegExp"), e.date = o("Date"), e.error = o("Error"), e.map = (a) => o("Map")(a), e.set = (a) => o("Set")(a), e.weakMap = (a) => o("WeakMap")(a), e.weakSet = (a) => o("WeakSet")(a), e.int8Array = o("Int8Array"), e.uint8Array = o("Uint8Array"), e.uint8ClampedArray = o("Uint8ClampedArray"), e.int16Array = o("Int16Array"), e.uint16Array = o("Uint16Array"), e.int32Array = o("Int32Array"), e.uint32Array = o("Uint32Array"), e.float32Array = o("Float32Array"), e.float64Array = o("Float64Array"), e.bigInt64Array = o("BigInt64Array"), e.bigUint64Array = o("BigUint64Array"), e.arrayBuffer = o("ArrayBuffer"), e.sharedArrayBuffer = o("SharedArrayBuffer"), e.dataView = o("DataView"), e.enumCase = (a, t) => Object.values(t).includes(a), e.directInstanceOf = (a, t) => Object.getPrototypeOf(a) === t.prototype, e.urlInstance = (a) => o("URL")(a), e.urlString = (a) => {
		if (!e.string(a)) return !1;
		try {
			return new URL(a), !0;
		} catch {
			return !1;
		}
	}, e.truthy = (a) => !!a, e.falsy = (a) => !a, e.nan = (a) => Number.isNaN(a), e.primitive = (a) => e.null_(a) || h(typeof a), e.integer = (a) => Number.isInteger(a), e.safeInteger = (a) => Number.isSafeInteger(a), e.plainObject = (a) => {
		if (u.call(a) !== "[object Object]") return !1;
		const t = Object.getPrototypeOf(a);
		return t === null || t === Object.getPrototypeOf({});
	}, e.typedArray = (a) => _(d(a));
	const S = (a) => e.safeInteger(a) && a >= 0;
	e.arrayLike = (a) => !e.nullOrUndefined(a) && !e.function_(a) && S(a.length), e.inRange = (a, t) => {
		if (e.number(t)) return a >= Math.min(0, t) && a <= Math.max(t, 0);
		if (e.array(t) && t.length === 2) return a >= Math.min(...t) && a <= Math.max(...t);
		throw new TypeError(`Invalid range: ${JSON.stringify(t)}`);
	};
	const w = 1, b = [
		"innerHTML",
		"ownerDocument",
		"style",
		"attributes",
		"nodeValue"
	];
	e.domElement = (a) => e.object(a) && a.nodeType === w && e.string(a.nodeName) && !e.plainObject(a) && b.every((t) => t in a), e.observable = (a) => {
		var t, c, k, p;
		return a ? a === ((c = (t = a)[Symbol.observable]) === null || c === void 0 ? void 0 : c.call(t)) || a === ((p = (k = a)["@@observable"]) === null || p === void 0 ? void 0 : p.call(k)) : !1;
	}, e.nodeStream = (a) => e.object(a) && e.function_(a.pipe) && !e.observable(a), e.infinite = (a) => a === 1 / 0 || a === -1 / 0;
	const z = (a) => (t) => e.integer(t) && Math.abs(t % 2) === a;
	e.evenInteger = z(0), e.oddInteger = z(1), e.emptyArray = (a) => e.array(a) && a.length === 0, e.nonEmptyArray = (a) => e.array(a) && a.length > 0, e.emptyString = (a) => e.string(a) && a.length === 0;
	const O = (a) => e.string(a) && !/\S/.test(a);
	e.emptyStringOrWhitespace = (a) => e.emptyString(a) || O(a), e.nonEmptyString = (a) => e.string(a) && a.length > 0, e.nonEmptyStringAndNotWhitespace = (a) => e.string(a) && !e.emptyStringOrWhitespace(a), e.emptyObject = (a) => e.object(a) && !e.map(a) && !e.set(a) && Object.keys(a).length === 0, e.nonEmptyObject = (a) => e.object(a) && !e.map(a) && !e.set(a) && Object.keys(a).length > 0, e.emptySet = (a) => e.set(a) && a.size === 0, e.nonEmptySet = (a) => e.set(a) && a.size > 0, e.emptyMap = (a) => e.map(a) && a.size === 0, e.nonEmptyMap = (a) => e.map(a) && a.size > 0, e.propertyKey = (a) => e.any([
		e.string,
		e.number,
		e.symbol
	], a), e.formData = (a) => o("FormData")(a), e.urlSearchParams = (a) => o("URLSearchParams")(a);
	const v = (a, t, c) => {
		if (!e.function_(t)) throw new TypeError(`Invalid predicate: ${JSON.stringify(t)}`);
		if (c.length === 0) throw new TypeError("Invalid number of values");
		return a.call(c, t);
	};
	e.any = (a, ...t) => (e.array(a) ? a : [a]).some((c) => v(Array.prototype.some, c, t)), e.all = (a, ...t) => v(Array.prototype.every, a, t);
	const r = (a, t, c, k = {}) => {
		if (!a) {
			const { multipleValues: p } = k, I0 = p ? `received values of types ${[...new Set(c.map((F0) => `\`${e(F0)}\``))].join(", ")}` : `received value of type \`${e(c)}\``;
			throw new TypeError(`Expected value which is \`${t}\`, ${I0}.`);
		}
	};
	s.assert = {
		undefined: (a) => r(e.undefined(a), "undefined", a),
		string: (a) => r(e.string(a), "string", a),
		number: (a) => r(e.number(a), "number", a),
		bigint: (a) => r(e.bigint(a), "bigint", a),
		function_: (a) => r(e.function_(a), "Function", a),
		null_: (a) => r(e.null_(a), "null", a),
		class_: (a) => r(e.class_(a), "Class", a),
		boolean: (a) => r(e.boolean(a), "boolean", a),
		symbol: (a) => r(e.symbol(a), "symbol", a),
		numericString: (a) => r(e.numericString(a), "string with a number", a),
		array: (a, t) => {
			r(e.array(a), "Array", a), t && a.forEach(t);
		},
		buffer: (a) => r(e.buffer(a), "Buffer", a),
		blob: (a) => r(e.blob(a), "Blob", a),
		nullOrUndefined: (a) => r(e.nullOrUndefined(a), "null or undefined", a),
		object: (a) => r(e.object(a), "Object", a),
		iterable: (a) => r(e.iterable(a), "Iterable", a),
		asyncIterable: (a) => r(e.asyncIterable(a), "AsyncIterable", a),
		generator: (a) => r(e.generator(a), "Generator", a),
		asyncGenerator: (a) => r(e.asyncGenerator(a), "AsyncGenerator", a),
		nativePromise: (a) => r(e.nativePromise(a), "native Promise", a),
		promise: (a) => r(e.promise(a), "Promise", a),
		generatorFunction: (a) => r(e.generatorFunction(a), "GeneratorFunction", a),
		asyncGeneratorFunction: (a) => r(e.asyncGeneratorFunction(a), "AsyncGeneratorFunction", a),
		asyncFunction: (a) => r(e.asyncFunction(a), "AsyncFunction", a),
		boundFunction: (a) => r(e.boundFunction(a), "Function", a),
		regExp: (a) => r(e.regExp(a), "RegExp", a),
		date: (a) => r(e.date(a), "Date", a),
		error: (a) => r(e.error(a), "Error", a),
		map: (a) => r(e.map(a), "Map", a),
		set: (a) => r(e.set(a), "Set", a),
		weakMap: (a) => r(e.weakMap(a), "WeakMap", a),
		weakSet: (a) => r(e.weakSet(a), "WeakSet", a),
		int8Array: (a) => r(e.int8Array(a), "Int8Array", a),
		uint8Array: (a) => r(e.uint8Array(a), "Uint8Array", a),
		uint8ClampedArray: (a) => r(e.uint8ClampedArray(a), "Uint8ClampedArray", a),
		int16Array: (a) => r(e.int16Array(a), "Int16Array", a),
		uint16Array: (a) => r(e.uint16Array(a), "Uint16Array", a),
		int32Array: (a) => r(e.int32Array(a), "Int32Array", a),
		uint32Array: (a) => r(e.uint32Array(a), "Uint32Array", a),
		float32Array: (a) => r(e.float32Array(a), "Float32Array", a),
		float64Array: (a) => r(e.float64Array(a), "Float64Array", a),
		bigInt64Array: (a) => r(e.bigInt64Array(a), "BigInt64Array", a),
		bigUint64Array: (a) => r(e.bigUint64Array(a), "BigUint64Array", a),
		arrayBuffer: (a) => r(e.arrayBuffer(a), "ArrayBuffer", a),
		sharedArrayBuffer: (a) => r(e.sharedArrayBuffer(a), "SharedArrayBuffer", a),
		dataView: (a) => r(e.dataView(a), "DataView", a),
		enumCase: (a, t) => r(e.enumCase(a, t), "EnumCase", a),
		urlInstance: (a) => r(e.urlInstance(a), "URL", a),
		urlString: (a) => r(e.urlString(a), "string with a URL", a),
		truthy: (a) => r(e.truthy(a), "truthy", a),
		falsy: (a) => r(e.falsy(a), "falsy", a),
		nan: (a) => r(e.nan(a), "NaN", a),
		primitive: (a) => r(e.primitive(a), "primitive", a),
		integer: (a) => r(e.integer(a), "integer", a),
		safeInteger: (a) => r(e.safeInteger(a), "integer", a),
		plainObject: (a) => r(e.plainObject(a), "plain object", a),
		typedArray: (a) => r(e.typedArray(a), "TypedArray", a),
		arrayLike: (a) => r(e.arrayLike(a), "array-like", a),
		domElement: (a) => r(e.domElement(a), "HTMLElement", a),
		observable: (a) => r(e.observable(a), "Observable", a),
		nodeStream: (a) => r(e.nodeStream(a), "Node.js Stream", a),
		infinite: (a) => r(e.infinite(a), "infinite number", a),
		emptyArray: (a) => r(e.emptyArray(a), "empty array", a),
		nonEmptyArray: (a) => r(e.nonEmptyArray(a), "non-empty array", a),
		emptyString: (a) => r(e.emptyString(a), "empty string", a),
		emptyStringOrWhitespace: (a) => r(e.emptyStringOrWhitespace(a), "empty string or whitespace", a),
		nonEmptyString: (a) => r(e.nonEmptyString(a), "non-empty string", a),
		nonEmptyStringAndNotWhitespace: (a) => r(e.nonEmptyStringAndNotWhitespace(a), "non-empty string and not whitespace", a),
		emptyObject: (a) => r(e.emptyObject(a), "empty object", a),
		nonEmptyObject: (a) => r(e.nonEmptyObject(a), "non-empty object", a),
		emptySet: (a) => r(e.emptySet(a), "empty set", a),
		nonEmptySet: (a) => r(e.nonEmptySet(a), "non-empty set", a),
		emptyMap: (a) => r(e.emptyMap(a), "empty map", a),
		nonEmptyMap: (a) => r(e.nonEmptyMap(a), "non-empty map", a),
		propertyKey: (a) => r(e.propertyKey(a), "PropertyKey", a),
		formData: (a) => r(e.formData(a), "FormData", a),
		urlSearchParams: (a) => r(e.urlSearchParams(a), "URLSearchParams", a),
		evenInteger: (a) => r(e.evenInteger(a), "even integer", a),
		oddInteger: (a) => r(e.oddInteger(a), "odd integer", a),
		directInstanceOf: (a, t) => r(e.directInstanceOf(a, t), "T", a),
		inRange: (a, t) => r(e.inRange(a, t), "in range", a),
		any: (a, ...t) => r(e.any(a, ...t), "predicate returns truthy for any value", t, { multipleValues: !0 }),
		all: (a, ...t) => r(e.all(a, ...t), "predicate returns truthy for all values", t, { multipleValues: !0 })
	}, Object.defineProperties(e, {
		class: { value: e.class_ },
		function: { value: e.function_ },
		null: { value: e.null_ }
	}), Object.defineProperties(s.assert, {
		class: { value: s.assert.class_ },
		function: { value: s.assert.function_ },
		null: { value: s.assert.null_ }
	}), s.default = e, i.exports = e, i.exports.default = e, i.exports.assert = s.assert;
})), N0 = x0({
	a: () => Qu,
	ab: () => aw,
	abacus: () => zm,
	abc: () => cz,
	abcd: () => iz,
	accept: () => Wu,
	adult: () => xr,
	aerial_tramway: () => kp,
	afghanistan: () => Cv,
	airplane: () => Mp,
	aland_islands: () => Lv,
	alarm_clock: () => Pk,
	albania: () => Wv,
	alembic: () => Mg,
	algeria: () => Gv,
	alien: () => we,
	ambulance: () => ap,
	american_samoa: () => Vv,
	amphora: () => Sg,
	anchor: () => Gp,
	andorra: () => Hv,
	angel: () => Wt,
	anger: () => _w,
	angola: () => Jv,
	angry: () => Sa,
	anguilla: () => Kv,
	anguished: () => Va,
	ant: () => $c,
	antarctica: () => Xv,
	antigua_barbuda: () => Yv,
	apple: () => pn,
	aquarius: () => Au,
	argentina: () => Qv,
	aries: () => hu,
	armenia: () => Zv,
	arrow_backward: () => Pb,
	arrow_double_down: () => Cb,
	arrow_double_up: () => Rb,
	arrow_down: () => Vb,
	arrow_down_small: () => $b,
	arrow_forward: () => qb,
	arrow_heading_down: () => tz,
	arrow_heading_up: () => rz,
	arrow_left: () => Wb,
	arrow_lower_left: () => Kb,
	arrow_lower_right: () => Jb,
	arrow_right: () => Lb,
	arrow_right_hook: () => az,
	arrow_up: () => Gb,
	arrow_up_down: () => Yb,
	arrow_up_small: () => Tb,
	arrow_upper_left: () => Xb,
	arrow_upper_right: () => Hb,
	arrows_clockwise: () => kz,
	arrows_counterclockwise: () => Zb,
	art: () => xy,
	articulated_lorry: () => sp,
	artificial_satellite: () => Cp,
	aruba: () => aj,
	asterisk: () => jb,
	astonished: () => re,
	athletic_shoe: () => Oo,
	atm: () => Lw,
	atom_symbol: () => Eu,
	australia: () => ej,
	austria: () => rj,
	avocado: () => Sn,
	azerbaijan: () => tj,
	b: () => Zu,
	baby: () => br,
	baby_bottle: () => ef,
	baby_chick: () => jc,
	baby_symbol: () => rb,
	back: () => Az,
	bacon: () => Jn,
	badger: () => Bi,
	badminton: () => vf,
	bagel: () => Wn,
	baggage_claim: () => Hw,
	baguette_bread: () => Ln,
	bahamas: () => sj,
	bahrain: () => oj,
	balance_scale: () => og,
	balloon: () => kh,
	ballot_box: () => Yh,
	ballot_box_with_check: () => Iz,
	bamboo: () => Zi,
	banana: () => hn,
	bangbang: () => bw,
	bangladesh: () => cj,
	bank: () => Vd,
	bar_chart: () => Ch,
	barbados: () => ij,
	barber: () => Fg,
	baseball: () => pf,
	basket: () => Gg,
	basketball: () => ff,
	basketball_man: () => iy,
	basketball_woman: () => cy,
	bat: () => Ec,
	bath: () => oy,
	bathtub: () => Yg,
	battery: () => Lk,
	beach_umbrella: () => bd,
	bear: () => tc,
	bearded_person: () => Er,
	bed: () => oh,
	beer: () => L_,
	beers: () => W_,
	beetle: () => Tc,
	beginner: () => Ew,
	belarus: () => lj,
	belgium: () => nj,
	belize: () => _j,
	bell: () => ov,
	bellhop_bell: () => ih,
	benin: () => fj,
	bento: () => u_,
	bermuda: () => yj,
	bhutan: () => pj,
	bike: () => lp,
	biking_man: () => fy,
	biking_woman: () => _y,
	bikini: () => uo,
	billed_hat: () => Uo,
	biohazard: () => Nu,
	bird: () => vc,
	birthday: () => M_,
	black_circle: () => Nz,
	black_flag: () => Am,
	black_heart: () => Jm,
	black_joker: () => iv,
	black_large_square: () => Wz,
	black_medium_small_square: () => Kz,
	black_medium_square: () => Hz,
	black_nib: () => Bm,
	black_small_square: () => Cz,
	black_square_button: () => Yz,
	blonde_man: () => Or,
	blonde_woman: () => Sr,
	blossom: () => _l,
	blowfish: () => Yc,
	blue_book: () => nm,
	blue_car: () => Ky,
	blue_heart: () => Vm,
	blush: () => C,
	boar: () => Fc,
	bolivia: () => dj,
	bomb: () => mg,
	bone: () => Zn,
	bookmark: () => Jg,
	bookmark_tabs: () => $h,
	books: () => pm,
	boom: () => Yl,
	boot: () => Ao,
	bosnia_herzegovina: () => gj,
	botswana: () => hj,
	bouquet: () => yl,
	bow_and_arrow: () => Lf,
	bowing_man: () => ns,
	bowing_woman: () => ls,
	bowl_with_spoon: () => cf,
	bowling: () => Vy,
	boxing_glove: () => Gf,
	boy: () => vr,
	brain: () => hr,
	brazil: () => mj,
	bread: () => Cn,
	breastfeeding: () => Vt,
	brick: () => dg,
	bride_with_veil: () => Kt,
	bridge_at_night: () => Ad,
	briefcase: () => Go,
	british_indian_ocean_territory: () => uj,
	british_virgin_islands: () => wj,
	broccoli: () => On,
	broken_heart: () => Km,
	broom: () => Wg,
	brunei: () => bj,
	bug: () => Uc,
	building_construction: () => rd,
	bulb: () => Gk,
	bulgaria: () => zj,
	bullettrain_front: () => zp,
	bullettrain_side: () => bp,
	burkina_faso: () => vj,
	burrito: () => f_,
	burundi: () => jj,
	bus: () => Xy,
	business_suit_levitating: () => ky,
	busstop: () => Jp,
	bust_in_silhouette: () => mr,
	busts_in_silhouette: () => ur,
	butterfly: () => Dc,
	cactus: () => Wi,
	cake: () => E_,
	calendar: () => Hh,
	call_me_hand: () => Be,
	calling: () => ck,
	cambodia: () => qj,
	camel: () => fi,
	camera: () => wk,
	camera_flash: () => bk,
	cameroon: () => Aj,
	camping: () => pd,
	canada: () => Sj,
	canary_islands: () => Oj,
	cancer: () => wu,
	candle: () => Hk,
	candy: () => B_,
	canned_food: () => l_,
	canoe: () => Wp,
	cape_verde: () => xj,
	capital_abcd: () => lz,
	capricorn: () => qu,
	card_file_box: () => Xh,
	card_index: () => Kh,
	card_index_dividers: () => tm,
	caribbean_netherlands: () => kj,
	carousel_horse: () => ed,
	carrot: () => Mn,
	cat: () => Qo,
	cat2: () => Ai,
	cayman_islands: () => Ej,
	cd: () => hk,
	central_african_republic: () => Ij,
	chad: () => Fj,
	chains: () => kg,
	champagne: () => X_,
	chart: () => Mw,
	chart_with_downwards_trend: () => Wh,
	chart_with_upwards_trend: () => Lh,
	checkered_flag: () => Yp,
	cheese: () => Vn,
	cherries: () => zn,
	cherry_blossom: () => fl,
	chess_pawn: () => Ly,
	chestnut: () => dl,
	chicken: () => bc,
	child: () => zr,
	children_crossing: () => Ow,
	chile: () => Mj,
	chipmunk: () => Oi,
	chocolate_bar: () => D_,
	chopsticks: () => nf,
	christmas_island: () => Bj,
	christmas_tree: () => Gi,
	church: () => Zd,
	cinema: () => ob,
	circus_tent: () => qy,
	city_sunrise: () => vd,
	city_sunset: () => jd,
	cityscape: () => xd,
	cl: () => ew,
	clamp: () => dk,
	clap: () => Me,
	clapper: () => Py,
	classical_building: () => Qd,
	climbing_man: () => Xf,
	climbing_woman: () => Kf,
	clinking_glasses: () => G_,
	clipboard: () => Zh,
	clock1: () => mv,
	clock10: () => Av,
	clock1030: () => Tv,
	clock11: () => Sv,
	clock1130: () => $v,
	clock12: () => Ov,
	clock1230: () => Rv,
	clock130: () => Ev,
	clock2: () => uv,
	clock230: () => Iv,
	clock3: () => wv,
	clock330: () => Fv,
	clock4: () => bv,
	clock430: () => Mv,
	clock5: () => zv,
	clock530: () => Nv,
	clock6: () => vv,
	clock630: () => Bv,
	clock7: () => jv,
	clock730: () => Uv,
	clock8: () => xv,
	clock830: () => Dv,
	clock9: () => qv,
	clock930: () => Pv,
	closed_book: () => im,
	closed_lock_with_key: () => Om,
	closed_umbrella: () => Xo,
	cloud: () => Gl,
	cloud_with_lightning: () => Jl,
	cloud_with_lightning_and_rain: () => Hl,
	cloud_with_rain: () => Vl,
	cloud_with_snow: () => Zl,
	clown_face: () => _a,
	clubs: () => _v,
	cn: () => Nj,
	coat: () => fo,
	cocktail: () => J_,
	coconut: () => xn,
	cocos_islands: () => Uj,
	coffee: () => af,
	coffin: () => qg,
	cold: () => Za,
	cold_sweat: () => La,
	colombia: () => Dj,
	comet: () => Tl,
	comoros: () => Pj,
	compass: () => Bk,
	computer: () => ik,
	computer_mouse: () => fk,
	confetti_ball: () => uh,
	confounded: () => Ba,
	confused: () => Ia,
	congo_brazzaville: () => Tj,
	congo_kinshasa: () => $j,
	congratulations: () => Ju,
	construction: () => Vp,
	construction_worker_man: () => Rr,
	construction_worker_woman: () => $r,
	control_knobs: () => Nk,
	convenience_store: () => Jd,
	cook_islands: () => Rj,
	cookie: () => R_,
	cool: () => fb,
	copyright: () => vz,
	corn: () => Un,
	costa_rica: () => Cj,
	cote_divoire: () => Lx,
	couch_and_lamp: () => th,
	couple: () => os,
	couple_with_heart_man_man: () => Ns,
	couple_with_heart_woman_man: () => Fs,
	couple_with_heart_woman_woman: () => Ms,
	couplekiss_man_man: () => Ds,
	couplekiss_man_woman: () => Bs,
	couplekiss_woman_woman: () => Us,
	cow: () => lc,
	cow2: () => li,
	cowboy_hat_face: () => fa,
	crab: () => Wc,
	crayon: () => Pm,
	credit_card: () => tg,
	crescent_moon: () => Nl,
	cricket: () => Sf,
	croatia: () => Lj,
	crocodile: () => ri,
	croissant: () => Rn,
	crossed_fingers: () => or,
	crossed_flags: () => vh,
	crossed_swords: () => zg,
	crown: () => To,
	cry: () => Ha,
	crying_cat_face: () => Oe,
	crystal_ball: () => Og,
	cuba: () => Wj,
	cucumber: () => Fn,
	cup_with_straw: () => Z_,
	cupcake: () => I_,
	cupid: () => ru,
	curacao: () => Gj,
	curling_stone: () => $f,
	curly_loop: () => pz,
	currency_exchange: () => zz,
	curry: () => w_,
	custard: () => N_,
	customs: () => Vw,
	cyclone: () => Tw,
	cyprus: () => Vj,
	czech_republic: () => Hj,
	dagger: () => bg,
	dancer: () => es,
	dancing_men: () => ss,
	dancing_women: () => ts,
	dango: () => x_,
	dark_sunglasses: () => Ho,
	dart: () => Ry,
	dash: () => tn,
	date: () => Vh,
	de: () => hx,
	deciduous_tree: () => Hi,
	deer: () => ni,
	default: () => A0,
	denmark: () => Jj,
	department_store: () => Cd,
	derelict_house: () => $d,
	desert: () => wd,
	desert_island: () => zd,
	desktop_computer: () => nk,
	diamond_shape_with_a_dot_inside: () => Pw,
	diamonds: () => yv,
	disappointed: () => qa,
	disappointed_relieved: () => Ja,
	dizzy: () => Dl,
	dizzy_face: () => ee,
	djibouti: () => Kj,
	dna: () => Tg,
	do_not_litter: () => pw,
	dog: () => Yo,
	dog2: () => xi,
	dollar: () => Qk,
	dolls: () => bh,
	dolphin: () => Qc,
	dominica: () => Xj,
	dominican_republic: () => Yj,
	door: () => ch,
	doughnut: () => $_,
	dove: () => ji,
	dragon: () => Ci,
	dragon_face: () => Li,
	dress: () => mo,
	dromedary_camel: () => _i,
	drooling_face: () => Ka,
	droplet: () => nn,
	drum: () => My,
	duck: () => Ac,
	dumpling: () => T_,
	dvd: () => mk,
	eagle: () => Sc,
	ear: () => pr,
	ear_of_rice: () => sl,
	earth_africa: () => ul,
	earth_americas: () => ml,
	earth_asia: () => wl,
	ecuador: () => Qj,
	egg: () => Hn,
	eggplant: () => In,
	egypt: () => Zj,
	eight: () => bb,
	eight_pointed_black_star: () => Cu,
	eight_spoked_asterisk: () => Bw,
	eject_button: () => xb,
	el_salvador: () => ax,
	electric_plug: () => Wk,
	elephant: () => pi,
	email: () => qh,
	end: () => qz,
	england: () => c0,
	envelope_with_arrow: () => Ah,
	equatorial_guinea: () => ex,
	eritrea: () => rx,
	es: () => N1,
	estonia: () => tx,
	ethiopia: () => sx,
	eu: () => ox,
	euro: () => ag,
	european_castle: () => Nd,
	european_post_office: () => Wd,
	evergreen_tree: () => Vi,
	exclamation: () => hw,
	exploding_head: () => ja,
	expressionless: () => ga,
	eye: () => kr,
	eyeglasses: () => Vo,
	eyes: () => gr,
	face_with_head_bandage: () => ne,
	face_with_thermometer: () => le,
	facepunch: () => Ue,
	factory: () => od,
	falkland_islands: () => cx,
	fallen_leaf: () => rl,
	family_man_boy: () => so,
	family_man_boy_boy: () => io,
	family_man_girl: () => oo,
	family_man_girl_boy: () => co,
	family_man_girl_girl: () => lo,
	family_man_man_boy: () => Js,
	family_man_man_boy_boy: () => Ys,
	family_man_man_girl: () => Ks,
	family_man_man_girl_boy: () => Xs,
	family_man_man_girl_girl: () => Qs,
	family_man_woman_boy: () => Ps,
	family_man_woman_boy_boy: () => Rs,
	family_man_woman_girl: () => Ts,
	family_man_woman_girl_boy: () => $s,
	family_man_woman_girl_girl: () => Cs,
	family_woman_boy: () => Zs,
	family_woman_boy_boy: () => ro,
	family_woman_girl: () => ao,
	family_woman_girl_boy: () => eo,
	family_woman_girl_girl: () => to,
	family_woman_woman_boy: () => Ls,
	family_woman_woman_boy_boy: () => Vs,
	family_woman_woman_girl: () => Ws,
	family_woman_woman_girl_boy: () => Gs,
	family_woman_woman_girl_girl: () => Hs,
	faroe_islands: () => ix,
	fast_forward: () => Mb,
	fax: () => Ok,
	fearful: () => Ca,
	female_detective: () => Wr,
	ferris_wheel: () => Zp,
	ferry: () => Tp,
	field_hockey: () => qf,
	fiji: () => lx,
	file_cabinet: () => Qh,
	file_folder: () => em,
	film_projector: () => jk,
	film_strip: () => xk,
	finland: () => nx,
	fire: () => Xl,
	fire_engine: () => ep,
	fire_extinguisher: () => Jk,
	firecracker: () => ug,
	fireworks: () => Id,
	first_quarter_moon: () => Al,
	first_quarter_moon_with_face: () => Il,
	fish: () => Xc,
	fish_cake: () => g_,
	fishing_pole_and_fish: () => Wf,
	fist: () => De,
	fist_left: () => Pe,
	fist_right: () => Te,
	five: () => mb,
	flags: () => gh,
	flashlight: () => Vk,
	flat_shoe: () => jo,
	fleur_de_lis: () => qw,
	flight_arrival: () => Bp,
	flight_departure: () => Np,
	floppy_disk: () => gk,
	flower_playing_cards: () => pv,
	flushed: () => xa,
	flying_disc: () => mf,
	flying_saucer: () => Ep,
	fog: () => on,
	foggy: () => td,
	foot: () => He,
	football: () => yf,
	footprints: () => vo,
	fork_and_knife: () => sf,
	fortune_cookie: () => h_,
	fountain: () => cd,
	fountain_pen: () => Nm,
	four: () => hb,
	four_leaf_clover: () => Qi,
	fox_face: () => rc,
	fr: () => _x,
	framed_picture: () => nh,
	free: () => yb,
	french_guiana: () => fx,
	french_polynesia: () => yx,
	french_southern_territories: () => px,
	fried_egg: () => e_,
	fried_shrimp: () => a_,
	fries: () => t_,
	frog: () => fc,
	frowning: () => Ga,
	frowning_face: () => Ma,
	frowning_man: () => xs,
	frowning_woman: () => js,
	fu: () => er,
	fuelpump: () => Hp,
	full_moon: () => bl,
	full_moon_with_face: () => El,
	funeral_urn: () => Ag,
	gabon: () => dx,
	gambia: () => kx,
	game_die: () => Cy,
	gear: () => pg,
	gem: () => sg,
	gemini: () => uu,
	georgia: () => gx,
	ghana: () => mx,
	ghost: () => ue,
	gibraltar: () => ux,
	gift: () => mh,
	gift_heart: () => tu,
	giraffe: () => yi,
	girl: () => jr,
	globe_with_meridians: () => Rw,
	gloves: () => Fo,
	goal_net: () => jf,
	goat: () => ki,
	goggles: () => Jo,
	golf: () => uf,
	golfing_man: () => bf,
	golfing_woman: () => wf,
	gorilla: () => gc,
	grapes: () => un,
	grasshopper: () => Rc,
	greece: () => wx,
	green_apple: () => yn,
	green_book: () => lm,
	green_heart: () => Gm,
	green_salad: () => y_,
	greenland: () => bx,
	grenada: () => zx,
	grey_exclamation: () => mw,
	grey_question: () => ww,
	grimacing: () => I,
	grin: () => F,
	grinning: () => E,
	guadeloupe: () => vx,
	guam: () => jx,
	guardsman: () => Lr,
	guardswoman: () => Cr,
	guatemala: () => xx,
	guernsey: () => qx,
	guinea: () => Ax,
	guinea_bissau: () => Sx,
	guitar: () => Uy,
	gun: () => hg,
	guyana: () => Ox,
	haircut_man: () => As,
	haircut_woman: () => qs,
	haiti: () => Ex,
	hamburger: () => r_,
	hammer: () => lg,
	hammer_and_pick: () => ng,
	hammer_and_wrench: () => _g,
	hamster: () => ac,
	hand_over_mouth: () => ba,
	handbag: () => Wo,
	handshake: () => Ke,
	hash: () => sz,
	hatched_chick: () => qc,
	hatching_chick: () => xc,
	headphones: () => Ey,
	hear_no_evil: () => mc,
	heart: () => Cm,
	heart_decoration: () => su,
	heart_eyes: () => J,
	heart_eyes_cat: () => xe,
	heartbeat: () => Zm,
	heartpulse: () => au,
	hearts: () => fv,
	heavy_check_mark: () => dz,
	heavy_division_sign: () => mz,
	heavy_dollar_sign: () => bz,
	heavy_heart_exclamation: () => Xm,
	heavy_minus_sign: () => hz,
	heavy_multiplication_x: () => uz,
	heavy_plus_sign: () => gz,
	hedgehog: () => Ei,
	helicopter: () => Ip,
	herb: () => Xi,
	hibiscus: () => ol,
	high_brightness: () => jw,
	high_heel: () => xo,
	hiking_boot: () => Eo,
	hippopotamus: () => Mi,
	hocho: () => wg,
	hole: () => Ug,
	honduras: () => Ix,
	honey_pot: () => $n,
	honeybee: () => Bc,
	hong_kong: () => Fx,
	horse: () => Mc,
	horse_racing: () => dy,
	hospital: () => Gd,
	hot: () => Qa,
	hot_pepper: () => Nn,
	hotdog: () => o_,
	hotel: () => Hd,
	hotsprings: () => fw,
	hourglass: () => Rk,
	hourglass_flowing_sand: () => $k,
	house: () => Pd,
	house_with_garden: () => Td,
	houses: () => Md,
	hugs: () => ya,
	hungary: () => Mx,
	hushed: () => Wa,
	ice_cream: () => A_,
	ice_hockey: () => xf,
	ice_skate: () => Tf,
	icecream: () => S_,
	iceland: () => Nx,
	id: () => Ou,
	ideograph_advantage: () => Vu,
	imp: () => ke,
	inbox_tray: () => Uh,
	incoming_envelope: () => Sh,
	india: () => Bx,
	indonesia: () => Ux,
	infinity: () => wz,
	information_source: () => oz,
	innocent: () => $,
	interrobang: () => zw,
	iphone: () => ok,
	iran: () => Dx,
	iraq: () => Px,
	ireland: () => Tx,
	isle_of_man: () => $x,
	israel: () => Rx,
	it: () => Cx,
	izakaya_lantern: () => jh,
	jack_o_lantern: () => kl,
	jamaica: () => Wx,
	japan: () => yd,
	japanese_castle: () => Bd,
	japanese_goblin: () => he,
	japanese_ogre: () => ge,
	jeans: () => go,
	jersey: () => Vx,
	jigsaw: () => Gy,
	jordan: () => Hx,
	joy: () => M,
	joy_cat: () => je,
	joystick: () => pk,
	jp: () => Gx,
	kaaba: () => rk,
	kangaroo: () => Ni,
	kazakhstan: () => Jx,
	kenya: () => Kx,
	key: () => eh,
	keyboard: () => lk,
	keycap_ten: () => vb,
	kick_scooter: () => cp,
	kimono: () => wo,
	kiribati: () => Xx,
	kiss: () => zo,
	kissing: () => Y,
	kissing_cat: () => Ae,
	kissing_closed_eyes: () => Z,
	kissing_heart: () => X,
	kissing_smiling_eyes: () => Q,
	kiwi_fruit: () => qn,
	koala: () => oc,
	koko: () => ib,
	kosovo: () => Yx,
	kr: () => F1,
	kuwait: () => Qx,
	kyrgyzstan: () => Zx,
	labcoat: () => yo,
	label: () => Hg,
	lacrosse: () => Af,
	laos: () => aq,
	large_blue_circle: () => Uz,
	large_blue_diamond: () => $z,
	large_orange_diamond: () => Tz,
	last_quarter_moon: () => vl,
	last_quarter_moon_with_face: () => Fl,
	latin_cross: () => cu,
	latvia: () => eq,
	laughing: () => T,
	leafy_greens: () => Dn,
	leaves: () => el,
	lebanon: () => rq,
	ledger: () => ym,
	left_luggage: () => Jw,
	left_right_arrow: () => Qb,
	left_speech_bubble: () => hv,
	leftwards_arrow_with_hook: () => ez,
	leg: () => Je,
	lemon: () => gn,
	leo: () => bu,
	leopard: () => ti,
	lesotho: () => tq,
	level_slider: () => Mk,
	liberia: () => sq,
	libra: () => vu,
	libya: () => oq,
	liechtenstein: () => cq,
	light_rail: () => vp,
	link: () => gm,
	lion: () => ic,
	lips: () => _r,
	lipstick: () => bo,
	lithuania: () => iq,
	lizard: () => Vc,
	llama: () => Fi,
	lobster: () => Ti,
	lock: () => Em,
	lock_with_ink_pen: () => Fm,
	lollipop: () => U_,
	loop: () => $w,
	lotion_bottle: () => ah,
	loud_sound: () => ev,
	loudspeaker: () => sv,
	love_hotel: () => Xd,
	love_letter: () => Oh,
	love_you: () => tr,
	low_brightness: () => vw,
	luggage: () => Ro,
	luxembourg: () => lq,
	lying_face: () => wa,
	m: () => Cw,
	macau: () => nq,
	macedonia: () => _q,
	madagascar: () => fq,
	mag: () => $m,
	mag_right: () => Rm,
	magnet: () => gg,
	mahjong: () => lv,
	mailbox: () => Fh,
	mailbox_closed: () => Ih,
	mailbox_with_mail: () => Mh,
	mailbox_with_no_mail: () => Nh,
	malawi: () => yq,
	malaysia: () => pq,
	maldives: () => dq,
	male_detective: () => Gr,
	mali: () => kq,
	malta: () => gq,
	man: () => qr,
	man_artist: () => kt,
	man_astronaut: () => bt,
	man_cartwheeling: () => Uf,
	man_cook: () => Yr,
	man_dancing: () => rs,
	man_elf: () => Mt,
	man_facepalming: () => _s,
	man_factory_worker: () => ot,
	man_fairy: () => Lt,
	man_farmer: () => Kr,
	man_firefighter: () => ht,
	man_genie: () => Tt,
	man_health_worker: () => Hr,
	man_in_lotus_position: () => ry,
	man_in_steamy_room: () => Is,
	man_in_tuxedo: () => Xt,
	man_judge: () => vt,
	man_juggling: () => Sy,
	man_mechanic: () => ft,
	man_office_worker: () => nt,
	man_pilot: () => ut,
	man_playing_handball: () => Pf,
	man_playing_water_polo: () => ay,
	man_scientist: () => pt,
	man_shrugging: () => ps,
	man_singer: () => et,
	man_student: () => Zr,
	man_superhero: () => xt,
	man_supervillain: () => At,
	man_teacher: () => tt,
	man_technologist: () => it,
	man_vampire: () => Bt,
	man_with_gua_pi_mao: () => Nr,
	man_with_turban: () => Dr,
	man_zombie: () => Dt,
	mango: () => An,
	mans_shoe: () => So,
	mantelpiece_clock: () => Tk,
	maple_leaf: () => tl,
	marshall_islands: () => hq,
	martial_arts_uniform: () => Vf,
	martinique: () => mq,
	mask: () => ie,
	massage_man: () => Os,
	massage_woman: () => Ss,
	mauritania: () => uq,
	mauritius: () => wq,
	mayotte: () => bq,
	meat_on_bone: () => Qn,
	medal_military: () => uy,
	medal_sports: () => my,
	mega: () => tv,
	melon: () => bn,
	memo: () => Um,
	men_wrestling: () => Nf,
	menorah: () => yu,
	mens: () => ab,
	mermaid: () => $t,
	merman: () => Rt,
	metal: () => sr,
	metro: () => Ap,
	mexico: () => zq,
	microbe: () => $g,
	micronesia: () => vq,
	microphone: () => Oy,
	microscope: () => Bg,
	milk_glass: () => C_,
	milky_way: () => Sd,
	minibus: () => rp,
	minidisc: () => kk,
	mobile_phone_off: () => Bu,
	moldova: () => jq,
	monaco: () => xq,
	money_mouth_face: () => ca,
	money_with_wings: () => Yk,
	moneybag: () => rg,
	mongolia: () => qq,
	monkey: () => wc,
	monkey_face: () => kc,
	monocle: () => ta,
	monorail: () => wp,
	montenegro: () => Aq,
	montserrat: () => Sq,
	moon_cake: () => F_,
	morocco: () => Oq,
	mortar_board: () => Po,
	mosque: () => ak,
	mosquito: () => $i,
	motor_boat: () => Dp,
	motor_scooter: () => np,
	motorcycle: () => ip,
	motorway: () => gd,
	mount_fuji: () => _d,
	mountain: () => ld,
	mountain_biking_man: () => py,
	mountain_biking_woman: () => yy,
	mountain_cableway: () => gp,
	mountain_railway: () => jp,
	mountain_snow: () => nd,
	mouse: () => Zo,
	mouse2: () => bi,
	movie_camera: () => vk,
	moyai: () => yh,
	mozambique: () => Eq,
	mrs_claus: () => St,
	muscle: () => Ge,
	mushroom: () => pl,
	musical_keyboard: () => Fy,
	musical_note: () => _z,
	musical_score: () => Iy,
	mute: () => rv,
	myanmar: () => Iq,
	nail_care: () => nr,
	name_badge: () => ow,
	namibia: () => Fq,
	national_park: () => kd,
	nauru: () => Mq,
	nauseated_face: () => se,
	nazar_amulet: () => Ig,
	necktie: () => ho,
	negative_squared_cross_mark: () => Uw,
	nepal: () => Nq,
	nerd_face: () => ia,
	netherlands: () => Bq,
	neutral_face: () => ka,
	new_caledonia: () => Uq,
	new_moon: () => xl,
	new_moon_with_face: () => Ol,
	new_zealand: () => Dq,
	newspaper: () => om,
	newspaper_roll: () => sm,
	next_track_button: () => Sb,
	ng: () => lb,
	nicaragua: () => Pq,
	niger: () => Tq,
	nigeria: () => $q,
	night_with_stars: () => qd,
	nine: () => zb,
	niue: () => Rq,
	no_bell: () => cv,
	no_bicycles: () => dw,
	no_entry: () => sw,
	no_entry_sign: () => cw,
	no_good_man: () => hs,
	no_good_woman: () => gs,
	no_mobile_phones: () => gw,
	no_mouth: () => da,
	no_pedestrians: () => yw,
	no_smoking: () => Xw,
	norfolk_island: () => Cq,
	north_korea: () => Wq,
	northern_mariana_islands: () => Lq,
	norway: () => Gq,
	nose: () => dr,
	notebook: () => cm,
	notebook_with_decorative_cover: () => fm,
	notes: () => fz,
	nut_and_bolt: () => yg,
	o: () => lw,
	o2: () => rw,
	ocean: () => fn,
	octopus: () => pc,
	oden: () => j_,
	office: () => Rd,
	oil_drum: () => Xk,
	ok: () => nb,
	ok_hand: () => Re,
	ok_man: () => us,
	ok_woman: () => ms,
	old_key: () => rh,
	older_adult: () => Ir,
	older_man: () => Fr,
	older_woman: () => Mr,
	om: () => lu,
	oman: () => Vq,
	on: () => Sz,
	oncoming_automobile: () => pp,
	oncoming_bus: () => yp,
	oncoming_police_car: () => fp,
	oncoming_taxi: () => dp,
	one: () => db,
	open_book: () => dm,
	open_file_folder: () => rm,
	open_hands: () => We,
	open_mouth: () => $a,
	open_umbrella: () => cn,
	ophiuchus: () => gu,
	orange_book: () => _m,
	orange_heart: () => Lm,
	orthodox_cross: () => du,
	outbox_tray: () => Dh,
	owl: () => Oc,
	ox: () => ii,
	page_facing_up: () => Gh,
	page_with_curl: () => Th,
	pager: () => Sk,
	paintbrush: () => Tm,
	pakistan: () => Hq,
	palau: () => Jq,
	palestinian_territories: () => Kq,
	palm_tree: () => Ji,
	palms_up: () => Ie,
	panama: () => Xq,
	pancakes: () => Xn,
	panda_face: () => sc,
	paperclip: () => hm,
	paperclips: () => mm,
	papua_new_guinea: () => Yq,
	paraguay: () => Qq,
	parasol_on_ground: () => fh,
	parking: () => Qw,
	parrot: () => Pi,
	part_alternation_mark: () => Aw,
	partly_sunny: () => Cl,
	partying: () => B,
	passenger_ship: () => $p,
	passport_control: () => Gw,
	pause_button: () => Ab,
	paw_prints: () => Ri,
	peace_symbol: () => ou,
	peach: () => vn,
	peacock: () => Di,
	peanuts: () => Tn,
	pear: () => dn,
	pen: () => Mm,
	pencil2: () => Dm,
	penguin: () => zc,
	pensive: () => Ea,
	performing_arts: () => jy,
	persevere: () => Na,
	person_fencing: () => Ff,
	peru: () => Zq,
	petri_dish: () => Rg,
	philippines: () => a1,
	phone: () => Ak,
	pick: () => fg,
	pie: () => O_,
	pig: () => nc,
	pig2: () => ui,
	pig_nose: () => _c,
	pill: () => Dg,
	pineapple: () => jn,
	ping_pong: () => zf,
	pirate_flag: () => v0,
	pisces: () => Su,
	pitcairn_islands: () => e1,
	pizza: () => c_,
	place_of_worship: () => ku,
	plate_with_cutlery: () => of,
	play_or_pause_button: () => Ib,
	pleading: () => Pa,
	point_down: () => Qe,
	point_left: () => Ze,
	point_right: () => ar,
	point_up: () => Xe,
	point_up_2: () => Ye,
	poland: () => r1,
	police_car: () => Zy,
	policeman: () => Tr,
	policewoman: () => Pr,
	poodle: () => qi,
	poop: () => pe,
	popcorn: () => P_,
	portugal: () => t1,
	post_office: () => Ld,
	postal_horn: () => Bh,
	postbox: () => Eh,
	potable_water: () => Zw,
	potato: () => Bn,
	pouch: () => Co,
	poultry_leg: () => Yn,
	pound: () => eg,
	pouting_cat: () => Ee,
	pouting_man: () => vs,
	pouting_woman: () => zs,
	pray: () => Ve,
	prayer_beads: () => Eg,
	pregnant_woman: () => Gt,
	pretzel: () => Gn,
	previous_track_button: () => Fb,
	prince: () => Jt,
	princess: () => Ht,
	printer: () => _k,
	puerto_rico: () => s1,
	purple_heart: () => Hm,
	purse: () => Lo,
	pushpin: () => vm,
	put_litter_in_its_place: () => sb,
	qatar: () => o1,
	question: () => uw,
	rabbit: () => ec,
	rabbit2: () => Si,
	raccoon: () => Ii,
	racehorse: () => mi,
	racing_car: () => Qy,
	radio: () => Ik,
	radio_button: () => Fz,
	radioactive: () => Mu,
	rage: () => Oa,
	railway_car: () => mp,
	railway_track: () => hd,
	rainbow: () => Fd,
	rainbow_flag: () => Sm,
	raised_back_of_hand: () => Le,
	raised_eyebrow: () => ra,
	raised_hand: () => Ce,
	raised_hand_with_fingers_splayed: () => rr,
	raised_hands: () => Fe,
	raising_hand_man: () => bs,
	raising_hand_woman: () => ws,
	ram: () => gi,
	ramen: () => d_,
	rat: () => wi,
	receipt: () => Rh,
	record_button: () => Eb,
	recycle: () => Iw,
	red_car: () => Hy,
	red_circle: () => Bz,
	red_envelope: () => xh,
	registered: () => jz,
	relaxed: () => G,
	relieved: () => H,
	reminder_ribbon: () => wy,
	repeat: () => Ub,
	repeat_one: () => Db,
	rescue_worker_helmet: () => Do,
	restroom: () => tb,
	reunion: () => c1,
	revolving_hearts: () => Qm,
	rewind: () => Nb,
	rhinoceros: () => di,
	ribbon: () => hh,
	rice: () => z_,
	rice_ball: () => b_,
	rice_cracker: () => v_,
	rice_scene: () => id,
	right_anger_bubble: () => kv,
	ring: () => Ko,
	robot: () => be,
	rocket: () => Rp,
	rofl: () => N,
	roll_eyes: () => ma,
	roller_coaster: () => ad,
	romania: () => i1,
	rooster: () => zi,
	rose: () => il,
	rosette: () => by,
	rotating_light: () => _p,
	round_pushpin: () => jm,
	rowing_man: () => Jf,
	rowing_woman: () => Hf,
	ru: () => l1,
	rugby_football: () => hf,
	running_man: () => Qt,
	running_shirt_with_sash: () => hy,
	running_woman: () => Yt,
	rwanda: () => n1,
	sa: () => Ww,
	safety_pin: () => km,
	sagittarius: () => xu,
	sailboat: () => Up,
	sake: () => Y_,
	salt: () => rf,
	samoa: () => g1,
	san_marino: () => h1,
	sandal: () => qo,
	sandwich: () => i_,
	santa: () => Ot,
	sao_tome_principe: () => m1,
	satellite: () => Ck,
	saudi_arabia: () => u1,
	sauropod: () => Hc,
	saxophone: () => Ny,
	scarf: () => Mo,
	school: () => Kd,
	school_satchel: () => $o,
	scissors: () => um,
	scorpion: () => Lc,
	scorpius: () => ju,
	scotland: () => i0,
	scream: () => Ra,
	scream_cat: () => Se,
	scroll: () => Ph,
	seat: () => Lp,
	secret: () => Hu,
	see_no_evil: () => hc,
	seedling: () => Ki,
	selfie: () => lr,
	senegal: () => w1,
	serbia: () => b1,
	seven: () => wb,
	seychelles: () => z1,
	shallow_pan_of_food: () => p_,
	shamrock: () => Yi,
	shark: () => Zc,
	shaved_ice: () => q_,
	sheep: () => hi,
	shell: () => gl,
	shield: () => vg,
	shinto_shrine: () => tk,
	ship: () => Qp,
	shopping: () => ph,
	shopping_cart: () => dh,
	shower: () => Xg,
	shrimp: () => dc,
	shushing: () => za,
	sierra_leone: () => v1,
	signal_strength: () => cb,
	singapore: () => j1,
	sint_maarten: () => x1,
	six: () => ub,
	six_pointed_star: () => fu,
	skateboard: () => Rf,
	ski: () => Of,
	skier: () => Ef,
	skull: () => me,
	skull_and_crossbones: () => xg,
	sled: () => Cf,
	sleeping: () => fe,
	sleeping_bed: () => sh,
	sleepy: () => Xa,
	slightly_frowning_face: () => Fa,
	slightly_smiling_face: () => L,
	slot_machine: () => Wy,
	slovakia: () => q1,
	slovenia: () => A1,
	small_airplane: () => Fp,
	small_blue_diamond: () => Pz,
	small_orange_diamond: () => Dz,
	small_red_triangle: () => Rz,
	small_red_triangle_down: () => Vz,
	smile: () => D,
	smile_cat: () => ve,
	smiley: () => U,
	smiley_cat: () => ze,
	smiling_face_with_three_hearts: () => K,
	smiling_imp: () => de,
	smirk: () => pa,
	smirk_cat: () => qe,
	smoking: () => jg,
	snail: () => Pc,
	snake: () => Gc,
	sneezing_face: () => oe,
	snowboarder: () => If,
	snowflake: () => Ql,
	snowman: () => an,
	snowman_with_snow: () => en,
	soap: () => Qg,
	sob: () => ae,
	soccer: () => _f,
	socks: () => Io,
	softball: () => df,
	solomon_islands: () => S1,
	somalia: () => O1,
	soon: () => Ez,
	sorceress: () => Et,
	sos: () => tw,
	sound: () => av,
	south_africa: () => E1,
	south_georgia_south_sandwich_islands: () => I1,
	south_sudan: () => M1,
	space_invader: () => $y,
	spades: () => nv,
	spaghetti: () => n_,
	sparkle: () => Nw,
	sparkler: () => Ed,
	sparkles: () => Pl,
	sparkling_heart: () => eu,
	speak_no_evil: () => uc,
	speaker: () => Zz,
	speaking_head: () => wr,
	speech_balloon: () => gv,
	speedboat: () => Pp,
	spider: () => Cc,
	spider_web: () => hl,
	spiral_calendar: () => Jh,
	spiral_notepad: () => am,
	sponge: () => Zg,
	spoon: () => tf,
	squid: () => yc,
	sri_lanka: () => B1,
	st_barthelemy: () => _1,
	st_helena: () => f1,
	st_kitts_nevis: () => y1,
	st_lucia: () => p1,
	st_pierre_miquelon: () => d1,
	st_vincent_grenadines: () => k1,
	stadium: () => Ud,
	star: () => Bl,
	star2: () => Ul,
	star_and_crescent: () => iu,
	star_of_david: () => _u,
	star_struck: () => na,
	stars: () => Od,
	station: () => Op,
	statue_of_liberty: () => Dd,
	steak: () => Kn,
	steam_locomotive: () => xp,
	stew: () => k_,
	stop_button: () => Ob,
	stop_sign: () => nw,
	stopwatch: () => Uk,
	straight_ruler: () => bm,
	strawberry: () => wn,
	stuck_out_tongue: () => oa,
	stuck_out_tongue_closed_eyes: () => sa,
	stuck_out_tongue_winking_eye: () => aa,
	studio_microphone: () => Fk,
	stuffed_flatbread: () => s_,
	sudan: () => U1,
	sun_behind_large_cloud: () => Ll,
	sun_behind_rain_cloud: () => Wl,
	sun_behind_small_cloud: () => Rl,
	sun_with_face: () => Ml,
	sunflower: () => cl,
	sunglasses: () => la,
	sunny: () => $l,
	sunrise: () => md,
	sunrise_over_mountains: () => ud,
	surfing_man: () => sy,
	surfing_woman: () => ty,
	suriname: () => D1,
	sushi: () => m_,
	suspension_railway: () => hp,
	swan: () => Ui,
	swaziland: () => P1,
	sweat: () => Ya,
	sweat_drops: () => _n,
	sweat_smile: () => P,
	sweden: () => T1,
	sweet_potato: () => Pn,
	swimming_man: () => Qf,
	swimming_woman: () => Yf,
	switzerland: () => $1,
	symbols: () => nz,
	symbols_over_mouth: () => va,
	synagogue: () => ek,
	syria: () => R1,
	syringe: () => Pg,
	taco: () => __,
	tada: () => wh,
	taiwan: () => C1,
	tajikistan: () => L1,
	takeout_box: () => lf,
	tanabata_tree: () => al,
	tangerine: () => kn,
	tanzania: () => W1,
	taurus: () => mu,
	taxi: () => Jy,
	tea: () => Q_,
	teddy_bear: () => lh,
	telephone_receiver: () => qk,
	telescope: () => Ng,
	tennis: () => kf,
	tent: () => dd,
	test_tube: () => Cg,
	thailand: () => G1,
	thermometer: () => Lg,
	thinking: () => ua,
	thought_balloon: () => dv,
	thread: () => _o,
	three: () => gb,
	ticket: () => zy,
	tickets: () => vy,
	tiger: () => cc,
	tiger2: () => oi,
	timer_clock: () => Dk,
	timor_leste: () => V1,
	tipping_hand_man: () => ks,
	tipping_hand_woman: () => ds,
	tired_face: () => Ua,
	tm: () => xz,
	togo: () => H1,
	toilet: () => Kg,
	toilet_paper: () => Vg,
	tokelau: () => J1,
	tokyo_tower: () => sd,
	tomato: () => En,
	tonga: () => K1,
	tongue: () => yr,
	toolbox: () => cg,
	tooth: () => fr,
	top: () => Oz,
	tophat: () => Bo,
	tornado: () => sn,
	tr: () => Q1,
	trackball: () => yk,
	tractor: () => op,
	traffic_light: () => Xp,
	train: () => up,
	train2: () => qp,
	tram: () => Sp,
	triangular_flag_on_post: () => xm,
	triangular_ruler: () => wm,
	trident: () => xw,
	trinidad_tobago: () => X1,
	triumph: () => Ta,
	trolleybus: () => Yy,
	trophy: () => gy,
	tropical_drink: () => K_,
	tropical_fish: () => Kc,
	truck: () => tp,
	trumpet: () => By,
	tshirt: () => ko,
	tulip: () => nl,
	tumbler_glass: () => H_,
	tunisia: () => Y1,
	turkey: () => vi,
	turkmenistan: () => Z1,
	turks_caicos_islands: () => a0,
	turtle: () => Jc,
	tuvalu: () => e0,
	tv: () => Ek,
	twisted_rightwards_arrows: () => Bb,
	two: () => kb,
	two_hearts: () => Ym,
	two_men_holding_hands: () => cs,
	two_women_holding_hands: () => is,
	u5272: () => Fu,
	u5408: () => Ku,
	u55b6: () => $u,
	u6307: () => Fw,
	u6708: () => Ru,
	u6709: () => Du,
	u6e80: () => Xu,
	u7121: () => Pu,
	u7533: () => Tu,
	u7981: () => Yu,
	u7a7a: () => Iu,
	uganda: () => r0,
	uk: () => o0,
	ukraine: () => t0,
	umbrella: () => ln,
	unamused: () => ha,
	underage: () => kw,
	unicorn: () => Nc,
	united_arab_emirates: () => s0,
	united_nations: () => z0,
	unlock: () => Im,
	up: () => _b,
	upside_down_face: () => W,
	uruguay: () => f0,
	us: () => n0,
	us_virgin_islands: () => _0,
	uzbekistan: () => y0,
	v: () => $e,
	vanuatu: () => p0,
	vatican_city: () => d0,
	venezuela: () => k0,
	vertical_traffic_light: () => Kp,
	vhs: () => uk,
	vibration_mode: () => Uu,
	video_camera: () => zk,
	video_game: () => Ty,
	vietnam: () => g0,
	violin: () => Dy,
	virgo: () => zu,
	volcano: () => fd,
	volleyball: () => gf,
	vomiting: () => ce,
	vs: () => Lu,
	vulcan_salute: () => cr,
	wales: () => l0,
	walking_man: () => as,
	walking_woman: () => Zt,
	wallis_futuna: () => h0,
	waning_crescent_moon: () => jl,
	waning_gibbous_moon: () => zl,
	warning: () => Sw,
	wastebasket: () => Kk,
	watch: () => sk,
	water_buffalo: () => ci,
	watermelon: () => mn,
	wave: () => Ne,
	wavy_dash: () => yz,
	waxing_crescent_moon: () => ql,
	waxing_gibbous_moon: () => Sl,
	wc: () => Yw,
	weary: () => Da,
	wedding: () => Yd,
	weight_lifting_man: () => ny,
	weight_lifting_woman: () => ly,
	western_sahara: () => m0,
	whale: () => ai,
	whale2: () => ei,
	wheel_of_dharma: () => nu,
	wheelchair: () => Kw,
	white_check_mark: () => Dw,
	white_circle: () => Mz,
	white_flag: () => qm,
	white_flower: () => Gu,
	white_large_square: () => Gz,
	white_medium_small_square: () => Xz,
	white_medium_square: () => Jz,
	white_small_square: () => Lz,
	white_square_button: () => Qz,
	wilted_flower: () => ll,
	wind_chime: () => zh,
	wind_face: () => rn,
	wine_glass: () => V_,
	wink: () => R,
	wizard: () => It,
	wolf: () => Ic,
	woman: () => Ar,
	woman_artist: () => dt,
	woman_astronaut: () => wt,
	woman_cartwheeling: () => Bf,
	woman_cook: () => Xr,
	woman_elf: () => Ft,
	woman_facepalming: () => fs,
	woman_factory_worker: () => st,
	woman_fairy: () => Ct,
	woman_farmer: () => Jr,
	woman_firefighter: () => gt,
	woman_genie: () => Pt,
	woman_health_worker: () => Vr,
	woman_in_lotus_position: () => ey,
	woman_in_steamy_room: () => Es,
	woman_judge: () => zt,
	woman_juggling: () => Ay,
	woman_mechanic: () => _t,
	woman_office_worker: () => lt,
	woman_pilot: () => mt,
	woman_playing_handball: () => Df,
	woman_playing_water_polo: () => Zf,
	woman_scientist: () => yt,
	woman_shrugging: () => ys,
	woman_singer: () => at,
	woman_student: () => Qr,
	woman_superhero: () => jt,
	woman_supervillain: () => qt,
	woman_teacher: () => rt,
	woman_technologist: () => ct,
	woman_vampire: () => Nt,
	woman_with_headscarf: () => Br,
	woman_with_turban: () => Ur,
	woman_zombie: () => Ut,
	womans_clothes: () => po,
	womans_hat: () => No,
	women_wrestling: () => Mf,
	womens: () => eb,
	woozy: () => _e,
	world_map: () => _h,
	worried: () => Aa,
	wrench: () => ig,
	writing_hand: () => ir,
	x: () => iw,
	yarn: () => no,
	yellow_heart: () => Wm,
	yemen: () => u0,
	yen: () => Zk,
	yin_yang: () => pu,
	yum: () => V,
	zambia: () => w0,
	zany: () => ea,
	zap: () => Kl,
	zebra: () => si,
	zero: () => pb,
	zimbabwe: () => b0,
	zipper_mouth_face: () => te,
	zzz: () => ye
}), E, I, F, M, N, B, U, D, P, T, $, R, C, L, W, G, V, H, J, K, X, Y, Q, Z, aa, ea, ra, ta, sa, oa, ca, ia, la, na, _a, fa, ya, pa, da, ka, ga, ha, ma, ua, wa, ba, za, va, ja, xa, qa, Aa, Sa, Oa, Ea, Ia, Fa, Ma, Na, Ba, Ua, Da, Pa, Ta, $a, Ra, Ca, La, Wa, Ga, Va, Ha, Ja, Ka, Xa, Ya, Qa, Za, ae, ee, re, te, se, oe, ce, ie, le, ne, _e, fe, ye, pe, de, ke, ge, he, me, ue, we, be, ze, ve, je, xe, qe, Ae, Se, Oe, Ee, Ie, Fe, Me, Ne, Be, Ue, De, Pe, Te, $e, Re, Ce, Le, We, Ge, Ve, He, Je, Ke, Xe, Ye, Qe, Ze, ar, er, rr, tr, sr, or, cr, ir, lr, nr, _r, fr, yr, pr, dr, kr, gr, hr, mr, ur, wr, br, zr, vr, jr, xr, qr, Ar, Sr, Or, Er, Ir, Fr, Mr, Nr, Br, Ur, Dr, Pr, Tr, $r, Rr, Cr, Lr, Wr, Gr, Vr, Hr, Jr, Kr, Xr, Yr, Qr, Zr, at, et, rt, tt, st, ot, ct, it, lt, nt, _t, ft, yt, pt, dt, kt, gt, ht, mt, ut, wt, bt, zt, vt, jt, xt, qt, At, St, Ot, Et, It, Ft, Mt, Nt, Bt, Ut, Dt, Pt, Tt, $t, Rt, Ct, Lt, Wt, Gt, Vt, Ht, Jt, Kt, Xt, Yt, Qt, Zt, as, es, rs, ts, ss, os, cs, is, ls, ns, _s, fs, ys, ps, ds, ks, gs, hs, ms, us, ws, bs, zs, vs, js, xs, qs, As, Ss, Os, Es, Is, Fs, Ms, Ns, Bs, Us, Ds, Ps, Ts, $s, Rs, Cs, Ls, Ws, Gs, Vs, Hs, Js, Ks, Xs, Ys, Qs, Zs, ao, eo, ro, to, so, oo, co, io, lo, no, _o, fo, yo, po, ko, go, ho, mo, uo, wo, bo, zo, vo, jo, xo, qo, Ao, So, Oo, Eo, Io, Fo, Mo, No, Bo, Uo, Do, Po, To, $o, Ro, Co, Lo, Wo, Go, Vo, Ho, Jo, Ko, Xo, Yo, Qo, Zo, ac, ec, rc, tc, sc, oc, cc, ic, lc, nc, _c, fc, yc, pc, dc, kc, gc, hc, mc, uc, wc, bc, zc, vc, jc, xc, qc, Ac, Sc, Oc, Ec, Ic, Fc, Mc, Nc, Bc, Uc, Dc, Pc, Tc, $c, Rc, Cc, Lc, Wc, Gc, Vc, Hc, Jc, Kc, Xc, Yc, Qc, Zc, ai, ei, ri, ti, si, oi, ci, ii, li, ni, _i, fi, yi, pi, di, ki, gi, hi, mi, ui, wi, bi, zi, vi, ji, xi, qi, Ai, Si, Oi, Ei, Ii, Fi, Mi, Ni, Bi, Ui, Di, Pi, Ti, $i, Ri, Ci, Li, Wi, Gi, Vi, Hi, Ji, Ki, Xi, Yi, Qi, Zi, al, el, rl, tl, sl, ol, cl, il, ll, nl, _l, fl, yl, pl, dl, kl, gl, hl, ml, ul, wl, bl, zl, vl, jl, xl, ql, Al, Sl, Ol, El, Il, Fl, Ml, Nl, Bl, Ul, Dl, Pl, Tl, $l, Rl, Cl, Ll, Wl, Gl, Vl, Hl, Jl, Kl, Xl, Yl, Ql, Zl, an, en, rn, tn, sn, on, cn, ln, nn, _n, fn, yn, pn, dn, kn, gn, hn, mn, un, wn, bn, zn, vn, jn, xn, qn, An, Sn, On, En, In, Fn, Mn, Nn, Bn, Un, Dn, Pn, Tn, $n, Rn, Cn, Ln, Wn, Gn, Vn, Hn, Jn, Kn, Xn, Yn, Qn, Zn, a_, e_, r_, t_, s_, o_, c_, i_, l_, n_, __, f_, y_, p_, d_, k_, g_, h_, m_, u_, w_, b_, z_, v_, j_, x_, q_, A_, S_, O_, E_, I_, F_, M_, N_, B_, U_, D_, P_, T_, $_, R_, C_, L_, W_, G_, V_, H_, J_, K_, X_, Y_, Q_, Z_, af, ef, rf, tf, sf, of, cf, lf, nf, _f, ff, yf, pf, df, kf, gf, hf, mf, uf, wf, bf, zf, vf, jf, xf, qf, Af, Sf, Of, Ef, If, Ff, Mf, Nf, Bf, Uf, Df, Pf, Tf, $f, Rf, Cf, Lf, Wf, Gf, Vf, Hf, Jf, Kf, Xf, Yf, Qf, Zf, ay, ey, ry, ty, sy, oy, cy, iy, ly, ny, _y, fy, yy, py, dy, ky, gy, hy, my, uy, wy, by, zy, vy, jy, xy, qy, Ay, Sy, Oy, Ey, Iy, Fy, My, Ny, By, Uy, Dy, Py, Ty, $y, Ry, Cy, Ly, Wy, Gy, Vy, Hy, Jy, Ky, Xy, Yy, Qy, Zy, ap, ep, rp, tp, sp, op, cp, ip, lp, np, _p, fp, yp, pp, dp, kp, gp, hp, mp, up, wp, bp, zp, vp, jp, xp, qp, Ap, Sp, Op, Ep, Ip, Fp, Mp, Np, Bp, Up, Dp, Pp, Tp, $p, Rp, Cp, Lp, Wp, Gp, Vp, Hp, Jp, Kp, Xp, Yp, Qp, Zp, ad, ed, rd, td, sd, od, cd, id, ld, nd, _d, fd, yd, pd, dd, kd, gd, hd, md, ud, wd, bd, zd, vd, jd, xd, qd, Ad, Sd, Od, Ed, Id, Fd, Md, Nd, Bd, Ud, Dd, Pd, Td, $d, Rd, Cd, Ld, Wd, Gd, Vd, Hd, Jd, Kd, Xd, Yd, Qd, Zd, ak, ek, rk, tk, sk, ok, ck, ik, lk, nk, _k, fk, yk, pk, dk, kk, gk, hk, mk, uk, wk, bk, zk, vk, jk, xk, qk, Ak, Sk, Ok, Ek, Ik, Fk, Mk, Nk, Bk, Uk, Dk, Pk, Tk, $k, Rk, Ck, Lk, Wk, Gk, Vk, Hk, Jk, Kk, Xk, Yk, Qk, Zk, ag, eg, rg, tg, sg, og, cg, ig, lg, ng, _g, fg, yg, pg, dg, kg, gg, hg, mg, ug, wg, bg, zg, vg, jg, xg, qg, Ag, Sg, Og, Eg, Ig, Fg, Mg, Ng, Bg, Ug, Dg, Pg, Tg, $g, Rg, Cg, Lg, Wg, Gg, Vg, Hg, Jg, Kg, Xg, Yg, Qg, Zg, ah, eh, rh, th, sh, oh, ch, ih, lh, nh, _h, fh, yh, ph, dh, kh, gh, hh, mh, uh, wh, bh, zh, vh, jh, xh, qh, Ah, Sh, Oh, Eh, Ih, Fh, Mh, Nh, Bh, Uh, Dh, Ph, Th, $h, Rh, Ch, Lh, Wh, Gh, Vh, Hh, Jh, Kh, Xh, Yh, Qh, Zh, am, em, rm, tm, sm, om, cm, im, lm, nm, _m, fm, ym, pm, dm, km, gm, hm, mm, um, wm, bm, zm, vm, jm, xm, qm, Am, Sm, Om, Em, Im, Fm, Mm, Nm, Bm, Um, Dm, Pm, Tm, $m, Rm, Cm, Lm, Wm, Gm, Vm, Hm, Jm, Km, Xm, Ym, Qm, Zm, au, eu, ru, tu, su, ou, cu, iu, lu, nu, _u, fu, yu, pu, du, ku, gu, hu, mu, uu, wu, bu, zu, vu, ju, xu, qu, Au, Su, Ou, Eu, Iu, Fu, Mu, Nu, Bu, Uu, Du, Pu, Tu, $u, Ru, Cu, Lu, Wu, Gu, Vu, Hu, Ju, Ku, Xu, Yu, Qu, Zu, aw, ew, rw, tw, sw, ow, cw, iw, lw, nw, _w, fw, yw, pw, dw, kw, gw, hw, mw, uw, ww, bw, zw, vw, jw, xw, qw, Aw, Sw, Ow, Ew, Iw, Fw, Mw, Nw, Bw, Uw, Dw, Pw, Tw, $w, Rw, Cw, Lw, Ww, Gw, Vw, Hw, Jw, Kw, Xw, Yw, Qw, Zw, ab, eb, rb, tb, sb, ob, cb, ib, lb, nb, _b, fb, yb, pb, db, kb, gb, hb, mb, ub, wb, bb, zb, vb, jb, xb, qb, Ab, Sb, Ob, Eb, Ib, Fb, Mb, Nb, Bb, Ub, Db, Pb, Tb, $b, Rb, Cb, Lb, Wb, Gb, Vb, Hb, Jb, Kb, Xb, Yb, Qb, Zb, az, ez, rz, tz, sz, oz, cz, iz, lz, nz, _z, fz, yz, pz, dz, kz, gz, hz, mz, uz, wz, bz, zz, vz, jz, xz, qz, Az, Sz, Oz, Ez, Iz, Fz, Mz, Nz, Bz, Uz, Dz, Pz, Tz, $z, Rz, Cz, Lz, Wz, Gz, Vz, Hz, Jz, Kz, Xz, Yz, Qz, Zz, av, ev, rv, tv, sv, ov, cv, iv, lv, nv, _v, fv, yv, pv, dv, kv, gv, hv, mv, uv, wv, bv, zv, vv, jv, xv, qv, Av, Sv, Ov, Ev, Iv, Fv, Mv, Nv, Bv, Uv, Dv, Pv, Tv, $v, Rv, Cv, Lv, Wv, Gv, Vv, Hv, Jv, Kv, Xv, Yv, Qv, Zv, aj, ej, rj, tj, sj, oj, cj, ij, lj, nj, _j, fj, yj, pj, dj, kj, gj, hj, mj, uj, wj, bj, zj, vj, jj, xj, qj, Aj, Sj, Oj, Ej, Ij, Fj, Mj, Nj, Bj, Uj, Dj, Pj, Tj, $j, Rj, Cj, Lj, Wj, Gj, Vj, Hj, Jj, Kj, Xj, Yj, Qj, Zj, ax, ex, rx, tx, sx, ox, cx, ix, lx, nx, _x, fx, yx, px, dx, kx, gx, hx, mx, ux, wx, bx, zx, vx, jx, xx, qx, Ax, Sx, Ox, Ex, Ix, Fx, Mx, Nx, Bx, Ux, Dx, Px, Tx, $x, Rx, Cx, Lx, Wx, Gx, Vx, Hx, Jx, Kx, Xx, Yx, Qx, Zx, aq, eq, rq, tq, sq, oq, cq, iq, lq, nq, _q, fq, yq, pq, dq, kq, gq, hq, mq, uq, wq, bq, zq, vq, jq, xq, qq, Aq, Sq, Oq, Eq, Iq, Fq, Mq, Nq, Bq, Uq, Dq, Pq, Tq, $q, Rq, Cq, Lq, Wq, Gq, Vq, Hq, Jq, Kq, Xq, Yq, Qq, Zq, a1, e1, r1, t1, s1, o1, c1, i1, l1, n1, _1, f1, y1, p1, d1, k1, g1, h1, m1, u1, w1, b1, z1, v1, j1, x1, q1, A1, S1, O1, E1, I1, F1, M1, N1, B1, U1, D1, P1, T1, $1, R1, C1, L1, W1, G1, V1, H1, J1, K1, X1, Y1, Q1, Z1, a0, e0, r0, t0, s0, o0, c0, i0, l0, n0, _0, f0, y0, p0, d0, k0, g0, h0, m0, u0, w0, b0, z0, v0, A0, B0 = q0((() => {
	E = {
		keywords: [
			"face",
			"smile",
			"happy",
			"joy",
			":D",
			"grin"
		],
		char: "😀",
		fitzpatrick_scale: !1,
		category: "people"
	}, I = {
		keywords: [
			"face",
			"grimace",
			"teeth"
		],
		char: "😬",
		fitzpatrick_scale: !1,
		category: "people"
	}, F = {
		keywords: [
			"face",
			"happy",
			"smile",
			"joy",
			"kawaii"
		],
		char: "😁",
		fitzpatrick_scale: !1,
		category: "people"
	}, M = {
		keywords: [
			"face",
			"cry",
			"tears",
			"weep",
			"happy",
			"happytears",
			"haha"
		],
		char: "😂",
		fitzpatrick_scale: !1,
		category: "people"
	}, N = {
		keywords: [
			"face",
			"rolling",
			"floor",
			"laughing",
			"lol",
			"haha"
		],
		char: "🤣",
		fitzpatrick_scale: !1,
		category: "people"
	}, B = {
		keywords: [
			"face",
			"celebration",
			"woohoo"
		],
		char: "🥳",
		fitzpatrick_scale: !1,
		category: "people"
	}, U = {
		keywords: [
			"face",
			"happy",
			"joy",
			"haha",
			":D",
			":)",
			"smile",
			"funny"
		],
		char: "😃",
		fitzpatrick_scale: !1,
		category: "people"
	}, D = {
		keywords: [
			"face",
			"happy",
			"joy",
			"funny",
			"haha",
			"laugh",
			"like",
			":D",
			":)"
		],
		char: "😄",
		fitzpatrick_scale: !1,
		category: "people"
	}, P = {
		keywords: [
			"face",
			"hot",
			"happy",
			"laugh",
			"sweat",
			"smile",
			"relief"
		],
		char: "😅",
		fitzpatrick_scale: !1,
		category: "people"
	}, T = {
		keywords: [
			"happy",
			"joy",
			"lol",
			"satisfied",
			"haha",
			"face",
			"glad",
			"XD",
			"laugh"
		],
		char: "😆",
		fitzpatrick_scale: !1,
		category: "people"
	}, $ = {
		keywords: [
			"face",
			"angel",
			"heaven",
			"halo"
		],
		char: "😇",
		fitzpatrick_scale: !1,
		category: "people"
	}, R = {
		keywords: [
			"face",
			"happy",
			"mischievous",
			"secret",
			";)",
			"smile",
			"eye"
		],
		char: "😉",
		fitzpatrick_scale: !1,
		category: "people"
	}, C = {
		keywords: [
			"face",
			"smile",
			"happy",
			"flushed",
			"crush",
			"embarrassed",
			"shy",
			"joy"
		],
		char: "😊",
		fitzpatrick_scale: !1,
		category: "people"
	}, L = {
		keywords: ["face", "smile"],
		char: "🙂",
		fitzpatrick_scale: !1,
		category: "people"
	}, W = {
		keywords: [
			"face",
			"flipped",
			"silly",
			"smile"
		],
		char: "🙃",
		fitzpatrick_scale: !1,
		category: "people"
	}, G = {
		keywords: [
			"face",
			"blush",
			"massage",
			"happiness"
		],
		char: "☺️",
		fitzpatrick_scale: !1,
		category: "people"
	}, V = {
		keywords: [
			"happy",
			"joy",
			"tongue",
			"smile",
			"face",
			"silly",
			"yummy",
			"nom",
			"delicious",
			"savouring"
		],
		char: "😋",
		fitzpatrick_scale: !1,
		category: "people"
	}, H = {
		keywords: [
			"face",
			"relaxed",
			"phew",
			"massage",
			"happiness"
		],
		char: "😌",
		fitzpatrick_scale: !1,
		category: "people"
	}, J = {
		keywords: [
			"face",
			"love",
			"like",
			"affection",
			"valentines",
			"infatuation",
			"crush",
			"heart"
		],
		char: "😍",
		fitzpatrick_scale: !1,
		category: "people"
	}, K = {
		keywords: [
			"face",
			"love",
			"like",
			"affection",
			"valentines",
			"infatuation",
			"crush",
			"hearts",
			"adore"
		],
		char: "🥰",
		fitzpatrick_scale: !1,
		category: "people"
	}, X = {
		keywords: [
			"face",
			"love",
			"like",
			"affection",
			"valentines",
			"infatuation",
			"kiss"
		],
		char: "😘",
		fitzpatrick_scale: !1,
		category: "people"
	}, Y = {
		keywords: [
			"love",
			"like",
			"face",
			"3",
			"valentines",
			"infatuation",
			"kiss"
		],
		char: "😗",
		fitzpatrick_scale: !1,
		category: "people"
	}, Q = {
		keywords: [
			"face",
			"affection",
			"valentines",
			"infatuation",
			"kiss"
		],
		char: "😙",
		fitzpatrick_scale: !1,
		category: "people"
	}, Z = {
		keywords: [
			"face",
			"love",
			"like",
			"affection",
			"valentines",
			"infatuation",
			"kiss"
		],
		char: "😚",
		fitzpatrick_scale: !1,
		category: "people"
	}, aa = {
		keywords: [
			"face",
			"prank",
			"childish",
			"playful",
			"mischievous",
			"smile",
			"wink",
			"tongue"
		],
		char: "😜",
		fitzpatrick_scale: !1,
		category: "people"
	}, ea = {
		keywords: [
			"face",
			"goofy",
			"crazy"
		],
		char: "🤪",
		fitzpatrick_scale: !1,
		category: "people"
	}, ra = {
		keywords: [
			"face",
			"distrust",
			"scepticism",
			"disapproval",
			"disbelief",
			"surprise"
		],
		char: "🤨",
		fitzpatrick_scale: !1,
		category: "people"
	}, ta = {
		keywords: [
			"face",
			"stuffy",
			"wealthy"
		],
		char: "🧐",
		fitzpatrick_scale: !1,
		category: "people"
	}, sa = {
		keywords: [
			"face",
			"prank",
			"playful",
			"mischievous",
			"smile",
			"tongue"
		],
		char: "😝",
		fitzpatrick_scale: !1,
		category: "people"
	}, oa = {
		keywords: [
			"face",
			"prank",
			"childish",
			"playful",
			"mischievous",
			"smile",
			"tongue"
		],
		char: "😛",
		fitzpatrick_scale: !1,
		category: "people"
	}, ca = {
		keywords: [
			"face",
			"rich",
			"dollar",
			"money"
		],
		char: "🤑",
		fitzpatrick_scale: !1,
		category: "people"
	}, ia = {
		keywords: [
			"face",
			"nerdy",
			"geek",
			"dork"
		],
		char: "🤓",
		fitzpatrick_scale: !1,
		category: "people"
	}, la = {
		keywords: [
			"face",
			"cool",
			"smile",
			"summer",
			"beach",
			"sunglass"
		],
		char: "😎",
		fitzpatrick_scale: !1,
		category: "people"
	}, na = {
		keywords: [
			"face",
			"smile",
			"starry",
			"eyes",
			"grinning"
		],
		char: "🤩",
		fitzpatrick_scale: !1,
		category: "people"
	}, _a = {
		keywords: ["face"],
		char: "🤡",
		fitzpatrick_scale: !1,
		category: "people"
	}, fa = {
		keywords: [
			"face",
			"cowgirl",
			"hat"
		],
		char: "🤠",
		fitzpatrick_scale: !1,
		category: "people"
	}, ya = {
		keywords: [
			"face",
			"smile",
			"hug"
		],
		char: "🤗",
		fitzpatrick_scale: !1,
		category: "people"
	}, pa = {
		keywords: [
			"face",
			"smile",
			"mean",
			"prank",
			"smug",
			"sarcasm"
		],
		char: "😏",
		fitzpatrick_scale: !1,
		category: "people"
	}, da = {
		keywords: ["face", "hellokitty"],
		char: "😶",
		fitzpatrick_scale: !1,
		category: "people"
	}, ka = {
		keywords: [
			"indifference",
			"meh",
			":|",
			"neutral"
		],
		char: "😐",
		fitzpatrick_scale: !1,
		category: "people"
	}, ga = {
		keywords: [
			"face",
			"indifferent",
			"-_-",
			"meh",
			"deadpan"
		],
		char: "😑",
		fitzpatrick_scale: !1,
		category: "people"
	}, ha = {
		keywords: [
			"indifference",
			"bored",
			"straight face",
			"serious",
			"sarcasm",
			"unimpressed",
			"skeptical",
			"dubious",
			"side_eye"
		],
		char: "😒",
		fitzpatrick_scale: !1,
		category: "people"
	}, ma = {
		keywords: [
			"face",
			"eyeroll",
			"frustrated"
		],
		char: "🙄",
		fitzpatrick_scale: !1,
		category: "people"
	}, ua = {
		keywords: [
			"face",
			"hmmm",
			"think",
			"consider"
		],
		char: "🤔",
		fitzpatrick_scale: !1,
		category: "people"
	}, wa = {
		keywords: [
			"face",
			"lie",
			"pinocchio"
		],
		char: "🤥",
		fitzpatrick_scale: !1,
		category: "people"
	}, ba = {
		keywords: [
			"face",
			"whoops",
			"shock",
			"surprise"
		],
		char: "🤭",
		fitzpatrick_scale: !1,
		category: "people"
	}, za = {
		keywords: [
			"face",
			"quiet",
			"shhh"
		],
		char: "🤫",
		fitzpatrick_scale: !1,
		category: "people"
	}, va = {
		keywords: [
			"face",
			"swearing",
			"cursing",
			"cussing",
			"profanity",
			"expletive"
		],
		char: "🤬",
		fitzpatrick_scale: !1,
		category: "people"
	}, ja = {
		keywords: [
			"face",
			"shocked",
			"mind",
			"blown"
		],
		char: "🤯",
		fitzpatrick_scale: !1,
		category: "people"
	}, xa = {
		keywords: [
			"face",
			"blush",
			"shy",
			"flattered"
		],
		char: "😳",
		fitzpatrick_scale: !1,
		category: "people"
	}, qa = {
		keywords: [
			"face",
			"sad",
			"upset",
			"depressed",
			":("
		],
		char: "😞",
		fitzpatrick_scale: !1,
		category: "people"
	}, Aa = {
		keywords: [
			"face",
			"concern",
			"nervous",
			":("
		],
		char: "😟",
		fitzpatrick_scale: !1,
		category: "people"
	}, Sa = {
		keywords: [
			"mad",
			"face",
			"annoyed",
			"frustrated"
		],
		char: "😠",
		fitzpatrick_scale: !1,
		category: "people"
	}, Oa = {
		keywords: [
			"angry",
			"mad",
			"hate",
			"despise"
		],
		char: "😡",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ea = {
		keywords: [
			"face",
			"sad",
			"depressed",
			"upset"
		],
		char: "😔",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ia = {
		keywords: [
			"face",
			"indifference",
			"huh",
			"weird",
			"hmmm",
			":/"
		],
		char: "😕",
		fitzpatrick_scale: !1,
		category: "people"
	}, Fa = {
		keywords: [
			"face",
			"frowning",
			"disappointed",
			"sad",
			"upset"
		],
		char: "🙁",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ma = {
		keywords: [
			"face",
			"sad",
			"upset",
			"frown"
		],
		char: "☹",
		fitzpatrick_scale: !1,
		category: "people"
	}, Na = {
		keywords: [
			"face",
			"sick",
			"no",
			"upset",
			"oops"
		],
		char: "😣",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ba = {
		keywords: [
			"face",
			"confused",
			"sick",
			"unwell",
			"oops",
			":S"
		],
		char: "😖",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ua = {
		keywords: [
			"sick",
			"whine",
			"upset",
			"frustrated"
		],
		char: "😫",
		fitzpatrick_scale: !1,
		category: "people"
	}, Da = {
		keywords: [
			"face",
			"tired",
			"sleepy",
			"sad",
			"frustrated",
			"upset"
		],
		char: "😩",
		fitzpatrick_scale: !1,
		category: "people"
	}, Pa = {
		keywords: [
			"face",
			"begging",
			"mercy"
		],
		char: "🥺",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ta = {
		keywords: [
			"face",
			"gas",
			"phew",
			"proud",
			"pride"
		],
		char: "😤",
		fitzpatrick_scale: !1,
		category: "people"
	}, $a = {
		keywords: [
			"face",
			"surprise",
			"impressed",
			"wow",
			"whoa",
			":O"
		],
		char: "😮",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ra = {
		keywords: [
			"face",
			"munch",
			"scared",
			"omg"
		],
		char: "😱",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ca = {
		keywords: [
			"face",
			"scared",
			"terrified",
			"nervous",
			"oops",
			"huh"
		],
		char: "😨",
		fitzpatrick_scale: !1,
		category: "people"
	}, La = {
		keywords: [
			"face",
			"nervous",
			"sweat"
		],
		char: "😰",
		fitzpatrick_scale: !1,
		category: "people"
	}, Wa = {
		keywords: [
			"face",
			"woo",
			"shh"
		],
		char: "😯",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ga = {
		keywords: [
			"face",
			"aw",
			"what"
		],
		char: "😦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Va = {
		keywords: [
			"face",
			"stunned",
			"nervous"
		],
		char: "😧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ha = {
		keywords: [
			"face",
			"tears",
			"sad",
			"depressed",
			"upset",
			":'("
		],
		char: "😢",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ja = {
		keywords: [
			"face",
			"phew",
			"sweat",
			"nervous"
		],
		char: "😥",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ka = {
		keywords: ["face"],
		char: "🤤",
		fitzpatrick_scale: !1,
		category: "people"
	}, Xa = {
		keywords: [
			"face",
			"tired",
			"rest",
			"nap"
		],
		char: "😪",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ya = {
		keywords: [
			"face",
			"hot",
			"sad",
			"tired",
			"exercise"
		],
		char: "😓",
		fitzpatrick_scale: !1,
		category: "people"
	}, Qa = {
		keywords: [
			"face",
			"feverish",
			"heat",
			"red",
			"sweating"
		],
		char: "🥵",
		fitzpatrick_scale: !1,
		category: "people"
	}, Za = {
		keywords: [
			"face",
			"blue",
			"freezing",
			"frozen",
			"frostbite",
			"icicles"
		],
		char: "🥶",
		fitzpatrick_scale: !1,
		category: "people"
	}, ae = {
		keywords: [
			"face",
			"cry",
			"tears",
			"sad",
			"upset",
			"depressed"
		],
		char: "😭",
		fitzpatrick_scale: !1,
		category: "people"
	}, ee = {
		keywords: [
			"spent",
			"unconscious",
			"xox",
			"dizzy"
		],
		char: "😵",
		fitzpatrick_scale: !1,
		category: "people"
	}, re = {
		keywords: [
			"face",
			"xox",
			"surprised",
			"poisoned"
		],
		char: "😲",
		fitzpatrick_scale: !1,
		category: "people"
	}, te = {
		keywords: [
			"face",
			"sealed",
			"zipper",
			"secret"
		],
		char: "🤐",
		fitzpatrick_scale: !1,
		category: "people"
	}, se = {
		keywords: [
			"face",
			"vomit",
			"gross",
			"green",
			"sick",
			"throw up",
			"ill"
		],
		char: "🤢",
		fitzpatrick_scale: !1,
		category: "people"
	}, oe = {
		keywords: [
			"face",
			"gesundheit",
			"sneeze",
			"sick",
			"allergy"
		],
		char: "🤧",
		fitzpatrick_scale: !1,
		category: "people"
	}, ce = {
		keywords: ["face", "sick"],
		char: "🤮",
		fitzpatrick_scale: !1,
		category: "people"
	}, ie = {
		keywords: [
			"face",
			"sick",
			"ill",
			"disease"
		],
		char: "😷",
		fitzpatrick_scale: !1,
		category: "people"
	}, le = {
		keywords: [
			"sick",
			"temperature",
			"thermometer",
			"cold",
			"fever"
		],
		char: "🤒",
		fitzpatrick_scale: !1,
		category: "people"
	}, ne = {
		keywords: [
			"injured",
			"clumsy",
			"bandage",
			"hurt"
		],
		char: "🤕",
		fitzpatrick_scale: !1,
		category: "people"
	}, _e = {
		keywords: [
			"face",
			"dizzy",
			"intoxicated",
			"tipsy",
			"wavy"
		],
		char: "🥴",
		fitzpatrick_scale: !1,
		category: "people"
	}, fe = {
		keywords: [
			"face",
			"tired",
			"sleepy",
			"night",
			"zzz"
		],
		char: "😴",
		fitzpatrick_scale: !1,
		category: "people"
	}, ye = {
		keywords: [
			"sleepy",
			"tired",
			"dream"
		],
		char: "💤",
		fitzpatrick_scale: !1,
		category: "people"
	}, pe = {
		keywords: [
			"hankey",
			"shitface",
			"fail",
			"turd",
			"shit"
		],
		char: "💩",
		fitzpatrick_scale: !1,
		category: "people"
	}, de = {
		keywords: ["devil", "horns"],
		char: "😈",
		fitzpatrick_scale: !1,
		category: "people"
	}, ke = {
		keywords: [
			"devil",
			"angry",
			"horns"
		],
		char: "👿",
		fitzpatrick_scale: !1,
		category: "people"
	}, ge = {
		keywords: [
			"monster",
			"red",
			"mask",
			"halloween",
			"scary",
			"creepy",
			"devil",
			"demon",
			"japanese",
			"ogre"
		],
		char: "👹",
		fitzpatrick_scale: !1,
		category: "people"
	}, he = {
		keywords: [
			"red",
			"evil",
			"mask",
			"monster",
			"scary",
			"creepy",
			"japanese",
			"goblin"
		],
		char: "👺",
		fitzpatrick_scale: !1,
		category: "people"
	}, me = {
		keywords: [
			"dead",
			"skeleton",
			"creepy",
			"death"
		],
		char: "💀",
		fitzpatrick_scale: !1,
		category: "people"
	}, ue = {
		keywords: [
			"halloween",
			"spooky",
			"scary"
		],
		char: "👻",
		fitzpatrick_scale: !1,
		category: "people"
	}, we = {
		keywords: [
			"UFO",
			"paul",
			"weird",
			"outer_space"
		],
		char: "👽",
		fitzpatrick_scale: !1,
		category: "people"
	}, be = {
		keywords: [
			"computer",
			"machine",
			"bot"
		],
		char: "🤖",
		fitzpatrick_scale: !1,
		category: "people"
	}, ze = {
		keywords: [
			"animal",
			"cats",
			"happy",
			"smile"
		],
		char: "😺",
		fitzpatrick_scale: !1,
		category: "people"
	}, ve = {
		keywords: [
			"animal",
			"cats",
			"smile"
		],
		char: "😸",
		fitzpatrick_scale: !1,
		category: "people"
	}, je = {
		keywords: [
			"animal",
			"cats",
			"haha",
			"happy",
			"tears"
		],
		char: "😹",
		fitzpatrick_scale: !1,
		category: "people"
	}, xe = {
		keywords: [
			"animal",
			"love",
			"like",
			"affection",
			"cats",
			"valentines",
			"heart"
		],
		char: "😻",
		fitzpatrick_scale: !1,
		category: "people"
	}, qe = {
		keywords: [
			"animal",
			"cats",
			"smirk"
		],
		char: "😼",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ae = {
		keywords: [
			"animal",
			"cats",
			"kiss"
		],
		char: "😽",
		fitzpatrick_scale: !1,
		category: "people"
	}, Se = {
		keywords: [
			"animal",
			"cats",
			"munch",
			"scared",
			"scream"
		],
		char: "🙀",
		fitzpatrick_scale: !1,
		category: "people"
	}, Oe = {
		keywords: [
			"animal",
			"tears",
			"weep",
			"sad",
			"cats",
			"upset",
			"cry"
		],
		char: "😿",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ee = {
		keywords: ["animal", "cats"],
		char: "😾",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ie = {
		keywords: [
			"hands",
			"gesture",
			"cupped",
			"prayer"
		],
		char: "🤲",
		fitzpatrick_scale: !0,
		category: "people"
	}, Fe = {
		keywords: [
			"gesture",
			"hooray",
			"yea",
			"celebration",
			"hands"
		],
		char: "🙌",
		fitzpatrick_scale: !0,
		category: "people"
	}, Me = {
		keywords: [
			"hands",
			"praise",
			"applause",
			"congrats",
			"yay"
		],
		char: "👏",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ne = {
		keywords: [
			"hands",
			"gesture",
			"goodbye",
			"solong",
			"farewell",
			"hello",
			"hi",
			"palm"
		],
		char: "👋",
		fitzpatrick_scale: !0,
		category: "people"
	}, Be = {
		keywords: ["hands", "gesture"],
		char: "🤙",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ue = {
		keywords: [
			"angry",
			"violence",
			"fist",
			"hit",
			"attack",
			"hand"
		],
		char: "👊",
		fitzpatrick_scale: !0,
		category: "people"
	}, De = {
		keywords: [
			"fingers",
			"hand",
			"grasp"
		],
		char: "✊",
		fitzpatrick_scale: !0,
		category: "people"
	}, Pe = {
		keywords: ["hand", "fistbump"],
		char: "🤛",
		fitzpatrick_scale: !0,
		category: "people"
	}, Te = {
		keywords: ["hand", "fistbump"],
		char: "🤜",
		fitzpatrick_scale: !0,
		category: "people"
	}, $e = {
		keywords: [
			"fingers",
			"ohyeah",
			"hand",
			"peace",
			"victory",
			"two"
		],
		char: "✌",
		fitzpatrick_scale: !0,
		category: "people"
	}, Re = {
		keywords: [
			"fingers",
			"limbs",
			"perfect",
			"ok",
			"okay"
		],
		char: "👌",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ce = {
		keywords: [
			"fingers",
			"stop",
			"highfive",
			"palm",
			"ban"
		],
		char: "✋",
		fitzpatrick_scale: !0,
		category: "people"
	}, Le = {
		keywords: [
			"fingers",
			"raised",
			"backhand"
		],
		char: "🤚",
		fitzpatrick_scale: !0,
		category: "people"
	}, We = {
		keywords: [
			"fingers",
			"butterfly",
			"hands",
			"open"
		],
		char: "👐",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ge = {
		keywords: [
			"arm",
			"flex",
			"hand",
			"summer",
			"strong",
			"biceps"
		],
		char: "💪",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ve = {
		keywords: [
			"please",
			"hope",
			"wish",
			"namaste",
			"highfive"
		],
		char: "🙏",
		fitzpatrick_scale: !0,
		category: "people"
	}, He = {
		keywords: ["kick", "stomp"],
		char: "🦶",
		fitzpatrick_scale: !0,
		category: "people"
	}, Je = {
		keywords: ["kick", "limb"],
		char: "🦵",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ke = {
		keywords: ["agreement", "shake"],
		char: "🤝",
		fitzpatrick_scale: !1,
		category: "people"
	}, Xe = {
		keywords: [
			"hand",
			"fingers",
			"direction",
			"up"
		],
		char: "☝",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ye = {
		keywords: [
			"fingers",
			"hand",
			"direction",
			"up"
		],
		char: "👆",
		fitzpatrick_scale: !0,
		category: "people"
	}, Qe = {
		keywords: [
			"fingers",
			"hand",
			"direction",
			"down"
		],
		char: "👇",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ze = {
		keywords: [
			"direction",
			"fingers",
			"hand",
			"left"
		],
		char: "👈",
		fitzpatrick_scale: !0,
		category: "people"
	}, ar = {
		keywords: [
			"fingers",
			"hand",
			"direction",
			"right"
		],
		char: "👉",
		fitzpatrick_scale: !0,
		category: "people"
	}, er = {
		keywords: [
			"hand",
			"fingers",
			"rude",
			"middle",
			"flipping"
		],
		char: "🖕",
		fitzpatrick_scale: !0,
		category: "people"
	}, rr = {
		keywords: [
			"hand",
			"fingers",
			"palm"
		],
		char: "🖐",
		fitzpatrick_scale: !0,
		category: "people"
	}, tr = {
		keywords: [
			"hand",
			"fingers",
			"gesture"
		],
		char: "🤟",
		fitzpatrick_scale: !0,
		category: "people"
	}, sr = {
		keywords: [
			"hand",
			"fingers",
			"evil_eye",
			"sign_of_horns",
			"rock_on"
		],
		char: "🤘",
		fitzpatrick_scale: !0,
		category: "people"
	}, or = {
		keywords: ["good", "lucky"],
		char: "🤞",
		fitzpatrick_scale: !0,
		category: "people"
	}, cr = {
		keywords: [
			"hand",
			"fingers",
			"spock",
			"star trek"
		],
		char: "🖖",
		fitzpatrick_scale: !0,
		category: "people"
	}, ir = {
		keywords: [
			"lower_left_ballpoint_pen",
			"stationery",
			"write",
			"compose"
		],
		char: "✍",
		fitzpatrick_scale: !0,
		category: "people"
	}, lr = {
		keywords: ["camera", "phone"],
		char: "🤳",
		fitzpatrick_scale: !0,
		category: "people"
	}, nr = {
		keywords: [
			"beauty",
			"manicure",
			"finger",
			"fashion",
			"nail"
		],
		char: "💅",
		fitzpatrick_scale: !0,
		category: "people"
	}, _r = {
		keywords: ["mouth", "kiss"],
		char: "👄",
		fitzpatrick_scale: !1,
		category: "people"
	}, fr = {
		keywords: ["teeth", "dentist"],
		char: "🦷",
		fitzpatrick_scale: !1,
		category: "people"
	}, yr = {
		keywords: ["mouth", "playful"],
		char: "👅",
		fitzpatrick_scale: !1,
		category: "people"
	}, pr = {
		keywords: [
			"face",
			"hear",
			"sound",
			"listen"
		],
		char: "👂",
		fitzpatrick_scale: !0,
		category: "people"
	}, dr = {
		keywords: ["smell", "sniff"],
		char: "👃",
		fitzpatrick_scale: !0,
		category: "people"
	}, kr = {
		keywords: [
			"face",
			"look",
			"see",
			"watch",
			"stare"
		],
		char: "👁",
		fitzpatrick_scale: !1,
		category: "people"
	}, gr = {
		keywords: [
			"look",
			"watch",
			"stalk",
			"peek",
			"see"
		],
		char: "👀",
		fitzpatrick_scale: !1,
		category: "people"
	}, hr = {
		keywords: ["smart", "intelligent"],
		char: "🧠",
		fitzpatrick_scale: !1,
		category: "people"
	}, mr = {
		keywords: [
			"user",
			"person",
			"human"
		],
		char: "👤",
		fitzpatrick_scale: !1,
		category: "people"
	}, ur = {
		keywords: [
			"user",
			"person",
			"human",
			"group",
			"team"
		],
		char: "👥",
		fitzpatrick_scale: !1,
		category: "people"
	}, wr = {
		keywords: [
			"user",
			"person",
			"human",
			"sing",
			"say",
			"talk"
		],
		char: "🗣",
		fitzpatrick_scale: !1,
		category: "people"
	}, br = {
		keywords: [
			"child",
			"boy",
			"girl",
			"toddler"
		],
		char: "👶",
		fitzpatrick_scale: !0,
		category: "people"
	}, zr = {
		keywords: ["gender-neutral", "young"],
		char: "🧒",
		fitzpatrick_scale: !0,
		category: "people"
	}, vr = {
		keywords: [
			"man",
			"male",
			"guy",
			"teenager"
		],
		char: "👦",
		fitzpatrick_scale: !0,
		category: "people"
	}, jr = {
		keywords: [
			"female",
			"woman",
			"teenager"
		],
		char: "👧",
		fitzpatrick_scale: !0,
		category: "people"
	}, xr = {
		keywords: ["gender-neutral", "person"],
		char: "🧑",
		fitzpatrick_scale: !0,
		category: "people"
	}, qr = {
		keywords: [
			"mustache",
			"father",
			"dad",
			"guy",
			"classy",
			"sir",
			"moustache"
		],
		char: "👨",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ar = {
		keywords: [
			"female",
			"girls",
			"lady"
		],
		char: "👩",
		fitzpatrick_scale: !0,
		category: "people"
	}, Sr = {
		keywords: [
			"woman",
			"female",
			"girl",
			"blonde",
			"person"
		],
		char: "👱‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Or = {
		keywords: [
			"man",
			"male",
			"boy",
			"blonde",
			"guy",
			"person"
		],
		char: "👱",
		fitzpatrick_scale: !0,
		category: "people"
	}, Er = {
		keywords: ["person", "bewhiskered"],
		char: "🧔",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ir = {
		keywords: [
			"human",
			"elder",
			"senior",
			"gender-neutral"
		],
		char: "🧓",
		fitzpatrick_scale: !0,
		category: "people"
	}, Fr = {
		keywords: [
			"human",
			"male",
			"men",
			"old",
			"elder",
			"senior"
		],
		char: "👴",
		fitzpatrick_scale: !0,
		category: "people"
	}, Mr = {
		keywords: [
			"human",
			"female",
			"women",
			"lady",
			"old",
			"elder",
			"senior"
		],
		char: "👵",
		fitzpatrick_scale: !0,
		category: "people"
	}, Nr = {
		keywords: [
			"male",
			"boy",
			"chinese"
		],
		char: "👲",
		fitzpatrick_scale: !0,
		category: "people"
	}, Br = {
		keywords: [
			"female",
			"hijab",
			"mantilla",
			"tichel"
		],
		char: "🧕",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ur = {
		keywords: [
			"female",
			"indian",
			"hinduism",
			"arabs",
			"woman"
		],
		char: "👳‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Dr = {
		keywords: [
			"male",
			"indian",
			"hinduism",
			"arabs"
		],
		char: "👳",
		fitzpatrick_scale: !0,
		category: "people"
	}, Pr = {
		keywords: [
			"woman",
			"police",
			"law",
			"legal",
			"enforcement",
			"arrest",
			"911",
			"female"
		],
		char: "👮‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Tr = {
		keywords: [
			"man",
			"police",
			"law",
			"legal",
			"enforcement",
			"arrest",
			"911"
		],
		char: "👮",
		fitzpatrick_scale: !0,
		category: "people"
	}, $r = {
		keywords: [
			"female",
			"human",
			"wip",
			"build",
			"construction",
			"worker",
			"labor",
			"woman"
		],
		char: "👷‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Rr = {
		keywords: [
			"male",
			"human",
			"wip",
			"guy",
			"build",
			"construction",
			"worker",
			"labor"
		],
		char: "👷",
		fitzpatrick_scale: !0,
		category: "people"
	}, Cr = {
		keywords: [
			"uk",
			"gb",
			"british",
			"female",
			"royal",
			"woman"
		],
		char: "💂‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Lr = {
		keywords: [
			"uk",
			"gb",
			"british",
			"male",
			"guy",
			"royal"
		],
		char: "💂",
		fitzpatrick_scale: !0,
		category: "people"
	}, Wr = {
		keywords: [
			"human",
			"spy",
			"detective",
			"female",
			"woman"
		],
		char: "🕵️‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Gr = {
		keywords: [
			"human",
			"spy",
			"detective"
		],
		char: "🕵",
		fitzpatrick_scale: !0,
		category: "people"
	}, Vr = {
		keywords: [
			"doctor",
			"nurse",
			"therapist",
			"healthcare",
			"woman",
			"human"
		],
		char: "👩‍⚕️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Hr = {
		keywords: [
			"doctor",
			"nurse",
			"therapist",
			"healthcare",
			"man",
			"human"
		],
		char: "👨‍⚕️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Jr = {
		keywords: [
			"rancher",
			"gardener",
			"woman",
			"human"
		],
		char: "👩‍🌾",
		fitzpatrick_scale: !0,
		category: "people"
	}, Kr = {
		keywords: [
			"rancher",
			"gardener",
			"man",
			"human"
		],
		char: "👨‍🌾",
		fitzpatrick_scale: !0,
		category: "people"
	}, Xr = {
		keywords: [
			"chef",
			"woman",
			"human"
		],
		char: "👩‍🍳",
		fitzpatrick_scale: !0,
		category: "people"
	}, Yr = {
		keywords: [
			"chef",
			"man",
			"human"
		],
		char: "👨‍🍳",
		fitzpatrick_scale: !0,
		category: "people"
	}, Qr = {
		keywords: [
			"graduate",
			"woman",
			"human"
		],
		char: "👩‍🎓",
		fitzpatrick_scale: !0,
		category: "people"
	}, Zr = {
		keywords: [
			"graduate",
			"man",
			"human"
		],
		char: "👨‍🎓",
		fitzpatrick_scale: !0,
		category: "people"
	}, at = {
		keywords: [
			"rockstar",
			"entertainer",
			"woman",
			"human"
		],
		char: "👩‍🎤",
		fitzpatrick_scale: !0,
		category: "people"
	}, et = {
		keywords: [
			"rockstar",
			"entertainer",
			"man",
			"human"
		],
		char: "👨‍🎤",
		fitzpatrick_scale: !0,
		category: "people"
	}, rt = {
		keywords: [
			"instructor",
			"professor",
			"woman",
			"human"
		],
		char: "👩‍🏫",
		fitzpatrick_scale: !0,
		category: "people"
	}, tt = {
		keywords: [
			"instructor",
			"professor",
			"man",
			"human"
		],
		char: "👨‍🏫",
		fitzpatrick_scale: !0,
		category: "people"
	}, st = {
		keywords: [
			"assembly",
			"industrial",
			"woman",
			"human"
		],
		char: "👩‍🏭",
		fitzpatrick_scale: !0,
		category: "people"
	}, ot = {
		keywords: [
			"assembly",
			"industrial",
			"man",
			"human"
		],
		char: "👨‍🏭",
		fitzpatrick_scale: !0,
		category: "people"
	}, ct = {
		keywords: [
			"coder",
			"developer",
			"engineer",
			"programmer",
			"software",
			"woman",
			"human",
			"laptop",
			"computer"
		],
		char: "👩‍💻",
		fitzpatrick_scale: !0,
		category: "people"
	}, it = {
		keywords: [
			"coder",
			"developer",
			"engineer",
			"programmer",
			"software",
			"man",
			"human",
			"laptop",
			"computer"
		],
		char: "👨‍💻",
		fitzpatrick_scale: !0,
		category: "people"
	}, lt = {
		keywords: [
			"business",
			"manager",
			"woman",
			"human"
		],
		char: "👩‍💼",
		fitzpatrick_scale: !0,
		category: "people"
	}, nt = {
		keywords: [
			"business",
			"manager",
			"man",
			"human"
		],
		char: "👨‍💼",
		fitzpatrick_scale: !0,
		category: "people"
	}, _t = {
		keywords: [
			"plumber",
			"woman",
			"human",
			"wrench"
		],
		char: "👩‍🔧",
		fitzpatrick_scale: !0,
		category: "people"
	}, ft = {
		keywords: [
			"plumber",
			"man",
			"human",
			"wrench"
		],
		char: "👨‍🔧",
		fitzpatrick_scale: !0,
		category: "people"
	}, yt = {
		keywords: [
			"biologist",
			"chemist",
			"engineer",
			"physicist",
			"woman",
			"human"
		],
		char: "👩‍🔬",
		fitzpatrick_scale: !0,
		category: "people"
	}, pt = {
		keywords: [
			"biologist",
			"chemist",
			"engineer",
			"physicist",
			"man",
			"human"
		],
		char: "👨‍🔬",
		fitzpatrick_scale: !0,
		category: "people"
	}, dt = {
		keywords: [
			"painter",
			"woman",
			"human"
		],
		char: "👩‍🎨",
		fitzpatrick_scale: !0,
		category: "people"
	}, kt = {
		keywords: [
			"painter",
			"man",
			"human"
		],
		char: "👨‍🎨",
		fitzpatrick_scale: !0,
		category: "people"
	}, gt = {
		keywords: [
			"fireman",
			"woman",
			"human"
		],
		char: "👩‍🚒",
		fitzpatrick_scale: !0,
		category: "people"
	}, ht = {
		keywords: [
			"fireman",
			"man",
			"human"
		],
		char: "👨‍🚒",
		fitzpatrick_scale: !0,
		category: "people"
	}, mt = {
		keywords: [
			"aviator",
			"plane",
			"woman",
			"human"
		],
		char: "👩‍✈️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ut = {
		keywords: [
			"aviator",
			"plane",
			"man",
			"human"
		],
		char: "👨‍✈️",
		fitzpatrick_scale: !0,
		category: "people"
	}, wt = {
		keywords: [
			"space",
			"rocket",
			"woman",
			"human"
		],
		char: "👩‍🚀",
		fitzpatrick_scale: !0,
		category: "people"
	}, bt = {
		keywords: [
			"space",
			"rocket",
			"man",
			"human"
		],
		char: "👨‍🚀",
		fitzpatrick_scale: !0,
		category: "people"
	}, zt = {
		keywords: [
			"justice",
			"court",
			"woman",
			"human"
		],
		char: "👩‍⚖️",
		fitzpatrick_scale: !0,
		category: "people"
	}, vt = {
		keywords: [
			"justice",
			"court",
			"man",
			"human"
		],
		char: "👨‍⚖️",
		fitzpatrick_scale: !0,
		category: "people"
	}, jt = {
		keywords: [
			"woman",
			"female",
			"good",
			"heroine",
			"superpowers"
		],
		char: "🦸‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, xt = {
		keywords: [
			"man",
			"male",
			"good",
			"hero",
			"superpowers"
		],
		char: "🦸‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, qt = {
		keywords: [
			"woman",
			"female",
			"evil",
			"bad",
			"criminal",
			"heroine",
			"superpowers"
		],
		char: "🦹‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, At = {
		keywords: [
			"man",
			"male",
			"evil",
			"bad",
			"criminal",
			"hero",
			"superpowers"
		],
		char: "🦹‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, St = {
		keywords: [
			"woman",
			"female",
			"xmas",
			"mother christmas"
		],
		char: "🤶",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ot = {
		keywords: [
			"festival",
			"man",
			"male",
			"xmas",
			"father christmas"
		],
		char: "🎅",
		fitzpatrick_scale: !0,
		category: "people"
	}, Et = {
		keywords: [
			"woman",
			"female",
			"mage",
			"witch"
		],
		char: "🧙‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, It = {
		keywords: [
			"man",
			"male",
			"mage",
			"sorcerer"
		],
		char: "🧙‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ft = {
		keywords: ["woman", "female"],
		char: "🧝‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Mt = {
		keywords: ["man", "male"],
		char: "🧝‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Nt = {
		keywords: ["woman", "female"],
		char: "🧛‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Bt = {
		keywords: [
			"man",
			"male",
			"dracula"
		],
		char: "🧛‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ut = {
		keywords: [
			"woman",
			"female",
			"undead",
			"walking dead"
		],
		char: "🧟‍♀️",
		fitzpatrick_scale: !1,
		category: "people"
	}, Dt = {
		keywords: [
			"man",
			"male",
			"dracula",
			"undead",
			"walking dead"
		],
		char: "🧟‍♂️",
		fitzpatrick_scale: !1,
		category: "people"
	}, Pt = {
		keywords: ["woman", "female"],
		char: "🧞‍♀️",
		fitzpatrick_scale: !1,
		category: "people"
	}, Tt = {
		keywords: ["man", "male"],
		char: "🧞‍♂️",
		fitzpatrick_scale: !1,
		category: "people"
	}, $t = {
		keywords: [
			"woman",
			"female",
			"merwoman",
			"ariel"
		],
		char: "🧜‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Rt = {
		keywords: [
			"man",
			"male",
			"triton"
		],
		char: "🧜‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ct = {
		keywords: ["woman", "female"],
		char: "🧚‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Lt = {
		keywords: ["man", "male"],
		char: "🧚‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Wt = {
		keywords: [
			"heaven",
			"wings",
			"halo"
		],
		char: "👼",
		fitzpatrick_scale: !0,
		category: "people"
	}, Gt = {
		keywords: ["baby"],
		char: "🤰",
		fitzpatrick_scale: !0,
		category: "people"
	}, Vt = {
		keywords: ["nursing", "baby"],
		char: "🤱",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ht = {
		keywords: [
			"girl",
			"woman",
			"female",
			"blond",
			"crown",
			"royal",
			"queen"
		],
		char: "👸",
		fitzpatrick_scale: !0,
		category: "people"
	}, Jt = {
		keywords: [
			"boy",
			"man",
			"male",
			"crown",
			"royal",
			"king"
		],
		char: "🤴",
		fitzpatrick_scale: !0,
		category: "people"
	}, Kt = {
		keywords: [
			"couple",
			"marriage",
			"wedding",
			"woman",
			"bride"
		],
		char: "👰",
		fitzpatrick_scale: !0,
		category: "people"
	}, Xt = {
		keywords: [
			"couple",
			"marriage",
			"wedding",
			"groom"
		],
		char: "🤵",
		fitzpatrick_scale: !0,
		category: "people"
	}, Yt = {
		keywords: [
			"woman",
			"walking",
			"exercise",
			"race",
			"running",
			"female"
		],
		char: "🏃‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Qt = {
		keywords: [
			"man",
			"walking",
			"exercise",
			"race",
			"running"
		],
		char: "🏃",
		fitzpatrick_scale: !0,
		category: "people"
	}, Zt = {
		keywords: [
			"human",
			"feet",
			"steps",
			"woman",
			"female"
		],
		char: "🚶‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, as = {
		keywords: [
			"human",
			"feet",
			"steps"
		],
		char: "🚶",
		fitzpatrick_scale: !0,
		category: "people"
	}, es = {
		keywords: [
			"female",
			"girl",
			"woman",
			"fun"
		],
		char: "💃",
		fitzpatrick_scale: !0,
		category: "people"
	}, rs = {
		keywords: [
			"male",
			"boy",
			"fun",
			"dancer"
		],
		char: "🕺",
		fitzpatrick_scale: !0,
		category: "people"
	}, ts = {
		keywords: [
			"female",
			"bunny",
			"women",
			"girls"
		],
		char: "👯",
		fitzpatrick_scale: !1,
		category: "people"
	}, ss = {
		keywords: [
			"male",
			"bunny",
			"men",
			"boys"
		],
		char: "👯‍♂️",
		fitzpatrick_scale: !1,
		category: "people"
	}, os = {
		keywords: [
			"pair",
			"people",
			"human",
			"love",
			"date",
			"dating",
			"like",
			"affection",
			"valentines",
			"marriage"
		],
		char: "👫",
		fitzpatrick_scale: !1,
		category: "people"
	}, cs = {
		keywords: [
			"pair",
			"couple",
			"love",
			"like",
			"bromance",
			"friendship",
			"people",
			"human"
		],
		char: "👬",
		fitzpatrick_scale: !1,
		category: "people"
	}, is = {
		keywords: [
			"pair",
			"friendship",
			"couple",
			"love",
			"like",
			"female",
			"people",
			"human"
		],
		char: "👭",
		fitzpatrick_scale: !1,
		category: "people"
	}, ls = {
		keywords: [
			"woman",
			"female",
			"girl"
		],
		char: "🙇‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ns = {
		keywords: [
			"man",
			"male",
			"boy"
		],
		char: "🙇",
		fitzpatrick_scale: !0,
		category: "people"
	}, _s = {
		keywords: [
			"man",
			"male",
			"boy",
			"disbelief"
		],
		char: "🤦‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, fs = {
		keywords: [
			"woman",
			"female",
			"girl",
			"disbelief"
		],
		char: "🤦‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ys = {
		keywords: [
			"woman",
			"female",
			"girl",
			"confused",
			"indifferent",
			"doubt"
		],
		char: "🤷",
		fitzpatrick_scale: !0,
		category: "people"
	}, ps = {
		keywords: [
			"man",
			"male",
			"boy",
			"confused",
			"indifferent",
			"doubt"
		],
		char: "🤷‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ds = {
		keywords: [
			"female",
			"girl",
			"woman",
			"human",
			"information"
		],
		char: "💁",
		fitzpatrick_scale: !0,
		category: "people"
	}, ks = {
		keywords: [
			"male",
			"boy",
			"man",
			"human",
			"information"
		],
		char: "💁‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, gs = {
		keywords: [
			"female",
			"girl",
			"woman",
			"nope"
		],
		char: "🙅",
		fitzpatrick_scale: !0,
		category: "people"
	}, hs = {
		keywords: [
			"male",
			"boy",
			"man",
			"nope"
		],
		char: "🙅‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ms = {
		keywords: [
			"women",
			"girl",
			"female",
			"pink",
			"human",
			"woman"
		],
		char: "🙆",
		fitzpatrick_scale: !0,
		category: "people"
	}, us = {
		keywords: [
			"men",
			"boy",
			"male",
			"blue",
			"human",
			"man"
		],
		char: "🙆‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, ws = {
		keywords: [
			"female",
			"girl",
			"woman"
		],
		char: "🙋",
		fitzpatrick_scale: !0,
		category: "people"
	}, bs = {
		keywords: [
			"male",
			"boy",
			"man"
		],
		char: "🙋‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, zs = {
		keywords: [
			"female",
			"girl",
			"woman"
		],
		char: "🙎",
		fitzpatrick_scale: !0,
		category: "people"
	}, vs = {
		keywords: [
			"male",
			"boy",
			"man"
		],
		char: "🙎‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, js = {
		keywords: [
			"female",
			"girl",
			"woman",
			"sad",
			"depressed",
			"discouraged",
			"unhappy"
		],
		char: "🙍",
		fitzpatrick_scale: !0,
		category: "people"
	}, xs = {
		keywords: [
			"male",
			"boy",
			"man",
			"sad",
			"depressed",
			"discouraged",
			"unhappy"
		],
		char: "🙍‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, qs = {
		keywords: [
			"female",
			"girl",
			"woman"
		],
		char: "💇",
		fitzpatrick_scale: !0,
		category: "people"
	}, As = {
		keywords: [
			"male",
			"boy",
			"man"
		],
		char: "💇‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Ss = {
		keywords: [
			"female",
			"girl",
			"woman",
			"head"
		],
		char: "💆",
		fitzpatrick_scale: !0,
		category: "people"
	}, Os = {
		keywords: [
			"male",
			"boy",
			"man",
			"head"
		],
		char: "💆‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Es = {
		keywords: [
			"female",
			"woman",
			"spa",
			"steamroom",
			"sauna"
		],
		char: "🧖‍♀️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Is = {
		keywords: [
			"male",
			"man",
			"spa",
			"steamroom",
			"sauna"
		],
		char: "🧖‍♂️",
		fitzpatrick_scale: !0,
		category: "people"
	}, Fs = {
		keywords: [
			"pair",
			"love",
			"like",
			"affection",
			"human",
			"dating",
			"valentines",
			"marriage"
		],
		char: "💑",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ms = {
		keywords: [
			"pair",
			"love",
			"like",
			"affection",
			"human",
			"dating",
			"valentines",
			"marriage"
		],
		char: "👩‍❤️‍👩",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ns = {
		keywords: [
			"pair",
			"love",
			"like",
			"affection",
			"human",
			"dating",
			"valentines",
			"marriage"
		],
		char: "👨‍❤️‍👨",
		fitzpatrick_scale: !1,
		category: "people"
	}, Bs = {
		keywords: [
			"pair",
			"valentines",
			"love",
			"like",
			"dating",
			"marriage"
		],
		char: "💏",
		fitzpatrick_scale: !1,
		category: "people"
	}, Us = {
		keywords: [
			"pair",
			"valentines",
			"love",
			"like",
			"dating",
			"marriage"
		],
		char: "👩‍❤️‍💋‍👩",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ds = {
		keywords: [
			"pair",
			"valentines",
			"love",
			"like",
			"dating",
			"marriage"
		],
		char: "👨‍❤️‍💋‍👨",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ps = {
		keywords: [
			"home",
			"parents",
			"child",
			"mom",
			"dad",
			"father",
			"mother",
			"people",
			"human"
		],
		char: "👪",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ts = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"child"
		],
		char: "👨‍👩‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, $s = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👩‍👧‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Rs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👩‍👦‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Cs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👩‍👧‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ls = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👩‍👩‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ws = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👩‍👩‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Gs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👩‍👩‍👧‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Vs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👩‍👩‍👦‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Hs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👩‍👩‍👧‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Js = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👨‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ks = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👨‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Xs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👨‍👧‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ys = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👨‍👦‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Qs = {
		keywords: [
			"home",
			"parents",
			"people",
			"human",
			"children"
		],
		char: "👨‍👨‍👧‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, Zs = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"child"
		],
		char: "👩‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, ao = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"child"
		],
		char: "👩‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, eo = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👩‍👧‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, ro = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👩‍👦‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, to = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👩‍👧‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, so = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"child"
		],
		char: "👨‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, oo = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"child"
		],
		char: "👨‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, co = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👨‍👧‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, io = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👨‍👦‍👦",
		fitzpatrick_scale: !1,
		category: "people"
	}, lo = {
		keywords: [
			"home",
			"parent",
			"people",
			"human",
			"children"
		],
		char: "👨‍👧‍👧",
		fitzpatrick_scale: !1,
		category: "people"
	}, no = {
		keywords: [
			"ball",
			"crochet",
			"knit"
		],
		char: "🧶",
		fitzpatrick_scale: !1,
		category: "people"
	}, _o = {
		keywords: [
			"needle",
			"sewing",
			"spool",
			"string"
		],
		char: "🧵",
		fitzpatrick_scale: !1,
		category: "people"
	}, fo = {
		keywords: ["jacket"],
		char: "🧥",
		fitzpatrick_scale: !1,
		category: "people"
	}, yo = {
		keywords: [
			"doctor",
			"experiment",
			"scientist",
			"chemist"
		],
		char: "🥼",
		fitzpatrick_scale: !1,
		category: "people"
	}, po = {
		keywords: [
			"fashion",
			"shopping_bags",
			"female"
		],
		char: "👚",
		fitzpatrick_scale: !1,
		category: "people"
	}, ko = {
		keywords: [
			"fashion",
			"cloth",
			"casual",
			"shirt",
			"tee"
		],
		char: "👕",
		fitzpatrick_scale: !1,
		category: "people"
	}, go = {
		keywords: ["fashion", "shopping"],
		char: "👖",
		fitzpatrick_scale: !1,
		category: "people"
	}, ho = {
		keywords: [
			"shirt",
			"suitup",
			"formal",
			"fashion",
			"cloth",
			"business"
		],
		char: "👔",
		fitzpatrick_scale: !1,
		category: "people"
	}, mo = {
		keywords: [
			"clothes",
			"fashion",
			"shopping"
		],
		char: "👗",
		fitzpatrick_scale: !1,
		category: "people"
	}, uo = {
		keywords: [
			"swimming",
			"female",
			"woman",
			"girl",
			"fashion",
			"beach",
			"summer"
		],
		char: "👙",
		fitzpatrick_scale: !1,
		category: "people"
	}, wo = {
		keywords: [
			"dress",
			"fashion",
			"women",
			"female",
			"japanese"
		],
		char: "👘",
		fitzpatrick_scale: !1,
		category: "people"
	}, bo = {
		keywords: [
			"female",
			"girl",
			"fashion",
			"woman"
		],
		char: "💄",
		fitzpatrick_scale: !1,
		category: "people"
	}, zo = {
		keywords: [
			"face",
			"lips",
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💋",
		fitzpatrick_scale: !1,
		category: "people"
	}, vo = {
		keywords: [
			"feet",
			"tracking",
			"walking",
			"beach"
		],
		char: "👣",
		fitzpatrick_scale: !1,
		category: "people"
	}, jo = {
		keywords: [
			"ballet",
			"slip-on",
			"slipper"
		],
		char: "🥿",
		fitzpatrick_scale: !1,
		category: "people"
	}, xo = {
		keywords: [
			"fashion",
			"shoes",
			"female",
			"pumps",
			"stiletto"
		],
		char: "👠",
		fitzpatrick_scale: !1,
		category: "people"
	}, qo = {
		keywords: [
			"shoes",
			"fashion",
			"flip flops"
		],
		char: "👡",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ao = {
		keywords: ["shoes", "fashion"],
		char: "👢",
		fitzpatrick_scale: !1,
		category: "people"
	}, So = {
		keywords: ["fashion", "male"],
		char: "👞",
		fitzpatrick_scale: !1,
		category: "people"
	}, Oo = {
		keywords: [
			"shoes",
			"sports",
			"sneakers"
		],
		char: "👟",
		fitzpatrick_scale: !1,
		category: "people"
	}, Eo = {
		keywords: [
			"backpacking",
			"camping",
			"hiking"
		],
		char: "🥾",
		fitzpatrick_scale: !1,
		category: "people"
	}, Io = {
		keywords: ["stockings", "clothes"],
		char: "🧦",
		fitzpatrick_scale: !1,
		category: "people"
	}, Fo = {
		keywords: [
			"hands",
			"winter",
			"clothes"
		],
		char: "🧤",
		fitzpatrick_scale: !1,
		category: "people"
	}, Mo = {
		keywords: [
			"neck",
			"winter",
			"clothes"
		],
		char: "🧣",
		fitzpatrick_scale: !1,
		category: "people"
	}, No = {
		keywords: [
			"fashion",
			"accessories",
			"female",
			"lady",
			"spring"
		],
		char: "👒",
		fitzpatrick_scale: !1,
		category: "people"
	}, Bo = {
		keywords: [
			"magic",
			"gentleman",
			"classy",
			"circus"
		],
		char: "🎩",
		fitzpatrick_scale: !1,
		category: "people"
	}, Uo = {
		keywords: ["cap", "baseball"],
		char: "🧢",
		fitzpatrick_scale: !1,
		category: "people"
	}, Do = {
		keywords: ["construction", "build"],
		char: "⛑",
		fitzpatrick_scale: !1,
		category: "people"
	}, Po = {
		keywords: [
			"school",
			"college",
			"degree",
			"university",
			"graduation",
			"cap",
			"hat",
			"legal",
			"learn",
			"education"
		],
		char: "🎓",
		fitzpatrick_scale: !1,
		category: "people"
	}, To = {
		keywords: [
			"king",
			"kod",
			"leader",
			"royalty",
			"lord"
		],
		char: "👑",
		fitzpatrick_scale: !1,
		category: "people"
	}, $o = {
		keywords: [
			"student",
			"education",
			"bag",
			"backpack"
		],
		char: "🎒",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ro = {
		keywords: ["packing", "travel"],
		char: "🧳",
		fitzpatrick_scale: !1,
		category: "people"
	}, Co = {
		keywords: [
			"bag",
			"accessories",
			"shopping"
		],
		char: "👝",
		fitzpatrick_scale: !1,
		category: "people"
	}, Lo = {
		keywords: [
			"fashion",
			"accessories",
			"money",
			"sales",
			"shopping"
		],
		char: "👛",
		fitzpatrick_scale: !1,
		category: "people"
	}, Wo = {
		keywords: [
			"fashion",
			"accessory",
			"accessories",
			"shopping"
		],
		char: "👜",
		fitzpatrick_scale: !1,
		category: "people"
	}, Go = {
		keywords: [
			"business",
			"documents",
			"work",
			"law",
			"legal",
			"job",
			"career"
		],
		char: "💼",
		fitzpatrick_scale: !1,
		category: "people"
	}, Vo = {
		keywords: [
			"fashion",
			"accessories",
			"eyesight",
			"nerdy",
			"dork",
			"geek"
		],
		char: "👓",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ho = {
		keywords: [
			"face",
			"cool",
			"accessories"
		],
		char: "🕶",
		fitzpatrick_scale: !1,
		category: "people"
	}, Jo = {
		keywords: [
			"eyes",
			"protection",
			"safety"
		],
		char: "🥽",
		fitzpatrick_scale: !1,
		category: "people"
	}, Ko = {
		keywords: [
			"wedding",
			"propose",
			"marriage",
			"valentines",
			"diamond",
			"fashion",
			"jewelry",
			"gem",
			"engagement"
		],
		char: "💍",
		fitzpatrick_scale: !1,
		category: "people"
	}, Xo = {
		keywords: [
			"weather",
			"rain",
			"drizzle"
		],
		char: "🌂",
		fitzpatrick_scale: !1,
		category: "people"
	}, Yo = {
		keywords: [
			"animal",
			"friend",
			"nature",
			"woof",
			"puppy",
			"pet",
			"faithful"
		],
		char: "🐶",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Qo = {
		keywords: [
			"animal",
			"meow",
			"nature",
			"pet",
			"kitten"
		],
		char: "🐱",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Zo = {
		keywords: [
			"animal",
			"nature",
			"cheese_wedge",
			"rodent"
		],
		char: "🐭",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ac = {
		keywords: ["animal", "nature"],
		char: "🐹",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ec = {
		keywords: [
			"animal",
			"nature",
			"pet",
			"spring",
			"magic",
			"bunny"
		],
		char: "🐰",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, rc = {
		keywords: [
			"animal",
			"nature",
			"face"
		],
		char: "🦊",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, tc = {
		keywords: [
			"animal",
			"nature",
			"wild"
		],
		char: "🐻",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, sc = {
		keywords: [
			"animal",
			"nature",
			"panda"
		],
		char: "🐼",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, oc = {
		keywords: ["animal", "nature"],
		char: "🐨",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, cc = {
		keywords: [
			"animal",
			"cat",
			"danger",
			"wild",
			"nature",
			"roar"
		],
		char: "🐯",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ic = {
		keywords: ["animal", "nature"],
		char: "🦁",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, lc = {
		keywords: [
			"beef",
			"ox",
			"animal",
			"nature",
			"moo",
			"milk"
		],
		char: "🐮",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, nc = {
		keywords: [
			"animal",
			"oink",
			"nature"
		],
		char: "🐷",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, _c = {
		keywords: ["animal", "oink"],
		char: "🐽",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, fc = {
		keywords: [
			"animal",
			"nature",
			"croak",
			"toad"
		],
		char: "🐸",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, yc = {
		keywords: [
			"animal",
			"nature",
			"ocean",
			"sea"
		],
		char: "🦑",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, pc = {
		keywords: [
			"animal",
			"creature",
			"ocean",
			"sea",
			"nature",
			"beach"
		],
		char: "🐙",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, dc = {
		keywords: [
			"animal",
			"ocean",
			"nature",
			"seafood"
		],
		char: "🦐",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, kc = {
		keywords: [
			"animal",
			"nature",
			"circus"
		],
		char: "🐵",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, gc = {
		keywords: [
			"animal",
			"nature",
			"circus"
		],
		char: "🦍",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, hc = {
		keywords: [
			"monkey",
			"animal",
			"nature",
			"haha"
		],
		char: "🙈",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, mc = {
		keywords: [
			"animal",
			"monkey",
			"nature"
		],
		char: "🙉",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, uc = {
		keywords: [
			"monkey",
			"animal",
			"nature",
			"omg"
		],
		char: "🙊",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, wc = {
		keywords: [
			"animal",
			"nature",
			"banana",
			"circus"
		],
		char: "🐒",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, bc = {
		keywords: [
			"animal",
			"cluck",
			"nature",
			"bird"
		],
		char: "🐔",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, zc = {
		keywords: ["animal", "nature"],
		char: "🐧",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, vc = {
		keywords: [
			"animal",
			"nature",
			"fly",
			"tweet",
			"spring"
		],
		char: "🐦",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, jc = {
		keywords: [
			"animal",
			"chicken",
			"bird"
		],
		char: "🐤",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, xc = {
		keywords: [
			"animal",
			"chicken",
			"egg",
			"born",
			"baby",
			"bird"
		],
		char: "🐣",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, qc = {
		keywords: [
			"animal",
			"chicken",
			"baby",
			"bird"
		],
		char: "🐥",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ac = {
		keywords: [
			"animal",
			"nature",
			"bird",
			"mallard"
		],
		char: "🦆",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Sc = {
		keywords: [
			"animal",
			"nature",
			"bird"
		],
		char: "🦅",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Oc = {
		keywords: [
			"animal",
			"nature",
			"bird",
			"hoot"
		],
		char: "🦉",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ec = {
		keywords: [
			"animal",
			"nature",
			"blind",
			"vampire"
		],
		char: "🦇",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ic = {
		keywords: [
			"animal",
			"nature",
			"wild"
		],
		char: "🐺",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Fc = {
		keywords: ["animal", "nature"],
		char: "🐗",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Mc = {
		keywords: [
			"animal",
			"brown",
			"nature"
		],
		char: "🐴",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Nc = {
		keywords: [
			"animal",
			"nature",
			"mystical"
		],
		char: "🦄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Bc = {
		keywords: [
			"animal",
			"insect",
			"nature",
			"bug",
			"spring",
			"honey"
		],
		char: "🐝",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Uc = {
		keywords: [
			"animal",
			"insect",
			"nature",
			"worm"
		],
		char: "🐛",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Dc = {
		keywords: [
			"animal",
			"insect",
			"nature",
			"caterpillar"
		],
		char: "🦋",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Pc = {
		keywords: [
			"slow",
			"animal",
			"shell"
		],
		char: "🐌",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Tc = {
		keywords: [
			"animal",
			"insect",
			"nature",
			"ladybug"
		],
		char: "🐞",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, $c = {
		keywords: [
			"animal",
			"insect",
			"nature",
			"bug"
		],
		char: "🐜",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Rc = {
		keywords: [
			"animal",
			"cricket",
			"chirp"
		],
		char: "🦗",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Cc = {
		keywords: ["animal", "arachnid"],
		char: "🕷",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Lc = {
		keywords: ["animal", "arachnid"],
		char: "🦂",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Wc = {
		keywords: ["animal", "crustacean"],
		char: "🦀",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Gc = {
		keywords: [
			"animal",
			"evil",
			"nature",
			"hiss",
			"python"
		],
		char: "🐍",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Vc = {
		keywords: [
			"animal",
			"nature",
			"reptile"
		],
		char: "🦎",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Hc = {
		keywords: [
			"animal",
			"nature",
			"dinosaur",
			"brachiosaurus",
			"brontosaurus",
			"diplodocus",
			"extinct"
		],
		char: "🦕",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Jc = {
		keywords: [
			"animal",
			"slow",
			"nature",
			"tortoise"
		],
		char: "🐢",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Kc = {
		keywords: [
			"animal",
			"swim",
			"ocean",
			"beach",
			"nemo"
		],
		char: "🐠",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Xc = {
		keywords: [
			"animal",
			"food",
			"nature"
		],
		char: "🐟",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Yc = {
		keywords: [
			"animal",
			"nature",
			"food",
			"sea",
			"ocean"
		],
		char: "🐡",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Qc = {
		keywords: [
			"animal",
			"nature",
			"fish",
			"sea",
			"ocean",
			"flipper",
			"fins",
			"beach"
		],
		char: "🐬",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Zc = {
		keywords: [
			"animal",
			"nature",
			"fish",
			"sea",
			"ocean",
			"jaws",
			"fins",
			"beach"
		],
		char: "🦈",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ai = {
		keywords: [
			"animal",
			"nature",
			"sea",
			"ocean"
		],
		char: "🐳",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ei = {
		keywords: [
			"animal",
			"nature",
			"sea",
			"ocean"
		],
		char: "🐋",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ri = {
		keywords: [
			"animal",
			"nature",
			"reptile",
			"lizard",
			"alligator"
		],
		char: "🐊",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ti = {
		keywords: ["animal", "nature"],
		char: "🐆",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, si = {
		keywords: [
			"animal",
			"nature",
			"stripes",
			"safari"
		],
		char: "🦓",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, oi = {
		keywords: [
			"animal",
			"nature",
			"roar"
		],
		char: "🐅",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ci = {
		keywords: [
			"animal",
			"nature",
			"ox",
			"cow"
		],
		char: "🐃",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ii = {
		keywords: [
			"animal",
			"cow",
			"beef"
		],
		char: "🐂",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, li = {
		keywords: [
			"beef",
			"ox",
			"animal",
			"nature",
			"moo",
			"milk"
		],
		char: "🐄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ni = {
		keywords: [
			"animal",
			"nature",
			"horns",
			"venison"
		],
		char: "🦌",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, _i = {
		keywords: [
			"animal",
			"hot",
			"desert",
			"hump"
		],
		char: "🐪",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, fi = {
		keywords: [
			"animal",
			"nature",
			"hot",
			"desert",
			"hump"
		],
		char: "🐫",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, yi = {
		keywords: [
			"animal",
			"nature",
			"spots",
			"safari"
		],
		char: "🦒",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, pi = {
		keywords: [
			"animal",
			"nature",
			"nose",
			"th",
			"circus"
		],
		char: "🐘",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, di = {
		keywords: [
			"animal",
			"nature",
			"horn"
		],
		char: "🦏",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ki = {
		keywords: ["animal", "nature"],
		char: "🐐",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, gi = {
		keywords: [
			"animal",
			"sheep",
			"nature"
		],
		char: "🐏",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, hi = {
		keywords: [
			"animal",
			"nature",
			"wool",
			"shipit"
		],
		char: "🐑",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, mi = {
		keywords: [
			"animal",
			"gamble",
			"luck"
		],
		char: "🐎",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ui = {
		keywords: ["animal", "nature"],
		char: "🐖",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, wi = {
		keywords: [
			"animal",
			"mouse",
			"rodent"
		],
		char: "🐀",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, bi = {
		keywords: [
			"animal",
			"nature",
			"rodent"
		],
		char: "🐁",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, zi = {
		keywords: [
			"animal",
			"nature",
			"chicken"
		],
		char: "🐓",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, vi = {
		keywords: ["animal", "bird"],
		char: "🦃",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ji = {
		keywords: ["animal", "bird"],
		char: "🕊",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, xi = {
		keywords: [
			"animal",
			"nature",
			"friend",
			"doge",
			"pet",
			"faithful"
		],
		char: "🐕",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, qi = {
		keywords: [
			"dog",
			"animal",
			"101",
			"nature",
			"pet"
		],
		char: "🐩",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ai = {
		keywords: [
			"animal",
			"meow",
			"pet",
			"cats"
		],
		char: "🐈",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Si = {
		keywords: [
			"animal",
			"nature",
			"pet",
			"magic",
			"spring"
		],
		char: "🐇",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Oi = {
		keywords: [
			"animal",
			"nature",
			"rodent",
			"squirrel"
		],
		char: "🐿",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ei = {
		keywords: [
			"animal",
			"nature",
			"spiny"
		],
		char: "🦔",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ii = {
		keywords: ["animal", "nature"],
		char: "🦝",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Fi = {
		keywords: [
			"animal",
			"nature",
			"alpaca"
		],
		char: "🦙",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Mi = {
		keywords: ["animal", "nature"],
		char: "🦛",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ni = {
		keywords: [
			"animal",
			"nature",
			"australia",
			"joey",
			"hop",
			"marsupial"
		],
		char: "🦘",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Bi = {
		keywords: [
			"animal",
			"nature",
			"honey"
		],
		char: "🦡",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ui = {
		keywords: [
			"animal",
			"nature",
			"bird"
		],
		char: "🦢",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Di = {
		keywords: [
			"animal",
			"nature",
			"peahen",
			"bird"
		],
		char: "🦚",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Pi = {
		keywords: [
			"animal",
			"nature",
			"bird",
			"pirate",
			"talk"
		],
		char: "🦜",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ti = {
		keywords: [
			"animal",
			"nature",
			"bisque",
			"claws",
			"seafood"
		],
		char: "🦞",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, $i = {
		keywords: [
			"animal",
			"nature",
			"insect",
			"malaria"
		],
		char: "🦟",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ri = {
		keywords: [
			"animal",
			"tracking",
			"footprints",
			"dog",
			"cat",
			"pet",
			"feet"
		],
		char: "🐾",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ci = {
		keywords: [
			"animal",
			"myth",
			"nature",
			"chinese",
			"green"
		],
		char: "🐉",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Li = {
		keywords: [
			"animal",
			"myth",
			"nature",
			"chinese",
			"green"
		],
		char: "🐲",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Wi = {
		keywords: [
			"vegetable",
			"plant",
			"nature"
		],
		char: "🌵",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Gi = {
		keywords: [
			"festival",
			"vacation",
			"december",
			"xmas",
			"celebration"
		],
		char: "🎄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Vi = {
		keywords: ["plant", "nature"],
		char: "🌲",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Hi = {
		keywords: ["plant", "nature"],
		char: "🌳",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ji = {
		keywords: [
			"plant",
			"vegetable",
			"nature",
			"summer",
			"beach",
			"mojito",
			"tropical"
		],
		char: "🌴",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ki = {
		keywords: [
			"plant",
			"nature",
			"grass",
			"lawn",
			"spring"
		],
		char: "🌱",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Xi = {
		keywords: [
			"vegetable",
			"plant",
			"medicine",
			"weed",
			"grass",
			"lawn"
		],
		char: "🌿",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Yi = {
		keywords: [
			"vegetable",
			"plant",
			"nature",
			"irish",
			"clover"
		],
		char: "☘",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Qi = {
		keywords: [
			"vegetable",
			"plant",
			"nature",
			"lucky",
			"irish"
		],
		char: "🍀",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Zi = {
		keywords: [
			"plant",
			"nature",
			"vegetable",
			"panda",
			"pine_decoration"
		],
		char: "🎍",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, al = {
		keywords: [
			"plant",
			"nature",
			"branch",
			"summer"
		],
		char: "🎋",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, el = {
		keywords: [
			"nature",
			"plant",
			"tree",
			"vegetable",
			"grass",
			"lawn",
			"spring"
		],
		char: "🍃",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, rl = {
		keywords: [
			"nature",
			"plant",
			"vegetable",
			"leaves"
		],
		char: "🍂",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, tl = {
		keywords: [
			"nature",
			"plant",
			"vegetable",
			"ca",
			"fall"
		],
		char: "🍁",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, sl = {
		keywords: ["nature", "plant"],
		char: "🌾",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ol = {
		keywords: [
			"plant",
			"vegetable",
			"flowers",
			"beach"
		],
		char: "🌺",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, cl = {
		keywords: [
			"nature",
			"plant",
			"fall"
		],
		char: "🌻",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, il = {
		keywords: [
			"flowers",
			"valentines",
			"love",
			"spring"
		],
		char: "🌹",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ll = {
		keywords: [
			"plant",
			"nature",
			"flower"
		],
		char: "🥀",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, nl = {
		keywords: [
			"flowers",
			"plant",
			"nature",
			"summer",
			"spring"
		],
		char: "🌷",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, _l = {
		keywords: [
			"nature",
			"flowers",
			"yellow"
		],
		char: "🌼",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, fl = {
		keywords: [
			"nature",
			"plant",
			"spring",
			"flower"
		],
		char: "🌸",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, yl = {
		keywords: [
			"flowers",
			"nature",
			"spring"
		],
		char: "💐",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, pl = {
		keywords: ["plant", "vegetable"],
		char: "🍄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, dl = {
		keywords: ["food", "squirrel"],
		char: "🌰",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, kl = {
		keywords: [
			"halloween",
			"light",
			"pumpkin",
			"creepy",
			"fall"
		],
		char: "🎃",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, gl = {
		keywords: [
			"nature",
			"sea",
			"beach"
		],
		char: "🐚",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, hl = {
		keywords: [
			"animal",
			"insect",
			"arachnid",
			"silk"
		],
		char: "🕸",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ml = {
		keywords: [
			"globe",
			"world",
			"USA",
			"international"
		],
		char: "🌎",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ul = {
		keywords: [
			"globe",
			"world",
			"international"
		],
		char: "🌍",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, wl = {
		keywords: [
			"globe",
			"world",
			"east",
			"international"
		],
		char: "🌏",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, bl = {
		keywords: [
			"nature",
			"yellow",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌕",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, zl = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep",
			"waxing_gibbous_moon"
		],
		char: "🌖",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, vl = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌗",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, jl = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌘",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, xl = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌑",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ql = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌒",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Al = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌓",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Sl = {
		keywords: [
			"nature",
			"night",
			"sky",
			"gray",
			"twilight",
			"planet",
			"space",
			"evening",
			"sleep"
		],
		char: "🌔",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ol = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌚",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, El = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌝",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Il = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌛",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Fl = {
		keywords: [
			"nature",
			"twilight",
			"planet",
			"space",
			"night",
			"evening",
			"sleep"
		],
		char: "🌜",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ml = {
		keywords: [
			"nature",
			"morning",
			"sky"
		],
		char: "🌞",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Nl = {
		keywords: [
			"night",
			"sleep",
			"sky",
			"evening",
			"magic"
		],
		char: "🌙",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Bl = {
		keywords: ["night", "yellow"],
		char: "⭐",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ul = {
		keywords: [
			"night",
			"sparkle",
			"awesome",
			"good",
			"magic"
		],
		char: "🌟",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Dl = {
		keywords: [
			"star",
			"sparkle",
			"shoot",
			"magic"
		],
		char: "💫",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Pl = {
		keywords: [
			"stars",
			"shine",
			"shiny",
			"cool",
			"awesome",
			"good",
			"magic"
		],
		char: "✨",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Tl = {
		keywords: ["space"],
		char: "☄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, $l = {
		keywords: [
			"weather",
			"nature",
			"brightness",
			"summer",
			"beach",
			"spring"
		],
		char: "☀️",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Rl = {
		keywords: ["weather"],
		char: "🌤",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Cl = {
		keywords: [
			"weather",
			"nature",
			"cloudy",
			"morning",
			"fall",
			"spring"
		],
		char: "⛅",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ll = {
		keywords: ["weather"],
		char: "🌥",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Wl = {
		keywords: ["weather"],
		char: "🌦",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Gl = {
		keywords: ["weather", "sky"],
		char: "☁️",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Vl = {
		keywords: ["weather"],
		char: "🌧",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Hl = {
		keywords: ["weather", "lightning"],
		char: "⛈",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Jl = {
		keywords: ["weather", "thunder"],
		char: "🌩",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Kl = {
		keywords: [
			"thunder",
			"weather",
			"lightning bolt",
			"fast"
		],
		char: "⚡",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Xl = {
		keywords: [
			"hot",
			"cook",
			"flame"
		],
		char: "🔥",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Yl = {
		keywords: [
			"bomb",
			"explode",
			"explosion",
			"collision",
			"blown"
		],
		char: "💥",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Ql = {
		keywords: [
			"winter",
			"season",
			"cold",
			"weather",
			"christmas",
			"xmas"
		],
		char: "❄️",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, Zl = {
		keywords: ["weather"],
		char: "🌨",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, an = {
		keywords: [
			"winter",
			"season",
			"cold",
			"weather",
			"christmas",
			"xmas",
			"frozen",
			"without_snow"
		],
		char: "⛄",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, en = {
		keywords: [
			"winter",
			"season",
			"cold",
			"weather",
			"christmas",
			"xmas",
			"frozen"
		],
		char: "☃",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, rn = {
		keywords: ["gust", "air"],
		char: "🌬",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, tn = {
		keywords: [
			"wind",
			"air",
			"fast",
			"shoo",
			"fart",
			"smoke",
			"puff"
		],
		char: "💨",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, sn = {
		keywords: [
			"weather",
			"cyclone",
			"twister"
		],
		char: "🌪",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, on = {
		keywords: ["weather"],
		char: "🌫",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, cn = {
		keywords: ["weather", "spring"],
		char: "☂",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, ln = {
		keywords: [
			"rainy",
			"weather",
			"spring"
		],
		char: "☔",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, nn = {
		keywords: [
			"water",
			"drip",
			"faucet",
			"spring"
		],
		char: "💧",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, _n = {
		keywords: [
			"water",
			"drip",
			"oops"
		],
		char: "💦",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, fn = {
		keywords: [
			"sea",
			"water",
			"wave",
			"nature",
			"tsunami",
			"disaster"
		],
		char: "🌊",
		fitzpatrick_scale: !1,
		category: "animals_and_nature"
	}, yn = {
		keywords: ["fruit", "nature"],
		char: "🍏",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, pn = {
		keywords: [
			"fruit",
			"mac",
			"school"
		],
		char: "🍎",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, dn = {
		keywords: [
			"fruit",
			"nature",
			"food"
		],
		char: "🍐",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, kn = {
		keywords: [
			"food",
			"fruit",
			"nature",
			"orange"
		],
		char: "🍊",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, gn = {
		keywords: ["fruit", "nature"],
		char: "🍋",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, hn = {
		keywords: [
			"fruit",
			"food",
			"monkey"
		],
		char: "🍌",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, mn = {
		keywords: [
			"fruit",
			"food",
			"picnic",
			"summer"
		],
		char: "🍉",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, un = {
		keywords: [
			"fruit",
			"food",
			"wine"
		],
		char: "🍇",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, wn = {
		keywords: [
			"fruit",
			"food",
			"nature"
		],
		char: "🍓",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, bn = {
		keywords: [
			"fruit",
			"nature",
			"food"
		],
		char: "🍈",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, zn = {
		keywords: ["food", "fruit"],
		char: "🍒",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, vn = {
		keywords: [
			"fruit",
			"nature",
			"food"
		],
		char: "🍑",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, jn = {
		keywords: [
			"fruit",
			"nature",
			"food"
		],
		char: "🍍",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, xn = {
		keywords: [
			"fruit",
			"nature",
			"food",
			"palm"
		],
		char: "🥥",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, qn = {
		keywords: ["fruit", "food"],
		char: "🥝",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, An = {
		keywords: [
			"fruit",
			"food",
			"tropical"
		],
		char: "🥭",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Sn = {
		keywords: ["fruit", "food"],
		char: "🥑",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, On = {
		keywords: [
			"fruit",
			"food",
			"vegetable"
		],
		char: "🥦",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, En = {
		keywords: [
			"fruit",
			"vegetable",
			"nature",
			"food"
		],
		char: "🍅",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, In = {
		keywords: [
			"vegetable",
			"nature",
			"food",
			"aubergine"
		],
		char: "🍆",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Fn = {
		keywords: [
			"fruit",
			"food",
			"pickle"
		],
		char: "🥒",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Mn = {
		keywords: [
			"vegetable",
			"food",
			"orange"
		],
		char: "🥕",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Nn = {
		keywords: [
			"food",
			"spicy",
			"chilli",
			"chili"
		],
		char: "🌶",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Bn = {
		keywords: [
			"food",
			"tuber",
			"vegatable",
			"starch"
		],
		char: "🥔",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Un = {
		keywords: [
			"food",
			"vegetable",
			"plant"
		],
		char: "🌽",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Dn = {
		keywords: [
			"food",
			"vegetable",
			"plant",
			"bok choy",
			"cabbage",
			"kale",
			"lettuce"
		],
		char: "🥬",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Pn = {
		keywords: ["food", "nature"],
		char: "🍠",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Tn = {
		keywords: ["food", "nut"],
		char: "🥜",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, $n = {
		keywords: [
			"bees",
			"sweet",
			"kitchen"
		],
		char: "🍯",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Rn = {
		keywords: [
			"food",
			"bread",
			"french"
		],
		char: "🥐",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Cn = {
		keywords: [
			"food",
			"wheat",
			"breakfast",
			"toast"
		],
		char: "🍞",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Ln = {
		keywords: [
			"food",
			"bread",
			"french"
		],
		char: "🥖",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Wn = {
		keywords: [
			"food",
			"bread",
			"bakery",
			"schmear"
		],
		char: "🥯",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Gn = {
		keywords: [
			"food",
			"bread",
			"twisted"
		],
		char: "🥨",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Vn = {
		keywords: ["food", "chadder"],
		char: "🧀",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Hn = {
		keywords: [
			"food",
			"chicken",
			"breakfast"
		],
		char: "🥚",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Jn = {
		keywords: [
			"food",
			"breakfast",
			"pork",
			"pig",
			"meat"
		],
		char: "🥓",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Kn = {
		keywords: [
			"food",
			"cow",
			"meat",
			"cut",
			"chop",
			"lambchop",
			"porkchop"
		],
		char: "🥩",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Xn = {
		keywords: [
			"food",
			"breakfast",
			"flapjacks",
			"hotcakes"
		],
		char: "🥞",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Yn = {
		keywords: [
			"food",
			"meat",
			"drumstick",
			"bird",
			"chicken",
			"turkey"
		],
		char: "🍗",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Qn = {
		keywords: [
			"good",
			"food",
			"drumstick"
		],
		char: "🍖",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Zn = {
		keywords: ["skeleton"],
		char: "🦴",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, a_ = {
		keywords: [
			"food",
			"animal",
			"appetizer",
			"summer"
		],
		char: "🍤",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, e_ = {
		keywords: [
			"food",
			"breakfast",
			"kitchen",
			"egg"
		],
		char: "🍳",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, r_ = {
		keywords: [
			"meat",
			"fast food",
			"beef",
			"cheeseburger",
			"mcdonalds",
			"burger king"
		],
		char: "🍔",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, t_ = {
		keywords: [
			"chips",
			"snack",
			"fast food"
		],
		char: "🍟",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, s_ = {
		keywords: [
			"food",
			"flatbread",
			"stuffed",
			"gyro"
		],
		char: "🥙",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, o_ = {
		keywords: ["food", "frankfurter"],
		char: "🌭",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, c_ = {
		keywords: ["food", "party"],
		char: "🍕",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, i_ = {
		keywords: [
			"food",
			"lunch",
			"bread"
		],
		char: "🥪",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, l_ = {
		keywords: ["food", "soup"],
		char: "🥫",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, n_ = {
		keywords: [
			"food",
			"italian",
			"noodle"
		],
		char: "🍝",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, __ = {
		keywords: ["food", "mexican"],
		char: "🌮",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, f_ = {
		keywords: ["food", "mexican"],
		char: "🌯",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, y_ = {
		keywords: [
			"food",
			"healthy",
			"lettuce"
		],
		char: "🥗",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, p_ = {
		keywords: [
			"food",
			"cooking",
			"casserole",
			"paella"
		],
		char: "🥘",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, d_ = {
		keywords: [
			"food",
			"japanese",
			"noodle",
			"chopsticks"
		],
		char: "🍜",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, k_ = {
		keywords: [
			"food",
			"meat",
			"soup"
		],
		char: "🍲",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, g_ = {
		keywords: [
			"food",
			"japan",
			"sea",
			"beach",
			"narutomaki",
			"pink",
			"swirl",
			"kamaboko",
			"surimi",
			"ramen"
		],
		char: "🍥",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, h_ = {
		keywords: ["food", "prophecy"],
		char: "🥠",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, m_ = {
		keywords: [
			"food",
			"fish",
			"japanese",
			"rice"
		],
		char: "🍣",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, u_ = {
		keywords: [
			"food",
			"japanese",
			"box"
		],
		char: "🍱",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, w_ = {
		keywords: [
			"food",
			"spicy",
			"hot",
			"indian"
		],
		char: "🍛",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, b_ = {
		keywords: ["food", "japanese"],
		char: "🍙",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, z_ = {
		keywords: [
			"food",
			"china",
			"asian"
		],
		char: "🍚",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, v_ = {
		keywords: ["food", "japanese"],
		char: "🍘",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, j_ = {
		keywords: ["food", "japanese"],
		char: "🍢",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, x_ = {
		keywords: [
			"food",
			"dessert",
			"sweet",
			"japanese",
			"barbecue",
			"meat"
		],
		char: "🍡",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, q_ = {
		keywords: [
			"hot",
			"dessert",
			"summer"
		],
		char: "🍧",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, A_ = {
		keywords: [
			"food",
			"hot",
			"dessert"
		],
		char: "🍨",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, S_ = {
		keywords: [
			"food",
			"hot",
			"dessert",
			"summer"
		],
		char: "🍦",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, O_ = {
		keywords: [
			"food",
			"dessert",
			"pastry"
		],
		char: "🥧",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, E_ = {
		keywords: ["food", "dessert"],
		char: "🍰",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, I_ = {
		keywords: [
			"food",
			"dessert",
			"bakery",
			"sweet"
		],
		char: "🧁",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, F_ = {
		keywords: ["food", "autumn"],
		char: "🥮",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, M_ = {
		keywords: [
			"food",
			"dessert",
			"cake"
		],
		char: "🎂",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, N_ = {
		keywords: ["dessert", "food"],
		char: "🍮",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, B_ = {
		keywords: [
			"snack",
			"dessert",
			"sweet",
			"lolly"
		],
		char: "🍬",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, U_ = {
		keywords: [
			"food",
			"snack",
			"candy",
			"sweet"
		],
		char: "🍭",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, D_ = {
		keywords: [
			"food",
			"snack",
			"dessert",
			"sweet"
		],
		char: "🍫",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, P_ = {
		keywords: [
			"food",
			"movie theater",
			"films",
			"snack"
		],
		char: "🍿",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, T_ = {
		keywords: [
			"food",
			"empanada",
			"pierogi",
			"potsticker"
		],
		char: "🥟",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, $_ = {
		keywords: [
			"food",
			"dessert",
			"snack",
			"sweet",
			"donut"
		],
		char: "🍩",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, R_ = {
		keywords: [
			"food",
			"snack",
			"oreo",
			"chocolate",
			"sweet",
			"dessert"
		],
		char: "🍪",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, C_ = {
		keywords: [
			"beverage",
			"drink",
			"cow"
		],
		char: "🥛",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, L_ = {
		keywords: [
			"relax",
			"beverage",
			"drink",
			"drunk",
			"party",
			"pub",
			"summer",
			"alcohol",
			"booze"
		],
		char: "🍺",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, W_ = {
		keywords: [
			"relax",
			"beverage",
			"drink",
			"drunk",
			"party",
			"pub",
			"summer",
			"alcohol",
			"booze"
		],
		char: "🍻",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, G_ = {
		keywords: [
			"beverage",
			"drink",
			"party",
			"alcohol",
			"celebrate",
			"cheers",
			"wine",
			"champagne",
			"toast"
		],
		char: "🥂",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, V_ = {
		keywords: [
			"drink",
			"beverage",
			"drunk",
			"alcohol",
			"booze"
		],
		char: "🍷",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, H_ = {
		keywords: [
			"drink",
			"beverage",
			"drunk",
			"alcohol",
			"liquor",
			"booze",
			"bourbon",
			"scotch",
			"whisky",
			"glass",
			"shot"
		],
		char: "🥃",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, J_ = {
		keywords: [
			"drink",
			"drunk",
			"alcohol",
			"beverage",
			"booze",
			"mojito"
		],
		char: "🍸",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, K_ = {
		keywords: [
			"beverage",
			"cocktail",
			"summer",
			"beach",
			"alcohol",
			"booze",
			"mojito"
		],
		char: "🍹",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, X_ = {
		keywords: [
			"drink",
			"wine",
			"bottle",
			"celebration"
		],
		char: "🍾",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Y_ = {
		keywords: [
			"wine",
			"drink",
			"drunk",
			"beverage",
			"japanese",
			"alcohol",
			"booze"
		],
		char: "🍶",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Q_ = {
		keywords: [
			"drink",
			"bowl",
			"breakfast",
			"green",
			"british"
		],
		char: "🍵",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, Z_ = {
		keywords: ["drink", "soda"],
		char: "🥤",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, af = {
		keywords: [
			"beverage",
			"caffeine",
			"latte",
			"espresso"
		],
		char: "☕",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, ef = {
		keywords: [
			"food",
			"container",
			"milk"
		],
		char: "🍼",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, rf = {
		keywords: ["condiment", "shaker"],
		char: "🧂",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, tf = {
		keywords: [
			"cutlery",
			"kitchen",
			"tableware"
		],
		char: "🥄",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, sf = {
		keywords: ["cutlery", "kitchen"],
		char: "🍴",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, of = {
		keywords: [
			"food",
			"eat",
			"meal",
			"lunch",
			"dinner",
			"restaurant"
		],
		char: "🍽",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, cf = {
		keywords: [
			"food",
			"breakfast",
			"cereal",
			"oatmeal",
			"porridge"
		],
		char: "🥣",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, lf = {
		keywords: ["food", "leftovers"],
		char: "🥡",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, nf = {
		keywords: ["food"],
		char: "🥢",
		fitzpatrick_scale: !1,
		category: "food_and_drink"
	}, _f = {
		keywords: ["sports", "football"],
		char: "⚽",
		fitzpatrick_scale: !1,
		category: "activity"
	}, ff = {
		keywords: [
			"sports",
			"balls",
			"NBA"
		],
		char: "🏀",
		fitzpatrick_scale: !1,
		category: "activity"
	}, yf = {
		keywords: [
			"sports",
			"balls",
			"NFL"
		],
		char: "🏈",
		fitzpatrick_scale: !1,
		category: "activity"
	}, pf = {
		keywords: ["sports", "balls"],
		char: "⚾",
		fitzpatrick_scale: !1,
		category: "activity"
	}, df = {
		keywords: ["sports", "balls"],
		char: "🥎",
		fitzpatrick_scale: !1,
		category: "activity"
	}, kf = {
		keywords: [
			"sports",
			"balls",
			"green"
		],
		char: "🎾",
		fitzpatrick_scale: !1,
		category: "activity"
	}, gf = {
		keywords: ["sports", "balls"],
		char: "🏐",
		fitzpatrick_scale: !1,
		category: "activity"
	}, hf = {
		keywords: ["sports", "team"],
		char: "🏉",
		fitzpatrick_scale: !1,
		category: "activity"
	}, mf = {
		keywords: [
			"sports",
			"frisbee",
			"ultimate"
		],
		char: "🥏",
		fitzpatrick_scale: !1,
		category: "activity"
	}, uf = {
		keywords: [
			"sports",
			"business",
			"flag",
			"hole",
			"summer"
		],
		char: "⛳",
		fitzpatrick_scale: !1,
		category: "activity"
	}, wf = {
		keywords: [
			"sports",
			"business",
			"woman",
			"female"
		],
		char: "🏌️‍♀️",
		fitzpatrick_scale: !1,
		category: "activity"
	}, bf = {
		keywords: ["sports", "business"],
		char: "🏌",
		fitzpatrick_scale: !0,
		category: "activity"
	}, zf = {
		keywords: ["sports", "pingpong"],
		char: "🏓",
		fitzpatrick_scale: !1,
		category: "activity"
	}, vf = {
		keywords: ["sports"],
		char: "🏸",
		fitzpatrick_scale: !1,
		category: "activity"
	}, jf = {
		keywords: ["sports"],
		char: "🥅",
		fitzpatrick_scale: !1,
		category: "activity"
	}, xf = {
		keywords: ["sports"],
		char: "🏒",
		fitzpatrick_scale: !1,
		category: "activity"
	}, qf = {
		keywords: ["sports"],
		char: "🏑",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Af = {
		keywords: [
			"sports",
			"ball",
			"stick"
		],
		char: "🥍",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Sf = {
		keywords: ["sports"],
		char: "🏏",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Of = {
		keywords: [
			"sports",
			"winter",
			"cold",
			"snow"
		],
		char: "🎿",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ef = {
		keywords: [
			"sports",
			"winter",
			"snow"
		],
		char: "⛷",
		fitzpatrick_scale: !1,
		category: "activity"
	}, If = {
		keywords: ["sports", "winter"],
		char: "🏂",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Ff = {
		keywords: [
			"sports",
			"fencing",
			"sword"
		],
		char: "🤺",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Mf = {
		keywords: ["sports", "wrestlers"],
		char: "🤼‍♀️",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Nf = {
		keywords: ["sports", "wrestlers"],
		char: "🤼‍♂️",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Bf = {
		keywords: ["gymnastics"],
		char: "🤸‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Uf = {
		keywords: ["gymnastics"],
		char: "🤸‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Df = {
		keywords: ["sports"],
		char: "🤾‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Pf = {
		keywords: ["sports"],
		char: "🤾‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Tf = {
		keywords: ["sports"],
		char: "⛸",
		fitzpatrick_scale: !1,
		category: "activity"
	}, $f = {
		keywords: ["sports"],
		char: "🥌",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Rf = {
		keywords: ["board"],
		char: "🛹",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Cf = {
		keywords: [
			"sleigh",
			"luge",
			"toboggan"
		],
		char: "🛷",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Lf = {
		keywords: ["sports"],
		char: "🏹",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Wf = {
		keywords: [
			"food",
			"hobby",
			"summer"
		],
		char: "🎣",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Gf = {
		keywords: ["sports", "fighting"],
		char: "🥊",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Vf = {
		keywords: [
			"judo",
			"karate",
			"taekwondo"
		],
		char: "🥋",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Hf = {
		keywords: [
			"sports",
			"hobby",
			"water",
			"ship",
			"woman",
			"female"
		],
		char: "🚣‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Jf = {
		keywords: [
			"sports",
			"hobby",
			"water",
			"ship"
		],
		char: "🚣",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Kf = {
		keywords: [
			"sports",
			"hobby",
			"woman",
			"female",
			"rock"
		],
		char: "🧗‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Xf = {
		keywords: [
			"sports",
			"hobby",
			"man",
			"male",
			"rock"
		],
		char: "🧗‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Yf = {
		keywords: [
			"sports",
			"exercise",
			"human",
			"athlete",
			"water",
			"summer",
			"woman",
			"female"
		],
		char: "🏊‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Qf = {
		keywords: [
			"sports",
			"exercise",
			"human",
			"athlete",
			"water",
			"summer"
		],
		char: "🏊",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Zf = {
		keywords: ["sports", "pool"],
		char: "🤽‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ay = {
		keywords: ["sports", "pool"],
		char: "🤽‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ey = {
		keywords: [
			"woman",
			"female",
			"meditation",
			"yoga",
			"serenity",
			"zen",
			"mindfulness"
		],
		char: "🧘‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ry = {
		keywords: [
			"man",
			"male",
			"meditation",
			"yoga",
			"serenity",
			"zen",
			"mindfulness"
		],
		char: "🧘‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ty = {
		keywords: [
			"sports",
			"ocean",
			"sea",
			"summer",
			"beach",
			"woman",
			"female"
		],
		char: "🏄‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, sy = {
		keywords: [
			"sports",
			"ocean",
			"sea",
			"summer",
			"beach"
		],
		char: "🏄",
		fitzpatrick_scale: !0,
		category: "activity"
	}, oy = {
		keywords: [
			"clean",
			"shower",
			"bathroom"
		],
		char: "🛀",
		fitzpatrick_scale: !0,
		category: "activity"
	}, cy = {
		keywords: [
			"sports",
			"human",
			"woman",
			"female"
		],
		char: "⛹️‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, iy = {
		keywords: ["sports", "human"],
		char: "⛹",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ly = {
		keywords: [
			"sports",
			"training",
			"exercise",
			"woman",
			"female"
		],
		char: "🏋️‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ny = {
		keywords: [
			"sports",
			"training",
			"exercise"
		],
		char: "🏋",
		fitzpatrick_scale: !0,
		category: "activity"
	}, _y = {
		keywords: [
			"sports",
			"bike",
			"exercise",
			"hipster",
			"woman",
			"female"
		],
		char: "🚴‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, fy = {
		keywords: [
			"sports",
			"bike",
			"exercise",
			"hipster"
		],
		char: "🚴",
		fitzpatrick_scale: !0,
		category: "activity"
	}, yy = {
		keywords: [
			"transportation",
			"sports",
			"human",
			"race",
			"bike",
			"woman",
			"female"
		],
		char: "🚵‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, py = {
		keywords: [
			"transportation",
			"sports",
			"human",
			"race",
			"bike"
		],
		char: "🚵",
		fitzpatrick_scale: !0,
		category: "activity"
	}, dy = {
		keywords: [
			"animal",
			"betting",
			"competition",
			"gambling",
			"luck"
		],
		char: "🏇",
		fitzpatrick_scale: !0,
		category: "activity"
	}, ky = {
		keywords: [
			"suit",
			"business",
			"levitate",
			"hover",
			"jump"
		],
		char: "🕴",
		fitzpatrick_scale: !0,
		category: "activity"
	}, gy = {
		keywords: [
			"win",
			"award",
			"contest",
			"place",
			"ftw",
			"ceremony"
		],
		char: "🏆",
		fitzpatrick_scale: !1,
		category: "activity"
	}, hy = {
		keywords: ["play", "pageant"],
		char: "🎽",
		fitzpatrick_scale: !1,
		category: "activity"
	}, my = {
		keywords: ["award", "winning"],
		char: "🏅",
		fitzpatrick_scale: !1,
		category: "activity"
	}, uy = {
		keywords: [
			"award",
			"winning",
			"army"
		],
		char: "🎖",
		fitzpatrick_scale: !1,
		category: "activity"
	}, wy = {
		keywords: [
			"sports",
			"cause",
			"support",
			"awareness"
		],
		char: "🎗",
		fitzpatrick_scale: !1,
		category: "activity"
	}, by = {
		keywords: [
			"flower",
			"decoration",
			"military"
		],
		char: "🏵",
		fitzpatrick_scale: !1,
		category: "activity"
	}, zy = {
		keywords: [
			"event",
			"concert",
			"pass"
		],
		char: "🎫",
		fitzpatrick_scale: !1,
		category: "activity"
	}, vy = {
		keywords: [
			"sports",
			"concert",
			"entrance"
		],
		char: "🎟",
		fitzpatrick_scale: !1,
		category: "activity"
	}, jy = {
		keywords: [
			"acting",
			"theater",
			"drama"
		],
		char: "🎭",
		fitzpatrick_scale: !1,
		category: "activity"
	}, xy = {
		keywords: [
			"design",
			"paint",
			"draw",
			"colors"
		],
		char: "🎨",
		fitzpatrick_scale: !1,
		category: "activity"
	}, qy = {
		keywords: [
			"festival",
			"carnival",
			"party"
		],
		char: "🎪",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ay = {
		keywords: [
			"juggle",
			"balance",
			"skill",
			"multitask"
		],
		char: "🤹‍♀️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Sy = {
		keywords: [
			"juggle",
			"balance",
			"skill",
			"multitask"
		],
		char: "🤹‍♂️",
		fitzpatrick_scale: !0,
		category: "activity"
	}, Oy = {
		keywords: [
			"sound",
			"music",
			"PA",
			"sing",
			"talkshow"
		],
		char: "🎤",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ey = {
		keywords: [
			"music",
			"score",
			"gadgets"
		],
		char: "🎧",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Iy = {
		keywords: [
			"treble",
			"clef",
			"compose"
		],
		char: "🎼",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Fy = {
		keywords: [
			"piano",
			"instrument",
			"compose"
		],
		char: "🎹",
		fitzpatrick_scale: !1,
		category: "activity"
	}, My = {
		keywords: [
			"music",
			"instrument",
			"drumsticks",
			"snare"
		],
		char: "🥁",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ny = {
		keywords: [
			"music",
			"instrument",
			"jazz",
			"blues"
		],
		char: "🎷",
		fitzpatrick_scale: !1,
		category: "activity"
	}, By = {
		keywords: ["music", "brass"],
		char: "🎺",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Uy = {
		keywords: ["music", "instrument"],
		char: "🎸",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Dy = {
		keywords: [
			"music",
			"instrument",
			"orchestra",
			"symphony"
		],
		char: "🎻",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Py = {
		keywords: [
			"movie",
			"film",
			"record"
		],
		char: "🎬",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ty = {
		keywords: [
			"play",
			"console",
			"PS4",
			"controller"
		],
		char: "🎮",
		fitzpatrick_scale: !1,
		category: "activity"
	}, $y = {
		keywords: [
			"game",
			"arcade",
			"play"
		],
		char: "👾",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ry = {
		keywords: [
			"game",
			"play",
			"bar",
			"target",
			"bullseye"
		],
		char: "🎯",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Cy = {
		keywords: [
			"dice",
			"random",
			"tabletop",
			"play",
			"luck"
		],
		char: "🎲",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Ly = {
		keywords: ["expendable"],
		char: "♟",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Wy = {
		keywords: [
			"bet",
			"gamble",
			"vegas",
			"fruit machine",
			"luck",
			"casino"
		],
		char: "🎰",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Gy = {
		keywords: [
			"interlocking",
			"puzzle",
			"piece"
		],
		char: "🧩",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Vy = {
		keywords: [
			"sports",
			"fun",
			"play"
		],
		char: "🎳",
		fitzpatrick_scale: !1,
		category: "activity"
	}, Hy = {
		keywords: [
			"red",
			"transportation",
			"vehicle"
		],
		char: "🚗",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Jy = {
		keywords: [
			"uber",
			"vehicle",
			"cars",
			"transportation"
		],
		char: "🚕",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ky = {
		keywords: ["transportation", "vehicle"],
		char: "🚙",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Xy = {
		keywords: [
			"car",
			"vehicle",
			"transportation"
		],
		char: "🚌",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Yy = {
		keywords: [
			"bart",
			"transportation",
			"vehicle"
		],
		char: "🚎",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Qy = {
		keywords: [
			"sports",
			"race",
			"fast",
			"formula",
			"f1"
		],
		char: "🏎",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Zy = {
		keywords: [
			"vehicle",
			"cars",
			"transportation",
			"law",
			"legal",
			"enforcement"
		],
		char: "🚓",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ap = {
		keywords: [
			"health",
			"911",
			"hospital"
		],
		char: "🚑",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ep = {
		keywords: [
			"transportation",
			"cars",
			"vehicle"
		],
		char: "🚒",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, rp = {
		keywords: [
			"vehicle",
			"car",
			"transportation"
		],
		char: "🚐",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, tp = {
		keywords: ["cars", "transportation"],
		char: "🚚",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, sp = {
		keywords: [
			"vehicle",
			"cars",
			"transportation",
			"express"
		],
		char: "🚛",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, op = {
		keywords: [
			"vehicle",
			"car",
			"farming",
			"agriculture"
		],
		char: "🚜",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, cp = {
		keywords: [
			"vehicle",
			"kick",
			"razor"
		],
		char: "🛴",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ip = {
		keywords: [
			"race",
			"sports",
			"fast"
		],
		char: "🏍",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, lp = {
		keywords: [
			"sports",
			"bicycle",
			"exercise",
			"hipster"
		],
		char: "🚲",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, np = {
		keywords: [
			"vehicle",
			"vespa",
			"sasha"
		],
		char: "🛵",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, _p = {
		keywords: [
			"police",
			"ambulance",
			"911",
			"emergency",
			"alert",
			"error",
			"pinged",
			"law",
			"legal"
		],
		char: "🚨",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, fp = {
		keywords: [
			"vehicle",
			"law",
			"legal",
			"enforcement",
			"911"
		],
		char: "🚔",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, yp = {
		keywords: ["vehicle", "transportation"],
		char: "🚍",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, pp = {
		keywords: [
			"car",
			"vehicle",
			"transportation"
		],
		char: "🚘",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, dp = {
		keywords: [
			"vehicle",
			"cars",
			"uber"
		],
		char: "🚖",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, kp = {
		keywords: [
			"transportation",
			"vehicle",
			"ski"
		],
		char: "🚡",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, gp = {
		keywords: [
			"transportation",
			"vehicle",
			"ski"
		],
		char: "🚠",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, hp = {
		keywords: ["vehicle", "transportation"],
		char: "🚟",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, mp = {
		keywords: ["transportation", "vehicle"],
		char: "🚃",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, up = {
		keywords: [
			"transportation",
			"vehicle",
			"carriage",
			"public",
			"travel"
		],
		char: "🚋",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, wp = {
		keywords: ["transportation", "vehicle"],
		char: "🚝",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, bp = {
		keywords: ["transportation", "vehicle"],
		char: "🚄",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, zp = {
		keywords: [
			"transportation",
			"vehicle",
			"speed",
			"fast",
			"public",
			"travel"
		],
		char: "🚅",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, vp = {
		keywords: ["transportation", "vehicle"],
		char: "🚈",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, jp = {
		keywords: ["transportation", "vehicle"],
		char: "🚞",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, xp = {
		keywords: [
			"transportation",
			"vehicle",
			"train"
		],
		char: "🚂",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, qp = {
		keywords: ["transportation", "vehicle"],
		char: "🚆",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ap = {
		keywords: [
			"transportation",
			"blue-square",
			"mrt",
			"underground",
			"tube"
		],
		char: "🚇",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Sp = {
		keywords: ["transportation", "vehicle"],
		char: "🚊",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Op = {
		keywords: [
			"transportation",
			"vehicle",
			"public"
		],
		char: "🚉",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ep = {
		keywords: [
			"transportation",
			"vehicle",
			"ufo"
		],
		char: "🛸",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ip = {
		keywords: [
			"transportation",
			"vehicle",
			"fly"
		],
		char: "🚁",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Fp = {
		keywords: [
			"flight",
			"transportation",
			"fly",
			"vehicle"
		],
		char: "🛩",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Mp = {
		keywords: [
			"vehicle",
			"transportation",
			"flight",
			"fly"
		],
		char: "✈️",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Np = {
		keywords: [
			"airport",
			"flight",
			"landing"
		],
		char: "🛫",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Bp = {
		keywords: [
			"airport",
			"flight",
			"boarding"
		],
		char: "🛬",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Up = {
		keywords: [
			"ship",
			"summer",
			"transportation",
			"water",
			"sailing"
		],
		char: "⛵",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Dp = {
		keywords: ["ship"],
		char: "🛥",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Pp = {
		keywords: [
			"ship",
			"transportation",
			"vehicle",
			"summer"
		],
		char: "🚤",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Tp = {
		keywords: [
			"boat",
			"ship",
			"yacht"
		],
		char: "⛴",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, $p = {
		keywords: [
			"yacht",
			"cruise",
			"ferry"
		],
		char: "🛳",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Rp = {
		keywords: [
			"launch",
			"ship",
			"staffmode",
			"NASA",
			"outer space",
			"outer_space",
			"fly"
		],
		char: "🚀",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Cp = {
		keywords: [
			"communication",
			"gps",
			"orbit",
			"spaceflight",
			"NASA",
			"ISS"
		],
		char: "🛰",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Lp = {
		keywords: [
			"sit",
			"airplane",
			"transport",
			"bus",
			"flight",
			"fly"
		],
		char: "💺",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Wp = {
		keywords: [
			"boat",
			"paddle",
			"water",
			"ship"
		],
		char: "🛶",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Gp = {
		keywords: [
			"ship",
			"ferry",
			"sea",
			"boat"
		],
		char: "⚓",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Vp = {
		keywords: [
			"wip",
			"progress",
			"caution",
			"warning"
		],
		char: "🚧",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Hp = {
		keywords: ["gas station", "petroleum"],
		char: "⛽",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Jp = {
		keywords: ["transportation", "wait"],
		char: "🚏",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Kp = {
		keywords: ["transportation", "driving"],
		char: "🚦",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Xp = {
		keywords: ["transportation", "signal"],
		char: "🚥",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Yp = {
		keywords: [
			"contest",
			"finishline",
			"race",
			"gokart"
		],
		char: "🏁",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Qp = {
		keywords: [
			"transportation",
			"titanic",
			"deploy"
		],
		char: "🚢",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Zp = {
		keywords: [
			"photo",
			"carnival",
			"londoneye"
		],
		char: "🎡",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ad = {
		keywords: [
			"carnival",
			"playground",
			"photo",
			"fun"
		],
		char: "🎢",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ed = {
		keywords: ["photo", "carnival"],
		char: "🎠",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, rd = {
		keywords: [
			"wip",
			"working",
			"progress"
		],
		char: "🏗",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, td = {
		keywords: ["photo", "mountain"],
		char: "🌁",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, sd = {
		keywords: ["photo", "japanese"],
		char: "🗼",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, od = {
		keywords: [
			"building",
			"industry",
			"pollution",
			"smoke"
		],
		char: "🏭",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, cd = {
		keywords: [
			"photo",
			"summer",
			"water",
			"fresh"
		],
		char: "⛲",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, id = {
		keywords: [
			"photo",
			"japan",
			"asia",
			"tsukimi"
		],
		char: "🎑",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ld = {
		keywords: [
			"photo",
			"nature",
			"environment"
		],
		char: "⛰",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, nd = {
		keywords: [
			"photo",
			"nature",
			"environment",
			"winter",
			"cold"
		],
		char: "🏔",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, _d = {
		keywords: [
			"photo",
			"mountain",
			"nature",
			"japanese"
		],
		char: "🗻",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, fd = {
		keywords: [
			"photo",
			"nature",
			"disaster"
		],
		char: "🌋",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, yd = {
		keywords: [
			"nation",
			"country",
			"japanese",
			"asia"
		],
		char: "🗾",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, pd = {
		keywords: [
			"photo",
			"outdoors",
			"tent"
		],
		char: "🏕",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, dd = {
		keywords: [
			"photo",
			"camping",
			"outdoors"
		],
		char: "⛺",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, kd = {
		keywords: [
			"photo",
			"environment",
			"nature"
		],
		char: "🏞",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, gd = {
		keywords: [
			"road",
			"cupertino",
			"interstate",
			"highway"
		],
		char: "🛣",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, hd = {
		keywords: ["train", "transportation"],
		char: "🛤",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, md = {
		keywords: [
			"morning",
			"view",
			"vacation",
			"photo"
		],
		char: "🌅",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ud = {
		keywords: [
			"view",
			"vacation",
			"photo"
		],
		char: "🌄",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, wd = {
		keywords: [
			"photo",
			"warm",
			"saharah"
		],
		char: "🏜",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, bd = {
		keywords: [
			"weather",
			"summer",
			"sunny",
			"sand",
			"mojito"
		],
		char: "🏖",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, zd = {
		keywords: [
			"photo",
			"tropical",
			"mojito"
		],
		char: "🏝",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, vd = {
		keywords: [
			"photo",
			"good morning",
			"dawn"
		],
		char: "🌇",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, jd = {
		keywords: [
			"photo",
			"evening",
			"sky",
			"buildings"
		],
		char: "🌆",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, xd = {
		keywords: [
			"photo",
			"night life",
			"urban"
		],
		char: "🏙",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, qd = {
		keywords: [
			"evening",
			"city",
			"downtown"
		],
		char: "🌃",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ad = {
		keywords: ["photo", "sanfrancisco"],
		char: "🌉",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Sd = {
		keywords: [
			"photo",
			"space",
			"stars"
		],
		char: "🌌",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Od = {
		keywords: ["night", "photo"],
		char: "🌠",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ed = {
		keywords: [
			"stars",
			"night",
			"shine"
		],
		char: "🎇",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Id = {
		keywords: [
			"photo",
			"festival",
			"carnival",
			"congratulations"
		],
		char: "🎆",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Fd = {
		keywords: [
			"nature",
			"happy",
			"unicorn_face",
			"photo",
			"sky",
			"spring"
		],
		char: "🌈",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Md = {
		keywords: ["buildings", "photo"],
		char: "🏘",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Nd = {
		keywords: [
			"building",
			"royalty",
			"history"
		],
		char: "🏰",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Bd = {
		keywords: ["photo", "building"],
		char: "🏯",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ud = {
		keywords: [
			"photo",
			"place",
			"sports",
			"concert",
			"venue"
		],
		char: "🏟",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Dd = {
		keywords: ["american", "newyork"],
		char: "🗽",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Pd = {
		keywords: ["building", "home"],
		char: "🏠",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Td = {
		keywords: [
			"home",
			"plant",
			"nature"
		],
		char: "🏡",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, $d = {
		keywords: [
			"abandon",
			"evict",
			"broken",
			"building"
		],
		char: "🏚",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Rd = {
		keywords: [
			"building",
			"bureau",
			"work"
		],
		char: "🏢",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Cd = {
		keywords: [
			"building",
			"shopping",
			"mall"
		],
		char: "🏬",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Ld = {
		keywords: [
			"building",
			"envelope",
			"communication"
		],
		char: "🏣",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Wd = {
		keywords: ["building", "email"],
		char: "🏤",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Gd = {
		keywords: [
			"building",
			"health",
			"surgery",
			"doctor"
		],
		char: "🏥",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Vd = {
		keywords: [
			"building",
			"money",
			"sales",
			"cash",
			"business",
			"enterprise"
		],
		char: "🏦",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Hd = {
		keywords: [
			"building",
			"accomodation",
			"checkin"
		],
		char: "🏨",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Jd = {
		keywords: [
			"building",
			"shopping",
			"groceries"
		],
		char: "🏪",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Kd = {
		keywords: [
			"building",
			"student",
			"education",
			"learn",
			"teach"
		],
		char: "🏫",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Xd = {
		keywords: [
			"like",
			"affection",
			"dating"
		],
		char: "🏩",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Yd = {
		keywords: [
			"love",
			"like",
			"affection",
			"couple",
			"marriage",
			"bride",
			"groom"
		],
		char: "💒",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Qd = {
		keywords: [
			"art",
			"culture",
			"history"
		],
		char: "🏛",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, Zd = {
		keywords: [
			"building",
			"religion",
			"christ"
		],
		char: "⛪",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ak = {
		keywords: [
			"islam",
			"worship",
			"minaret"
		],
		char: "🕌",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, ek = {
		keywords: [
			"judaism",
			"worship",
			"temple",
			"jewish"
		],
		char: "🕍",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, rk = {
		keywords: [
			"mecca",
			"mosque",
			"islam"
		],
		char: "🕋",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, tk = {
		keywords: [
			"temple",
			"japan",
			"kyoto"
		],
		char: "⛩",
		fitzpatrick_scale: !1,
		category: "travel_and_places"
	}, sk = {
		keywords: ["time", "accessories"],
		char: "⌚",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ok = {
		keywords: [
			"technology",
			"apple",
			"gadgets",
			"dial"
		],
		char: "📱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ck = {
		keywords: ["iphone", "incoming"],
		char: "📲",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ik = {
		keywords: [
			"technology",
			"laptop",
			"screen",
			"display",
			"monitor"
		],
		char: "💻",
		fitzpatrick_scale: !1,
		category: "objects"
	}, lk = {
		keywords: [
			"technology",
			"computer",
			"type",
			"input",
			"text"
		],
		char: "⌨",
		fitzpatrick_scale: !1,
		category: "objects"
	}, nk = {
		keywords: [
			"technology",
			"computing",
			"screen"
		],
		char: "🖥",
		fitzpatrick_scale: !1,
		category: "objects"
	}, _k = {
		keywords: ["paper", "ink"],
		char: "🖨",
		fitzpatrick_scale: !1,
		category: "objects"
	}, fk = {
		keywords: ["click"],
		char: "🖱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, yk = {
		keywords: ["technology", "trackpad"],
		char: "🖲",
		fitzpatrick_scale: !1,
		category: "objects"
	}, pk = {
		keywords: ["game", "play"],
		char: "🕹",
		fitzpatrick_scale: !1,
		category: "objects"
	}, dk = {
		keywords: ["tool"],
		char: "🗜",
		fitzpatrick_scale: !1,
		category: "objects"
	}, kk = {
		keywords: [
			"technology",
			"record",
			"data",
			"disk",
			"90s"
		],
		char: "💽",
		fitzpatrick_scale: !1,
		category: "objects"
	}, gk = {
		keywords: [
			"oldschool",
			"technology",
			"save",
			"90s",
			"80s"
		],
		char: "💾",
		fitzpatrick_scale: !1,
		category: "objects"
	}, hk = {
		keywords: [
			"technology",
			"dvd",
			"disk",
			"disc",
			"90s"
		],
		char: "💿",
		fitzpatrick_scale: !1,
		category: "objects"
	}, mk = {
		keywords: [
			"cd",
			"disk",
			"disc"
		],
		char: "📀",
		fitzpatrick_scale: !1,
		category: "objects"
	}, uk = {
		keywords: [
			"record",
			"video",
			"oldschool",
			"90s",
			"80s"
		],
		char: "📼",
		fitzpatrick_scale: !1,
		category: "objects"
	}, wk = {
		keywords: ["gadgets", "photography"],
		char: "📷",
		fitzpatrick_scale: !1,
		category: "objects"
	}, bk = {
		keywords: ["photography", "gadgets"],
		char: "📸",
		fitzpatrick_scale: !1,
		category: "objects"
	}, zk = {
		keywords: ["film", "record"],
		char: "📹",
		fitzpatrick_scale: !1,
		category: "objects"
	}, vk = {
		keywords: ["film", "record"],
		char: "🎥",
		fitzpatrick_scale: !1,
		category: "objects"
	}, jk = {
		keywords: [
			"video",
			"tape",
			"record",
			"movie"
		],
		char: "📽",
		fitzpatrick_scale: !1,
		category: "objects"
	}, xk = {
		keywords: ["movie"],
		char: "🎞",
		fitzpatrick_scale: !1,
		category: "objects"
	}, qk = {
		keywords: [
			"technology",
			"communication",
			"dial"
		],
		char: "📞",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ak = {
		keywords: [
			"technology",
			"communication",
			"dial",
			"telephone"
		],
		char: "☎️",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Sk = {
		keywords: [
			"bbcall",
			"oldschool",
			"90s"
		],
		char: "📟",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ok = {
		keywords: ["communication", "technology"],
		char: "📠",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ek = {
		keywords: [
			"technology",
			"program",
			"oldschool",
			"show",
			"television"
		],
		char: "📺",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ik = {
		keywords: [
			"communication",
			"music",
			"podcast",
			"program"
		],
		char: "📻",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Fk = {
		keywords: [
			"sing",
			"recording",
			"artist",
			"talkshow"
		],
		char: "🎙",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Mk = {
		keywords: ["scale"],
		char: "🎚",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Nk = {
		keywords: ["dial"],
		char: "🎛",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Bk = {
		keywords: [
			"magnetic",
			"navigation",
			"orienteering"
		],
		char: "🧭",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Uk = {
		keywords: ["time", "deadline"],
		char: "⏱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Dk = {
		keywords: ["alarm"],
		char: "⏲",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Pk = {
		keywords: ["time", "wake"],
		char: "⏰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Tk = {
		keywords: ["time"],
		char: "🕰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, $k = {
		keywords: [
			"oldschool",
			"time",
			"countdown"
		],
		char: "⏳",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Rk = {
		keywords: [
			"time",
			"clock",
			"oldschool",
			"limit",
			"exam",
			"quiz",
			"test"
		],
		char: "⌛",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ck = {
		keywords: [
			"communication",
			"future",
			"radio",
			"space"
		],
		char: "📡",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Lk = {
		keywords: [
			"power",
			"energy",
			"sustain"
		],
		char: "🔋",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Wk = {
		keywords: ["charger", "power"],
		char: "🔌",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Gk = {
		keywords: [
			"light",
			"electricity",
			"idea"
		],
		char: "💡",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Vk = {
		keywords: [
			"dark",
			"camping",
			"sight",
			"night"
		],
		char: "🔦",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Hk = {
		keywords: ["fire", "wax"],
		char: "🕯",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Jk = {
		keywords: ["quench"],
		char: "🧯",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Kk = {
		keywords: [
			"bin",
			"trash",
			"rubbish",
			"garbage",
			"toss"
		],
		char: "🗑",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Xk = {
		keywords: ["barrell"],
		char: "🛢",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Yk = {
		keywords: [
			"dollar",
			"bills",
			"payment",
			"sale"
		],
		char: "💸",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Qk = {
		keywords: [
			"money",
			"sales",
			"bill",
			"currency"
		],
		char: "💵",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Zk = {
		keywords: [
			"money",
			"sales",
			"japanese",
			"dollar",
			"currency"
		],
		char: "💴",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ag = {
		keywords: [
			"money",
			"sales",
			"dollar",
			"currency"
		],
		char: "💶",
		fitzpatrick_scale: !1,
		category: "objects"
	}, eg = {
		keywords: [
			"british",
			"sterling",
			"money",
			"sales",
			"bills",
			"uk",
			"england",
			"currency"
		],
		char: "💷",
		fitzpatrick_scale: !1,
		category: "objects"
	}, rg = {
		keywords: [
			"dollar",
			"payment",
			"coins",
			"sale"
		],
		char: "💰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, tg = {
		keywords: [
			"money",
			"sales",
			"dollar",
			"bill",
			"payment",
			"shopping"
		],
		char: "💳",
		fitzpatrick_scale: !1,
		category: "objects"
	}, sg = {
		keywords: [
			"blue",
			"ruby",
			"diamond",
			"jewelry"
		],
		char: "💎",
		fitzpatrick_scale: !1,
		category: "objects"
	}, og = {
		keywords: [
			"law",
			"fairness",
			"weight"
		],
		char: "⚖",
		fitzpatrick_scale: !1,
		category: "objects"
	}, cg = {
		keywords: [
			"tools",
			"diy",
			"fix",
			"maintainer",
			"mechanic"
		],
		char: "🧰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ig = {
		keywords: [
			"tools",
			"diy",
			"ikea",
			"fix",
			"maintainer"
		],
		char: "🔧",
		fitzpatrick_scale: !1,
		category: "objects"
	}, lg = {
		keywords: [
			"tools",
			"build",
			"create"
		],
		char: "🔨",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ng = {
		keywords: [
			"tools",
			"build",
			"create"
		],
		char: "⚒",
		fitzpatrick_scale: !1,
		category: "objects"
	}, _g = {
		keywords: [
			"tools",
			"build",
			"create"
		],
		char: "🛠",
		fitzpatrick_scale: !1,
		category: "objects"
	}, fg = {
		keywords: ["tools", "dig"],
		char: "⛏",
		fitzpatrick_scale: !1,
		category: "objects"
	}, yg = {
		keywords: [
			"handy",
			"tools",
			"fix"
		],
		char: "🔩",
		fitzpatrick_scale: !1,
		category: "objects"
	}, pg = {
		keywords: ["cog"],
		char: "⚙",
		fitzpatrick_scale: !1,
		category: "objects"
	}, dg = {
		keywords: ["bricks"],
		char: "🧱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, kg = {
		keywords: ["lock", "arrest"],
		char: "⛓",
		fitzpatrick_scale: !1,
		category: "objects"
	}, gg = {
		keywords: ["attraction", "magnetic"],
		char: "🧲",
		fitzpatrick_scale: !1,
		category: "objects"
	}, hg = {
		keywords: [
			"violence",
			"weapon",
			"pistol",
			"revolver"
		],
		char: "🔫",
		fitzpatrick_scale: !1,
		category: "objects"
	}, mg = {
		keywords: [
			"boom",
			"explode",
			"explosion",
			"terrorism"
		],
		char: "💣",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ug = {
		keywords: [
			"dynamite",
			"boom",
			"explode",
			"explosion",
			"explosive"
		],
		char: "🧨",
		fitzpatrick_scale: !1,
		category: "objects"
	}, wg = {
		keywords: [
			"knife",
			"blade",
			"cutlery",
			"kitchen",
			"weapon"
		],
		char: "🔪",
		fitzpatrick_scale: !1,
		category: "objects"
	}, bg = {
		keywords: ["weapon"],
		char: "🗡",
		fitzpatrick_scale: !1,
		category: "objects"
	}, zg = {
		keywords: ["weapon"],
		char: "⚔",
		fitzpatrick_scale: !1,
		category: "objects"
	}, vg = {
		keywords: ["protection", "security"],
		char: "🛡",
		fitzpatrick_scale: !1,
		category: "objects"
	}, jg = {
		keywords: [
			"kills",
			"tobacco",
			"cigarette",
			"joint",
			"smoke"
		],
		char: "🚬",
		fitzpatrick_scale: !1,
		category: "objects"
	}, xg = {
		keywords: [
			"poison",
			"danger",
			"deadly",
			"scary",
			"death",
			"pirate",
			"evil"
		],
		char: "☠",
		fitzpatrick_scale: !1,
		category: "objects"
	}, qg = {
		keywords: [
			"vampire",
			"dead",
			"die",
			"death",
			"rip",
			"graveyard",
			"cemetery",
			"casket",
			"funeral",
			"box"
		],
		char: "⚰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ag = {
		keywords: [
			"dead",
			"die",
			"death",
			"rip",
			"ashes"
		],
		char: "⚱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Sg = {
		keywords: ["vase", "jar"],
		char: "🏺",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Og = {
		keywords: [
			"disco",
			"party",
			"magic",
			"circus",
			"fortune_teller"
		],
		char: "🔮",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Eg = {
		keywords: ["dhikr", "religious"],
		char: "📿",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ig = {
		keywords: ["bead", "charm"],
		char: "🧿",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Fg = {
		keywords: [
			"hair",
			"salon",
			"style"
		],
		char: "💈",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Mg = {
		keywords: [
			"distilling",
			"science",
			"experiment",
			"chemistry"
		],
		char: "⚗",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ng = {
		keywords: [
			"stars",
			"space",
			"zoom",
			"science",
			"astronomy"
		],
		char: "🔭",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Bg = {
		keywords: [
			"laboratory",
			"experiment",
			"zoomin",
			"science",
			"study"
		],
		char: "🔬",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ug = {
		keywords: ["embarrassing"],
		char: "🕳",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Dg = {
		keywords: [
			"health",
			"medicine",
			"doctor",
			"pharmacy",
			"drug"
		],
		char: "💊",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Pg = {
		keywords: [
			"health",
			"hospital",
			"drugs",
			"blood",
			"medicine",
			"needle",
			"doctor",
			"nurse"
		],
		char: "💉",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Tg = {
		keywords: [
			"biologist",
			"genetics",
			"life"
		],
		char: "🧬",
		fitzpatrick_scale: !1,
		category: "objects"
	}, $g = {
		keywords: [
			"amoeba",
			"bacteria",
			"germs"
		],
		char: "🦠",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Rg = {
		keywords: [
			"bacteria",
			"biology",
			"culture",
			"lab"
		],
		char: "🧫",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Cg = {
		keywords: [
			"chemistry",
			"experiment",
			"lab",
			"science"
		],
		char: "🧪",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Lg = {
		keywords: [
			"weather",
			"temperature",
			"hot",
			"cold"
		],
		char: "🌡",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Wg = {
		keywords: [
			"cleaning",
			"sweeping",
			"witch"
		],
		char: "🧹",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Gg = {
		keywords: ["laundry"],
		char: "🧺",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Vg = {
		keywords: ["roll"],
		char: "🧻",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Hg = {
		keywords: ["sale", "tag"],
		char: "🏷",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Jg = {
		keywords: [
			"favorite",
			"label",
			"save"
		],
		char: "🔖",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Kg = {
		keywords: [
			"restroom",
			"wc",
			"washroom",
			"bathroom",
			"potty"
		],
		char: "🚽",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Xg = {
		keywords: [
			"clean",
			"water",
			"bathroom"
		],
		char: "🚿",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Yg = {
		keywords: [
			"clean",
			"shower",
			"bathroom"
		],
		char: "🛁",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Qg = {
		keywords: [
			"bar",
			"bathing",
			"cleaning",
			"lather"
		],
		char: "🧼",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Zg = {
		keywords: [
			"absorbing",
			"cleaning",
			"porous"
		],
		char: "🧽",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ah = {
		keywords: ["moisturizer", "sunscreen"],
		char: "🧴",
		fitzpatrick_scale: !1,
		category: "objects"
	}, eh = {
		keywords: [
			"lock",
			"door",
			"password"
		],
		char: "🔑",
		fitzpatrick_scale: !1,
		category: "objects"
	}, rh = {
		keywords: [
			"lock",
			"door",
			"password"
		],
		char: "🗝",
		fitzpatrick_scale: !1,
		category: "objects"
	}, th = {
		keywords: ["read", "chill"],
		char: "🛋",
		fitzpatrick_scale: !1,
		category: "objects"
	}, sh = {
		keywords: ["bed", "rest"],
		char: "🛌",
		fitzpatrick_scale: !0,
		category: "objects"
	}, oh = {
		keywords: ["sleep", "rest"],
		char: "🛏",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ch = {
		keywords: [
			"house",
			"entry",
			"exit"
		],
		char: "🚪",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ih = {
		keywords: ["service"],
		char: "🛎",
		fitzpatrick_scale: !1,
		category: "objects"
	}, lh = {
		keywords: ["plush", "stuffed"],
		char: "🧸",
		fitzpatrick_scale: !1,
		category: "objects"
	}, nh = {
		keywords: ["photography"],
		char: "🖼",
		fitzpatrick_scale: !1,
		category: "objects"
	}, _h = {
		keywords: ["location", "direction"],
		char: "🗺",
		fitzpatrick_scale: !1,
		category: "objects"
	}, fh = {
		keywords: ["weather", "summer"],
		char: "⛱",
		fitzpatrick_scale: !1,
		category: "objects"
	}, yh = {
		keywords: [
			"rock",
			"easter island",
			"moai"
		],
		char: "🗿",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ph = {
		keywords: [
			"mall",
			"buy",
			"purchase"
		],
		char: "🛍",
		fitzpatrick_scale: !1,
		category: "objects"
	}, dh = {
		keywords: ["trolley"],
		char: "🛒",
		fitzpatrick_scale: !1,
		category: "objects"
	}, kh = {
		keywords: [
			"party",
			"celebration",
			"birthday",
			"circus"
		],
		char: "🎈",
		fitzpatrick_scale: !1,
		category: "objects"
	}, gh = {
		keywords: [
			"fish",
			"japanese",
			"koinobori",
			"carp",
			"banner"
		],
		char: "🎏",
		fitzpatrick_scale: !1,
		category: "objects"
	}, hh = {
		keywords: [
			"decoration",
			"pink",
			"girl",
			"bowtie"
		],
		char: "🎀",
		fitzpatrick_scale: !1,
		category: "objects"
	}, mh = {
		keywords: [
			"present",
			"birthday",
			"christmas",
			"xmas"
		],
		char: "🎁",
		fitzpatrick_scale: !1,
		category: "objects"
	}, uh = {
		keywords: [
			"festival",
			"party",
			"birthday",
			"circus"
		],
		char: "🎊",
		fitzpatrick_scale: !1,
		category: "objects"
	}, wh = {
		keywords: [
			"party",
			"congratulations",
			"birthday",
			"magic",
			"circus",
			"celebration"
		],
		char: "🎉",
		fitzpatrick_scale: !1,
		category: "objects"
	}, bh = {
		keywords: [
			"japanese",
			"toy",
			"kimono"
		],
		char: "🎎",
		fitzpatrick_scale: !1,
		category: "objects"
	}, zh = {
		keywords: [
			"nature",
			"ding",
			"spring",
			"bell"
		],
		char: "🎐",
		fitzpatrick_scale: !1,
		category: "objects"
	}, vh = {
		keywords: [
			"japanese",
			"nation",
			"country",
			"border"
		],
		char: "🎌",
		fitzpatrick_scale: !1,
		category: "objects"
	}, jh = {
		keywords: [
			"light",
			"paper",
			"halloween",
			"spooky"
		],
		char: "🏮",
		fitzpatrick_scale: !1,
		category: "objects"
	}, xh = {
		keywords: ["gift"],
		char: "🧧",
		fitzpatrick_scale: !1,
		category: "objects"
	}, qh = {
		keywords: [
			"letter",
			"postal",
			"inbox",
			"communication"
		],
		char: "✉️",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ah = {
		keywords: ["email", "communication"],
		char: "📩",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Sh = {
		keywords: ["email", "inbox"],
		char: "📨",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Oh = {
		keywords: [
			"email",
			"like",
			"affection",
			"envelope",
			"valentines"
		],
		char: "💌",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Eh = {
		keywords: [
			"email",
			"letter",
			"envelope"
		],
		char: "📮",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ih = {
		keywords: [
			"email",
			"communication",
			"inbox"
		],
		char: "📪",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Fh = {
		keywords: [
			"email",
			"inbox",
			"communication"
		],
		char: "📫",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Mh = {
		keywords: [
			"email",
			"inbox",
			"communication"
		],
		char: "📬",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Nh = {
		keywords: ["email", "inbox"],
		char: "📭",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Bh = {
		keywords: ["instrument", "music"],
		char: "📯",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Uh = {
		keywords: ["email", "documents"],
		char: "📥",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Dh = {
		keywords: ["inbox", "email"],
		char: "📤",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ph = {
		keywords: [
			"documents",
			"ancient",
			"history",
			"paper"
		],
		char: "📜",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Th = {
		keywords: [
			"documents",
			"office",
			"paper"
		],
		char: "📃",
		fitzpatrick_scale: !1,
		category: "objects"
	}, $h = {
		keywords: [
			"favorite",
			"save",
			"order",
			"tidy"
		],
		char: "📑",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Rh = {
		keywords: ["accounting", "expenses"],
		char: "🧾",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Ch = {
		keywords: [
			"graph",
			"presentation",
			"stats"
		],
		char: "📊",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Lh = {
		keywords: [
			"graph",
			"presentation",
			"stats",
			"recovery",
			"business",
			"economics",
			"money",
			"sales",
			"good",
			"success"
		],
		char: "📈",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Wh = {
		keywords: [
			"graph",
			"presentation",
			"stats",
			"recession",
			"business",
			"economics",
			"money",
			"sales",
			"bad",
			"failure"
		],
		char: "📉",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Gh = {
		keywords: [
			"documents",
			"office",
			"paper",
			"information"
		],
		char: "📄",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Vh = {
		keywords: ["calendar", "schedule"],
		char: "📅",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Hh = {
		keywords: [
			"schedule",
			"date",
			"planning"
		],
		char: "📆",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Jh = {
		keywords: [
			"date",
			"schedule",
			"planning"
		],
		char: "🗓",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Kh = {
		keywords: ["business", "stationery"],
		char: "📇",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Xh = {
		keywords: ["business", "stationery"],
		char: "🗃",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Yh = {
		keywords: ["election", "vote"],
		char: "🗳",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Qh = {
		keywords: ["filing", "organizing"],
		char: "🗄",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Zh = {
		keywords: ["stationery", "documents"],
		char: "📋",
		fitzpatrick_scale: !1,
		category: "objects"
	}, am = {
		keywords: ["memo", "stationery"],
		char: "🗒",
		fitzpatrick_scale: !1,
		category: "objects"
	}, em = {
		keywords: [
			"documents",
			"business",
			"office"
		],
		char: "📁",
		fitzpatrick_scale: !1,
		category: "objects"
	}, rm = {
		keywords: ["documents", "load"],
		char: "📂",
		fitzpatrick_scale: !1,
		category: "objects"
	}, tm = {
		keywords: [
			"organizing",
			"business",
			"stationery"
		],
		char: "🗂",
		fitzpatrick_scale: !1,
		category: "objects"
	}, sm = {
		keywords: ["press", "headline"],
		char: "🗞",
		fitzpatrick_scale: !1,
		category: "objects"
	}, om = {
		keywords: ["press", "headline"],
		char: "📰",
		fitzpatrick_scale: !1,
		category: "objects"
	}, cm = {
		keywords: [
			"stationery",
			"record",
			"notes",
			"paper",
			"study"
		],
		char: "📓",
		fitzpatrick_scale: !1,
		category: "objects"
	}, im = {
		keywords: [
			"read",
			"library",
			"knowledge",
			"textbook",
			"learn"
		],
		char: "📕",
		fitzpatrick_scale: !1,
		category: "objects"
	}, lm = {
		keywords: [
			"read",
			"library",
			"knowledge",
			"study"
		],
		char: "📗",
		fitzpatrick_scale: !1,
		category: "objects"
	}, nm = {
		keywords: [
			"read",
			"library",
			"knowledge",
			"learn",
			"study"
		],
		char: "📘",
		fitzpatrick_scale: !1,
		category: "objects"
	}, _m = {
		keywords: [
			"read",
			"library",
			"knowledge",
			"textbook",
			"study"
		],
		char: "📙",
		fitzpatrick_scale: !1,
		category: "objects"
	}, fm = {
		keywords: [
			"classroom",
			"notes",
			"record",
			"paper",
			"study"
		],
		char: "📔",
		fitzpatrick_scale: !1,
		category: "objects"
	}, ym = {
		keywords: ["notes", "paper"],
		char: "📒",
		fitzpatrick_scale: !1,
		category: "objects"
	}, pm = {
		keywords: [
			"literature",
			"library",
			"study"
		],
		char: "📚",
		fitzpatrick_scale: !1,
		category: "objects"
	}, dm = {
		keywords: [
			"book",
			"read",
			"library",
			"knowledge",
			"literature",
			"learn",
			"study"
		],
		char: "📖",
		fitzpatrick_scale: !1,
		category: "objects"
	}, km = {
		keywords: ["diaper"],
		char: "🧷",
		fitzpatrick_scale: !1,
		category: "objects"
	}, gm = {
		keywords: ["rings", "url"],
		char: "🔗",
		fitzpatrick_scale: !1,
		category: "objects"
	}, hm = {
		keywords: ["documents", "stationery"],
		char: "📎",
		fitzpatrick_scale: !1,
		category: "objects"
	}, mm = {
		keywords: ["documents", "stationery"],
		char: "🖇",
		fitzpatrick_scale: !1,
		category: "objects"
	}, um = {
		keywords: ["stationery", "cut"],
		char: "✂️",
		fitzpatrick_scale: !1,
		category: "objects"
	}, wm = {
		keywords: [
			"stationery",
			"math",
			"architect",
			"sketch"
		],
		char: "📐",
		fitzpatrick_scale: !1,
		category: "objects"
	}, bm = {
		keywords: [
			"stationery",
			"calculate",
			"length",
			"math",
			"school",
			"drawing",
			"architect",
			"sketch"
		],
		char: "📏",
		fitzpatrick_scale: !1,
		category: "objects"
	}, zm = {
		keywords: ["calculation"],
		char: "🧮",
		fitzpatrick_scale: !1,
		category: "objects"
	}, vm = {
		keywords: [
			"stationery",
			"mark",
			"here"
		],
		char: "📌",
		fitzpatrick_scale: !1,
		category: "objects"
	}, jm = {
		keywords: [
			"stationery",
			"location",
			"map",
			"here"
		],
		char: "📍",
		fitzpatrick_scale: !1,
		category: "objects"
	}, xm = {
		keywords: [
			"mark",
			"milestone",
			"place"
		],
		char: "🚩",
		fitzpatrick_scale: !1,
		category: "objects"
	}, qm = {
		keywords: [
			"losing",
			"loser",
			"lost",
			"surrender",
			"give up",
			"fail"
		],
		char: "🏳",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Am = {
		keywords: ["pirate"],
		char: "🏴",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Sm = {
		keywords: [
			"flag",
			"rainbow",
			"pride",
			"gay",
			"lgbt",
			"glbt",
			"queer",
			"homosexual",
			"lesbian",
			"bisexual",
			"transgender"
		],
		char: "🏳️‍🌈",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Om = {
		keywords: ["security", "privacy"],
		char: "🔐",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Em = {
		keywords: [
			"security",
			"password",
			"padlock"
		],
		char: "🔒",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Im = {
		keywords: ["privacy", "security"],
		char: "🔓",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Fm = {
		keywords: ["security", "secret"],
		char: "🔏",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Mm = {
		keywords: [
			"stationery",
			"writing",
			"write"
		],
		char: "🖊",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Nm = {
		keywords: [
			"stationery",
			"writing",
			"write"
		],
		char: "🖋",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Bm = {
		keywords: [
			"pen",
			"stationery",
			"writing",
			"write"
		],
		char: "✒️",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Um = {
		keywords: [
			"write",
			"documents",
			"stationery",
			"pencil",
			"paper",
			"writing",
			"legal",
			"exam",
			"quiz",
			"test",
			"study",
			"compose"
		],
		char: "📝",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Dm = {
		keywords: [
			"stationery",
			"write",
			"paper",
			"writing",
			"school",
			"study"
		],
		char: "✏️",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Pm = {
		keywords: ["drawing", "creativity"],
		char: "🖍",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Tm = {
		keywords: [
			"drawing",
			"creativity",
			"art"
		],
		char: "🖌",
		fitzpatrick_scale: !1,
		category: "objects"
	}, $m = {
		keywords: [
			"search",
			"zoom",
			"find",
			"detective"
		],
		char: "🔍",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Rm = {
		keywords: [
			"search",
			"zoom",
			"find",
			"detective"
		],
		char: "🔎",
		fitzpatrick_scale: !1,
		category: "objects"
	}, Cm = {
		keywords: [
			"love",
			"like",
			"valentines"
		],
		char: "❤️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Lm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "🧡",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Wm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Gm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💚",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Vm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💙",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Hm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💜",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Jm = {
		keywords: ["evil"],
		char: "🖤",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Km = {
		keywords: [
			"sad",
			"sorry",
			"break",
			"heart",
			"heartbreak"
		],
		char: "💔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Xm = {
		keywords: ["decoration", "love"],
		char: "❣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ym = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines",
			"heart"
		],
		char: "💕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Qm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💞",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Zm = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines",
			"pink",
			"heart"
		],
		char: "💓",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, au = {
		keywords: [
			"like",
			"love",
			"affection",
			"valentines",
			"pink"
		],
		char: "💗",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, eu = {
		keywords: [
			"love",
			"like",
			"affection",
			"valentines"
		],
		char: "💖",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ru = {
		keywords: [
			"love",
			"like",
			"heart",
			"affection",
			"valentines"
		],
		char: "💘",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, tu = {
		keywords: ["love", "valentines"],
		char: "💝",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, su = {
		keywords: [
			"purple-square",
			"love",
			"like"
		],
		char: "💟",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ou = {
		keywords: ["hippie"],
		char: "☮",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, cu = {
		keywords: ["christianity"],
		char: "✝",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, iu = {
		keywords: ["islam"],
		char: "☪",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, lu = {
		keywords: [
			"hinduism",
			"buddhism",
			"sikhism",
			"jainism"
		],
		char: "🕉",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, nu = {
		keywords: [
			"hinduism",
			"buddhism",
			"sikhism",
			"jainism"
		],
		char: "☸",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, _u = {
		keywords: ["judaism"],
		char: "✡",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, fu = {
		keywords: [
			"purple-square",
			"religion",
			"jewish",
			"hexagram"
		],
		char: "🔯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, yu = {
		keywords: [
			"hanukkah",
			"candles",
			"jewish"
		],
		char: "🕎",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, pu = {
		keywords: ["balance"],
		char: "☯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, du = {
		keywords: ["suppedaneum", "religion"],
		char: "☦",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ku = {
		keywords: [
			"religion",
			"church",
			"temple",
			"prayer"
		],
		char: "🛐",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, gu = {
		keywords: [
			"sign",
			"purple-square",
			"constellation",
			"astrology"
		],
		char: "⛎",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, hu = {
		keywords: [
			"sign",
			"purple-square",
			"zodiac",
			"astrology"
		],
		char: "♈",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, mu = {
		keywords: [
			"purple-square",
			"sign",
			"zodiac",
			"astrology"
		],
		char: "♉",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, uu = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology"
		],
		char: "♊",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, wu = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology"
		],
		char: "♋",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, bu = {
		keywords: [
			"sign",
			"purple-square",
			"zodiac",
			"astrology"
		],
		char: "♌",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, zu = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology"
		],
		char: "♍",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, vu = {
		keywords: [
			"sign",
			"purple-square",
			"zodiac",
			"astrology"
		],
		char: "♎",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ju = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology",
			"scorpio"
		],
		char: "♏",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, xu = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology"
		],
		char: "♐",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, qu = {
		keywords: [
			"sign",
			"zodiac",
			"purple-square",
			"astrology"
		],
		char: "♑",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Au = {
		keywords: [
			"sign",
			"purple-square",
			"zodiac",
			"astrology"
		],
		char: "♒",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Su = {
		keywords: [
			"purple-square",
			"sign",
			"zodiac",
			"astrology"
		],
		char: "♓",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ou = {
		keywords: ["purple-square", "words"],
		char: "🆔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Eu = {
		keywords: [
			"science",
			"physics",
			"chemistry"
		],
		char: "⚛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Iu = {
		keywords: [
			"kanji",
			"japanese",
			"chinese",
			"empty",
			"sky",
			"blue-square"
		],
		char: "🈳",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Fu = {
		keywords: [
			"cut",
			"divide",
			"chinese",
			"kanji",
			"pink-square"
		],
		char: "🈹",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Mu = {
		keywords: ["nuclear", "danger"],
		char: "☢",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Nu = {
		keywords: ["danger"],
		char: "☣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Bu = {
		keywords: [
			"mute",
			"orange-square",
			"silence",
			"quiet"
		],
		char: "📴",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Uu = {
		keywords: ["orange-square", "phone"],
		char: "📳",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Du = {
		keywords: [
			"orange-square",
			"chinese",
			"have",
			"kanji"
		],
		char: "🈶",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Pu = {
		keywords: [
			"nothing",
			"chinese",
			"kanji",
			"japanese",
			"orange-square"
		],
		char: "🈚",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Tu = {
		keywords: [
			"chinese",
			"japanese",
			"kanji",
			"orange-square"
		],
		char: "🈸",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, $u = {
		keywords: [
			"japanese",
			"opening hours",
			"orange-square"
		],
		char: "🈺",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ru = {
		keywords: [
			"chinese",
			"month",
			"moon",
			"japanese",
			"orange-square",
			"kanji"
		],
		char: "🈷️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Cu = {
		keywords: [
			"orange-square",
			"shape",
			"polygon"
		],
		char: "✴️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Lu = {
		keywords: ["words", "orange-square"],
		char: "🆚",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Wu = {
		keywords: [
			"ok",
			"good",
			"chinese",
			"kanji",
			"agree",
			"yes",
			"orange-circle"
		],
		char: "🉑",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Gu = {
		keywords: ["japanese", "spring"],
		char: "💮",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Vu = {
		keywords: [
			"chinese",
			"kanji",
			"obtain",
			"get",
			"circle"
		],
		char: "🉐",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Hu = {
		keywords: [
			"privacy",
			"chinese",
			"sshh",
			"kanji",
			"red-circle"
		],
		char: "㊙️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ju = {
		keywords: [
			"chinese",
			"kanji",
			"japanese",
			"red-circle"
		],
		char: "㊗️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ku = {
		keywords: [
			"japanese",
			"chinese",
			"join",
			"kanji",
			"red-square"
		],
		char: "🈴",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Xu = {
		keywords: [
			"full",
			"chinese",
			"japanese",
			"red-square",
			"kanji"
		],
		char: "🈵",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Yu = {
		keywords: [
			"kanji",
			"japanese",
			"chinese",
			"forbidden",
			"limit",
			"restricted",
			"red-square"
		],
		char: "🈲",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Qu = {
		keywords: [
			"red-square",
			"alphabet",
			"letter"
		],
		char: "🅰️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Zu = {
		keywords: [
			"red-square",
			"alphabet",
			"letter"
		],
		char: "🅱️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, aw = {
		keywords: ["red-square", "alphabet"],
		char: "🆎",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ew = {
		keywords: [
			"alphabet",
			"words",
			"red-square"
		],
		char: "🆑",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, rw = {
		keywords: [
			"alphabet",
			"red-square",
			"letter"
		],
		char: "🅾️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, tw = {
		keywords: [
			"help",
			"red-square",
			"words",
			"emergency",
			"911"
		],
		char: "🆘",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, sw = {
		keywords: [
			"limit",
			"security",
			"privacy",
			"bad",
			"denied",
			"stop",
			"circle"
		],
		char: "⛔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ow = {
		keywords: ["fire", "forbid"],
		char: "📛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, cw = {
		keywords: [
			"forbid",
			"stop",
			"limit",
			"denied",
			"disallow",
			"circle"
		],
		char: "🚫",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, iw = {
		keywords: [
			"no",
			"delete",
			"remove",
			"cancel",
			"red"
		],
		char: "❌",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, lw = {
		keywords: ["circle", "round"],
		char: "⭕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, nw = {
		keywords: ["stop"],
		char: "🛑",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, _w = {
		keywords: ["angry", "mad"],
		char: "💢",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, fw = {
		keywords: [
			"bath",
			"warm",
			"relax"
		],
		char: "♨️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, yw = {
		keywords: [
			"rules",
			"crossing",
			"walking",
			"circle"
		],
		char: "🚷",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, pw = {
		keywords: [
			"trash",
			"bin",
			"garbage",
			"circle"
		],
		char: "🚯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, dw = {
		keywords: [
			"cyclist",
			"prohibited",
			"circle"
		],
		char: "🚳",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, kw = {
		keywords: [
			"18",
			"drink",
			"pub",
			"night",
			"minor",
			"circle"
		],
		char: "🔞",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, gw = {
		keywords: [
			"iphone",
			"mute",
			"circle"
		],
		char: "📵",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, hw = {
		keywords: [
			"heavy_exclamation_mark",
			"danger",
			"surprise",
			"punctuation",
			"wow",
			"warning"
		],
		char: "❗",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, mw = {
		keywords: [
			"surprise",
			"punctuation",
			"gray",
			"wow",
			"warning"
		],
		char: "❕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, uw = {
		keywords: ["doubt", "confused"],
		char: "❓",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ww = {
		keywords: [
			"doubts",
			"gray",
			"huh",
			"confused"
		],
		char: "❔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, bw = {
		keywords: ["exclamation", "surprise"],
		char: "‼️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, zw = {
		keywords: [
			"wat",
			"punctuation",
			"surprise"
		],
		char: "⁉️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, vw = {
		keywords: [
			"sun",
			"afternoon",
			"warm",
			"summer"
		],
		char: "🔅",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, jw = {
		keywords: ["sun", "light"],
		char: "🔆",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, xw = {
		keywords: ["weapon", "spear"],
		char: "🔱",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, qw = {
		keywords: ["decorative", "scout"],
		char: "⚜",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Aw = {
		keywords: [
			"graph",
			"presentation",
			"stats",
			"business",
			"economics",
			"bad"
		],
		char: "〽️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Sw = {
		keywords: [
			"exclamation",
			"wip",
			"alert",
			"error",
			"problem",
			"issue"
		],
		char: "⚠️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ow = {
		keywords: [
			"school",
			"warning",
			"danger",
			"sign",
			"driving",
			"yellow-diamond"
		],
		char: "🚸",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ew = {
		keywords: ["badge", "shield"],
		char: "🔰",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Iw = {
		keywords: [
			"arrow",
			"environment",
			"garbage",
			"trash"
		],
		char: "♻️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Fw = {
		keywords: [
			"chinese",
			"point",
			"green-square",
			"kanji"
		],
		char: "🈯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Mw = {
		keywords: [
			"green-square",
			"graph",
			"presentation",
			"stats"
		],
		char: "💹",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Nw = {
		keywords: [
			"stars",
			"green-square",
			"awesome",
			"good",
			"fireworks"
		],
		char: "❇️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Bw = {
		keywords: [
			"star",
			"sparkle",
			"green-square"
		],
		char: "✳️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Uw = {
		keywords: [
			"x",
			"green-square",
			"no",
			"deny"
		],
		char: "❎",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Dw = {
		keywords: [
			"green-square",
			"ok",
			"agree",
			"vote",
			"election",
			"answer",
			"tick"
		],
		char: "✅",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Pw = {
		keywords: [
			"jewel",
			"blue",
			"gem",
			"crystal",
			"fancy"
		],
		char: "💠",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Tw = {
		keywords: [
			"weather",
			"swirl",
			"blue",
			"cloud",
			"vortex",
			"spiral",
			"whirlpool",
			"spin",
			"tornado",
			"hurricane",
			"typhoon"
		],
		char: "🌀",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, $w = {
		keywords: ["tape", "cassette"],
		char: "➿",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Rw = {
		keywords: [
			"earth",
			"international",
			"world",
			"internet",
			"interweb",
			"i18n"
		],
		char: "🌐",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Cw = {
		keywords: [
			"alphabet",
			"blue-circle",
			"letter"
		],
		char: "Ⓜ️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Lw = {
		keywords: [
			"money",
			"sales",
			"cash",
			"blue-square",
			"payment",
			"bank"
		],
		char: "🏧",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ww = {
		keywords: [
			"japanese",
			"blue-square",
			"katakana"
		],
		char: "🈂️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Gw = {
		keywords: ["custom", "blue-square"],
		char: "🛂",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Vw = {
		keywords: [
			"passport",
			"border",
			"blue-square"
		],
		char: "🛃",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Hw = {
		keywords: [
			"blue-square",
			"airport",
			"transport"
		],
		char: "🛄",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Jw = {
		keywords: ["blue-square", "travel"],
		char: "🛅",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Kw = {
		keywords: [
			"blue-square",
			"disabled",
			"a11y",
			"accessibility"
		],
		char: "♿",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Xw = {
		keywords: [
			"cigarette",
			"blue-square",
			"smell",
			"smoke"
		],
		char: "🚭",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Yw = {
		keywords: [
			"toilet",
			"restroom",
			"blue-square"
		],
		char: "🚾",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Qw = {
		keywords: [
			"cars",
			"blue-square",
			"alphabet",
			"letter"
		],
		char: "🅿️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Zw = {
		keywords: [
			"blue-square",
			"liquid",
			"restroom",
			"cleaning",
			"faucet"
		],
		char: "🚰",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ab = {
		keywords: [
			"toilet",
			"restroom",
			"wc",
			"blue-square",
			"gender",
			"male"
		],
		char: "🚹",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, eb = {
		keywords: [
			"purple-square",
			"woman",
			"female",
			"toilet",
			"loo",
			"restroom",
			"gender"
		],
		char: "🚺",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, rb = {
		keywords: ["orange-square", "child"],
		char: "🚼",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, tb = {
		keywords: [
			"blue-square",
			"toilet",
			"refresh",
			"wc",
			"gender"
		],
		char: "🚻",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, sb = {
		keywords: [
			"blue-square",
			"sign",
			"human",
			"info"
		],
		char: "🚮",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ob = {
		keywords: [
			"blue-square",
			"record",
			"film",
			"movie",
			"curtain",
			"stage",
			"theater"
		],
		char: "🎦",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, cb = {
		keywords: [
			"blue-square",
			"reception",
			"phone",
			"internet",
			"connection",
			"wifi",
			"bluetooth",
			"bars"
		],
		char: "📶",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ib = {
		keywords: [
			"blue-square",
			"here",
			"katakana",
			"japanese",
			"destination"
		],
		char: "🈁",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, lb = {
		keywords: [
			"blue-square",
			"words",
			"shape",
			"icon"
		],
		char: "🆖",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, nb = {
		keywords: [
			"good",
			"agree",
			"yes",
			"blue-square"
		],
		char: "🆗",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, _b = {
		keywords: [
			"blue-square",
			"above",
			"high"
		],
		char: "🆙",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, fb = {
		keywords: ["words", "blue-square"],
		char: "🆒",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, yb = {
		keywords: ["blue-square", "words"],
		char: "🆓",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, pb = {
		keywords: [
			"0",
			"numbers",
			"blue-square",
			"null"
		],
		char: "0️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, db = {
		keywords: [
			"blue-square",
			"numbers",
			"1"
		],
		char: "1️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, kb = {
		keywords: [
			"numbers",
			"2",
			"prime",
			"blue-square"
		],
		char: "2️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, gb = {
		keywords: [
			"3",
			"numbers",
			"prime",
			"blue-square"
		],
		char: "3️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, hb = {
		keywords: [
			"4",
			"numbers",
			"blue-square"
		],
		char: "4️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, mb = {
		keywords: [
			"5",
			"numbers",
			"blue-square",
			"prime"
		],
		char: "5️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ub = {
		keywords: [
			"6",
			"numbers",
			"blue-square"
		],
		char: "6️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, wb = {
		keywords: [
			"7",
			"numbers",
			"blue-square",
			"prime"
		],
		char: "7️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, bb = {
		keywords: [
			"8",
			"blue-square",
			"numbers"
		],
		char: "8️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, zb = {
		keywords: [
			"blue-square",
			"numbers",
			"9"
		],
		char: "9️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, vb = {
		keywords: [
			"numbers",
			"10",
			"blue-square"
		],
		char: "🔟",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, jb = {
		keywords: ["star", "keycap"],
		char: "*⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, xb = {
		keywords: ["blue-square"],
		char: "⏏️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, qb = {
		keywords: [
			"blue-square",
			"right",
			"direction",
			"play"
		],
		char: "▶️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ab = {
		keywords: ["pause", "blue-square"],
		char: "⏸",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Sb = {
		keywords: [
			"forward",
			"next",
			"blue-square"
		],
		char: "⏭",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ob = {
		keywords: ["blue-square"],
		char: "⏹",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Eb = {
		keywords: ["blue-square"],
		char: "⏺",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ib = {
		keywords: [
			"blue-square",
			"play",
			"pause"
		],
		char: "⏯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Fb = {
		keywords: ["backward"],
		char: "⏮",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Mb = {
		keywords: [
			"blue-square",
			"play",
			"speed",
			"continue"
		],
		char: "⏩",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Nb = {
		keywords: ["play", "blue-square"],
		char: "⏪",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Bb = {
		keywords: [
			"blue-square",
			"shuffle",
			"music",
			"random"
		],
		char: "🔀",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ub = {
		keywords: ["loop", "record"],
		char: "🔁",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Db = {
		keywords: ["blue-square", "loop"],
		char: "🔂",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Pb = {
		keywords: [
			"blue-square",
			"left",
			"direction"
		],
		char: "◀️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Tb = {
		keywords: [
			"blue-square",
			"triangle",
			"direction",
			"point",
			"forward",
			"top"
		],
		char: "🔼",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, $b = {
		keywords: [
			"blue-square",
			"direction",
			"bottom"
		],
		char: "🔽",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Rb = {
		keywords: [
			"blue-square",
			"direction",
			"top"
		],
		char: "⏫",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Cb = {
		keywords: [
			"blue-square",
			"direction",
			"bottom"
		],
		char: "⏬",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Lb = {
		keywords: ["blue-square", "next"],
		char: "➡️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Wb = {
		keywords: [
			"blue-square",
			"previous",
			"back"
		],
		char: "⬅️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Gb = {
		keywords: [
			"blue-square",
			"continue",
			"top",
			"direction"
		],
		char: "⬆️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Vb = {
		keywords: [
			"blue-square",
			"direction",
			"bottom"
		],
		char: "⬇️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Hb = {
		keywords: [
			"blue-square",
			"point",
			"direction",
			"diagonal",
			"northeast"
		],
		char: "↗️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Jb = {
		keywords: [
			"blue-square",
			"direction",
			"diagonal",
			"southeast"
		],
		char: "↘️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Kb = {
		keywords: [
			"blue-square",
			"direction",
			"diagonal",
			"southwest"
		],
		char: "↙️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Xb = {
		keywords: [
			"blue-square",
			"point",
			"direction",
			"diagonal",
			"northwest"
		],
		char: "↖️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Yb = {
		keywords: [
			"blue-square",
			"direction",
			"way",
			"vertical"
		],
		char: "↕️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Qb = {
		keywords: [
			"shape",
			"direction",
			"horizontal",
			"sideways"
		],
		char: "↔️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Zb = {
		keywords: [
			"blue-square",
			"sync",
			"cycle"
		],
		char: "🔄",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, az = {
		keywords: [
			"blue-square",
			"return",
			"rotate",
			"direction"
		],
		char: "↪️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ez = {
		keywords: [
			"back",
			"return",
			"blue-square",
			"undo",
			"enter"
		],
		char: "↩️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, rz = {
		keywords: [
			"blue-square",
			"direction",
			"top"
		],
		char: "⤴️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, tz = {
		keywords: [
			"blue-square",
			"direction",
			"bottom"
		],
		char: "⤵️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, sz = {
		keywords: [
			"symbol",
			"blue-square",
			"twitter"
		],
		char: "#️⃣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, oz = {
		keywords: [
			"blue-square",
			"alphabet",
			"letter"
		],
		char: "ℹ️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, cz = {
		keywords: ["blue-square", "alphabet"],
		char: "🔤",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, iz = {
		keywords: ["blue-square", "alphabet"],
		char: "🔡",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, lz = {
		keywords: [
			"alphabet",
			"words",
			"blue-square"
		],
		char: "🔠",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, nz = {
		keywords: [
			"blue-square",
			"music",
			"note",
			"ampersand",
			"percent",
			"glyphs",
			"characters"
		],
		char: "🔣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, _z = {
		keywords: [
			"score",
			"tone",
			"sound"
		],
		char: "🎵",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, fz = {
		keywords: ["music", "score"],
		char: "🎶",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, yz = {
		keywords: [
			"draw",
			"line",
			"moustache",
			"mustache",
			"squiggle",
			"scribble"
		],
		char: "〰️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, pz = {
		keywords: [
			"scribble",
			"draw",
			"shape",
			"squiggle"
		],
		char: "➰",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, dz = {
		keywords: [
			"ok",
			"nike",
			"answer",
			"yes",
			"tick"
		],
		char: "✔️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, kz = {
		keywords: [
			"sync",
			"cycle",
			"round",
			"repeat"
		],
		char: "🔃",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, gz = {
		keywords: [
			"math",
			"calculation",
			"addition",
			"more",
			"increase"
		],
		char: "➕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, hz = {
		keywords: [
			"math",
			"calculation",
			"subtract",
			"less"
		],
		char: "➖",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, mz = {
		keywords: [
			"divide",
			"math",
			"calculation"
		],
		char: "➗",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, uz = {
		keywords: ["math", "calculation"],
		char: "✖️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, wz = {
		keywords: ["forever"],
		char: "♾",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, bz = {
		keywords: [
			"money",
			"sales",
			"payment",
			"currency",
			"buck"
		],
		char: "💲",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, zz = {
		keywords: [
			"money",
			"sales",
			"dollar",
			"travel"
		],
		char: "💱",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, vz = {
		keywords: [
			"ip",
			"license",
			"circle",
			"law",
			"legal"
		],
		char: "©️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, jz = {
		keywords: ["alphabet", "circle"],
		char: "®️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, xz = {
		keywords: [
			"trademark",
			"brand",
			"law",
			"legal"
		],
		char: "™️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, qz = {
		keywords: ["words", "arrow"],
		char: "🔚",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Az = {
		keywords: [
			"arrow",
			"words",
			"return"
		],
		char: "🔙",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Sz = {
		keywords: ["arrow", "words"],
		char: "🔛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Oz = {
		keywords: ["words", "blue-square"],
		char: "🔝",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ez = {
		keywords: ["arrow", "words"],
		char: "🔜",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Iz = {
		keywords: [
			"ok",
			"agree",
			"confirm",
			"black-square",
			"vote",
			"election",
			"yes",
			"tick"
		],
		char: "☑️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Fz = {
		keywords: [
			"input",
			"old",
			"music",
			"circle"
		],
		char: "🔘",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Mz = {
		keywords: ["shape", "round"],
		char: "⚪",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Nz = {
		keywords: [
			"shape",
			"button",
			"round"
		],
		char: "⚫",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Bz = {
		keywords: [
			"shape",
			"error",
			"danger"
		],
		char: "🔴",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Uz = {
		keywords: [
			"shape",
			"icon",
			"button"
		],
		char: "🔵",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Dz = {
		keywords: [
			"shape",
			"jewel",
			"gem"
		],
		char: "🔸",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Pz = {
		keywords: [
			"shape",
			"jewel",
			"gem"
		],
		char: "🔹",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Tz = {
		keywords: [
			"shape",
			"jewel",
			"gem"
		],
		char: "🔶",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, $z = {
		keywords: [
			"shape",
			"jewel",
			"gem"
		],
		char: "🔷",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Rz = {
		keywords: [
			"shape",
			"direction",
			"up",
			"top"
		],
		char: "🔺",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Cz = {
		keywords: ["shape", "icon"],
		char: "▪️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Lz = {
		keywords: ["shape", "icon"],
		char: "▫️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Wz = {
		keywords: [
			"shape",
			"icon",
			"button"
		],
		char: "⬛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Gz = {
		keywords: [
			"shape",
			"icon",
			"stone",
			"button"
		],
		char: "⬜",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Vz = {
		keywords: [
			"shape",
			"direction",
			"bottom"
		],
		char: "🔻",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Hz = {
		keywords: [
			"shape",
			"button",
			"icon"
		],
		char: "◼️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Jz = {
		keywords: [
			"shape",
			"stone",
			"icon"
		],
		char: "◻️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Kz = {
		keywords: [
			"icon",
			"shape",
			"button"
		],
		char: "◾",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Xz = {
		keywords: [
			"shape",
			"stone",
			"icon",
			"button"
		],
		char: "◽",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Yz = {
		keywords: [
			"shape",
			"input",
			"frame"
		],
		char: "🔲",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Qz = {
		keywords: ["shape", "input"],
		char: "🔳",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Zz = {
		keywords: [
			"sound",
			"volume",
			"silence",
			"broadcast"
		],
		char: "🔈",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, av = {
		keywords: [
			"volume",
			"speaker",
			"broadcast"
		],
		char: "🔉",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ev = {
		keywords: [
			"volume",
			"noise",
			"noisy",
			"speaker",
			"broadcast"
		],
		char: "🔊",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, rv = {
		keywords: [
			"sound",
			"volume",
			"silence",
			"quiet"
		],
		char: "🔇",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, tv = {
		keywords: [
			"sound",
			"speaker",
			"volume"
		],
		char: "📣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, sv = {
		keywords: ["volume", "sound"],
		char: "📢",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, ov = {
		keywords: [
			"sound",
			"notification",
			"christmas",
			"xmas",
			"chime"
		],
		char: "🔔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, cv = {
		keywords: [
			"sound",
			"volume",
			"mute",
			"quiet",
			"silent"
		],
		char: "🔕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, iv = {
		keywords: [
			"poker",
			"cards",
			"game",
			"play",
			"magic"
		],
		char: "🃏",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, lv = {
		keywords: [
			"game",
			"play",
			"chinese",
			"kanji"
		],
		char: "🀄",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, nv = {
		keywords: [
			"poker",
			"cards",
			"suits",
			"magic"
		],
		char: "♠️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, _v = {
		keywords: [
			"poker",
			"cards",
			"magic",
			"suits"
		],
		char: "♣️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, fv = {
		keywords: [
			"poker",
			"cards",
			"magic",
			"suits"
		],
		char: "♥️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, yv = {
		keywords: [
			"poker",
			"cards",
			"magic",
			"suits"
		],
		char: "♦️",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, pv = {
		keywords: [
			"game",
			"sunset",
			"red"
		],
		char: "🎴",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, dv = {
		keywords: [
			"bubble",
			"cloud",
			"speech",
			"thinking",
			"dream"
		],
		char: "💭",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, kv = {
		keywords: [
			"caption",
			"speech",
			"thinking",
			"mad"
		],
		char: "🗯",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, gv = {
		keywords: [
			"bubble",
			"words",
			"message",
			"talk",
			"chatting"
		],
		char: "💬",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, hv = {
		keywords: [
			"words",
			"message",
			"talk",
			"chatting"
		],
		char: "🗨",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, mv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕐",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, uv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕑",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, wv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕒",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, bv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕓",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, zv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕔",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, vv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule",
			"dawn",
			"dusk"
		],
		char: "🕕",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, jv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕖",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, xv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕗",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, qv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕘",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Av = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕙",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Sv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕚",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ov = {
		keywords: [
			"time",
			"noon",
			"midnight",
			"midday",
			"late",
			"early",
			"schedule"
		],
		char: "🕛",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Ev = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕜",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Iv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕝",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Fv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕞",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Mv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕟",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Nv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕠",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Bv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕡",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Uv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕢",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Dv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕣",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Pv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕤",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Tv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕥",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, $v = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕦",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Rv = {
		keywords: [
			"time",
			"late",
			"early",
			"schedule"
		],
		char: "🕧",
		fitzpatrick_scale: !1,
		category: "symbols"
	}, Cv = {
		keywords: [
			"af",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Lv = {
		keywords: [
			"Åland",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇽",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Wv = {
		keywords: [
			"al",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Gv = {
		keywords: [
			"dz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇩🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Vv = {
		keywords: [
			"american",
			"ws",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Hv = {
		keywords: [
			"ad",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Jv = {
		keywords: [
			"ao",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Kv = {
		keywords: [
			"ai",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Xv = {
		keywords: [
			"aq",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇶",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Yv = {
		keywords: [
			"antigua",
			"barbuda",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Qv = {
		keywords: [
			"ar",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Zv = {
		keywords: [
			"am",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, aj = {
		keywords: [
			"aw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ej = {
		keywords: [
			"au",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, rj = {
		keywords: [
			"at",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, tj = {
		keywords: [
			"az",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, sj = {
		keywords: [
			"bs",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, oj = {
		keywords: [
			"bh",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, cj = {
		keywords: [
			"bd",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ij = {
		keywords: [
			"bb",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇧",
		fitzpatrick_scale: !1,
		category: "flags"
	}, lj = {
		keywords: [
			"by",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, nj = {
		keywords: [
			"be",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, _j = {
		keywords: [
			"bz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, fj = {
		keywords: [
			"bj",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇯",
		fitzpatrick_scale: !1,
		category: "flags"
	}, yj = {
		keywords: [
			"bm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, pj = {
		keywords: [
			"bt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, dj = {
		keywords: [
			"bo",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, kj = {
		keywords: [
			"bonaire",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇶",
		fitzpatrick_scale: !1,
		category: "flags"
	}, gj = {
		keywords: [
			"bosnia",
			"herzegovina",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, hj = {
		keywords: [
			"bw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, mj = {
		keywords: [
			"br",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, uj = {
		keywords: [
			"british",
			"indian",
			"ocean",
			"territory",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, wj = {
		keywords: [
			"british",
			"virgin",
			"islands",
			"bvi",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, bj = {
		keywords: [
			"bn",
			"darussalam",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, zj = {
		keywords: [
			"bg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, vj = {
		keywords: [
			"burkina",
			"faso",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, jj = {
		keywords: [
			"bi",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, xj = {
		keywords: [
			"cabo",
			"verde",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇻",
		fitzpatrick_scale: !1,
		category: "flags"
	}, qj = {
		keywords: [
			"kh",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Aj = {
		keywords: [
			"cm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Sj = {
		keywords: [
			"ca",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Oj = {
		keywords: [
			"canary",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ej = {
		keywords: [
			"cayman",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ij = {
		keywords: [
			"central",
			"african",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Fj = {
		keywords: [
			"td",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Mj = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Nj = {
		keywords: [
			"china",
			"chinese",
			"prc",
			"flag",
			"country",
			"nation",
			"banner"
		],
		char: "🇨🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Bj = {
		keywords: [
			"christmas",
			"island",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇽",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Uj = {
		keywords: [
			"cocos",
			"keeling",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Dj = {
		keywords: [
			"co",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Pj = {
		keywords: [
			"km",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Tj = {
		keywords: [
			"congo",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, $j = {
		keywords: [
			"congo",
			"democratic",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Rj = {
		keywords: [
			"cook",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Cj = {
		keywords: [
			"costa",
			"rica",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Lj = {
		keywords: [
			"hr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇭🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Wj = {
		keywords: [
			"cu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Gj = {
		keywords: [
			"curaçao",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Vj = {
		keywords: [
			"cy",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Hj = {
		keywords: [
			"cz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Jj = {
		keywords: [
			"dk",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇩🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Kj = {
		keywords: [
			"dj",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇩🇯",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Xj = {
		keywords: [
			"dm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇩🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Yj = {
		keywords: [
			"dominican",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇩🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Qj = {
		keywords: [
			"ec",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Zj = {
		keywords: [
			"eg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ax = {
		keywords: [
			"el",
			"salvador",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇻",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ex = {
		keywords: [
			"equatorial",
			"gn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇶",
		fitzpatrick_scale: !1,
		category: "flags"
	}, rx = {
		keywords: [
			"er",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, tx = {
		keywords: [
			"ee",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, sx = {
		keywords: [
			"et",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ox = {
		keywords: [
			"european",
			"union",
			"flag",
			"banner"
		],
		char: "🇪🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, cx = {
		keywords: [
			"falkland",
			"islands",
			"malvinas",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇫🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ix = {
		keywords: [
			"faroe",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇫🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, lx = {
		keywords: [
			"fj",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇫🇯",
		fitzpatrick_scale: !1,
		category: "flags"
	}, nx = {
		keywords: [
			"fi",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇫🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, _x = {
		keywords: [
			"banner",
			"flag",
			"nation",
			"france",
			"french",
			"country"
		],
		char: "🇫🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, fx = {
		keywords: [
			"french",
			"guiana",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, yx = {
		keywords: [
			"french",
			"polynesia",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, px = {
		keywords: [
			"french",
			"southern",
			"territories",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, dx = {
		keywords: [
			"ga",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, kx = {
		keywords: [
			"gm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, gx = {
		keywords: [
			"ge",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, hx = {
		keywords: [
			"german",
			"nation",
			"flag",
			"country",
			"banner"
		],
		char: "🇩🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, mx = {
		keywords: [
			"gh",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, ux = {
		keywords: [
			"gi",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, wx = {
		keywords: [
			"gr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, bx = {
		keywords: [
			"gl",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, zx = {
		keywords: [
			"gd",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, vx = {
		keywords: [
			"gp",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇵",
		fitzpatrick_scale: !1,
		category: "flags"
	}, jx = {
		keywords: [
			"gu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, xx = {
		keywords: [
			"gt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, qx = {
		keywords: [
			"gg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ax = {
		keywords: [
			"gn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Sx = {
		keywords: [
			"gw",
			"bissau",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ox = {
		keywords: [
			"gy",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ex = {
		keywords: [
			"ht",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇭🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ix = {
		keywords: [
			"hn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇭🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Fx = {
		keywords: [
			"hong",
			"kong",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇭🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Mx = {
		keywords: [
			"hu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇭🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Nx = {
		keywords: [
			"is",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Bx = {
		keywords: [
			"in",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Ux = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Dx = {
		keywords: [
			"iran,",
			"islamic",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Px = {
		keywords: [
			"iq",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇶",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Tx = {
		keywords: [
			"ie",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, $x = {
		keywords: [
			"isle",
			"man",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Rx = {
		keywords: [
			"il",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Cx = {
		keywords: [
			"italy",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇮🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Lx = {
		keywords: [
			"ivory",
			"coast",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Wx = {
		keywords: [
			"jm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇯🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Gx = {
		keywords: [
			"japanese",
			"nation",
			"flag",
			"country",
			"banner"
		],
		char: "🇯🇵",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Vx = {
		keywords: [
			"je",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇯🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Hx = {
		keywords: [
			"jo",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇯🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Jx = {
		keywords: [
			"kz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Kx = {
		keywords: [
			"ke",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Xx = {
		keywords: [
			"ki",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Yx = {
		keywords: [
			"xk",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇽🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Qx = {
		keywords: [
			"kw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Zx = {
		keywords: [
			"kg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, aq = {
		keywords: [
			"lao",
			"democratic",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, eq = {
		keywords: [
			"lv",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇻",
		fitzpatrick_scale: !1,
		category: "flags"
	}, rq = {
		keywords: [
			"lb",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇧",
		fitzpatrick_scale: !1,
		category: "flags"
	}, tq = {
		keywords: [
			"ls",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, sq = {
		keywords: [
			"lr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, oq = {
		keywords: [
			"ly",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, cq = {
		keywords: [
			"li",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, iq = {
		keywords: [
			"lt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, lq = {
		keywords: [
			"lu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, nq = {
		keywords: [
			"macao",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, _q = {
		keywords: [
			"macedonia,",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, fq = {
		keywords: [
			"mg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, yq = {
		keywords: [
			"mw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, pq = {
		keywords: [
			"my",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, dq = {
		keywords: [
			"mv",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇻",
		fitzpatrick_scale: !1,
		category: "flags"
	}, kq = {
		keywords: [
			"ml",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, gq = {
		keywords: [
			"mt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, hq = {
		keywords: [
			"marshall",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, mq = {
		keywords: [
			"mq",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇶",
		fitzpatrick_scale: !1,
		category: "flags"
	}, uq = {
		keywords: [
			"mr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, wq = {
		keywords: [
			"mu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, bq = {
		keywords: [
			"yt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇾🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, zq = {
		keywords: [
			"mx",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇽",
		fitzpatrick_scale: !1,
		category: "flags"
	}, vq = {
		keywords: [
			"micronesia,",
			"federated",
			"states",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇫🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, jq = {
		keywords: [
			"moldova,",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, xq = {
		keywords: [
			"mc",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, qq = {
		keywords: [
			"mn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Aq = {
		keywords: [
			"me",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Sq = {
		keywords: [
			"ms",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Oq = {
		keywords: [
			"ma",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Eq = {
		keywords: [
			"mz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Iq = {
		keywords: [
			"mm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Fq = {
		keywords: [
			"na",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Mq = {
		keywords: [
			"nr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Nq = {
		keywords: [
			"np",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇵",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Bq = {
		keywords: [
			"nl",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Uq = {
		keywords: [
			"new",
			"caledonia",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Dq = {
		keywords: [
			"new",
			"zealand",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Pq = {
		keywords: [
			"ni",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Tq = {
		keywords: [
			"ne",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, $q = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Rq = {
		keywords: [
			"nu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Cq = {
		keywords: [
			"norfolk",
			"island",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Lq = {
		keywords: [
			"northern",
			"mariana",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇲🇵",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Wq = {
		keywords: [
			"north",
			"korea",
			"nation",
			"flag",
			"country",
			"banner"
		],
		char: "🇰🇵",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Gq = {
		keywords: [
			"no",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇳🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Vq = {
		keywords: [
			"om_symbol",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇴🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Hq = {
		keywords: [
			"pk",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Jq = {
		keywords: [
			"pw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Kq = {
		keywords: [
			"palestine",
			"palestinian",
			"territories",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Xq = {
		keywords: [
			"pa",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Yq = {
		keywords: [
			"papua",
			"new",
			"guinea",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Qq = {
		keywords: [
			"py",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Zq = {
		keywords: [
			"pe",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, a1 = {
		keywords: [
			"ph",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, e1 = {
		keywords: [
			"pitcairn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, r1 = {
		keywords: [
			"pl",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, t1 = {
		keywords: [
			"pt",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, s1 = {
		keywords: [
			"puerto",
			"rico",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, o1 = {
		keywords: [
			"qa",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇶🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, c1 = {
		keywords: [
			"réunion",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇷🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, i1 = {
		keywords: [
			"ro",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇷🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, l1 = {
		keywords: [
			"russian",
			"federation",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇷🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, n1 = {
		keywords: [
			"rw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇷🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, _1 = {
		keywords: [
			"saint",
			"barthélemy",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇧🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, f1 = {
		keywords: [
			"saint",
			"helena",
			"ascension",
			"tristan",
			"cunha",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, y1 = {
		keywords: [
			"saint",
			"kitts",
			"nevis",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇰🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, p1 = {
		keywords: [
			"saint",
			"lucia",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, d1 = {
		keywords: [
			"saint",
			"pierre",
			"miquelon",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇵🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, k1 = {
		keywords: [
			"saint",
			"vincent",
			"grenadines",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, g1 = {
		keywords: [
			"ws",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇼🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, h1 = {
		keywords: [
			"san",
			"marino",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, m1 = {
		keywords: [
			"sao",
			"tome",
			"principe",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, u1 = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, w1 = {
		keywords: [
			"sn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, b1 = {
		keywords: [
			"rs",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇷🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, z1 = {
		keywords: [
			"sc",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, v1 = {
		keywords: [
			"sierra",
			"leone",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, j1 = {
		keywords: [
			"sg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, x1 = {
		keywords: [
			"sint",
			"maarten",
			"dutch",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇽",
		fitzpatrick_scale: !1,
		category: "flags"
	}, q1 = {
		keywords: [
			"sk",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, A1 = {
		keywords: [
			"si",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, S1 = {
		keywords: [
			"solomon",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇧",
		fitzpatrick_scale: !1,
		category: "flags"
	}, O1 = {
		keywords: [
			"so",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, E1 = {
		keywords: [
			"south",
			"africa",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇿🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, I1 = {
		keywords: [
			"south",
			"georgia",
			"sandwich",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇬🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, F1 = {
		keywords: [
			"south",
			"korea",
			"nation",
			"flag",
			"country",
			"banner"
		],
		char: "🇰🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, M1 = {
		keywords: [
			"south",
			"sd",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, N1 = {
		keywords: [
			"spain",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, B1 = {
		keywords: [
			"sri",
			"lanka",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇱🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, U1 = {
		keywords: [
			"sd",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇩",
		fitzpatrick_scale: !1,
		category: "flags"
	}, D1 = {
		keywords: [
			"sr",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, P1 = {
		keywords: [
			"sz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, T1 = {
		keywords: [
			"se",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, $1 = {
		keywords: [
			"ch",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇨🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, R1 = {
		keywords: [
			"syrian",
			"arab",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇸🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, C1 = {
		keywords: [
			"tw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, L1 = {
		keywords: [
			"tj",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇯",
		fitzpatrick_scale: !1,
		category: "flags"
	}, W1 = {
		keywords: [
			"tanzania,",
			"united",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, G1 = {
		keywords: [
			"th",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, V1 = {
		keywords: [
			"timor",
			"leste",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇱",
		fitzpatrick_scale: !1,
		category: "flags"
	}, H1 = {
		keywords: [
			"tg",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, J1 = {
		keywords: [
			"tk",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇰",
		fitzpatrick_scale: !1,
		category: "flags"
	}, K1 = {
		keywords: [
			"to",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇴",
		fitzpatrick_scale: !1,
		category: "flags"
	}, X1 = {
		keywords: [
			"trinidad",
			"tobago",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇹",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Y1 = {
		keywords: [
			"tn",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Q1 = {
		keywords: [
			"turkey",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇷",
		fitzpatrick_scale: !1,
		category: "flags"
	}, Z1 = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, a0 = {
		keywords: [
			"turks",
			"caicos",
			"islands",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇨",
		fitzpatrick_scale: !1,
		category: "flags"
	}, e0 = {
		keywords: [
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇹🇻",
		fitzpatrick_scale: !1,
		category: "flags"
	}, r0 = {
		keywords: [
			"ug",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇺🇬",
		fitzpatrick_scale: !1,
		category: "flags"
	}, t0 = {
		keywords: [
			"ua",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇺🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, s0 = {
		keywords: [
			"united",
			"arab",
			"emirates",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇦🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, o0 = {
		keywords: [
			"united",
			"kingdom",
			"great",
			"britain",
			"northern",
			"ireland",
			"flag",
			"nation",
			"country",
			"banner",
			"british",
			"UK",
			"english",
			"england",
			"union jack"
		],
		char: "🇬🇧",
		fitzpatrick_scale: !1,
		category: "flags"
	}, c0 = {
		keywords: ["flag", "english"],
		char: "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, i0 = {
		keywords: ["flag", "scottish"],
		char: "🏴󠁧󠁢󠁳󠁣󠁴󠁿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, l0 = {
		keywords: ["flag", "welsh"],
		char: "🏴󠁧󠁢󠁷󠁬󠁳󠁿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, n0 = {
		keywords: [
			"united",
			"states",
			"america",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇺🇸",
		fitzpatrick_scale: !1,
		category: "flags"
	}, _0 = {
		keywords: [
			"virgin",
			"islands",
			"us",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇮",
		fitzpatrick_scale: !1,
		category: "flags"
	}, f0 = {
		keywords: [
			"uy",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇺🇾",
		fitzpatrick_scale: !1,
		category: "flags"
	}, y0 = {
		keywords: [
			"uz",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇺🇿",
		fitzpatrick_scale: !1,
		category: "flags"
	}, p0 = {
		keywords: [
			"vu",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇺",
		fitzpatrick_scale: !1,
		category: "flags"
	}, d0 = {
		keywords: [
			"vatican",
			"city",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇦",
		fitzpatrick_scale: !1,
		category: "flags"
	}, k0 = {
		keywords: [
			"ve",
			"bolivarian",
			"republic",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, g0 = {
		keywords: [
			"viet",
			"nam",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇻🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, h0 = {
		keywords: [
			"wallis",
			"futuna",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇼🇫",
		fitzpatrick_scale: !1,
		category: "flags"
	}, m0 = {
		keywords: [
			"western",
			"sahara",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇪🇭",
		fitzpatrick_scale: !1,
		category: "flags"
	}, u0 = {
		keywords: [
			"ye",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇾🇪",
		fitzpatrick_scale: !1,
		category: "flags"
	}, w0 = {
		keywords: [
			"zm",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇿🇲",
		fitzpatrick_scale: !1,
		category: "flags"
	}, b0 = {
		keywords: [
			"zw",
			"flag",
			"nation",
			"country",
			"banner"
		],
		char: "🇿🇼",
		fitzpatrick_scale: !1,
		category: "flags"
	}, z0 = {
		keywords: [
			"un",
			"flag",
			"banner"
		],
		char: "🇺🇳",
		fitzpatrick_scale: !1,
		category: "flags"
	}, v0 = {
		keywords: [
			"skull",
			"crossbones",
			"flag",
			"banner"
		],
		char: "🏴‍☠️",
		fitzpatrick_scale: !1,
		category: "flags"
	}, A0 = {
		grinning: E,
		grimacing: I,
		grin: F,
		joy: M,
		rofl: N,
		partying: B,
		smiley: U,
		smile: D,
		sweat_smile: P,
		laughing: T,
		innocent: $,
		wink: R,
		blush: C,
		slightly_smiling_face: L,
		upside_down_face: W,
		relaxed: G,
		yum: V,
		relieved: H,
		heart_eyes: J,
		smiling_face_with_three_hearts: K,
		kissing_heart: X,
		kissing: Y,
		kissing_smiling_eyes: Q,
		kissing_closed_eyes: Z,
		stuck_out_tongue_winking_eye: aa,
		zany: ea,
		raised_eyebrow: ra,
		monocle: ta,
		stuck_out_tongue_closed_eyes: sa,
		stuck_out_tongue: oa,
		money_mouth_face: ca,
		nerd_face: ia,
		sunglasses: la,
		star_struck: na,
		clown_face: _a,
		cowboy_hat_face: fa,
		hugs: ya,
		smirk: pa,
		no_mouth: da,
		neutral_face: ka,
		expressionless: ga,
		unamused: ha,
		roll_eyes: ma,
		thinking: ua,
		lying_face: wa,
		hand_over_mouth: ba,
		shushing: za,
		symbols_over_mouth: va,
		exploding_head: ja,
		flushed: xa,
		disappointed: qa,
		worried: Aa,
		angry: Sa,
		rage: Oa,
		pensive: Ea,
		confused: Ia,
		slightly_frowning_face: Fa,
		frowning_face: Ma,
		persevere: Na,
		confounded: Ba,
		tired_face: Ua,
		weary: Da,
		pleading: Pa,
		triumph: Ta,
		open_mouth: $a,
		scream: Ra,
		fearful: Ca,
		cold_sweat: La,
		hushed: Wa,
		frowning: Ga,
		anguished: Va,
		cry: Ha,
		disappointed_relieved: Ja,
		drooling_face: Ka,
		sleepy: Xa,
		sweat: Ya,
		hot: Qa,
		cold: Za,
		sob: ae,
		dizzy_face: ee,
		astonished: re,
		zipper_mouth_face: te,
		nauseated_face: se,
		sneezing_face: oe,
		vomiting: ce,
		mask: ie,
		face_with_thermometer: le,
		face_with_head_bandage: ne,
		woozy: _e,
		sleeping: fe,
		zzz: ye,
		poop: pe,
		smiling_imp: de,
		imp: ke,
		japanese_ogre: ge,
		japanese_goblin: he,
		skull: me,
		ghost: ue,
		alien: we,
		robot: be,
		smiley_cat: ze,
		smile_cat: ve,
		joy_cat: je,
		heart_eyes_cat: xe,
		smirk_cat: qe,
		kissing_cat: Ae,
		scream_cat: Se,
		crying_cat_face: Oe,
		pouting_cat: Ee,
		palms_up: Ie,
		raised_hands: Fe,
		clap: Me,
		wave: Ne,
		call_me_hand: Be,
		"+1": {
			keywords: [
				"thumbsup",
				"yes",
				"awesome",
				"good",
				"agree",
				"accept",
				"cool",
				"hand",
				"like"
			],
			char: "👍",
			fitzpatrick_scale: !0,
			category: "people"
		},
		"-1": {
			keywords: [
				"thumbsdown",
				"no",
				"dislike",
				"hand"
			],
			char: "👎",
			fitzpatrick_scale: !0,
			category: "people"
		},
		facepunch: Ue,
		fist: De,
		fist_left: Pe,
		fist_right: Te,
		v: $e,
		ok_hand: Re,
		raised_hand: Ce,
		raised_back_of_hand: Le,
		open_hands: We,
		muscle: Ge,
		pray: Ve,
		foot: He,
		leg: Je,
		handshake: Ke,
		point_up: Xe,
		point_up_2: Ye,
		point_down: Qe,
		point_left: Ze,
		point_right: ar,
		fu: er,
		raised_hand_with_fingers_splayed: rr,
		love_you: tr,
		metal: sr,
		crossed_fingers: or,
		vulcan_salute: cr,
		writing_hand: ir,
		selfie: lr,
		nail_care: nr,
		lips: _r,
		tooth: fr,
		tongue: yr,
		ear: pr,
		nose: dr,
		eye: kr,
		eyes: gr,
		brain: hr,
		bust_in_silhouette: mr,
		busts_in_silhouette: ur,
		speaking_head: wr,
		baby: br,
		child: zr,
		boy: vr,
		girl: jr,
		adult: xr,
		man: qr,
		woman: Ar,
		blonde_woman: Sr,
		blonde_man: Or,
		bearded_person: Er,
		older_adult: Ir,
		older_man: Fr,
		older_woman: Mr,
		man_with_gua_pi_mao: Nr,
		woman_with_headscarf: Br,
		woman_with_turban: Ur,
		man_with_turban: Dr,
		policewoman: Pr,
		policeman: Tr,
		construction_worker_woman: $r,
		construction_worker_man: Rr,
		guardswoman: Cr,
		guardsman: Lr,
		female_detective: Wr,
		male_detective: Gr,
		woman_health_worker: Vr,
		man_health_worker: Hr,
		woman_farmer: Jr,
		man_farmer: Kr,
		woman_cook: Xr,
		man_cook: Yr,
		woman_student: Qr,
		man_student: Zr,
		woman_singer: at,
		man_singer: et,
		woman_teacher: rt,
		man_teacher: tt,
		woman_factory_worker: st,
		man_factory_worker: ot,
		woman_technologist: ct,
		man_technologist: it,
		woman_office_worker: lt,
		man_office_worker: nt,
		woman_mechanic: _t,
		man_mechanic: ft,
		woman_scientist: yt,
		man_scientist: pt,
		woman_artist: dt,
		man_artist: kt,
		woman_firefighter: gt,
		man_firefighter: ht,
		woman_pilot: mt,
		man_pilot: ut,
		woman_astronaut: wt,
		man_astronaut: bt,
		woman_judge: zt,
		man_judge: vt,
		woman_superhero: jt,
		man_superhero: xt,
		woman_supervillain: qt,
		man_supervillain: At,
		mrs_claus: St,
		santa: Ot,
		sorceress: Et,
		wizard: It,
		woman_elf: Ft,
		man_elf: Mt,
		woman_vampire: Nt,
		man_vampire: Bt,
		woman_zombie: Ut,
		man_zombie: Dt,
		woman_genie: Pt,
		man_genie: Tt,
		mermaid: $t,
		merman: Rt,
		woman_fairy: Ct,
		man_fairy: Lt,
		angel: Wt,
		pregnant_woman: Gt,
		breastfeeding: Vt,
		princess: Ht,
		prince: Jt,
		bride_with_veil: Kt,
		man_in_tuxedo: Xt,
		running_woman: Yt,
		running_man: Qt,
		walking_woman: Zt,
		walking_man: as,
		dancer: es,
		man_dancing: rs,
		dancing_women: ts,
		dancing_men: ss,
		couple: os,
		two_men_holding_hands: cs,
		two_women_holding_hands: is,
		bowing_woman: ls,
		bowing_man: ns,
		man_facepalming: _s,
		woman_facepalming: fs,
		woman_shrugging: ys,
		man_shrugging: ps,
		tipping_hand_woman: ds,
		tipping_hand_man: ks,
		no_good_woman: gs,
		no_good_man: hs,
		ok_woman: ms,
		ok_man: us,
		raising_hand_woman: ws,
		raising_hand_man: bs,
		pouting_woman: zs,
		pouting_man: vs,
		frowning_woman: js,
		frowning_man: xs,
		haircut_woman: qs,
		haircut_man: As,
		massage_woman: Ss,
		massage_man: Os,
		woman_in_steamy_room: Es,
		man_in_steamy_room: Is,
		couple_with_heart_woman_man: Fs,
		couple_with_heart_woman_woman: Ms,
		couple_with_heart_man_man: Ns,
		couplekiss_man_woman: Bs,
		couplekiss_woman_woman: Us,
		couplekiss_man_man: Ds,
		family_man_woman_boy: Ps,
		family_man_woman_girl: Ts,
		family_man_woman_girl_boy: $s,
		family_man_woman_boy_boy: Rs,
		family_man_woman_girl_girl: Cs,
		family_woman_woman_boy: Ls,
		family_woman_woman_girl: Ws,
		family_woman_woman_girl_boy: Gs,
		family_woman_woman_boy_boy: Vs,
		family_woman_woman_girl_girl: Hs,
		family_man_man_boy: Js,
		family_man_man_girl: Ks,
		family_man_man_girl_boy: Xs,
		family_man_man_boy_boy: Ys,
		family_man_man_girl_girl: Qs,
		family_woman_boy: Zs,
		family_woman_girl: ao,
		family_woman_girl_boy: eo,
		family_woman_boy_boy: ro,
		family_woman_girl_girl: to,
		family_man_boy: so,
		family_man_girl: oo,
		family_man_girl_boy: co,
		family_man_boy_boy: io,
		family_man_girl_girl: lo,
		yarn: no,
		thread: _o,
		coat: fo,
		labcoat: yo,
		womans_clothes: po,
		tshirt: ko,
		jeans: go,
		necktie: ho,
		dress: mo,
		bikini: uo,
		kimono: wo,
		lipstick: bo,
		kiss: zo,
		footprints: vo,
		flat_shoe: jo,
		high_heel: xo,
		sandal: qo,
		boot: Ao,
		mans_shoe: So,
		athletic_shoe: Oo,
		hiking_boot: Eo,
		socks: Io,
		gloves: Fo,
		scarf: Mo,
		womans_hat: No,
		tophat: Bo,
		billed_hat: Uo,
		rescue_worker_helmet: Do,
		mortar_board: Po,
		crown: To,
		school_satchel: $o,
		luggage: Ro,
		pouch: Co,
		purse: Lo,
		handbag: Wo,
		briefcase: Go,
		eyeglasses: Vo,
		dark_sunglasses: Ho,
		goggles: Jo,
		ring: Ko,
		closed_umbrella: Xo,
		dog: Yo,
		cat: Qo,
		mouse: Zo,
		hamster: ac,
		rabbit: ec,
		fox_face: rc,
		bear: tc,
		panda_face: sc,
		koala: oc,
		tiger: cc,
		lion: ic,
		cow: lc,
		pig: nc,
		pig_nose: _c,
		frog: fc,
		squid: yc,
		octopus: pc,
		shrimp: dc,
		monkey_face: kc,
		gorilla: gc,
		see_no_evil: hc,
		hear_no_evil: mc,
		speak_no_evil: uc,
		monkey: wc,
		chicken: bc,
		penguin: zc,
		bird: vc,
		baby_chick: jc,
		hatching_chick: xc,
		hatched_chick: qc,
		duck: Ac,
		eagle: Sc,
		owl: Oc,
		bat: Ec,
		wolf: Ic,
		boar: Fc,
		horse: Mc,
		unicorn: Nc,
		honeybee: Bc,
		bug: Uc,
		butterfly: Dc,
		snail: Pc,
		beetle: Tc,
		ant: $c,
		grasshopper: Rc,
		spider: Cc,
		scorpion: Lc,
		crab: Wc,
		snake: Gc,
		lizard: Vc,
		"t-rex": {
			keywords: [
				"animal",
				"nature",
				"dinosaur",
				"tyrannosaurus",
				"extinct"
			],
			char: "🦖",
			fitzpatrick_scale: !1,
			category: "animals_and_nature"
		},
		sauropod: Hc,
		turtle: Jc,
		tropical_fish: Kc,
		fish: Xc,
		blowfish: Yc,
		dolphin: Qc,
		shark: Zc,
		whale: ai,
		whale2: ei,
		crocodile: ri,
		leopard: ti,
		zebra: si,
		tiger2: oi,
		water_buffalo: ci,
		ox: ii,
		cow2: li,
		deer: ni,
		dromedary_camel: _i,
		camel: fi,
		giraffe: yi,
		elephant: pi,
		rhinoceros: di,
		goat: ki,
		ram: gi,
		sheep: hi,
		racehorse: mi,
		pig2: ui,
		rat: wi,
		mouse2: bi,
		rooster: zi,
		turkey: vi,
		dove: ji,
		dog2: xi,
		poodle: qi,
		cat2: Ai,
		rabbit2: Si,
		chipmunk: Oi,
		hedgehog: Ei,
		raccoon: Ii,
		llama: Fi,
		hippopotamus: Mi,
		kangaroo: Ni,
		badger: Bi,
		swan: Ui,
		peacock: Di,
		parrot: Pi,
		lobster: Ti,
		mosquito: $i,
		paw_prints: Ri,
		dragon: Ci,
		dragon_face: Li,
		cactus: Wi,
		christmas_tree: Gi,
		evergreen_tree: Vi,
		deciduous_tree: Hi,
		palm_tree: Ji,
		seedling: Ki,
		herb: Xi,
		shamrock: Yi,
		four_leaf_clover: Qi,
		bamboo: Zi,
		tanabata_tree: al,
		leaves: el,
		fallen_leaf: rl,
		maple_leaf: tl,
		ear_of_rice: sl,
		hibiscus: ol,
		sunflower: cl,
		rose: il,
		wilted_flower: ll,
		tulip: nl,
		blossom: _l,
		cherry_blossom: fl,
		bouquet: yl,
		mushroom: pl,
		chestnut: dl,
		jack_o_lantern: kl,
		shell: gl,
		spider_web: hl,
		earth_americas: ml,
		earth_africa: ul,
		earth_asia: wl,
		full_moon: bl,
		waning_gibbous_moon: zl,
		last_quarter_moon: vl,
		waning_crescent_moon: jl,
		new_moon: xl,
		waxing_crescent_moon: ql,
		first_quarter_moon: Al,
		waxing_gibbous_moon: Sl,
		new_moon_with_face: Ol,
		full_moon_with_face: El,
		first_quarter_moon_with_face: Il,
		last_quarter_moon_with_face: Fl,
		sun_with_face: Ml,
		crescent_moon: Nl,
		star: Bl,
		star2: Ul,
		dizzy: Dl,
		sparkles: Pl,
		comet: Tl,
		sunny: $l,
		sun_behind_small_cloud: Rl,
		partly_sunny: Cl,
		sun_behind_large_cloud: Ll,
		sun_behind_rain_cloud: Wl,
		cloud: Gl,
		cloud_with_rain: Vl,
		cloud_with_lightning_and_rain: Hl,
		cloud_with_lightning: Jl,
		zap: Kl,
		fire: Xl,
		boom: Yl,
		snowflake: Ql,
		cloud_with_snow: Zl,
		snowman: an,
		snowman_with_snow: en,
		wind_face: rn,
		dash: tn,
		tornado: sn,
		fog: on,
		open_umbrella: cn,
		umbrella: ln,
		droplet: nn,
		sweat_drops: _n,
		ocean: fn,
		green_apple: yn,
		apple: pn,
		pear: dn,
		tangerine: kn,
		lemon: gn,
		banana: hn,
		watermelon: mn,
		grapes: un,
		strawberry: wn,
		melon: bn,
		cherries: zn,
		peach: vn,
		pineapple: jn,
		coconut: xn,
		kiwi_fruit: qn,
		mango: An,
		avocado: Sn,
		broccoli: On,
		tomato: En,
		eggplant: In,
		cucumber: Fn,
		carrot: Mn,
		hot_pepper: Nn,
		potato: Bn,
		corn: Un,
		leafy_greens: Dn,
		sweet_potato: Pn,
		peanuts: Tn,
		honey_pot: $n,
		croissant: Rn,
		bread: Cn,
		baguette_bread: Ln,
		bagel: Wn,
		pretzel: Gn,
		cheese: Vn,
		egg: Hn,
		bacon: Jn,
		steak: Kn,
		pancakes: Xn,
		poultry_leg: Yn,
		meat_on_bone: Qn,
		bone: Zn,
		fried_shrimp: a_,
		fried_egg: e_,
		hamburger: r_,
		fries: t_,
		stuffed_flatbread: s_,
		hotdog: o_,
		pizza: c_,
		sandwich: i_,
		canned_food: l_,
		spaghetti: n_,
		taco: __,
		burrito: f_,
		green_salad: y_,
		shallow_pan_of_food: p_,
		ramen: d_,
		stew: k_,
		fish_cake: g_,
		fortune_cookie: h_,
		sushi: m_,
		bento: u_,
		curry: w_,
		rice_ball: b_,
		rice: z_,
		rice_cracker: v_,
		oden: j_,
		dango: x_,
		shaved_ice: q_,
		ice_cream: A_,
		icecream: S_,
		pie: O_,
		cake: E_,
		cupcake: I_,
		moon_cake: F_,
		birthday: M_,
		custard: N_,
		candy: B_,
		lollipop: U_,
		chocolate_bar: D_,
		popcorn: P_,
		dumpling: T_,
		doughnut: $_,
		cookie: R_,
		milk_glass: C_,
		beer: L_,
		beers: W_,
		clinking_glasses: G_,
		wine_glass: V_,
		tumbler_glass: H_,
		cocktail: J_,
		tropical_drink: K_,
		champagne: X_,
		sake: Y_,
		tea: Q_,
		cup_with_straw: Z_,
		coffee: af,
		baby_bottle: ef,
		salt: rf,
		spoon: tf,
		fork_and_knife: sf,
		plate_with_cutlery: of,
		bowl_with_spoon: cf,
		takeout_box: lf,
		chopsticks: nf,
		soccer: _f,
		basketball: ff,
		football: yf,
		baseball: pf,
		softball: df,
		tennis: kf,
		volleyball: gf,
		rugby_football: hf,
		flying_disc: mf,
		"8ball": {
			keywords: [
				"pool",
				"hobby",
				"game",
				"luck",
				"magic"
			],
			char: "🎱",
			fitzpatrick_scale: !1,
			category: "activity"
		},
		golf: uf,
		golfing_woman: wf,
		golfing_man: bf,
		ping_pong: zf,
		badminton: vf,
		goal_net: jf,
		ice_hockey: xf,
		field_hockey: qf,
		lacrosse: Af,
		cricket: Sf,
		ski: Of,
		skier: Ef,
		snowboarder: If,
		person_fencing: Ff,
		women_wrestling: Mf,
		men_wrestling: Nf,
		woman_cartwheeling: Bf,
		man_cartwheeling: Uf,
		woman_playing_handball: Df,
		man_playing_handball: Pf,
		ice_skate: Tf,
		curling_stone: $f,
		skateboard: Rf,
		sled: Cf,
		bow_and_arrow: Lf,
		fishing_pole_and_fish: Wf,
		boxing_glove: Gf,
		martial_arts_uniform: Vf,
		rowing_woman: Hf,
		rowing_man: Jf,
		climbing_woman: Kf,
		climbing_man: Xf,
		swimming_woman: Yf,
		swimming_man: Qf,
		woman_playing_water_polo: Zf,
		man_playing_water_polo: ay,
		woman_in_lotus_position: ey,
		man_in_lotus_position: ry,
		surfing_woman: ty,
		surfing_man: sy,
		bath: oy,
		basketball_woman: cy,
		basketball_man: iy,
		weight_lifting_woman: ly,
		weight_lifting_man: ny,
		biking_woman: _y,
		biking_man: fy,
		mountain_biking_woman: yy,
		mountain_biking_man: py,
		horse_racing: dy,
		business_suit_levitating: ky,
		trophy: gy,
		running_shirt_with_sash: hy,
		medal_sports: my,
		medal_military: uy,
		"1st_place_medal": {
			keywords: [
				"award",
				"winning",
				"first"
			],
			char: "🥇",
			fitzpatrick_scale: !1,
			category: "activity"
		},
		"2nd_place_medal": {
			keywords: ["award", "second"],
			char: "🥈",
			fitzpatrick_scale: !1,
			category: "activity"
		},
		"3rd_place_medal": {
			keywords: ["award", "third"],
			char: "🥉",
			fitzpatrick_scale: !1,
			category: "activity"
		},
		reminder_ribbon: wy,
		rosette: by,
		ticket: zy,
		tickets: vy,
		performing_arts: jy,
		art: xy,
		circus_tent: qy,
		woman_juggling: Ay,
		man_juggling: Sy,
		microphone: Oy,
		headphones: Ey,
		musical_score: Iy,
		musical_keyboard: Fy,
		drum: My,
		saxophone: Ny,
		trumpet: By,
		guitar: Uy,
		violin: Dy,
		clapper: Py,
		video_game: Ty,
		space_invader: $y,
		dart: Ry,
		game_die: Cy,
		chess_pawn: Ly,
		slot_machine: Wy,
		jigsaw: Gy,
		bowling: Vy,
		red_car: Hy,
		taxi: Jy,
		blue_car: Ky,
		bus: Xy,
		trolleybus: Yy,
		racing_car: Qy,
		police_car: Zy,
		ambulance: ap,
		fire_engine: ep,
		minibus: rp,
		truck: tp,
		articulated_lorry: sp,
		tractor: op,
		kick_scooter: cp,
		motorcycle: ip,
		bike: lp,
		motor_scooter: np,
		rotating_light: _p,
		oncoming_police_car: fp,
		oncoming_bus: yp,
		oncoming_automobile: pp,
		oncoming_taxi: dp,
		aerial_tramway: kp,
		mountain_cableway: gp,
		suspension_railway: hp,
		railway_car: mp,
		train: up,
		monorail: wp,
		bullettrain_side: bp,
		bullettrain_front: zp,
		light_rail: vp,
		mountain_railway: jp,
		steam_locomotive: xp,
		train2: qp,
		metro: Ap,
		tram: Sp,
		station: Op,
		flying_saucer: Ep,
		helicopter: Ip,
		small_airplane: Fp,
		airplane: Mp,
		flight_departure: Np,
		flight_arrival: Bp,
		sailboat: Up,
		motor_boat: Dp,
		speedboat: Pp,
		ferry: Tp,
		passenger_ship: $p,
		rocket: Rp,
		artificial_satellite: Cp,
		seat: Lp,
		canoe: Wp,
		anchor: Gp,
		construction: Vp,
		fuelpump: Hp,
		busstop: Jp,
		vertical_traffic_light: Kp,
		traffic_light: Xp,
		checkered_flag: Yp,
		ship: Qp,
		ferris_wheel: Zp,
		roller_coaster: ad,
		carousel_horse: ed,
		building_construction: rd,
		foggy: td,
		tokyo_tower: sd,
		factory: od,
		fountain: cd,
		rice_scene: id,
		mountain: ld,
		mountain_snow: nd,
		mount_fuji: _d,
		volcano: fd,
		japan: yd,
		camping: pd,
		tent: dd,
		national_park: kd,
		motorway: gd,
		railway_track: hd,
		sunrise: md,
		sunrise_over_mountains: ud,
		desert: wd,
		beach_umbrella: bd,
		desert_island: zd,
		city_sunrise: vd,
		city_sunset: jd,
		cityscape: xd,
		night_with_stars: qd,
		bridge_at_night: Ad,
		milky_way: Sd,
		stars: Od,
		sparkler: Ed,
		fireworks: Id,
		rainbow: Fd,
		houses: Md,
		european_castle: Nd,
		japanese_castle: Bd,
		stadium: Ud,
		statue_of_liberty: Dd,
		house: Pd,
		house_with_garden: Td,
		derelict_house: $d,
		office: Rd,
		department_store: Cd,
		post_office: Ld,
		european_post_office: Wd,
		hospital: Gd,
		bank: Vd,
		hotel: Hd,
		convenience_store: Jd,
		school: Kd,
		love_hotel: Xd,
		wedding: Yd,
		classical_building: Qd,
		church: Zd,
		mosque: ak,
		synagogue: ek,
		kaaba: rk,
		shinto_shrine: tk,
		watch: sk,
		iphone: ok,
		calling: ck,
		computer: ik,
		keyboard: lk,
		desktop_computer: nk,
		printer: _k,
		computer_mouse: fk,
		trackball: yk,
		joystick: pk,
		clamp: dk,
		minidisc: kk,
		floppy_disk: gk,
		cd: hk,
		dvd: mk,
		vhs: uk,
		camera: wk,
		camera_flash: bk,
		video_camera: zk,
		movie_camera: vk,
		film_projector: jk,
		film_strip: xk,
		telephone_receiver: qk,
		phone: Ak,
		pager: Sk,
		fax: Ok,
		tv: Ek,
		radio: Ik,
		studio_microphone: Fk,
		level_slider: Mk,
		control_knobs: Nk,
		compass: Bk,
		stopwatch: Uk,
		timer_clock: Dk,
		alarm_clock: Pk,
		mantelpiece_clock: Tk,
		hourglass_flowing_sand: $k,
		hourglass: Rk,
		satellite: Ck,
		battery: Lk,
		electric_plug: Wk,
		bulb: Gk,
		flashlight: Vk,
		candle: Hk,
		fire_extinguisher: Jk,
		wastebasket: Kk,
		oil_drum: Xk,
		money_with_wings: Yk,
		dollar: Qk,
		yen: Zk,
		euro: ag,
		pound: eg,
		moneybag: rg,
		credit_card: tg,
		gem: sg,
		balance_scale: og,
		toolbox: cg,
		wrench: ig,
		hammer: lg,
		hammer_and_pick: ng,
		hammer_and_wrench: _g,
		pick: fg,
		nut_and_bolt: yg,
		gear: pg,
		brick: dg,
		chains: kg,
		magnet: gg,
		gun: hg,
		bomb: mg,
		firecracker: ug,
		hocho: wg,
		dagger: bg,
		crossed_swords: zg,
		shield: vg,
		smoking: jg,
		skull_and_crossbones: xg,
		coffin: qg,
		funeral_urn: Ag,
		amphora: Sg,
		crystal_ball: Og,
		prayer_beads: Eg,
		nazar_amulet: Ig,
		barber: Fg,
		alembic: Mg,
		telescope: Ng,
		microscope: Bg,
		hole: Ug,
		pill: Dg,
		syringe: Pg,
		dna: Tg,
		microbe: $g,
		petri_dish: Rg,
		test_tube: Cg,
		thermometer: Lg,
		broom: Wg,
		basket: Gg,
		toilet_paper: Vg,
		label: Hg,
		bookmark: Jg,
		toilet: Kg,
		shower: Xg,
		bathtub: Yg,
		soap: Qg,
		sponge: Zg,
		lotion_bottle: ah,
		key: eh,
		old_key: rh,
		couch_and_lamp: th,
		sleeping_bed: sh,
		bed: oh,
		door: ch,
		bellhop_bell: ih,
		teddy_bear: lh,
		framed_picture: nh,
		world_map: _h,
		parasol_on_ground: fh,
		moyai: yh,
		shopping: ph,
		shopping_cart: dh,
		balloon: kh,
		flags: gh,
		ribbon: hh,
		gift: mh,
		confetti_ball: uh,
		tada: wh,
		dolls: bh,
		wind_chime: zh,
		crossed_flags: vh,
		izakaya_lantern: jh,
		red_envelope: xh,
		email: qh,
		envelope_with_arrow: Ah,
		incoming_envelope: Sh,
		"e-mail": {
			keywords: ["communication", "inbox"],
			char: "📧",
			fitzpatrick_scale: !1,
			category: "objects"
		},
		love_letter: Oh,
		postbox: Eh,
		mailbox_closed: Ih,
		mailbox: Fh,
		mailbox_with_mail: Mh,
		mailbox_with_no_mail: Nh,
		package: {
			keywords: [
				"mail",
				"gift",
				"cardboard",
				"box",
				"moving"
			],
			char: "📦",
			fitzpatrick_scale: !1,
			category: "objects"
		},
		postal_horn: Bh,
		inbox_tray: Uh,
		outbox_tray: Dh,
		scroll: Ph,
		page_with_curl: Th,
		bookmark_tabs: $h,
		receipt: Rh,
		bar_chart: Ch,
		chart_with_upwards_trend: Lh,
		chart_with_downwards_trend: Wh,
		page_facing_up: Gh,
		date: Vh,
		calendar: Hh,
		spiral_calendar: Jh,
		card_index: Kh,
		card_file_box: Xh,
		ballot_box: Yh,
		file_cabinet: Qh,
		clipboard: Zh,
		spiral_notepad: am,
		file_folder: em,
		open_file_folder: rm,
		card_index_dividers: tm,
		newspaper_roll: sm,
		newspaper: om,
		notebook: cm,
		closed_book: im,
		green_book: lm,
		blue_book: nm,
		orange_book: _m,
		notebook_with_decorative_cover: fm,
		ledger: ym,
		books: pm,
		open_book: dm,
		safety_pin: km,
		link: gm,
		paperclip: hm,
		paperclips: mm,
		scissors: um,
		triangular_ruler: wm,
		straight_ruler: bm,
		abacus: zm,
		pushpin: vm,
		round_pushpin: jm,
		triangular_flag_on_post: xm,
		white_flag: qm,
		black_flag: Am,
		rainbow_flag: Sm,
		closed_lock_with_key: Om,
		lock: Em,
		unlock: Im,
		lock_with_ink_pen: Fm,
		pen: Mm,
		fountain_pen: Nm,
		black_nib: Bm,
		memo: Um,
		pencil2: Dm,
		crayon: Pm,
		paintbrush: Tm,
		mag: $m,
		mag_right: Rm,
		heart: Cm,
		orange_heart: Lm,
		yellow_heart: Wm,
		green_heart: Gm,
		blue_heart: Vm,
		purple_heart: Hm,
		black_heart: Jm,
		broken_heart: Km,
		heavy_heart_exclamation: Xm,
		two_hearts: Ym,
		revolving_hearts: Qm,
		heartbeat: Zm,
		heartpulse: au,
		sparkling_heart: eu,
		cupid: ru,
		gift_heart: tu,
		heart_decoration: su,
		peace_symbol: ou,
		latin_cross: cu,
		star_and_crescent: iu,
		om: lu,
		wheel_of_dharma: nu,
		star_of_david: _u,
		six_pointed_star: fu,
		menorah: yu,
		yin_yang: pu,
		orthodox_cross: du,
		place_of_worship: ku,
		ophiuchus: gu,
		aries: hu,
		taurus: mu,
		gemini: uu,
		cancer: wu,
		leo: bu,
		virgo: zu,
		libra: vu,
		scorpius: ju,
		sagittarius: xu,
		capricorn: qu,
		aquarius: Au,
		pisces: Su,
		id: Ou,
		atom_symbol: Eu,
		u7a7a: Iu,
		u5272: Fu,
		radioactive: Mu,
		biohazard: Nu,
		mobile_phone_off: Bu,
		vibration_mode: Uu,
		u6709: Du,
		u7121: Pu,
		u7533: Tu,
		u55b6: $u,
		u6708: Ru,
		eight_pointed_black_star: Cu,
		vs: Lu,
		accept: Wu,
		white_flower: Gu,
		ideograph_advantage: Vu,
		secret: Hu,
		congratulations: Ju,
		u5408: Ku,
		u6e80: Xu,
		u7981: Yu,
		a: Qu,
		b: Zu,
		ab: aw,
		cl: ew,
		o2: rw,
		sos: tw,
		no_entry: sw,
		name_badge: ow,
		no_entry_sign: cw,
		x: iw,
		o: lw,
		stop_sign: nw,
		anger: _w,
		hotsprings: fw,
		no_pedestrians: yw,
		do_not_litter: pw,
		no_bicycles: dw,
		"non-potable_water": {
			keywords: [
				"drink",
				"faucet",
				"tap",
				"circle"
			],
			char: "🚱",
			fitzpatrick_scale: !1,
			category: "symbols"
		},
		underage: kw,
		no_mobile_phones: gw,
		exclamation: hw,
		grey_exclamation: mw,
		question: uw,
		grey_question: ww,
		bangbang: bw,
		interrobang: zw,
		100: {
			keywords: [
				"score",
				"perfect",
				"numbers",
				"century",
				"exam",
				"quiz",
				"test",
				"pass",
				"hundred"
			],
			char: "💯",
			fitzpatrick_scale: !1,
			category: "symbols"
		},
		low_brightness: vw,
		high_brightness: jw,
		trident: xw,
		fleur_de_lis: qw,
		part_alternation_mark: Aw,
		warning: Sw,
		children_crossing: Ow,
		beginner: Ew,
		recycle: Iw,
		u6307: Fw,
		chart: Mw,
		sparkle: Nw,
		eight_spoked_asterisk: Bw,
		negative_squared_cross_mark: Uw,
		white_check_mark: Dw,
		diamond_shape_with_a_dot_inside: Pw,
		cyclone: Tw,
		loop: $w,
		globe_with_meridians: Rw,
		m: Cw,
		atm: Lw,
		sa: Ww,
		passport_control: Gw,
		customs: Vw,
		baggage_claim: Hw,
		left_luggage: Jw,
		wheelchair: Kw,
		no_smoking: Xw,
		wc: Yw,
		parking: Qw,
		potable_water: Zw,
		mens: ab,
		womens: eb,
		baby_symbol: rb,
		restroom: tb,
		put_litter_in_its_place: sb,
		cinema: ob,
		signal_strength: cb,
		koko: ib,
		ng: lb,
		ok: nb,
		up: _b,
		cool: fb,
		new: {
			keywords: [
				"blue-square",
				"words",
				"start"
			],
			char: "🆕",
			fitzpatrick_scale: !1,
			category: "symbols"
		},
		free: yb,
		zero: pb,
		one: db,
		two: kb,
		three: gb,
		four: hb,
		five: mb,
		six: ub,
		seven: wb,
		eight: bb,
		nine: zb,
		keycap_ten: vb,
		asterisk: jb,
		1234: {
			keywords: ["numbers", "blue-square"],
			char: "🔢",
			fitzpatrick_scale: !1,
			category: "symbols"
		},
		eject_button: xb,
		arrow_forward: qb,
		pause_button: Ab,
		next_track_button: Sb,
		stop_button: Ob,
		record_button: Eb,
		play_or_pause_button: Ib,
		previous_track_button: Fb,
		fast_forward: Mb,
		rewind: Nb,
		twisted_rightwards_arrows: Bb,
		repeat: Ub,
		repeat_one: Db,
		arrow_backward: Pb,
		arrow_up_small: Tb,
		arrow_down_small: $b,
		arrow_double_up: Rb,
		arrow_double_down: Cb,
		arrow_right: Lb,
		arrow_left: Wb,
		arrow_up: Gb,
		arrow_down: Vb,
		arrow_upper_right: Hb,
		arrow_lower_right: Jb,
		arrow_lower_left: Kb,
		arrow_upper_left: Xb,
		arrow_up_down: Yb,
		left_right_arrow: Qb,
		arrows_counterclockwise: Zb,
		arrow_right_hook: az,
		leftwards_arrow_with_hook: ez,
		arrow_heading_up: rz,
		arrow_heading_down: tz,
		hash: sz,
		information_source: oz,
		abc: cz,
		abcd: iz,
		capital_abcd: lz,
		symbols: nz,
		musical_note: _z,
		notes: fz,
		wavy_dash: yz,
		curly_loop: pz,
		heavy_check_mark: dz,
		arrows_clockwise: kz,
		heavy_plus_sign: gz,
		heavy_minus_sign: hz,
		heavy_division_sign: mz,
		heavy_multiplication_x: uz,
		infinity: wz,
		heavy_dollar_sign: bz,
		currency_exchange: zz,
		copyright: vz,
		registered: jz,
		tm: xz,
		end: qz,
		back: Az,
		on: Sz,
		top: Oz,
		soon: Ez,
		ballot_box_with_check: Iz,
		radio_button: Fz,
		white_circle: Mz,
		black_circle: Nz,
		red_circle: Bz,
		large_blue_circle: Uz,
		small_orange_diamond: Dz,
		small_blue_diamond: Pz,
		large_orange_diamond: Tz,
		large_blue_diamond: $z,
		small_red_triangle: Rz,
		black_small_square: Cz,
		white_small_square: Lz,
		black_large_square: Wz,
		white_large_square: Gz,
		small_red_triangle_down: Vz,
		black_medium_square: Hz,
		white_medium_square: Jz,
		black_medium_small_square: Kz,
		white_medium_small_square: Xz,
		black_square_button: Yz,
		white_square_button: Qz,
		speaker: Zz,
		sound: av,
		loud_sound: ev,
		mute: rv,
		mega: tv,
		loudspeaker: sv,
		bell: ov,
		no_bell: cv,
		black_joker: iv,
		mahjong: lv,
		spades: nv,
		clubs: _v,
		hearts: fv,
		diamonds: yv,
		flower_playing_cards: pv,
		thought_balloon: dv,
		right_anger_bubble: kv,
		speech_balloon: gv,
		left_speech_bubble: hv,
		clock1: mv,
		clock2: uv,
		clock3: wv,
		clock4: bv,
		clock5: zv,
		clock6: vv,
		clock7: jv,
		clock8: xv,
		clock9: qv,
		clock10: Av,
		clock11: Sv,
		clock12: Ov,
		clock130: Ev,
		clock230: Iv,
		clock330: Fv,
		clock430: Mv,
		clock530: Nv,
		clock630: Bv,
		clock730: Uv,
		clock830: Dv,
		clock930: Pv,
		clock1030: Tv,
		clock1130: $v,
		clock1230: Rv,
		afghanistan: Cv,
		aland_islands: Lv,
		albania: Wv,
		algeria: Gv,
		american_samoa: Vv,
		andorra: Hv,
		angola: Jv,
		anguilla: Kv,
		antarctica: Xv,
		antigua_barbuda: Yv,
		argentina: Qv,
		armenia: Zv,
		aruba: aj,
		australia: ej,
		austria: rj,
		azerbaijan: tj,
		bahamas: sj,
		bahrain: oj,
		bangladesh: cj,
		barbados: ij,
		belarus: lj,
		belgium: nj,
		belize: _j,
		benin: fj,
		bermuda: yj,
		bhutan: pj,
		bolivia: dj,
		caribbean_netherlands: kj,
		bosnia_herzegovina: gj,
		botswana: hj,
		brazil: mj,
		british_indian_ocean_territory: uj,
		british_virgin_islands: wj,
		brunei: bj,
		bulgaria: zj,
		burkina_faso: vj,
		burundi: jj,
		cape_verde: xj,
		cambodia: qj,
		cameroon: Aj,
		canada: Sj,
		canary_islands: Oj,
		cayman_islands: Ej,
		central_african_republic: Ij,
		chad: Fj,
		chile: Mj,
		cn: Nj,
		christmas_island: Bj,
		cocos_islands: Uj,
		colombia: Dj,
		comoros: Pj,
		congo_brazzaville: Tj,
		congo_kinshasa: $j,
		cook_islands: Rj,
		costa_rica: Cj,
		croatia: Lj,
		cuba: Wj,
		curacao: Gj,
		cyprus: Vj,
		czech_republic: Hj,
		denmark: Jj,
		djibouti: Kj,
		dominica: Xj,
		dominican_republic: Yj,
		ecuador: Qj,
		egypt: Zj,
		el_salvador: ax,
		equatorial_guinea: ex,
		eritrea: rx,
		estonia: tx,
		ethiopia: sx,
		eu: ox,
		falkland_islands: cx,
		faroe_islands: ix,
		fiji: lx,
		finland: nx,
		fr: _x,
		french_guiana: fx,
		french_polynesia: yx,
		french_southern_territories: px,
		gabon: dx,
		gambia: kx,
		georgia: gx,
		de: hx,
		ghana: mx,
		gibraltar: ux,
		greece: wx,
		greenland: bx,
		grenada: zx,
		guadeloupe: vx,
		guam: jx,
		guatemala: xx,
		guernsey: qx,
		guinea: Ax,
		guinea_bissau: Sx,
		guyana: Ox,
		haiti: Ex,
		honduras: Ix,
		hong_kong: Fx,
		hungary: Mx,
		iceland: Nx,
		india: Bx,
		indonesia: Ux,
		iran: Dx,
		iraq: Px,
		ireland: Tx,
		isle_of_man: $x,
		israel: Rx,
		it: Cx,
		cote_divoire: Lx,
		jamaica: Wx,
		jp: Gx,
		jersey: Vx,
		jordan: Hx,
		kazakhstan: Jx,
		kenya: Kx,
		kiribati: Xx,
		kosovo: Yx,
		kuwait: Qx,
		kyrgyzstan: Zx,
		laos: aq,
		latvia: eq,
		lebanon: rq,
		lesotho: tq,
		liberia: sq,
		libya: oq,
		liechtenstein: cq,
		lithuania: iq,
		luxembourg: lq,
		macau: nq,
		macedonia: _q,
		madagascar: fq,
		malawi: yq,
		malaysia: pq,
		maldives: dq,
		mali: kq,
		malta: gq,
		marshall_islands: hq,
		martinique: mq,
		mauritania: uq,
		mauritius: wq,
		mayotte: bq,
		mexico: zq,
		micronesia: vq,
		moldova: jq,
		monaco: xq,
		mongolia: qq,
		montenegro: Aq,
		montserrat: Sq,
		morocco: Oq,
		mozambique: Eq,
		myanmar: Iq,
		namibia: Fq,
		nauru: Mq,
		nepal: Nq,
		netherlands: Bq,
		new_caledonia: Uq,
		new_zealand: Dq,
		nicaragua: Pq,
		niger: Tq,
		nigeria: $q,
		niue: Rq,
		norfolk_island: Cq,
		northern_mariana_islands: Lq,
		north_korea: Wq,
		norway: Gq,
		oman: Vq,
		pakistan: Hq,
		palau: Jq,
		palestinian_territories: Kq,
		panama: Xq,
		papua_new_guinea: Yq,
		paraguay: Qq,
		peru: Zq,
		philippines: a1,
		pitcairn_islands: e1,
		poland: r1,
		portugal: t1,
		puerto_rico: s1,
		qatar: o1,
		reunion: c1,
		romania: i1,
		ru: l1,
		rwanda: n1,
		st_barthelemy: _1,
		st_helena: f1,
		st_kitts_nevis: y1,
		st_lucia: p1,
		st_pierre_miquelon: d1,
		st_vincent_grenadines: k1,
		samoa: g1,
		san_marino: h1,
		sao_tome_principe: m1,
		saudi_arabia: u1,
		senegal: w1,
		serbia: b1,
		seychelles: z1,
		sierra_leone: v1,
		singapore: j1,
		sint_maarten: x1,
		slovakia: q1,
		slovenia: A1,
		solomon_islands: S1,
		somalia: O1,
		south_africa: E1,
		south_georgia_south_sandwich_islands: I1,
		kr: F1,
		south_sudan: M1,
		es: N1,
		sri_lanka: B1,
		sudan: U1,
		suriname: D1,
		swaziland: P1,
		sweden: T1,
		switzerland: $1,
		syria: R1,
		taiwan: C1,
		tajikistan: L1,
		tanzania: W1,
		thailand: G1,
		timor_leste: V1,
		togo: H1,
		tokelau: J1,
		tonga: K1,
		trinidad_tobago: X1,
		tunisia: Y1,
		tr: Q1,
		turkmenistan: Z1,
		turks_caicos_islands: a0,
		tuvalu: e0,
		uganda: r0,
		ukraine: t0,
		united_arab_emirates: s0,
		uk: o0,
		england: c0,
		scotland: i0,
		wales: l0,
		us: n0,
		us_virgin_islands: _0,
		uruguay: f0,
		uzbekistan: y0,
		vanuatu: p0,
		vatican_city: d0,
		venezuela: k0,
		vietnam: g0,
		wallis_futuna: h0,
		western_sahara: m0,
		yemen: u0,
		zambia: w0,
		zimbabwe: b0,
		united_nations: z0,
		pirate_flag: v0
	};
})), U0 = x0({ default: () => S0 }), S0, D0 = q0((() => {
	S0 = JSON.parse("[\"grinning\",\"smiley\",\"smile\",\"grin\",\"laughing\",\"sweat_smile\",\"joy\",\"rofl\",\"relaxed\",\"blush\",\"innocent\",\"slightly_smiling_face\",\"upside_down_face\",\"wink\",\"relieved\",\"heart_eyes\",\"smiling_face_with_three_hearts\",\"kissing_heart\",\"kissing\",\"kissing_smiling_eyes\",\"kissing_closed_eyes\",\"yum\",\"stuck_out_tongue\",\"stuck_out_tongue_closed_eyes\",\"stuck_out_tongue_winking_eye\",\"zany\",\"raised_eyebrow\",\"monocle\",\"nerd_face\",\"sunglasses\",\"star_struck\",\"partying\",\"smirk\",\"unamused\",\"disappointed\",\"pensive\",\"worried\",\"confused\",\"slightly_frowning_face\",\"frowning_face\",\"persevere\",\"confounded\",\"tired_face\",\"weary\",\"pleading\",\"cry\",\"sob\",\"triumph\",\"angry\",\"rage\",\"symbols_over_mouth\",\"exploding_head\",\"flushed\",\"hot\",\"cold\",\"scream\",\"fearful\",\"cold_sweat\",\"disappointed_relieved\",\"sweat\",\"hugs\",\"thinking\",\"hand_over_mouth\",\"shushing\",\"lying_face\",\"no_mouth\",\"neutral_face\",\"expressionless\",\"grimacing\",\"roll_eyes\",\"hushed\",\"frowning\",\"anguished\",\"open_mouth\",\"astonished\",\"sleeping\",\"drooling_face\",\"sleepy\",\"dizzy_face\",\"zipper_mouth_face\",\"woozy\",\"nauseated_face\",\"vomiting\",\"sneezing_face\",\"mask\",\"face_with_thermometer\",\"face_with_head_bandage\",\"money_mouth_face\",\"cowboy_hat_face\",\"smiling_imp\",\"imp\",\"japanese_ogre\",\"japanese_goblin\",\"clown_face\",\"poop\",\"ghost\",\"skull\",\"skull_and_crossbones\",\"alien\",\"space_invader\",\"robot\",\"jack_o_lantern\",\"smiley_cat\",\"smile_cat\",\"joy_cat\",\"heart_eyes_cat\",\"smirk_cat\",\"kissing_cat\",\"scream_cat\",\"crying_cat_face\",\"pouting_cat\",\"palms_up\",\"open_hands\",\"raised_hands\",\"clap\",\"handshake\",\"+1\",\"-1\",\"facepunch\",\"fist\",\"fist_left\",\"fist_right\",\"crossed_fingers\",\"v\",\"love_you\",\"metal\",\"ok_hand\",\"point_left\",\"point_right\",\"point_up\",\"point_down\",\"point_up_2\",\"raised_hand\",\"raised_back_of_hand\",\"raised_hand_with_fingers_splayed\",\"vulcan_salute\",\"wave\",\"call_me_hand\",\"muscle\",\"fu\",\"writing_hand\",\"pray\",\"foot\",\"leg\",\"ring\",\"lipstick\",\"kiss\",\"lips\",\"tooth\",\"tongue\",\"ear\",\"nose\",\"footprints\",\"eye\",\"eyes\",\"brain\",\"speaking_head\",\"bust_in_silhouette\",\"busts_in_silhouette\",\"baby\",\"girl\",\"child\",\"boy\",\"woman\",\"adult\",\"man\",\"blonde_woman\",\"blonde_man\",\"bearded_person\",\"older_woman\",\"older_adult\",\"older_man\",\"man_with_gua_pi_mao\",\"woman_with_headscarf\",\"woman_with_turban\",\"man_with_turban\",\"policewoman\",\"policeman\",\"construction_worker_woman\",\"construction_worker_man\",\"guardswoman\",\"guardsman\",\"female_detective\",\"male_detective\",\"woman_health_worker\",\"man_health_worker\",\"woman_farmer\",\"man_farmer\",\"woman_cook\",\"man_cook\",\"woman_student\",\"man_student\",\"woman_singer\",\"man_singer\",\"woman_teacher\",\"man_teacher\",\"woman_factory_worker\",\"man_factory_worker\",\"woman_technologist\",\"man_technologist\",\"woman_office_worker\",\"man_office_worker\",\"woman_mechanic\",\"man_mechanic\",\"woman_scientist\",\"man_scientist\",\"woman_artist\",\"man_artist\",\"woman_firefighter\",\"man_firefighter\",\"woman_pilot\",\"man_pilot\",\"woman_astronaut\",\"man_astronaut\",\"woman_judge\",\"man_judge\",\"bride_with_veil\",\"man_in_tuxedo\",\"princess\",\"prince\",\"woman_superhero\",\"man_superhero\",\"woman_supervillain\",\"man_supervillain\",\"mrs_claus\",\"santa\",\"sorceress\",\"wizard\",\"woman_elf\",\"man_elf\",\"woman_vampire\",\"man_vampire\",\"woman_zombie\",\"man_zombie\",\"woman_genie\",\"man_genie\",\"mermaid\",\"merman\",\"woman_fairy\",\"man_fairy\",\"angel\",\"pregnant_woman\",\"breastfeeding\",\"bowing_woman\",\"bowing_man\",\"tipping_hand_woman\",\"tipping_hand_man\",\"no_good_woman\",\"no_good_man\",\"ok_woman\",\"ok_man\",\"raising_hand_woman\",\"raising_hand_man\",\"woman_facepalming\",\"man_facepalming\",\"woman_shrugging\",\"man_shrugging\",\"pouting_woman\",\"pouting_man\",\"frowning_woman\",\"frowning_man\",\"haircut_woman\",\"haircut_man\",\"massage_woman\",\"massage_man\",\"woman_in_steamy_room\",\"man_in_steamy_room\",\"nail_care\",\"selfie\",\"dancer\",\"man_dancing\",\"dancing_women\",\"dancing_men\",\"business_suit_levitating\",\"walking_woman\",\"walking_man\",\"running_woman\",\"running_man\",\"couple\",\"two_women_holding_hands\",\"two_men_holding_hands\",\"couple_with_heart_woman_man\",\"couple_with_heart_woman_woman\",\"couple_with_heart_man_man\",\"couplekiss_man_woman\",\"couplekiss_woman_woman\",\"couplekiss_man_man\",\"family_man_woman_boy\",\"family_man_woman_girl\",\"family_man_woman_girl_boy\",\"family_man_woman_boy_boy\",\"family_man_woman_girl_girl\",\"family_woman_woman_boy\",\"family_woman_woman_girl\",\"family_woman_woman_girl_boy\",\"family_woman_woman_boy_boy\",\"family_woman_woman_girl_girl\",\"family_man_man_boy\",\"family_man_man_girl\",\"family_man_man_girl_boy\",\"family_man_man_boy_boy\",\"family_man_man_girl_girl\",\"family_woman_boy\",\"family_woman_girl\",\"family_woman_girl_boy\",\"family_woman_boy_boy\",\"family_woman_girl_girl\",\"family_man_boy\",\"family_man_girl\",\"family_man_girl_boy\",\"family_man_boy_boy\",\"family_man_girl_girl\",\"yarn\",\"thread\",\"coat\",\"labcoat\",\"womans_clothes\",\"tshirt\",\"jeans\",\"necktie\",\"dress\",\"bikini\",\"kimono\",\"flat_shoe\",\"high_heel\",\"sandal\",\"boot\",\"mans_shoe\",\"athletic_shoe\",\"hiking_boot\",\"socks\",\"gloves\",\"scarf\",\"tophat\",\"billed_hat\",\"womans_hat\",\"mortar_board\",\"rescue_worker_helmet\",\"crown\",\"pouch\",\"purse\",\"handbag\",\"briefcase\",\"school_satchel\",\"luggage\",\"eyeglasses\",\"dark_sunglasses\",\"goggles\",\"closed_umbrella\",\"dog\",\"cat\",\"mouse\",\"hamster\",\"rabbit\",\"fox_face\",\"bear\",\"panda_face\",\"koala\",\"tiger\",\"lion\",\"cow\",\"pig\",\"pig_nose\",\"frog\",\"monkey_face\",\"see_no_evil\",\"hear_no_evil\",\"speak_no_evil\",\"monkey\",\"chicken\",\"penguin\",\"bird\",\"baby_chick\",\"hatching_chick\",\"hatched_chick\",\"duck\",\"eagle\",\"owl\",\"bat\",\"wolf\",\"boar\",\"horse\",\"unicorn\",\"honeybee\",\"bug\",\"butterfly\",\"snail\",\"shell\",\"beetle\",\"ant\",\"mosquito\",\"grasshopper\",\"spider\",\"spider_web\",\"scorpion\",\"turtle\",\"snake\",\"lizard\",\"t-rex\",\"sauropod\",\"octopus\",\"squid\",\"shrimp\",\"lobster\",\"crab\",\"blowfish\",\"tropical_fish\",\"fish\",\"dolphin\",\"whale\",\"whale2\",\"shark\",\"crocodile\",\"tiger2\",\"leopard\",\"zebra\",\"gorilla\",\"elephant\",\"hippopotamus\",\"rhinoceros\",\"dromedary_camel\",\"giraffe\",\"kangaroo\",\"camel\",\"water_buffalo\",\"ox\",\"cow2\",\"racehorse\",\"pig2\",\"ram\",\"sheep\",\"llama\",\"goat\",\"deer\",\"dog2\",\"poodle\",\"cat2\",\"rooster\",\"turkey\",\"peacock\",\"parrot\",\"swan\",\"dove\",\"rabbit2\",\"raccoon\",\"badger\",\"rat\",\"mouse2\",\"chipmunk\",\"hedgehog\",\"paw_prints\",\"dragon\",\"dragon_face\",\"cactus\",\"christmas_tree\",\"evergreen_tree\",\"deciduous_tree\",\"palm_tree\",\"seedling\",\"herb\",\"shamrock\",\"four_leaf_clover\",\"bamboo\",\"tanabata_tree\",\"leaves\",\"fallen_leaf\",\"maple_leaf\",\"ear_of_rice\",\"hibiscus\",\"sunflower\",\"rose\",\"wilted_flower\",\"tulip\",\"blossom\",\"cherry_blossom\",\"bouquet\",\"mushroom\",\"earth_americas\",\"earth_africa\",\"earth_asia\",\"full_moon\",\"waning_gibbous_moon\",\"last_quarter_moon\",\"waning_crescent_moon\",\"new_moon\",\"waxing_crescent_moon\",\"first_quarter_moon\",\"waxing_gibbous_moon\",\"new_moon_with_face\",\"full_moon_with_face\",\"first_quarter_moon_with_face\",\"last_quarter_moon_with_face\",\"sun_with_face\",\"crescent_moon\",\"star\",\"star2\",\"dizzy\",\"sparkles\",\"comet\",\"sunny\",\"sun_behind_small_cloud\",\"partly_sunny\",\"sun_behind_large_cloud\",\"sun_behind_rain_cloud\",\"cloud\",\"cloud_with_rain\",\"cloud_with_lightning_and_rain\",\"cloud_with_lightning\",\"zap\",\"fire\",\"boom\",\"snowflake\",\"cloud_with_snow\",\"snowman\",\"snowman_with_snow\",\"wind_face\",\"dash\",\"tornado\",\"fog\",\"open_umbrella\",\"umbrella\",\"droplet\",\"sweat_drops\",\"ocean\",\"green_apple\",\"apple\",\"pear\",\"tangerine\",\"lemon\",\"banana\",\"watermelon\",\"grapes\",\"strawberry\",\"melon\",\"cherries\",\"peach\",\"mango\",\"pineapple\",\"coconut\",\"kiwi_fruit\",\"tomato\",\"eggplant\",\"avocado\",\"broccoli\",\"leafy_greens\",\"cucumber\",\"hot_pepper\",\"corn\",\"carrot\",\"potato\",\"sweet_potato\",\"croissant\",\"bagel\",\"bread\",\"baguette_bread\",\"pretzel\",\"cheese\",\"egg\",\"fried_egg\",\"pancakes\",\"bacon\",\"steak\",\"poultry_leg\",\"meat_on_bone\",\"bone\",\"hotdog\",\"hamburger\",\"fries\",\"pizza\",\"sandwich\",\"stuffed_flatbread\",\"taco\",\"burrito\",\"green_salad\",\"shallow_pan_of_food\",\"canned_food\",\"spaghetti\",\"ramen\",\"stew\",\"curry\",\"sushi\",\"bento\",\"fried_shrimp\",\"rice_ball\",\"rice\",\"rice_cracker\",\"fish_cake\",\"fortune_cookie\",\"moon_cake\",\"oden\",\"dango\",\"shaved_ice\",\"ice_cream\",\"icecream\",\"pie\",\"cupcake\",\"cake\",\"birthday\",\"custard\",\"lollipop\",\"candy\",\"chocolate_bar\",\"popcorn\",\"doughnut\",\"dumpling\",\"cookie\",\"chestnut\",\"peanuts\",\"honey_pot\",\"milk_glass\",\"baby_bottle\",\"coffee\",\"tea\",\"cup_with_straw\",\"sake\",\"beer\",\"beers\",\"clinking_glasses\",\"wine_glass\",\"tumbler_glass\",\"cocktail\",\"tropical_drink\",\"champagne\",\"spoon\",\"fork_and_knife\",\"plate_with_cutlery\",\"bowl_with_spoon\",\"takeout_box\",\"chopsticks\",\"salt\",\"soccer\",\"basketball\",\"football\",\"baseball\",\"softball\",\"tennis\",\"volleyball\",\"rugby_football\",\"flying_disc\",\"8ball\",\"golf\",\"golfing_woman\",\"golfing_man\",\"ping_pong\",\"badminton\",\"goal_net\",\"ice_hockey\",\"field_hockey\",\"lacrosse\",\"cricket\",\"ski\",\"skier\",\"snowboarder\",\"person_fencing\",\"women_wrestling\",\"men_wrestling\",\"woman_cartwheeling\",\"man_cartwheeling\",\"woman_playing_handball\",\"man_playing_handball\",\"ice_skate\",\"curling_stone\",\"skateboard\",\"sled\",\"bow_and_arrow\",\"fishing_pole_and_fish\",\"boxing_glove\",\"martial_arts_uniform\",\"rowing_woman\",\"rowing_man\",\"climbing_woman\",\"climbing_man\",\"swimming_woman\",\"swimming_man\",\"woman_playing_water_polo\",\"man_playing_water_polo\",\"woman_in_lotus_position\",\"man_in_lotus_position\",\"surfing_woman\",\"surfing_man\",\"basketball_woman\",\"basketball_man\",\"weight_lifting_woman\",\"weight_lifting_man\",\"biking_woman\",\"biking_man\",\"mountain_biking_woman\",\"mountain_biking_man\",\"horse_racing\",\"trophy\",\"running_shirt_with_sash\",\"medal_sports\",\"medal_military\",\"1st_place_medal\",\"2nd_place_medal\",\"3rd_place_medal\",\"reminder_ribbon\",\"rosette\",\"ticket\",\"tickets\",\"performing_arts\",\"art\",\"circus_tent\",\"woman_juggling\",\"man_juggling\",\"microphone\",\"headphones\",\"musical_score\",\"musical_keyboard\",\"drum\",\"saxophone\",\"trumpet\",\"guitar\",\"violin\",\"clapper\",\"video_game\",\"dart\",\"game_die\",\"chess_pawn\",\"slot_machine\",\"jigsaw\",\"bowling\",\"red_car\",\"taxi\",\"blue_car\",\"bus\",\"trolleybus\",\"racing_car\",\"police_car\",\"ambulance\",\"fire_engine\",\"minibus\",\"truck\",\"articulated_lorry\",\"tractor\",\"kick_scooter\",\"motorcycle\",\"bike\",\"motor_scooter\",\"rotating_light\",\"oncoming_police_car\",\"oncoming_bus\",\"oncoming_automobile\",\"oncoming_taxi\",\"aerial_tramway\",\"mountain_cableway\",\"suspension_railway\",\"railway_car\",\"train\",\"monorail\",\"bullettrain_side\",\"bullettrain_front\",\"light_rail\",\"mountain_railway\",\"steam_locomotive\",\"train2\",\"metro\",\"tram\",\"station\",\"flying_saucer\",\"helicopter\",\"small_airplane\",\"airplane\",\"flight_departure\",\"flight_arrival\",\"sailboat\",\"motor_boat\",\"speedboat\",\"ferry\",\"passenger_ship\",\"rocket\",\"artificial_satellite\",\"seat\",\"canoe\",\"anchor\",\"construction\",\"fuelpump\",\"busstop\",\"vertical_traffic_light\",\"traffic_light\",\"ship\",\"ferris_wheel\",\"roller_coaster\",\"carousel_horse\",\"building_construction\",\"foggy\",\"tokyo_tower\",\"factory\",\"fountain\",\"rice_scene\",\"mountain\",\"mountain_snow\",\"mount_fuji\",\"volcano\",\"japan\",\"camping\",\"tent\",\"national_park\",\"motorway\",\"railway_track\",\"sunrise\",\"sunrise_over_mountains\",\"desert\",\"beach_umbrella\",\"desert_island\",\"city_sunrise\",\"city_sunset\",\"cityscape\",\"night_with_stars\",\"bridge_at_night\",\"milky_way\",\"stars\",\"sparkler\",\"fireworks\",\"rainbow\",\"houses\",\"european_castle\",\"japanese_castle\",\"stadium\",\"statue_of_liberty\",\"house\",\"house_with_garden\",\"derelict_house\",\"office\",\"department_store\",\"post_office\",\"european_post_office\",\"hospital\",\"bank\",\"hotel\",\"convenience_store\",\"school\",\"love_hotel\",\"wedding\",\"classical_building\",\"church\",\"mosque\",\"synagogue\",\"kaaba\",\"shinto_shrine\",\"watch\",\"iphone\",\"calling\",\"computer\",\"keyboard\",\"desktop_computer\",\"printer\",\"computer_mouse\",\"trackball\",\"joystick\",\"clamp\",\"minidisc\",\"floppy_disk\",\"cd\",\"dvd\",\"vhs\",\"camera\",\"camera_flash\",\"video_camera\",\"movie_camera\",\"film_projector\",\"film_strip\",\"telephone_receiver\",\"phone\",\"pager\",\"fax\",\"tv\",\"radio\",\"studio_microphone\",\"level_slider\",\"control_knobs\",\"compass\",\"stopwatch\",\"timer_clock\",\"alarm_clock\",\"mantelpiece_clock\",\"hourglass_flowing_sand\",\"hourglass\",\"satellite\",\"battery\",\"electric_plug\",\"bulb\",\"flashlight\",\"candle\",\"fire_extinguisher\",\"wastebasket\",\"oil_drum\",\"money_with_wings\",\"dollar\",\"yen\",\"euro\",\"pound\",\"moneybag\",\"credit_card\",\"gem\",\"balance_scale\",\"toolbox\",\"wrench\",\"hammer\",\"hammer_and_pick\",\"hammer_and_wrench\",\"pick\",\"nut_and_bolt\",\"gear\",\"brick\",\"chains\",\"magnet\",\"gun\",\"bomb\",\"firecracker\",\"hocho\",\"dagger\",\"crossed_swords\",\"shield\",\"smoking\",\"coffin\",\"funeral_urn\",\"amphora\",\"crystal_ball\",\"prayer_beads\",\"nazar_amulet\",\"barber\",\"alembic\",\"telescope\",\"microscope\",\"hole\",\"pill\",\"syringe\",\"dna\",\"microbe\",\"petri_dish\",\"test_tube\",\"thermometer\",\"broom\",\"basket\",\"toilet_paper\",\"label\",\"bookmark\",\"toilet\",\"shower\",\"bathtub\",\"bath\",\"soap\",\"sponge\",\"lotion_bottle\",\"key\",\"old_key\",\"couch_and_lamp\",\"sleeping_bed\",\"bed\",\"door\",\"bellhop_bell\",\"teddy_bear\",\"framed_picture\",\"world_map\",\"parasol_on_ground\",\"moyai\",\"shopping\",\"shopping_cart\",\"balloon\",\"flags\",\"ribbon\",\"gift\",\"confetti_ball\",\"tada\",\"dolls\",\"wind_chime\",\"crossed_flags\",\"izakaya_lantern\",\"red_envelope\",\"email\",\"envelope_with_arrow\",\"incoming_envelope\",\"e-mail\",\"love_letter\",\"postbox\",\"mailbox_closed\",\"mailbox\",\"mailbox_with_mail\",\"mailbox_with_no_mail\",\"package\",\"postal_horn\",\"inbox_tray\",\"outbox_tray\",\"scroll\",\"page_with_curl\",\"bookmark_tabs\",\"receipt\",\"bar_chart\",\"chart_with_upwards_trend\",\"chart_with_downwards_trend\",\"page_facing_up\",\"date\",\"calendar\",\"spiral_calendar\",\"card_index\",\"card_file_box\",\"ballot_box\",\"file_cabinet\",\"clipboard\",\"spiral_notepad\",\"file_folder\",\"open_file_folder\",\"card_index_dividers\",\"newspaper_roll\",\"newspaper\",\"notebook\",\"closed_book\",\"green_book\",\"blue_book\",\"orange_book\",\"notebook_with_decorative_cover\",\"ledger\",\"books\",\"open_book\",\"safety_pin\",\"link\",\"paperclip\",\"paperclips\",\"scissors\",\"triangular_ruler\",\"straight_ruler\",\"abacus\",\"pushpin\",\"round_pushpin\",\"closed_lock_with_key\",\"lock\",\"unlock\",\"lock_with_ink_pen\",\"pen\",\"fountain_pen\",\"black_nib\",\"memo\",\"pencil2\",\"crayon\",\"paintbrush\",\"mag\",\"mag_right\",\"heart\",\"orange_heart\",\"yellow_heart\",\"green_heart\",\"blue_heart\",\"purple_heart\",\"black_heart\",\"broken_heart\",\"heavy_heart_exclamation\",\"two_hearts\",\"revolving_hearts\",\"heartbeat\",\"heartpulse\",\"sparkling_heart\",\"cupid\",\"gift_heart\",\"heart_decoration\",\"peace_symbol\",\"latin_cross\",\"star_and_crescent\",\"om\",\"wheel_of_dharma\",\"star_of_david\",\"six_pointed_star\",\"menorah\",\"yin_yang\",\"orthodox_cross\",\"place_of_worship\",\"ophiuchus\",\"aries\",\"taurus\",\"gemini\",\"cancer\",\"leo\",\"virgo\",\"libra\",\"scorpius\",\"sagittarius\",\"capricorn\",\"aquarius\",\"pisces\",\"id\",\"atom_symbol\",\"u7a7a\",\"u5272\",\"radioactive\",\"biohazard\",\"mobile_phone_off\",\"vibration_mode\",\"u6709\",\"u7121\",\"u7533\",\"u55b6\",\"u6708\",\"eight_pointed_black_star\",\"vs\",\"accept\",\"white_flower\",\"ideograph_advantage\",\"secret\",\"congratulations\",\"u5408\",\"u6e80\",\"u7981\",\"a\",\"b\",\"ab\",\"cl\",\"o2\",\"sos\",\"no_entry\",\"name_badge\",\"no_entry_sign\",\"x\",\"o\",\"stop_sign\",\"anger\",\"hotsprings\",\"no_pedestrians\",\"do_not_litter\",\"no_bicycles\",\"non-potable_water\",\"underage\",\"no_mobile_phones\",\"exclamation\",\"grey_exclamation\",\"question\",\"grey_question\",\"bangbang\",\"interrobang\",\"100\",\"low_brightness\",\"high_brightness\",\"trident\",\"fleur_de_lis\",\"part_alternation_mark\",\"warning\",\"children_crossing\",\"beginner\",\"recycle\",\"u6307\",\"chart\",\"sparkle\",\"eight_spoked_asterisk\",\"negative_squared_cross_mark\",\"white_check_mark\",\"diamond_shape_with_a_dot_inside\",\"cyclone\",\"loop\",\"globe_with_meridians\",\"m\",\"atm\",\"zzz\",\"sa\",\"passport_control\",\"customs\",\"baggage_claim\",\"left_luggage\",\"wheelchair\",\"no_smoking\",\"wc\",\"parking\",\"potable_water\",\"mens\",\"womens\",\"baby_symbol\",\"restroom\",\"put_litter_in_its_place\",\"cinema\",\"signal_strength\",\"koko\",\"ng\",\"ok\",\"up\",\"cool\",\"new\",\"free\",\"zero\",\"one\",\"two\",\"three\",\"four\",\"five\",\"six\",\"seven\",\"eight\",\"nine\",\"keycap_ten\",\"asterisk\",\"1234\",\"eject_button\",\"arrow_forward\",\"pause_button\",\"next_track_button\",\"stop_button\",\"record_button\",\"play_or_pause_button\",\"previous_track_button\",\"fast_forward\",\"rewind\",\"twisted_rightwards_arrows\",\"repeat\",\"repeat_one\",\"arrow_backward\",\"arrow_up_small\",\"arrow_down_small\",\"arrow_double_up\",\"arrow_double_down\",\"arrow_right\",\"arrow_left\",\"arrow_up\",\"arrow_down\",\"arrow_upper_right\",\"arrow_lower_right\",\"arrow_lower_left\",\"arrow_upper_left\",\"arrow_up_down\",\"left_right_arrow\",\"arrows_counterclockwise\",\"arrow_right_hook\",\"leftwards_arrow_with_hook\",\"arrow_heading_up\",\"arrow_heading_down\",\"hash\",\"information_source\",\"abc\",\"abcd\",\"capital_abcd\",\"symbols\",\"musical_note\",\"notes\",\"wavy_dash\",\"curly_loop\",\"heavy_check_mark\",\"arrows_clockwise\",\"heavy_plus_sign\",\"heavy_minus_sign\",\"heavy_division_sign\",\"heavy_multiplication_x\",\"infinity\",\"heavy_dollar_sign\",\"currency_exchange\",\"copyright\",\"registered\",\"tm\",\"end\",\"back\",\"on\",\"top\",\"soon\",\"ballot_box_with_check\",\"radio_button\",\"white_circle\",\"black_circle\",\"red_circle\",\"large_blue_circle\",\"small_orange_diamond\",\"small_blue_diamond\",\"large_orange_diamond\",\"large_blue_diamond\",\"small_red_triangle\",\"black_small_square\",\"white_small_square\",\"black_large_square\",\"white_large_square\",\"small_red_triangle_down\",\"black_medium_square\",\"white_medium_square\",\"black_medium_small_square\",\"white_medium_small_square\",\"black_square_button\",\"white_square_button\",\"speaker\",\"sound\",\"loud_sound\",\"mute\",\"mega\",\"loudspeaker\",\"bell\",\"no_bell\",\"black_joker\",\"mahjong\",\"spades\",\"clubs\",\"hearts\",\"diamonds\",\"flower_playing_cards\",\"thought_balloon\",\"right_anger_bubble\",\"speech_balloon\",\"left_speech_bubble\",\"clock1\",\"clock2\",\"clock3\",\"clock4\",\"clock5\",\"clock6\",\"clock7\",\"clock8\",\"clock9\",\"clock10\",\"clock11\",\"clock12\",\"clock130\",\"clock230\",\"clock330\",\"clock430\",\"clock530\",\"clock630\",\"clock730\",\"clock830\",\"clock930\",\"clock1030\",\"clock1130\",\"clock1230\",\"white_flag\",\"black_flag\",\"pirate_flag\",\"checkered_flag\",\"triangular_flag_on_post\",\"rainbow_flag\",\"united_nations\",\"afghanistan\",\"aland_islands\",\"albania\",\"algeria\",\"american_samoa\",\"andorra\",\"angola\",\"anguilla\",\"antarctica\",\"antigua_barbuda\",\"argentina\",\"armenia\",\"aruba\",\"australia\",\"austria\",\"azerbaijan\",\"bahamas\",\"bahrain\",\"bangladesh\",\"barbados\",\"belarus\",\"belgium\",\"belize\",\"benin\",\"bermuda\",\"bhutan\",\"bolivia\",\"caribbean_netherlands\",\"bosnia_herzegovina\",\"botswana\",\"brazil\",\"british_indian_ocean_territory\",\"british_virgin_islands\",\"brunei\",\"bulgaria\",\"burkina_faso\",\"burundi\",\"cape_verde\",\"cambodia\",\"cameroon\",\"canada\",\"canary_islands\",\"cayman_islands\",\"central_african_republic\",\"chad\",\"chile\",\"cn\",\"christmas_island\",\"cocos_islands\",\"colombia\",\"comoros\",\"congo_brazzaville\",\"congo_kinshasa\",\"cook_islands\",\"costa_rica\",\"croatia\",\"cuba\",\"curacao\",\"cyprus\",\"czech_republic\",\"denmark\",\"djibouti\",\"dominica\",\"dominican_republic\",\"ecuador\",\"egypt\",\"el_salvador\",\"equatorial_guinea\",\"eritrea\",\"estonia\",\"ethiopia\",\"eu\",\"falkland_islands\",\"faroe_islands\",\"fiji\",\"finland\",\"fr\",\"french_guiana\",\"french_polynesia\",\"french_southern_territories\",\"gabon\",\"gambia\",\"georgia\",\"de\",\"ghana\",\"gibraltar\",\"greece\",\"greenland\",\"grenada\",\"guadeloupe\",\"guam\",\"guatemala\",\"guernsey\",\"guinea\",\"guinea_bissau\",\"guyana\",\"haiti\",\"honduras\",\"hong_kong\",\"hungary\",\"iceland\",\"india\",\"indonesia\",\"iran\",\"iraq\",\"ireland\",\"isle_of_man\",\"israel\",\"it\",\"cote_divoire\",\"jamaica\",\"jp\",\"jersey\",\"jordan\",\"kazakhstan\",\"kenya\",\"kiribati\",\"kosovo\",\"kuwait\",\"kyrgyzstan\",\"laos\",\"latvia\",\"lebanon\",\"lesotho\",\"liberia\",\"libya\",\"liechtenstein\",\"lithuania\",\"luxembourg\",\"macau\",\"macedonia\",\"madagascar\",\"malawi\",\"malaysia\",\"maldives\",\"mali\",\"malta\",\"marshall_islands\",\"martinique\",\"mauritania\",\"mauritius\",\"mayotte\",\"mexico\",\"micronesia\",\"moldova\",\"monaco\",\"mongolia\",\"montenegro\",\"montserrat\",\"morocco\",\"mozambique\",\"myanmar\",\"namibia\",\"nauru\",\"nepal\",\"netherlands\",\"new_caledonia\",\"new_zealand\",\"nicaragua\",\"niger\",\"nigeria\",\"niue\",\"norfolk_island\",\"northern_mariana_islands\",\"north_korea\",\"norway\",\"oman\",\"pakistan\",\"palau\",\"palestinian_territories\",\"panama\",\"papua_new_guinea\",\"paraguay\",\"peru\",\"philippines\",\"pitcairn_islands\",\"poland\",\"portugal\",\"puerto_rico\",\"qatar\",\"reunion\",\"romania\",\"ru\",\"rwanda\",\"st_barthelemy\",\"st_helena\",\"st_kitts_nevis\",\"st_lucia\",\"st_pierre_miquelon\",\"st_vincent_grenadines\",\"samoa\",\"san_marino\",\"sao_tome_principe\",\"saudi_arabia\",\"senegal\",\"serbia\",\"seychelles\",\"sierra_leone\",\"singapore\",\"sint_maarten\",\"slovakia\",\"slovenia\",\"solomon_islands\",\"somalia\",\"south_africa\",\"south_georgia_south_sandwich_islands\",\"kr\",\"south_sudan\",\"es\",\"sri_lanka\",\"sudan\",\"suriname\",\"swaziland\",\"sweden\",\"switzerland\",\"syria\",\"taiwan\",\"tajikistan\",\"tanzania\",\"thailand\",\"timor_leste\",\"togo\",\"tokelau\",\"tonga\",\"trinidad_tobago\",\"tunisia\",\"tr\",\"turkmenistan\",\"turks_caicos_islands\",\"tuvalu\",\"uganda\",\"ukraine\",\"united_arab_emirates\",\"uk\",\"england\",\"scotland\",\"wales\",\"us\",\"us_virgin_islands\",\"uruguay\",\"uzbekistan\",\"vanuatu\",\"vatican_city\",\"venezuela\",\"vietnam\",\"wallis_futuna\",\"western_sahara\",\"yemen\",\"zambia\",\"zimbabwe\"]");
})), P0 = m(((s, i) => {
	i.exports = {
		lib: (B0(), j0(N0).default),
		ordered: (D0(), j0(U0).default),
		fitzpatrick_scale_modifiers: [
			"🏻",
			"🏼",
			"🏽",
			"🏾",
			"🏿"
		]
	};
})), T0 = m(((s, i) => {
	i.exports = () => {
		const l = "\\ud800-\\udfff", _ = "\\u0300-\\u036f\\ufe20-\\ufe2f\\u20d0-\\u20ff\\u1ab0-\\u1aff\\u1dc0-\\u1dff", n = "\\ufe0e\\ufe0f", f = "\\uD83D\\uDC69\\uD83C\\uDFFB\\u200D\\uD83C\\uDF93", x = `[${l}]`, h = `[${_}]`, y = "\\ud83c[\\udffb-\\udfff]", u = `(?:${h}|${y})`, d = `[^${l}]`, o = "(?:\\uD83C[\\uDDE6-\\uDDFF]){2}", e = "[\\ud800-\\udbff][\\udc00-\\udfff]", q = "\\u200d", A = "(?:\\ud83c\\udff4\\udb40\\udc67\\udb40\\udc62\\udb40(?:\\udc65|\\udc73|\\udc77)\\udb40(?:\\udc6e|\\udc63|\\udc6c)\\udb40(?:\\udc67|\\udc74|\\udc73)\\udb40\\udc7f)", S = `[${f}]`, w = `${u}?`, b = `[${n}]?`, z = `(?:${q}(?:${[
			d,
			o,
			e
		].join("|")})${b + w})*`, O = b + w + z, v = `(?:${[
			`${d}${h}?`,
			h,
			o,
			e,
			x,
			S
		].join("|")})`;
		return new RegExp(`${A}|${y}(?=${y})|${v + O}`, "g");
	};
})), $0 = m(((s, i) => {
	i.exports = /* @__PURE__ */ new Set([
		9757,
		9977,
		9994,
		9995,
		9996,
		9997,
		127877,
		127939,
		127940,
		127946,
		127947,
		128066,
		128067,
		128070,
		128071,
		128072,
		128073,
		128074,
		128075,
		128076,
		128077,
		128078,
		128079,
		128080,
		128102,
		128103,
		128104,
		128105,
		128110,
		128112,
		128113,
		128114,
		128115,
		128116,
		128117,
		128118,
		128119,
		128120,
		128124,
		128129,
		128130,
		128131,
		128133,
		128134,
		128135,
		128170,
		128373,
		128378,
		128400,
		128405,
		128406,
		128581,
		128582,
		128583,
		128587,
		128588,
		128589,
		128590,
		128591,
		128675,
		128692,
		128693,
		128694,
		128704,
		129304,
		129305,
		129306,
		129307,
		129308,
		129309,
		129310,
		129318,
		129328,
		129331,
		129332,
		129333,
		129334,
		129335,
		129336,
		129337,
		129340,
		129341,
		129342
	]);
})), R0 = m(((s, i) => {
	const l = $0(), _ = /* @__PURE__ */ new Map([
		["none", ""],
		["white", "🏻"],
		["creamWhite", "🏼"],
		["lightBrown", "🏽"],
		["brown", "🏾"],
		["darkBrown", "🏿"]
	]);
	i.exports = (n, f) => {
		if (!_.has(f)) throw new TypeError(`Unexpected \`skinTone\` name: ${f}`);
		return n = n.replace(/[\u{1f3fb}-\u{1f3ff}]/u, ""), l.has(n.codePointAt(0)) && f !== "none" && (n += _.get(f)), n;
	};
})), g = j(M0(), 1), C0 = j(P0(), 1), L0 = j(T0(), 1);
j(R0(), 1);
(0, L0.default)();
function W0(s) {
	return typeof s == "function" ? s : () => s;
}
var G0 = /* @__PURE__ */ new RegExp("️", "g");
function V0(s) {
	return s.replace(G0, "");
}
function O0(s) {
	return /:.+:/.test(s) ? s.slice(1, -1) : s;
}
var E0 = Object.entries(C0.default.lib).map(([s, { char: i }]) => [s, i]), H0 = new Map(E0);
new Map(E0.map(([s, i]) => [V0(i), s]));
var J0 = (s) => {
	g.assert.string(s);
	const i = O0(s), l = H0.get(i);
	return l ? {
		emoji: l,
		key: i
	} : void 0;
}, K0 = (s, { fallback: i, format: l = (_) => _ } = {}) => {
	const _ = i === void 0 ? i : W0(i);
	return g.assert.string(s), g.assert.any([g.default.default.undefined, g.default.default.function_], _), g.assert.function_(l), s.replace(/:[\w\-+]+:/g, (n) => {
		const f = J0(n);
		return f ? l(f.emoji, n, s) : l(_ ? _(O0(n)) : n);
	});
};
const a2 = (s) => K0(s);
export { a2 as fullEmojiResolver };
