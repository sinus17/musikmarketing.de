// Declared text corrections on top of the export: song.so is our own product, so articles that
// mention it carry a disclosure, and unproven claims about it are replaced.
// Used by import-posts.mjs and by the tests. Each `from` must match exactly once.
// Rewritten or merged articles (rewritten.mjs) no longer come from the export and need no entry here.
export const DISCLOSURE =
  '<strong>Offenlegung:</strong> song.so gehört Philipp Lützenburger, dem Betreiber dieser Seite. Wir verdienen daran. ' +
  'Andere Anbieter und Preise stehen im <a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026/">Smartlink-Vergleich</a>.';

// Removes everything from `start` up to (not including) `end`, or replaces it with `to`.
const cut = (start, end, to = '') => ({ start, end, to });
const sub = (from, to) => ({ from, to });
const S = '<a href="https://song.so" target="_blank">song.so</a>';

export const EDITS = {
  'instagram-fuer-musiker': [
    sub('ein Link zu deiner Musik (über song.so)', 'ein Smartlink zu deiner Musik (zum Beispiel über song.so)'),
    sub('richte deine song.so Smartlinks ein.', 'richte deine Smartlinks ein.'),
  ],
  'live-auftritte-monetarisieren-pro-royalties': [
    sub(`QR-Code der zu einem ${S} Smartlink führt mit Email-Capture.`, `QR-Code, der zu einem Smartlink mit E-Mail-Feld führt, zum Beispiel von PUSH.fm oder ${S}.`),
  ],
  'musik-promotion-2026-kostenlose-methoden': [
    sub(`Nutze ${S} um zu tracken, über welche Quellen deine Streams kommen. So siehst du, welche Metadata-Kombination am besten funktioniert.`,
      'In Spotify for Artists siehst du, über welche Quellen deine Streams kommen, zum Beispiel Playlists, Suche oder dein Profil.'),
    sub(`Tool: ${S} erstellt Smartlinks mit allen deinen Plattformen + Tracking`, 'Tool: Kostenlose Smartlinks mit allen deinen Plattformen gibt es bei SubmitHub Links oder PUSH.fm'),
    sub('(song.so bietet Email-Capture an)', '(PUSH.fm sammelt E-Mail-Adressen auch im Gratistarif)'),
    sub('(song.so oder Linktree)', '(zum Beispiel mit PUSH.fm)'),
    sub(`<strong>${S}</strong> – Smartlinks mit Tracking, Email-Capture, QR-Codes (kostenlose Tier verfügbar)`,
      '<strong>PUSH.fm Basic oder SubmitHub Links</strong> – kostenlose Smartlinks, mehr im <a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026/">Smartlink-Vergleich</a>'),
  ],
  'musikmarketing-anfaenger-guide': [
    sub('<h2>Das wichtigste Tool: song.so</h2>', '<h2>Tracking für deine Ads</h2>'),
    sub('<p>song.so zeigt dir genau, welche Streams von welcher Quelle kommen. Das ist unbezahlbar für Anfänger.</p>',
      '<p>Ein Smartlink mit Meta-Pixel zeigt dir, welche Anzeige Klicks zu Spotify bringt. Kostenlos geht das zum Beispiel mit SubmitHub Links. song.so, unser eigenes Produkt, lohnt sich erst, wenn du als Unternehmer laufend Anzeigen schaltest.</p>'),
  ],
  'musikmarketing-fehler-vermeiden': [
    sub('Nutze ein Tracking-Tool wie song.so. Damit siehst du genau:', 'Nutze einen Smartlink mit Pixel und Conversions API, zum Beispiel SubmitHub Links (kostenlos) oder song.so (unser eigenes Produkt). Damit siehst du:'),
    sub('Wie viele Streams kamen von meinen TikTok Ads?', 'Wie viele Klicks zu Spotify kamen von meinen Ads?'),
    sub('Wie viel habe ich pro Stream ausgegeben?', 'Wie viel habe ich pro Klick ausgegeben?'),
    sub('<p>Mit song.so optimierst du deine Ads – und verdoppelst damit deine ROI.</p>', '<p>Ob daraus Streams werden, prüfst du in Spotify for Artists.</p>'),
  ],
  'tiktok-musikmarketing-guide': [
    sub('Mit song.so kannst du tracken, ob deine TikTok Ads dir echte Streams bringen. Das ist wichtig – sonst gibst du Geld aus, ohne zu wissen, ob es funktioniert.',
      'Mit einem Smartlink siehst du, ob deine TikTok Ads Klicks zu Spotify bringen, zum Beispiel mit SubmitHub Links (kostenlos) oder song.so (unser eigenes Produkt). Ob daraus Streams werden, prüfst du in Spotify for Artists.'),
  ],
  'tools-musikmarketing': [
    cut('<h2>Das wichtigste Tool: song.so</h2>', '<h2>Das Minimum für Anfänger</h2>',
      `<h2>Smartlink mit Tracking</h2>

<p>Schaltest du Anzeigen, brauchst du einen Smartlink mit Meta-Pixel und Conversions API. Damit siehst du, welche Anzeige Klicks zu Spotify bringt, und kannst dein Budget danach verteilen. Welche Streams daraus werden, prüfst du in Spotify for Artists.</p>

<p>SubmitHub Links bietet das kostenlos. song.so ist unser eigenes Produkt, kostet 50 € im Monat oder 480 € im Jahr zzgl. USt. und richtet sich an Unternehmer, die laufend Kampagnen schalten. Alle Anbieter stehen im <a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026">Smartlink-Vergleich</a>.</p>

`),
    sub('<li>song.so (29€/Monat)</li>', '<li>Ein kostenloser Smartlink</li>'),
    sub('<strong>Total: 100€/Monat. Dafür bekommst du Daten und Distribution.</strong>', '<strong>Davon kostet nur DistroKid Geld. Dafür bekommst du Daten und Distribution.</strong>'),
    sub('<li>song.so Pro (99€/Monat)</li>', '<li>Bei laufenden Anzeigen: ein bezahlter Smartlink (Preise im Vergleich)</li>'),
    sub('Total: 157€/Monat. Das ist', 'Total: 58€/Monat ohne Smartlink. Das ist'),
  ],
  // Pre-saves: earlier texts said they count as streams and work for every single.
  '0-auf-10k-follower-ohne-fake-plays': [
    sub('"Pre-Save" auf Spotify generiert künstliche Streams am Release-Tag und boostet die Algorithmus-Rankings für die erste Woche massiv. Ziel: 500-1.000 Pre-Saves für eine neue Song.',
      'Ein Pre-Save ist kein Stream. Für Alben und EPs lohnt sich Spotifys Countdown Page, für Singles zählen Follower und ein Pitch mindestens 7 Tage vorher. Mehr dazu: <a href="/blog/wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026">Spotify Pre-Save</a>.'),
  ],
  'spotify-growth-hacking-11-taktiken': [
    cut('<h2>Taktik #1: Pre-Saves und Early-Release Strategie</h2>', '<h2>Taktik #2:', `<h2>Taktik #1: Den Release rechtzeitig vorbereiten</h2>

<p><strong>Das Problem:</strong> Du veröffentlichst einen Track und fast niemand weiß, dass es ihn gibt.</p>

<p><strong>Bei einer Single:</strong> Reiche den Song mindestens 7 Tage vor dem Release in Spotify for Artists ein. Dann landet er im Release Radar deiner Follower.</p>

<p><strong>Bei einem Album oder einer EP:</strong> Ab 3.000 monatlich aktiven Hörern kannst du bei Spotify eine Countdown Page anlegen, auf der Fans vorab speichern. Wann sich das lohnt, steht im Artikel zum <a href="/blog/wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026">Spotify Pre-Save</a>.</p>

`),
  ],
  'spotify-marketing-musiker-2026': [
    cut('<p>Spotify hat eine eigene Funktion: <strong>Countdown Pages</strong>.', '<h2>Phase 3:', `<p>Spotify hat eine eigene Funktion: <strong>Countdown Pages</strong>. Sie gibt es nur für neue Alben und EPs und erst ab 3.000 monatlich aktiven Hörern. Du legst sie in Spotify for Artists an. Fans speichern dort vorab und bekommen am Release-Tag eine Mitteilung. Ein Pre-Save zählt nicht als Stream.</p>
<p>Bei einer Single reichst du den Song stattdessen mindestens 7 Tage vorher in Spotify for Artists ein. Mehr dazu: <a href="/blog/wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026">Spotify Pre-Save</a>.</p>

`),
    sub('❌ Vor Release keine Countdown Page erstellen', '❌ Den Song nicht rechtzeitig in Spotify for Artists einreichen'),
    sub('✅ Countdown Page 2 Wochen vor Release', '✅ Bei Album oder EP: Countdown Page anlegen, wenn du die Bedingungen erfüllst'),
    sub('✅ Pre-Save Pitch massiv starten (50+ Playlists)', '✅ Song mindestens 7 Tage vorher einreichen'),
  ],
  'spotify-marketing-streams': [
    cut('<h2>Pre-Save Links – Release-Strategie</h2>', '<h2>Spotify Ads vs. Organic</h2>', `<h2>Den Release vorbereiten</h2>

<p>Reiche einen neuen Song mindestens 7 Tage vor dem Release in Spotify for Artists ein. Dann landet er im Release Radar deiner Follower. Bei Alben und EPs kannst du ab 3.000 monatlich aktiven Hörern zusätzlich eine Countdown Page anlegen, auf der Fans vorab speichern. Wann sich das lohnt, steht im Artikel zum <a href="/blog/wie-du-10k-spotify-pre-saves-sammelst-neue-strategie-2026">Spotify Pre-Save</a>.</p>

`),
  ],
  'mehr-spotify-hoererinnen-gewinnen-der-komplette-musikmarketing-leitfaden': [
    sub('<strong>Warum Spotify Pre-Save Kampagnen nutzlos sind</strong>', '<strong>Spotify Pre-Save: wann es sich lohnt</strong>'),
  ],
};

// Articles that still mention song.so after the edits get the disclosure above the text.
const DISCLOSED = new Set([
  'instagram-fuer-musiker',
  'live-auftritte-monetarisieren-pro-royalties',
  'musikmarketing-anfaenger-guide',
  'musikmarketing-fehler-vermeiden',
  'musikpromotion-auf-social-media-wie-du-deinen-song-kostenlos-auf-tiktok-instagram-promoten-kannst',
  'tiktok-musikmarketing-guide',
  'tools-musikmarketing',
]);
export const noteFor = (slug) => (DISCLOSED.has(slug) ? DISCLOSURE : undefined);

// Replaced meta descriptions.
export const EXCERPTS = {
};

export function applyEdits(slug, html) {
  for (const e of EDITS[slug] ?? []) {
    const needle = e.from ?? e.start;
    const i = html.indexOf(needle);
    if (i < 0 || html.indexOf(needle, i + 1) >= 0) throw new Error(`${slug}: edit does not match exactly once: ${needle}`);
    let j = i + needle.length;
    if (e.end) {
      j = html.indexOf(e.end, i + needle.length);
      if (j < 0) throw new Error(`${slug}: edit end not found: ${e.end}`);
    }
    html = html.slice(0, i) + e.to + html.slice(j);
  }
  return html;
}
