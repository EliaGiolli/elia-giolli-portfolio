---
title: "JobTracker"
description: "Save job postings, follow each application from first look to offer, and filter everything with your own categories."
coreTech: angular
technologies: ["Angular 22", "NgRx Signal Store", "Angular Material", "Supabase"]
stack: ["Angular 22", "TypeScript", "NgRx Signal Store", "Angular Material", "Sass", "Supabase", "Vitest", "Playwright", "GitHub Actions", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "A small app built to learn NgRx Signal Store and Angular Material on something real: authentication, a database with row level security, URL-driven filters, tests, CI and deploy."
  - "Work in progress: tooling, CI, deploy, the Material theme and the app shell are in place, and the features are built one pull request at a time."
highlights:
  - "State in NgRx Signal Store with no root store and no actions or reducers: each store is built from small features, such as a reusable `withLocalStorage` that restores saved state only if a type guard accepts it."
  - "One Material 3 theme for light and dark through `color-scheme` and `light-dark()`, with a high-contrast variant that follows `prefers-contrast: more`."
  - "Only the pipeline deploys: GitHub Actions runs format, lint, tests with coverage, the build and `npm audit` on every pull request, then ships a Vercel preview or production."
  - "Built with Claude Code and a human in the loop: plan first, one task per commit, guardrails in the repo and the same checks as any contributor."
githubUrl: "https://github.com/EliaGiolli/jobtracker"
demoUrl: "https://jobtracker-three-ashen.vercel.app"
inProgress: true
order: 9
---
