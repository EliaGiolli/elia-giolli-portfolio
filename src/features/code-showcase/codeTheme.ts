import type { ShikiConfig } from "astro";

type ShikiTheme = Exclude<NonNullable<ShikiConfig["theme"]>, string>;
type ShikiTransformer = NonNullable<ShikiConfig["transformers"]>[number];

// Shiki theme of the code window: design tokens, plus a muted sage for strings that exists only here.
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

/**
 * Lays the code out as rows: the number each line has in its file, then the code, with the rows in
 * `highlighted` (1-based positions) on surface-2. The numbers are decorative and stay out of a copy.
 */
export function codeRows(startLine: number, highlighted: readonly number[]): ShikiTransformer {
	return {
		name: "code-rows",
		pre(node) {
			this.addClassToHast(node, "py-4 font-mono text-[13px] leading-[1.65] [tab-size:2] focus-visible:-outline-offset-2");
		},
		code(node) {
			// Grid drops the line breaks between rows and lets every background reach the longest line.
			this.addClassToHast(node, "grid w-max min-w-full");
		},
		line(node, line) {
			this.addClassToHast(node, "pr-5 pl-3");
			const isHighlighted = highlighted.includes(line);
			if (isHighlighted) this.addClassToHast(node, "bg-surface-2");
			// Both number colours reach 4.5:1 on their row; text-muted would not on surface-2.
			const numberColor = isHighlighted ? "text-text-body" : "text-text-muted";
			node.children.unshift({
				type: "element",
				tagName: "span",
				properties: { class: `mr-5 inline-block w-7 text-right ${numberColor} select-none`, ariaHidden: "true" },
				children: [{ type: "text", value: String(startLine + line - 1) }],
			});
		},
	};
}
