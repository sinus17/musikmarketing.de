import { existsSync } from 'node:fs';
// Runs the release plan generator through every mix of songs and checks Philipp's rules.
import { CONTENT, PHASES } from '../src/lib/contentplan.mjs';
import { toAgentPrompt } from '../src/lib/agentprompt.mjs';
import { makePlan, suggestStart, addDays, parseDay, iso, toIcs, toContentIcs, POST_DAYS, toCsv, renderTimeline, renderRows, RULES } from '../src/lib/releaseplan.mjs';
const bad = new Set();
const must = (ok, msg) => { if (!ok) bad.add(msg); };
let n = 0;
for (let s = 0; s < 7; s++) for (let a = 0; a <= 14; a++) for (let b = 0; b <= 14; b++) for (let c = 0; c <= 14; c++) {
  const start = addDays(parseDay('2027-12-27'), s);
  const p = makePlan({ start, fertig: a, mix: b, skizze: c });
  const id = `${iso(start)} ${a}/${b}/${c}`;
  n++;
  must(p.releases.length + p.over === a + b + c, `${id}: songs lost`);
  must((a + b + c === 0) === (p.releases.length === 0), `${id}: empty plan`);
  must(p.gaps.every((g) => g >= 4 && g <= 8), `${id}: gap ${p.gaps}`);
  must(!p.over || 47 - (p.releases.at(-1).date - p.releases[0].date) / 6048e5 < 4, `${id}: room left although songs are left over (${p.gaps})`);
  must(!(p.over && p.missing), `${id}: too many and too few`);
  if (p.releases.length) must(+p.releases[0].date === +p.start && p.start >= start && (p.start - start) / 864e5 < 7, `${id}: first release is not the chosen or next Friday`);
  for (const r of p.releases) {
    must(r.date.getUTCDay() === 5, `${id}: release not on Friday`);
    must(r.postFrom.getUTCDay() === 1 && (r.date - r.postFrom) / 864e5 === 11, `${id}: posting start`);
    must((r.postTo - r.date) / 864e5 === 14, `${id}: posting end`);
    must((r.adsTo - r.date) / 864e5 + 1 === 30, `${id}: ads shorter than 30 days`);
    must(r.postFrom >= p.from, `${id}: posting before the timeline`);
    must(r.adsTo <= p.end, `${id}: outside the 12 months`);
    must(a + b === 0 || (r.date - p.start) / 6048e5 >= RULES.lead[r.kind], `${id}: ${r.kind} too early`);
  }
}
const p = makePlan({ start: parseDay('2027-01-04'), fertig: 2, mix: 1, skizze: 1, titles: ['<img src=x onerror=1>"; Größe, ja', 'Ä'.repeat(60)] });
must(!/<img/.test(renderTimeline(p) + renderRows(p)), 'title is not escaped');
must(toIcs(p).split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75), 'calendar line too long');
must((toIcs(p).match(/BEGIN:VEVENT/g) ?? []).length === 16, 'calendar events');
must(toCsv(p).trim().split('\r\n').length === 5, 'csv rows');
must(CONTENT.length === POST_DAYS && CONTENT.every((c, i) => c.day === RULES.postFrom + i), 'content plan does not cover every posting day once');
must(CONTENT.every((c, i) => !i || c.kind !== CONTENT[i - 1].kind), 'same kind of video on two days in a row');
must(new Set(CONTENT.map((c) => c.idea)).size === CONTENT.length, 'content idea used twice');
must(CONTENT.every((c) => c.day === RULES.postTo || c.examples.length >= 2), 'day without two examples');
const shots = CONTENT.flatMap((c) => c.examples.map((v) => v.image));
must(new Set(shots).size === shots.length && shots.every((s) => existsSync(new URL(`../public${s}`, import.meta.url))), 'example video used twice or without picture');
must(CONTENT.every((c) => PHASES.filter((w) => c.day >= w.from && c.day <= w.to).length === 1), 'content day in no week or in two');
for (const [fertig, titles] of [[1, ['Nachtfahrt']], [12, []]]) {
  const plan = makePlan({ start: parseDay('2027-02-22'), fertig, mix: 0, skizze: 0, titles });
  const prompt = toAgentPrompt(plan, parseDay('2026-12-28'));
  must(plan.releases.every((r) => prompt.includes(`„${r.title}“ (`)) && CONTENT.every((c) => prompt.includes(c.idea)) && prompt.includes('Fr, 26.02.2027 (RELEASE)'), 'agent prompt misses songs, ideas or dates');
  must(!/undefined|NaN|\[object|null/.test(prompt) && !/[\u2013\u2014\u200b\u00a0]/.test(prompt) && prompt.length < 19000, `agent prompt broken or too long (${prompt.length})`);
}
const videos = toContentIcs(p, CONTENT);
must((videos.match(/BEGIN:VEVENT/g) ?? []).length === POST_DAYS && videos.split('\r\n').every((l) => new TextEncoder().encode(l).length <= 75), 'content calendar');
for (let d = 0; d < 7; d++) for (const only of [false, true]) {
  const today = addDays(parseDay('2026-12-28'), d), s = suggestStart(today, only), weeks = (s - today) / 6048e5;
  must(s.getUTCDay() === 5 && weeks >= (only ? 14 : 8) && weeks < (only ? 15 : 9), `suggested first release ${iso(s)}`);
}
must(!parseDay('2027-02-30') && !parseDay(''), 'invalid date accepted');
console.log(bad.size ? `FAIL release plan (${bad.size})\n     ${[...bad].slice(0, 8).join('\n     ')}` : `ok   release plan rules hold for ${n} inputs`);
process.exit(bad.size ? 1 : 0);
