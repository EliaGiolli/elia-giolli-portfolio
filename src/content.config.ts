import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";
import { CORE_TECHS } from "./core/config/projects";

const projectsCollection = defineCollection({
    loader: glob({ pattern: "**/*.md", base: "./src/content/projects" }),
    schema: z.object({
        title: z.string().min(1),
        // One line on what the project does: card copy and meta description.
        description: z.string().min(1),
        // Drives the ?tech= filter.
        coreTech: z.enum(CORE_TECHS),
        // The 2–4 chips on the card; the project page lists the whole stack.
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
    }),
});

const caseStudiesCollection = defineCollection({
    loader: glob({
        pattern: "**/*.md",
        base: './src/content/case-studies'
    }),
    schema: z.object({
        title: z.string(),
        // Used as meta description and card copy: keep it around 150 characters.
        description: z.string().max(170),
        pubDate: z.date(),
        tags: z.array(z.string()),
        // The three steps shown above the full write-up.
        challenge: z.string(),
        approach: z.string(),
        result: z.string(),
        // Measured results shown as MetricTiles. Leave `value` out until the data exists:
        // the tile then reads "[in arrivo]". Never put estimated numbers here.
        metrics: z.array(z.object({
            label: z.string().min(1),
            value: z.string().optional(),
        })).max(6).default([]),
        githubUrl: z.url().optional(),
        liveUrl: z.url().optional(),
        draft: z.boolean().default(false),
    })
});

export const collections = {
    projects: projectsCollection,
    caseStudies: caseStudiesCollection,
}
