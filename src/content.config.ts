import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      summary: z.string().nullish(),
      cover: z.preprocess(
        (val) => (val === '' || val === null ? undefined : val),
        image().optional()
      ),
      tags: z.preprocess(
        (val) => (Array.isArray(val) ? val.filter(Boolean) : []),
        z.array(z.string())
      ),
      draft: z.preprocess((val) => Boolean(val), z.boolean()).default(false),
    }),
});

export const collections = { posts };
