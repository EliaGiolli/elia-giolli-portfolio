import { ActionError, defineAction } from "astro:actions";
import { RESEND_API_KEY, TURSO_AUTH_TOKEN, TURSO_DATABASE_URL } from "astro:env/server";
import { contactSubmissionSchema } from "../../../core/schemas/contactSchema";
import { useTranslations } from "../../../shared/helpers/i18n/translations";
import { getDatabase } from "./database";
import { hashIp } from "./ipHash";
import { createNotifier } from "./notification";
import { submitMessage } from "./submitMessage";

// Receives the contact form. Astro has already checked the fields with the schema.
// Without a database the form fails, and tells the visitor to write an email; without Resend the
// message is saved but nobody is told.
export const contact = defineAction({
	accept: "form",
	input: contactSubmissionSchema,
	handler: async (submission, { clientAddress }) => {
		if (!TURSO_DATABASE_URL) throw new ActionError({ code: "INTERNAL_SERVER_ERROR", message: "TURSO_DATABASE_URL is not set" });

		const db = getDatabase(TURSO_DATABASE_URL, TURSO_AUTH_TOKEN);
		// The token doubles as the key of the hash, to avoid one more secret: a new token only
		// restarts the count of the rate limit.
		const ipHash = hashIp(clientAddress, TURSO_AUTH_TOKEN ?? "");
		const send = RESEND_API_KEY ? createNotifier(RESEND_API_KEY, useTranslations(undefined)("contact.emailSubject")) : undefined;

		const outcome = await submitMessage(db, submission, ipHash, send);
		if (outcome === "limited") throw new ActionError({ code: "TOO_MANY_REQUESTS" });
		if (outcome === "failed") throw new ActionError({ code: "INTERNAL_SERVER_ERROR" });
		// A message dropped by the honeypot gets the same answer: the bot must not learn it was caught.
	},
});
