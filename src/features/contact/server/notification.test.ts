import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { CONTACT_EMAIL } from "../../../core/config/seo/site";
import { createNotifier } from "./notification";

const row = { id: 1, name: "Ada Lovelace", email: "ada@company.com", message: "Hello!", createdAt: new Date(), ipHash: "hash", delivered: false };

// The real SDK runs; only its network call is answered here.
const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
	vi.stubGlobal("fetch", fetchMock);
	vi.spyOn(console, "error").mockImplementation(() => undefined);
});

afterEach(() => {
	vi.unstubAllGlobals();
	vi.restoreAllMocks();
	fetchMock.mockReset();
});

describe("createNotifier", () => {
	it("emails the message to the site owner, with the visitor as the reply address", async () => {
		fetchMock.mockResolvedValue(Response.json({ id: "email-1" }));

		expect(await createNotifier("re_test", "New message")(row)).toBe(true);

		const [url, init] = fetchMock.mock.calls[0] ?? [];
		expect(url).toBe("https://api.resend.com/emails");
		expect(JSON.parse(init?.body as string)).toMatchObject({
			to: CONTACT_EMAIL,
			reply_to: "ada@company.com",
			subject: "New message",
			text: "Hello!\n\nAda Lovelace <ada@company.com>",
		});
	});

	it("reports an email refused by Resend", async () => {
		fetchMock.mockResolvedValue(Response.json({ name: "validation_error", message: "Bad request" }, { status: 422 }));

		expect(await createNotifier("re_test", "New message")(row)).toBe(false);
		expect(console.error).toHaveBeenCalledWith(expect.stringContaining("validation_error"));
	});
});
