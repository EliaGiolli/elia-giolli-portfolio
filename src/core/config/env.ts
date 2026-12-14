import { envField } from "astro/config";

// Server secrets, typed and read at runtime through astro:env/server: they never reach the browser.
// All optional, so the site builds without them (CI); the contact action says what happens when one
// is missing (features/contact/server/action.ts).
const secret = () => envField.string({ context: "server", access: "secret", optional: true });

export const envSchema = {
	// libsql://….turso.io, or file:local.db for a database on this machine.
	TURSO_DATABASE_URL: secret(),
	// Not needed for a file: database.
	TURSO_AUTH_TOKEN: secret(),
	RESEND_API_KEY: secret(),
};
