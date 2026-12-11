// Technologies a project can be filed under: the ids of the project filter (`?tech=angular,react`)
// and of the Stack card links, in the order of the filter buttons.
export const CORE_TECHS = ["angular", "react", "nextjs", "astro"] as const

export type CoreTech = (typeof CORE_TECHS)[number]
