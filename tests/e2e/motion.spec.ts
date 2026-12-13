import { expect, test } from "./fixtures";

test.describe("with prefers-reduced-motion", () => {
	test.use({ contextOptions: { reducedMotion: "reduce" } });

	for (const path of ["/", "/projects/", "/projects/nexcoin/", "/case-studies/"]) {
		test(`${path} has no transition, animation or smooth scroll`, async ({ page }) => {
			await page.goto(path);

			const moving = await page.evaluate(() => {
				const seconds = (durations: string) => Math.max(...durations.split(",").map((duration) => parseFloat(duration)));
				return [...document.querySelectorAll("*")]
					.filter((element) => {
						const style = getComputedStyle(element);
						return seconds(style.transitionDuration) > 0.001 || seconds(style.animationDuration) > 0.001;
					})
					.map((element) => element.outerHTML.slice(0, 120));
			});

			expect(moving).toEqual([]);
			expect(await page.evaluate(() => getComputedStyle(document.documentElement).scrollBehavior)).toBe("auto");
		});
	}

	test("anchors jump straight to their section", async ({ page }) => {
		await page.goto("/");

		// Read in the same task as the click: a smooth scroll would not have moved yet.
		const top = await page.evaluate(() => {
			document.querySelector<HTMLAnchorElement>('header a[href="#projects"]')?.click();
			return document.querySelector("#projects")?.getBoundingClientRect().top;
		});
		expect(top).toBeLessThan(100);
	});
});
