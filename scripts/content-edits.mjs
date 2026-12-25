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
  // Figures without a source (reach, conversion, income, targets) are gone; rules follow YouTube's help pages (25.12.2026).
  'youtube-shorts-musik': [
    cut('<p>YouTube Shorts ist das vergessene Kind', '<h2>Die YouTube Shorts Strategie</h2>',
      `<p>Mit YouTube Shorts erreichst du neue Hörer auf der Plattform, auf der auch deine Musikvideos liegen. Verlinke in jedem Short dein passendes langes Video und setze den Spotify-Link in dein Kanalprofil. Links in der Beschreibung und in den Kommentaren eines Shorts sind nämlich nicht anklickbar.</p>

<h2>Welche Links bei Shorts funktionieren</h2>

<ul>
<li><strong>Anklickbar:</strong> der Link zu einem ähnlichen Video im Short und die Links in deinem Kanalprofil (bis zu 14).</li>
<li><strong>Nicht anklickbar:</strong> Internetadressen in der Beschreibung und in den Kommentaren von Shorts.</li>
</ul>

<p>Quelle: <a href="https://support.google.com/youtube/answer/13748639?hl=de" target="_blank" rel="noopener noreferrer">YouTube-Hilfe zu Links</a>, Stand Dezember 2026. Für externe Links musst du in deinem Kanal die erweiterten Funktionen aktivieren.</p>

`),
    sub('<p>YouTube Shorts funktioniert anders als TikTok. Die Nutzer scrollen weniger aggressiv – sie interessieren sich mehr für Substanz.</p>',
      '<p>Shorts dürfen bis zu 3 Minuten lang sein. Vorsicht über einer Minute: Liegt auf dem Ton ein Content-ID-Anspruch, sperrt YouTube den Short (<a href="https://support.google.com/youtube/answer/12504220?hl=de" target="_blank" rel="noopener noreferrer">YouTube-Hilfe</a>). Diese Formate kannst du testen:</p>'),
    sub('<p><strong>Beste Formate:</strong></p>', ''),
    sub(' (sehr erfolgreich)</li>', '</li>'),
    sub(' (visuell gut)</li>', '</li>'),
    sub(' (Engagement hoch)</li>', '</li>'),
    cut('<p><strong>Was auf YouTube NICHT funktioniert:', '<h3>Schritt 4: Vollständige Videos nutzen</h3>',
      `<h3>Schritt 3: Upload-Strategie</h3>

<p>Lade die Datei direkt bei YouTube hoch, ohne Wasserzeichen einer anderen App. Poste nur so oft, wie du den Rhythmus durchhältst, und vergleiche nach einigen Wochen, welches Format besser läuft.</p>

`),
    cut('<p>Das ist der Geheimtipp:', '<p><strong>Strategie:</strong></p>',
      '<p>Shorts und lange Videos liegen auf demselben Kanal. Wer über einen Short zu dir kommt, findet dort gleich mehr.</p>\n\n'),
    sub('<li>Poste auch das vollständige Video (Leute klicken auf dein Profil, sehen das lange Video, folgen dir)</li>',
      '<li>Poste auch das vollständige Video und verlinke es in jedem Short als ähnliches Video</li>'),
    cut('<p>Das beste von beiden Welten:', '<h2>Die häufigsten YouTube Shorts Fehler</h2>',
      `<h2>Auswertung: vom Short zum Stream</h2>

<p>Vergleiche in YouTube Studio, wie lange deine Shorts angesehen werden und wie viele neue Abonnenten sie bringen. Ob daraus Streams werden, siehst du dort nicht. Prüfe in Spotify for Artists, ob sich die Hörerzahl nach einem gut gelaufenen Short bewegt. Ein Beweis ist das nicht, aber ein Hinweis. Welche Werte dabei zählen, steht unter <a href="/musikmarketing-kennzahlen/">Musikmarketing-Kennzahlen</a>.</p>

<h2>Geld verdienen mit Shorts</h2>

<p>Für die Beteiligung an Werbeeinnahmen im YouTube-Partnerprogramm brauchst du 1.000 Abonnenten und dazu eines von beidem: 4.000 Stunden gültige Wiedergabezeit in den letzten 12 Monaten oder 10 Millionen gültige Shorts-Aufrufe in den letzten 90 Tagen. Aufrufe im Shorts-Feed zählen nicht zu den 4.000 Stunden (<a href="https://support.google.com/youtube/answer/72851?hl=de" target="_blank" rel="noopener noreferrer">YouTube-Hilfe</a>).</p>

<p>Ab dem 1. Februar 2027 gilt die Marke von 10 Millionen Aufrufen in 90 Tagen laufend: Nur wer sie erreicht, bekommt für den jeweiligen Monat einen Anteil an den Shorts-Werbeeinnahmen (<a href="https://support.google.com/youtube/answer/12504220?hl=de" target="_blank" rel="noopener noreferrer">YouTube-Hilfe</a>). Plane Shorts deshalb als Weg zu neuen Hörern, nicht als Einnahmequelle.</p>

`),
    cut('<p><strong>Fehler 1: Einfach TikToks hochladen</strong>', '<p><strong>Fehler 2:',
      '<p><strong>Fehler 1: Auf Links in der Beschreibung setzen</strong>\n<br>Sie sind bei Shorts nicht anklickbar. Nutze den Link zu einem ähnlichen Video und dein Kanalprofil.</p>\n\n'),
    sub('Shorts bringen Reichweite, aber lange Videos bringen Authority. Kombiniere beide.', 'Dann fehlt das Ziel, auf das deine Shorts verlinken können. Kombiniere beides.'),
    cut('<h2>Der YouTube Shorts 90-Tage Plan</h2>', '<h2>Das ist erst der Anfang</h2>'),
    sub('<h2>Das ist erst der Anfang</h2>', '<h2>Weiterlesen</h2>'),
    sub('<p>YouTube Shorts ist eine vollständige Plattform für sich. Für die gesamte Musikmarketing-Strategie (wie alle Plattformen zusammen funktionieren): ',
      '<p>Ideen für Videos, die zu deiner Musik passen, findest du unter <a href="/content-fuer-musiker/">Content für Musiker</a>. Wie alle Plattformen zusammenspielen: '),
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
  'youtube-shorts-musik': 'Links in der Beschreibung von Shorts sind nicht anklickbar. So führst du Zuschauer trotzdem zu deiner Musik, und so viele Aufrufe brauchst du für Werbegeld.',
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
