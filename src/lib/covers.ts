import type { getPosts } from './site';
type Post = Awaited<ReturnType<typeof getPosts>>[number];

/** Text covers for articles without a video thumbnail: big words ("|" starts a new line) and the label below. */
const TEXT: Record<string, [string, string]> = {
  '0-auf-10k-follower-ohne-fake-plays': ['0 auf|10K', 'Ohne Fake-Plays'],
  'beste-linkfire-hypeddit-feature-fm-alternativen-2026': ['Smart-|links', 'Tools im Vergleich'],
  'clipping-musikmarketing': ['Clipping', 'Song mit Clips promoten'],
  'content-plan-fuer-artists-die-4-formate-die-2026-auf-social-media-relevant-sind': ['Content-|Plan', '4 Formate'],
  'das-musiker-betriebssystem': ['Musiker-|System', '7 Fundamente'],
  'die-4-haeufigsten-fehler-beim-capcut-export-so-klappt-das-exportieren-deiner-social-media-videos': ['CapCut|Export', '4 Fehler'],
  'die-beste-uhrzeit-zum-posten-warum-es-egal-ist-wann-du-auf-instagram-tiktok-hochlaedst': ['Wann|posten?', 'Die Uhrzeit ist egal'],
  'die-wichtigsten-musik-promo-plattformen-2026-fuer-newcomer-artists': ['Promo-|Plattformen', 'Für Newcomer:innen'],
  'discord-community-musiker': ['Discord', 'Community aufbauen'],
  'email-marketing-musiker-fan-liste': ['E-Mail-|Liste', 'Deine Fans erreichen'],
  'hypeddit-alternative-song-so': ['Hypeddit', 'Alternative gesucht?'],
  'instagram-fuer-musiker': ['Instagram', 'Reels, Stories, Community'],
  'instagram-reels-musik-promotion-strategie': ['Reels|Promo', 'Für Musiker'],
  'instagram-reels-musik-strategie': ['Reels', 'Mehr Streams mit Videos'],
  'intellijend-alternative-song-so': ['Intellijend', 'Alternative gesucht?'],
  'ki-avatar-klone-musiker-lipsync-videos': ['KI-|Avatare', 'Lipsync-Videos'],
  'linkfire-alternative-song-so': ['Linkfire', 'Alternative gesucht?'],
  'live-auftritte-monetarisieren-pro-royalties': ['Live|Geld', 'Setlist registrieren'],
  'lokale-musik-promotion-regional-global': ['Lokal|starten', 'Regional zu global'],
  'lokales-musikmarketing-global': ['Heimat|zuerst', 'Lokales Musikmarketing'],
  'musik-influencer-partnerschaften': ['Creator|finden', 'Influencer-Partnerschaften'],
  'musik-influencer-partnerships': ['Micro-|Influencer', 'Mit Pitch-Vorlagen'],
  'musik-marketing-tools-2026': ['Tool-|Stack', 'Für Independent Artists'],
  'musik-nfts-web3-marketing': ['Musik-|NFTs', 'Chancen und Risiken'],
  'musik-promotion-2026-kostenlose-methoden': ['0 €|Promo', '7 Methoden'],
  'musiker-monetarisierung-9-wege': ['Geld|verdienen', '9 Wege für Musiker'],
  'musikmarketing-anfaenger-guide': ['Einfach|starten', 'Für Anfänger'],
  'musikmarketing-anfaenger': ['30|Tage', 'Start für Anfänger'],
  'musikmarketing-budget-roi': ['Was|kostet’s?', 'Budget und Aufteilung'],
  'musikmarketing-fehler-vermeiden': ['7|Fehler', 'Und wie du sie vermeidest'],
  'musikmarketing-strategie-5-schritt-plan': ['5|Schritte', 'Plan für deinen Release'],
  'musikmarketing-tools-2026': ['Top-|Tools', 'Kostenlos und bezahlt'],
  'musikpromotion-auf-social-media-wie-du-deinen-song-kostenlos-auf-tiktok-instagram-promoten-kannst': ['Kostenlos|promoten', 'TikTok und Instagram'],
  'rokk-vs-spotify-streaming-strategien-2026': ['Rokk vs.|Spotify', 'Multi-Streaming'],
  'social-media-strategien-musiker': ['Social|Media', 'TikTok, Instagram, YouTube'],
  'spotify-algorithmus-2026': ['Spotify-|Algorithmus', 'Was du steuerst'],
  'spotify-for-artists-alle-kpis-die-2026-wichtig-sind': ['Spotify-|Zahlen', 'Spotify for Artists'],
  'spotify-marketing-streams': ['Mehr|Streams', 'Spotify-Marketing'],
  'spotify-showcase-ads-lohnt-sich-das-wirklich-ein-ehrlicher-erfahrungsbericht-mit-echten-zahlen': ['Showcase|Ads', 'Lohnt sich das?'],
  'streaming-playlist-pitching-guide': ['Playlist-|Pitching', 'Der Guide'],
  'tiktok-fuer-deutschsprachige-musiker-viral-strategien': ['TikTok|auf Deutsch', 'Views zu Streams'],
  'tiktok-fuer-musiker-guide-2026': ['TikTok|Guide', 'Für Musiker'],
  'tiktok-geofencing-warum-du-als-deutscher-artist-keinen-content-auf-englisch-machen-solltest': ['Geo-|fencing', 'Deutsch statt Englisch'],
  'tiktok-musikmarketing-guide': ['TikTok|Marketing', 'Schritt für Schritt'],
  'tiktok-shop-musiker-merchandise-2026': ['TikTok|Shop', 'Merch verkaufen'],
  'tiktok-viral-musiker': ['TikTok|Trends', 'Creator-Partnerschaften'],
  'toneden-alternative-song-so': ['ToneDen|ist zu', 'Links ersetzen'],
  'tools-musikmarketing': ['Welche|Tools?', 'Die komplette Liste'],
  'was-ist-eine-hook-so-funktionieren-hooks-fuer-musik-content-auf-social-media': ['Was ist|eine Hook?', 'In Song und Video'],
  'weshalb-du-nicht-in-spotify-editorial-playlists-kommst-warum-das-nicht-schlimm-ist': ['Keine|Playlist?', 'Nicht schlimm'],
  'wie-man-als-musikerin-2026-erfolgreich-wird': ['Dein|Erfolg', 'Als Musiker:in'],
  'youtube-shorts-musik-promotion': ['YouTube|Shorts', 'Strategie für Musik'],
  'youtube-shorts-musik': ['Shorts', 'Der unterschätzte Kanal'],
};

/** A new article without an entry shows the start of its title. */
export const textCover = (p: Post) => {
  const [big, label] = TEXT[p.id] ?? [p.data.title.split(/[:–?]/)[0].trim().split(/\s+/).slice(0, 2).join('|'), 'Musikmarketing'];
  const lines = big.split('|');
  return { lines, label, chars: Math.max(...lines.map((l) => l.length)) };
};
