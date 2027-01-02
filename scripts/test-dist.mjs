// Checks the built site in dist/. Run after `npm run build`.
import { toYear } from './year.mjs';
import { REWRITTEN, MERGED, REMOVED, mergedPath } from './rewritten.mjs';
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { join, relative } from 'node:path';
import { parse } from 'node-html-parser';
import * as parse5 from 'parse5';
import { applyEdits } from './content-edits.mjs';

const root = fileURLToPath(new URL('..', import.meta.url));
const dist = join(root, 'dist');
const SITE = 'https://musikmarketing.de';
const walk = (d) => readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]));
const files = walk(dist);
const pages = new Map(); // URL path -> parsed document
for (const f of files.filter((f) => f.endsWith('.html'))) {
  const rel = relative(dist, f);
  const path = rel === '404.html' ? '/404.html' : '/' + rel.replace(/index\.html$/, '');
  pages.set(path, parse(readFileSync(f, 'utf8'), { comment: false }));
}

let failed = 0;
function check(name, problems) {
  if (problems.length) failed++;
  console.log(`${problems.length ? 'FAIL' : 'ok  '} ${name}${problems.length ? ` (${problems.length})\n     ${problems.slice(0, 10).join('\n     ')}` : ''}`);
}

// 1. URLs from the baseline sitemap
const baseline = readFileSync(join(root, 'test/sitemap-urls-2026-12-22.txt'), 'utf8').split('\n').filter(Boolean);
const slashed = (u) => new URL(u).pathname.replace(/\/?$/, '/');
const rules = readFileSync(join(dist, '_redirects'), 'utf8').split('\n').map((l) => l.trim().split(/\s+/));
const redirected = (path, to) => [path, path.replace(/\/$/, '')].every((p) => rules.some(([from, target, code]) => from === p && target === to && code === '301'));
check(`all ${baseline.length} baseline URLs exist, redirect to their new page or are removed on purpose`, baseline.length === 79 ? baseline.filter((u) => {
  const path = slashed(u);
  const slug = path.replace(/^\/blog\/|\/$/g, '');
  if (REMOVED.has(slug)) return pages.has(path) || rules.some(([from]) => from === path);
  const target = mergedPath(slug);
  return target ? pages.has(path) || !pages.has(target) || !redirected(path, target) : !pages.has(path);
}) : ['baseline list must have 79 URLs']);

// 2. Article text parity with the export
const posts = JSON.parse(readFileSync(join(root, '../relaunch-2027/baseline/posts-export-2026-12-22.json'), 'utf8'));
// parse5 reads HTML like a browser, including recovery from unclosed tags.
const children = (n) => n.childNodes ?? [];
const text5 = (n) => (n.nodeName === '#text' ? n.value : children(n).map(text5).join(''));
const YT_NOTE = 'Beim Abspielen werden Daten an Google übertragen.';
const squash = (n) => text5(n).replace(/\s+/g, '');
const find = (n, cls, trail = []) => {
  if (n.attrs?.some((a) => a.name === 'class' && a.value === cls)) return { node: n, trail };
  for (const c of children(n)) {
    const hit = find(c, cls, [...trail, n.nodeName]);
    if (hit) return hit;
  }
  return null;
};
const norm = (s) => s.replace(/<[^>]+>/g, '').replaceAll('&amp;', '&').replace(/\s+/g, ' ').trim().toLowerCase();
const ported = posts.filter((p) => !REWRITTEN.has(p.slug) && !MERGED[p.slug] && !REMOVED.has(p.slug));
check(`text parity of ${ported.length} articles`, ported.flatMap((p) => {
  const doc = pages.get(`/blog/${p.slug}/`);
  if (!doc) return [`${p.slug}: page missing`];
  let html = p.content;
  const h1 = html.match(/^\s*<h1[^>]*>([\s\S]*?)<\/h1>/);
  if (h1 && norm(h1[1]) === norm(p.title)) html = html.slice(h1[0].length);
  html = toYear(applyEdits(p.slug, html)).replaceAll('**', ''); // leftover Markdown is dropped on import
  const want = squash(parse5.parseFragment(html.replace(/<iframe[\s\S]*?<\/iframe>/g, '')));
  const full = parse5.parse(readFileSync(join(dist, 'blog', p.slug, 'index.html'), 'utf8'));
  const body = find(full, 'article-body');
  const got = body ? squash(body.node).replaceAll(YT_NOTE.replace(/\s+/g, ''), '') : ''; // the notice is new text
  const cta = find(full, 'cta');
  if (!cta || cta.trail.some((t) => /^(strong|b|em|i|a|u)$/.test(t))) return [`${p.slug}: article markup leaks out of the body`];
  if (want === got) return doc.querySelector('h1')?.textContent.trim() === toYear(p.title).trim() ? [] : [`${p.slug}: H1 differs from title`];
  let i = 0;
  while (i < want.length && want[i] === got[i]) i++;
  return [`${p.slug}: differs at ${i}: "${want.slice(i, i + 40)}" / "${got.slice(i, i + 40)}"`];
}));

const videos = [...pages].flatMap(([p, d]) => d.querySelectorAll('a[data-yt]').map((a) => [p, a]));
check('every click-to-play video shows the data notice', videos.length
  ? videos.filter(([, a]) => a.querySelector('.yt-note')?.textContent !== YT_NOTE).map(([p]) => p) : ['no videos found']);

// Podcast episodes and YouTube videos keep their published titles. Rewritten articles may date their sources in the text.
check('no outdated year label in titles, descriptions, headings or text', [...pages].filter(([p]) => p !== '/podcast/').flatMap(([p, d]) => {
  const bits = [d.querySelector('title')?.textContent, ...d.querySelectorAll('meta[content]').map((m) => m.getAttribute('content')).filter((c) => !/^\d{4}-\d\d|^https?:/.test(c)), ...(d.querySelectorAll(REWRITTEN.has(p.split('/')[2]) || existsSync(join(root, `src/content/hubs${p.replace(/\/$/, '')}.html`)) ? 'h1,h2,h3,h4' : 'h1,h2,h3,h4,.article-body').map((n) => n.innerHTML))];
  return bits.filter((b) => b && toYear(b) !== b).map((b) => `${p}: ${b.replace(/<[^>]+>/g, '').slice(0, 80)}`);
}));

// Wide tables, self-links, ToneDen (closed on 1 December 2026)
const articles = [...pages].filter(([p]) => /^\/blog\/.+/.test(p));
check('every table scrolls in its own focusable, labelled region', [...pages].flatMap(([p, d]) =>
  d.querySelectorAll('table').filter((t) => {
    const w = t.parentNode;
    return !(w.classList?.contains('table-scroll') && w.getAttribute('tabindex') === '0' && w.getAttribute('role') === 'region' && w.getAttribute('aria-label'));
  }).map(() => p)));
check('no article body links to itself', articles.flatMap(([p, d]) =>
  d.querySelectorAll('.article-body a[href]').filter((a) => {
    const url = new URL(a.getAttribute('href'), SITE + p);
    return !url.hash && url.host === 'musikmarketing.de' && url.pathname.replace(/\/?$/, '/') === p;
  }).map((a) => `${p}: ${a.textContent}`)));
const bodyOf = (slug) => pages.get(`/blog/${slug}/`)?.querySelector('.article-body');
const oneLine = (n) => (n?.textContent ?? '').replace(/\s+/g, ' ');
check('ToneDen is shown as closed', [
  ...(/ToneDen wurde am 1\. Dezember 2026 eingestellt/.test(oneLine(bodyOf('beste-linkfire-hypeddit-feature-fm-alternativen-2027'))) ? [] : ['comparison: closing missing']),
  ...[...pages].filter(([, d]) => d.querySelector('a[href*="toneden.io"]')).map(([p]) => `${p}: links to toneden.io`),
  ...(/ToneDen wurde am 1\. Dezember 2026 eingestellt/.test(oneLine(bodyOf('toneden-alternative-song-so'))) ? [] : ['ToneDen article: closing missing']),
]);

check('no unproven song.so claims or customer quotes', [...pages].flatMap(([p, d]) => {
  const hit = oneLine(d.querySelector('main') ?? d).match(/98 ?% ?(Tracking|Genauigkeit)|92,4 ?%|Fingerprinting|95 ?%\+? Genauigkeit|bypass|bessere Ad Performance|3x bessere ROAS|kostenlose Tier|29-99 ?€|AdBlock-Bypass|Event Match Quality \(EMQ\) von|ZOOM\.LIKE|WILLRYTE|Phandelic/);
  return hit ? [`${p}: ${hit[0]}`] : [];
}));
// song.so has no pre-saves (confirmed by Philipp on 27 December 2026)
check('no page claims that song.so offers pre-saves', [...pages].flatMap(([p, d]) => {
  const hit = oneLine(d.querySelector('main') ?? d).match(/song\.so (verbindet|bietet|hat|kann)[^.]{0,80}Pre-Save|ja, Dienste nicht angegeben/i);
  const row = d.querySelectorAll('tr').find((r) => /^\s*song\.so/.test(r.textContent) && /^ja/.test(r.querySelector('td[data-label="Pre-Save"]')?.textContent.trim() ?? ''));
  return hit || row ? [`${p}: ${hit?.[0] ?? 'table says yes'}`] : [];
}));
check('every page that names song.so in the text discloses the ownership', [...pages].filter(([p]) => p !== '/blog/').flatMap(([p, d]) => {
  const text = oneLine(d.querySelector('main') ?? d);
  return /song\.so/i.test(text) && !/unser(em)? eigenes? Produkt|mein(em)? eigene[ns] Produkt|song\.so gehört|song\.so und die Agentur SwipeUp gehören|geh(ört|ören) zu(sammen| Philipp)|gehört zu Philipp|eigenem Tool/i.test(text) ? [`${p}: disclosure missing`] : [];
}));

// Ads for our own products (tag "Anzeige"): labelled above the text and on /blog/, never among recommended articles
const AD = '/blog/song-so-funktionen-kosten/';
check('the song.so ad is labelled and not recommended as an article', [
  ...(/^Anzeige in eigener Sache/.test(oneLine(pages.get(AD)?.querySelector('.note')).trim()) ? [] : ['label above the text missing']),
  ...(/Anzeige in eigener Sache/.test(oneLine(pages.get('/blog/')?.querySelector(`a.post-row[href="${AD}"]`))) ? [] : ['label on /blog/ missing']),
  ...[...pages].filter(([p, d]) => p !== '/blog/' && d.querySelector(`.related a[href="${AD}"], footer a[href="${AD}"], a.post-card[href="${AD}"]`)).map(([p]) => `${p}: recommends the ad`),
]);

// 3-6. Head and structure
const all = [...pages];
check('exactly one H1 per page', all.filter(([, d]) => d.querySelectorAll('h1').length !== 1).map(([p, d]) => `${p}: ${d.querySelectorAll('h1').length}`));
for (const [label, get] of [['title', (d) => d.querySelector('title')?.textContent], ['description', (d) => d.querySelector('meta[name="description"]')?.getAttribute('content')]]) {
  const seen = new Map();
  check(`unique non-empty ${label}s`, all.flatMap(([p, d]) => {
    const v = get(d)?.trim();
    if (!v) return [`${p}: empty`];
    if (seen.has(v)) return [`${p} = ${seen.get(v)}`];
    seen.set(v, p);
    return [];
  }));
}
const indexable = all.filter(([p]) => p !== '/404.html');
check('descriptions have at most 155 characters', indexable.map(([p, d]) => [p, d.querySelector('meta[name="description"]')?.getAttribute('content')?.trim().length ?? 0]).filter(([, n]) => n > 155).map(([p, n]) => `${p}: ${n}`));
check('pages linking to song.so or SwipeUp in the text name the owner', indexable.filter(([, d]) => {
  const main = d.querySelector('main');
  return main?.querySelectorAll('a[href]').some((a) => /^https:\/\/([\w-]+\.)?(song\.so|swipeup-marketing\.com)/.test(a.getAttribute('href')))
    && !/gehör\w*[^.]{0,40}Philipp Lützenburger|Agentur von Philipp Lützenburger/.test(oneLine(main));
}).map(([p]) => p));
check('canonical and og:url equal own URL', indexable.filter(([p, d]) =>
  d.querySelector('link[rel="canonical"]')?.getAttribute('href') !== SITE + p || d.querySelector('meta[property="og:url"]')?.getAttribute('content') !== SITE + p).map(([p]) => p));
check('valid JSON-LD', indexable.flatMap(([p, d]) => {
  const scripts = d.querySelectorAll('script[type="application/ld+json"]');
  const types = [];
  for (const s of scripts) {
    if (s.rawText.includes('<')) return [`${p}: unescaped <`];
    try { const o = JSON.parse(s.rawText); types.push(o['@type']); } catch (e) { return [`${p}: ${e.message}`]; }
  }
  const need = p === '/' ? ['Organization', 'WebSite'] : ['BreadcrumbList'];
  if (/^\/blog\/.+/.test(p)) need.push('BlogPosting');
  if (types.includes('FAQPage')) return [`${p}: FAQPage`];
  return need.filter((t) => !types.includes(t)).map((t) => `${p}: ${t} missing`);
}));

check('every date in structured data has a time and a time zone', [...pages].flatMap(([p, d]) =>
  d.querySelectorAll('script[type="application/ld+json"]').flatMap((s) => [...s.rawText.matchAll(/"(uploadDate|datePublished|dateModified)":"([^"]*)"/g)])
    .filter(([, , v]) => !/^\d{4}-\d\d-\d\dT[\d:.]+(Z|[+-]\d\d:\d\d)$/.test(v)).map(([, k, v]) => `${p}: ${k} ${v}`)));

// No video of ours covers this topic.
const NO_VIDEO = new Set([
  '/blog/rokk-vs-spotify-streaming-strategien-2027/',
  '/blog/die-4-haeufigsten-fehler-beim-capcut-export-so-klappt-das-exportieren-deiner-social-media-videos/',
]);

// Rewritten articles: named author, visible revision date, video data, no leftovers from the old generator
const HUB_PATHS = readdirSync(join(root, 'src/content/hubs')).map((f) => `/${f.replace(/\.html$/, '')}/`);
check(`${REWRITTEN.size} rewritten articles and ${HUB_PATHS.length} overview page(s) follow the format`, [...[...REWRITTEN].map((s) => `/blog/${s}/`), ...HUB_PATHS].flatMap((slug) => {
  const d = pages.get(slug);
  if (!d) return [`${slug}: page missing`];
  const body = d.querySelector('.article-body');
  const ld = d.querySelectorAll('script[type="application/ld+json"]').map((s) => JSON.parse(s.rawText));
  return [
    ld.find((o) => /^(BlogPosting|Article)$/.test(o['@type']))?.author?.url ? '' : 'author without profile',
    d.querySelector('.meta')?.textContent.includes('Aktualisiert') ? '' : 'no revision date',
    body.querySelectorAll('a[data-yt]').length === ld.filter((o) => o['@type'] === 'VideoObject').length ? '' : 'video without VideoObject',
    body.querySelector('a[data-yt]') || NO_VIDEO.has(slug) ? '' : 'no video',
    body.querySelectorAll('a[data-yt]').every((v) => v.parentNode.classList.contains('video')) ? '' : 'video without .video frame',
    body.querySelector('[style], iframe, h1') ? 'style, iframe or h1 in body' : '',
  ].filter(Boolean).map((m) => `${slug}: ${m}`);
}));

// Overview pages and their articles link to each other.
check('overview pages and their articles link both ways', HUB_PATHS.flatMap((hub) => {
  const back = [...pages].filter(([, d]) => d.querySelectorAll('.hub-link a').some((a) => a.getAttribute('href') === hub)).map(([p]) => p);
  const out = pages.get(hub)?.querySelectorAll('.article-body a[href], .area-articles a[href]').map((a) => a.getAttribute('href')) ?? [];
  return back.length ? back.filter((p) => !out.includes(p)).map((p) => `${hub}: no link to ${p}`) : [`${hub}: no article links back`];
}));

// The homepage links the six area pages, and each of them links all six.
const areaLinks = (path) => pages.get(path)?.querySelectorAll('.areas a').map((a) => a.getAttribute('href')) ?? [];
const areas = areaLinks('/');
check('homepage and area pages link the same six areas', [
  ...(areas.length === 6 ? [] : [`homepage links ${areas.length} areas`]),
  ...areas.filter((p) => areaLinks(p).join() !== areas.join()).map((p) => `${p}: area links differ from the homepage`),
]);

// 7. Internal links, anchors, local assets
const broken = [];
for (const [path, doc] of all) {
  for (const el of doc.querySelectorAll('a[href], img[src], script[src], link[href], meta[property="og:image"]')) {
    if (el.getAttribute('rel') === 'canonical') continue;
    let href = el.getAttribute('href') ?? el.getAttribute('src') ?? el.getAttribute('content');
    if (/^(mailto:|tel:)/.test(href)) continue;
    if (href.startsWith(SITE)) href = href.slice(SITE.length) || '/';
    else if (/^(https?:)?\/\//.test(href)) {
      if (/\/\/(www\.)?musikmarketing\.de/.test(href)) broken.push(`${path}: not https://musikmarketing.de: ${href}`);
      continue;
    }
    const url = new URL(href, SITE + path);
    const target = decodeURIComponent(url.pathname);
    const page = pages.get(target);
    const file = join(dist, target);
    if (!page && !(existsSync(file) && statSync(file).isFile())) broken.push(`${path}: ${href}`);
    else if (url.hash && page && !page.getElementById(url.hash.slice(1))) broken.push(`${path}: anchor ${href}`);
  }
}
check('no broken internal link, asset or anchor', broken);

// 8. Sitemap
const sitemap = readFileSync(join(dist, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const want = indexable.map(([p]) => SITE + p);
check('sitemap matches the indexable pages', [...want.filter((u) => !locs.includes(u)).map((u) => 'missing ' + u), ...locs.filter((u) => !want.includes(u)).map((u) => 'extra ' + u), ...(new Set(locs).size === locs.length ? [] : ['duplicate entry'])]);

// 8. Every article and SEO page links to at least three other pages from its own text (boxes and "related" lists do not count).
const textLinks = (path) => new Set(pages.get(path).querySelectorAll('.article-body a[href^="/"], .podcast .container > p a[href^="/"]')
  .filter((el) => !el.closest('.cta') && el.closest('p, li, td, dd'))
  .map((el) => el.getAttribute('href').replace(/[#?].*/, '')).filter((h) => h.endsWith('/') && h !== '/' && h !== path));
check('at least three internal links in the text of every article and SEO page', locs.map((u) => u.slice(SITE.length)).filter((p) => !['/', '/blog/'].includes(p) && textLinks(p).size < 3).map((p) => `${p} ${textLinks(p).size}`));

// 8a. One date per page: visible line, structured data and sitemap agree, and listings show no other one.
const germanDay = (v) => new Date(v).toLocaleDateString('de-DE', { day: '2-digit', month: 'long', year: 'numeric', timeZone: 'Europe/Berlin' });
const modified = new Map(indexable.flatMap(([p, d]) => {
  const m = d.querySelectorAll('script[type="application/ld+json"]').map((s) => s.rawText.match(/"dateModified":"([^"]*)"/)?.[1]).find(Boolean);
  return m ? [[p, m]] : [];
}));
const lastmod = new Map([...sitemap.matchAll(/<loc>([^<]+)<\/loc><lastmod>([^<]+)<\/lastmod>/g)].map((m) => [m[1].slice(SITE.length), m[2]]));
check(`visible date, dateModified and sitemap lastmod agree on ${modified.size} pages`, modified.size ? [...modified].flatMap(([p, m]) => {
  const shown = pages.get(p).querySelector('.meta')?.textContent ?? '';
  return [
    shown.includes(`Aktualisiert am ${germanDay(m)}`) ? '' : `${p}: visible date differs from ${m}`,
    lastmod.get(p) === m.slice(0, 10) ? '' : `${p}: lastmod ${lastmod.get(p)} differs from ${m}`,
  ].filter(Boolean);
}) : ['no dated pages found']);
const rows = pages.get('/blog/').querySelectorAll('a.post-row');
check('article listings show no date that contradicts the article', [
  ...(rows.length ? [] : ['no article list on /blog/']),
  ...rows.filter((a) => !a.textContent.includes(`Aktualisiert am ${germanDay(modified.get(a.getAttribute('href')))}`)).map((a) => `/blog/: ${a.getAttribute('href')}`),
  ...all.filter(([, d]) => d.querySelector('.related-card .date')).map(([p]) => `${p}: date on a related card`),
]);

// 8b. Leftover Markdown in text, attributes and structured data
const md = /\*\*|(^|\s)#{2,6}\s|\]\(https?:/;
check('no leftover Markdown in text, meta tags or structured data', all.flatMap(([path, doc]) => {
  const vals = [oneLine(doc.querySelector('title')), oneLine(doc.querySelector('body'))];
  for (const el of doc.querySelectorAll('[content], [title], [alt], [aria-label]'))
    for (const a of ['content', 'title', 'alt', 'aria-label']) vals.push(el.getAttribute(a) ?? '');
  for (const s of doc.querySelectorAll('script[type="application/ld+json"]')) vals.push(s.rawText);
  return vals.filter((v) => md.test(v)).map((v) => `${path}: ${v.match(md)[0]} … ${v.slice(Math.max(0, v.search(md) - 30), v.search(md) + 40)}`);
}));

// 9. Secrets, removed services, addresses
const forbidden = [/supabase/i, /eyJ[\w-]{15,}\./, /AIza[\w-]{30}/, /\bsk-[\w-]{20,}/, /VITE_[A-Z]/, /info@musikmarketing\.de/i];
check('no secret, supabase string or dead e-mail address in dist', files.flatMap((f) => {
  const s = readFileSync(f, 'latin1');
  return forbidden.filter((r) => r.test(s)).map((r) => `${relative(dist, f)}: ${r}`);
}));

// 10. Third-party requests before consent
const external = (u) => /^\s*(https?:)?\/\//i.test(u);
const third = [];
for (const [path, doc] of all) {
  for (const el of doc.querySelectorAll('script[src], img, iframe, source, video, audio, embed, object, link'))
    for (const a of ['src', 'srcset', 'data', 'poster', 'href']) {
      const v = el.getAttribute(a);
      if (v && external(v) && !(el.getAttribute('rel') === 'canonical')) third.push(`${path}: <${el.rawTagName} ${a}="${v}">`);
    }
  for (const el of doc.querySelectorAll('[style]')) if (/url\(\s*['"]?(https?:)?\/\//i.test(el.getAttribute('style'))) third.push(`${path}: style url`);
  for (const s of doc.querySelectorAll('script')) if (s.getAttribute('type') !== 'application/ld+json' && s.rawText.trim()) third.push(`${path}: inline script`);
}
for (const f of files.filter((f) => f.endsWith('.css'))) if (/url\(\s*['"]?(https?:)?\/\/|@import/i.test(readFileSync(f, 'utf8'))) third.push(relative(dist, f));
check('no third-party request in HTML or CSS', third);

// 11. Routing. Only the operator's legal pages may be external targets.
const LEGAL = ['https://swipeup-marketing.com/impressum', 'https://swipeup-marketing.com/datenschutz#musikmarketing-de'];
check('404 page, no /admin, no SPA fallback', [
  ...(pages.has('/404.html') ? [] : ['404.html missing']),
  ...(files.some((f) => /^admin\b/.test(relative(dist, f))) ? ['/admin exists'] : []),
  ...readFileSync(join(dist, '_redirects'), 'utf8').split('\n').filter((l) => l && !l.startsWith('#')).flatMap((l) => {
    const [from, to, code] = l.trim().split(/\s+/);
    return code === '301' && (pages.has(to) || LEGAL.includes(to)) && !pages.has(from.replace(/\/?$/, '/')) ? [] : ['bad redirect: ' + l];
  }),
]);

// 12. No AI tells (same groups as Philipp's app Unmark): dashes used as punctuation, invisible characters, look-alike letters, stock phrases.
const TELLS = {
  Gedankenstrich: /—|\s–\s|\d–\d/g,
  'unsichtbares Zeichen': /[\u00ad\u061c\u115f\u1160\u180e\u200b-\u200f\u2028-\u202e\u2060-\u206f\u2800\u3164\ufe00-\ufe0f\ufeff]|[\u{e0000}-\u{e01ef}]/gu,
  'falscher Buchstabe': /(?=\p{L}*\p{Script=Latin})(?=\p{L}*[\p{Script=Cyrillic}\p{Script=Greek}])\p{L}+|[\uff01-\uff5e]|[\u{1d400}-\u{1d7ff}]/gu,
  Floskel: /in der heutigen (schnelllebigen|digitalen)|in einer welt, in der|es ist wichtig zu (beachten|erwähnen|betonen)|es sei (angemerkt|erwähnt)|spielt eine (entscheidende|zentrale|wesentliche) rolle|eintauchen|auf das nächste level|auf die nächste stufe|game.?changer|nahtlos|maßgeschneidert|ganzheitlich|bahnbrechend|des weiteren|zusammenfassend|abschließend lässt|volle[sn]? potenzial|potenzial (voll )?(ausschöpfen|entfalten)|ständig (wandelnd|verändernd)|dreh- und angelpunkt|facettenreich/gi,
};
// Real names of other people's works keep their spelling.
const NAMES = ['„23:59 – Der Musikbusiness Podcast“'];
check('no AI tells in text, descriptions and alt texts', all.flatMap(([p, d]) => {
  const parts = [d.querySelector('title')?.textContent, d.querySelector('body')?.structuredText, ...d.querySelectorAll('meta[content]').map((m) => m.getAttribute('content')), ...d.querySelectorAll('[alt], [aria-label]').flatMap((n) => [n.getAttribute('alt'), n.getAttribute('aria-label')])];
  const text = NAMES.reduce((t, n) => t.replaceAll(n, ''), parts.filter(Boolean).join(' | '));
  return Object.entries(TELLS).flatMap(([name, re]) => [...text.matchAll(re)].map((m) => `${p}: ${name} bei „${text.slice(Math.max(0, m.index - 25), m.index + m[0].length + 25).replace(/\s+/g, ' ')}“`));
}));

console.log(failed ? `\n${failed} check(s) failed.` : `\nAll checks passed (${pages.size} pages).`);
process.exit(failed ? 1 : 0);
