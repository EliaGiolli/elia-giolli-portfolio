import { describe, expect, it } from "vitest";
import { caseStudySchema } from "./caseStudySchema";

const validCaseStudy = {
	title: "Real 404s with Angular SSR",
	description: "How the Angular portfolio answers a missing page with a real 404 status.",
	pubDate: new Date("2026-12-11"),
	tags: ["Angular", "SSR"],
	challenge: "The challenge.",
	approach: "The approach.",
	result: "The result.",
};

const parse = (overrides: Record<string, unknown>) => caseStudySchema.safeParse({ ...validCaseStudy, ...overrides });

describe("caseStudySchema", () => {
	it("accepts a case study with only the required fields and fills the defaults", () => {
		const result = caseStudySchema.parse(validCaseStudy);
		expect(result.metrics).toEqual([]);
		expect(result.draft).toBe(false);
	});

	it("keeps the description short enough for a meta description", () => {
		expect(parse({ description: "a".repeat(170) }).success).toBe(true);
		expect(parse({ description: "a".repeat(171) }).success).toBe(false);
	});

	it("needs a date, not a string, as publication date", () => {
		expect(parse({ pubDate: "2026-12-11" }).success).toBe(false);
	});

	it("accepts a metric without a value: it waits for real data", () => {
		expect(parse({ metrics: [{ label: "LCP" }] }).success).toBe(true);
	});

	it("rejects a metric without a label", () => {
		expect(parse({ metrics: [{ label: "", value: "1.2 s" }] }).success).toBe(false);
	});

	it("shows at most six metrics", () => {
		const metrics = Array.from({ length: 7 }, (_, index) => ({ label: `Metric ${index}` }));
		expect(parse({ metrics }).success).toBe(false);
	});

	it("needs real URLs for the repo and the live page", () => {
		expect(parse({ githubUrl: "not a url" }).success).toBe(false);
		expect(parse({ liveUrl: "https://colles-taciti.vercel.app" }).success).toBe(true);
	});
});
