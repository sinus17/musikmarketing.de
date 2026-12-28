// Builds the prompt for an AI agent from the visitor's current plan and the content framework.
import { addDays, iso, LABELS, POST_DAYS, RULES } from './releaseplan.mjs';
import { CONTENT, PHASES } from './contentplan.mjs';

const SITE = 'https://musikmarketing.de';
const DAYS = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const de = (d) => iso(d).split('-').reverse().join('.');
const date = (d) => `${DAYS[d.getUTCDay()]}, ${de(d)}`;
const list = (items) => items.map((t) => `- ${t}`).join('\n');
const numbered = (items, from = 1) => items.map((t, i) => `${from + i}. ${t}`).join('\n');

const KINDS = {
  Performance: 'Ich singe oder spiele, der Song steht im Mittelpunkt.',
  Unterhaltung: 'Sketch, Reaktion oder ein Bild, bei dem man hängen bleibt.',
  Relatable: 'Eine Situation oder Stimmung, in der sich andere wiedererkennen.',
  Persönlich: 'Meine Geschichte, mein Weg, ein Blick hinter die Kulissen.',
};
const QUESTIONS = [
  ['Song und Stand', [
    'Stimmen Anzahl, Reihenfolge, Titel und erster Release-Termin im Plan unten? Welche Songs sind wirklich fertig?',
    'Worum geht es im ersten Song, und welche Zeile oder Stelle ist die stärkste? Ich kann dir den Songtext schicken.',
    'Welches Genre ist es, und welche zwei oder drei Artists hören Leute, denen meine Musik gefällt?',
  ]],
  ['Ich und mein Publikum', [
    'Wer hört mich heute, und wen möchte ich erreichen?',
    'Auf welchen Plattformen poste ich, wie viele Follower habe ich dort, und welche Videos liefen bisher am besten?',
    'Was ist mein Ziel für die nächsten 12 Monate, zum Beispiel mehr Hörer, Konzerte oder ein Vertrag?',
  ]],
  ['Zeit und Möglichkeiten', [
    'Wie viele Stunden pro Woche habe ich für Videos, und wer hilft mir beim Filmen?',
    'Welche Orte, Instrumente und Menschen stehen mir zur Verfügung? Gibt es schon Material, zum Beispiel Konzertmitschnitte, Sprachmemos oder alte Fotos?',
    'Was möchte ich auf keinen Fall machen, zum Beispiel Sketche oder sehr private Themen?',
  ]],
  ['Rahmen', [
    'Gibt es Konzerte, Urlaube, Prüfungen oder andere Termine, die in den Plan müssen?',
    'Über welchen Vertrieb veröffentliche ich, und welche Vorlaufzeit verlangt er?',
    'Möchte ich Anzeigen schalten, und wenn ja, mit welchem Budget pro Release?',
  ]],
];

/** @param p plan from makePlan  @param today UTC date  @param url address of the generator with the visitor's numbers */
export function toAgentPrompt(p, today, url = `${SITE}/release-plan/`) {
  const [first] = p.releases;
  let n = 1;
  const questions = QUESTIONS.map(([name, items], i) => {
    const text = `Runde ${i + 1}, ${name}:\n${numbered(items, n)}`;
    n += items.length;
    return text;
  }).join('\n\n');
  const releases = p.releases.map((r, i) => `${i + 1}. „${r.title}“ (${LABELS[r.kind]}): Release ${date(r.date)}. Master beim Vertrieb bis ${de(r.master)}. Täglich posten ${de(r.postFrom)} bis ${de(r.postTo)}. Ads ${de(r.date)} bis mindestens ${de(r.adsTo)}.`).join('\n');
  const days = PHASES.map((w) => `### ${w.name}: ${w.goal}\n${CONTENT.filter((c) => c.day >= w.from && c.day <= w.to).map((c) => {
    const videos = c.examples.slice(0, 1).map((v) => `  Beispiel: ${v.text} ${v.link}`);
    return [`- ${date(addDays(first.date, c.day))}${c.day === 0 ? ' (RELEASE)' : ''} | ${c.kind} | ${c.format}: ${c.idea}`, ...videos].join('\n');
  }).join('\n')}`).join('\n\n');
  const late = first.date >= today && first.master < today;

  return `# Aufgabe: Mein persönlicher Release- und Content-Plan

Du bist mein Berater für Musikmarketing. Entwickle mit mir einen Release- und Content-Plan für 12 Monate und baue ihn als eigenes interaktives Artefakt, das ich im Alltag benutzen kann. Grundlage ist das Playbook von musikmarketing.de weiter unten. Es ist ein Gerüst: Die Inhalte sollen am Ende von mir handeln und nicht nach Vorlage klingen.

Heute ist ${date(today)}.

## So gehst du vor

1. Stell mir zuerst die Fragen aus dem nächsten Abschnitt, eine Runde nach der anderen. Warte nach jeder Runde auf meine Antwort. Überspring, was ich schon beantwortet habe, und frag nach, wenn eine Antwort zu ungenau ist.
2. Fass danach in höchstens zehn Zeilen zusammen, was du verstanden hast und was du am Playbook für mich ändern würdest. Warte auf mein Okay.
3. Baue dann das Artefakt.
4. Frag mich zum Schluss, welche drei Tage noch nicht nach mir klingen, und überarbeite sie.

Baue das Artefakt nicht, bevor ich geantwortet habe. Weiß ich etwas nicht, schlag etwas vor und kennzeichne es als Annahme.

## Deine Fragen an mich

Die Fragen sind aus meiner Sicht notiert. Stell sie mir in eigenen Worten und per Du.

${questions}

Stell danach bis zu drei eigene Fragen, wenn dir für gute Ideen noch etwas fehlt.

## Mein Plan aus dem Generator

Quelle: ${url}
Erstes Release: ${date(p.start)}. Master-Abgabe, Dreh und erste Posts liegen davor. ${p.releases.length === 1 ? '1 Release' : `${p.releases.length} Releases`} in 12 Monaten.${p.over ? ` Nicht untergebracht, weil der Abstand sonst zu klein wird: ${p.over}.` : ''}
Titel wie „Song 1“ sind Platzhalter. Frag mich nach den echten Namen.

${releases}
${late ? `\nAchtung: Der Master für „${first.title}“ müsste schon am ${de(first.master)} beim Vertrieb gewesen sein. Klär mit mir, ob wir das erste Release verschieben.\n` : ''}
## Das Playbook

Regeln für die Termine:
${list([
    'Releases immer an einem Freitag.',
    'Fällt ein Release oder eine Abgabe auf Feiertage oder in eine Tour, schlag mir eine Verschiebung um eine Woche vor. Die Abstände müssen danach noch stimmen.',
    `Zwischen zwei Releases liegen mindestens ${RULES.minGap} und höchstens ${RULES.maxGap} Wochen.`,
    'Fertige Songs kommen zuerst, dann die fast fertigen, dann die geplanten.',
    `Der Master ist ${-RULES.master / 7} Wochen vor dem Release beim Vertrieb. Das ist ein Planwert, die Vorgabe meines Vertriebs geht vor.`,
    `Gepostet wird ab Montag in der Woche vor dem Release bis zwei Wochen danach, jeden Tag ein Video. Das sind ${POST_DAYS} Tage je Song.`,
    `Anzeigen laufen ab dem Release-Freitag für mindestens ${RULES.adsTo + 1} Tage. Stimmen die Werte nicht, wird früher gestoppt.`,
    'Schaffe ich das tägliche Posten nicht, vergrößere lieber den Abstand zwischen den Songs, als halbe Kampagnen zu planen.',
  ])}

Vier Arten von Videos:
${list(Object.entries(KINDS).map(([k, t]) => `${k}: ${t}`))}

Regeln für die Videos:
${list([
    'Nie zwei Tage hintereinander dieselbe Art. Der letzte Tag wiederholt das beste Video und ist davon ausgenommen.',
    'Jedes Video hat eine Idee, und der Song kommt darin früh vor.',
    'Alles, was sich vorbereiten lässt, drehe ich vor dem ersten Posting-Tag, am besten mehrere Videos an einem Drehtag. Erst nach dem Release entstehen Videos zu Reaktionen, Kommentaren und zum ersten Tag. Markier sie im Kalender.',
    'Wer im Video zu sehen ist, muss vorher zustimmen.',
    'Die Beispiele sind Videos anderer Artists. Nutze nur das Prinzip und übernimm weder Texte noch Bilder.',
  ])}

## Beispielkalender für „${first.title}“

Aufbau: Datum | Art | Format: Idee. Mit „du“ bin in diesen Ideen ich als Artist gemeint. Behalte den Rhythmus und ersetze jede Idee durch eine, die zu meinen Antworten passt. Formate, die nicht zu mir passen, tauschst du aus.

${days}

## Das Artefakt

Baue eine interaktive Seite, zum Beispiel als Artifact oder Canvas. Kannst du das nicht, gib mir eine einzelne HTML-Datei, die ohne Internet funktioniert. Sie enthält:
${list([
    'Jahresübersicht mit allen Releases, Abgabeterminen, Posting-Zeiträumen und Anzeigen.',
    'Kalender von Montag bis Sonntag für das erste Release. Jeder Tag lässt sich öffnen und zeigt Idee, ersten Satz oder Text im Bild, Ort, was ich dafür brauche, und einen Vorschlag für die Caption.',
    'Drehplan: Videos nach Ort und Person zu Drehtagen zusammengefasst, passend zu meiner Zeit.',
    'Aufgabenliste mit Terminen bis zum ersten Release, zum Abhaken.',
    'Felder, in denen ich Titel, Datum, Status und Notizen ändern kann. Verschiebe ich ein Release, rechnen sich alle Termine neu aus.',
    'Einen Knopf, der den Plan als Text oder Datei sichert. Sag mir, ob meine Änderungen beim Schließen erhalten bleiben.',
    'Eine Ansicht, die auch auf dem Handy gut lesbar ist.',
  ])}

Für die weiteren Releases reicht zuerst eine Liste mit je fünf Ideen. Den vollen Kalender erstellen wir später gemeinsam.

## Ton und Ehrlichkeit

${list([
    'Schreib auf Deutsch, per Du, kurz und so, wie ich selbst reden würde. Keine Werbesprache.',
    'Erfinde keine Erlebnisse, Zahlen, Zitate oder Erfolge für mich. Fehlt dir etwas, frag nach.',
    'Versprich keine Streams oder Follower.',
    'Prüf vor der Ausgabe alle Daten: Jeder Release-Tag ist ein Freitag, die Abstände stimmen, und kein Posting-Tag fehlt.',
  ])}

Mehr zum Vorgehen:
${list([
    `Plan für ein einzelnes Release: ${SITE}/blog/musikmarketing-strategie-5-schritt-plan/`,
    `Content für Musiker: ${SITE}/content-fuer-musiker/`,
    `Kennzahlen: ${SITE}/musikmarketing-kennzahlen/`,
  ])}

Fang jetzt mit Runde 1 deiner Fragen an.
`;
}
