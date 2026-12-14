import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

// One row per message from the contact form. After a change here run `npm run db:generate`,
// which writes the SQL migration in drizzle/.
export const contactMessages = sqliteTable("contact_messages", {
	id: integer("id").primaryKey({ autoIncrement: true }),
	name: text("name").notNull(),
	email: text("email").notNull(),
	message: text("message").notNull(),
	// Seconds since 1970, set by the database: one clock for every row and for the rate limit.
	createdAt: integer("created_at", { mode: "timestamp" }).notNull().default(sql`(unixepoch())`),
	// Never the address itself (ipHash.ts): it only serves to count the messages of a sender.
	ipHash: text("ip_hash").notNull(),
	// False when the notification email did not go out: the message is safe here, to read by hand.
	delivered: integer("delivered", { mode: "boolean" }).notNull().default(false),
});

export type ContactMessageRow = typeof contactMessages.$inferSelect;
