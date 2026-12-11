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

		expect(ids).toEqual(["about", "projects", "case-studies", "skills", "certificates", "contact"]);
	});

	it("numbers the index and points each entry at its section", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Index"] a')];

		expect(entries.map((link) => link.getAttribute("href"))).toEqual(["#about", "#projects", "#case-studies", "#skills", "#certificates", "#contact"]);
		expect(entries.map((link) => text(link.querySelector("span")))).toEqual(["01", "02", "03", "04", "05", "06"]);
	});

	it("labels every section with an h2 named like its index entry", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Index"] a')].map((link) => text(link.lastElementChild));
		const labels = [...document.querySelectorAll("main > section")].map((section) => text(document.getElementById(section.getAttribute("aria-labelledby") ?? "")));

		expect(labels).toEqual(entries);
	});

	it("lists the six featured projects, NexCoin first", () => {
		const titles = [...document.querySelectorAll("#projects h3")].map(text);

		expect(titles).toEqual(["NexCoin", "Shelfspot", "ClockWise", "Zenith Dashboard", "VeggieVibes", "Portfolio v1 — Angular 21"]);
	});

	it("gives each project card its year, status and technology chips", () => {
		const card = document.querySelector("#projects h3")?.closest("li");
		const chips = [...(card?.querySelectorAll("ul li") ?? [])].map(text);

		expect(text(card?.querySelector("p"))).toBe("2026 Live demo");
		expect(chips).toEqual(["Next.js", "Better Auth", "PostgreSQL", "Playwright"]);
	});

	it("ends the projects section with a link to all nine", () => {
		const link = document.querySelector('#projects a[href="/projects/"]');

		expect(text(link)).toMatch(/^View all 9 projects/);
	});

	it("shows the empty state while there is no case study, without a link to the list", () => {
		const section = document.getElementById("case-studies");

		expect(text(section)).toContain("The first case study is in progress: I'll publish it as soon as I have the data to tell it.");
		expect(section?.querySelector('a[href="/case-studies/"]')).toBeNull();
	});

	it("opens the skills with the front-end stack and keeps SEO as a quality, with no analytics", () => {
		const section = document.getElementById("skills");
		const titles = [...(section?.querySelectorAll("h3") ?? [])].map(text);

		expect(titles[0]).toBe("Front-end stack");
		expect(titles.at(-1)).toBe("Quality built in");
		expect(text(section)).toContain("Angular · React · Next.js · TypeScript");
		expect(text(section)).not.toMatch(/analytics|Google|Cisco/i);
	});

	it("lists only the Cisco certificates, each one linking to its proof", () => {
		const titles = [...document.querySelectorAll("#certificates h3")].map(text);

		expect(titles).toHaveLength(3);
		expect(titles.some((title) => /SEO|Marketing/.test(title))).toBe(false);
		for (const link of document.querySelectorAll("#certificates h3 a")) {
			expect(link.getAttribute("href")).toMatch(/^(https:\/\/|\/_astro\/.+\.webp$)/);
		}
	});

	it("looks for front-end roles in the contact section, with no SEO left", () => {
		const intro = text(document.querySelector("#contact p"));

		expect(intro).toContain("I'm looking for front-end developer roles (Angular, React or Next.js)");
		expect(intro).not.toMatch(/SEO|analyst/i);
	});

	it("hands the form status texts to the client script from the dictionary", () => {
		const messages = JSON.parse(document.querySelector<HTMLElement>("#contact-form")?.dataset.messages ?? "{}") as Record<string, string>;

		expect(messages.success).toBe("Thanks, I'll get back to you within 48 hours. In the meantime, let's connect on LinkedIn.");
		expect(messages.error).toBe("Something went wrong. Please write me at eliagiolli22@gmail.com or on LinkedIn.");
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

		expect(text(footer?.querySelector("button"))).toBe("Cookie preferences");
		expect(footer?.querySelector('a[href="/privacy"]')).not.toBeNull();
	});
});

describe("case studies page", () => {
	it("shows the empty state while there is no case study", () => {
		expect(text(loadPage("/case-studies/").document.querySelector("main"))).toContain("The first case study is in progress: I'll publish it as soon as I have the data to tell it.");
	});
});

describe("old SEO positioning", () => {
	// /cv keeps its SEO content until phase 4 rewrites it; SEO stays only as a quality ("Technical SEO").
	const rewritten = pages.filter((page) => page.route !== "/cv/");
	const oldWording = /SEO specialist|analytics specialist|web analyst|Semrush|HubSpot|marketing/i;

	it.each(rewritten.map((page) => [page.route, page] as const))("is gone from %s, head included", (_route, { document }) => {
		const description = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";

		expect(`${document.title} ${description} ${text(document.body)}`).not.toMatch(oldWording);
	});
});

describe("CV", () => {
	it("uses the shared tagline", () => {
		expect(text(loadPage("/cv/").document.body)).toContain("Front-end Developer (Angular, React, Next.js)");
	});
});

describe("projects page", () => {
	const { document } = loadPage("/projects/");
	const cards = [...document.querySelectorAll("main h2")].map((heading) => heading.closest("li"));
	const status = (title: string) => text(cards.find((card) => text(card?.querySelector("h2")) === title)?.querySelector("p"));

	it("lists all nine projects in order, NexCoin first and JobTracker last", () => {
		expect(cards.map((card) => text(card?.querySelector("h2")))).toEqual([
			"NexCoin",
			"Shelfspot",
			"ClockWise",
			"Zenith Dashboard",
			"VeggieVibes",
			"Portfolio v1 — Angular 21",
			"Colles Taciti",
			"Performonitoring — Dashboard",
			"JobTracker",
		]);
	});

	it("tells a project without a demo and one in progress apart from the live ones", () => {
		expect(status("NexCoin")).toBe("2026 Live demo");
		expect(status("Performonitoring — Dashboard")).toBe("2026 Code only");
		expect(status("JobTracker")).toBe("2026 In progress");
	});
});
