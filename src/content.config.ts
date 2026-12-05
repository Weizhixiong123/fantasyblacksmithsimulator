import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string(),
    breadcrumbLabel: z.string(),
    description: z.string(),
    indexTitle: z.string(),
    indexSummary: z.string(),
    order: z.number(),
    shortVersion: z.string(),
    extraAnswer: z.string().optional(),
    reviewNote: z.string(),
    nextReads: z.array(
      z.object({
        title: z.string(),
        href: z.string(),
      })
    ),
  }),
});

export const collections = { guides };
