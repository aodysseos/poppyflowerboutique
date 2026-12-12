import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const products = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/products' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** Price in EUR. Leave empty for "Price on request". */
      price: z.number().nullable().optional(),
      /** Units in stock. Leave empty for unlimited. 0 = sold out. */
      stock: z.number().int().nullable().optional(),
      status: z.enum(['available', 'sold-out', 'hidden']).default('available'),
      categories: z.array(z.string()).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(0),
      images: z.array(z.object({ src: image(), alt: z.string().default('') })).min(1),
      summary: z.string().default(''),
      tags: z.array(z.string()).default([]),
      seoTitle: z.string().default(''),
      seoDescription: z.string().default(''),
      sku: z.string().default(''),
      addedOn: z.coerce.date().optional(),
    }),
});

const categories = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/categories' }),
  schema: z.object({
    name: z.string(),
    heading: z.string().default(''),
    intro: z.string().default(''),
    seoTitle: z.string().default(''),
    seoDescription: z.string().default(''),
    /** Cover image file name in src/assets/site (falls back to the first product's photo) */
    image: z.string().default(''),
    tagline: z.string().default(''),
    showInMenu: z.boolean().default(true),
    order: z.number().default(0),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    seoTitle: z.string().default(''),
    seoDescription: z.string().default(''),
  }),
});

export const collections = { products, categories, pages };
