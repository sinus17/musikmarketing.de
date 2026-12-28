import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getPosts, postUrl, lastChange, abs, REVISED } from '../lib/site';
import episodes from '../data/podcast.json';

// Indexable 200 pages only. lastmod comes from real content dates, never the build date.
export const GET: APIRoute = async () => {
  const posts = await getPosts();
  const newest = new Date(Math.max(...posts.map((p) => +lastChange(p))));
  const entries: [string, Date?][] = [
    ['/', REVISED.home],
    ['/blog/', newest],
    ...(await getCollection('hubs')).map((h): [string, Date] => [`/${h.id}/`, lastChange(h)]),
    ...posts.map((p): [string, Date] => [postUrl(p), lastChange(p)]),
    ['/release-plan/', REVISED.releasePlan],
    ['/podcast/', new Date(episodes[0].publishedAt)],
    ['/ueber-philipp-luetzenburger/'],
    ['/methodik/'],
    ['/musikmarketing-agentur/', REVISED.agency],
  ];
  const urls = entries.map(([path, date]) => `  <url><loc>${abs(path)}</loc>${date ? `<lastmod>${date.toISOString().slice(0, 10)}</lastmod>` : ''}</url>`);
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });
};
