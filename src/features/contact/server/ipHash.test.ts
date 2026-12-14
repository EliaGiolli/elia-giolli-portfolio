import { describe, expect, it } from "vitest";
import { hashIp } from "./ipHash";

describe("hashIp", () => {
	it("gives the same code to the same address, without showing it", () => {
		const hash = hashIp("203.0.113.7", "secret");

		expect(hash).toBe(hashIp("203.0.113.7", "secret"));
		expect(hash).toMatch(/^[0-9a-f]{64}$/);
	});

	it("changes with the address and with the secret", () => {
		const hash = hashIp("203.0.113.7", "secret");

		expect(hashIp("203.0.113.8", "secret")).not.toBe(hash);
		expect(hashIp("203.0.113.7", "another secret")).not.toBe(hash);
	});
});
