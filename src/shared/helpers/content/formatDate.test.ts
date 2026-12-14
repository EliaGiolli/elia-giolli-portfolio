import { describe, expect, it } from "vitest";
import { formatDate, formatShortDate } from "./formatDate";

describe("formatDate", () => {
	it("formats a date in English, day month year", () => {
		expect(formatDate(new Date("2026-10-06T12:00:00.000Z"))).toBe("6 October 2026");
	});

	it("accepts an ISO string", () => {
		expect(formatDate("2026-01-15T12:00:00.000Z")).toBe("15 January 2026");
	});

	it("keeps the frontmatter day at UTC midnight, whatever the build time zone", () => {
		expect(formatDate(new Date("2026-10-06T00:00:00.000Z"))).toBe("6 October 2026");
		expect(formatDate(new Date("2026-10-06T23:59:59.000Z"))).toBe("6 October 2026");
	});

	it("rejects an invalid date", () => {
		expect(() => formatDate("not a date")).toThrow(RangeError);
	});
});

describe("formatShortDate", () => {
	it("abbreviates the month for the card date column", () => {
		expect(formatShortDate(new Date("2026-10-06T00:00:00.000Z"))).toBe("6 Oct 2026");
		expect(formatShortDate("2026-01-15")).toBe("15 Jan 2026");
	});

	it("does not slip to the previous day at UTC midnight", () => {
		expect(formatShortDate(new Date("2026-01-01T00:00:00.000Z"))).toBe("1 Jan 2026");
	});

	it("rejects an invalid date", () => {
		expect(() => formatShortDate("tomorrow")).toThrow(RangeError);
		expect(() => formatShortDate(new Date(Number.NaN))).toThrow(RangeError);
	});
});
