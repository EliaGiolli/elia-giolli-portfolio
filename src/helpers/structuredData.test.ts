import { describe, expect, it } from "vitest";
import { buildBreadcrumbSchema, buildPersonSchema } from "./structuredData";

describe("buildPersonSchema", () => {
	const person = {
		name: "Elia Giolli",
		jobTitle: "Technical SEO & Analytics specialist",
		description: "Da front-end developer a SEO.",
		url: "https://example.test/",
		image: "https://example.test/photo.jpg",
		sameAs: ["https://www.linkedin.com/in/eliagiolli/", "https://github.com/EliaGiolli"],
		knowsAbout: ["Technical SEO", "Google Analytics 4"],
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
