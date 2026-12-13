import { z } from "astro/zod";
import { CORE_TECHS } from "../config/projects";

// Frontmatter of a project (src/content/projects/*.md). The first lines show on the homepage, in the
// code window (features/code-showcase): keep them under 70 characters.
export const projectSchema = z.object({
	title: z.string().min(1),
	// Card copy and meta description, so 170 characters at most.
	description: z.string().min(1).max(170),
	// Opens the project page; without it the description does.
	tagline: z.string().min(1).optional(),
	// Drives the ?tech= filter.
	coreTech: z.enum(CORE_TECHS),
	// The chips on the card; the project page lists the whole stack.
	technologies: z.array(z.string().min(1)).min(2).max(4),
	stack: z.array(z.string().min(1)).min(1),
	role: z.string().min(1),
	year: z.number().int().min(2020),
	// The project page, in reading order: what it does → highlights → lessons (paragraphs).
	summary: z.array(z.string().min(1)).min(1).max(3),
	highlights: z.array(z.string().min(1)).min(3).max(5),
	// "What I would do differently". Optional: only where there is a real story to tell.
	lessons: z.array(z.string().min(1)).optional(),
	githubUrl: z.url(),
	demoUrl: z.url().optional(),
	inProgress: z.boolean().default(false),
	// Shown on the homepage; `order` sorts every list (1 = first).
	featured: z.boolean().default(false),
	order: z.number().int().positive(),
	draft: z.boolean().default(false),
});
