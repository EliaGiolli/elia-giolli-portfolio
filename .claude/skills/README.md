# Agent skills

Third-party skills for Claude Code, vendored so every contributor gets the same rules.
Each folder is an unmodified copy of the upstream skill at the commit below. Read a skill in full before
updating it: skills run with the agent's permissions.

| Skill | Source | Commit | License |
|---|---|---|---|
| `astro-dev` | [gigio1023/astro-dev-skill](https://github.com/gigio1023/astro-dev-skill) | `be297c3` | MIT |
| `vitest` | [antfu/skills](https://github.com/antfu/skills) | `4d26183` | MIT |
| `web-design-guidelines` | [vercel-labs/agent-skills](https://github.com/vercel-labs/agent-skills) | `5a37a63` | MIT |
| `playwright-best-practices` | [currents-dev/playwright-best-practices-skill](https://github.com/currents-dev/playwright-best-practices-skill) | `0b75b58` | MIT |

None of them ships executable scripts. `web-design-guidelines` reads a pinned snapshot of the rules and does
not fetch anything from the network.
