import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { ContactTexts } from "../../src/shared/lib/alpine";
import { existsInDist, loadPage, pages, readDist } from "./utils/dist";

const text = (element: Element | null | undefined) => element?.textContent.replace(/\s+/g, " ").trim() ?? "";
// A card title without the decorative arrow of its link.
const title = (element: Element | null | undefined) => text(element).replace(/\s*[→↗]$/, "");

describe("homepage", () => {
	const { document } = loadPage("/");

	it("uses the name as the only h1, followed by the role and the positioning", () => {
		expect(text(document.querySelector("h1"))).toBe("Elia Giolli");
		expect(text(document.querySelector("header"))).toContain("Front-end Developer");
		expect(text(document.querySelector("header"))).toContain("I build accessible, well-tested interfaces with Angular, React and Next.js.");
		expect(text(document.querySelector("header"))).not.toMatch(/SEO|Analytics/);
	});

	it("shows the stack line and the two buttons, only Download CV filled", () => {
		const header = document.querySelector("header");
		const buttons = [...(header?.querySelectorAll('a[class*="rounded-pill"]') ?? [])];

		expect(text(header)).toContain("Angular · React · Next.js · TypeScript");
		expect(buttons.map(text)).toEqual(["Download CV PDF", "See projects →"]);
		expect(buttons.map((button) => button.classList.contains("bg-accent"))).toEqual([true, false]);
		expect(buttons[1]?.getAttribute("href")).toBe("#projects");
	});

	it("opens the content with the real code of the projects schema, linked line by line on GitHub", () => {
		const section = document.querySelector("main > section");
		const rows = [...(section?.querySelectorAll("pre .line") ?? [])];
		const numbers = rows.map((row) => row.firstElementChild?.textContent);
		const code = rows.map((row) => row.textContent.slice(row.firstElementChild?.textContent.length)).join("\n");
		const sourceFile = readFileSync("src/core/schemas/projectSchema.ts", "utf8").replaceAll("\r\n", "\n");

		expect(text(section?.querySelector("h2"))).toBe("The code behind this page");
		expect(text(section?.querySelector("figcaption"))).toBe("src/core/schemas/projectSchema.ts");
		expect(code).toMatch(/^export const projectSchema/);
		expect(sourceFile).toContain(code);
		expect(rows.length).toBeGreaterThanOrEqual(10);
		expect(rows.length).toBeLessThanOrEqual(15);
		expect(rows.filter((row) => row.classList.contains("bg-surface-2"))).toHaveLength(3);
		expect(section?.querySelector("a")?.getAttribute("href")).toBe(
			`https://github.com/EliaGiolli/elia-giolli-portfolio/blob/main/src/core/schemas/projectSchema.ts#L${numbers[0] ?? ""}-L${numbers.at(-1) ?? ""}`,
		);
	});

	it("renders the sections in index order", () => {
		const ids = [...document.querySelectorAll("main > section[id]")].map((section) => section.id);

		expect(ids).toEqual(["about", "projects", "experience", "case-studies", "certifications", "contact"]);
	});

	it("numbers the index and points each entry at its section", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Index"] a')];

		expect(entries.map((link) => link.getAttribute("href"))).toEqual(["#about", "#projects", "#experience", "#case-studies", "#certifications", "#contact"]);
		expect(entries.map((link) => text(link.querySelector("span")))).toEqual(["01", "02", "03", "04", "05", "06"]);
	});

	it("labels every section with a visible h2, after the same number as its index entry", () => {
		const entries = [...document.querySelectorAll('nav[aria-label="Index"] a')].map((link) => text(link.querySelector("span")));
		const headings = [...document.querySelectorAll("main > section[id]")].map((section) => document.getElementById(section.getAttribute("aria-labelledby") ?? ""));
		const numbers = headings.map((heading) => heading?.previousElementSibling);

		expect(headings.map((heading) => heading?.tagName)).toEqual(Array(6).fill("H2"));
		expect(headings.map(text)).toEqual(["About", "Projects", "Experience", "Case studies", "Certifications", "Let's connect"]);
		expect(headings.some((heading) => heading?.className.includes("sr-only"))).toBe(false);
		expect(numbers.map(text)).toEqual(entries);
		expect(numbers.every((number) => number?.getAttribute("aria-hidden") === "true")).toBe(true);
	});

	it("lists the six featured projects, NexCoin first", () => {
		const titles = [...document.querySelectorAll("#projects h3")].map(title);

		expect(titles).toEqual(["NexCoin", "Shelfspot", "ClockWise", "Zenith Dashboard", "VeggieVibes", "Portfolio v1 — Angular 21"]);
	});

	it("gives each project card its year, status and technology chips", () => {
		const card = document.querySelector("#projects h3")?.closest("li");
		const chips = [...(card?.querySelectorAll("ul li") ?? [])].map(text);

		expect(text(card?.querySelector("p"))).toBe("2026 Live demo");
		expect(chips).toEqual(["Next.js", "Better Auth", "PostgreSQL", "Playwright"]);
		expect(card?.querySelector("h3 a")?.getAttribute("href")).toBe("/projects/nexcoin/");
	});

	it("offers the technology filter, All selected, hidden until Alpine runs", () => {
		const group = document.querySelector('#projects [role="group"][aria-label="Filter projects by technology"]');
		const buttons = [...(group?.querySelectorAll("button") ?? [])];

		expect(group?.hasAttribute("x-cloak")).toBe(true);
		expect(buttons.map(text)).toEqual(["All", "Angular", "React", "Next.js", "Astro"]);
		expect(buttons.map((button) => button.getAttribute("aria-pressed"))).toEqual(["true", "false", "false", "false", "false"]);
	});

	it("ends the projects section with a link to all nine", () => {
		const link = document.querySelector('#projects a[href="/projects/"]');

		expect(text(link)).toMatch(/^View all 9 projects/);
	});

	it("lists the jobs newest first, each with its period and results", () => {
		const cards = [...document.querySelectorAll("#experience h3")].map((heading) => heading.closest("li"));

		expect(cards.map((card) => text(card?.querySelector("h3")))).toEqual(["IT Help Desk Agent · Var Group, Empoli", "Ground Steward · Aviapartner, Pisa airport"]);
		expect(cards.map((card) => text(card?.querySelector("p")))).toEqual(["Dec 2025", "2022 · 2024"]);
		expect(cards.map((card) => card?.querySelectorAll("ul li").length)).toEqual([3, 2]);
	});

	it("shows the case study and links to the full list", () => {
		const section = document.getElementById("case-studies");

		expect([...(section?.querySelectorAll("h3") ?? [])].map(text)).toEqual(["From EmailJS to Astro Actions ↗"]);
		expect(section?.querySelector('h3 a[href="/case-studies/from-emailjs-to-astro-actions/"]')).not.toBeNull();
		expect(section?.querySelector('a[href="/case-studies/"]')).not.toBeNull();
	});

	it("opens the About grid with the Who I am card, labelled by its h3", () => {
		const card = document.querySelector("#about article");
		const heading = card?.querySelector("h3");

		expect(text(heading)).toBe("Who I am");
		expect(card?.getAttribute("aria-labelledby")).toBe(heading?.id);
		expect(text(card)).toContain("My most complete projects are NexCoin, a Next.js app");
		expect([...(card?.querySelectorAll("strong") ?? [])].map(text)).toContain("Angular, React and Next.js");
	});

	it("shows the stack with a decorative logo next to each name, linking only the filterable technologies", () => {
		const items = [...document.querySelectorAll("#about article[aria-labelledby='about-stack'] li")];
		const links = items.map((item) => item.querySelector("a"));

		expect(items.map(text)).toEqual(["HTML", "CSS", "TypeScript", "Angular", "React", "Next.js"]);
		expect(links.map((link) => link?.getAttribute("href"))).toEqual([undefined, undefined, undefined, "/?tech=angular#projects", "/?tech=react#projects", "/?tech=nextjs#projects"]);
		expect(links.at(-1)?.getAttribute("aria-label")).toBe("Next.js: see the projects");
		expect(items.every((item) => item.querySelector("span")?.getAttribute("translate") === "no")).toBe(true);
		expect(items.every((item) => item.querySelector("svg")?.getAttribute("aria-hidden") === "true")).toBe(true);
	});

	it("lists the quality keywords as plain text, with SEO among them", () => {
		const card = document.querySelector("#about article[aria-labelledby='about-quality']");

		expect(text(card?.querySelector("h3"))).toBe("Quality built in");
		expect([...(card?.querySelectorAll("li") ?? [])].map(text)).toEqual(["Accessibility (WCAG)", "Semantic HTML", "Core Web Vitals", "Technical SEO", "Testing"]);
		expect(card?.querySelector("a, button")).toBeNull();
	});

	it("tells how I work with the AI agent, then five numbered principles", () => {
		const card = document.querySelector("#about article[aria-labelledby='about-how']");
		const principles = [...(card?.querySelectorAll("ol li") ?? [])];

		expect(text(card?.querySelector("h3"))).toBe("How I work");
		expect(text(card)).toContain("it stops after every commit so I can read the code before anything moves on.");
		expect(principles.map((principle) => text(principle.firstElementChild))).toEqual(["01", "02", "03", "04", "05"]);
		expect(principles.map((principle) => text(principle.querySelector("strong")))).toEqual([
			"Accessible from the first line:",
			"Fast and findable:",
			"Data checked at the edges:",
			"Tested where it breaks:",
			"Reviewed before it ships:",
		]);
	});

	it("closes the About grid with LinkedIn and Email as outline buttons", () => {
		const cards = [...document.querySelectorAll("#about article")];
		const buttons = [...(cards.at(-1)?.querySelectorAll("a") ?? [])];

		expect(cards.map((card) => text(card.querySelector("h3")))).toEqual(["Who I am", "Stack", "Quality built in", "How I work", "Let's talk"]);
		expect(text(cards.at(-1))).toContain("Available now, anywhere in Italy or the EU.");
		expect(buttons.map((button) => button.getAttribute("href"))).toEqual(["https://www.linkedin.com/in/eliagiolli/", "mailto:eliagiolli22@gmail.com"]);
		expect(buttons.some((button) => button.classList.contains("bg-accent"))).toBe(false);
	});

	it("presents no SEO or analytics role in About", () => {
		expect(text(document.querySelector("#about"))).not.toMatch(/analytics|Google|SEO specialist/i);
	});

	it("lists the certificates in order, each one with its proof and the project built with it", () => {
		const cards = [...document.querySelectorAll("#certifications li")];
		const projectOf = (card: Element) => card.querySelector('a[href^="/projects/"]')?.getAttribute("href") ?? null;

		expect(cards.map((card) => [text(card.querySelector("p")), text(card.querySelector("h3")), projectOf(card)])).toEqual([
			["2025", "React", "/projects/clockwise/"],
			["2025", "TypeScript", "/projects/shelfspot/"],
			["2026", "Next.js", "/projects/nexcoin/"],
			["2026", "Angular", "/projects/zenith-dashboard/"],
			["2026", "Claude Code", "/projects/jobtracker/"],
			["2026", "Network Technician Career Path", null],
			["2025", "Introduction to Cybersecurity", null],
		]);
		for (const card of cards) {
			const proof = card.querySelector("a");
			expect(title(proof)).toBe(`Certificate (${text(card.querySelector("h3"))})`);
			expect(proof?.getAttribute("href")).toMatch(/^(https:\/\/|\/_astro\/.+\.webp$)/);
		}
	});

	it("links the networking course to the case study that uses it", () => {
		const links = [...document.querySelectorAll('#certifications a[href^="/case-studies/"]')];

		expect(links.map((link) => [text(link.closest("li")?.querySelector("h3")), link.getAttribute("href")])).toEqual([
			["Network Technician Career Path", "/case-studies/from-emailjs-to-astro-actions/"],
		]);
	});

	it("presents the Cisco courses as courses, not as the exam certification", () => {
		const section = text(document.querySelector("#certifications"));

		expect(section).toContain("Cisco Networking Academy · course");
		expect(section).not.toMatch(/Cisco Certified|CCST/i);
	});

	it("looks for front-end roles in the contact section, with no SEO left", () => {
		const intro = text(document.querySelector("#contact p"));

		expect(intro).toContain("I'm looking for front-end developer roles (Angular, React or Next.js)");
		expect(intro).not.toMatch(/SEO|analyst/i);
	});

	it("hands the form its status and error texts from the dictionary", () => {
		const texts = JSON.parse(document.querySelector("#contact-form")?.parentElement?.dataset["texts"] ?? "{}") as ContactTexts;

		expect(texts.status.failed).toBe("Something went wrong. Please write me at eliagiolli22@gmail.com or on LinkedIn.");
		expect(texts.errors["contact.error.email"]).toBe("Error: enter a complete email address, like name@company.com.");
		expect(Object.values(texts.errors).every((error) => error.startsWith("Error: "))).toBe(true);
	});

	it("keeps the confirmation in a live region, with LinkedIn as the next step", () => {
		const region = document.querySelector("#contact-form + [role=status]");

		expect([...(region?.querySelectorAll("p") ?? [])].map(text)).toEqual(["Thanks, I'll get back to you within 48 hours.", "In the meantime, let's connect on LinkedIn."]);
		expect(region?.querySelector("a")?.getAttribute("href")).toBe("https://www.linkedin.com/in/eliagiolli/");
	});

	it("puts LinkedIn first in Contact, as the only filled button, with the email address in sight", () => {
		const controls = [...document.querySelectorAll("#contact a, #contact button")];
		const filled = controls.filter((control) => control.classList.contains("bg-accent"));

		expect(filled.map((control) => control.getAttribute("href"))).toEqual(["https://www.linkedin.com/in/eliagiolli/"]);
		expect(text(document.querySelector('#contact a[href^="mailto:"]'))).toBe("eliagiolli22@gmail.com");
		expect(text(document.querySelector('#contact button[type="submit"]'))).toBe("Send message →");
	});

	it("asks for name, email, message and privacy consent, all required and labelled in English", () => {
		const fields = [...document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("#contact-form :is(input, textarea)")].filter((field) => !field.closest("[aria-hidden=true]"));

		expect(fields.map((field) => text(field.labels?.[0]))).toEqual(["Name", "Email", "Message", "I have read the privacy notice (opens in a new tab)."]);
		expect(fields.every((field) => field.required)).toBe(true);
		expect(document.querySelector('#contact-form label a')?.getAttribute("href")).toBe("/privacy/");
	});

	it("keeps the honeypot away from keyboard, autofill and screen readers", () => {
		const honeypot = document.querySelector('#contact-form [aria-hidden="true"] input[name="website"]');

		expect(honeypot?.getAttribute("tabindex")).toBe("-1");
		expect(honeypot?.getAttribute("autocomplete")).toBe("off");
		expect(honeypot?.hasAttribute("required")).toBe(false);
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
	it("lists the case studies", () => {
		const titles = [...loadPage("/case-studies/").document.querySelectorAll("main li h2")].map(text);

		expect(titles).toEqual(["From EmailJS to Astro Actions ↗"]);
	});

	it("tells a case study in three steps, then in full", () => {
		const headings = [...loadPage("/case-studies/from-emailjs-to-astro-actions/").document.querySelectorAll("main h2")].map(text);

		expect(headings).toEqual(["Challenge", "Approach", "Result", "The full case study"]);
	});
});

describe("old SEO positioning", () => {
	// SEO stays only as a quality ("Technical SEO").
	const oldWording = /SEO specialist|analytics specialist|web analyst|Semrush|HubSpot|marketing/i;

	it.each(pages.map((page) => [page.route, page] as const))("is gone from %s, head included", (_route, { document }) => {
		const description = document.querySelector('meta[name="description"]')?.getAttribute("content") ?? "";

		expect(`${document.title} ${description} ${text(document.body)}`).not.toMatch(oldWording);
	});
});

describe("CV", () => {
	it("is the same PDF from the hero, the navigation and the footer", () => {
		const home = loadPage("/").document;
		const links = [
			home.querySelector("header a[download]"),
			home.querySelector('footer a[href$=".pdf"]'),
			loadPage("/projects/").document.querySelector('nav[aria-label="Main navigation"] a[href$=".pdf"]'),
		];
		const [href] = links.map((link) => link?.getAttribute("href"));

		expect(links.every((link) => link?.getAttribute("href") === href)).toBe(true);
		expect(readDist(href?.slice(1) ?? "")).toMatch(/^%PDF-/);
	});

	it("no longer has its own page", () => {
		expect(existsInDist("cv/index.html")).toBe(false);
	});
});

describe("projects page", () => {
	const { document } = loadPage("/projects/");
	const cards = [...document.querySelectorAll("main h2")].map((heading) => heading.closest("li"));
	const status = (name: string) => text(cards.find((card) => title(card?.querySelector("h2")) === name)?.querySelector("p"));

	it("lists all nine projects in order, NexCoin first and JobTracker last", () => {
		expect(cards.map((card) => title(card?.querySelector("h2")))).toEqual([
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

describe("project page", () => {
	const page = (id: string) => loadPage(`/projects/${id}/`).document;
	const sectionTitles = (document: Document) => [...document.querySelectorAll("main section h2")].map(text);
	const nexcoin = page("nexcoin");

	it("opens with year, role and status, the name as h1 and the tagline", () => {
		const header = nexcoin.querySelector("main header");

		expect(text(header?.querySelector("p"))).toBe("2026 · Solo developer · Live demo");
		expect(text(nexcoin.querySelector("h1"))).toBe("NexCoin");
		expect(text(header)).toContain("A cryptocurrency dashboard on the Next.js 16 App Router");
	});

	it("links the live demo and the code, both in a new tab", () => {
		const links = [...(nexcoin.querySelector("main header")?.querySelectorAll("a") ?? [])];

		expect(links.map((link) => link.getAttribute("href"))).toEqual(["https://dashboard-crypto-next.vercel.app", "https://github.com/EliaGiolli/dashboard-crypto-next"]);
		expect(links.every((link) => link.getAttribute("target") === "_blank")).toBe(true);
	});

	it("shows the screenshot with a written alternative", () => {
		expect(nexcoin.querySelector("main img")?.getAttribute("alt")).toBe("Screenshot of NexCoin");
	});

	it("tells what it does, the highlights and what I would do differently, in this order", () => {
		expect(sectionTitles(nexcoin)).toEqual(["What it does", "Technical highlights", "What I would do differently"]);
		expect(nexcoin.getElementById("highlights")?.closest("section")?.querySelectorAll("ol li")).toHaveLength(5);
	});

	it("points to the next project", () => {
		const next = nexcoin.querySelector('nav[aria-label="More projects"] a[href="/projects/shelfspot/"]');

		expect(text(next)).toContain("Shelfspot");
	});

	it("leaves out the demo button and the lessons when a project has neither", () => {
		const performonitoring = page("performonitoring-dashboard");

		expect(text(performonitoring.querySelector("main header p"))).toBe("2026 · Solo developer · Code only");
		expect(text(performonitoring.querySelector("main header"))).not.toContain("Live demo");
		expect(sectionTitles(performonitoring)).toEqual(["What it does", "Technical highlights"]);
	});

	it("has no next project after the last one", () => {
		const links = page("jobtracker").querySelectorAll('nav[aria-label="More projects"] a');

		expect([...links].map((link) => link.getAttribute("href"))).toEqual(["/projects/"]);
	});
});
