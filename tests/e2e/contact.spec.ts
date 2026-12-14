import { fillContactForm, openContactForm } from "./contactForm";
import { EMAILJS_API, expect, test } from "./fixtures";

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

test.describe("contact form with EmailJS", () => {
	test("sends the message once and confirms it in place of the form", async ({ page }) => {
		const sent: unknown[] = [];
		let answer = () => {};
		const held = new Promise<void>((resolve) => (answer = resolve));
		await page.route(EMAILJS_API, async (route) => {
			sent.push(route.request().postDataJSON());
			await held;
			await route.fulfill({ body: "OK" });
		});
		const form = await openContactForm(page, { emailJs: true });
		await fillContactForm(form);

		await form.getByRole("button", { name: "Send message" }).click();
		await expect(form.getByRole("status")).toHaveText("Sending your message…");
		await form.getByRole("button", { name: "Sending…" }).click({ force: true });
		answer();

		const confirmation = page.locator("#contact").getByRole("status").filter({ hasText: "Thanks, I'll get back to you within 48 hours." });
		await expect(confirmation.getByRole("link", { name: "Connect on LinkedIn" })).toBeVisible();
		await expect(confirmation.locator("> div")).toBeFocused();
		await expect(confirmation.locator("> div")).toBeInViewport();
		await expect(form).toBeHidden();
		expect(sent).toHaveLength(1);
		expect(sent[0]).toMatchObject({
			template_params: { from_name: "Ada Lovelace", reply_to: "ada@company.com", subject: "New message from the portfolio", message: "Hello!" },
		});
	});

	test("keeps the message when sending fails, and lets the visitor try again", async ({ page }) => {
		await page.route(EMAILJS_API, (route) => route.fulfill({ status: 500, body: "Error" }));
		const form = await openContactForm(page, { emailJs: true });
		await fillContactForm(form);
		await form.getByRole("button", { name: "Send message" }).click();

		await expect(form.getByRole("status")).toHaveText("Something went wrong. Please write me at eliagiolli22@gmail.com or on LinkedIn.");
		await expect(form.getByLabel("Message")).toHaveValue("Hello!");

		await page.route(EMAILJS_API, (route) => route.fulfill({ body: "OK" }));
		await form.getByRole("button", { name: "Send message" }).click();
		await expect(form).toBeHidden();
	});
});

test("without EmailJS keys the form opens a draft in the mail client", async ({ page }) => {
	const form = await openContactForm(page);
	await fillContactForm(form);
	await form.getByRole("button", { name: "Send message" }).click();

	await expect(form.getByRole("status")).toHaveText("Your email client will open to finish sending.");
	await expect(form.getByLabel("Message")).toHaveValue("Hello!");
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
