import type { Locator, Page } from "@playwright/test";

/** The homepage contact form. */
export async function openContactForm(page: Page): Promise<Locator> {
	await page.goto("/#contact");
	return page.locator("#contact-form");
}

export async function fillContactForm(form: Locator): Promise<void> {
	await form.getByLabel("Name").fill("Ada Lovelace");
	await form.getByLabel("Email").fill("ada@company.com");
	await form.getByLabel("Message").fill("Hello!");
	await form.getByLabel("I have read the privacy notice").check();
}
