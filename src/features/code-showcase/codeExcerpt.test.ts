import { describe, expect, it } from "vitest";
import { codeExcerpt, propertyLines } from "./codeExcerpt";

const source = ['import { z } from "zod";', "", "export const schema = z.object({", "\ttitle: z.string(),", "\t// Filter id.", "\ttech: z.string(),", "\tyear: z.number(),", "});"].join("\n");

describe("codeExcerpt", () => {
	it("returns the lines between the markers, with their numbers in the file", () => {
		expect(codeExcerpt(source, { from: "export const schema", to: "tech:" })).toEqual({
			code: "export const schema = z.object({\n\ttitle: z.string(),\n\t// Filter id.\n\ttech: z.string(),",
			startLine: 3,
			endLine: 6,
		});
	});

	it("reads files with Windows line endings the same way", () => {
		const markers = { from: "export const schema", to: "tech:" };

		expect(codeExcerpt(source.replaceAll("\n", "\r\n"), markers)).toEqual(codeExcerpt(source, markers));
	});

	it("looks for the end only after the start", () => {
		expect(codeExcerpt(source, { from: "title:", to: "z" }).endLine).toBe(4);
		expect(() => codeExcerpt(source, { from: "year:", to: "title:" })).toThrow(/no line after "year:"/);
	});

	it("fails when the start marker is gone", () => {
		expect(() => codeExcerpt(source, { from: "export const renamed", to: "year:" })).toThrow(/no line contains/);
	});
});

describe("propertyLines", () => {
	const { code } = codeExcerpt(source, { from: "export const schema", to: "year:" });

	it("finds the line of each property within the excerpt", () => {
		expect(propertyLines(code, ["tech", "year"])).toEqual([4, 5]);
	});

	it("fails when a property is gone", () => {
		expect(() => propertyLines(code, ["techs"])).toThrow(/no property "techs"/);
	});
});
