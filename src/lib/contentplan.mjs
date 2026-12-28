// Example content plan for one release: one video a day over the whole posting period.
// Formats come from SwipeUp's free library, the wording is written for a single release.
export const LIBRARY = 'https://swipeup-marketing.com/content-ideen-fuer-musiker';
/** [day relative to the release Friday, kind, format, what to film, anchor of the format in the library, words on screen] */
const days = [
  [-11, 'Persönlich', 'Die Geschichte hinter dem Song', 'Erzähl in zwei Sätzen, an welchem Abend der Song entstanden ist. Danach läuft die Zeile, die davon handelt.', 'die-geschichte-hinter-dem-song', 'Diese Zeile habe ich nachts um drei geschrieben.'],
  [-10, 'Performance', 'Singen an einem ungewöhnlichen Ort', 'Sing die stärkste Zeile im Parkhaus, im Waschsalon oder im Treppenhaus. Kein Intro.', 'singen-an-einem-ungewoehnlichen-ort', 'Mein Refrain im Parkhaus'],
  [-9, 'Relatable', 'Eine Situation, die jeder kennt', 'Such eine Alltagsszene aus deiner ersten Strophe und schreib sie als einen Satz ins Bild.', 'eine-situation-die-jeder-kennt', 'Wenn du die Nachricht tippst und wieder löschst'],
  [-8, 'Unterhaltung', 'POV aus dem Musikeralltag', '„POV: Du hörst deinen fertigen Master zum ersten Mal im Auto.“ Spiel die Szene mit deinem Song.', 'pov-aus-dem-musikeralltag', 'POV: Dein Master läuft zum ersten Mal im Auto'],
  [-7, 'Performance', 'Demo gegen fertige Version', 'Erst die Sprachmemo vom Handy, dann ohne Übergang der Master an derselben Stelle.', '', 'Sprachmemo gegen fertigen Song'],
  [-6, 'Relatable', 'Stimmungsvideo', 'Film deinen Heimweg bei Nacht. Im Bild steht, wann man den Song hören soll.', 'stimmungsvideo', 'Für den Heimweg um zwei Uhr nachts'],
  [-5, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Spiel ihn einem Menschen vor, der dich gut kennt, und film das Gesicht. Hol dir vorher das Okay.', 'jemand-hoert-den-song-zum-ersten-mal', 'Mein Bruder hört den Song zum ersten Mal'],
  [-4, 'Performance', '„Dieser Song ist für dich, wenn …“', 'Beende den Satz mit einem Gefühl aus dem Refrain und sing ihn direkt danach.', 'dieser-song-ist-fuer-dich-wenn', 'Dieser Song ist für dich, wenn du immer zu früh gehst'],
  [-3, 'Unterhaltung', 'Ein Bild, das Fragen aufwirft', 'Fang mit etwas Unerwartetem an, zum Beispiel mit einem Mikrofon im Einkaufswagen. Dann kommt der Song.', 'ein-bild-das-fragen-aufwirft', 'Warum steht hier ein Mikrofon?'],
  [-2, 'Performance', 'Countdown zum Release', '„Noch zwei Tage“: Zeig eine Stelle, die bisher in keinem Video vorkam, zum Beispiel die Bridge.', '', 'Noch zwei Tage. Diese Stelle kennt noch niemand.'],
  [-1, 'Persönlich', 'Dein Weg als Artist', 'Schneide deine älteste Aufnahme gegen eine von heute. Letzter Text im Bild: „Morgen kommt der Song.“', 'dein-weg-als-artist', 'Ich mit 14, ich heute. Morgen kommt der Song.'],
  [0, 'Performance', 'Live-Moment mit Songtext', 'Der Refrain live, auf der Bühne oder im Proberaum, jede Zeile als Text im Bild. Dazu: „Ab heute überall.“', 'live-moment-mit-songtext', 'Ab heute überall'],
  [1, 'Persönlich', 'Der Morgen nach dem Release', 'Zeig, welche Nachrichten angekommen sind und wie es dir damit geht. Bedank dich bei jemandem mit Namen.', '', 'Release war gestern. So geht es mir heute.'],
  [2, 'Relatable', 'Foto-Slideshow mit Geschichte', 'Fünf Fotos vom ersten Entwurf bis zum Release, auf jedem Bild ein kurzer Satz.', 'foto-slideshow-mit-geschichte', 'Vom ersten Entwurf bis zum Release'],
  [3, 'Performance', 'Antwort auf einen Kommentar', 'Blende einen Kommentar vom Wochenende ein und antworte mit der passenden Stelle.', 'antwort-auf-einen-kommentar', 'Du wolltest die Bridge? Hier ist sie.'],
  [4, 'Unterhaltung', 'Sketch zum Song', 'Stell deinen Songtext wörtlich nach. Ein Ort, höchstens zwei Personen, eine Pointe.', 'sketch-zum-song', 'Wenn man den Songtext wörtlich nimmt'],
  [5, 'Performance', 'Eine Spur nach der anderen', 'Starte mit dem Beat und hol Bass, Gitarre und Stimme einzeln dazu, bis der Refrain steht.', '', 'Erst der Beat, dann der Bass, dann ich'],
  [6, 'Relatable', 'Eine Situation, die jeder kennt', 'Zweiter Versuch mit einer Szene aus der zweiten Strophe. Der Einstieg ist ein anderer als beim ersten Mal.', 'eine-situation-die-jeder-kennt', 'Wenn alle feiern und du nach Hause willst'],
  [7, 'Performance', 'Genre-Mix mit Ansage', 'Kündige den Mix an, etwa „mein Popsong als Techno“, und spiel sofort den Refrain in dieser Version.', 'genre-mix-mit-ansage', 'Mein Popsong als Techno'],
  [8, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Diesmal mit Fremden: Frag in der Stadt, wer kurz reinhören mag und gefilmt werden darf.', 'jemand-hoert-den-song-zum-ersten-mal', 'Ich frage Fremde: skippen oder speichern?'],
  [9, 'Persönlich', 'Ein Fehler, aus dem du gelernt hast', 'Erzähl, was bei der Aufnahme schiefging und was davon im Song geblieben ist.', '', 'Dieser Fehler ist im Song geblieben'],
  [10, 'Performance', 'Zwei Versionen zur Wahl', 'Spiel den Refrain akustisch und im Original. Frag, welche Version die Leute behalten würden.', '', 'A oder B: Welche Version bleibt?'],
  [11, 'Relatable', 'Stimmungsvideo', 'Das Gegenstück zum Nachtvideo: früher Morgen, eine ruhige Einstellung, eine andere Zeile.', 'stimmungsvideo', 'Für sechs Uhr morgens, wenn alle noch schlafen'],
  [12, 'Performance', 'Offene Strophe', 'Lass nach dem Refrain acht Takte frei und lade andere ein, im Duett etwas darüber zu singen.', '', 'Diese acht Takte gehören dir'],
  [13, 'Persönlich', 'Die Geschichte hinter dem Song', 'Erklär die Zeile, nach der am häufigsten gefragt wurde.', 'die-geschichte-hinter-dem-song', 'Was diese Zeile wirklich bedeutet'],
  [14, 'Dein bestes', 'Bestes Video, neuer Einstieg', 'Schau nach, bei welchem Video die Leute am längsten geblieben sind. Dreh es mit einer anderen ersten Sekunde.', '', 'Gleiche Idee, neuer Anfang'],
];
/** Example videos in the library: [id, what happens]. */
const EXAMPLES = {
  'singen-an-einem-ungewoehnlichen-ort': [
    ['4c41977e-63b9-4357-b2e6-4874d718d63b', 'Hinter der Sängerin klettert jemand auf eine Ampel.'],
    ['c9779f50-f34d-4bc2-b559-e2d5494010df', 'Akustik-Cover zu zweit im offenen Kofferraum.'],
    ['04592c9f-625b-49a0-9906-f79a61e8435b', 'Gesungen auf dem Deck eines Schiffs.'],
  ],
  'dieser-song-ist-fuer-dich-wenn': [
    ['da6cada4-a099-460a-a485-ddafa4f63aeb', 'Spricht Menschen an, die zu viel grübeln.'],
    ['773fa4fd-e4e2-4f5f-bd38-ba21616afc56', 'Für alle, die aus Angst vor Herzschmerz auf Abstand gehen.'],
  ],
  'live-moment-mit-songtext': [
    ['4ab473a9-df86-428f-a3ac-1331aa6f2e2f', 'Eine einzige Einstellung, der Text läuft mit.'],
    ['aac20d95-1d85-415b-a5ee-87f6bbfd1a24', 'Von hinten gefilmt, mit Blick auf das Lichtermeer.'],
    ['161e9558-3c35-4d8e-b4c1-b77856a76785', 'Nahaufnahme auf der Bühne, jede Zeile als Text.'],
  ],
  'antwort-auf-einen-kommentar': [
    ['328634dc-4085-402a-9c62-c56b8214e597', 'Ein Kommentar schlägt den Song als Wrestling-Einmarschmusik vor.'],
    ['284c5cff-d9dc-4bdd-9706-bd5aa8cddc27', 'Ein Fan bekam einen Strafzettel und gibt dem Song die Schuld.'],
    ['01fcea75-a096-42ee-850c-5af6c199f704', 'Ein Kommentar lobt eine Zeile, dann kommt genau diese Stelle.'],
  ],
  'genre-mix-mit-ansage': [
    ['a85eb02f-dc17-4b78-82be-ee1d09638005', 'Fragt nach Country-Rap und legt direkt los.'],
    ['938d4b57-067a-4881-87ff-8fae1ec78de2', 'Pop-Punk der 2000er als EDM, mit Countdown zum Drop.'],
    ['81fd9656-0edf-4f31-9327-9ed7912c49b3', 'Klassik trifft Frenchcore.'],
  ],
  'pov-aus-dem-musikeralltag': [
    ['ba4afb7c-49d3-419a-9503-bf9d6170ec1f', 'Der eigene Song läuft zum ersten Mal im Radio.'],
    ['38d9d9f6-d422-4c7c-acea-5cbbaf4af7c2', 'Was Produzenten sagen, sobald der Artist das Studio verlässt.'],
    ['af8caecb-ff99-43d0-9a14-68c603814e79', 'Aus Sicht des Dates: Er wird mal ein berühmter Sänger.'],
  ],
  'jemand-hoert-den-song-zum-ersten-mal': [
    ['c836844f-4cbc-4db1-8acd-a1169dbc5636', 'Der Cousin hört den neuen Song im Auto.'],
    ['4b5eaf81-4e39-4a7c-8bb0-10f378426f69', 'Die Mutter weiß nicht, dass es im Song um sie geht.'],
    ['14ec985a-ba35-441f-8a82-c4fb6c6df814', 'Ein Liebeslied, direkt der Freundin vorgesungen.'],
  ],
  'ein-bild-das-fragen-aufwirft': [
    ['2933e075-a0ff-464e-8f2c-38a296945b8b', 'Ein Mann auf einer Leiter am Rollfeld, gefilmt aus dem Flugzeug.'],
    ['9a0fbfa5-6bea-45d3-80a2-f137f3f014aa', 'Ein Musikvideo, gedreht mit der Türklingelkamera.'],
    ['65135d27-cd00-4aee-a77e-253df9b20d37', '„Er zahlt 100 Dollar pro Stunde, um das aufzunehmen.“'],
  ],
  'sketch-zum-song': [
    ['7bfcaf8b-3d79-4118-82ec-0d1c3bad92bd', 'Den Ex hassen wollen, obwohl er nichts falsch gemacht hat.'],
    ['a184a125-70a9-4e80-9498-51e9ec283d72', 'Der Mitarbeiter am Drive-in feiert den Song.'],
    ['3840e1d0-5f3c-46cd-aacb-8dfe190112b8', 'Ein Rapper landet aus Versehen auf einem Rockbeat.'],
  ],
  'eine-situation-die-jeder-kennt': [
    ['735412c3-d9bb-44bf-b031-2dfdb2f179ac', 'Früh ins Bett wollen und um 3 Uhr noch wach sein.'],
    ['e536d44c-9b29-439e-ab8b-87bf506d4a97', 'Am Morgen danach erzählen die Freunde, was passiert ist.'],
    ['7e721f32-76fa-4102-b115-0150c625e346', 'Der Ex wohnt im selben Viertel.'],
  ],
  'stimmungsvideo': [
    ['d02fe537-a612-4f77-9428-f4d1afd92442', 'Der Song passt zum Sonnenuntergang.'],
    ['e945e4a7-20c5-44c2-ba34-6dc833ee4720', 'Sonnenuntergang über der Autobahn, dazu der Songtext.'],
    ['c15cdd29-588f-417c-a017-fce5eaefcda0', 'Nachts an der Tankstelle statt auf der Party.'],
  ],
  'foto-slideshow-mit-geschichte': [
    ['b593b75d-aab4-443e-a1c1-9396980be6ac', 'Wie eine Freundschaft langsam auseinandergeht.'],
    ['1f163849-404d-40b6-8ac4-aaf9788d0ea6', 'Selbstironisch über den verlorenen Glanz.'],
    ['331d742b-44c3-41fd-aad5-8b8656c1f9dd', 'Ein Wunsch, Bild für Bild erzählt.'],
  ],
  'die-geschichte-hinter-dem-song': [
    ['62989dc5-5818-4293-a6ff-c873f697425c', 'Geschrieben in einer Zeit, in der sich der Sänger wie eine Last fühlte.'],
    ['144d4478-49ea-4aea-b9ab-a3e6932c37e1', 'Sie wünscht sich, dass jemand den Song auf der Hochzeit spielt.'],
    ['fad95064-d68b-439a-9063-afc79cc4f55c', 'Statt noch einem Trennungslied schrieb sie ein Rachelied.'],
  ],
  'dein-weg-als-artist': [
    ['bf1810a6-f4db-4ce6-8e96-fc9bada08e0d', 'Vom Kinderfoto mit Gitarre auf die große Bühne.'],
    ['d9b5f079-546c-4d74-8e9a-ac2b90485b48', 'Alles auf die Musik gesetzt, erzählt mit Kaffee im Garten.'],
    ['1a000ffb-0680-4a3d-a0e3-dc8dec128e65', 'Geht der Song durch die Decke, hören die Bewerbungen auf.'],
  ],
  // No format of their own in the library, so these are similar videos.
  'Demo gegen fertige Version': [
    ['836247e1-b10e-481c-ac40-2b289ecb8e92', 'Beginnt mit der Akustikversion, im Bild steht „How it started“.'],
    ['817809a2-408e-4765-992f-edfd2955cbee', 'Freundin und Cousin singen den Hintergrundgesang ein.'],
  ],
  'Countdown zum Release': [
    ['4679b886-e162-4c84-8232-13075e7401bc', 'Ein Countdown bis zum Start der Open-Air-Saison.'],
    ['63a87653-2eff-45b0-af1c-88798cb3a7c1', '„Ihr habt gefragt“: Der Song kommt auf alle Plattformen.'],
  ],
  'Der Morgen nach dem Release': [
    ['db1cc00f-7f77-4cf1-9731-dec43939192b', 'Wie es sich anfühlt, eigene Musik zu veröffentlichen.'],
    ['c1a7e3a1-94eb-4483-8a8e-0477215c5e74', 'Eine Band erzählt, was 100.000 Streams einbringen.'],
  ],
  'Eine Spur nach der anderen': [
    ['300fcb34-8e25-4eea-9b89-0fbd845fd434', '„Gib mir einen Beat“: Sie singt die Melodie dazu.'],
    ['df10d2a8-9b81-468a-a92a-a083845414f6', 'Ein Ausschnitt des Songs, gesungen im Studio.'],
  ],
  'Ein Fehler, aus dem du gelernt hast': [
    ['1426edb1-2fff-4013-a018-b031d2dcd100', 'Ein Fehler, der im fertigen Schnitt geblieben ist.'],
    ['0317b67d-d6b5-4daa-8807-dd5c4f20929b', 'Die Pannen hinter einem scheinbar perfekten Video.'],
  ],
  'Zwei Versionen zur Wahl': [
    ['c9779f50-f34d-4bc2-b559-e2d5494010df', 'Akustik-Cover zu zweit im offenen Kofferraum.'],
    ['8d3b146d-5b64-4626-8bef-f28ce0c1c34d', 'Über schneller gemachte Versionen der eigenen Songs.'],
  ],
  'Offene Strophe': [
    ['f895a568-8801-4e67-a65d-e9a587aa2eb7', 'Sie singt spontan eine zweite Stimme dazu.'],
    ['089f4f58-7b2d-4431-a5f5-7d56ebf44a00', 'Acht Takte vom Rapper, acht Takte vom Produzenten.'],
  ],
};
const ART = { Performance: 'Performance', Unterhaltung: 'Entertainment', Relatable: 'Relatable', Persönlich: 'Personal' };
const SITE = 'https://swipeup-marketing.com/library';
const seen = new Set();
export const CONTENT = days.map(([day, kind, format, idea, anchor, hook]) => {
  // Two examples per format. Its second day starts with the one not shown yet.
  const videos = EXAMPLES[anchor || format] ?? [];
  const again = seen.has(format);
  seen.add(format);
  return {
    day, kind, format, idea, hook,
    link: anchor && `${LIBRARY}#${anchor}`,
    examples: (again ? videos.slice(-2).reverse() : videos.slice(0, 2)).map(([id, text]) => ({ text, link: `${SITE}?video=${id}` })),
    more: ART[kind] ? { text: `Mehr Videos der Art „${kind}“`, link: `${SITE}?art=${ART[kind]}` } : { text: 'Alle Videos der Library', link: SITE },
  };
});
export const PHASES = [
  { name: 'Woche vor dem Release', goal: 'Neugierig machen und den Song vorstellen', from: -11, to: -5 },
  { name: 'Release-Woche', goal: 'Auf den Freitag hinführen, dann das Release feiern', from: -4, to: 2 },
  { name: 'Erste Woche danach', goal: 'Reaktionen nutzen und den Song neu zeigen', from: 3, to: 9 },
  { name: 'Zweite Woche danach', goal: 'Wiederholen, was funktioniert hat', from: 10, to: 14 },
];
