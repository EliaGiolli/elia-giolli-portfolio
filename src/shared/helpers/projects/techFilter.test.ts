import { describe, expect, it } from "vitest";
import { homeProjectsPath, matchesTech, parseTechParam, techNames, techPath, techUrl, toggleTech } from "./techFilter";

describe("parseTechParam", () => {
	it("reads one or more technologies from ?tech=", () => {
		expect(parseTechParam("?tech=angular")).toEqual(["angular"]);
		expect(parseTechParam("?tech=react,nextjs")).toEqual(["react", "nextjs"]);
	});

	it("puts them in filter order and drops duplicates", () => {
		expect(parseTechParam("?tech=astro,angular,astro")).toEqual(["angular", "astro"]);
	});

	it("ignores unknown ids, spaces and case", () => {
		expect(parseTechParam("?tech=vue, React ,nextdotjs")).toEqual(["react"]);
	});

	it("selects nothing without the parameter or with an empty one", () => {
		expect(parseTechParam("")).toEqual([]);
		expect(parseTechParam("?tech=")).toEqual([]);
		expect(parseTechParam("?utm_source=linkedin")).toEqual([]);
	});

	it("reads a comma written as %2C", () => {
		expect(parseTechParam("?tech=angular%2Creact")).toEqual(["angular", "react"]);
	});
});

describe("toggleTech", () => {
	it("adds a technology and keeps the filter order", () => {
		expect(toggleTech(["react"], "angular")).toEqual(["angular", "react"]);
	});

	it("removes a technology that is already selected", () => {
		expect(toggleTech(["angular", "react"], "angular")).toEqual(["react"]);
	});
});

describe("matchesTech", () => {
	it("shows every project when nothing is selected", () => {
		expect(matchesTech([], "astro")).toBe(true);
	});

	it("shows the projects of any selected technology", () => {
		expect(matchesTech(["angular", "react"], "react")).toBe(true);
		expect(matchesTech(["angular", "react"], "nextjs")).toBe(false);
	});
});

describe("techUrl", () => {
	it("writes the selection in the query and keeps the hash", () => {
		expect(techUrl("https://example.com/#projects", ["angular", "react"])).toBe("https://example.com/?tech=angular,react#projects");
	});

	it("removes the parameter when nothing is selected and keeps the others", () => {
		expect(techUrl("https://example.com/projects/?tech=astro&utm_source=cv", [])).toBe("https://example.com/projects/?utm_source=cv");
	});
});

describe("techPath", () => {
	it("adds the selection to a path", () => {
		expect(techPath("/projects/", ["astro"])).toBe("/projects/?tech=astro");
		expect(techPath("/projects/", [])).toBe("/projects/");
	});
});

describe("homeProjectsPath", () => {
	it("opens the homepage projects filtered by the selection", () => {
		expect(homeProjectsPath(["angular"])).toBe("/?tech=angular#projects");
	});

	it("drops the filter when nothing is selected", () => {
		expect(homeProjectsPath([])).toBe("/#projects");
	});
});

describe("techNames", () => {
	it("lists the selected names as alternatives", () => {
		expect(techNames(["astro"])).toBe("Astro");
		expect(techNames(["angular", "nextjs"])).toBe("Angular or Next.js");
	});
});
