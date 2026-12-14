import { Resend } from "resend";
import { CONTACT_EMAIL } from "../../../core/config/seo/site";
import type { SendNotification } from "./submitMessage";

// Resend's test address: without a verified domain it is the only sender allowed, and it can write
// only to the owner of the Resend account. Enough here, the messages go to nobody else.
const FROM = "Portfolio <onboarding@resend.dev>";

/** Emails each message to CONTACT_EMAIL; a reply goes straight to the visitor. */
export function createNotifier(apiKey: string, subject: string): SendNotification {
	const resend = new Resend(apiKey);
	return async ({ name, email, message }) => {
		const { error } = await resend.emails.send({
			from: FROM,
			to: CONTACT_EMAIL,
			replyTo: email,
			subject,
			text: `${message}\n\n${name} <${email}>`,
		});
		if (error) console.error(`Contact form: Resend refused the email (${error.name}: ${error.message})`);
		return error === null;
	};
}
