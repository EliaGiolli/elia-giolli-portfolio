---
title: "Shelfspot"
description: "An Angular library manager on the OpenLibrary API: search, book pages, favourites and loans, with Signals and RxJS working together."
coreTech: angular
technologies: ["Angular", "Signals", "RxJS", "Zod"]
stack: ["Angular", "TypeScript", "Tailwind CSS", "RxJS", "Zod", "Lucide", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "ShelfSpot searches OpenLibrary and gives each book its own page. The query and the page number live in the URL, so a search survives a refresh and can be shared."
  - "It is a deliberate study in zoneless Angular: Signals for local state, RxJS only where async streams genuinely need it. Favourites and loans are saved in the browser, behind a repository layer."
highlights:
  - "Signals and RxJS interoperate rather than compete: switchMap handles the search stream, toSignal hands the result to the templates."
  - "Zod schemas validate and narrow OpenLibrary responses at the boundary, so a third-party API change surfaces as a validation error rather than an undefined deep in a template."
  - "Explicit request states: loading, empty, not found and error, with a retry for failed searches and book pages."
  - "Injection tokens carry API configuration, keeping services decoupled from environment specifics and straightforward to test."
githubUrl: "https://github.com/EliaGiolli/Shelfspot---angular"
demoUrl: "https://shelfspot-angular.vercel.app"
featured: true
order: 2
---
