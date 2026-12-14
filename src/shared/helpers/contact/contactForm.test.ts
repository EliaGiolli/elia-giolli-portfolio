import { describe, expect, it } from "vitest";
import { readContactForm } from "./contactForm";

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
