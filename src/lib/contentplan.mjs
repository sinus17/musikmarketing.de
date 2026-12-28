// Example content plan for one release: one video a day over the whole posting period.
// Formats and example videos come from SwipeUp's free library.
export const LIBRARY = 'https://swipeup-marketing.com/content-ideen-fuer-musiker';
/** [day relative to the release Friday, kind, format, what to film, anchor of the format in the library,
 *  example videos: [id in the library, what happens, account, platform]. The first one is the picture of the day.] */
const days = [
  [-11, 'Persönlich', 'Worum es im Song geht', 'Erzähl kurz, wann und warum du den Song geschrieben hast. Danach spielst du die Stelle, um die es geht.', 'die-geschichte-hinter-dem-song', [
    ['62989dc5-5818-4293-a6ff-c873f697425c', 'Er hat den Song geschrieben, als er sich wie eine Last für alle fühlte.', 'reaganbeem', 'TikTok'],
    ['144d4478-49ea-4aea-b9ab-a3e6932c37e1', 'Sie wünscht sich, dass jemand den Song auf seiner Hochzeit spielt.', 'laurenspencersmith', 'TikTok'],
  ]],
  [-10, 'Performance', 'Singen an einem ungewöhnlichen Ort', 'Sing die stärkste Stelle dort, wo man es nicht erwartet: im Parkhaus, am Bahnsteig oder auf einem Boot. Ohne Intro.', 'singen-an-einem-ungewoehnlichen-ort', [
    ['4c41977e-63b9-4357-b2e6-4874d718d63b', 'Hinter der Sängerin sitzt jemand auf einer Ampel.', 'lyviamusic', 'TikTok'],
    ['04592c9f-625b-49a0-9906-f79a61e8435b', 'Gesungen auf dem Deck eines Schiffs.', 'beaandherbizness', 'TikTok'],
    ['63440cf6-0449-4595-ad54-22a210525bcf', 'Mit Mikrofonständer an der Straße.', 'lyviamusic', 'TikTok'],
  ]],
  [-9, 'Relatable', 'Eine Situation, die jeder kennt', 'Nimm eine Szene aus deinem Songtext, die viele schon erlebt haben, und schreib sie in einem Satz ins Bild.', 'eine-situation-die-jeder-kennt', [
    ['7e721f32-76fa-4102-b115-0150c625e346', '„Wenn dein Ex im selben Viertel wohnt“', 'paulinawagner_official', 'TikTok'],
    ['735412c3-d9bb-44bf-b031-2dfdb2f179ac', 'Früh ins Bett wollen und um 3 Uhr noch wach sein.', '6arelyhuman', 'TikTok'],
  ]],
  [-8, 'Unterhaltung', 'POV aus dem Musikeralltag', 'Spiel einen Moment nach, den du als Musiker kennst, zum Beispiel den ersten Check des Masters im Auto.', 'pov-aus-dem-musikeralltag', [
    ['ba4afb7c-49d3-419a-9503-bf9d6170ec1f', 'Der eigene Song läuft zum ersten Mal im Radio.', 'lauranahr', 'TikTok'],
    ['38d9d9f6-d422-4c7c-acea-5cbbaf4af7c2', 'Was Produzenten sagen, wenn der Artist das Studio verlassen hat.', 'evilnocap', 'Instagram'],
    ['91fb7b1f-1778-4678-99a7-f04016d4f045', 'Wie verschiedene Produzenten ins Studio kommen.', 'evilnocap', 'Instagram'],
  ]],
  [-7, 'Performance', 'Im Studio', 'Zeig, wie eine Stelle entstanden ist: die erste Sprachmemo, eine Gesangsaufnahme oder den Chor im Refrain.', '', [
    ['df10d2a8-9b81-468a-a92a-a083845414f6', 'Sie singt einen Ausschnitt im Studio.', 'its.emei', 'TikTok'],
    ['817809a2-408e-4765-992f-edfd2955cbee', 'Beste Freundin und Cousin singen den Hintergrundgesang ein.', 'tinashe', 'TikTok'],
  ]],
  [-6, 'Relatable', 'Stimmungsvideo', 'Such eine Aufnahme, die so aussieht, wie der Song klingt. Dazu ein Satz, wann man ihn hören sollte.', 'stimmungsvideo', [
    ['e945e4a7-20c5-44c2-ba34-6dc833ee4720', 'Sonnenuntergang über der Autobahn, der Song für die Heimfahrt.', 'cathleenkleinert', 'TikTok'],
    ['c15cdd29-588f-417c-a017-fce5eaefcda0', 'Lieber nachts durch die Gegend fahren als auf die Party.', '_danieluriass', 'TikTok'],
  ]],
  [-5, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Spiel den Song jemandem vor, der dich gut kennt, und film die Reaktion. Frag vorher, ob du das posten darfst.', 'jemand-hoert-den-song-zum-ersten-mal', [
    ['c836844f-4cbc-4db1-8acd-a1169dbc5636', 'Der Cousin hört den neuen Song im Auto.', 'leona_shijaku', 'TikTok'],
    ['4b5eaf81-4e39-4a7c-8bb0-10f378426f69', 'Die Mutter weiß nicht, dass es im Song um sie geht.', 'jessiamusic', 'TikTok'],
  ]],
  [-4, 'Performance', '„Dieser Song ist für dich, wenn …“', 'Sag im ersten Satz, für wen der Song ist. Je genauer, desto besser. Dann sing los.', 'dieser-song-ist-fuer-dich-wenn', [
    ['773fa4fd-e4e2-4f5f-bd38-ba21616afc56', 'Für alle, die andere von sich wegstoßen.', 'presence.songs', 'TikTok'],
    ['da6cada4-a099-460a-a485-ddafa4f63aeb', 'Für Menschen, die zu viel grübeln.', 'oscarbluemusic', 'TikTok'],
  ]],
  [-3, 'Unterhaltung', 'Ein Bild, das Fragen aufwirft', 'Fang mit etwas an, das man nicht sofort versteht. Der Song läuft dazu, die Erklärung kommt später oder gar nicht.', 'ein-bild-das-fragen-aufwirft', [
    ['004b58a2-725b-4ced-abfb-6d142222914e', 'Ein Astronaut kündigt in der U-Bahn die Tour an.', 'itscivo', 'TikTok'],
    ['65135d27-cd00-4aee-a77e-253df9b20d37', '„Er zahlt 100 Dollar pro Stunde, um das aufzunehmen.“', 'ab3hree', 'TikTok'],
    ['2933e075-a0ff-464e-8f2c-38a296945b8b', 'Ein Mann auf einer Leiter am Rollfeld, gefilmt aus dem Flugzeug.', 'citizen_theartist', 'Instagram'],
  ]],
  [-2, 'Performance', 'Live-Moment mit Songtext', 'Nimm eine Aufnahme vom letzten Konzert oder aus dem Proberaum und blende den Text mit ein.', 'live-moment-mit-songtext', [
    ['161e9558-3c35-4d8e-b4c1-b77856a76785', 'Nah dran auf der Bühne, jede Zeile als Text.', 'wethreemusic', 'TikTok'],
    ['aac20d95-1d85-415b-a5ee-87f6bbfd1a24', 'Von hinten gefilmt, mit Blick auf die Handylichter.', 'kenzie', 'Instagram'],
    ['4ab473a9-df86-428f-a3ac-1331aa6f2e2f', 'Eine einzige Einstellung, der Text läuft mit.', 'maxmcnown', 'TikTok'],
  ]],
  [-1, 'Persönlich', 'Dein Weg als Artist', 'Zeig, wo du angefangen hast und wo du heute stehst. Alte Fotos und Handyvideos reichen. Am Ende sagst du, dass der Song morgen kommt.', 'dein-weg-als-artist', [
    ['bf1810a6-f4db-4ce6-8e96-fc9bada08e0d', 'Vom Kinderfoto mit Gitarre auf die große Bühne.', 'timkamrad', 'TikTok'],
    ['d9b5f079-546c-4d74-8e9a-ac2b90485b48', 'Er hat alles aufgegeben, um Musik zu machen.', 'itsanthonyrusso', 'TikTok'],
    ['608cb135-d497-46e8-adc8-9e0cfbb62766', '„Niemand hört deine Musik freiwillig“', 'gizmomusic.official', 'TikTok'],
  ]],
  [0, 'Performance', 'Der Song ist da', 'Sag, dass der Song draußen ist, und spiel sofort die beste Stelle. Eine lange Ansage brauchst du nicht.', '', [
    ['63a87653-2eff-45b0-af1c-88798cb3a7c1', '„Ihr habt gefragt“: Der Song ist ab jetzt überall zu hören.', 'raye', 'TikTok'],
    ['6ae717ea-0b50-401c-b7a5-3febd69721d8', 'Ein Trennungslied, veröffentlicht am Valentinstag.', 'paigefishh', 'TikTok'],
  ]],
  [1, 'Persönlich', 'Wie sich der Release anfühlt', 'Erzähl ehrlich, wie der erste Tag war: Nachrichten, Streams, vielleicht auch die Stille danach.', '', [
    ['c1a7e3a1-94eb-4483-8a8e-0477215c5e74', 'Eine Band feiert 100.000 Streams und rechnet nach, was das einbringt.', 'listenuplongisland', 'Instagram'],
    ['db1cc00f-7f77-4cf1-9731-dec43939192b', 'Wie es sich anfühlt, eigene Musik zu posten.', 'elitheguy812', 'Instagram'],
  ]],
  [2, 'Relatable', 'Foto-Slideshow mit Geschichte', 'Fünf bis sieben Fotos, auf jedem ein kurzer Satz. Zusammen erzählen sie die Geschichte aus dem Song.', 'foto-slideshow-mit-geschichte', [
    ['1f163849-404d-40b6-8ac4-aaf9788d0ea6', 'Selbstironisch über den verlorenen Glanz.', 'matheamatheamathea', 'TikTok'],
    ['b593b75d-aab4-443e-a1c1-9396980be6ac', 'Wie eine Freundschaft langsam auseinandergeht.', 'meller.meller', 'TikTok'],
    ['0592732d-d0d2-4137-99e8-26f2f28010d9', '„Deine Musik ist nicht für die breite Masse geeignet“', 'lna.wav', 'TikTok'],
  ]],
  [3, 'Performance', 'Antwort auf einen Kommentar', 'Such dir einen guten Kommentar aus, blende ihn ein und antworte mit der passenden Stelle im Song.', 'antwort-auf-einen-kommentar', [
    ['284c5cff-d9dc-4bdd-9706-bd5aa8cddc27', 'Ein Fan bekam einen Strafzettel und gibt dem Song die Schuld.', 'beyondawareness', 'TikTok'],
    ['01fcea75-a096-42ee-850c-5af6c199f704', 'Ein Kommentar lobt eine Zeile, dann kommt genau diese Stelle.', 'damn_baeby', 'TikTok'],
    ['328634dc-4085-402a-9c62-c56b8214e597', 'Ein Kommentar schlägt den Song als Wrestling-Einmarschmusik vor.', 'joshmagnolia', 'TikTok'],
  ]],
  [4, 'Unterhaltung', 'Sketch zum Song', 'Spiel eine Zeile aus dem Song als kurze Szene. Zwei Leute und ein Ort genügen.', 'sketch-zum-song', [
    ['a184a125-70a9-4e80-9498-51e9ec283d72', 'Der Mitarbeiter am Drive-in feiert den Song.', 'timkamrad', 'TikTok'],
    ['3840e1d0-5f3c-46cd-aacb-8dfe190112b8', 'Ein Rapper landet aus Versehen auf einem Rockbeat.', 'phix806', 'TikTok'],
    ['7bfcaf8b-3d79-4118-82ec-0d1c3bad92bd', 'Den Ex hassen wollen, obwohl er nichts falsch gemacht hat.', 'alexanderstewart', 'TikTok'],
  ]],
  [5, 'Performance', 'Refrain direkt in die Kamera', 'Sing den Refrain in einer einzigen Einstellung, nah an der Kamera. Der Text läuft mit.', '', [
    ['1ece282e-c763-42fb-ad6a-69c1c68f398d', 'Die ganze Band zieht singend durch die Straße.', 'letterssenthome', 'TikTok'],
    ['41084391-8443-4b1b-a8c3-48e92f1d8758', 'Er singt den Refrain in die Handykamera.', 'laurenznikolaus', 'TikTok'],
  ]],
  [6, 'Relatable', 'Eine Situation, die jeder kennt', 'Gleiche Idee wie in der ersten Woche, diesmal mit einer anderen Szene aus dem Song.', 'eine-situation-die-jeder-kennt', [
    ['e536d44c-9b29-439e-ab8b-87bf506d4a97', 'Eine Nachricht kommt: „Kommst du heute Abend mit?“', 'chasetaomi_', 'TikTok'],
    ['eb2f5006-8813-4b63-93cb-d2d11ec9d3a3', 'Wenn man den Songtext nicht kennt.', 'timkamrad', 'TikTok'],
  ]],
  [7, 'Performance', 'Genre-Mix mit Ansage', 'Sag, was gleich kommt, zum Beispiel „mein Song als Techno-Remix“, und spiel dann sofort den Refrain.', 'genre-mix-mit-ansage', [
    ['938d4b57-067a-4881-87ff-8fae1ec78de2', 'Pop-Punk der 2000er als EDM.', 'stvwmusic', 'TikTok'],
    ['a85eb02f-dc17-4b78-82be-ee1d09638005', 'Fragt nach Country-Rap und legt direkt los.', 'shaboozey3', 'TikTok'],
    ['7f5a0236-c6dc-4644-b44e-8c02239c3c42', 'Ein DJ zeigt seinen Remix.', 'fullcratemusic', 'TikTok'],
  ]],
  [8, 'Unterhaltung', 'Jemand hört den Song zum ersten Mal', 'Diesmal mit jemandem, der dich kaum kennt, oder mit der Person, um die es im Song geht.', 'jemand-hoert-den-song-zum-ersten-mal', [
    ['14ec985a-ba35-441f-8a82-c4fb6c6df814', 'Er zeigt seiner Freundin das Liebeslied, das er für sie geschrieben hat.', 'davidkushner', 'TikTok'],
    ['af8caecb-ff99-43d0-9a14-68c603814e79', 'Das Tinder-Date greift zur Gitarre.', 'imtomcooper', 'TikTok'],
  ]],
  [9, 'Persönlich', 'Hinter den Kulissen', 'Zeig, was beim Dreh oder bei der Aufnahme schiefging. Das darf ruhig unfertig aussehen.', '', [
    ['1426edb1-2fff-4013-a018-b031d2dcd100', 'Ein Fehler, der im fertigen Schnitt geblieben ist.', 'citizen_theartist', 'Instagram'],
    ['aef8a00e-1895-4d09-b1e0-c067ffe377f7', 'Der Strand im Video ist in Wirklichkeit ein Fernseher.', 'the_xo_team', 'Instagram'],
    ['0317b67d-d6b5-4daa-8807-dd5c4f20929b', 'Die Pannen hinter einem scheinbar perfekten Video.', 'queenchelseavfx', 'Instagram'],
  ]],
  [10, 'Performance', 'Akustikversion', 'Spiel den Refrain nur mit Gitarre oder Klavier. Frag, welche Version den Leuten besser gefällt.', '', [
    ['c9779f50-f34d-4bc2-b559-e2d5494010df', 'Akustik-Cover zu zweit im offenen Kofferraum.', 'thecalabasas', 'TikTok'],
    ['f7020206-b7ee-427c-b32b-7e2e3aa5185f', 'Er spielt und singt draußen auf der Wiese.', 'mackenzy.mackay', 'TikTok'],
  ]],
  [11, 'Relatable', 'Stimmungsvideo', 'Ein zweites Stimmungsvideo: anderer Ort, andere Tageszeit, andere Zeile.', 'stimmungsvideo', [
    ['d02fe537-a612-4f77-9428-f4d1afd92442', '„Wenn der Song zur Aussicht passt“', 'bensonarchives', 'TikTok'],
    ['90606f91-8afd-4c01-bdfa-8e439b5e93d2', 'Ein ruhiger Abendhimmel und ein Satz, der Mut macht.', 'oscarbluemusic', 'TikTok'],
  ]],
  [12, 'Performance', 'Zu zweit singen', 'Hol dir jemanden für die zweite Stimme dazu. Oder lass eine Stelle frei, damit andere per Duett einsteigen können.', '', [
    ['f895a568-8801-4e67-a65d-e9a587aa2eb7', 'Sie singt spontan eine zweite Stimme dazu.', 'aliciaundjasmina', 'TikTok'],
    ['e28f197a-8878-4cf1-90ea-b766178d7916', 'Zwei Sänger teilen sich den Song auf der Bühne.', 'hero.musik', 'TikTok'],
  ]],
  [13, 'Persönlich', 'Worum es im Song geht', 'Erklär die Zeile, nach der in den Kommentaren am häufigsten gefragt wird.', 'die-geschichte-hinter-dem-song', [
    ['fad95064-d68b-439a-9063-afc79cc4f55c', 'Statt noch einem Trennungslied schrieb sie ein Rachelied.', 'leahkatemusic', 'TikTok'],
    ['bf329887-ca4d-48f3-9b21-067a2bad0624', 'Ein Lied für die Frau, die er noch gar nicht kennt.', 'mackenzy.mackay', 'TikTok'],
  ]],
  [14, 'Dein bestes', 'Dein bestes Video, neu gedreht', 'Schau nach, welches Video die Leute am längsten angesehen haben. Dreh es noch mal mit einem anderen Einstieg.', '', []],
];
const ART = { Performance: 'Performance', Unterhaltung: 'Entertainment', Relatable: 'Relatable', Persönlich: 'Personal' };
const SITE = 'https://swipeup-marketing.com/library';
export const CONTENT = days.map(([day, kind, format, idea, anchor, videos]) => ({
  day, kind, format, idea,
  link: anchor && `${LIBRARY}#${anchor}`,
  examples: videos.map(([id, text, account, platform]) => ({ text, credit: `@${account} auf ${platform}`, image: `/images/content-beispiele/${id}.webp`, link: `${SITE}?video=${id}` })),
  more: ART[kind] ? { text: `Mehr Videos der Art „${kind}“`, link: `${SITE}?art=${ART[kind]}` } : { text: 'Alle Videos der Library', link: SITE },
}));
export const PHASES = [
  { name: 'Woche vor dem Release', goal: 'Den Song vorstellen', from: -11, to: -5 },
  { name: 'Release-Woche', goal: 'Am Freitag kommt der Song', from: -4, to: 2 },
  { name: 'Erste Woche danach', goal: 'Auf Reaktionen eingehen', from: 3, to: 9 },
  { name: 'Zweite Woche danach', goal: 'Wiederholen, was gut lief', from: 10, to: 14 },
];
