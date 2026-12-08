import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/** 套餐计费周期：严格限定月付、年付、一次性，渲染时统一按此顺序排列 */
const planSchema = z.object({
  planName: z.string(),
  price: z.number(),
  currency: z.literal('CNY').default('CNY'),
  traffic: z.string(),
  billingCycle: z.enum(['monthly', 'yearly', 'one-time']),
  trafficMultiplier: z.string(),
  deviceLimit: z.string(),
  note: z.string().optional(),
});

const brands = defineCollection({
  loader: glob({ pattern: '**/*.{json,yaml,yml}', base: './src/content/brands' }),
  schema: z.object({
    name: z.string(),
    slug: z.string(),
    logo: z.string(),
    officialUrl: z.string().url(),
    tagline: z.string(),
    plans: z.array(planSchema),
    regions: z.array(z.string()),
    lineTypes: z.array(z.string()),
    protocols: z.array(z.string()),
    refundPolicy: z.string(),
    trialPolicy: z.string(),
    useCases: z.array(z.string()),
    updatedAt: z.string(),
    reviewSlug: z.string(),
    dataStatus: z.enum(['pending_data', 'vendor_confirmed', 'measured']).default('pending_data'),
  }),
});

const articleSchema = z.object({
  title: z.string(),
  description: z.string(),
  category: z.enum(['guides', 'knowledge', 'clients', 'tutorials', 'troubleshooting']),
  answerFirst: z.string(),
  updatedAt: z.string(),
  order: z.number().default(100),
  faq: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .optional(),
  relatedSlugs: z.array(z.string()).optional(),
});

const guides = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/guides' }),
  schema: articleSchema,
});

const knowledge = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/knowledge' }),
  schema: articleSchema,
});

const clients = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/clients' }),
  schema: articleSchema,
});

const tutorials = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tutorials' }),
  schema: articleSchema,
});

const troubleshooting = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/troubleshooting' }),
  schema: articleSchema,
});

export const collections = {
  brands,
  guides,
  knowledge,
  clients,
  tutorials,
  troubleshooting,
};
