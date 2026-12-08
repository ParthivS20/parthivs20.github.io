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
      period: z.string(),
      role: z.string().optional(),
      tags: z.array(z.enum(['Mechanical', 'Electrical', 'Software'])),
      order: z.number(), // lower shows first
      cover: image().optional(),
      coverAlt: z.string().optional(),
      photos: z.array(z.object({ src: image(), caption: z.string() })).default([]),
      draft: z.boolean().default(false), // true hides it from the site
    }),
});

export const collections = { projects };
