---
title: "Zenith Dashboard"
description: "A server-monitoring dashboard with live status cards, search and analytics, and HTTP interceptors standing in for a backend."
coreTech: angular
technologies: ["Angular", "TypeScript", "HTTP interceptors"]
stack: ["Angular", "TypeScript", "CSS", "Zod", "Express", "Jasmine"]
role: "Solo developer"
year: 2026
summary:
  - "Zenith monitors a server fleet: cards showing CPU and memory per node with online, offline and maintenance states, searchable by name, plus an analytics view and a validated form for registering new nodes."
  - "There is no backend, and that is deliberate: an HTTP interceptor supplies mock responses, so the app is built against the HttpClient it would really use rather than around a fake service."
highlights:
  - "Two interceptors carry the infrastructure: one mocks the API, the other centralises error handling, leaving components free of both concerns."
  - "Custom directives for the parts that are easy to get wrong: a modal a11y directive for native `<dialog>` elements, and a status-badge directive for server state."
  - "Zod validates server payloads at runtime, so mock and real data are held to the same contract."
  - "Light and dark themes built on CSS custom properties with contrast checked in both, and form errors announced through `role=\"alert\"` and `aria-live`."
githubUrl: "https://github.com/EliaGiolli/zenith-dashboard-angular"
demoUrl: "https://zenith-dashboard-angular.vercel.app"
featured: true
order: 4
---
