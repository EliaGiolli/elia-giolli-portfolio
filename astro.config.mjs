// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import node from "@astrojs/node";
import vercel from "@astrojs/vercel";
import { codeTheme } from "./src/core/config/codeTheme.ts";
import { envSchema } from "./src/core/config/env.ts";

// https://astro.build/config
export default defineConfig({
  // Production origin: canonical URLs, Open Graph, sitemap and robots.txt
  // are all built from it. Update it if the site moves to a custom domain.
  site: "https://elia-giolli-portfolio.vercel.app",

  // Every page is prerendered; the adapter is there for the contact action (src/core/actions/), which
  // runs as a Vercel function. The e2e build uses Node instead: `astro preview` cannot run
  // Vercel functions (tests/e2e/build.mjs).
  adapter: process.env.E2E ? node({ mode: "standalone" }) : vercel(),
  env: { schema: envSchema },

  markdown: { shikiConfig: { theme: codeTheme } },

  // Prefetches internal links on hover, so navigating between pages feels instant.
  prefetch: true,

  vite: {
    plugins: [tailwindcss()],
  },

  integrations: [
    sitemap({ filter: (page) => !page.includes("/404") }),
  ],
});
