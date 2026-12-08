// The schema: every dance file must have these fields, or the build stops
// with a message saying which file and which field is wrong.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const video = z.object({
  id: z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'A YouTube video ID is 11 characters'),
  tier: z.enum(['village', 'stage', 'theatre']),
  title: z.string(),
  start: z.number().int().min(0).default(0),
  end: z.number().int().min(0).default(0),        // 0 means "play to the end"
  look_for: z.string().default(''),
  approved: z.coerce.date().nullable().default(null),     // only Marcin fills this in
  last_checked: z.coerce.date().nullable().default(null), // filled by the check script
});

const dances = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/dances' }),
  schema: z.object({
    slug: z.string(),
    name: z.string(),
    native: z.object({
      text: z.string(),
      lang: z.string(),
      audio: z.string().optional(),
    }),
    region: z.array(z.string()),
    coords: z.tuple([z.number(), z.number()]),
    era: z.object({ from: z.number(), label: z.string() }),
    family: z.array(z.string()).default([]),
    time_signature: z.string(),
    rhythm: z.string().optional(),
    videos: z.array(video).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

export const collections = { dances };
