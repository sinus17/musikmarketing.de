import type { getPosts } from './site';
type Post = Awaited<ReturnType<typeof getPosts>>[number];

/** Text covers for articles without a video thumbnail: big words ("|" starts a new line) and the label below. */
const TEXT: Record<string, [string, string]> = {
  'beste-linkfire-hypeddit-feature-fm-alternativen-2027': ['Smart-|links', 'Tools im Vergleich'],
  'clipping-musikmarketing': ['Clipping', 'Song mit Clips promoten'],
  'die-4-haeufigsten-fehler-beim-capcut-export-so-klappt-das-exportieren-deiner-social-media-videos': ['CapCut|Export', '4 Fehler'],
  'distrokid-erfahrungen-preise-alternativen': ['Distro-|Kid', 'Preise, Kündigung, Alternativen'],
  'spotify-songtexte-hinzufuegen': ['Songtexte|bei Spotify', 'Anleitung mit Musixmatch'],
  'eigene-musik-auf-instagram-und-tiktok-hochladen': ['Dein|Sound', 'Auf Instagram und TikTok'],
  'hypeddit-alternative-song-so': ['Hypeddit', 'Alternative gesucht?'],
  'instagram-reels-musik-promotion-strategie': ['Reels|Promo', 'Für Musiker'],
  'intellijend-alternative-song-so': ['Intellijend', 'Alternative gesucht?'],
  'ki-musik-veroeffentlichen': ['KI-|Musik', 'Veröffentlichen, GEMA, Geld'],
  'linkfire-alternative-song-so': ['Linkfire', 'Alternative gesucht?'],
  'musik-marketing-tools-2027': ['Tool-|Stack', 'Für Independent Artists'],
  'musikmarketing-budget-roi': ['Was|kostet’s?', 'Budget und Aufteilung'],
  'musikmarketing-strategie-5-schritt-plan': ['10|Tipps', 'Mit Plan für deinen Release'],
  'rokk-vs-spotify-streaming-strategien-2027': ['Rokk vs.|Spotify', 'Multi-Streaming'],
  'song-so-funktionen-kosten': ['song.so', 'Anzeige: eigenes Tool'],
  'spotify-algorithmus-2027': ['Spotify-|Algorithmus', 'Was du steuerst'],
  'spotify-gruener-haken': ['Grüner|Haken', 'Verified by Spotify'],
  'spotify-marketing-streams': ['Mehr|Streams', 'Spotify-Marketing'],
  'spotify-showcase-ads-lohnt-sich-das-wirklich-ein-ehrlicher-erfahrungsbericht-mit-echten-zahlen': ['Showcase|Ads', 'Lohnt sich das?'],
  'tiktok-fuer-musiker-guide-2027': ['TikTok|Guide', 'Für Musiker'],
  'tiktok-geofencing-warum-du-als-deutscher-artist-keinen-content-auf-englisch-machen-solltest': ['Geo-|fencing', 'Deutsch statt Englisch'],
  'toneden-alternative-song-so': ['ToneDen|ist zu', 'Links ersetzen'],
  'was-ist-eine-hook-so-funktionieren-hooks-fuer-musik-content-auf-social-media': ['Was ist|eine Hook?', 'In Song und Video'],
  'weshalb-du-nicht-in-spotify-editorial-playlists-kommst-warum-das-nicht-schlimm-ist': ['Keine|Playlist?', 'Nicht schlimm'],
  'youtube-shorts-musik': ['Shorts', 'Der unterschätzte Kanal'],
};

/** A new article without an entry shows the start of its title. */
export const textCover = (p: Post) => {
  const [big, label] = TEXT[p.id] ?? [p.data.title.split(/[:–?]/)[0].trim().split(/\s+/).slice(0, 2).join('|'), 'Musikmarketing'];
  const lines = big.split('|');
  return { lines, label, chars: Math.max(...lines.map((l) => l.length)) };
};
