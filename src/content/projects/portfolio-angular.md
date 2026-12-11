---
title: "Portfolio v1 — Angular 21"
description: "My first portfolio: Signals, Zod validation and Express SSR with hybrid prerendering and real 404 responses."
coreTech: angular
technologies: ["Angular 21", "SSR", "Zod"]
stack: ["Angular 21", "TypeScript", "CSS", "Zod", "Express 5", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "Personal portfolio built with Angular 21 standalone components, Signals and computed() state (with no RxJS for application state), and Zod 4 runtime validation."
  - "Uses hybrid rendering with @angular/ssr and Express 5: static routes are prerendered at build time, while dynamic project detail and 404 routes render per request with real HTTP 404 responses."
highlights:
  - "Single-direction state architecture: Zod validates the project catalogue at startup and feeds Signal-based computed views in ProjectService."
  - "Hybrid SSR with Express 5: static routes prerendered, dynamic :id and wildcard routes rendered per request, flagging real 404s through REQUEST_CONTEXT."
  - "Per-page SEO metadata via SeoService managing document title, meta description, Open Graph, Twitter cards, and canonical links."
  - "Accessibility-first layout with a single <main> landmark, skip link, semantic lists and sections, decorative icon handling, and Vitest coverage."
githubUrl: "https://github.com/EliaGiolli/portfolio-elia-angular"
demoUrl: "https://portfolio-elia-angular.vercel.app"
featured: true
order: 6
---
