import { describe, expect, it } from "vitest";
import { loadPage, pages } from "./utils/dist";

const text = (element: Element | null | undefined) => element?.textContent.replace(/\s+/g, " ").trim() ?? "";

describe("homepage", () => {
	const { document } = loadPage("/");

	it("uses the name as the only h1, followed by the role and the positioning", () => {
		expect(text(document.querySelector("h1"))).toBe("Elia Giolli");
		expect(text(document.querySelector("header"))).toContain("Technical SEO & Analytics specialist");
		expect(text(document.querySelector("header"))).toContain("Da front-end developer a SEO");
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

	it("links the case study", () => {
		const hrefs = [...document.querySelectorAll("a")].map((link) => link.getAttribute("href"));

		expect(hrefs).toContain("/case-studies/audit-seo-tecnico-portfolio/");
	});

	it("shows the case study metrics as placeholders until real data exists", () => {
		const tiles = [...document.querySelectorAll("#case-studies [data-metric-filled]")];

		expect(tiles.map((tile) => text(tile.querySelector("dt")))).toEqual(["Impressioni", "Pagine indicizzate", "LCP mobile"]);
		for (const tile of tiles) {
			expect(text(tile.querySelector("dd"))).toBe("[in arrivo]");
			expect(tile.getAttribute("data-metric-filled")).toBe("false");
		}
	});

	it("dates the cards in short Italian format with a machine-readable datetime", () => {
		const date = document.querySelector('#case-studies time[datetime="2026-10-06"]');

		expect(text(date)).toBe("6 ott 2026");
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

describe("case study", () => {
	const { document } = loadPage("/case-studies/audit-seo-tecnico-portfolio/");

	it("shows the challenge, approach and result steps", () => {
		const steps = document.querySelector('[aria-label="Il case study in tre passaggi"]');

		expect([...(steps?.querySelectorAll("h2") ?? [])].map(text)).toEqual(["Sfida", "Approccio", "Risultato"]);
		expect([...(steps?.querySelectorAll("li > p:first-child") ?? [])].map(text)).toEqual(["01", "02", "03"]);
	});

	it("renders the full Markdown write-up", () => {
		expect(text(document.querySelector(".prose"))).toContain("Perché partire dal mio sito");
	});
});

describe("CV", () => {
	it("uses the shared tagline and lists the Semrush and HubSpot certifications", () => {
		const page = text(loadPage("/cv/").document.body);

		expect(page).toContain("Da front-end developer a Technical SEO & Analytics specialist");
		expect(page).toContain("Digital Marketing Certified");
		expect(page).toContain("SEO Crash Course with Brian Dean");
	});
});
