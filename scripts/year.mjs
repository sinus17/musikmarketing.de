// Moves the year label in our copy from 2026 to 2027. Used by import-posts.mjs and by the tests.
// URLs never change. Real dates, quotes and figures from 2026 stay: with "2027" they would be wrong.
const KEEP = [
  /(Januar|Februar|März|April|Mai|Juni|Juli|August|September|Oktober|November|Dezember|\d\.\d\d\.)\s*2026$/, // dates
  /November 8, 2026$/, // title of a video
  /letztes Jahr muss ich sagen, dass 2026$/, // spoken in the video
  /2024-2026$/, /2025\/2026$/, /\(ab 2026$/, /neues in 2026$/, /Neu 2026$/, // when something happened
  /Benchmark:? ?\(2026$/, /Realistische Zahlen:? ?\(2026$/, /Deutscher Markt, 2026$/, /Beispiele:? ?\(2026$/, // figures and observations
];
const KEEP_AFTER = [/^2026 ist auf historischem Tief/, /^2026 nachweislich/, /^2026 noch nicht überlaufen/];

const plain = (s) => s.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ');
export function toYear(html) {
  html = html.replace(/2026 noch erlaubt ist, könnte 2027/g, '2027 noch erlaubt ist, könnte 2028');
  return html.replace(/<[^>]*>|2026/g, (m, i) => {
    if (m !== '2026') return m;
    const before = plain(html.slice(Math.max(0, i - 400), i).replace(/^[^<]*>/, '')) + '2026';
    const after = plain(html.slice(i, i + 200));
    return KEEP.some((r) => r.test(before)) || KEEP_AFTER.some((r) => r.test(after)) ? m : '2027';
  });
}
