import { describe, expect, it } from "vitest";
import { contactMailto, readContactForm, toEmailJsParams } from "./contactForm";

const message = { name: "Ada Lovelace", email: "ada@company.com", message: "Hello!", privacy: true };

function formData(fields: Record<string, string>): FormData {
	const data = new FormData();
	for (const [name, value] of Object.entries(fields)) data.set(name, value);
	return data;
}

describe("readContactForm", () => {
	it("returns the trimmed message when every field is right", () => {
		const data = formData({ name: " Ada Lovelace ", email: "ada@company.com ", message: "Hello!", privacy: "on" });

		expect(readContactForm(data)).toEqual({ valid: true, message });
	});

	it("returns one error for each wrong field of an empty form", () => {
		expect(readContactForm(formData({ name: "", email: "", message: "" }))).toEqual({
			valid: false,
			errors: {
				name: "contact.error.name",
				email: "contact.error.email",
				message: "contact.error.message",
				privacy: "contact.error.privacy",
			},
		});
	});

	it("leaves the right fields out of the errors", () => {
		const data = formData({ name: "Ada", email: "ada@", message: "Hello!", privacy: "on" });

		expect(readContactForm(data)).toEqual({ valid: false, errors: { email: "contact.error.email" } });
	});
});

describe("toEmailJsParams", () => {
	it("uses the variable names of the EmailJS template", () => {
		expect(toEmailJsParams(message, "New message")).toEqual({
			from_name: "Ada Lovelace",
			reply_to: "ada@company.com",
			subject: "New message",
			message: "Hello!",
		});
	});
});

describe("contactMailto", () => {
	it("keeps accents, symbols and line breaks in the draft", () => {
		const url = new URL(contactMailto({ ...message, message: "Perché no?\nA & B = 100%" }, "elia@example.com", "Ciao & grazie"));

		expect(url.protocol).toBe("mailto:");
		expect(url.pathname).toBe("elia@example.com");
		expect(url.searchParams.get("subject")).toBe("Ciao & grazie");
		expect(url.searchParams.get("body")).toBe("Perché no?\r\nA & B = 100%\r\n\r\nAda Lovelace");
	});

	it("encodes spaces as %20: mail clients show a + as it is", () => {
		expect(contactMailto(message, "elia@example.com", "New message")).toContain("subject=New%20message");
	});
});
