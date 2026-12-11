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

interface ProjectSchemaInput {
	name: string;
	description: string;
	/** The project page. */
	url: string;
	codeRepository: string;
	demoUrl?: string | undefined;
	year: number;
	keywords: readonly string[];
	author: { name: string; url: string };
	/** Absolute URL of the screenshot. */
	image?: string | undefined;
	inProgress?: boolean | undefined;
}

/**
 * A portfolio project as SoftwareSourceCode: the code on GitHub, and the live demo, when there
 * is one, as the WebApplication it produces.
 */
export function buildProjectSchema(project: ProjectSchemaInput): JsonLd {
	return {
		"@context": "https://schema.org",
		"@type": "SoftwareSourceCode",
		name: project.name,
		description: project.description,
		url: project.url,
		codeRepository: project.codeRepository,
		dateCreated: String(project.year),
		keywords: [...project.keywords],
		author: { "@type": "Person", ...project.author },
		...(project.image ? { image: project.image } : {}),
		...(project.demoUrl ? { targetProduct: { "@type": "WebApplication", name: project.name, url: project.demoUrl } } : {}),
		...(project.inProgress ? { creativeWorkStatus: "In progress" } : {}),
	};
}
