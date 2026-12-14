import type { ContactField } from "../../../shared/helpers/contact/contactForm";

export const fieldId = (name: ContactField) => `contact-${name}`;
export const errorId = (name: ContactField) => `contact-${name}-error`;

/** What links a field to its error message in the contactForm Alpine component (shared/lib/alpine.ts). */
export function fieldBindings(name: ContactField): Record<string, string> {
	return {
		"x-bind:aria-invalid": `errors.${name} ? 'true' : null`,
		"x-bind:aria-describedby": `errors.${name} ? '${errorId(name)}' : null`,
		"x-on:input": `clearError('${name}')`,
	};
}
