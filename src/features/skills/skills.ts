export interface SkillGroup {
	title: string;
	items: readonly string[];
}

// Front-end groups first, stack in the order used everywhere (Angular · React · Next.js · TypeScript).
// SEO is a quality of the work, not a role: it sits with accessibility and performance, last. No analytics.
// Names come from the marketing note and from what this repo and the projects really use.
export const skillGroups: readonly SkillGroup[] = [
	{ title: "Front-end stack", items: ["Angular", "React", "Next.js", "TypeScript"] },
	{ title: "Web platform", items: ["HTML", "CSS", "Tailwind CSS", "Astro"] },
	{ title: "State and data", items: ["RxJS", "Signals", "NgRx Signal Store", "Zod"] },
	{ title: "Testing", items: ["Unit, integration and end-to-end tests", "Vitest", "Playwright", "CI on every pull request"] },
	{ title: "Quality built in", items: ["Accessibility (WCAG)", "Semantic HTML", "Core Web Vitals", "Technical SEO"] },
];
