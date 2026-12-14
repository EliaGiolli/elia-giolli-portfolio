import { and, eq, gt, sql } from "drizzle-orm";
import { HONEYPOT_FIELD, type ContactSubmission } from "../../../core/schemas/contactSchema";
import type { Database } from "./database";
import { contactMessages, type ContactMessageRow } from "./table";

export const RATE_LIMIT = { messages: 5, seconds: 60 * 60 } as const;

/** Emails a saved message; false, or an error, when it did not go out. */
export type SendNotification = (row: ContactMessageRow) => Promise<boolean>;
/** "ignored" is a bot caught by the honeypot, "limited" a sender over the rate limit, "failed" a database error. */
export type SubmitOutcome = "saved" | "ignored" | "limited" | "failed";

/**
 * Saves a message, then emails it. The database comes first: if the email fails the message is not
 * lost, so the visitor is not asked to send it again. Without `send` the message is only saved.
 */
export async function submitMessage(db: Database, submission: ContactSubmission, ipHash: string, send?: SendNotification): Promise<SubmitOutcome> {
	if (submission[HONEYPOT_FIELD]?.trim()) return "ignored";

	try {
		return await saveAndSend(db, submission, ipHash, send);
	} catch (error) {
		// Drizzle puts the query and its values, so the visitor's data, in the message: log only the cause.
		console.error("Contact form: message not saved.", error instanceof Error ? (error.cause ?? error.name) : "Unknown error");
		return "failed";
	}
}

async function saveAndSend(db: Database, submission: ContactSubmission, ipHash: string, send?: SendNotification): Promise<SubmitOutcome> {
	const recent = await db.$count(
		contactMessages,
		and(eq(contactMessages.ipHash, ipHash), gt(contactMessages.createdAt, sql`unixepoch() - ${RATE_LIMIT.seconds}`)),
	);
	if (recent >= RATE_LIMIT.messages) return "limited";

	const { name, email, message } = submission;
	const [row] = await db.insert(contactMessages).values({ name, email, message, ipHash }).returning();
	if (!row) throw new Error("The insert returned no row");

	const delivered = (await send?.(row).catch(() => false)) ?? false;
	if (delivered) await db.update(contactMessages).set({ delivered }).where(eq(contactMessages.id, row.id));
	return "saved";
}
