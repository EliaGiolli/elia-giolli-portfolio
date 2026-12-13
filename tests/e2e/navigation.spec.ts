import { expect, test } from "./fixtures";

test.describe("homepage index", () => {
	test.use({ viewport: { width: 1440, height: 900 } });

	test("jumps to each section and marks its entry as current", async ({ page }) => {
		await page.goto("/");
		const index = page.getByRole("navigation", { name: "Index" });

		for (const [label, id] of [
			["Projects", "projects"],
			["Experience", "experience"],
			["Case studies", "case-studies"],
			["Certifications", "certifications"],
			["Contact", "contact"],
			["About", "about"],
		] as const) {
			const entry = index.getByRole("link", { name: label });
			await entry.click();
			await expect(page).toHaveURL(new RegExp(`#${id}$`));
			await expect(page.locator(`#${id}`)).toBeInViewport();
			await expect(entry).toHaveAttribute("aria-current", "true");
			await expect(index.locator('[aria-current="true"]')).toHaveCount(1);
		}
	});
});

test.describe("main navigation", () => {
	test("opens the case studies and marks them as the current page", async ({ page }) => {
		await page.goto("/privacy/");
		const nav = page.getByRole("navigation", { name: "Main navigation" });

		await nav.getByRole("link", { name: "Case studies", exact: true }).click();
		await expect(page).toHaveURL(/\/case-studies\/$/);
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("Case studies");
		await expect(nav.getByRole("link", { name: "Case studies", exact: true })).toHaveAttribute("aria-current", "page");
	});

	test("reaches a homepage section from another page", async ({ page }) => {
		await page.goto("/case-studies/");

		await page.getByRole("navigation", { name: "Main navigation" }).getByRole("link", { name: "About" }).click();
		await expect(page).toHaveURL(/\/#about$/);
		await expect(page.locator("#about")).toBeInViewport();
	});

	test("returns home from the logo", async ({ page }) => {
		await page.goto("/privacy/");

		await page.getByRole("link", { name: "Elia Giolli, homepage" }).click();
		await expect(page).toHaveURL(/\/$/);
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("Elia Giolli");
	});
});

test.describe("mobile menu", () => {
	test.use({ viewport: { width: 390, height: 844 } });

	test("opens, navigates and closes", async ({ page }) => {
		await page.goto("/privacy/");
		const toggle = page.getByRole("button", { name: "Open the navigation menu" });
		const menu = page.getByRole("navigation", { name: "Mobile navigation" });

		await expect(menu).toBeHidden();
		await toggle.click();
		await expect(toggle).toHaveAttribute("aria-expanded", "true");
		await expect(menu).toBeVisible();

		await menu.getByRole("link", { name: "Case studies" }).click();
		await expect(page).toHaveURL(/\/case-studies\/$/);
		await expect(menu).toBeHidden();
	});

	test("closes with the Escape key", async ({ page }) => {
		await page.goto("/case-studies/");
		await page.getByRole("button", { name: "Open the navigation menu" }).click();
		const menu = page.getByRole("navigation", { name: "Mobile navigation" });
		await expect(menu).toBeVisible();

		await page.keyboard.press("Escape");
		await expect(menu).toBeHidden();
	});
});

test.describe("keyboard access", () => {
	test("the skip link is the first stop and jumps to the main content", async ({ page }) => {
		await page.goto("/case-studies/");

		await page.keyboard.press("Tab");
		const skip = page.getByRole("link", { name: "Skip to main content" });
		await expect(skip).toBeFocused();
		await expect(skip).toBeVisible();

		await page.keyboard.press("Enter");
		await expect(page).toHaveURL(/#main-content$/);
		await expect(page.locator("#main-content")).toBeFocused();
	});
});

test.describe("404", () => {
	test("answers an unknown URL with the not-found page", async ({ page }) => {
		const response = await page.goto("/this-page-does-not-exist/");

		expect(response?.status()).toBe(404);
		await expect(page.getByRole("heading", { level: 1 })).toHaveText("404 · Page not found");

		await page.getByRole("link", { name: "Go to the case studies" }).click();
		await expect(page).toHaveURL(/\/case-studies\/$/);
	});
});
