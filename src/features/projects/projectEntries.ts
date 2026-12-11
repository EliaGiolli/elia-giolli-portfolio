interface ProjectEntry {
	data: {
		order: number;
		featured: boolean;
		draft: boolean;
	};
}

/**
 * Projects in the order the frontmatter `order` sets (1 = first). Drafts show in `astro dev`
 * so they can be previewed, and never reach the build.
 */
export function sortedProjects<T extends ProjectEntry>(entries: readonly T[], includeDrafts: boolean = false): T[] {
	return entries
		.filter((entry) => includeDrafts || !entry.data.draft)
		.sort((first, second) => first.data.order - second.data.order);
}

/** The homepage selection: featured projects only, in the same order. */
export function featuredProjects<T extends ProjectEntry>(entries: readonly T[], includeDrafts: boolean = false): T[] {
	return sortedProjects(entries, includeDrafts).filter((entry) => entry.data.featured);
}

export type ProjectStatus = "inProgress" | "liveDemo" | "codeOnly";

/** The status line of a card: work in progress wins over the demo, which wins over code only. */
export function projectStatus(data: { inProgress: boolean; demoUrl?: string | undefined }): ProjectStatus {
	if (data.inProgress) return "inProgress";
	return data.demoUrl ? "liveDemo" : "codeOnly";
}

/** The project after `id` in an already sorted list, for the "Next project" link; none after the last one. */
export function nextProject<T extends { id: string }>(sorted: readonly T[], id: string): T | undefined {
	const index = sorted.findIndex((entry) => entry.id === id);
	return index === -1 ? undefined : sorted[index + 1];
}
