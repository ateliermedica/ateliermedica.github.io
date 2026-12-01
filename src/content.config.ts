import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Nieuwsberichten: één Markdown-bestand per bericht in src/content/nieuws/
const nieuws = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/nieuws' }),
  schema: z.object({
    titel: z.string(),
    datum: z.coerce.date(), // een datum in de toekomst = bericht verschijnt pas op die dag
    samenvatting: z.string(),
  }),
});

export const collections = { nieuws };
