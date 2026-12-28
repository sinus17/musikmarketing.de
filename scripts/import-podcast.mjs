// Writes src/data/podcast.json from the podcast RSS feed. Needs network; not part of the build.
import { writeFileSync } from 'node:fs';

const res = await fetch('https://anchor.fm/s/10c5f7b68/podcast/rss');
if (!res.ok) throw new Error(`RSS ${res.status}`);
const xml = await res.text();
const ENT = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decode = (s) => s.replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) =>
  e[0] === '#' ? String.fromCodePoint(e[1] === 'x' ? parseInt(e.slice(2), 16) : Number(e.slice(1))) : ENT[e] ?? m);
const tag = (item, name) => {
  const raw = item.match(new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`))?.[1] ?? '';
  const cdata = raw.match(/<!\[CDATA\[([\s\S]*?)\]\]>/);
  return cdata ? cdata[1] : decode(raw);
};
const episodes = [...xml.matchAll(/<item>[\s\S]*?<\/item>/g)].map(([item]) => ({
  title: tag(item, 'title').trim(),
  description: decode(tag(item, 'description').replace(/<[^>]*>/g, '')).replace(/\s+[–—]\s+/g, ', ').trim(),
  publishedAt: new Date(tag(item, 'pubDate')).toISOString(),
  duration: tag(item, 'itunes:duration'),
  link: tag(item, 'link').trim(),
}));
if (!episodes.length) throw new Error('Feed has no episodes; podcast.json left unchanged.');
writeFileSync(new URL('../src/data/podcast.json', import.meta.url), JSON.stringify(episodes, null, 2) + '\n');
console.log(`${episodes.length} episodes.`);
