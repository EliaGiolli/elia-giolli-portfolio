import { describe, expect, it } from "vitest";
import { jsonLd, loadPage, pages, SITE } from "./utils/dist";

const byType = (route: string, type: string) => jsonLd(loadPage(route).document).find((schema) => schema["@type"] === type);

describe("JSON-LD", () => {
	it("is valid JSON on every page", () => {
		for (const page of pages) {
			expect(() => jsonLd(page.document), page.route).not.toThrow();
		}
	});

	it("never breaks out of its script tag", () => {
		for (const page of pages) {
			for (const script of page.document.querySelectorAll('script[type="application/ld+json"]')) {
				expect(script.textContent, page.route).not.toContain("</");
			}
		}
	});
});

describe("homepage Person", () => {
	const person = byType("/", "Person");

	it("describes Elia with the clean job title", () => {
		expect(person?.name).toBe("Elia Giolli");
		expect(person?.jobTitle).toBe("Technical SEO & Analytics specialist");
	});

	it("points to the site and an absolute photo", () => {
		expect(person?.url).toBe(`${SITE}/`);
		expect(person?.image).toMatch(new RegExp(`^${SITE}/_astro/.+\\.jpg$`));
	});

	it("links the LinkedIn and GitHub profiles", () => {
		expect(person?.sameAs).toEqual(["https://www.linkedin.com/in/eliagiolli/", "https://github.com/EliaGiolli"]);
	});
});

describe.each([
	["/case-studies/", ["Home", "Case studies"]],
	["/case-studies/audit-seo-tecnico-portfolio/", ["Home", "Case studies", "Audit SEO tecnico del mio portfolio"]],
	["/privacy/", ["Home", "Privacy e cookie"]],
])("BreadcrumbList on %s", (route, names) => {
	const breadcrumb = byType(route, "BreadcrumbList");
	const items = (breadcrumb?.itemListElement ?? []) as Array<Record<string, unknown>>;

	it("lists the trail in order", () => {
		expect(items.map((item) => item.name)).toEqual(names);
	});

	it("ends on the page itself, with absolute URLs", () => {
		expect(items.at(-1)?.item).toBe(`${SITE}${route}`);
		expect(items.every((item) => String(item.item).startsWith(`${SITE}/`))).toBe(true);
	});

	it("matches the visible breadcrumbs", () => {
		// The crumb name lives in the link (or in the current page span); the separator is decorative.
		const visible = [...loadPage(route).document.querySelectorAll('nav[aria-label="Percorso"] li')].map((li) =>
			li.querySelector("a, [aria-current]")?.textContent.trim(),
		);

		expect(visible).toEqual(names);
	});
});
