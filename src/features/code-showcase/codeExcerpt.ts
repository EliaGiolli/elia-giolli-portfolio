export interface CodeExcerpt {
	code: string;
	/** Line numbers in the source file, 1-based and inclusive. */
	startLine: number;
	endLine: number;
}

/**
 * The lines of a source file from the first one containing `from` to the next one containing `to`.
 * Throws when a marker is gone, so a refactor of the file fails the build instead of showing the
 * wrong code.
 */
export function codeExcerpt(source: string, { from, to }: { from: string; to: string }): CodeExcerpt {
	const lines = source.split(/\r?\n/);
	const start = lines.findIndex((line) => line.includes(from));
	if (start === -1) throw new Error(`Code excerpt: no line contains "${from}".`);
	const end = lines.findIndex((line, index) => index >= start && line.includes(to));
	if (end === -1) throw new Error(`Code excerpt: no line after "${from}" contains "${to}".`);

	return { code: lines.slice(start, end + 1).join("\n"), startLine: start + 1, endLine: end + 1 };
}

/** Positions (1-based, within the excerpt) of the lines that declare one of these properties. */
export function propertyLines(code: string, properties: readonly string[]): number[] {
	const lines = code.split("\n").map((line) => line.trim());
	return properties.map((property) => {
		const index = lines.findIndex((line) => line.startsWith(`${property}:`));
		if (index === -1) throw new Error(`Code excerpt: no property "${property}" to highlight.`);
		return index + 1;
	});
}
