import { HttpError } from "./context.ts";

export interface Challenge {
	siteKey: string;
	verify: (token: unknown) => Promise<void>;
}

export function isLocal(url: URL) {
	return ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
}

// Hosted logins always require a real key pair. Local development is offline
// by default. Official test credentials are only accepted on loopback.
export function turnstile(
	origin: URL,
	publicKey = "",
	privateKey = "",
	request: typeof fetch = fetch,
): Challenge | undefined {
	const siteKey = publicKey.trim();
	const secret = privateKey.trim();
	const dummy = /^[123]x0{15,}/;
	const local = isLocal(origin);
	const test = dummy.test(siteKey) && dummy.test(secret);
	if (local && !test) return;
	if (
		!siteKey ||
		!secret ||
		(!local && (dummy.test(siteKey) || dummy.test(secret)))
	)
		throw new Error(
			"公网控制台需要正式的 TURNSTILE_SITE_KEY 和 TURNSTILE_SECRET_KEY。",
		);

	return {
		siteKey,
		async verify(token) {
			if (typeof token !== "string" || !token.trim() || token.length > 2048)
				throw new HttpError(403, "请先完成人机验证");
			let data: {
				success?: boolean;
				hostname?: string;
				action?: string;
			} | null;
			try {
				const res = await request(
					"https://challenges.cloudflare.com/turnstile/v0/siteverify",
					{
						method: "POST",
						body: new URLSearchParams({ secret, response: token }),
						signal: AbortSignal.timeout(8000),
						redirect: "error",
					},
				);
				if (!res.ok) throw new Error();
				data = await res.json();
			} catch {
				// Never log request details or expose the upstream response.
				throw new HttpError(503, "验证服务暂时不可用，请稍后重试");
			}
			if (
				data?.success !== true ||
				(!test &&
					(data.hostname !== origin.hostname || data.action !== "login"))
			)
				throw new HttpError(403, "人机验证未通过或已过期，请重新验证");
		},
	};
}
