import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { fillContactForm, openContactForm } from "./contactForm";
import { CONTACT_ACTION, expect, test } from "./fixtures";

// axe on every type of page, on a phone and on a desktop: WCAG 2.2 A and AA plus axe's best practices.
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];
const ROUTES = ["/", "/projects/", "/projects/nexcoin/", "/case-studies/", "/case-studies/from-emailjs-to-astro-actions/", "/privacy/", "/404.html"];
const VIEWPORTS = [
	{ width: 375, height: 812 },
	{ width: 1440, height: 900 },
];

/** One line per element at fault, so a failing test says what to fix and where. */
async function violations(page: Page): Promise<string[]> {
	const results = await new AxeBuilder({ page }).withTags(TAGS).analyze();
	return results.violations.flatMap(({ id, help, nodes }) => nodes.map((node) => `${id}: ${help} → ${node.target.join(" ")}`));
}

test.describe("axe finds no violations", () => {
	// A colour read halfway through a fade would fail the contrast check.
	test.use({ contextOptions: { reducedMotion: "reduce" } });

	for (const viewport of VIEWPORTS) {
		test.describe(`at ${viewport.width}px`, () => {
			test.use({ viewport });

			for (const route of ROUTES) {
				test(`on ${route}`, async ({ page }) => {
					await page.goto(route);

					expect(await violations(page)).toEqual([]);
				});
			}

			test("with the projects filtered and none left", async ({ page }) => {
				await page.goto("/?tech=astro#projects");
				await expect(page.getByText("No featured project uses Astro yet.")).toBeVisible();

				expect(await violations(page)).toEqual([]);
			});

			test("with errors in the contact form", async ({ page }) => {
				const form = await openContactForm(page);
				await form.getByRole("button", { name: "Send message" }).click();
				await expect(form.getByText("Error: enter your name.")).toBeVisible();

				expect(await violations(page)).toEqual([]);
			});

			test("with the contact message sent", async ({ page }) => {
				await page.route(CONTACT_ACTION, (route) => route.fulfill({ status: 204 }));
				const form = await openContactForm(page);
				await fillContactForm(form);
				await form.getByRole("button", { name: "Send message" }).click();
				await expect(page.getByText("Thanks, I'll get back to you within 48 hours.")).toBeVisible();

				expect(await violations(page)).toEqual([]);
			});

			test.describe("on a first visit", () => {
				test.use({ consent: null });

				test("with the cookie banner open", async ({ page }) => {
					await page.goto("/");
					await expect(page.getByRole("dialog")).toBeVisible();

					expect(await violations(page)).toEqual([]);
				});
			});
		});
	}

	test.describe("in the homepage menu", () => {
		test.use({ viewport: { width: 375, height: 812 } });

		test("when it is open", async ({ page }) => {
			await page.goto("/");
			const menu = page.getByRole("navigation", { name: "Mobile navigation" });
			await menu.getByRole("button", { name: "Menu" }).click();
			await expect(menu.getByRole("list")).toBeVisible();

			expect(await violations(page)).toEqual([]);
		});
	});
});
