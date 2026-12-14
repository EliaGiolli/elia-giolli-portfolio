import { existsSync } from "node:fs";
import { defineConfig } from "drizzle-kit";

// `npm run db:generate` writes a migration from table.ts, `npm run db:migrate` applies the pending
// ones to TURSO_DATABASE_URL. drizzle-kit does not read .env by itself; variables already set win.
if (existsSync(".env")) process.loadEnvFile(".env");

const { TURSO_DATABASE_URL: url = "", TURSO_AUTH_TOKEN: authToken } = process.env;

export default defineConfig({
	dialect: "turso",
	schema: "./src/features/contact/server/table.ts",
	out: "./drizzle",
	dbCredentials: authToken ? { url, authToken } : { url },
});
