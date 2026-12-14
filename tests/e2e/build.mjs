// The production build for Playwright, with the Node adapter (E2E in astro.config.mjs) so the
// contact action runs on this machine. A script and not `E2E=1 astro build`: that does not work
// in the Windows shell npm uses.
import { build } from "astro";

process.env.E2E = "1";
process.env.NODE_ENV = "production";

await build({});
