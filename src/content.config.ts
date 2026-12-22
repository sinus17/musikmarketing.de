import { readFile, readdir } from 'node:fs/promises';
import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { parse } from 'yaml';

// HTML files with YAML front matter: src/content/blog/<slug>.html (articles) and src/content/hubs/<slug>.html (overview pages at /<slug>/)
const html = (folder: string) => defineCollection({
  loader: {
    name: `html-${folder}`,
    load: async ({ store, parseData, generateDigest, watcher }) => {
      const dir = new URL(`./content/${folder}/`, new URL('.', `file://${process.cwd()}/src/x`));
      const read = async () => {
        store.clear();
        for (const file of await readdir(dir)) {
          if (!file.endsWith('.html')) continue;
          const raw = await readFile(new URL(file, dir), 'utf8');
          const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
          if (!match) throw new Error(`${file}: front matter missing`);
          const id = file.slice(0, -5);
          const data = await parseData({ id, data: { ...parse(match[1]), body: match[2] } });
          store.set({ id, data, digest: generateDigest(raw) });
        }
      };
      await read();
      watcher?.on('change', (p) => { if (p.includes(`content/${folder}`)) read(); });
    },
  },
  schema: z.strictObject({
    title: z.string().min(1),
    seoTitle: z.string().optional(),
    description: z.string(),
    author: z.string().min(1),
    published: z.coerce.date(),
    updated: z.coerce.date().optional(),
    created: z.coerce.date(),
    tags: z.array(z.string()),
    cover: z.string().startsWith('/').optional(),
    note: z.string().optional(),
    body: z.string().min(1),
  }),
});

export const collections = { blog: html('blog'), hubs: html('hubs') };
