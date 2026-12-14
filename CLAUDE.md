# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Project conventions (docs to check first, design system, styling rules, Alpine over vanilla JS, strict TS, CI gates, vendored skills) live in AGENTS.md and apply in full:

@AGENTS.md

## Commands

- Dev server: background mode as in AGENTS.md, on port 4321.
- Before every commit: `npm run check` (`astro sync` + ESLint, `astro check`, unit tests).
- `npm run lint` runs `astro sync` first: type-aware lint rules need the generated `astro:content` types.
- Single unit test: `npx vitest run --project unit src/shared/helpers/seo/seo.test.ts` (add `-t "name"` to pick one case).
- Single integration file: `npx vitest run --project integration tests/integration/links.test.ts` (still builds the site first).
- Single e2e spec: `npm run build:e2e` once (Node adapter: `astro preview` cannot run Vercel functions), then `npx playwright test tests/e2e/navigation.spec.ts`. First run on a machine: `npx playwright install chromium`.

## Architecture

Static Astro 7 site, hosted on Vercel. Every page is prerendered; the `@astrojs/vercel` adapter is there for one on-demand route, the contact Action. `site` in `astro.config.mjs` is the origin for canonical URLs, Open Graph, sitemap and robots.txt.

- `src/pages/` holds thin routes; each section lives in `src/features/<section>/`; shared building blocks in `src/shared/` (`components/`, grouped in `layout/`, `navigation/`, `profile/`, `seo/` for site chrome and `ui/` for small presentational pieces used by several features; `lib/`; `helpers/`); layouts in `src/core/layouts/`. Components, helpers and images used by a single feature stay in its folder (e.g. `features/contact/form/`, `features/case-studies/MetricTile.astro`, `features/projects/assets/`); move them to `shared/` once a second feature needs them.
- Site configuration lives in `src/core/config/`: `seo/site.ts` (name, role, URLs, GA4 ID, Search Console token, nav and homepage sections as dictionary keys), `seo/analytics.ts`, and `i18n/ui.ts`, the dictionary of every interface string.
- Interface text is never written in components: add a key to `src/core/config/i18n/ui.ts` and read it with `const t = useTranslations(Astro.currentLocale)` (`shared/helpers/i18n/translations.ts`; `{name}` placeholders via `t(key, { name })`). Client scripts get their texts from a `data-` attribute. Content (Markdown, `experience.ts`, `certificates.ts`) and the Italian-only `/privacy` page are not in the dictionary. Tool configs (`astro.config.mjs`, `vitest.config.ts`, `playwright.config.ts`, `eslint.config.js`, `tsconfig.json`) stay in the root; `src/content.config.ts` has a fixed path.
- Shared pure logic goes in `src/shared/helpers/`, grouped by topic (`seo/`, `navigation/`, `content/`, `analytics/`, `projects/`, `contact/`) and re-exported from `index.ts`, with a `*.test.ts` next to each file. SEO tags (`seo/seo.ts`), JSON-LD (`seo/structuredData.ts`), consent/GA loading (`analytics/analyticsConsent.ts`) and the homepage index scroll math (`navigation/indexNav.ts`) all live there.
- Content collections (`src/content.config.ts`): `projects` and `caseStudies`, Markdown via the glob loader. The config file only wires loaders to schemas: each collection's Zod schema lives in `src/core/schemas/` (`projectSchema.ts`, `caseStudySchema.ts`), with a `*.test.ts` next to it. Projects keep everything in the frontmatter (card, `summary`, `highlights`, optional `lessons`), are sorted by `order`, and `coreTech` takes the filter ids in `core/config/projects.ts`. List case studies through `publishedEntries(entries, import.meta.env.DEV)`: drafts show in dev, never in the build, and entries come newest first. Case-study `metrics` must stay without a `value` until real data exists (the tile then shows a placeholder); never put estimated numbers there.
- Alpine.js: `src/shared/lib/alpine.ts` is the single bootstrap. It registers every `Alpine.data(...)` component (`sectionIndex`, `disclosure`, `cookieConsent`, `projectFilter`, `contactForm`, ...) and calls `Alpine.start()`. Components import it from a `<script>`; the bundler evaluates it once. Register new Alpine components there and keep their logic in `shared/helpers/`.
- The homepage code window (`features/code-showcase/`) shows the first lines of `core/schemas/projectSchema.ts`, imported with `?raw`: keep those lines short. If the markers or the highlighted properties go, the build fails on purpose: update `CodeShowcase.astro`.
- The CV is a PDF in `public/`; its path is `CV_PATH` in `core/config/seo/site.ts`.
- Google Analytics loads only in production builds and only after cookie consent. That's why the integration and e2e suites test the production build: integration builds once in `tests/integration/setup/buildSite.ts` (forcing `NODE_ENV=production`), then parses every page in `dist/client/` with jsdom; e2e builds with `E2E=1` (`tests/e2e/build.mjs`) and serves on port 4329 (`tests/e2e/server.mjs`), with a throwaway `e2e.db` and no Resend key, and `tests/e2e/fixtures.ts` blocks all Google requests, so e2e specs must import `test` from that fixtures file.
- Contact form: `features/contact/server/` holds the Action (`action.ts`, registered in `core/actions/index.ts`; `src/actions.ts` only re-exports it, because Astro looks for it there) and its parts. `submitMessage.ts` is the logic (honeypot, rate limit by IP hash, insert, then email), tested on an in-memory database built by the real migrations. The table is `table.ts`: after a change run `npm run db:generate`, never edit `drizzle/` by hand.
- Env vars (`.env.example`): server secrets for Turso and Resend, typed in `core/config/env.ts` and read from `astro:env/server` (never `import.meta.env`, which is inlined in the build); optional overrides of the GA4 ID and Search Console token in `core/config/seo/site.ts`. `npm run db:migrate` and the dev server use the database in `.env`: ask before running the migration on Turso. Vercel Production has its own database, Preview shares the one in `.env`: every migration goes to both.

## Current state

The code comes from an earlier Italian, SEO-focused prototype; phase 2 repositioned it as a front-end developer portfolio in English (`lang="en"`; only `/privacy` is still Italian). The new design and the EN/IT/ES/RU versions come in later PRs. `docs/` (roadmap, positioning) and `docs/UI-rebrand/` are local, git-ignored reference material and may be missing from a checkout. If `docs/UI-rebrand/` is missing, the tokens in `src/styles/global.css` are the design reference.

Work follows `docs/ROADMAP.md`, phase by phase; phases 6 (certifications, case studies, contact) and 7 (contact form with an Astro Action, Turso and Resend) are done, phase 8 (analytics and Search Console) comes next.
