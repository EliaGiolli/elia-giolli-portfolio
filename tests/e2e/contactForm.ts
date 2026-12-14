import type { Locator, Page } from "@playwright/test";

/**
 * The homepage contact form. The EmailJS keys come from the build, so a machine may or may not
 * have them: each test says which case it wants.
 */
export async function openContactForm(page: Page, { emailJs = false } = {}): Promise<Locator> {
	await page.goto("/#contact");
	const form = page.locator("#contact-form");
	await form.evaluate((element: HTMLFormElement, key) => {
		element.dataset.serviceId = key;
		element.dataset.templateId = key;
		element.dataset.publicKey = key;
	}, emailJs ? "test" : "");
	return form;
}

export async function fillContactForm(form: Locator): Promise<void> {
	await form.getByLabel("Name").fill("Ada Lovelace");
	await form.getByLabel("Email").fill("ada@company.com");
	await form.getByLabel("Message").fill("Hello!");
	await form.getByLabel("I have read the privacy notice").check();
}
