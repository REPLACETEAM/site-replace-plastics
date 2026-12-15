import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Fiches produits. Version française : src/content/produits, version anglaise : src/content/produits-en (même nom de fichier).
const schemaProduit = z.object({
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
});

// Pages applications (agriculture, logistique...). Français : src/content/applications, anglais : src/content/applications-en.
const schemaApplication = z.object({
  titre: z.string(),
  ordre: z.number().default(0),
  image: z.string(),
  resume: z.string(),
  usage_devis: z.string(),
  produits: z.array(z.string()).default([]),
  blocs: z.array(z.object({ titre: z.string(), texte: z.string() })).default([]),
  exemples: z.array(z.string()).default([]),
  galerie: z.array(z.object({ image: z.string(), legende: z.string() })).default([]),
  lien: z.object({ texte: z.string(), url: z.string() }).optional(),
});

const produits = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/produits' }), schema: schemaProduit });
const produitsEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/produits-en' }), schema: schemaProduit });
const applications = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/applications' }), schema: schemaApplication });
const applicationsEn = defineCollection({ loader: glob({ pattern: '*.md', base: './src/content/applications-en' }), schema: schemaApplication });

const actualites = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/actualites' }),
  schema: z.object({
    titre: z.string(),
    date: z.coerce.date(),
    resume: z.string(),
    image: z.string().optional(),
  }),
});

export const collections = { produits, produitsEn, applications, applicationsEn, actualites };
