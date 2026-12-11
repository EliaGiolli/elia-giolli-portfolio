import { describe, expect, it } from "vitest";
import { buildBreadcrumbSchema, buildPersonSchema, buildProjectSchema } from "./structuredData";

describe("buildPersonSchema", () => {
	const person = {
		name: "Elia Giolli",
		jobTitle: "Front-end Developer",
		description: "Front-end developer building accessible interfaces.",
		url: "https://example.test/",
		sameAs: ["https://www.linkedin.com/in/eliagiolli/", "https://github.com/EliaGiolli"],
		knowsAbout: ["Angular", "Accessibility"],
	};

	it("describes a schema.org Person", () => {
		const schema = buildPersonSchema(person);

		expect(schema["@context"]).toBe("https://schema.org");
		expect(schema["@type"]).toBe("Person");
	});

	it("passes every field through unchanged", () => {
		expect(buildPersonSchema(person)).toMatchObject(person);
	});
});

describe("buildBreadcrumbSchema", () => {
	const items = [
		{ name: "Home", url: "https://example.test/" },
		{ name: "Blog", url: "https://example.test/blog/" },
		{ name: "Articolo", url: "https://example.test/blog/articolo/" },
	];

	it("describes a BreadcrumbList", () => {
		expect(buildBreadcrumbSchema(items)["@type"]).toBe("BreadcrumbList");
	});

	it("numbers the items from 1, in order", () => {
		const list = buildBreadcrumbSchema(items).itemListElement as Array<Record<string, unknown>>;

		expect(list.map((item) => item.position)).toEqual([1, 2, 3]);
		expect(list[2]).toEqual({ "@type": "ListItem", position: 3, name: "Articolo", item: "https://example.test/blog/articolo/" });
	});

	it("handles an empty trail", () => {
		expect(buildBreadcrumbSchema([]).itemListElement).toEqual([]);
	});
});

describe("buildProjectSchema", () => {
	const project = {
		name: "NexCoin",
		description: "A crypto market dashboard.",
		url: "https://example.test/projects/nexcoin/",
		codeRepository: "https://github.com/EliaGiolli/dashboard-crypto-next",
		year: 2026,
		keywords: ["Next.js 16", "TypeScript"],
		author: { name: "Elia Giolli", url: "https://example.test/" },
	};

	it("describes the code as SoftwareSourceCode by its author", () => {
		const schema = buildProjectSchema(project);

		expect(schema).toMatchObject({
			"@context": "https://schema.org",
			"@type": "SoftwareSourceCode",
			name: "NexCoin",
			url: "https://example.test/projects/nexcoin/",
			codeRepository: "https://github.com/EliaGiolli/dashboard-crypto-next",
			dateCreated: "2026",
			keywords: ["Next.js 16", "TypeScript"],
			author: { "@type": "Person", name: "Elia Giolli", url: "https://example.test/" },
		});
	});

	it("leaves out the demo, the image and the status when there are none", () => {
		const schema = buildProjectSchema(project);

		expect(schema).not.toHaveProperty("targetProduct");
		expect(schema).not.toHaveProperty("image");
		expect(schema).not.toHaveProperty("creativeWorkStatus");
	});

	it("adds the live demo as a WebApplication, the screenshot and the work-in-progress status", () => {
		const schema = buildProjectSchema({
			...project,
			demoUrl: "https://dashboard-crypto-next.vercel.app",
			image: "https://example.test/_astro/nexcoin.png",
			inProgress: true,
		});

		expect(schema.targetProduct).toEqual({ "@type": "WebApplication", name: "NexCoin", url: "https://dashboard-crypto-next.vercel.app" });
		expect(schema.image).toBe("https://example.test/_astro/nexcoin.png");
		expect(schema.creativeWorkStatus).toBe("In progress");
	});
});

