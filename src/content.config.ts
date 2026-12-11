import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { defineCollection } from "astro:content";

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
    caseStudies: caseStudiesCollection,
}
