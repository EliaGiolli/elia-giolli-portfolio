<div align="center">

# Elia Giolli · Portfolio

**Front-end Developer** · Angular · React · Next.js · TypeScript

My portfolio: the projects I built with Angular, React and Next.js, presented on a framework-neutral site built with Astro.

**[elia-giolli-portfolio.vercel.app](https://elia-giolli-portfolio.vercel.app/)**

[![CI](https://github.com/EliaGiolli/elia-giolli-portfolio/actions/workflows/ci.yml/badge.svg)](https://github.com/EliaGiolli/elia-giolli-portfolio/actions/workflows/ci.yml)

<a href="https://skillicons.dev"><img src="https://skillicons.dev/icons?i=astro,tailwind,alpinejs,ts,vitest,vercel&theme=light" alt="Astro, Tailwind CSS, Alpine.js, TypeScript, Vitest, Vercel" /></a>

</div>

> [!NOTE]
> **Work in progress.** The site is live in English. Still to come: more case studies and the Italian, Spanish and Russian versions. `/privacy` is only in Italian for now.

---

## Contents

- [Stack](#stack)
- [Getting started](#getting-started)
- [Environment variables](#environment-variables)
- [Contact form](#contact-form)
- [Interface text](#interface-text)
- [Quality checks and CI](#quality-checks-and-ci)
- [Tests](#tests)
- [Agent skills](#agent-skills)
- [Project structure](#project-structure)

---

## Stack

| Technology | Role |
| --- | --- |
| [Astro 7](https://astro.build/) | Static rendering, routing, content collections, image optimisation |
| [Tailwind CSS 4](https://tailwindcss.com/) | Design tokens (`@theme` in `src/styles/global.css`) and utilities |
| [Alpine.js](https://alpinejs.dev/) | The little interactivity the site needs (index, mobile menu, project filter, contact form, cookie banner) |
| [Astro Actions](https://docs.astro.build/en/guides/actions/) | Server side of the contact form |
| [Turso](https://turso.tech/) + [Drizzle ORM](https://orm.drizzle.team/) | Database of the contact messages |
| [Resend](https://resend.com/) | Emails each message to me |
| TypeScript | Helpers, content schemas, component props: `strictest` mode |
| [Vitest](https://vitest.dev/) + jsdom | Unit and integration tests |
| [Playwright](https://playwright.dev/) | End-to-end tests on Chromium |
| [Vercel](https://vercel.com/) | Hosting: static pages, plus one function for the contact form |

---

## Getting started

Requires **Node.js 22.12** or later.

```sh
npm ci
npx astro dev --background   # http://localhost:4321
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server in the foreground |
| `npx astro dev --background` · `stop` · `status` · `logs` | Dev server in the background |
| `npm run build` | Production build in `dist/` and `.vercel/output/` |
| `npm run db:generate` · `npm run db:migrate` | Writes a migration after a change to the contact table · applies the pending ones |
| `npm run build:e2e` | The build Playwright tests, with the Node adapter. Run it before a single e2e spec |
| `npm run lint` · `npm run lint:fix` | `astro sync` (generated types), then ESLint, with or without automatic fixes |
| `npm run typecheck` | `astro check` |
| `npm run check` | Lint + typecheck + unit tests: run it before every commit |
| `npm test` | Unit, integration and end-to-end tests |

First time on a new machine: `npx playwright install chromium`.

---

## Environment variables

Copy [`.env.example`](.env.example) to `.env`. Every variable is optional: the site builds and runs without them. On Vercel they are set in the project settings.

| Variable | Used for |
| --- | --- |
| `TURSO_DATABASE_URL` · `TURSO_AUTH_TOKEN` | Database of the contact form; `file:local.db` (no token) works on your machine. Create the table with `npm run db:migrate`. Without a database the form shows an error with my email address |
| `RESEND_API_KEY` | Email for each message. Without it messages are only saved |
| `PUBLIC_GA_MEASUREMENT_ID` | Overrides the GA4 ID in `src/core/config/seo/site.ts` |
| `PUBLIC_GOOGLE_SITE_VERIFICATION` | Overrides the Search Console token in the same file |

Google Analytics loads only in production builds and only after the visitor accepts the cookie banner.

---

## Contact form

Every page is prerendered; the form is the only part of the site that runs on a server, as a Vercel function. The code is in [`src/features/contact/server/`](src/features/contact/server/).

1. **Check:** the same Zod schema validates the fields in the browser and on the server.
2. **Stop spam:** a hidden field catches bots, and each IP can send 5 messages per hour. Only a keyed hash of the IP is saved.
3. **Save, then email:** the message goes to Turso first and to my inbox second, so a failed email loses nothing.

Production and Preview use two separate databases: a new migration has to be applied to both.

The [case study](https://elia-giolli-portfolio.vercel.app/case-studies/from-emailjs-to-astro-actions/) tells how it was built, and the networking and security choices behind it.

---

## Interface text

Components never contain interface text. Every string lives in one dictionary, [`src/core/config/i18n/ui.ts`](src/core/config/i18n/ui.ts), and components read it with `useTranslations`:

```astro
---
import { useTranslations } from "../../shared/helpers";
const t = useTranslations(Astro.currentLocale);
---
<h2>{t("section.about")}</h2>
<p>{t("caseStudies.metricsOf", { title })}</p>
```

Only English exists for now. A missing key in another language falls back to English. Content (Markdown, `experience.ts`, `certificates.ts`) is not in the dictionary.

---

## Quality checks and CI

Every pull request and every push to `main` runs [`.github/workflows/ci.yml`](.github/workflows/ci.yml). Three jobs run in parallel, and a pull request is merged only when all of them pass.

| Job | Steps |
| --- | --- |
| **Lint, typecheck, unit tests** | `npm run lint` → `npm run typecheck` → `npm run test:unit` |
| **Build and integration tests** | One production build, then checks on every generated page |
| **End-to-end tests** | Playwright on Chromium against the production build; traces of failed tests are uploaded as an artifact |

### Lint

ESLint 10 with a flat config ([`eslint.config.js`](eslint.config.js)):

- `@eslint/js` recommended;
- [typescript-eslint](https://typescript-eslint.io/) **strict**, plus the **type-aware** `strictTypeChecked` rules on `.ts` files (floating promises, unsafe `any`, unnecessary conditions, deprecated APIs);
- [eslint-plugin-astro](https://github.com/ota-meshi/eslint-plugin-astro) recommended;
- its **accessibility** rules for Astro templates (`jsx-a11y-recommended`), through [eslint-plugin-jsx-a11y-x](https://github.com/es-tooling/eslint-plugin-jsx-a11y-x), the fork that supports ESLint 10.

### Strict typecheck

`astro check` type-checks `.astro` and `.ts` files with [`astro/tsconfigs/strictest`](tsconfig.json), which adds to `strict`:

- `noUncheckedIndexedAccess`: an array or record access may be `undefined` until checked;
- `exactOptionalPropertyTypes`: an optional prop that accepts `undefined` must say so;
- no unused locals or parameters, no implicit returns or overrides.

No `any`, no non-null assertions (`!`), no `@ts-expect-error` without a written reason.

---

## Tests

| Command | What it checks |
| --- | --- |
| `npm run test:unit` | Helpers and utilities, in `*.test.ts` files next to the code they test |
| `npm run test:integration` | One production build, then jsdom on every page: SEO tags, structured data, accessibility, links, content |
| `npm run test:e2e` | Production build + Playwright on Chromium: hero, About grid, reduced motion, navigation, mobile menu, keyboard access, cookie consent, contact form (through the real action, on a local database), 404, axe (WCAG 2.2 AA) on every type of page |

```text
src/**/*.test.ts            # unit tests
tests/
├── integration/
│   ├── setup/buildSite.ts  # a single `astro build` for the whole suite
│   ├── utils/dist.ts       # reads and parses the pages in dist/client/
│   └── *.test.ts           # seo, structuredData, accessibility, links, content
└── e2e/
    ├── fixtures.ts         # blocks every request to Google: tests never reach GA4
    ├── build.mjs           # production build with the Node adapter, so the contact action runs locally
    ├── server.mjs          # serves it for Playwright, with a throwaway database and no emails
    └── *.spec.ts
```

---

## Agent skills

The repository ships the [agent skills](https://platform.claude.com/docs/en/agents-and-tools/agent-skills/best-practices) that Claude Code uses on this project, in [`.claude/skills/`](.claude/skills/). They are unmodified copies of the upstream skills, pinned to a commit and reviewed before being added: none of them runs scripts or fetches from the network.

| Skill | Source | Used for |
| --- | --- | --- |
| `astro-dev` | [gigio1023/astro-dev-skill](https://github.com/gigio1023/astro-dev-skill) | Current Astro 7 and Zod 4 patterns; guards against APIs removed in earlier versions |
| `vitest` | [antfu/skills](https://github.com/antfu/skills) | Vitest API, mocking, fixtures, coverage (generated from the official docs) |
| `playwright-best-practices` | [currents-dev/playwright-best-practices-skill](https://github.com/currents-dev/playwright-best-practices-skill) | Locators, assertions, flaky tests, accessibility testing, CI |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | Reviews UI code against 100+ accessibility and UX rules |

All four are MIT-licensed; commits and licenses are listed in [`.claude/skills/README.md`](.claude/skills/README.md). Project conventions for agents are in [`AGENTS.md`](AGENTS.md).

---

## Project structure

Feature-based: each area of the site has its own folder with the code, logic and images only it uses. Pure logic shared across features lives in `shared/helpers/` (tested next to the code), site configuration in `core/config/`.

```text
├── .claude/skills/         # agent skills (see above)
├── .github/workflows/      # CI
├── drizzle/                # SQL migrations, generated from the contact table
├── astro.config.mjs
├── drizzle.config.ts
├── eslint.config.js
├── playwright.config.ts
├── vitest.config.ts        # "unit" and "integration" projects
├── public/
├── src/
│   ├── actions.ts          # re-exports core/actions/: Astro looks for the actions here
│   ├── content/            # Markdown content (projects, case studies)
│   ├── content.config.ts   # the collections; their Zod schemas are in core/schemas/
│   ├── core/
│   │   ├── actions/        # the Astro Actions of the site
│   │   ├── config/         # seo/ (site constants, analytics ID), i18n/ (UI dictionary), env.ts (server secrets)
│   │   ├── schemas/        # Zod schemas of the content and of the contact form
│   │   └── layouts/
│   ├── features/           # one folder per site section: about, projects, experience, contact, ...
│   ├── pages/              # routes, robots.txt
│   ├── shared/             # components (layout, navigation, profile, seo), ui, lib (Alpine bootstrap, class merging)
│   │   └── helpers/        # pure logic by topic + *.test.ts
│   ├── styles/global.css   # Tailwind and design tokens
│   └── env.d.ts            # types of the public environment variables
└── tests/                  # integration and e2e
```

---

<div align="center">

[![LinkedIn](https://img.shields.io/badge/LinkedIn-eliagiolli-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/eliagiolli/)
[![GitHub](https://img.shields.io/badge/GitHub-EliaGiolli-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/EliaGiolli)

</div>
