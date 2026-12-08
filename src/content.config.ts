// The schema: every dance and class file must have these fields, or the build
// stops with a message saying which file and which field is wrong.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const video = z.object({
  id: z.string().regex(/^[A-Za-z0-9_-]{11}$/, 'A YouTube video ID is 11 characters'),
  // village, stage, theatre: the three versions. teaching: how-to clips, shown in "How it moves".
  tier: z.enum(['village', 'stage', 'theatre', 'teaching']),
  title: z.string(),
  channel: z.string().default(''),
  start: z.number().int().min(0).default(0),
  end: z.number().int().min(0).default(0),        // 0 means "play to the end"
  look_for: z.string().default(''),
  note: z.string().default(''),                    // research note for Marcin, never shown to her
  approved: z.coerce.date().nullable().default(null),     // the date the clip went live
  // marcin: watched and approved by Marcin. claude: chosen by Claude at Marcin's request,
  // without watching; shows as 'to confirm' on the review page until Marcin changes it.
  approved_by: z.enum(['marcin', 'claude']).default('marcin'),
  last_checked: z.coerce.date().nullable().default(null), // filled by the check script
});

const image = z.object({
  src: z.string(),          // path under public/, e.g. /images/polonez/kontusz.jpg
  alt: z.string(),
  credit: z.string(),       // artist and date
  licence: z.string(),      // e.g. "Public domain"
  source: z.string().url(), // the Commons file page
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
    coords: z.tuple([z.number(), z.number()]), // [latitude, longitude]
    era: z.object({ from: z.number(), label: z.string() }),
    family: z.array(z.string()).default([]),
    time_signature: z.string(),
    rhythm: z.string().optional(),

    // 2. In one breath
    in_one_breath: z.string(),
    // 4. The story is the Markdown body of the file; this is its box.
    did_you_know: z.string().optional(),
    // 5. How it moves
    counting: z.string(),
    steps: z.array(z.object({
      name: z.string(),
      native: z.string().optional(),
      text: z.string(),
      clip: z.string().optional(),        // a teaching video ID from `videos`
      ballet: z.string().optional(),      // only where the link is true
      tap: z.string().optional(),
    })),
    // 6. The music
    music: z.object({
      rhythm_text: z.string(),
      instruments: z.string(),
      tunes: z.array(z.object({ title: z.string(), text: z.string() })),
    }),
    // 8. Clothes and objects
    clothes: z.array(z.object({
      name: z.string(),
      native: z.string().optional(),
      text: z.string(),
      image: image.optional(),
    })).default([]),
    // 9. Relatives
    relatives: z.array(z.object({
      name: z.string(),
      slug: z.string().optional(),        // link once that dance has a page
      text: z.string(),
    })).default([]),
    // 10. Your turn
    your_turn: z.object({
      step: z.string(),
      questions: z.array(z.string()),
    }),
    // Polish (or other) words, with Marcin's recordings once they exist
    words: z.array(z.object({
      text: z.string(),
      meaning: z.string(),
      audio: z.string().optional(),
    })).default([]),
    // 11. For the grown up
    teacher_notes: z.array(z.object({ title: z.string(), text: z.string() })).default([]),

    videos: z.array(video).default([]),
    sources: z.array(z.object({ title: z.string(), url: z.string().url() })).default([]),
  }),
});

const classes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/classes' }),
  schema: z.object({
    number: z.number().int().min(1),
    title: z.string(),
    term: z.number().int().min(1).max(6),
    dances: z.array(z.string()),          // dance slugs; the first is the main one
    country: z.string(),                  // for the passport page
    start_question: z.string(),
    watch: z.array(z.string()).default([]),  // video IDs, in order; only approved ones show
    try: z.object({
      text: z.string(),
      rhythm: z.string().optional(),
    }),
    finish: z.array(z.object({
      question: z.string(),
      choices: z.array(z.string()).min(2),
      answer: z.number().int().min(0),    // index of the right choice
      explain: z.string(),
    })).length(3),
  }),
});

export const collections = { dances, classes };
