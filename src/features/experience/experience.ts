export interface Job {
	role: string;
	company: string;
	period: string;
	results: readonly string[];
}

// Newest first. Copy from the marketing note, section "Esperienza".
export const jobs: readonly Job[] = [
	{
		role: "IT Help Desk Agent",
		company: "Var Group, Empoli",
		period: "Dec 2025",
		results: [
			"Remote first-level support for warehouses and dealerships across the Volkswagen/MAN logistics network, tracked in ServiceNow.",
			"Investigated issues in proprietary software (Cross, ElsaPro, PetrA): read the internal docs first, then reproduced the problem live with the user over TeamViewer.",
			"Wrote up each case, reviewed it with a senior colleague, then fixed it step by step or escalated it to second-level support.",
		],
	},
	{
		role: "Ground Steward",
		company: "Aviapartner, Pisa airport",
		period: "2022 · 2024",
		results: [
			"Assisted international passengers with delayed or missing baggage, in four languages.",
			"During a storm that stopped ramp operations, checked with the ramp agents and kept the passengers of my flights updated until baggage delivery resumed.",
		],
	},
];
