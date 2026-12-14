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
