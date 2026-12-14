import { expect, test } from "./fixtures";

test.describe("case studies", () => {
	test("opens a case study from the list", async ({ page }) => {
		await page.goto("/case-studies/");

		await page.getByRole("link", { name: "From EmailJS to Astro Actions" }).click();
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("From EmailJS to Astro Actions");
	});

	test("fits a phone, code included", async ({ page }) => {
		await page.setViewportSize({ width: 375, height: 812 });
		await page.goto("/case-studies/from-emailjs-to-astro-actions/");

		const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
		expect(overflow).toBe(0);
	});
});

test.describe("certificates", () => {
	test("opens the proof of a certificate", async ({ page }) => {
		await page.goto("/#certifications");

		const href = await page.getByRole("link", { name: "Certificate (Angular)", exact: true }).getAttribute("href");
		const response = await page.request.get(href ?? "");
		expect(response.ok()).toBe(true);
		expect(response.headers()["content-type"]).toContain("image/webp");
	});

	test("leads to the project built with it", async ({ page }) => {
		await page.goto("/#certifications");

		await page.getByRole("link", { name: "Built with it: Zenith Dashboard" }).click();
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("Zenith Dashboard");
	});
});
