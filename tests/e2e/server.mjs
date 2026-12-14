// Serves the build for Playwright. `astro preview` detaches into the background in
// non-interactive shells and exits at once, which Playwright reads as a crashed server;
// the programmatic API keeps the process in the foreground until Playwright stops it.
// Its own port, never 4321: with reuseExistingServer a running `astro dev` would otherwise be
// picked up and the suite would test the dev server instead of the production build.
import { rmSync } from "node:fs";
import { createClient } from "@libsql/client";
import { preview } from "astro";
import { drizzle } from "drizzle-orm/libsql";
import { migrate } from "drizzle-orm/libsql/migrator";
import { E2E_DATABASE_URL } from "./database.mjs";

const E2E_PORT = 4329;

// Set here, over anything in .env: the suite never writes to the real database nor sends an email.
process.env.E2E = "1";
process.env.TURSO_DATABASE_URL = E2E_DATABASE_URL;
process.env.TURSO_AUTH_TOKEN = "";
process.env.RESEND_API_KEY = "";

const file = E2E_DATABASE_URL.replace("file:", "");
for (const path of [file, `${file}-wal`, `${file}-shm`]) rmSync(path, { force: true });
const client = createClient({ url: E2E_DATABASE_URL });
await migrate(drizzle(client), { migrationsFolder: "drizzle" });
client.close();

await preview({ server: { host: "127.0.0.1", port: E2E_PORT }, logLevel: "warn" });
