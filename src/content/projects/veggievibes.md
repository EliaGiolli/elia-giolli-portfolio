---
title: "VeggieVibes"
description: "A recipe finder over the Spoonacular API with debounced, cancellable search and accessible loading and error states."
coreTech: react
technologies: ["React 19", "TypeScript", "CVA"]
stack: ["React 19", "TypeScript", "Tailwind CSS", "Vite", "React Router", "Axios", "Vercel"]
role: "Solo developer"
year: 2026
summary:
  - "VeggieVibes searches thousands of vegetarian and vegan recipes from the Spoonacular API and shows them as image-first cards, each opening to a full ingredient list and cooking time."
  - "Most of the work went into the search box. Typing fires network requests, and doing that naively means wasted calls and results arriving out of order."
highlights:
  - "Search is debounced by 400 ms, and an `AbortController` cancels any in-flight request when a new one starts, which is what stops a slow earlier response from overwriting a newer one."
  - "Shared components follow a shadcn-style pattern: class-variance-authority for variants, a `cn()` helper for overrides, and native attributes spread through rather than swallowed."
  - "Typed API contracts end to end, so a response shape change surfaces at compile time instead of in the UI."
  - "Loading and error regions use `aria-live` with `role=\"status\"` and `role=\"alert\"`, and the layout ships a skip link and ARIA landmarks."
githubUrl: "https://github.com/EliaGiolli/VeggieVibes-react"
demoUrl: "https://veggie-vibes-react.vercel.app"
featured: true
order: 5
---
