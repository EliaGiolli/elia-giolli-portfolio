import { contactSchema, type ContactMessage } from "../../../core/schemas/contactSchema";

export type ContactField = keyof ContactMessage;
/** The first error of each wrong field, as a dictionary key; undefined once the field is edited. */
export type ContactErrors = Partial<Record<ContactField, string | undefined>>;
export type ContactResult = { valid: true; message: ContactMessage } | { valid: false; errors: ContactErrors };

/** Checks what the visitor typed. An unticked checkbox is missing from the FormData. */
export function readContactForm(data: FormData): ContactResult {
	const result = contactSchema.safeParse({
		name: data.get("name"),
		email: data.get("email"),
		message: data.get("message"),
		privacy: data.has("privacy"),
	});
	if (result.success) return { valid: true, message: result.data };

	const errors: ContactErrors = {};
	for (const issue of result.error.issues) {
		const field = issue.path[0] as ContactField;
		errors[field] ??= issue.message;
	}
	return { valid: false, errors };
}

/** The variables of the EmailJS template, with the names it was written with. */
export function toEmailJsParams({ name, email, message }: ContactMessage, subject: string): Record<string, string> {
	return { from_name: name, reply_to: email, subject, message };
}

/** A ready-to-send draft for the visitor's own mail client, used when EmailJS has no keys. */
export function contactMailto({ name, message }: ContactMessage, to: string, subject: string): string {
	// Mail clients expect CRLF line breaks (RFC 6068).
	const body = `${message}\n\n${name}`.replace(/\r?\n/g, "\r\n");
	return `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
