import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const blog = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/blog" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    excerpt: z.string(),
    summary: z.string().optional(),
    category: z.enum(["حقوقی", "خانواده", "کیفری", "قراردادها"]),
    categoryLabel: z.string(),
    date: z.string(),
    isoDate: z.string(),
    readingTime: z.number(),
    image: z.string(),
    featured: z.boolean().default(false),
  }),
});

export const collections = { blog };
