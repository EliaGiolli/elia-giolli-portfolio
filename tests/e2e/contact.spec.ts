import { randomUUID } from "node:crypto";
import { createClient } from "@libsql/client";
import type { APIRequestContext } from "@playwright/test";
import { fillContactForm, openContactForm } from "./contactForm";
import { E2E_DATABASE_URL } from "./database.mjs";
import { CONTACT_ACTION, expect, test } from "./fixtures";

/** Who sent this text, from the e2e database. */
async function savedMessages(message: string) {
	const client = createClient({ url: E2E_DATABASE_URL });
	const { rows } = await client.execute({ sql: "SELECT name, email FROM contact_messages WHERE message = ?", args: [message] });
	client.close();
	return rows.map(({ name, email }) => ({ name, email }));
}

test.describe("contact form errors", () => {
	test("says what is wrong under every field and goes to the first one", async ({ page }) => {
		const form = await openContactForm(page);
		await form.getByRole("button", { name: "Send message" }).click();

		const name = form.getByLabel("Name");
		await expect(name).toBeFocused();
		await expect(name).toHaveAccessibleDescription("Error: enter your name.");
		await expect(form.getByLabel("Email")).toHaveAccessibleDescription("Error: enter a complete email address, like name@company.com.");
		await expect(form.getByLabel("Message")).toHaveAccessibleDescription("Error: write a message.");
		await expect(form.getByLabel("I have read the privacy notice")).toHaveAccessibleDescription("Error: confirm that you have read the privacy notice.");
		await expect(form.locator('[aria-invalid="true"]')).toHaveCount(4);
	});

	test("stops at a malformed email, and forgets the error once it is edited", async ({ page }) => {
		const form = await openContactForm(page);
		await fillContactForm(form);
		const email = form.getByLabel("Email");
		await email.fill("ada@");
		await email.press("Enter");

		await expect(email).toBeFocused();
		await expect(email).toHaveAttribute("aria-invalid", "true");
		await expect(form.locator('[aria-invalid="true"]')).toHaveCount(1);

		await email.press("c");
		await expect(email).not.toHaveAttribute("aria-invalid");
		await expect(form.getByText(/^Error:/)).toHaveCount(0);
	});
});

test.describe("sending the contact form", () => {
	// Through the real action, into the e2e database (server.mjs).
	test("saves the message and confirms it in place of the form", async ({ page }) => {
		const message = `Hello! ${randomUUID()}`;
		const form = await openContactForm(page);
		await fillContactForm(form);
		await form.getByLabel("Message").fill(message);
		await form.getByRole("button", { name: "Send message" }).click();

		const confirmation = page.locator("#contact").getByRole("status").filter({ hasText: "Thanks, I'll get back to you within 48 hours." });
		await expect(confirmation.getByRole("link", { name: "Connect on LinkedIn" })).toBeVisible();
		await expect(confirmation.locator("> div")).toBeFocused();
		await expect(confirmation.locator("> div")).toBeInViewport();
		await expect(form).toBeHidden();
		expect(await savedMessages(message)).toEqual([{ name: "Ada Lovelace", email: "ada@company.com" }]);
	});

	test("sends the message once, however many clicks", async ({ page }) => {
		let requests = 0;
		let answer = () => {};
		const held = new Promise<void>((resolve) => (answer = resolve));
		await page.route(CONTACT_ACTION, async (route) => {
			requests++;
			await held;
			await route.fulfill({ status: 204 });
		});
		const form = await openContactForm(page);
		await fillContactForm(form);

		await form.getByRole("button", { name: "Send message" }).click();
		await expect(form.getByRole("status")).toHaveText("Sending your message…");
		await form.getByRole("button", { name: "Sending…" }).click({ force: true });
		answer();

		await expect(form).toBeHidden();
		expect(requests).toBe(1);
	});

	test("keeps the message when sending fails, and lets the visitor try again", async ({ page }) => {
		await page.route(CONTACT_ACTION, (route) => route.fulfill({ status: 500, body: "Error" }));
		const form = await openContactForm(page);
		await fillContactForm(form);
		await form.getByRole("button", { name: "Send message" }).click();

		await expect(form.getByRole("status")).toHaveText("Something went wrong. Please write me at eliagiolli22@gmail.com or on LinkedIn.");
		await expect(form.getByLabel("Message")).toHaveValue("Hello!");

		await page.route(CONTACT_ACTION, (route) => route.fulfill({ status: 204 }));
		await form.getByRole("button", { name: "Send message" }).click();
		await expect(form).toBeHidden();
	});
});

// Requests that do not go through the form. The rate limit has its tests in submitMessage.test.ts:
// here every request comes from the same address.
test.describe("contact action", () => {
	const send = (request: APIRequestContext, fields: Record<string, string>, headers: Record<string, string> = {}) =>
		request.post("/_actions/contact/", {
			headers,
			multipart: { name: "Ada Lovelace", email: "ada@company.com", privacy: "on", ...fields },
		});

	test("rejects wrong fields", async ({ request }) => {
		const message = randomUUID();
		const response = await send(request, { message, email: "ada@" });

		expect(response.status()).toBe(400);
		expect(await response.json()).toMatchObject({ type: "AstroActionInputError", issues: [{ path: ["email"], message: "contact.error.email" }] });
		expect(await savedMessages(message)).toEqual([]);
	});

	test("answers a bot as if all went well, and saves nothing", async ({ request }) => {
		const message = randomUUID();
		const response = await send(request, { message, website: "https://spam.example" });

		expect(response.ok()).toBe(true);
		expect(await savedMessages(message)).toEqual([]);
	});

	test("refuses a form posted from another site", async ({ request }) => {
		const message = randomUUID();
		const response = await send(request, { message }, { "Sec-Fetch-Site": "cross-site" });

		expect(response.status()).toBe(403);
		expect(await savedMessages(message)).toEqual([]);
	});
});

test.describe("contact form without JavaScript", () => {
	test.use({ javaScriptEnabled: false });

	test("leaves the checks to the browser and shows no error or confirmation", async ({ page }) => {
		await page.goto("/#contact");
		await page.getByRole("button", { name: "Send message" }).click();

		await expect(page.locator("#contact-form :invalid")).toHaveCount(4);
		await expect(page.getByText("Thanks, I'll get back to you within 48 hours.")).toBeHidden();
	});
});
