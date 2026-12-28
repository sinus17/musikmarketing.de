// Release plan generator: rules, calculation and output. Used by the page at build time and by the browser.
const DAY = 864e5;
export const RULES = {
  minGap: 4, maxGap: 8,          // weeks between two releases
  prepare: 8,                    // weeks between today and the suggested first release, used to get everything ready
  lead: { fertig: 0, mix: 0, skizze: 6 }, // weeks a sketch needs longer than a finished song
  lastWeek: 47,                  // last release week, so that its 30 days of ads still fit into the 12 months
  master: -28, postFrom: -11, postTo: 14, adsTo: 29, // days relative to the release Friday
  days: 365,
};
export const LABELS = { fertig: 'fertig gemastert', mix: 'fast fertig', skizze: 'geplant' };
export const POST_DAYS = RULES.postTo - RULES.postFrom + 1;

export const addDays = (d, n) => new Date(+d + n * DAY);
/** 'YYYY-MM-DD' to a UTC date, null if invalid. */
export const parseDay = (s) => {
  const d = /^\d{4}-\d\d-\d\d$/.test(s ?? '') ? new Date(s + 'T00:00:00Z') : null;
  return d && !isNaN(+d) && iso(d) === s ? d : null;
};
export const iso = (d) => d.toISOString().slice(0, 10);
const de = (d) => iso(d).split('-').reverse().join('.');
export const short = (d) => de(d).slice(0, 6);
const count = (n) => Math.min(30, Math.max(0, Math.floor(Number(n)) || 0));

/** The date itself if it is a Friday, otherwise the next one. */
export const toFriday = (d) => addDays(d, (5 - d.getUTCDay() + 7) % 7);
/** Suggested first release: a Friday with enough time to prepare, more if there are only sketches. */
export const suggestStart = (today, onlySketches) => toFriday(addDays(today, (RULES.prepare + (onlySketches ? RULES.lead.skizze : 0)) * 7));

/** Spread the songs over 12 months: finished ones first, every gap between 4 and 8 weeks. The plan starts with the first release, always on a Friday. */
export function makePlan(input) {
  const { minGap, maxGap, lead, lastWeek } = RULES;
  const start = toFriday(input.start);
  const songs = ['fertig', 'mix', 'skizze'].flatMap((kind) => Array(count(input[kind])).fill(kind));
  const weeks = [];
  for (const [i, kind] of songs.entries()) {
    if (!i) { weeks.push(0); continue; }
    const last = weeks[i - 1];
    // Songs that can still follow, this one included.
    const left = Math.min(songs.length - i, Math.floor((lastWeek - last) / minGap));
    if (left < 1) break;
    const gap = Math.min(maxGap, Math.max(minGap, Math.round((lastWeek - last) / left)));
    const week = Math.max(last + gap, songs[0] === 'skizze' ? 0 : lead[kind]);
    if (week > lastWeek) break;
    weeks.push(week);
  }
  const releases = weeks.map((w, i) => {
    const date = addDays(start, w * 7);
    return {
      kind: songs[i], date, title: input.titles?.[i]?.trim() || `Song ${i + 1}`,
      master: addDays(date, RULES.master), postFrom: addDays(date, RULES.postFrom), postTo: addDays(date, RULES.postTo), adsTo: addDays(date, RULES.adsTo),
    };
  });
  const gaps = weeks.slice(1).map((w, i) => w - weeks[i]);
  const rest = lastWeek - (weeks.at(-1) ?? 0);
  // Posting begins before the first release, so the timeline can start earlier than the plan.
  const from = releases.length && releases[0].postFrom < start ? releases[0].postFrom : start;
  return { start, from, end: addDays(start, RULES.days - 1), releases, gaps, total: songs.length, over: songs.length - releases.length, missing: releases.length && rest >= minGap ? Math.ceil(rest / maxGap) : 0 };
}

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const range = (a, b) => (a === b ? `${a}` : `${a} bis ${b}`);
const songsWord = (n) => (n === 1 ? '1 Song' : `${n} Songs`);

export function renderSummary(p, today) {
  if (!p.releases.length) return '<p>Trag mindestens einen Song ein, dann erscheint hier dein Plan.</p>';
  const n = p.releases.length;
  const facts = [
    [n, n === 1 ? 'Release' : 'Releases'],
    ...(p.gaps.length ? [[range(Math.min(...p.gaps), Math.max(...p.gaps)), 'Wochen Abstand']] : []),
    [n * POST_DAYS, 'Tage mit Video'],
  ];
  const [first] = p.releases;
  const notes = [
    today && first.date >= today && first.master < today && `Für ${esc(first.title)} müsste der Master schon am ${de(first.master)} beim Vertrieb sein. Leg das erste Release später, wenn das nicht klappt.`,
    p.missing && `Dein Plan endet am ${de(p.releases.at(-1).date)}, danach ist noch Platz. Mit ${songsWord(p.missing)} mehr sind die 12 Monate voll.`,
    p.over && `${songsWord(p.over)} ${p.over === 1 ? 'passt' : 'passen'} bei mindestens vier Wochen Abstand nicht mehr in die 12 Monate. ${p.over === 1 ? 'Heb ihn' : 'Heb sie'} für das nächste Jahr auf oder fass Songs zu einer EP zusammen.`,
  ].filter(Boolean);
  return `<ul class="rp-facts">${facts.map(([a, b]) => `<li><strong>${a}</strong> ${b}</li>`).join('')}</ul>${notes.map((t) => `<p>${t}</p>`).join('')}`;
}

const MONTHS = ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'];
export function renderTimeline(p) {
  if (!p.releases.length) return '';
  const day = (d) => Math.round((d - p.from) / DAY);
  const days = day(p.end) + 1;
  const pos = (d) => `left:${(day(d) / days * 100).toFixed(3)}%`;
  const width = (a, b) => `width:${((day(b) - day(a) + 1) / days * 100).toFixed(3)}%`;
  const months = [];
  for (let d = new Date(Date.UTC(p.from.getUTCFullYear(), p.from.getUTCMonth(), 1)); d <= p.end; d = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1))) {
    const from = d < p.from ? p.from : d;
    const next = addDays(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 1)), -1);
    const to = next > p.end ? p.end : next;
    // A few leftover days at either end are too narrow for a name.
    months.push(`<span style="${pos(from)};${width(from, to)}">${day(to) - day(from) > 22 ? `<b>${MONTHS[d.getUTCMonth()]}</b>` : ''}</span>`);
  }
  const weeks = [];
  for (let d = addDays(p.from, (8 - p.from.getUTCDay()) % 7); d <= p.end; d = addDays(d, 7)) weeks.push(`<span style="${pos(d)}">${short(d)}</span>`);
  return `<div class="rp-months" aria-hidden="true">${months.join('')}</div><div class="rp-weeks" aria-hidden="true">${weeks.join('')}</div>${p.releases.map((r, i) => `<div class="rp-row"><button type="button" class="rp-name" data-go="${i}"><b data-name="${i}">${esc(r.title)}</b> ${de(r.date)}</button><div class="rp-bars" aria-hidden="true"><i class="rp-post" style="${pos(r.postFrom)};${width(r.postFrom, r.postTo)}"><span>Posten ab ${short(r.postFrom)}</span></i><i class="rp-ads" style="${pos(r.date)};${width(r.date, r.adsTo)}"><span>Ads bis ${short(r.adsTo)}</span></i><i class="rp-day" style="${pos(r.date)}"></i></div></div>`).join('')}`;
}

export const renderRows = (p) => p.releases.map((r, i) => `<tr><td><strong>${de(r.date)}</strong></td><td data-label="Song"><input type="text" maxlength="60" data-title="${i}" value="${esc(r.title)}" aria-label="Titel von Song ${i + 1}"> <small>${LABELS[r.kind]}</small></td><td data-label="Master beim Vertrieb bis">${de(r.master)}</td><td data-label="Täglich posten">${de(r.postFrom)} bis ${de(r.postTo)}</td><td data-label="Ads mindestens">${de(r.date)} bis ${de(r.adsTo)}</td></tr>`).join('');

export const toCsv = (p) => '\ufeff' + [['Release', 'Song', 'Stand', 'Master beim Vertrieb bis', 'Posten ab', 'Posten bis', 'Ads ab', 'Ads mindestens bis'],
  ...p.releases.map((r) => [de(r.date), r.title, LABELS[r.kind], de(r.master), de(r.postFrom), de(r.postTo), de(r.date), de(r.adsTo)])]
  .map((row) => row.map((c) => `"${c.replace(/"/g, '""')}"`).join(';')).join('\r\n') + '\r\n';

/** Calendar lines may have at most 75 bytes, longer ones continue after a space. */
const fold = (line) => {
  const out = [''];
  let size = 0;
  for (const c of line) {
    const n = new TextEncoder().encode(c).length;
    if (size + n > 74) { out.push(' '); size = 1; }
    out[out.length - 1] += c;
    size += n;
  }
  return out.join('\r\n');
};
/** @param {[string, Date, Date, string, string?][]} entries id, first day, last day, title, note */
function calendar(entries, now) {
  const text = (s) => s.replace(/\\/g, '\\\\').replace(/([;,])/g, '\\$1').replace(/\s+/g, ' ');
  const plain = (d) => iso(d).replaceAll('-', '');
  const stamp = now.toISOString().replace(/[-:]|\.\d+/g, '');
  const events = entries.map(([id, from, to, title, note]) => ['BEGIN:VEVENT', `UID:${id}@musikmarketing.de`, `DTSTAMP:${stamp}`, `DTSTART;VALUE=DATE:${plain(from)}`, `DTEND;VALUE=DATE:${plain(addDays(to, 1))}`, `SUMMARY:${text(title)}`, ...(note ? [`DESCRIPTION:${text(note)}`] : []), 'TRANSP:TRANSPARENT', 'END:VEVENT']);
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//musikmarketing.de//Release-Plan//DE', 'CALSCALE:GREGORIAN', ...events.flat(), 'END:VCALENDAR'].map(fold).join('\r\n') + '\r\n';
}
export const toIcs = (p, now = new Date()) => calendar(p.releases.flatMap((r, i) => [
  ['master', r.master, r.master, `Master beim Vertrieb: ${r.title}`],
  ['posten', r.postFrom, r.postTo, `Täglich posten: ${r.title}`],
  ['release', r.date, r.date, `Release: ${r.title}`],
  ['ads', r.date, r.adsTo, `Ads laufen: ${r.title}`],
].map(([id, ...rest]) => [`${iso(p.start).replaceAll('-', '')}-${i + 1}-${id}`, ...rest])), now);
/** One calendar entry for each video of the first release. */
export const toContentIcs = (p, content, now = new Date()) => calendar(content.map((c) => {
  const date = addDays(p.releases[0].date, c.day);
  return [`${iso(p.start).replaceAll('-', '')}-video-${c.day - RULES.postFrom + 1}`, date, date, `Video: ${c.format} (${p.releases[0].title})`, c.idea];
}), now);
