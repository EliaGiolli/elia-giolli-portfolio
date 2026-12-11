import { describe, expect, it } from "vitest";
import { formatMetricValue } from "./metrics";

const METRIC_PLACEHOLDER = "[coming soon]";

describe("formatMetricValue", () => {
	it("shows the placeholder while the value is missing", () => {
		expect(formatMetricValue(undefined, METRIC_PLACEHOLDER)).toEqual({ text: METRIC_PLACEHOLDER, filled: false });
		expect(formatMetricValue(null, METRIC_PLACEHOLDER)).toEqual({ text: METRIC_PLACEHOLDER, filled: false });
	});

	it("treats blank strings as missing", () => {
		expect(formatMetricValue("", METRIC_PLACEHOLDER)).toEqual({ text: METRIC_PLACEHOLDER, filled: false });
		expect(formatMetricValue("   ", METRIC_PLACEHOLDER)).toEqual({ text: METRIC_PLACEHOLDER, filled: false });
	});

	it("does not mark the placeholder itself as a filled value", () => {
		expect(formatMetricValue("[coming soon]", METRIC_PLACEHOLDER).filled).toBe(false);
	});

	it("keeps 0 as a real measurement", () => {
		expect(formatMetricValue(0, METRIC_PLACEHOLDER)).toEqual({ text: "0", filled: true });
		expect(formatMetricValue("0", METRIC_PLACEHOLDER)).toEqual({ text: "0", filled: true });
	});

	it("rejects numbers that are not measurements", () => {
		expect(formatMetricValue(Number.NaN, METRIC_PLACEHOLDER).filled).toBe(false);
		expect(formatMetricValue(Number.POSITIVE_INFINITY, METRIC_PLACEHOLDER).filled).toBe(false);
	});

	it("reports real values as they are, trimmed", () => {
		expect(formatMetricValue(" 1,8 s ", METRIC_PLACEHOLDER)).toEqual({ text: "1,8 s", filled: true });
		expect(formatMetricValue(1240, METRIC_PLACEHOLDER)).toEqual({ text: "1240", filled: true });
	});
});
