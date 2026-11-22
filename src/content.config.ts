import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const articles = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/articles' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    author: z.string().default('Rafael Coutinho'),
    date: z.coerce.date(),
    // Research program the article belongs to, shown as a tag in listings.
    program: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { articles };
