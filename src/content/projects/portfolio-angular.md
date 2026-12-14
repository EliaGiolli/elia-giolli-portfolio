---
title: "Portfolio v1 — Angular 21"
description: "My first portfolio: standalone components, Signals, Zod validation and static pages prerendered with Angular SSR."
coreTech: angular
technologies: ["Angular 21", "Prerendering", "Zod"]
stack: ["Angular 21", "TypeScript", "CSS", "Zod", "Express 5", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "Personal portfolio built with Angular 21 standalone components, Signals and computed() state (with no RxJS for application state), and Zod 4 runtime validation."
  - "Static routes are prerendered at build time with @angular/ssr, so each of those pages arrives as complete HTML."
highlights:
  - "Single-direction state architecture: Zod validates the project catalogue at startup and feeds Signal-based computed views in ProjectService."
  - "Prerendering with @angular/ssr: an explicit list of server routes decides which pages become static HTML at build time."
  - "Per-page SEO metadata via SeoService managing document title, meta description, Open Graph, Twitter cards, and canonical links."
  - "Accessibility-first layout with a single <main> landmark, skip link, semantic lists and sections, decorative icon handling, and Vitest coverage."
githubUrl: "https://github.com/EliaGiolli/portfolio-elia-angular"
demoUrl: "https://portfolio-elia-angular.vercel.app"
featured: true
order: 6
---
