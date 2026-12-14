import { migrate } from "drizzle-orm/libsql/migrator";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createDatabase, type Database } from "./database";
import { RATE_LIMIT, submitMessage } from "./submitMessage";
import { contactMessages } from "./table";

// A real database in memory, built by the migrations that run on Turso.
let db: Database;

beforeEach(async () => {
	db = createDatabase(":memory:");
	await migrate(db, { migrationsFolder: "drizzle" });
});

const submission = { name: "Ada Lovelace", email: "ada@company.com", message: "Hello!", privacy: true };
const rows = () => db.select().from(contactMessages);

describe("submitMessage", () => {
	it("saves the message with the date and the hash of the sender", async () => {
		expect(await submitMessage(db, submission, "hash")).toBe("saved");

		const [row] = await rows();
		expect(row).toMatchObject({ name: "Ada Lovelace", email: "ada@company.com", message: "Hello!", ipHash: "hash", delivered: false });
		expect(Math.abs(Date.now() - (row?.createdAt.getTime() ?? 0))).toBeLessThan(60_000);
	});

	it("emails the saved row and marks it as delivered", async () => {
		const send = vi.fn(() => Promise.resolve(true));
		await submitMessage(db, submission, "hash", send);

		expect(send).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ id: 1, email: "ada@company.com" }));
		expect((await rows())[0]?.delivered).toBe(true);
	});

	it.each([
		["is refused", () => Promise.resolve(false)],
		["throws", () => Promise.reject(new Error("Resend is down"))],
	])("keeps the message when the email %s", async (_case, send) => {
		expect(await submitMessage(db, submission, "hash", send)).toBe("saved");
		expect(await rows()).toEqual([expect.objectContaining({ message: "Hello!", delivered: false })]);
	});

	it("drops a message with the honeypot filled in", async () => {
		const send = vi.fn(() => Promise.resolve(true));

		expect(await submitMessage(db, { ...submission, website: "https://spam.example" }, "hash", send)).toBe("ignored");
		expect(await rows()).toEqual([]);
		expect(send).not.toHaveBeenCalled();
	});

	describe("rate limit", () => {
		const fill = (createdAt: Date) =>
			db.insert(contactMessages).values(Array.from({ length: RATE_LIMIT.messages }, () => ({ ...submission, ipHash: "hash", createdAt })));

		it("stops a sender over the limit, not the others", async () => {
			for (let sent = 0; sent < RATE_LIMIT.messages; sent++) {
				expect(await submitMessage(db, submission, "hash")).toBe("saved");
			}

			expect(await submitMessage(db, submission, "hash")).toBe("limited");
			expect(await submitMessage(db, submission, "another hash")).toBe("saved");
			expect(await rows()).toHaveLength(RATE_LIMIT.messages + 1);
		});

		it("counts only the messages inside the window", async () => {
			await fill(new Date(Date.now() - (RATE_LIMIT.seconds + 60) * 1000));
			expect(await submitMessage(db, submission, "hash")).toBe("saved");

			await fill(new Date(Date.now() - (RATE_LIMIT.seconds - 60) * 1000));
			expect(await submitMessage(db, submission, "hash")).toBe("limited");
		});
	});
});
