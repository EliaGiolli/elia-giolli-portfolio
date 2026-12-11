---
title: "Shelfspot"
description: "An Angular library manager that searches OpenLibrary and shows results in a bento grid, with Signals and RxJS working together."
coreTech: angular
technologies: ["Angular", "Signals", "RxJS", "Zod"]
stack: ["Angular", "TypeScript", "Tailwind CSS", "RxJS", "Zod", "Lucide", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "ShelfSpot searches OpenLibrary and presents books in a bento-grid layout, with details opening in a modal that is deep-linkable through URL parameters."
  - "It is a deliberate study in zoneless-ready Angular: Signals for fine-grained reactivity, RxJS only where async streams genuinely need it. Still under active development: loans, favourites and a signal-driven contact form are in progress."
highlights:
  - "Signals and RxJS interoperate rather than compete: `switchMap` handles the search stream, `toSignal` hands the result to the templates."
  - "Zod schemas validate and narrow OpenLibrary responses at the boundary, so a third-party API change surfaces as a validation error rather than an undefined deep in a template."
  - "Book details use the native `<dialog>` element with focus trapping: a real modal, without a modal library."
  - "Injection tokens carry API configuration, keeping services decoupled from environment specifics and straightforward to test."
githubUrl: "https://github.com/EliaGiolli/Shelfspot---angular"
demoUrl: "https://shelfspot-angular.vercel.app"
featured: true
order: 2
---
