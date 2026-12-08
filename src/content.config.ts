import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({
    pattern: '*/index.md',
    base: './src/content/projects',
    generateId: ({ entry }) => entry.split('/')[0],
  }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      period: z.string().optional(),
      advisor: z.string().optional(),
      role: z.string().optional(),
      order: z.number(), // lower shows first
      cover: image().optional(),
      coverAlt: z.string().optional(),
      photos: z.array(z.object({ src: image(), caption: z.string() })).default([]),
      noImages: z.boolean().default(false), // true shows no photo boxes on the project page
      draft: z.boolean().default(false), // true hides it from the site
    }),
});

export const collections = { projects };
