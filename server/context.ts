import type { DatabaseSync } from "node:sqlite";
import type { Express, Router } from "express";
import type { Settings } from "../src/components/studio/client.ts";

export class HttpError extends Error {
	constructor(
		public status: number,
		message: string,
	) {
		super(message);
	}
}

export interface StudioContext {
	app: Express;
	admin: Router;
	db: DatabaseSync;
	dataDir: string;
	settings: () => Settings;
	publicPosts: () => string[];
}
