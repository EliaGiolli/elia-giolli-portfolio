import { z } from "astro/zod";
import type { UiKey } from "../config/i18n/ui";

// Error messages are dictionary keys: whoever shows them translates them with t().
export const CONTACT_ERRORS = [
	"contact.error.name",
	"contact.error.nameLong",
	"contact.error.email",
	"contact.error.message",
	"contact.error.messageLong",
	"contact.error.privacy",
] as const satisfies readonly UiKey[];

export type ContactError = (typeof CONTACT_ERRORS)[number];

const error = (key: ContactError): ContactError => key;

// A message from the contact form. The same schema checks it in the browser and again in the Astro
// Action: a request can reach the server without going through the form.
// z.string() repeats the "empty" message because Astro Actions turn an empty field into null.
export const contactSchema = z.object({
	name: z.string(error("contact.error.name")).trim().min(1, error("contact.error.name")).max(100, error("contact.error.nameLong")),
	// Trimmed before the format check: autofill and paste often leave a space at the end.
	email: z.string(error("contact.error.email")).trim().pipe(z.email(error("contact.error.email")).max(254, error("contact.error.email"))),
	message: z.string(error("contact.error.message")).trim().min(1, error("contact.error.message")).max(5000, error("contact.error.messageLong")),
	// A boolean with a check, not a literal: Astro Actions read a checkbox only from a boolean.
	privacy: z.boolean().refine((accepted) => accepted, error("contact.error.privacy")),
});

export type ContactMessage = z.infer<typeof contactSchema>;

// A field visitors never see or reach: only a bot fills it in.
export const HONEYPOT_FIELD = "website";

// What the form sends to the server. The honeypot never fails the check: an error would give it away.
export const contactSubmissionSchema = contactSchema.extend({ [HONEYPOT_FIELD]: z.string().nullish() });

export type ContactSubmission = z.infer<typeof contactSubmissionSchema>;
