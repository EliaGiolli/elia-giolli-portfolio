import { describe, expect, it } from "vitest";
import { ui } from "../../../core/config/i18n/ui";
import { fillPlaceholders, resolveLang, useTranslations } from "./translations";

describe("resolveLang", () => {
	it("falls back to English while Astro has no locale", () => {
		expect(resolveLang(undefined)).toBe("en");
	});

	it("keeps a language the dictionary knows", () => {
		expect(resolveLang("en")).toBe("en");
	});

	it("falls back to English for a language without a dictionary", () => {
		expect(resolveLang("fr")).toBe("en");
		expect(resolveLang("toString")).toBe("en");
	});
});

describe("fillPlaceholders", () => {
	it("replaces every placeholder with its value", () => {
		expect(fillPlaceholders("Metrics for {title} ({count})", { title: "NexCoin", count: 3 })).toBe("Metrics for NexCoin (3)");
	});

	it("leaves a placeholder without a value untouched", () => {
		expect(fillPlaceholders("Write me at {email}")).toBe("Write me at {email}");
	});
});

describe("useTranslations", () => {
	const t = useTranslations(undefined);

	it("returns the English string for a key", () => {
		expect(t("nav.about")).toBe("About");
	});

	it("fills the placeholders", () => {
		expect(t("caseStudies.metricsOf", { title: "NexCoin" })).toBe("Metrics for NexCoin");
	});

	it("has no empty strings in the dictionary", () => {
		for (const [key, text] of Object.entries(ui.en)) {
			expect(text.trim(), key).not.toBe("");
		}
	});
});
