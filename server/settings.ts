import { statfsSync } from "node:fs";
import { cpus, freemem, platform, totalmem } from "node:os";
import type { Settings, Status } from "../src/components/studio/client.ts";
import { backgroundWallpaper } from "../src/config/backgroundWallpaper.ts";
import { profileConfig } from "../src/config/profileConfig.ts";
import { siteConfig } from "../src/config/siteConfig.ts";
import { HttpError, type StudioContext } from "./context.ts";

export function installSettings({
	db,
	dataDir,
	admin,
}: Pick<StudioContext, "db" | "dataDir" | "admin">) {
	db.exec(
		"CREATE TABLE IF NOT EXISTS settings (id INTEGER PRIMARY KEY CHECK(id=1), value TEXT NOT NULL)",
	);
	const row = db.prepare("SELECT value FROM settings WHERE id=1").get();
	let current: Settings = {
		title: siteConfig.title,
		subtitle: siteConfig.subtitle,
		bannerTitle:
			backgroundWallpaper.common?.homeText?.title ?? siteConfig.title,
		bio: profileConfig.bio,
		description: siteConfig.description,
		commentsEnabled: true,
		moderateAll: true,
		spamKeywords: "",
		imageMaxEdge: 2400,
		imageQuality: 84,
		...(row ? JSON.parse(String(row.value)) : {}),
	};
	admin.get("/settings", (_req, res) => res.json(current));
	admin.put("/settings", (req, res) => {
		const value = req.body;
		const text = (key: string, max: number, optional = false) => {
			const field = value?.[key];
			if (
				typeof field !== "string" ||
				field.length > max ||
				(!optional && !field.trim())
			)
				throw new HttpError(400, "请检查设置中的文本长度");
			return field.trim();
		};
		if (
			!Number.isInteger(value?.imageMaxEdge) ||
			value.imageMaxEdge < 640 ||
			value.imageMaxEdge > 4096 ||
			!Number.isInteger(value.imageQuality) ||
			value.imageQuality < 40 ||
			value.imageQuality > 95 ||
			typeof value.commentsEnabled !== "boolean" ||
			typeof value.moderateAll !== "boolean"
		) {
			throw new HttpError(400, "图片或评论设置无效");
		}
		const next: Settings = {
			title: text("title", 80),
			subtitle: text("subtitle", 64),
			bannerTitle: text("bannerTitle", 60, true),
			bio: text("bio", 150, true),
			description: text("description", 300),
			commentsEnabled: value.commentsEnabled,
			moderateAll: value.moderateAll,
			spamKeywords: text("spamKeywords", 2000, true),
			imageMaxEdge: value.imageMaxEdge,
			imageQuality: value.imageQuality,
		};
		db.prepare("INSERT OR REPLACE INTO settings (id, value) VALUES(1,?)").run(
			JSON.stringify(next),
		);
		current = next;
		res.json(current);
	});

	function cpuTimes() {
		return cpus().reduce(
			(sum, { times }) => {
				sum.idle += times.idle;
				sum.total += Object.values(times).reduce((a, b) => a + b, 0);
				return sum;
			},
			{ total: 0, idle: 0 },
		);
	}
	let last = cpuTimes();
	let usage = 0;
	const sample = () => {
		const now = cpuTimes();
		if (now.total > last.total)
			usage = Math.max(
				0,
				Math.min(
					100,
					Math.round(
						100 * (1 - (now.idle - last.idle) / (now.total - last.total)),
					),
				),
			);
		last = now;
	};
	setInterval(sample, 3000).unref();
	admin.get("/status", (_req, res) => {
		const count = (sql: string) =>
			Number(db.prepare("SELECT COUNT(*) AS n FROM " + sql).get()?.n);
		const disk = statfsSync(dataDir);
		const snapshot: Status = {
			title: current.title,
			posts: count("posts WHERE draft=0"),
			drafts: count("posts WHERE draft=1"),
			comments: count("comments WHERE status='visible'"),
			pending: count("comments WHERE status='pending'"),
			spam: count("comments WHERE status='spam'"),
			friends: count("friends WHERE enabled=1"),
			media: count("media"),
			cpu: usage,
			cores: cpus().length,
			memTotal: totalmem(),
			memUsed: totalmem() - freemem(),
			diskTotal: disk.blocks * disk.bsize,
			diskUsed: (disk.blocks - disk.bavail) * disk.bsize,
			rss: process.memoryUsage().rss,
			uptime: Math.floor(process.uptime()),
			platform: platform(),
			version: process.version,
		};
		res.json(snapshot);
	});
	return () => current;
}
