---
title: "Performonitoring — Dashboard"
description: "Real-time Windows performance dashboard in React and TypeScript: live CPU, RAM, disk and network charts. No live demo: it monitors the PC it runs on."
coreTech: react
technologies: ["React", "TypeScript", "Vite", "Tailwind CSS"]
stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "TanStack Query", "Zustand", "Recharts", "Radix UI", "shadcn/ui", "Socket.IO", "Zod", "Playwright"]
role: "Solo developer"
year: 2026
summary:
  - "The dashboard half of Performonitoring: CPU, RAM, disk and network charts that prefill from the API's stored history and then move with every live tick, a process table with a Kill button, one-click fix actions and a filterable activity log."
  - "It shares a TypeScript monorepo with its API, so it validates incoming Socket.IO events with the same Zod schemas the server uses to validate requests."
  - "It runs locally on Windows, so there is no hosted demo."
highlights:
  - "Recharts graphs fed over `socket.io-client`, with every live event checked against the shared Zod schemas before it reaches state."
  - "TanStack Query for server data, Zustand for client state and TanStack Table for the process list and the log."
  - "Accessible by design: keyboard-only use, a screen-reader summary and a table view for every chart, and 44px touch targets, checked with axe in unit tests and in a real browser through Playwright."
  - "Destructive actions go through a confirm dialog, results and threshold alerts arrive as toasts, and the interface is built on shadcn/ui and Radix with dark and light themes."
githubUrl: "https://github.com/EliaGiolli/Performonitoring/tree/main/frontend"
order: 8
---
