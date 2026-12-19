import assert from "node:assert/strict";
import { randomBytes, scryptSync } from "node:crypto";
import { once } from "node:events";
import { test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import { secureApi } from "./auth.ts";

test("admin rejects missing or weak credentials", () => {
	assert.throws(() =>
		secureApi(express(), express.Router(), new URL("http://localhost/"), ""),
	);
});

test("administration requires a session, same origin, limited login attempts and working logout", async (t) => {
	const origin = new URL("https://blog.example");
	const password = randomBytes(32).toString("hex");
	const app = express();
	const admin = express.Router();
	app.use(express.json());
	const alternate = randomBytes(24).toString("base64url");
	const salt = randomBytes(16);
	const key = scryptSync(alternate, salt, 32, {
		N: 32768,
		r: 8,
		p: 3,
		maxmem: 64 * 1024 * 1024,
	});
	const record = `secondary:${salt.toString("hex")}:${key.toString("hex")}`;
	assert.throws(() =>
		secureApi(
			express(),
			express.Router(),
			origin,
			password,
			"secondary",
			origin,
			undefined,
			record,
		),
	);
	secureApi(app, admin, origin, password, "admin", origin, undefined, record);
	admin.post("/protected", (_req, res) => res.json({ ok: true }));
	const handler: ErrorRequestHandler = (err, _req, res, _next) =>
		res.status(err.status || 500).end();
	app.use(handler);
	const server = app.listen(0, "127.0.0.1");
	await once(server, "listening");
	t.after(() => {
		server.close();
	});
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const api = "http://127.0.0.1:" + address.port + "/api/admin/";
	let cookie = "";
	function post(path: string, data = {}, source = origin.origin) {
		return fetch(api + path, {
			method: "POST",
			headers: { origin: source, cookie, "content-type": "application/json" },
			body: JSON.stringify(data),
		});
	}
	assert.equal((await post("protected")).status, 401);
	assert.equal(
		(await post("login", { password }, "https://other.example")).status,
		403,
	);
	assert.equal(
		(await post("login", { username: "guest", password })).status,
		401,
	);
	const result = await post("login", { username: "admin", password });
	assert.ok(result.ok);
	const header = result.headers.get("set-cookie");
	assert.ok(header);
	for (const expected of [
		"__Host-firefly=",
		"Secure",
		"HttpOnly",
		"SameSite=Strict",
		"Path=/",
	])
		assert.ok(header.includes(expected));
	cookie = header.split(";")[0];
	assert.ok((await post("protected")).ok);
	assert.equal(
		(await post("protected", {}, "https://other.example")).status,
		403,
	);
	assert.ok((await post("logout")).ok);
	assert.equal((await post("protected")).status, 401);
	assert.equal(
		(await post("login", { username: "secondary", password })).status,
		401,
	);
	assert.equal(
		(await post("login", { username: "admin", password: alternate })).status,
		401,
	);
	assert.equal(
		(await post("login", { username: "Secondary", password: alternate }))
			.status,
		401,
	);
	const second = await post("login", {
		username: "secondary",
		password: alternate,
	});
	assert.ok(second.ok);
	const secondHeader = second.headers.get("set-cookie");
	assert.ok(secondHeader);
	cookie = secondHeader.split(";")[0];
	assert.ok((await post("protected")).ok);
	assert.ok((await post("logout")).ok);
	for (let n = 0; n < 6; n++)
		assert.equal((await post("login", { password: "invalid" })).status, 401);
	assert.equal((await post("login", { password })).status, 429);
});
