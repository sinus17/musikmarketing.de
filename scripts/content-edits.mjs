// Declared text corrections on top of the export (ToneDen closed on 1 December 2026, self-links).
// Used by import-posts.mjs and by the tests. Each `from` must match exactly once.
// `log` = [old, new, change, link text] for phase-1-linkprotokoll.csv.
export const TONEDEN_SLUG = 'toneden-alternative-song-so';

export const TONEDEN_NOTE =
  '<strong>Stand: Dezember 2026:</strong> ToneDen wurde am 1. Dezember 2026 eingestellt. ' +
  'Laut Hinweis auf toneden.io sind die Dienste nicht mehr verfügbar und die Nutzerdaten werden gelöscht. ' +
  'Die Export-Schritte in unserem ' +
  '<a href="https://www.youtube.com/watch?v=BCZMPlzbO7c" target="_blank" rel="noopener noreferrer">Video zum Umzug von ToneDen</a> ' +
  'wurden vor der Abschaltung aufgenommen. song.so ist unser eigenes Produkt.';

const L = '<a href="http://song.so">song.so</a>';
// Removes everything from `start` up to (not including) `end`.
const cut = (start, end) => ({ start, end, to: '' });

export const TONEDEN_EDITS = [
  { from: 'Diese Transparenz fehlt bei reinen Kampagnen-Automation-Tools wie ToneDen.', to: 'Diese Transparenz fehlt bei reinen Kampagnen-Automation-Tools.' },
  { from: `Ein Feature, das ${L} besonders von ToneDen unterscheidet, ist die`, to: `Ein besonderes Feature von ${L} ist die` },
  { from: `Der Kern-Unterschied zwischen ToneDen und ${L} liegt im strategischen Ansatz:`, to: `Der Kern-Unterschied zwischen ToneDen und ${L} lag im strategischen Ansatz:` },
  { from: 'ToneDen automatisiert Kampagnen.', to: 'ToneDen automatisierte Kampagnen.' },
  cut('<h2>Wann ToneDen sinnvoll bleibt</h2>', '<h2>Wann '),
  { from: '<h2>Preise im Vergleich</h2>', to: '<h2>Preise</h2>' },
  cut('<h3>ToneDen Preise:</h3>', '<h2>Was andere Artists sagen</h2>'),
  cut('<h2>Kombination beider Tools?</h2>', '<h2>Für wen ist welches Tool geeignet?</h2>'),
  { from: '<h2>Für wen ist welches Tool geeignet?</h2>', to: '<h2>Für wen ist song.so geeignet?</h2>' },
  cut('<h3>ToneDen ist geeignet für:</h3>', '<h3><a href="http://song.so">'),
];

const BEST = 'beste-linkfire-hypeddit-feature-fm-alternativen-2026';
const REVIEW = 'song-so-review-smartlinks-landingpages-artists-labels';
const SELF = 'Selbstlink entfernt';

const BEST_EDITS = [
  {
    from: '<p><strong>Mehr erfahren</strong>: <a href="/blog/intellijend-alternative-song-so">Intellijend Alternative – song.so im Vergleich</a></p>\n',
    to: '',
    log: ['/blog/intellijend-alternative-song-so', '', SELF + ' (Absatz "Mehr erfahren" entfernt)', 'intellijend alternative – song.so im vergleich'],
  },
  {
    from: '<li><a href="/blog/intellijend-alternative-song-so">Intellijend Alternative</a></li>\n',
    to: '',
    log: ['/blog/intellijend-alternative-song-so', '', SELF + ' (Listenpunkt entfernt)', 'intellijend alternative'],
  },
  {
    from: '<p><a href="https://toneden.io">ToneDen</a> wurde vor allem',
    to: '<p><a href="/blog/toneden-alternative-song-so/">ToneDen wurde am 1. Dezember 2026 eingestellt.</a></p>\n<p>ToneDen wurde vor allem',
    log: ['https://toneden.io', '', 'ToneDen eingestellt: externer Link entfernt, Hinweis mit internem Link ergaenzt', 'toneden'],
  },
  { from: 'Der Fokus liegt stark auf Kampagnen-Automation und weniger', to: 'Der Fokus lag stark auf Kampagnen-Automation und weniger' },
  {
    from: '<td>Schneller Ads-Einstieg</td>\n<td>Individuell</td>',
    to: '<td>Schneller Ads-Einstieg</td>\n<td>Eingestellt (1. Dezember 2026)</td>',
  },
  { from: '<strong>Intellijend, ToneDen oder Hypeddit</strong>', to: '<strong>Intellijend oder Hypeddit</strong>' },
  { from: '(Intellijend, ToneDen, Hypeddit)', to: '(Intellijend, Hypeddit)' },
];

const REVIEW_EDITS = [
  {
    from: '<strong>ToneDen</strong> ist ein bekanntes Tool für Musik-Ads, aber:',
    to: '<strong>ToneDen</strong> war ein bekanntes Tool für Musik-Ads und wurde am 1. Dezember 2026 eingestellt:',
  },
  { from: 'Nutzer berichten von besseren Ergebnissen', to: 'Nutzer berichteten von besseren Ergebnissen' },
];

export const EDITS = { [TONEDEN_SLUG]: TONEDEN_EDITS, [BEST]: BEST_EDITS, [REVIEW]: REVIEW_EDITS };

export function applyEdits(slug, html) {
  for (const e of EDITS[slug] ?? []) {
    const needle = e.from ?? e.start;
    const i = html.indexOf(needle);
    if (i < 0 || html.indexOf(needle, i + 1) >= 0) throw new Error('ToneDen edit does not match exactly once: ' + needle);
    let j = i + needle.length;
    if (e.end) {
      j = html.indexOf(e.end, i + needle.length);
      if (j < 0) throw new Error('ToneDen edit end not found: ' + e.end);
    }
    html = html.slice(0, i) + e.to + html.slice(j);
  }
  return html;
}
