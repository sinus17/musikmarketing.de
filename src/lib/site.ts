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

/** Ads for our own products carry the tag "Anzeige". They stay out of the lists that recommend articles and are only listed, labelled, on /blog/. */
export const isAd = (p: Post) => p.data.tags.includes('Anzeige');

export const lastChange = (p: Post | Hub) => p.data.updated ?? p.data.published;
export const postUrl = (p: Post) => `/blog/${p.id}/`;

/** `count` posts ranked by shared tags, newer first on a tie. */
export function related(post: Post, all: Post[], count = 12): Post[] {
  const tags = new Set(post.data.tags.map((t) => t.toLowerCase()));
  const score = (p: Post) => p.data.tags.filter((t) => tags.has(t.toLowerCase())).length;
  return all.filter((p) => p.id !== post.id && !isAd(p)).sort((a, b) => score(b) - score(a) || +b.data.created - +a.data.created).slice(0, count);
}

/** Overview pages and the articles that link back to them. */
export const HUBS: { path: string; label: string; area?: string; articles: string[] }[] = [{
  path: '/meta-ads-fuer-musiker/',
  label: 'Meta Ads für Musiker',
  articles: [
    'die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2027',
    'die-besten-platzierungen-einstellungen-fuer-meta-ads-fuer-spotify',
    'meta-verbrennt-dein-wertvolles-budget-fuer-deine-release-kam',
    'musikmarketing-budget-roi',
    'mehr-tickets-verkaufen-mit-meta-ads-touren-konzerte-und-festivals',
  ],
}, {
  path: '/kuenstlerprofil/',
  label: 'Künstlerprofil',
  area: 'Musik und Profil',
  articles: ['spotify-gruener-haken', 'spotify-songtexte-hinzufuegen', 'eigene-musik-auf-instagram-und-tiktok-hochladen', 'ki-musik-veroeffentlichen', 'instagram-reels-musik-promotion-strategie', 'tiktok-fuer-musiker-guide-2027'],
}, {
  path: '/content-fuer-musiker/',
  label: 'Content für Musiker',
  area: 'Videos',
  articles: [
    'was-ist-eine-hook-so-funktionieren-hooks-fuer-musik-content-auf-social-media',
    'clipping-musikmarketing',
    'instagram-reels-musik-promotion-strategie',
    'tiktok-fuer-musiker-guide-2027',
    'youtube-shorts-musik',
    'tiktok-geofencing-warum-du-als-deutscher-artist-keinen-content-auf-englisch-machen-solltest',
    'die-4-haeufigsten-fehler-beim-capcut-export-so-klappt-das-exportieren-deiner-social-media-videos',
  ],
}, {
  path: '/musik-bekannt-machen/',
  label: 'Musik bekannt machen',
  area: 'Reichweite',
  articles: [
    'musikmarketing-strategie-5-schritt-plan',
    'spotify-marketing-streams',
    'spotify-showcase-ads-lohnt-sich-das-wirklich-ein-ehrlicher-erfahrungsbericht-mit-echten-zahlen',
    'weshalb-du-nicht-in-spotify-editorial-playlists-kommst-warum-das-nicht-schlimm-ist',
  ],
}, {
  path: '/fanbase-aufbauen/',
  label: 'Fanbase aufbauen',
  area: 'Fanbindung',
  articles: ['wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2027'],
}, {
  path: '/musik-verkaufen/',
  label: 'Musik verkaufen',
  area: 'Verkauf',
  articles: ['distrokid-erfahrungen-preise-alternativen', 'mehr-tickets-verkaufen-mit-meta-ads-touren-konzerte-und-festivals'],
}, {
  path: '/musikmarketing-kennzahlen/',
  label: 'Musikmarketing-Kennzahlen',
  area: 'Messung',
  articles: [
    'spotify-algorithmus-2027',
    'spotify-entfernt-popularity-index-spotify-popularity-score',
  ],
}];
/** The six areas shown on the homepage, in that order. */
export const AREAS = HUBS.filter((h) => h.area);
export const hubsOf = (p: Post) => HUBS.filter((h) => h.articles.includes(p.id));

export const abs = (path: string) => SITE + path;

export const organization = {
  '@type': 'Organization',
  '@id': `${SITE}/#organization`,
  name: SITE_NAME,
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: `${SITE}/favicon/musikmarketing-logo.png` },
  description: 'Ratgeber zum Musikmarketing für Artists und Labels, mit Zahlen aus eigenen Kampagnen. Betrieben von der Agentur SwipeUp Marketing.',
  parentOrganization: { '@id': 'https://swipeup-marketing.com/#organization' },
  publishingPrinciples: `${SITE}/methodik/`,
};

/** Reference to the publisher on every other page. */
export const publisher = { '@type': 'Organization', '@id': organization['@id'], name: organization.name, url: organization.url, logo: organization.logo };

/** The agency behind the site, same facts as on /ueber-philipp-luetzenburger/. */
export const agency = {
  '@type': 'ProfessionalService',
  '@id': 'https://swipeup-marketing.com/#organization',
  name: 'SwipeUp Marketing',
  url: 'https://swipeup-marketing.com/',
  description: 'Agentur für Musikmarketing aus Rosenheim für Artists, Labels und Touren',
  telephone: '+49-8031-4000881',
  address: { '@type': 'PostalAddress', streetAddress: 'Äußere Münchener Straße 78', postalCode: '83026', addressLocality: 'Rosenheim', addressCountry: 'DE' },
  founder: { '@id': `${SITE}/ueber-philipp-luetzenburger/#person` },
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
  home: new Date('2027-01-02T12:00:00Z'),
  agency: new Date('2027-01-02T12:00:00Z'),
  releasePlan: new Date('2026-12-28T12:00:00Z'),
};
