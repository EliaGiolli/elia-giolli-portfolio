export interface MetricDisplay {
	text: string;
	filled: boolean;
}

/**
 * What a MetricTile shows. Missing or blank values become the placeholder (from the dictionary,
 * shown until real data exists: numbers are never invented); 0 is a real measurement.
 */
export function formatMetricValue(value: string | number | null | undefined, placeholder: string): MetricDisplay {
	if (value === null || value === undefined) return { text: placeholder, filled: false };
	if (typeof value === "number") {
		return Number.isFinite(value) ? { text: String(value), filled: true } : { text: placeholder, filled: false };
	}

	const text = value.trim();
	if (text === "" || text === placeholder) return { text: placeholder, filled: false };
	return { text, filled: true };
}
