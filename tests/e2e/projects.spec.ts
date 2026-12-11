import { expect, test } from "./fixtures";

test.describe("project filter", () => {
	test("opens filtered from a ?tech= link", async ({ page }) => {
		await page.goto("/?tech=angular#projects");
		const section = page.locator("#projects");

		await expect(section.getByRole("button", { name: "Angular" })).toHaveAttribute("aria-pressed", "true");
		await expect(section.getByRole("button", { name: "All" })).toHaveAttribute("aria-pressed", "false");
		await expect(section.locator("h3:visible")).toHaveText([/Shelfspot/, /Zenith Dashboard/, /Portfolio v1/]);
	});

	test("keeps the selection in the URL and shows the projects of every selected technology", async ({ page }) => {
		await page.goto("/");
		const section = page.locator("#projects");
		const cards = section.locator("h3:visible");

		await section.getByRole("button", { name: "Angular" }).click();
		await expect(page).toHaveURL(/\?tech=angular$/);
		await expect(cards).toHaveCount(3);

		await section.getByRole("button", { name: "React" }).click();
		await expect(page).toHaveURL(/\?tech=angular,react$/);
		await expect(cards).toHaveCount(5);

		await section.getByRole("button", { name: "Angular" }).click();
		await expect(page).toHaveURL(/\?tech=react$/);
		await expect(cards).toHaveText([/ClockWise/, /VeggieVibes/]);

		await section.getByRole("button", { name: "All" }).click();
		await expect(page).not.toHaveURL(/tech=/);
		await expect(cards).toHaveCount(6);
	});

	test("says when no featured project matches and links to the filtered full list", async ({ page }) => {
		await page.goto("/?tech=astro#projects");
		const section = page.locator("#projects");

		await expect(section.locator("h3:visible")).toHaveCount(0);
		await expect(section.getByText("No featured project uses Astro yet. The full list has more.")).toBeVisible();

		await section.getByRole("link", { name: /View all 9 projects/ }).click();
		await expect(page).toHaveURL(/\/projects\/\?tech=astro$/);
		await expect(page.locator("main h2:visible")).toHaveText([/Colles Taciti/]);
	});
});

test.describe("project filter without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("shows every project and no filter", async ({ page }) => {
		await page.goto("/projects/?tech=angular");

		await expect(page.locator("main h2:visible")).toHaveCount(9);
		await expect(page.getByRole("group", { name: "Filter projects by technology" })).toBeHidden();
	});
});
