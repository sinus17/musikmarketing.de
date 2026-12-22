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
  'musikmarketing-2026-kompletter-leitfaden': [
    sub('<li>song.so Conversion Tracking Integration</li>', '<li>Conversion Tracking einrichten</li>'),
    cut('<h3>Die Lösung: song.so Conversion Tracking</h3>', '<hr />',
      `<h3>Die Lösung: Conversion Tracking</h3>

<p>Mit einem Smartlink, der über Pixel und Conversions API an Meta meldet, siehst du:</p>

<ul>
<li>Welche Anzeige Klicks zu Spotify und anderen Diensten bringt</li>
<li>Was ein solcher Klick kostet</li>
<li>Wo dein Budget am besten angelegt ist</li>
</ul>

<p>Welche Streams daraus werden, zeigt dir kein Smartlink. Vergleiche dafür die Klicks mit den Zahlen in Spotify for Artists.</p>

`),
    sub('<p><strong>Messung mit song.so:</strong> Welche Content-Formate', '<p><strong>Messung:</strong> Welche Content-Formate'),
    sub('<p>Mit song.so siehst du genau, <strong>wer in welcher Stufe aktiv ist</strong> und wo dein Marketing ansetzen sollte.</p>',
      '<p>So erkennst du, wo dein Marketing ansetzen sollte.</p>'),
    sub('<p><strong>Messung mit song.so:</strong> Welche Zuschauer', '<p><strong>Messung:</strong> Welche Zuschauer'),
    sub('<p><strong>Messung mit song.so:</strong> Welche Fan-Gruppen', '<p><strong>Messung:</strong> Welche Fan-Gruppen'),
    sub('Aber mit song.so weißt du, <strong>welche Fan-Segment welches Produkt kauft</strong> — und kannst dein Marketing entsprechend anpassen.',
      'Schau in deinem Shop nach, <strong>welches Produkt gekauft wird</strong>, und pass dein Marketing daran an.'),
    sub('<p><strong>Messung mit song.so:</strong> Welches Produkt', '<p><strong>Messung:</strong> Welches Produkt'),
    cut('<h2>4. song.so Integration', '<h2>5. Traffic-Strategien',
      `<h2>4. Conversion Tracking einrichten</h2>

<p>Ein Smartlink ist eine Seite, auf der Fans ihren Streamingdienst wählen. Achte bei der Auswahl auf Meta-Pixel und Conversions API, wenn du Anzeigen schalten willst. Kostenlos geht das zum Beispiel mit SubmitHub Links. song.so ist unser eigenes Produkt und richtet sich an Unternehmer, die laufend Kampagnen schalten. Preise und Grenzen aller Anbieter stehen im <a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026">Smartlink-Vergleich</a>.</p>

<h3>So nutzt du die Daten im 4-Schritt-Framework</h3>

<p><strong>Schritt 1 (Aufmerksamkeit):</strong> Welches Format bringt die meisten Klicks zu Spotify?</p>

<p><strong>Schritt 2 (Begeisterung):</strong> Über welchen Kanal kommen diese Klicks?</p>

<p><strong>Schritt 3 (Verbindung):</strong> Wie viele Fans tragen sich in deine E-Mail-Liste ein?</p>

<p><strong>Schritt 4 (Mehrwert):</strong> Welches Produkt verkauft sich in deinem Shop am besten?</p>

<hr />

`),
    sub('<strong>Realistische Erwartungen (mit song.so Data):</strong>', '<strong>Grobe Orientierung, keine Zusage:</strong>'),
    sub('<strong>Song.so Integration:</strong> Nutze echte Conversion Data', '<strong>Tracking:</strong> Nutze Conversion-Daten'),
    sub('<strong>Mit song.so Data:</strong> Wende 100% deines Ads-Budgets auf die Traffic Sources an, die die beste Conversion haben.',
      '<strong>Budget:</strong> Verschiebe es Schritt für Schritt zu den Anzeigen, die am günstigsten Klicks zu Spotify bringen.'),
    sub('Nutze diesen Guide + song.so Data zur Strategie.', 'Nutze diesen Guide und deine eigenen Daten zur Strategie.'),
    sub('song.so installieren = echte Conversion Data sofort.', 'Richte Conversion Tracking ein, bevor du Geld ausgibst.'),
    sub('nutze song.so zur Optimierung, dann', 'vergleiche die Ergebnisse, dann'),
    sub('minimal 500€/Monat in Ads + song.so Data.', 'in Ads und richte vorher das Tracking ein.'),
    sub('Nutze song.so zur Tracking von echten Conversions statt nur Streams.', 'Miss auch E-Mail-Anmeldungen, Ticket- und Merch-Verkäufe statt nur Streams.'),
    sub('[ ] Installiere song.so auf deinen Musik-Links', '[ ] Richte einen Smartlink mit Tracking ein'),
    sub('[ ] Check song.so Data (welcher Content konvertiert)', '[ ] Prüfe deine Daten (welcher Content bringt Klicks)'),
    sub('[ ] Nutze song.so Daten zur Segmentierung (welche Fans am wertvollsten)', '[ ] Teile deine Liste auf (wer öffnet, wer klickt)'),
    sub('[ ] Nutze song.so als Conversion Tracking', '[ ] Prüfe im Events Manager, ob dein Tracking ankommt'),
    sub('Song.so Data → nächster Monat optimiert 2x besser', 'Erste eigene Daten für den nächsten Monat'),
    sub('Mit 500€/Monat Ads + song.so Data: 3-6 Monate.', 'Mit Anzeigen kann es schneller gehen.'),
    cut('<h3>F: "Muss ich song.so nutzen?"</h3>', '<h3>F: "Kann ich das alleine schaffen?"</h3>',
      `<h3>F: "Brauche ich ein bezahltes Tracking-Tool?"</h3>

<p><strong>A:</strong> Nein. Für den Anfang reicht ein kostenloser Smartlink mit Pixel und Conversions API.</p>

`),
    sub('<li>Installiere song.so</li>', '<li>Richte einen Smartlink mit Tracking ein</li>'),
    sub('<p><a href="https://app.song.so">Song.so jetzt nutzen →</a></p>', '<p><a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026">Smartlink-Anbieter vergleichen →</a></p>'),
  ],
  'musikmarketing-anfaenger-guide': [
    sub('<h2>Das wichtigste Tool: song.so</h2>', '<h2>Tracking für deine Ads</h2>'),
    sub('<p>song.so zeigt dir genau, welche Streams von welcher Quelle kommen. Das ist unbezahlbar für Anfänger.</p>',
      '<p>Ein Smartlink mit Meta-Pixel zeigt dir, welche Anzeige Klicks zu Spotify bringt. Kostenlos geht das zum Beispiel mit SubmitHub Links. song.so, unser eigenes Produkt, lohnt sich erst, wenn du als Unternehmer laufend Anzeigen schaltest.</p>'),
  ],
  'musikmarketing-deutschland-2026-leitfaden': [
    sub('Das ist wo Plattformen wie <strong>song.so</strong> helfen – sie liefern hochwertige Conversion-Daten, die Meta/TikTok nutzen können, um besser zu optimieren.',
      'Dabei helfen Smartlinks mit Pixel und Conversions API: Sie melden Klicks zu Spotify an Meta oder TikTok, und die können ihre Auslieferung darauf optimieren.'),
    sub('<strong>Nutze die Spotify-Integration für Ads.</strong> Mit song.so z.B. kannst du Spotify-Ads schalten, die Daten direkt zu deinem Spotify-Analytics liefern',
      '<strong>Vergleiche Anzeigen und Streams.</strong> Leg die Klicks deiner Anzeigen neben die Zahlen in Spotify for Artists'),
    sub('Smart Tracking für Meta/TikTok Ads (Conversion Tracking)', 'Smartlinks mit Tracking für Meta/TikTok Ads (unser eigenes Produkt)'),
    sub('29-99€/Monat', '50 € im Monat oder 480 € im Jahr, zzgl. USt.'),
    cut('<p><strong>Besonderheit: song.so</strong></p>', '<hr',
      `<p>song.so ist unser eigenes Produkt und nur für Unternehmer buchbar. Günstigere und kostenlose Anbieter findest du im <a href="/blog/beste-linkfire-hypeddit-feature-fm-alternativen-2026">Smartlink-Vergleich</a>.</p>

<p>Welche Streams aus einer Anzeige entstehen, zeigt dir kein Smartlink direkt. Du siehst die Klicks zu Spotify und vergleichst sie mit Spotify for Artists.</p>

`),
    sub('Nutze Tools wie song.so, um zu tracken wo deine Streams herkommen.', 'Nutze einen Smartlink mit Tracking, um zu sehen, welche Anzeige Klicks zu Spotify bringt.'),
    sub('[ ] Richte song.so ein (oder ähnlich für Tracking)', '[ ] Richte einen Smartlink mit Tracking ein'),
    sub('[ ] Track deine Streams mit song.so', '[ ] Vergleiche deine Klicks mit Spotify for Artists'),
    sub('Nutze Ads mit korrektem Tracking (song.so)', 'Nutze Ads mit korrektem Tracking'),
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
  'was-ist-musikmarketing': [
    sub('Tools wie <a href="http://song.so">song.so</a> für Link-Tracking, Google Analytics, Meta Pixel.', 'Ein Smartlink für Link-Tracking (zum Beispiel <a href="http://song.so">song.so</a>, unser eigenes Produkt), Google Analytics, Meta Pixel.'),
  ],
};

// Articles that still mention song.so after the edits get the disclosure above the text.
const DISCLOSED = new Set([
  'instagram-fuer-musiker',
  'live-auftritte-monetarisieren-pro-royalties',
  'musikmarketing-2026-kompletter-leitfaden',
  'musikmarketing-anfaenger-guide',
  'musikmarketing-deutschland-2026-leitfaden',
  'musikmarketing-fehler-vermeiden',
  'musikpromotion-auf-social-media-wie-du-deinen-song-kostenlos-auf-tiktok-instagram-promoten-kannst',
  'tiktok-musikmarketing-guide',
  'tools-musikmarketing',
  'was-ist-musikmarketing',
]);
export const noteFor = (slug) => (DISCLOSED.has(slug) ? DISCLOSURE : undefined);

// Replaced meta descriptions.
export const EXCERPTS = {
  'musikmarketing-2026-kompletter-leitfaden':
    'Musikmarketing Schritt für Schritt: ein 4-Schritt-Framework, Strategien je Plattform, Tracking für Anzeigen und ein Plan für die ersten 30 Tage.',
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
