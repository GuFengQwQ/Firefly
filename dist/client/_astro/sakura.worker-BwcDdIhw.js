let a = null, n = null, c = null, d = null, f = null, g = null, l = 0, u = 0, w = !1, p = !1;
function e(t, i) {
	switch (t) {
		case "x": return Math.random() * l;
		case "y": return Math.random() * u;
		case "s": return i.size.min + Math.random() * (i.size.max - i.size.min);
		case "r": return Math.random() * 6;
		case "a": return i.opacity.min + Math.random() * (i.opacity.max - i.opacity.min);
		case "fnx": {
			const s = i.speed.horizontal.min + Math.random() * (i.speed.horizontal.max - i.speed.horizontal.min);
			return (r, h) => r + s;
		}
		case "fny": {
			const s = i.speed.vertical.min + Math.random() * (i.speed.vertical.max - i.speed.vertical.min);
			return (r, h) => h + s;
		}
		case "fnr": return (s) => s + i.speed.rotation;
		case "fna": return (s) => s - i.speed.fadeSpeed * .01;
		default: return;
	}
}
var z = class {
	x;
	y;
	s;
	r;
	a;
	fn;
	idx;
	img;
	limitArray;
	config;
	constructor(t, i, s, r, h, m, y, A, M, b) {
		this.x = t, this.y = i, this.s = s, this.r = r, this.a = h, this.fn = m, this.idx = y, this.img = A, this.limitArray = M, this.config = b;
	}
	draw(t) {
		t.save(), t.translate(this.x, this.y), t.rotate(this.r), t.globalAlpha = this.a, t.drawImage(this.img, 0, 0, 40 * this.s, 40 * this.s), t.restore();
	}
	update() {
		this.x = this.fn.x(this.x, this.y), this.y = this.fn.y(this.x, this.y), this.r = this.fn.r(this.r), this.a = this.fn.a(this.a), (this.x > l || this.x < 0 || this.y > u || this.y < 0 || this.a <= 0) && (this.limitArray[this.idx] === -1 ? this.resetPosition() : this.limitArray[this.idx] > 0 && (this.resetPosition(), this.limitArray[this.idx]--));
	}
	resetPosition() {
		Math.random() > .4 ? (this.x = e("x", this.config), this.y = 0, this.s = e("s", this.config), this.r = e("r", this.config), this.a = e("a", this.config)) : (this.x = l, this.y = e("y", this.config), this.s = e("s", this.config), this.r = e("r", this.config), this.a = e("a", this.config));
	}
}, S = class {
	list = [];
	push(t) {
		this.list.push(t);
	}
	update() {
		for (let t = 0, i = this.list.length; t < i; t++) this.list[t].update();
	}
	draw(t) {
		for (let i = 0, s = this.list.length; i < s; i++) this.list[i].draw(t);
	}
};
async function $() {
	const t = await fetch("/assets/images/effects/sakura.webp");
	if (!t.ok) throw new Error(`Failed to load sakura image: ${t.status} ${t.statusText}`);
	const i = await t.blob();
	return createImageBitmap(i);
}
function E(t, i) {
	const s = n;
	if (!s) throw new Error("Canvas 2D context not initialized");
	const r = new S(), h = new Array(t.sakuraNum).fill(t.limitTimes);
	for (let m = 0; m < t.sakuraNum; m++) {
		const y = new z(e("x", t), e("y", t), e("s", t), e("r", t), e("a", t), {
			x: e("fnx", t),
			y: e("fny", t),
			r: e("fnr", t),
			a: e("fna", t)
		}, m, i, h, t);
		y.draw(s), r.push(y);
	}
	return r;
}
function x() {
	if (!n || !a || !c) return;
	const t = () => {
		if (!(!n || !a || !c)) try {
			n.clearRect(0, 0, a.width, a.height), c.update(), c.draw(n), d = requestAnimationFrame(t);
		} catch (i) {
			o("animate loop", i), k();
		}
	};
	d = requestAnimationFrame(t);
}
function k() {
	d !== null && (cancelAnimationFrame(d), d = null);
}
function _() {
	n && a && n.clearRect(0, 0, a.width, a.height);
}
function v() {
	if (k(), _(), f) {
		try {
			f.close();
		} catch {}
		f = null;
	}
	c = null, n = null, a = null, g = null, w = !1;
}
function o(t, i) {
	const s = i instanceof Error ? `${t}: ${i.message}` : `${t}: ${String(i)}`, r = i instanceof Error ? i.stack : void 0;
	self.postMessage({
		type: "error",
		message: s,
		stack: r
	});
}
async function F(t) {
	switch (t.type) {
		case "init":
			try {
				g = t.config, a = t.canvas, l = t.width, u = t.height, a.width = l, a.height = u, n = a.getContext("2d"), f = await $(), c = E(g, f), w = !0, p || x(), self.postMessage({ type: "ready" });
			} catch (i) {
				o("init", i), v();
			}
			break;
		case "start":
			try {
				if (!w || p) return;
				x();
			} catch (i) {
				o("start", i);
			}
			break;
		case "stop":
			try {
				v();
			} catch (i) {
				o("stop", i);
			}
			break;
		case "resize":
			try {
				l = t.width, u = t.height, a && (a.width = l, a.height = u);
			} catch (i) {
				o("resize", i);
			}
			break;
		case "visibilitychange": try {
			p = t.hidden, p ? k() : w && d === null && x();
		} catch (i) {
			o("visibilitychange", i);
		}
	}
}
self.onmessage = (t) => {
	try {
		F(t.data);
	} catch (i) {
		o("onmessage", i);
	}
};
self.onerror = (t, i, s, r, h) => (self.postMessage({
	type: "error",
	message: String(t),
	stack: h?.stack
}), !0);
self.onmessageerror = (t) => {
	self.postMessage({
		type: "messageError",
		message: `message deserialization error: ${String(t)}`
	});
};
