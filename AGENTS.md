## Development
Before using an Astro or Alpine.js API you are not sure about, check its current docs (the `astro-dev` skill, ctx7, or the pages below):
- ASTRO DOCS: https://docs.astro.build/en/getting-started/
- ALPINE.JS DOCS: https://alpinejs.dev/start-here

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
- [Actions (forms and server-side validation)](https://docs.astro.build/en/guides/actions/)
- [On-demand rendering and adapters](https://docs.astro.build/en/guides/on-demand-rendering/)

# UI and styling
Always prefer Alpine.js over vanilla JavaScript for browser interactivity.

Create small components that follow the SoC and DRY principle (Separation of Concerns, Do not repeat yourself)

Separate the UI from the logic: when you can, outsource business logic inside `src/shared/helpers/` (grouped by topic), or inside the feature folder when only one feature uses it

## Design system
Always check @docs/UI-rebrand/design-system/DESIGN-SYSTEM.md before styling components: it is the source of truth for tone, colors, typography, layout, tokens and components.
The folder is local reference material (git-ignored): the tokens used by the site live in `src/styles/global.css` (`@theme` block), so use the Tailwind utilities they generate (`bg-bg`, `bg-surface`, `text-text-body`, `text-accent`, `rounded-card`, `shadow-card`, ...) instead of hard-coded colors.

For the layout of a page or a component, look at the boards in `docs/UI-rebrand/design-canvas/` (start from its `README.md`). For any text on the site (hero, About, projects, experience, contact), use `docs/MARKETING-POSITIONING.md`: don't write copy from scratch and never invent data. Both are local and git-ignored, like the design system.

Never write custom CSS classes in `src/styles/global.css`. Tailwind v4 is configured in CSS (there is no `tailwind.config.js`): tokens go in `@theme`, plugins in `@plugin`, new variants in `@custom-variant`, element defaults in `@layer base`. Everything else is utilities in the components; long-form Markdown uses the Typography plugin through `src/shared/components/layout/Prose.astro`.

## Typography
- font-sans - Figtree (all text)
- font-mono - DM Mono, only for what the design system lists: dates, index numbers, metric values, the stack line, the language switcher and the code window

## Checks
CI (`.github/workflows/ci.yml`) runs on every PR: `npm run lint`, `npm run typecheck`, `npm run test:unit`, `npm run test:integration`, `npm run test:e2e`.
Run `npm run check` (lint + typecheck + unit tests) before every commit. The tsconfig is `astro/tsconfigs/strictest`: no `any`, no non-null assertions (`!`), no `@ts-expect-error` without a reason.

## Agent skills
`.claude/skills/` holds vendored third-party skills (sources and commits in `.claude/skills/README.md`): `astro-dev`, `vitest`, `playwright-best-practices`, `web-design-guidelines`. Use `web-design-guidelines` to review each finished section; where its rules disagree with the design system, the design system wins.
