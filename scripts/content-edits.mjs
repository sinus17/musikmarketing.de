// Declared text corrections on top of the export: unproven claims are removed or replaced.
// Used by import-posts.mjs and by the tests. Each `from` must match exactly once.
// Rewritten or merged articles (rewritten.mjs) no longer come from the export and need no entry here.
// Removes everything from `start` up to (not including) `end`, or replaces it with `to`.
const cut = (start, end, to = '') => ({ start, end, to });
const sub = (from, to) => ({ from, to });

export const EDITS = {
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

// Replaced meta descriptions.
export const EXCERPTS = {
  'die-4-haeufigsten-fehler-beim-capcut-export-so-klappt-das-exportieren-deiner-social-media-videos': 'Ton nach dem CapCut-Export versetzt, schwarzes Bild, rötliche Emojis oder verdeckter Text? So behebst du die vier häufigsten Exportfehler.',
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
