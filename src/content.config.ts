import { glob } from "astro/loaders";
import { defineCollection } from "astro:content";
import { caseStudySchema } from "./core/schemas/caseStudySchema";
import { projectSchema } from "./core/schemas/projectSchema";

// Wiring only: where each collection's files live and which schema checks them.
// The schemas live in ./core/schemas/, one per collection, with their tests.
const projectsCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: projectSchema,
});

const caseStudiesCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/case-studies" }),
    schema: caseStudySchema,
});

export const collections = {
    projects: projectsCollection,
    caseStudies: caseStudiesCollection,
}
