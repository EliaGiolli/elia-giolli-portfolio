---
title: "NexCoin"
description: "A crypto market dashboard on live CoinGecko data, with Better Auth, PostgreSQL on Neon across local, preview and production, and unit, integration and e2e tests in CI."
tagline: "A cryptocurrency dashboard on the Next.js 16 App Router: live CoinGecko market data as charts and tables, fetched and cached on the server, with Better Auth and a per-user watchlist on PostgreSQL."
coreTech: nextjs
technologies: ["Next.js", "Better Auth", "PostgreSQL", "Playwright"]
stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS", "Better Auth", "Prisma", "PostgreSQL", "Zod", "Vitest", "Playwright"]
role: "Solo developer"
year: 2026
summary:
  - "NexCoin tracks the crypto market: live prices from the CoinGecko API as interactive charts and sortable tables, a page for every coin, and a watchlist of favourites for signed-in users."
  - "Everything that touches data runs on the server. The browser never calls CoinGecko: server components fetch and cache the data, and only the interactive pieces (the table, the favourite button, the auth forms, the mobile menu) ship as client islands."
highlights:
  - "Server-only market data: one CoinGecko layer cached with use cache and cacheLife, so the browser makes zero requests to the API."
  - "Better Auth with signed sessions and a proxy guard on the dashboard. Every Server Function validates its input again with Zod, because it can be reached by a direct POST, not only through the UI."
  - "A feature-based architecture (core, features, shared) whose boundaries are enforced by ESLint rules, not by convention."
  - "PostgreSQL through Prisma: a local database for development, Neon on Vercel with its own database branch for every preview, and a Postgres service in CI."
  - "Tested where it breaks: 147 unit and integration tests, 17 end-to-end tests and 7 axe accessibility scans, all running in CI; per-route metadata, social images and a sitemap."
lessons:
  - "I started NexCoin on Next.js 15 before I really understood the framework, and the first version showed it. Getting it to where it is meant a refactor in ten phases, with every decision and every bug found along the way written down in the roadmap."
  - "On the next project I would set the architecture, the boundaries and the test setup first, and build the features on top of them."
githubUrl: "https://github.com/EliaGiolli/dashboard-crypto-next"
demoUrl: "https://dashboard-crypto-next.vercel.app"
featured: true
order: 1
---
