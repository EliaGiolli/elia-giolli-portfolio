import { expect, test } from "./fixtures";

test.describe("hero buttons", () => {
	test("Download CV downloads the PDF", async ({ page }) => {
		await page.goto("/");

		const download = page.waitForEvent("download");
		await page.getByRole("link", { name: "Download CV PDF" }).click();
		expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
	});

	test("See projects scrolls to the projects", async ({ page }) => {
		await page.goto("/");

		await page.getByRole("link", { name: "See projects" }).click();
		await expect(page).toHaveURL(/#projects$/);
		await expect(page.locator("#projects")).toBeInViewport();
	});
});

test.describe("homepage top bar", () => {
	const bar = (page: import("@playwright/test").Page) => page.getByRole("navigation", { name: "Mobile navigation" });

	test("gives way to the index from 1024px", async ({ page }) => {
		await page.setViewportSize({ width: 1023, height: 800 });
		await page.goto("/");
		await expect(bar(page)).toBeVisible();
		await expect(page.getByRole("navigation", { name: "Index" })).toBeHidden();

		await page.setViewportSize({ width: 1024, height: 800 });
		await expect(bar(page)).toBeHidden();
		await expect(page.getByRole("navigation", { name: "Index" })).toBeVisible();
	});

	test.describe("on a phone", () => {
		test.use({ viewport: { width: 375, height: 812 } });

		test("opens the index and jumps to a section, without covering it", async ({ page }) => {
			await page.goto("/");
			const toggle = bar(page).getByRole("button");

			await expect(toggle).toHaveAccessibleName("Menu");
			await toggle.click();
			await expect(toggle).toHaveAccessibleName("Close");
			await expect(toggle).toHaveAttribute("aria-expanded", "true");
			await expect(bar(page).getByRole("listitem")).toHaveCount(6);

			await bar(page).getByRole("link", { name: "Experience" }).click();
			await expect(page).toHaveURL(/#experience$/);
			await expect(bar(page).getByRole("list")).toBeHidden();

			// Still there after the scroll, with the section right below it.
			const barBottom = 61;
			await expect(bar(page)).toBeInViewport();
			await expect.poll(() => page.locator("#experience").evaluate((section) => Math.round(section.getBoundingClientRect().top))).toBeLessThan(120);
			expect(await page.locator("#experience").evaluate((section) => section.getBoundingClientRect().top)).toBeGreaterThanOrEqual(barBottom);
		});

		test("closes with Escape, giving the focus back to the button", async ({ page }) => {
			await page.goto("/");
			const toggle = bar(page).getByRole("button");
			await toggle.click();
			await expect(bar(page).getByRole("list")).toBeVisible();
			await page.keyboard.press("Tab");
			await expect(bar(page).getByRole("link", { name: "About" })).toBeFocused();

			await page.keyboard.press("Escape");
			await expect(bar(page).getByRole("list")).toBeHidden();
			await expect(toggle).toBeFocused();
		});

		test("closes when the keyboard focus moves past the last entry", async ({ page }) => {
			await page.goto("/");
			await bar(page).getByRole("button").click();
			await bar(page).getByRole("link", { name: "Contact" }).focus();

			await page.keyboard.press("Tab");
			await expect(bar(page).getByRole("list")).toBeHidden();
		});

		test("never scrolls sideways", async ({ page }) => {
			await page.goto("/");

			expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
		});
	});
});

test.describe("code window", () => {
	const codeWindow = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "The code behind this page" });

	for (const width of [768, 1024, 1440]) {
		test(`shows the code at ${width}px, without widening the page`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto("/");

			await expect(codeWindow(page).getByText("export const projectSchema")).toBeVisible();
			expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBe(0);
		});
	}

	for (const width of [375, 767]) {
		test(`is hidden at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 812 });
			await page.goto("/");

			await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
			await expect(page.locator("#code-title")).toBeHidden();
			await expect(page.locator("main pre")).toBeHidden();
		});
	}
});
