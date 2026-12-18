import { HttpError } from "./context.ts";

// Small, independent per-route budgets. Never persist visitor IPs in SQLite.
export function ipLimit(max: number, windowMs: number) {
	const recent = new Map<string, { until: number; count: number }>();
	return (ip: string) => {
		const now = Date.now();
		const entry = recent.get(ip);
		if (entry && entry.until > now) {
			if (++entry.count > max)
				throw new HttpError(429, "请求太频繁，请稍后再试");
			return;
		}
		if (recent.size >= 4096) {
			for (const [key, record] of recent)
				if (record.until <= now) recent.delete(key);
			if (recent.size >= 4096) throw new HttpError(429, "请稍后再试");
		}
		recent.set(ip, { count: 1, until: now + windowMs });
	};
}
