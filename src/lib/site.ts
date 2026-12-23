import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE, SITE_NAME } from '../config.mjs';
import ownVideos from '../data/video-meta.json';
// Embedded videos from other channels, kept by hand: import-videos.mjs only writes the own ones.
import externalVideos from '../data/video-external.json';

export type Post = CollectionEntry<'blog'>;
export type Hub = CollectionEntry<'hubs'>;

export const formatDate = (d: Date | string) =>
  new Date(d).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });

/** All posts, newest created first (order of /blog/). */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('blog')).sort((a, b) => +b.data.created - +a.data.created);
}

export const lastChange = (p: Post | Hub) => p.data.updated ?? p.data.published;
export const postUrl = (p: Post) => `/blog/${p.id}/`;

/** `count` posts ranked by shared tags, newer first on a tie. */
export function related(post: Post, all: Post[], count = 12): Post[] {
  const tags = new Set(post.data.tags.map((t) => t.toLowerCase()));
  const score = (p: Post) => p.data.tags.filter((t) => tags.has(t.toLowerCase())).length;
  return all.filter((p) => p.id !== post.id).sort((a, b) => score(b) - score(a) || +b.data.created - +a.data.created).slice(0, count);
}

/** Overview pages and the articles that link back to them. */
export const HUBS = [{
  path: '/meta-ads-fuer-musiker/',
  label: 'Meta Ads für Musiker',
  articles: [
    'die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2026',
    'die-besten-platzierungen-einstellungen-fuer-meta-ads-fuer-spotify',
    'meta-verbrennt-dein-wertvolles-budget-fuer-deine-release-kam',
    'musikmarketing-budget-roi',
    'mehr-tickets-verkaufen-mit-meta-ads-touren-konzerte-und-festivals',
  ],
}];
export const hubOf = (p: Post) => HUBS.find((h) => h.articles.includes(p.id));

export const abs = (path: string) => SITE + path;

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: SITE_NAME,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/favicon/musikmarketing-logo.png` },
  description: 'Professionelle Musikmarketing-Lösungen für Künstler und Labels',
};

export const AUTHOR = 'Philipp Lützenburger';
export const AUTHOR_PATH = '/ueber-philipp-luetzenburger/';
export const person = {
  '@type': 'Person',
  '@id': `${SITE}${AUTHOR_PATH}#person`,
  name: AUTHOR,
  url: `${SITE}${AUTHOR_PATH}`,
  sameAs: ['https://www.youtube.com/@philipp.swipeup', 'https://www.linkedin.com/in/philipp-luetzenburger/'],
};

/** VideoObject data for every video embedded in an article body. */
export const videoObjects = (html: string) => [...html.matchAll(/data-yt="([\w-]{11})"/g)].flatMap(([, id]) => {
  const v = ({ ...ownVideos, ...externalVideos } as Record<string, { title: string; description: string; date: string; published: string; seconds: number }>)[id];
  return v ? [{
    '@type': 'VideoObject',
    name: v.title,
    description: v.description || v.title,
    thumbnailUrl: `${SITE}/thumbs/yt/${id}.jpg`,
    uploadDate: v.published,
    ...(v.seconds && { duration: `PT${v.seconds}S` }),
    embedUrl: `https://www.youtube-nocookie.com/embed/${id}`,
    url: `https://www.youtube.com/watch?v=${id}`,
  }] : [];
});

export const breadcrumbs = (...items: [string, string][]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [['Home', '/'], ...items].map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: abs(path) })),
});

// Last real change of pages without front matter. Shown on the page, in the structured data and in the sitemap.
export const REVISED = {
  home: new Date('2026-12-23T12:00:00Z'),
  agency: new Date('2026-12-23T12:00:00Z'),
};
