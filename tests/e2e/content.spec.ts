import { expect, test } from "./fixtures";

test.describe("case studies", () => {
	test("opens the audit from its title", async ({ page }) => {
		await page.goto("/case-studies/");

		await page.getByRole("link", { name: "Audit SEO tecnico del mio portfolio" }).click();
		await expect(page).toHaveURL(/\/case-studies\/audit-seo-tecnico-portfolio\/$/);
		await expect(page.getByRole("heading", { name: "Sfida" })).toBeVisible();
		await expect(page.getByRole("heading", { name: "Il case study completo" })).toBeVisible();
	});
});

test.describe("certificates", () => {
	test("lists the Cisco certificates, each with a link to its proof", async ({ page }) => {
		await page.goto("/#certificates");
		const titles = page.locator("#certificates h3");

		await expect(titles).toHaveCount(3);
		await expect(titles.first()).toContainText("Network Support and Security");

		const proof = page.getByRole("link", { name: /^Network Support and Security/ });
		const href = await proof.getAttribute("href");
		const response = await page.request.get(href ?? "");
		expect(response.ok()).toBe(true);
		expect(response.headers()["content-type"]).toContain("image/webp");
	});
});

test.describe("contact form", () => {
	test("blocks an empty submission with native validation", async ({ page }) => {
		await page.goto("/#contact");

		await page.getByRole("button", { name: "Invia messaggio" }).click();
		await expect(page).toHaveURL(/#contact$/);
		expect(await page.getByLabel("Nome").evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
	});

	test("rejects a malformed email", async ({ page }) => {
		await page.goto("/#contact");
		const email = page.getByLabel("Email");

		await email.fill("non-una-email");
		expect(await email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
	});
});
