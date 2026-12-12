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

/** Occasion & service landing pages, e.g. /wedding-flowers-limassol (URL = file name) */
const landing = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/landing' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      menuLabel: z.string(),
      kicker: z.string().default(''),
      intro: z.string(),
      image: image(),
      imageAlt: z.string().default(''),
      seoTitle: z.string(),
      seoDescription: z.string(),
      serviceType: z.string().default(''),
      waMessage: z.string().default('Hi, I’d like to ask about flowers'),
      ctaLabel: z.string().default('Ask us on WhatsApp'),
      highlights: z.array(z.object({ title: z.string(), text: z.string() })).default([]),
      productsHeading: z.string().default(''),
      products: z.array(z.string()).default([]),
      category: z.string().default(''),
      faqs: z.array(z.object({ q: z.string(), a: z.string() })).default([]),
      order: z.number().default(0),
    }),
});

export const collections = { products, categories, pages, landing };
