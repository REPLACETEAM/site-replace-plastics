import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const produits = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/produits' }),
  schema: z.object({
    titre: z.string(),
    ordre: z.number().default(0),
    accroche: z.string(),
    image: z.string(),
    galerie: z.array(z.string()).default([]),
    sections: z.array(z.object({ section: z.string(), longueurs: z.string() })),
    couleurs: z.string(),
    usages: z.array(z.string()),
    caracteristiques: z.array(z.string()),
    distinctions: z.array(z.string()).default([]),
  }),
});

const actualites = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/actualites' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    resume: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { produits, actualites };
