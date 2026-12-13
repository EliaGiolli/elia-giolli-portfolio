import { expect, test } from "./fixtures";

test.describe("about grid", () => {
	const about = (page: import("@playwright/test").Page) => page.getByRole("region", { name: "About" });
	const whoIAm = (page: import("@playwright/test").Page) => about(page).getByRole("article", { name: "Who I am" });
	const columns = (page: import("@playwright/test").Page) =>
		whoIAm(page).evaluate((card) => getComputedStyle(card.parentElement ?? card).gridTemplateColumns.split(" ").length);

	for (const { width, count, shown, hidden } of [
		{ width: 375, count: 1, shown: "NexCoin (Next.js) and Shelfspot (Angular)", hidden: "Volkswagen/MAN" },
		{ width: 767, count: 1, shown: "NexCoin (Next.js) and Shelfspot (Angular)", hidden: "Volkswagen/MAN" },
		{ width: 768, count: 2, shown: "Volkswagen/MAN", hidden: "NexCoin (Next.js) and Shelfspot (Angular)" },
		{ width: 1440, count: 2, shown: "Volkswagen/MAN", hidden: "NexCoin (Next.js) and Shelfspot (Angular)" },
	]) {
		test(`has ${count} column${count > 1 ? "s" : ""} and one version of the text at ${width}px`, async ({ page }) => {
			await page.setViewportSize({ width, height: 900 });
			await page.goto("/");

			expect(await columns(page)).toBe(count);
			await expect(whoIAm(page).locator("p:visible")).toHaveCount(2);
			await expect(whoIAm(page).getByText(shown)).toBeVisible();
			await expect(whoIAm(page).getByText(hidden)).toBeHidden();
		});
	}

	test("sets Stack and Quality built in side by side from 768px, stacked below", async ({ page }) => {
		const top = (name: string) => about(page).getByRole("article", { name }).evaluate((card) => Math.round(card.getBoundingClientRect().top));
		const sentence = about(page).getByText("Not a separate step");

		await page.setViewportSize({ width: 768, height: 900 });
		await page.goto("/");
		expect(await top("Quality built in")).toBe(await top("Stack"));
		await expect(sentence).toBeVisible();

		await page.setViewportSize({ width: 375, height: 812 });
		expect(await top("Quality built in")).toBeGreaterThan(await top("Stack"));
		await expect(sentence).toBeHidden();
	});

	test("keeps the five principles of How I work off phones", async ({ page }) => {
		const card = about(page).getByRole("article", { name: "How I work" });

		await page.setViewportSize({ width: 768, height: 900 });
		await page.goto("/");
		await expect(card.getByRole("listitem")).toHaveCount(5);
		await expect(card.locator("p:visible")).toHaveText(/^I plan before I code, then break the work/);

		await page.setViewportSize({ width: 375, height: 812 });
		await expect(card.getByRole("listitem")).toHaveCount(0);
		await expect(card.locator("p:visible")).toHaveText(/^I plan before I code\. I work with Claude Code/);
	});

	test("opens the projects filtered by a technology of the stack", async ({ page }) => {
		await page.goto("/");
		await about(page).getByRole("link", { name: "Angular: see the projects" }).click();

		await expect(page).toHaveURL(/\/\?tech=angular#projects$/);
		await expect(page.locator("#projects")).toBeInViewport();
		await expect(page.locator("#projects h3:visible")).toHaveText([/Shelfspot/, /Zenith Dashboard/, /Portfolio v1/]);

		// The link at the end of the card shows them all again.
		await about(page).getByRole("link", { name: "See the projects", exact: true }).click();
		await expect(page).toHaveURL(/\/#projects$/);
		await expect(page.locator("#projects h3:visible")).toHaveCount(6);
	});
});
