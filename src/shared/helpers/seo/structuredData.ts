/**
 * schema.org JSON-LD builders. Search engines read these to understand who the author is
 * and what each page contains, so they are built from content data, not from markup.
 */

type JsonLd = Record<string, unknown>;

interface PersonSchemaInput {
	name: string;
	jobTitle: string;
	description: string;
	url: string;
	image: string;
	sameAs: string[];
	knowsAbout: string[];
}

export function buildPersonSchema(person: PersonSchemaInput): JsonLd {
	return {
		"@context": "https://schema.org",
		"@type": "Person",
		...person,
	};
}

interface BreadcrumbItem {
	name: string;
	url: string;
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): JsonLd {
	return {
		"@context": "https://schema.org",
		"@type": "BreadcrumbList",
		itemListElement: items.map((item, index) => ({
			"@type": "ListItem",
			position: index + 1,
			name: item.name,
			item: item.url,
		})),
	};
}
