import assert from "node:assert/strict";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { type IncomingMessage, request } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { type TestContext, test } from "node:test";
import express, { type ErrorRequestHandler } from "express";
import { secureApi } from "./auth.ts";
import { HttpError } from "./context.ts";
import { origins } from "./origins.ts";
import { defaultSettings } from "./settings.ts";
import { installSocial } from "./social.ts";

const blog = new URL("https://blog.example");
const consoleUrl = new URL("https://console.example");
const path = "/posts/notes/";
const comments = "/public/comments";
const moderation = "/admin/comments";

async function fixture(t: TestContext) {
	const db = new DatabaseSync(":memory:");
	t.after(() => db.close());
	const app = express();
	const admin = express.Router();
	const password = randomBytes(32).toString("hex");
	const credentials = { username: "writer", password };
	app.use(origins(blog, consoleUrl.href).route);
	app.use("/api/public", express.json());
	app.use("/api/admin/login", express.json());
	secureApi(app, admin, blog, password, credentials.username, consoleUrl);
	admin.use(express.json());
	installSocial({
		app,
		admin,
		db,
		dataDir: "",
		settings: () => ({
			...defaultSettings,
			commentsEnabled: true,
			moderateAll: true,
		}),
		publicPosts: () => [path],
	});
	const errors: ErrorRequestHandler = (err, _req, res, _next) => {
		res.status(err instanceof HttpError ? err.status : 500).json({});
	};
	app.use(errors);
	const server = app.listen(0, "127.0.0.1");
	t.after(() => {
		server.close();
	});
	await once(server, "listening");
	const address = server.address();
	assert.ok(address && typeof address !== "string");
	const port = address.port;
	// Only the Host and Origin headers vary. No DNS, external requests or redirects.
	async function api(
		method: string,
		route: string,
		status: number,
		body?: unknown,
		headers: Record<string, string> = {},
	) {
		const site = route.startsWith("/admin/") ? consoleUrl : blog;
		const req = request({
			hostname: "127.0.0.1",
			port,
			path: "/api" + route,
			method,
			headers: {
				host: site.host,
				origin: site.origin,
				"content-type": "application/json",
				...headers,
			},
		});
		const response = once(req, "response");
		req.end(JSON.stringify(body));
		const [res] = (await response) as [IncomingMessage];
		let result = "";
		for await (const chunk of res.setEncoding("utf8")) result += chunk;
		assert.equal(res.statusCode, status, method + " " + route);
		assert.equal(res.headers["access-control-allow-origin"], undefined);
		return { data: JSON.parse(result), headers: res.headers };
	}
	async function login(cookie = "") {
		const { headers } = await api("POST", "/admin/login", 200, credentials, {
			cookie,
		});
		const header = headers["set-cookie"]?.[0];
		assert.ok(header);
		assert.match(header, /^__Host-firefly=/);
		assert.doesNotMatch(header, /;\s*domain=/i);
		for (const flag of ["Secure", "HttpOnly", "SameSite=Strict", "Path=/"]) {
			assert.ok(header.split("; ").includes(flag));
		}
		return { cookie: header.split(";")[0] };
	}
	return { api, db, login };
}

test("comments, moderation filters and friend fields keep SQL punctuation literal", async (t) => {
	const { api, db, login } = await fixture(t);
	const auth = await login();
	const prepared = t.mock.method(db, "prepare");
	const executed = t.mock.method(db, "exec");
	const author = "O'Connor";
	const body = `读书笔记 "中文" 75%_?; -- #42`;
	await api("POST", comments, 201, { path, author, body, status: "visible" });
	await api("POST", comments, 201, { path, author: "访客", body: "75 字" });
	const page = comments + "?path=" + path;
	assert.deepEqual((await api("GET", page, 200)).data.items, []);
	for (const q of [author, body, "%_", "--"]) {
		const url =
			moderation + "?" + new URLSearchParams({ q, status: "pending" });
		const { data } = await api("GET", url, 200, undefined, auth);
		assert.equal(data.total, 1);
		assert.equal(data.items.length, 1);
		assert.equal(data.items[0].body, body);
		assert.equal(data.items[0].author, author);
	}
	for (const field of ["status", "page", "limit"]) {
		const url = moderation + "?" + new URLSearchParams({ [field]: author });
		await api("GET", url, 400, undefined, auth);
	}
	const friend = {
		title: author,
		siteurl: "https://notes.example/",
		desc: body,
	};
	const created = await api("POST", "/admin/friends", 201, friend, auth);
	assert.equal(created.data.title, author);
	assert.equal(created.data.desc, body);
	// Check the statement source too. Escaping and concatenating the text would
	// otherwise satisfy a round trip without preserving parameter binding.
	assert.ok(prepared.mock.callCount() > 0);
	for (const {
		arguments: [sql],
	} of [...prepared.mock.calls, ...executed.mock.calls]) {
		assert.doesNotMatch(sql, /Connor|读书笔记|75%_/);
	}
});

test("only the current console session can moderate a pending comment", async (t) => {
	const { api, login } = await fixture(t);
	const item = moderation + "/1";
	const publish = { status: "visible" };
	await api("POST", comments, 201, { path, author: "访客", body: "笔记" });
	await api("GET", moderation, 401);
	await api("PATCH", item, 401, publish);
	const first = await login();
	const current = await login(first.cookie);
	assert.notEqual(first.cookie, current.cookie);
	const read = await api("GET", moderation, 200, undefined, current);
	assert.equal(read.headers["cross-origin-resource-policy"], "same-origin");
	await api("GET", moderation, 403, undefined, {
		...current,
		origin: blog.origin,
	});
	await api("GET", moderation, 403, undefined, {
		...current,
		"sec-fetch-site": "cross-site",
	});
	await api("PATCH", item, 401, publish, first);
	await api("PATCH", item, 404, publish, { ...current, host: blog.host });
	await api("PATCH", item, 403, publish, { ...current, origin: blog.origin });
	await api("PATCH", item, 403, publish, {
		...current,
		"sec-fetch-site": "cross-site",
	});
	const page = comments + "?path=" + path;
	assert.deepEqual((await api("GET", page, 200)).data.items, []);
	await api("PATCH", item, 200, publish, current);
	await api("POST", "/admin/logout", 200, {}, current);
	await api("DELETE", item, 401, undefined, current);
	const { data } = await api("GET", page, 200);
	assert.equal(data.items.length, 1);
	assert.equal(data.items[0].body, "笔记");
});
