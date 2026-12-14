import { describe, expect, it } from "vitest";
import { existsInDist, jsonLd, loadPage, pages, SITE } from "./utils/dist";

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
		expect(person?.jobTitle).toBe("Front-end Developer");
	});

	it("points to the site", () => {
		expect(person?.url).toBe(`${SITE}/`);
	});

	it("lists the front-end skills, stack first", () => {
		expect(person?.knowsAbout).toEqual(["Angular", "React", "Next.js", "TypeScript", "Accessibility", "Testing"]);
	});

	it("links the LinkedIn and GitHub profiles", () => {
		expect(person?.sameAs).toEqual(["https://www.linkedin.com/in/eliagiolli/", "https://github.com/EliaGiolli"]);
	});
});

describe("project SoftwareSourceCode", () => {
	const nexcoin = byType("/projects/nexcoin/", "SoftwareSourceCode");

	it("describes the project, its page, its code and its author", () => {
		expect(nexcoin).toMatchObject({
			name: "NexCoin",
			url: `${SITE}/projects/nexcoin/`,
			codeRepository: "https://github.com/EliaGiolli/dashboard-crypto-next",
			dateCreated: "2026",
			author: { "@type": "Person", name: "Elia Giolli", url: `${SITE}/` },
		});
		expect(nexcoin?.keywords).toContain("Next.js 16");
	});

	it("links the live demo as a WebApplication", () => {
		expect(nexcoin?.targetProduct).toEqual({ "@type": "WebApplication", name: "NexCoin", url: "https://dashboard-crypto-next.vercel.app" });
	});

	it("points to a screenshot that is in the build", () => {
		const image = String(nexcoin?.image);

		expect(image.startsWith(`${SITE}/`)).toBe(true);
		expect(existsInDist(image.slice(SITE.length + 1))).toBe(true);
	});

	it("has no demo for a project without one, and marks work in progress", () => {
		expect(byType("/projects/performonitoring-dashboard/", "SoftwareSourceCode")).not.toHaveProperty("targetProduct");
		expect(byType("/projects/jobtracker/", "SoftwareSourceCode")?.creativeWorkStatus).toBe("In progress");
	});

	it("is on every project page", () => {
		const projectPages = pages.filter((page) => /^\/projects\/.+\/$/.test(page.route));

		expect(projectPages).toHaveLength(9);
		for (const page of projectPages) {
			expect(jsonLd(page.document).some((schema) => schema["@type"] === "SoftwareSourceCode"), page.route).toBe(true);
		}
	});
});

describe.each([
	["/projects/", ["Home", "Projects"]],
	["/projects/nexcoin/", ["Home", "Projects", "NexCoin"]],
	["/case-studies/", ["Home", "Case studies"]],
	["/case-studies/from-emailjs-to-astro-actions/", ["Home", "Case studies", "From EmailJS to Astro Actions"]],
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
		const visible = [...loadPage(route).document.querySelectorAll('nav[aria-label="Breadcrumb"] li')].map((li) =>
			li.querySelector("a, [aria-current]")?.textContent.trim(),
		);

		expect(visible).toEqual(names);
	});
});
