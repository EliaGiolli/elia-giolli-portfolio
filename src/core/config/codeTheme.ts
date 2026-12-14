import type { ShikiConfig } from "astro";

type ShikiTheme = Exclude<NonNullable<ShikiConfig["theme"]>, string>;

// Shiki theme of the code window and of the code in Markdown: design tokens, plus a muted sage for strings that exists only here.
// Keywords in accent, property and constant names in text, comments muted, the rest in text-body.
export const codeTheme: ShikiTheme = {
	name: "elia-giolli",
	type: "dark",
	colors: {
		"editor.background": "var(--color-surface)",
		"editor.foreground": "var(--color-text-body)",
	},
	settings: [
		{ scope: ["keyword.control", "keyword.operator.new", "storage"], settings: { foreground: "var(--color-accent)" } },
		{ scope: ["meta.object-literal.key", "variable.other.constant"], settings: { foreground: "var(--color-text)" } },
		{ scope: ["string"], settings: { foreground: "#b9c6a3" } },
		{ scope: ["comment", "punctuation.definition.comment"], settings: { foreground: "var(--color-text-muted)" } },
	],
};
