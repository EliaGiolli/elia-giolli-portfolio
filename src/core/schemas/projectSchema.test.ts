import { describe, expect, it } from "vitest";
import { projectSchema } from "./projectSchema";

const validProject = {
	title: "NexCoin",
	description: "A crypto market dashboard on live CoinGecko data.",
	coreTech: "nextjs",
	technologies: ["Next.js", "Better Auth"],
	stack: ["Next.js 16", "React 19"],
	role: "Solo developer",
	year: 2026,
	summary: ["What it does."],
	highlights: ["One.", "Two.", "Three."],
	githubUrl: "https://github.com/EliaGiolli/dashboard-crypto-next",
	order: 1,
};

const parse = (overrides: Record<string, unknown>) => projectSchema.safeParse({ ...validProject, ...overrides });

describe("projectSchema", () => {
	it("accepts a project with only the required fields and fills the defaults", () => {
		const result = projectSchema.parse(validProject);
		expect(result).toMatchObject({ featured: false, inProgress: false, draft: false });
		expect(result.demoUrl).toBeUndefined();
		expect(result.lessons).toBeUndefined();
		expect(result.tagline).toBeUndefined();
	});

	it.each(["angular", "react", "nextjs", "astro"])("accepts %s as core technology", (coreTech) => {
		expect(parse({ coreTech }).success).toBe(true);
	});

	it.each(["vue", "nextdotjs", "Angular"])("rejects %s as core technology: it is not a filter id", (coreTech) => {
		expect(parse({ coreTech }).success).toBe(false);
	});

	it("keeps the card to 2–4 technology chips", () => {
		expect(parse({ technologies: ["Next.js"] }).success).toBe(false);
		expect(parse({ technologies: ["a", "b", "c", "d"] }).success).toBe(true);
		expect(parse({ technologies: ["a", "b", "c", "d", "e"] }).success).toBe(false);
	});

	it("asks for 3–5 highlights", () => {
		expect(parse({ highlights: ["One.", "Two."] }).success).toBe(false);
		expect(parse({ highlights: ["1", "2", "3", "4", "5"] }).success).toBe(true);
		expect(parse({ highlights: ["1", "2", "3", "4", "5", "6"] }).success).toBe(false);
	});

	it("asks for 1–3 summary paragraphs", () => {
		expect(parse({ summary: [] }).success).toBe(false);
		expect(parse({ summary: ["1", "2", "3", "4"] }).success).toBe(false);
	});

	it("keeps the description short enough for a meta description", () => {
		expect(parse({ description: "a".repeat(170) }).success).toBe(true);
		expect(parse({ description: "a".repeat(171) }).success).toBe(false);
	});

	it("rejects an empty tagline", () => {
		expect(parse({ tagline: "" }).success).toBe(false);
	});

	it("rejects empty strings in lists", () => {
		expect(parse({ stack: [""] }).success).toBe(false);
		expect(parse({ lessons: [""] }).success).toBe(false);
	});

	it("needs real URLs for the repo and the demo", () => {
		expect(parse({ githubUrl: "github.com/EliaGiolli" }).success).toBe(false);
		expect(parse({ demoUrl: "not a url" }).success).toBe(false);
		expect(parse({ demoUrl: "https://dashboard-crypto-next.vercel.app" }).success).toBe(true);
	});

	it("needs a positive whole number as order", () => {
		expect(parse({ order: 0 }).success).toBe(false);
		expect(parse({ order: 1.5 }).success).toBe(false);
	});

	it("rejects a project without a title or a repo", () => {
		expect(parse({ title: undefined }).success).toBe(false);
		expect(parse({ githubUrl: undefined }).success).toBe(false);
	});
});
