import { makePlan, parseDay, iso, renderSummary, renderTimeline, renderRows, toCsv, toIcs, toContentIcs, addDays, short, suggestStart, RULES } from './releaseplan.mjs';
import { CONTENT } from './contentplan.mjs';
import { toAgentPrompt } from './agentprompt.mjs';

const $ = (id) => document.getElementById(id);
const form = $('rp-form');
const line = $('rp-line');
const scroll = $('rp-scroll');
const titles = [];
const KINDS = ['fertig', 'mix', 'skizze'];
let plan;
const now = new Date();
const today = new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));

function draw() {
  const start = parseDay(form.elements.start.value);
  if (!start) return; // date is being typed
  plan = makePlan({ start, titles, ...Object.fromEntries(KINDS.map((k) => [k, form.elements[k].value])) });
  $('rp-posting').textContent = short(addDays(plan.start, RULES.postFrom));
  $('rp-summary').innerHTML = renderSummary(plan, today);
  line.innerHTML = renderTimeline(plan);
  $('rp-rows').innerHTML = renderRows(plan);
  $('rp-output').hidden = !plan.releases.length;
  if (plan.releases.length) drawContent();
}
/** The ideas stay the same, only title and dates follow the first release. */
function drawContent() {
  const [first] = plan.releases;
  $('rp-first').textContent = first.title;
  document.querySelectorAll('[data-day]').forEach((el) => { el.textContent = short(addDays(first.date, Number(el.dataset.day))); });
}
const planQuery = () => new URLSearchParams([...KINDS.map((k) => [k, form.elements[k].value || '0']), ['start', iso(plan.start)]]);
const remember = () => history.replaceState(null, '', '#' + planQuery());

// Numbers from the address, otherwise the example with a Friday in eight weeks. The suggestion follows the songs until a date is chosen.
let chosen = false;
const suggest = () => {
  const has = (k) => Number(form.elements[k].value) > 0;
  if (!chosen) form.elements.start.value = iso(suggestStart(today, has('skizze') && !has('fertig') && !has('mix')));
};
const saved = new URLSearchParams(location.hash.slice(1));
for (const k of KINDS) if (/^\d{1,2}$/.test(saved.get(k) ?? '')) form.elements[k].value = Math.min(30, saved.get(k));
if (parseDay(saved.get('start'))) { chosen = true; form.elements.start.value = saved.get('start'); }
suggest();
draw();
// Any other weekday becomes the next Friday, once the date is typed completely.
const snap = () => { if (parseDay(form.elements.start.value)) form.elements.start.value = iso(plan.start); };
snap();
form.elements.start.addEventListener('blur', snap);

form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', (e) => { if (e.target === form.elements.start) chosen = true; suggest(); draw(); remember(); });
form.addEventListener('click', (e) => {
  const button = e.target.closest('[data-step]');
  if (!button) return;
  const input = button.parentNode.querySelector('input');
  input.value = Math.min(30, Math.max(0, (parseInt(input.value, 10) || 0) + Number(button.dataset.step)));
  suggest();
  draw();
  remember();
});

$('rp-rows').addEventListener('input', (e) => {
  const i = e.target.dataset.title;
  if (i === undefined) return;
  titles[i] = e.target.value;
  plan.releases[i].title = e.target.value.trim() || `Song ${Number(i) + 1}`;
  line.querySelector(`[data-name="${i}"]`).textContent = plan.releases[i].title;
  if (i === '0') drawContent();
});

// A song's name brings its bars into view when the timeline is zoomed.
line.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) scroll.scrollTo({ left: go.nextElementSibling.querySelector('.rp-post').offsetLeft - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

document.querySelectorAll('[name="rp-zoom"]').forEach((radio) => radio.addEventListener('change', () => {
  // Keep the middle of the view in place. From the full year, go to the first release.
  const before = scroll.scrollWidth;
  const middle = before > scroll.clientWidth + 1 ? (scroll.scrollLeft + scroll.clientWidth / 2) / before : (plan.releases[0].date - plan.from) / (plan.end - plan.from);
  line.dataset.zoom = radio.value;
  scroll.scrollLeft = middle * scroll.scrollWidth - scroll.clientWidth / 2;
}));

document.querySelectorAll('[data-export]').forEach((button) => button.addEventListener('click', () => {
  const kind = button.dataset.export;
  if (kind === 'print') return window.print();
  const [name, ext, type, text] = {
    ics: ['release-plan', 'ics', 'text/calendar', toIcs],
    csv: ['release-plan', 'csv', 'text/csv', toCsv],
    content: ['content-plan', 'ics', 'text/calendar', (p) => toContentIcs(p, CONTENT)],
  }[kind];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([text(plan)], { type: `${type};charset=utf-8` }));
  a.download = `${name}-${iso(plan.start)}.${ext}`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}));

// The prompt is built from the plan as it is right now.
const promptBox = $('rp-prompt');
const promptText = promptBox.querySelector('textarea');
const fillPrompt = () => (promptText.value = toAgentPrompt(plan, today, `https://musikmarketing.de/release-plan/#${planQuery()}`));
promptBox.addEventListener('toggle', () => { if (promptBox.open) fillPrompt(); });
const refreshPrompt = () => { $('rp-copied').textContent = ''; if (promptBox.open && plan.releases.length) fillPrompt(); };
form.addEventListener('input', refreshPrompt);
form.addEventListener('click', refreshPrompt);
$('rp-rows').addEventListener('input', refreshPrompt);
$('rp-copy').addEventListener('click', async () => {
  const text = fillPrompt();
  try {
    await navigator.clipboard.writeText(text);
    $('rp-copied').textContent = 'Kopiert. Füg den Prompt jetzt in einen neuen Chat ein.';
  } catch {
    promptBox.open = true;
    promptText.focus();
    promptText.select();
    $('rp-copied').textContent = 'Dein Browser erlaubt das Kopieren nicht. Der Prompt ist unten markiert, kopier ihn von Hand.';
  }
});

// One day of the content calendar is open at a time, its details appear below the week.
$('rp-cal').addEventListener('click', (e) => {
  const cell = e.target.closest('.rp-cell');
  if (!cell) return;
  const open = cell.getAttribute('aria-expanded') !== 'true';
  $('rp-cal').querySelectorAll('.rp-cell').forEach((c) => {
    const on = c === cell && open;
    c.setAttribute('aria-expanded', on);
    $(c.getAttribute('aria-controls')).hidden = !on;
  });
  if (open) $(cell.getAttribute('aria-controls')).scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});
