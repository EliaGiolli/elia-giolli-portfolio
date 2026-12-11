// Technologies a project can be filed under: the ids of the project filter (`?tech=angular,react`)
// and of the Stack card links, in the order of the filter buttons.
export const CORE_TECHS = ["angular", "react", "nextjs", "astro"] as const

export type CoreTech = (typeof CORE_TECHS)[number]

// Names of the filter buttons and of the "no project" message. Technology names stay in English
// in every language, so they live here and not in the dictionary.
export const CORE_TECH_LABELS = {
	angular: "Angular",
	react: "React",
	nextjs: "Next.js",
	astro: "Astro",
} as const satisfies Record<CoreTech, string>

