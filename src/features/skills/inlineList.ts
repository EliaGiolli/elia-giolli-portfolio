/** Inline lists use the middle dot: "Angular · React · Next.js". Blank items are dropped. */
export function joinInline(items: readonly string[]): string {
	return items.map((item) => item.trim()).filter(Boolean).join(" · ");
}
