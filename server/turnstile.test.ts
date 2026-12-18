import assert from "node:assert/strict";
import { test } from "node:test";
import { origins } from "./origins.ts";
import { turnstile } from "./turnstile.ts";

const blog = new URL("https://blog.example");
const host = new URL("https://console.example");
const local = new URL("http://127.0.0.1:4321");
const testKey = "1x00000000000000000000AA";
const testSecret = "1x0000000000000000000000000000000AA";

test("public origins require distinct HTTPS hosts and real keys", () => {
	for (const address of [
		blog.origin,
		local.origin,
		"http://console.example",
		"https://console.example/path",
	]) {
		assert.throws(() => origins(blog, address));
	}
	assert.equal(origins(blog, host.href).consoleUrl.hostname, host.hostname);
	assert.equal(origins(local).consoleUrl.origin, local.origin);
	assert.equal(turnstile(local), undefined);
	assert.equal(turnstile(local, "public", "private"), undefined);
	assert.ok(turnstile(local, testKey, testSecret));
	for (const [site, secret] of [
		["", ""],
		["public", ""],
		["", "secret"],
		[testKey, "secret"],
		["public", testSecret],
	]) {
		assert.throws(() => turnstile(host, site, secret));
	}
});

test("Turnstile validates action and hostname in addition to success", async () => {
	const approved = { success: true, hostname: host.hostname, action: "login" };
	let response: unknown = approved;
	let calls = 0;
	const gate = turnstile(host, "public", "private", async (url, options) => {
		calls++;
		assert.equal(
			url,
			"https://challenges.cloudflare.com/turnstile/v0/siteverify",
		);
		assert.equal(options?.method, "POST");
		assert.equal(options?.redirect, "error");
		assert.ok(options?.signal);
		assert.ok(options?.body instanceof URLSearchParams);
		assert.deepEqual(Object.fromEntries(options.body), {
			secret: "private",
			response: "token",
		});
		return Response.json(response);
	});
	assert.ok(gate);
	assert.equal(gate.siteKey, "public");
	assert.equal(JSON.stringify(gate).includes("private"), false);
	for (const bad of [undefined, null, " ", 15, "x".repeat(2049)]) {
		await assert.rejects(gate.verify(bad), { status: 403 });
	}
	assert.equal(calls, 0);
	await gate.verify("token");
	for (const bad of [
		null,
		{},
		{ success: false, "error-codes": ["timeout-or-duplicate"] },
		{ ...approved, success: "true" },
		{ ...approved, hostname: blog.hostname },
		{ ...approved, action: "post" },
		{ success: true },
	]) {
		response = bad;
		await assert.rejects(gate.verify("token"), { status: 403 });
	}
});

test("an unavailable verification service cannot open a session", async () => {
	for (const request of [
		async () => {
			throw new DOMException("Timeout", "TimeoutError");
		},
		async () => new Response("unavailable", { status: 503 }),
		async () => new Response("invalid"),
	]) {
		const gate = turnstile(host, "public", "private", request);
		assert.ok(gate);
		await assert.rejects(gate.verify("token"), { status: 503 });
	}
});
