import { describe, expect, it } from "vitest";
import { ui } from "../config/i18n/ui";
import { contactSchema, contactSubmissionSchema } from "./contactSchema";

const validMessage = {
	name: "Ada Lovelace",
	email: "ada@company.com",
	message: "Hi, we are looking for a front-end developer.",
	privacy: true,
};

const errorsOf = (overrides: Record<string, unknown>) => {
	const result = contactSchema.safeParse({ ...validMessage, ...overrides });
	return result.success ? [] : result.error.issues.map((issue) => [issue.path.join("."), issue.message]);
};

describe("contactSchema", () => {
	it("accepts a complete message", () => {
		expect(contactSchema.parse(validMessage)).toEqual(validMessage);
	});

	it("trims the text fields", () => {
		expect(contactSchema.parse({ name: " Ada ", email: " ada@company.com ", message: "\nHello\n", privacy: true })).toEqual({
			name: "Ada",
			email: "ada@company.com",
			message: "Hello",
			privacy: true,
		});
	});

	it.each([
		["name", "", "contact.error.name"],
		["name", "   ", "contact.error.name"],
		["name", null, "contact.error.name"],
		["name", "a".repeat(101), "contact.error.nameLong"],
		["email", "", "contact.error.email"],
		["email", "elia@", "contact.error.email"],
		["email", null, "contact.error.email"],
		["email", `${"a".repeat(250)}@company.com`, "contact.error.email"],
		["message", " \n ", "contact.error.message"],
		["message", null, "contact.error.message"],
		["message", "a".repeat(5001), "contact.error.messageLong"],
		["privacy", false, "contact.error.privacy"],
	])("rejects a wrong %s (%j)", (field, value, message) => {
		const errors = errorsOf({ [field]: value });

		expect(errors.length).toBeGreaterThan(0);
		for (const error of errors) expect(error).toEqual([field, message]);
	});

	it("accepts the longest name and message allowed", () => {
		expect(errorsOf({ name: "a".repeat(100), message: "a".repeat(5000) })).toEqual([]);
	});

	it("reports every wrong field at once", () => {
		expect(errorsOf({ name: "", email: "", message: "", privacy: false }).map(([field]) => field)).toEqual(["name", "email", "message", "privacy"]);
	});

	it("has an error text in the dictionary that starts with Error:, not told by colour alone", () => {
		const texts = Object.entries(ui.en).filter(([key]) => key.startsWith("contact.error."));

		expect(texts).toHaveLength(6);
		for (const [, text] of texts) expect(text).toMatch(/^Error: /);
	});
});

describe("contactSubmissionSchema", () => {
	it.each([undefined, null, "https://spam.example"])("never rejects the honeypot (%j)", (website) => {
		expect(contactSubmissionSchema.safeParse({ ...validMessage, website }).success).toBe(true);
	});
});
