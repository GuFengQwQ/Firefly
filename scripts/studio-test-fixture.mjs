// Run after pnpm studio:build with Node 24. Always use an isolated database.
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { randomBytes } from "node:crypto";
import { once } from "node:events";
import { existsSync, mkdtempDisposableSync } from "node:fs";
import { createServer } from "node:net";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { setTimeout as delay } from "node:timers/promises";

export async function launchStudio(t, env = {}) {
	assert.ok(existsSync("dist/server/entry.mjs"), "Run pnpm studio:build first");
	const listener = createServer().listen(0, "127.0.0.1");
	await once(listener, "listening");
	const { port } = listener.address();
	await new Promise((done) => listener.close(done));
	const origin = `http://127.0.0.1:${port}`;
	const password = randomBytes(32).toString("hex");
	const db = mkdtempDisposableSync(join(tmpdir(), "firefly-test-"));
	const child = spawn(
		process.execPath,
		["--import", "tsx", "server/index.ts"],
		{
			env: {
				...Object.fromEntries(
					Object.entries(process.env).filter(
						([key]) => !/^(FIREFLY_|TURNSTILE_|CONSOLE_ORIGIN$)/i.test(key),
					),
				),
				FIREFLY_DATA: db.path,
				FIREFLY_PASSWORD: password,
				FIREFLY_ORIGIN: origin,
				PORT: String(port),
				...env,
			},
			stdio: ["ignore", "inherit", "inherit"],
			windowsHide: true,
		},
	);
	const finished = once(child, "exit");
	t.after(async () => {
		if (child.exitCode == null) child.kill();
		await finished;
		db.remove();
	});
	for (let i = 0; ; i++) {
		assert.equal(child.exitCode, null, "Server exited at startup");
		assert.ok(i < 300, "Server startup timed out");
		const health = await fetch(`${origin}/api/health`).catch(() => null);
		if (health?.ok) break;
		await delay(150);
	}

	return { origin, password };
}
