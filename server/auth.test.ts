import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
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
	secureApi(app, admin, origin, password);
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
	for (let n = 0; n < 6; n++)
		assert.equal((await post("login", { password: "invalid" })).status, 401);
	assert.equal((await post("login", { password })).status, 429);
});
