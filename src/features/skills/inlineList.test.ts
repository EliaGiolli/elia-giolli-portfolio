import { describe, expect, it } from "vitest";
import { joinInline } from "./inlineList";

describe("joinInline", () => {
	it("separates the items with a middle dot", () => {
		expect(joinInline(["Angular", "React", "Next.js"])).toBe("Angular · React · Next.js");
	});

	it("returns a single item unchanged and an empty list as an empty string", () => {
		expect(joinInline(["Angular"])).toBe("Angular");
		expect(joinInline([])).toBe("");
	});

	it("drops blank items instead of printing a dangling dot", () => {
		expect(joinInline(["HTML", "  ", "", " CSS "])).toBe("HTML · CSS");
	});
});
