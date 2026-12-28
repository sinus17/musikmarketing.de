// Example content plan for one release: one video a day over the whole posting period.
// Formats come from SwipeUp's free library, the wording is written for a single release.
export const LIBRARY = 'https://swipeup-marketing.com/content-ideen-fuer-musiker';
/** [day relative to the release Friday, kind, format, what to film, anchor of the format in the library] */
const days = [
  [-11, 'Persönlich', 'Die Geschichte hinter dem Song', 'Erzähl in zwei Sätzen, an welchem Abend der Song entstanden ist. Danach läuft die Zeile, die davon handelt.', 'die-geschichte-hinter-dem-song'],
  [-10, 'Performance', 'Singen an einem ungewöhnlichen Ort', 'Sing die stärkste Zeile im Parkhaus, im Waschsalon oder im Treppenhaus. Kein Intro.', 'singen-an-einem-ungewoehnlichen-ort'],
  [-9, 'Relatable', 'Eine Situation, die jeder kennt', 'Such eine Alltagsszene aus deiner ersten Strophe und schreib sie als einen Satz ins Bild.', 'eine-situation-die-jeder-kennt'],
  [-8, 'Unterhaltung', 'POV aus dem Musikeralltag', '„POV: Du hörst deinen fertigen Master zum ersten Mal im Auto.“ Spiel die Szene mit deinem Song.', 'pov-aus-dem-musikeralltag'],
  [-7, 'Performance', 'Demo gegen fertige Version', 'Erst die Sprachmemo vom Handy, dann ohne Übergang der Master an derselben Stelle.', ''],
  [-6, 'Relatable', 'Stimmungsvideo', 'Film deinen Heimweg bei Nacht. Im Bild steht, wann man den Song hören soll.', 'stimmungsvideo'],
  [-5, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Spiel ihn einem Menschen vor, der dich gut kennt, und film das Gesicht. Hol dir vorher das Okay.', 'jemand-hoert-den-song-zum-ersten-mal'],
  [-4, 'Performance', '„Dieser Song ist für dich, wenn …“', 'Beende den Satz mit einem Gefühl aus dem Refrain und sing ihn direkt danach.', 'dieser-song-ist-fuer-dich-wenn'],
  [-3, 'Unterhaltung', 'Ein Bild, das Fragen aufwirft', 'Fang mit etwas Unerwartetem an, zum Beispiel mit einem Mikrofon im Einkaufswagen. Dann kommt der Song.', 'ein-bild-das-fragen-aufwirft'],
  [-2, 'Performance', 'Countdown zum Release', '„Noch zwei Tage“: Zeig eine Stelle, die bisher in keinem Video vorkam, zum Beispiel die Bridge.', ''],
  [-1, 'Persönlich', 'Dein Weg als Artist', 'Schneide deine älteste Aufnahme gegen eine von heute. Letzter Text im Bild: „Morgen kommt der Song.“', 'dein-weg-als-artist'],
  [0, 'Performance', 'Live-Moment mit Songtext', 'Der Refrain live, auf der Bühne oder im Proberaum, jede Zeile als Text im Bild. Dazu: „Ab heute überall.“', 'live-moment-mit-songtext'],
  [1, 'Persönlich', 'Der Morgen nach dem Release', 'Zeig, welche Nachrichten angekommen sind und wie es dir damit geht. Bedank dich bei jemandem mit Namen.', ''],
  [2, 'Relatable', 'Foto-Slideshow mit Geschichte', 'Fünf Fotos vom ersten Entwurf bis zum Release, auf jedem Bild ein kurzer Satz.', 'foto-slideshow-mit-geschichte'],
  [3, 'Performance', 'Antwort auf einen Kommentar', 'Blende einen Kommentar vom Wochenende ein und antworte mit der passenden Stelle.', 'antwort-auf-einen-kommentar'],
  [4, 'Unterhaltung', 'Sketch zum Song', 'Stell deinen Songtext wörtlich nach. Ein Ort, höchstens zwei Personen, eine Pointe.', 'sketch-zum-song'],
  [5, 'Performance', 'Eine Spur nach der anderen', 'Starte mit dem Beat und hol Bass, Gitarre und Stimme einzeln dazu, bis der Refrain steht.', ''],
  [6, 'Relatable', 'Eine Situation, die jeder kennt', 'Zweiter Versuch mit einer Szene aus der zweiten Strophe. Der Einstieg ist ein anderer als beim ersten Mal.', 'eine-situation-die-jeder-kennt'],
  [7, 'Performance', 'Genre-Mix mit Ansage', 'Kündige den Mix an, etwa „mein Popsong als Techno“, und spiel sofort den Refrain in dieser Version.', 'genre-mix-mit-ansage'],
  [8, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Diesmal mit Fremden: Frag in der Stadt, wer kurz reinhören mag und gefilmt werden darf.', 'jemand-hoert-den-song-zum-ersten-mal'],
  [9, 'Persönlich', 'Ein Fehler, aus dem du gelernt hast', 'Erzähl, was bei der Aufnahme schiefging und was davon im Song geblieben ist.', ''],
  [10, 'Performance', 'Zwei Versionen zur Wahl', 'Spiel den Refrain akustisch und im Original. Frag, welche Version die Leute behalten würden.', ''],
  [11, 'Relatable', 'Stimmungsvideo', 'Das Gegenstück zum Nachtvideo: früher Morgen, eine ruhige Einstellung, eine andere Zeile.', 'stimmungsvideo'],
  [12, 'Performance', 'Offene Strophe', 'Lass nach dem Refrain acht Takte frei und lade andere ein, im Duett etwas darüber zu singen.', ''],
  [13, 'Persönlich', 'Die Geschichte hinter dem Song', 'Erklär die Zeile, nach der am häufigsten gefragt wurde.', 'die-geschichte-hinter-dem-song'],
  [14, 'Dein bestes', 'Bestes Video, neuer Einstieg', 'Schau nach, bei welchem Video die Leute am längsten geblieben sind. Dreh es mit einer anderen ersten Sekunde.', ''],
];
export const CONTENT = days.map(([day, kind, format, idea, anchor]) => ({ day, kind, format, idea, link: anchor && `${LIBRARY}#${anchor}` }));
export const PHASES = [
  { name: 'Woche vor dem Release', goal: 'Neugierig machen und den Song vorstellen', from: -11, to: -5 },
  { name: 'Release-Woche', goal: 'Auf den Freitag hinführen, dann das Release feiern', from: -4, to: 2 },
  { name: 'Erste Woche danach', goal: 'Reaktionen nutzen und den Song neu zeigen', from: 3, to: 9 },
  { name: 'Zweite Woche danach', goal: 'Wiederholen, was funktioniert hat', from: 10, to: 14 },
];
