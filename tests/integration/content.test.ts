import { describe, expect, it } from "vitest";
import { loadPage, pages } from "./utils/dist";

const text = (element: Element | null | undefined) => element?.textContent.replace(/\s+/g, " ").trim() ?? "";

describe("homepage", () => {
	const { document } = loadPage("/");

	it("uses the name as the only h1, followed by the role and the positioning", () => {
		expect(text(document.querySelector("h1"))).toBe("Elia Giolli");
		expect(text(document.querySelector("header"))).toContain("Front-end Developer");
		expect(text(document.querySelector("header"))).toContain("I build accessible, well-tested interfaces with Angular, React and Next.js.");
		expect(text(document.querySelector("header"))).not.toMatch(/SEO|Analytics/);
	});

	it("renders the sections in index order", () => {
		const ids = [...document.querySelectorAll("main > section")].map((section) => section.id);

		expect(ids).toEqual(["about", "case-studies", "skills", "certificates", "contact"]);
	});

	it("numbers the index and points each entry at its section", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Indice"] a')];

		expect(entries.map((link) => link.getAttribute("href"))).toEqual(["#about", "#case-studies", "#skills", "#certificates", "#contact"]);
		expect(entries.map((link) => text(link.querySelector("span")))).toEqual(["01", "02", "03", "04", "05"]);
	});

	it("labels every section with an h2 named like its index entry", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Indice"] a')].map((link) => text(link.lastElementChild));
		const labels = [...document.querySelectorAll("main > section")].map((section) => text(document.getElementById(section.getAttribute("aria-labelledby") ?? "")));

		expect(labels).toEqual(entries);
	});

	it("shows the empty state while there is no case study, without a link to the list", () => {
		const section = document.getElementById("case-studies");

		expect(text(section)).toContain("Il primo case study è in lavorazione: lo pubblico appena ho i dati per raccontarlo.");
		expect(section?.querySelector('a[href="/case-studies/"]')).toBeNull();
	});

	it("lists only the Cisco certificates, each one linking to its proof", () => {
		const titles = [...document.querySelectorAll("#certificates h3")].map(text);

		expect(titles).toHaveLength(3);
		expect(titles.some((title) => /SEO|Marketing/.test(title))).toBe(false);
		for (const link of document.querySelectorAll("#certificates h3 a")) {
			expect(link.getAttribute("href")).toMatch(/^(https:\/\/|\/_astro\/.+\.webp$)/);
		}
	});

	it("keeps the contact form with its required fields", () => {
		for (const name of ["from_name", "reply_to", "subject", "message"]) {
			expect(document.querySelector(`#contact-form [name="${name}"]`)?.hasAttribute("required"), name).toBe(true);
		}
	});
});

describe("analytics and GDPR", () => {
	it("renders the consent banner with the GA4 measurement ID in production", () => {
		const banner = loadPage("/").document.querySelector('[role="dialog"][aria-labelledby="cookie-consent-title"]');

		expect(banner?.getAttribute("x-data")).toBe('cookieConsent("G-P6B0WQEQ3H")');
	});

	it("never ships gtag.js in the static HTML: Google loads only after consent", () => {
		for (const page of pages) {
			expect(page.html, page.route).not.toContain("googletagmanager.com");
		}
	});

	it("offers a way to change the choice and a privacy page", () => {
		const { document } = loadPage("/");
		const footer = document.querySelector("footer");

		expect(text(footer?.querySelector("button"))).toBe("Preferenze cookie");
		expect(footer?.querySelector('a[href="/privacy"]')).not.toBeNull();
	});
});

describe("case studies page", () => {
	it("shows the empty state while there is no case study", () => {
		expect(text(loadPage("/case-studies/").document.querySelector("main"))).toContain("Il primo case study è in lavorazione: lo pubblico appena ho i dati per raccontarlo.");
	});
});

describe("CV", () => {
	it("uses the shared tagline and lists the Semrush and HubSpot certifications", () => {
		const page = text(loadPage("/cv/").document.body);

		expect(page).toContain("Front-end Developer (Angular, React, Next.js)");
		expect(page).toContain("Digital Marketing Certified");
		expect(page).toContain("SEO Crash Course with Brian Dean");
	});
});
