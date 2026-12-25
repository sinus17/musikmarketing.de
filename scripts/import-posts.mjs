// Generates src/content/blog/<slug>.html from the Supabase export. No network, no secrets.
// Overwrites the article files: run it again only to re-import from the export.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { stringify } from 'yaml';
import { parseFragment, serialize } from 'parse5';
import { toYear } from './year.mjs';
import { REWRITTEN, MERGED, REMOVED, mergedPath } from './rewritten.mjs';
import { EDITS, EXCERPTS, noteFor, applyEdits } from './content-edits.mjs';

const root = new URL('..', import.meta.url);
const posts = JSON.parse(readFileSync(new URL('../relaunch-2027/baseline/posts-export-2026-12-22.json', root), 'utf8'));
const slugs = new Set([...posts.map((p) => p.slug), ...REWRITTEN]);
const out = new URL('src/content/blog/', root);
mkdirSync(out, { recursive: true });

const REPLACE = {};
const PAGES = new Set(['podcast', 'musikmarketing-agentur', 'marketing-handbuch-fuer-artists']);
const log = [];
const csv = (v) => `"${String(v).replaceAll('"', '""')}"`;

// Returns the new href, or null to drop the link.
function mapHref(href) {
  if (href === '#') return null;
  const m = href.match(/^(?:https?:\/\/(?:www\.)?musikmarketing\.de(?=[/?#]|$))?(\/[^?#]*)?([?#].*)?$/i);
  if (!m || (!m[1] && !/musikmarketing\.de/i.test(href))) return href;
  const suffix = m[2] ?? '';
  const parts = (m[1] ?? '/').split('/').filter(Boolean);
  if (parts.length === 0) return '/' + suffix;
  if (parts[0] === 'blog' && parts.length === 1) return '/blog/' + suffix;
  if (parts.length === 1 && PAGES.has(parts[0])) return `/${parts[0]}/${suffix}`;
  let slug = parts[parts.length - 1];
  slug = REPLACE[slug] ?? slug;
  if (MERGED[slug]) return mergedPath(slug) + suffix;
  if (REMOVED.has(slug)) return null;
  return slugs.has(slug) ? `/blog/${slug}/${suffix}` : null;
}

const plain = (s) => s.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim().toLowerCase();

// Two posts share one title; the older one gets a distinct <title> (the H1 stays unchanged).
const SEO_TITLE = {
  'spotify-algorithmus-2026-erklaert': 'Spotify Algorithmus 2027 erklärt: So funktionieren Playlisten wirklich | Musikmarketing.de Blog',
};

for (const p of posts) {
  if (REWRITTEN.has(p.slug) || MERGED[p.slug] || REMOVED.has(p.slug)) continue;
  let body = p.content;

  const h1 = body.match(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>\s*/);
  if (h1 && plain(h1[1]) === plain(p.title)) body = body.slice(h1[0].length);
  body = body.replace(/<(\/?)h1(?=[\s>])/g, '<$1h2');

  body = toYear(applyEdits(p.slug, body));
  // Some exported bodies open <strong> and close it with a leftover Markdown "**".
  body = body.replace(/<strong>([^<]*?)\*\*/g, '<strong>$1</strong>');
  body = body.replace(/\*\*(?=<\/h[2-6]>)/g, '');
  for (const e of EDITS[p.slug] ?? []) if (e.log) log.push([p.slug, ...e.log]);

  body = body.replace(/<a\b([^>]*?)href="([^"]*)"([^>]*)>([\s\S]*?)<\/a>/g, (all, pre, href, post, text) => {
    const next = mapHref(href);
    if (next === href) return all;
    log.push([p.slug, href, next ?? '', next === null ? 'Link entfernt, Text bleibt' : REPLACE[href.split('/').filter(Boolean).pop()] ? 'Zielartikel fehlt, naechstliegender Artikel' : 'auf direkte 200-URL gesetzt', plain(text)]);
    return next === null ? text : `<a${pre}href="${next}"${post}>${text}</a>`;
  });

  body = body.replace(/<iframe\b[\s\S]*?youtube\.com\/embed\/([\w-]{11})[\s\S]*?<\/iframe>/g, (_, id) =>
    `<a class="yt" href="https://www.youtube.com/watch?v=${id}" target="_blank" rel="noopener noreferrer" data-yt="${id}" aria-label="Video auf YouTube abspielen. Beim Abspielen werden Daten an Google übertragen."><img src="/thumbs/yt/${id}.jpg" alt="" width="640" height="360" loading="lazy"><span class="yt-note">Beim Abspielen werden Daten an Google übertragen.</span></a>`);

  // Some exported bodies have unclosed tags. Re-serialize them the way a browser's innerHTML reads them,
  // so that nothing leaks out of the article in the static page.
  body = serialize(parseFragment(body));

  // Wide tables scroll inside their own focusable region instead of widening the page.
  let tables = 0;
  let heading = '';
  body = body.replace(/<h[2-6][^>]*>([\s\S]*?)<\/h[2-6]>|<table[\s\S]*?<\/table>/g, (all, title) => {
    if (title !== undefined) {
      heading = title.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
      return all;
    }
    const label = `Tabelle ${++tables}${heading && `: ${heading.replaceAll('"', '&quot;')}`}`;
    return `<div class="table-scroll" tabindex="0" role="region" aria-label="${label}">${all}</div>`;
  });

  const published = p.published_date || p.created_at;
  const cover = p.cover_image?.match(/img\.youtube\.com\/vi\/([\w-]{11})\//)?.[1];
  const data = {
    title: toYear(p.title),
    ...(SEO_TITLE[p.slug] && { seoTitle: SEO_TITLE[p.slug] }),
    description: EXCERPTS[p.slug] ?? toYear(p.excerpt ?? ''),
    author: p.author,
    published,
    ...(new Date(p.updated_at) > new Date(published) && { updated: p.updated_at }),
    created: p.created_at,
    tags: (p.tags ?? []).map(toYear),
    ...(cover && { cover: `/thumbs/yt/${cover}.jpg` }),
    ...(noteFor(p.slug) && { note: noteFor(p.slug) }),
  };
  writeFileSync(new URL(`${p.slug}.html`, out), `---\n${stringify(data, { lineWidth: 0 })}---\n${body.trim()}\n`);
}

// Links in the hand-ported static page bodies (changed once during the port).
const staticRows = [
  ['/', '/blog/was-ist-musikmarketing', '/blog/was-ist-musikmarketing/', 'auf direkte 200-URL gesetzt (5x)', ''],
  ['/', '/blog/die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2026', '/blog/die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2026/', 'auf direkte 200-URL gesetzt', ''],
  ['/', '/blog/song-so-review', '/blog/song-so-review-smartlinks-landingpages-artists-labels/', 'Zielartikel fehlt, naechstliegender Artikel', ''],
  ['/', '/blog/musikmarketing-ultimate-guide', '/blog/musikmarketing-2026-kompletter-leitfaden/', 'Zielartikel fehlt, naechstliegender Artikel', 'Musikmarketing Ultimate Guide'],
];
const rows = [...log.map(([slug, ...r]) => [`/blog/${slug}/`, ...r]), ...staticRows];
writeFileSync(new URL('../relaunch-2027/phase-1-linkprotokoll.csv', root),
  [['seite', 'alt', 'neu', 'aenderung', 'linktext'], ...rows].map((r) => r.map(csv).join(',')).join('\n') + '\n');
console.log(`${posts.length} posts written, ${rows.length} link changes logged.`);
