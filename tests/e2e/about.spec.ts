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
});
