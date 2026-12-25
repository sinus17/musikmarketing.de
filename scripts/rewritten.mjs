// Phase 2. Rewritten articles no longer come from the export:
// import-posts.mjs leaves them alone and the text parity test skips them.
export const REWRITTEN = new Set([
  'beste-linkfire-hypeddit-feature-fm-alternativen-2026',
  'clipping-musikmarketing',
  'die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2026',
  'die-besten-platzierungen-einstellungen-fuer-meta-ads-fuer-spotify',
  'hypeddit-alternative-song-so',
  'intellijend-alternative-song-so',
  'linkfire-alternative-song-so',
  'mehr-tickets-verkaufen-mit-meta-ads-touren-konzerte-und-festivals',
  'meta-verbrennt-dein-wertvolles-budget-fuer-deine-release-kam',
  'musikmarketing-budget-roi',
  'spotify-algorithmus-2026',
  'spotify-marketing-streams',
  'spotify-showcase-ads-lohnt-sich-das-wirklich-ein-ehrlicher-erfahrungsbericht-mit-echten-zahlen',
  'toneden-alternative-song-so',
  'was-ist-eine-hook-so-funktionieren-hooks-fuer-musik-content-auf-social-media',
  'wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026',
]);

// Duplicates merged into another page: old slug -> article slug, or a path such as '/' or '/musik-verkaufen/'. Each needs a 301 in public/_redirects.
export const MERGED = {
  'musikmarketing-2026-komplette-strategie': '/',
  'musikmarketing-2026-kompletter-leitfaden': '/',
  'musikmarketing-deutschland-2026-leitfaden': '/',
  'was-ist-musikmarketing': '/',
  'mehr-spotify-hoererinnen-gewinnen-der-komplette-musikmarketing-leitfaden': 'spotify-marketing-streams',
  'spotify-growth-hacking-11-taktiken': 'spotify-marketing-streams',
  'spotify-marketing-musiker-2026': 'spotify-marketing-streams',
  'spotify-countdown-pages-wie-du-10-000-pre-saves-fuer-dein-release-sammelst-die-komplette-strategie-2026': 'wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026',
  'warum-spotify-pre-save-kampagnen-nutzlos-sind': 'wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026',
  'feature-fm-alternative-song-so': 'beste-linkfire-hypeddit-feature-fm-alternativen-2026',
  'submithub-alternative-song-so': 'beste-linkfire-hypeddit-feature-fm-alternativen-2026',
  'song-so-review-smartlinks-landingpages-artists-labels': 'beste-linkfire-hypeddit-feature-fm-alternativen-2026',
  'mehr-tickets-verkaufen-mit-werbeanzeigen-die-echte-strategie-fuer-ausverkaufte-shows': 'mehr-tickets-verkaufen-mit-meta-ads-touren-konzerte-und-festivals',
  'spotify-algorithmus-2026-erklaert': 'spotify-algorithmus-2026',
  'spotify-algorithmus-2026-so-funktioniert-er': 'spotify-algorithmus-2026',
  'spotify-algorithmus-enthuellt-wie-du-deinen-release-in-discover-weekly-radio-und-release-radar-pushst': 'spotify-algorithmus-2026',
  'spotify-algorithmus-verstehen': 'spotify-algorithmus-2026',
  'spotify-promotion-meta-ads-roi-formel': 'musikmarketing-budget-roi',
  'spotify-release-kampagnen-strategie-die-exakte-schritt-fuer-schritt-methode-mit-meta-ads': 'die-beste-meta-ads-strategie-fuer-spotify-musik-ads-2026',
  'wie-du-den-spotify-algorithmus-zwingst-deine-musik-zu-empfehlen': 'spotify-algorithmus-2026',
  'youtube-shorts-musik-promotion': 'youtube-shorts-musik',
  'lokale-musik-promotion-regional-global': '/musik-bekannt-machen/',
  'lokales-musikmarketing-global': '/musik-bekannt-machen/',
  'musiker-monetarisierung-9-wege': '/musik-verkaufen/',
  'ich-habe-300-euro-fure-spotify-ads-ausgegeben-das-ist-passiert': 'spotify-showcase-ads-lohnt-sich-das-wirklich-ein-ehrlicher-erfahrungsbericht-mit-echten-zahlen',
};

// Articles taken offline without a successor. The URL answers 404.
export const REMOVED = new Set(['musik-nfts-web3-marketing']);

export const mergedPath = (slug) => (MERGED[slug]?.startsWith('/') ? MERGED[slug] : MERGED[slug] && `/blog/${MERGED[slug]}/`);
