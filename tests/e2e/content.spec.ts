import { expect, test } from "./fixtures";

test.describe("case studies", () => {
	test("shows the empty state while there is no case study", async ({ page }) => {
		await page.goto("/case-studies/");

		await expect(page.getByRole("heading", { level: 1 })).toHaveText("Case studies");
		await expect(page.getByText("The first case study is in progress: I'll publish it as soon as I have the data to tell it.")).toBeVisible();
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

test.describe("contact form", () => {
	test("blocks an empty submission with native validation", async ({ page }) => {
		await page.goto("/#contact");

		await page.getByRole("button", { name: "Send message" }).click();
		await expect(page).toHaveURL(/#contact$/);
		expect(await page.getByLabel("Name").evaluate((input: HTMLInputElement) => input.validity.valueMissing)).toBe(true);
	});

	test("rejects a malformed email", async ({ page }) => {
		await page.goto("/#contact");
		const email = page.getByLabel("Email");

		await email.fill("non-una-email");
		expect(await email.evaluate((input: HTMLInputElement) => input.validity.typeMismatch)).toBe(true);
	});
});
