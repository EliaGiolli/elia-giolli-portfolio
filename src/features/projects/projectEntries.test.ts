import { describe, expect, it } from "vitest";
import { featuredProjects, nextProject, projectStatus, sortedProjects } from "./projectEntries";

const entry = (id: string, order: number, { featured = false, draft = false } = {}) => ({ id, data: { order, featured, draft } });

const entries = [
	entry("clockwise", 3, { featured: true }),
	entry("jobtracker", 9),
	entry("nexcoin", 1, { featured: true }),
	entry("draft", 2, { featured: true, draft: true }),
	entry("colles-taciti", 7),
];

const ids = (list: readonly { id: string }[]) => list.map((item) => item.id);

describe("sortedProjects", () => {
	it("sorts by order, first one first", () => {
		expect(ids(sortedProjects(entries))).toEqual(["nexcoin", "clockwise", "colles-taciti", "jobtracker"]);
	});

	it("leaves drafts out of the build and keeps them in development", () => {
		expect(ids(sortedProjects(entries))).not.toContain("draft");
		expect(ids(sortedProjects(entries, true))).toEqual(["nexcoin", "draft", "clockwise", "colles-taciti", "jobtracker"]);
	});

	it("does not reorder the collection it receives", () => {
		const before = ids(entries);
		sortedProjects(entries);
		expect(ids(entries)).toEqual(before);
	});
});

describe("featuredProjects", () => {
	it("keeps only featured projects, in order", () => {
		expect(ids(featuredProjects(entries))).toEqual(["nexcoin", "clockwise"]);
		expect(ids(featuredProjects(entries, true))).toEqual(["nexcoin", "draft", "clockwise"]);
	});
});

describe("projectStatus", () => {
	it("reads Live demo when there is a demo", () => {
		expect(projectStatus({ inProgress: false, demoUrl: "https://dashboard-crypto-next.vercel.app" })).toBe("liveDemo");
	});

	it("reads Code only without a demo", () => {
		expect(projectStatus({ inProgress: false })).toBe("codeOnly");
	});

	it("reads In progress for work in progress, even with a demo", () => {
		expect(projectStatus({ inProgress: true, demoUrl: "https://jobtracker-three-ashen.vercel.app" })).toBe("inProgress");
	});
});

describe("nextProject", () => {
	const sorted = sortedProjects(entries);

	it("returns the project that follows in the list", () => {
		expect(nextProject(sorted, "nexcoin")?.id).toBe("clockwise");
	});

	it("returns nothing after the last project or for an unknown id", () => {
		expect(nextProject(sorted, "jobtracker")).toBeUndefined();
		expect(nextProject(sorted, "missing")).toBeUndefined();
	});
});
