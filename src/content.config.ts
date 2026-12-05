// Reads src/data/publications.yaml and checks every entry.
// If an entry has a typo or a missing field, the build stops with a message
// naming the entry (by the first words of its title) and the field.
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { parse } from 'yaml';

const publications = defineCollection({
  loader: {
    name: 'publications',
    load: async ({ store, parseData }) => {
      const fs = await import('node:fs/promises');
      const text = await fs.readFile('src/data/publications.yaml', 'utf-8');
      const entries = parse(text) ?? [];
      store.clear();
      for (const [i, entry] of entries.entries()) {
        const words = String(entry?.title ?? 'untitled').split(/\s+/).slice(0, 6).join(' ');
        const id = `${String(i + 1).padStart(3, '0')} ${words}`;
        const data = await parseData({ id, data: entry });
        store.set({ id, data });
      }
    },
  },
  schema: z.object({
    type: z.enum(['article', 'book', 'chapter', 'report', 'review', 'dissertation']),
    authors: z.string(),
    title: z.string(),
    link: z.string().optional(),
    venue: z.string(),
    year: z.number(),
    date: z.string().optional(),
    pages: z.union([z.string(), z.number()]).optional(),
    note: z.string().optional(),
    selected: z.boolean().optional(),
  }).strict(),
});

export const collections = { publications };
