import { defineCollection, z } from "astro:content";
import { glob } from "astro/loaders";

const work = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/work" }),
  schema: ({ image }) =>
    z.object({
      // Headline: says the problem and the answer in one subtle line.
      title: z.string(),
      client: z.string(),
      // Shown in the case-study header when set.
      role: z.string().optional(),
      team: z.string().optional(),
      // What it is, so the line above the title gives the title its context.
      product: z.string(),
      description: z.string(),
      date: z.coerce.date(),
      // Position in work lists (1 = first). Projects without one go after, newest first.
      order: z.number().optional(),
      // Lives in src/assets so Astro can generate resized versions.
      cover: image().optional(),
      // A clean product screen used for the tiles in work lists (same treatment for every project).
      thumb: image().optional(),
      featured: z.boolean().default(true),
    }),
});

export const collections = { work };
