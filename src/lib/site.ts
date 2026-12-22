import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, SITE_NAME } from '../config.mjs';

export type Post = CollectionEntry<'blog'>;

export const formatDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });

/** All posts, newest created first (order of /blog/). */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => +b.data.created - +a.data.created);
}

export const lastChange = (p: Post) => p.data.updated ?? p.data.published;
export const postUrl = (p: Post) => `/blog/${p.id}/`;

/** `count` posts ranked by shared tags, newer first on a tie. */
export function related(post: Post, all: Post[], count = 12): Post[] {
  const tags = new Set(post.data.tags.map((t) => t.toLowerCase()));
  const score = (p: Post) => p.data.tags.filter((t) => tags.has(t.toLowerCase())).length;
  return all.filter((p) => p.id !== post.id).sort((a, b) => score(b) - score(a) || +b.data.created - +a.data.created).slice(0, count);
}

export const abs = (path: string) => SITE + path;

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: SITE_NAME,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/favicon/musikmarketing-logo.png` },
  description: 'Professionelle Musikmarketing-Lösungen für Künstler und Labels',
};

export const breadcrumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});
