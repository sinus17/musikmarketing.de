import { makePlan, parseDay, iso, renderSummary, renderTimeline, renderRows, toCsv, toIcs } from './releaseplan.mjs';

const $ = (id) => document.getElementById(id);
const form = $('rp-form');
const line = $('rp-line');
const scroll = $('rp-scroll');
const titles = [];
const KINDS = ['fertig', 'mix', 'skizze'];
let plan;

function draw() {
  const start = parseDay(form.elements.start.value);
  if (!start) return; // date is being typed
  plan = makePlan({ start, titles, ...Object.fromEntries(KINDS.map((k) => [k, form.elements[k].value])) });
  $('rp-summary').innerHTML = renderSummary(plan);
  line.innerHTML = renderTimeline(plan);
  $('rp-rows').innerHTML = renderRows(plan);
  $('rp-output').hidden = !plan.releases.length;
}
const remember = () => history.replaceState(null, '', '#' + new URLSearchParams([...KINDS.map((k) => [k, form.elements[k].value || '0']), ['start', form.elements.start.value]]));

// Numbers from the address, otherwise the example starting today.
const now = new Date();
form.elements.start.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
const saved = new URLSearchParams(location.hash.slice(1));
for (const k of KINDS) if (/^\d{1,2}$/.test(saved.get(k) ?? '')) form.elements[k].value = Math.min(30, saved.get(k));
if (parseDay(saved.get('start'))) form.elements.start.value = saved.get('start');
draw();

form.addEventListener('submit', (e) => e.preventDefault());
form.addEventListener('input', () => { draw(); remember(); });
form.addEventListener('click', (e) => {
  const button = e.target.closest('[data-step]');
  if (!button) return;
  const input = button.parentNode.querySelector('input');
  input.value = Math.min(30, Math.max(0, (parseInt(input.value, 10) || 0) + Number(button.dataset.step)));
  draw();
  remember();
});

$('rp-rows').addEventListener('input', (e) => {
  const i = e.target.dataset.title;
  if (i === undefined) return;
  titles[i] = e.target.value;
  plan.releases[i].title = e.target.value.trim() || `Song ${Number(i) + 1}`;
  line.querySelector(`[data-name="${i}"]`).textContent = plan.releases[i].title;
});

// A song's name brings its bars into view when the timeline is zoomed.
line.addEventListener('click', (e) => {
  const go = e.target.closest('[data-go]');
  if (go) scroll.scrollTo({ left: go.nextElementSibling.querySelector('.rp-post').offsetLeft - 12, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
});

document.querySelectorAll('[name="rp-zoom"]').forEach((radio) => radio.addEventListener('change', () => {
  // Keep the middle of the view in place. From the full year, go to the first release.
  const before = scroll.scrollWidth;
  const middle = before > scroll.clientWidth + 1 ? (scroll.scrollLeft + scroll.clientWidth / 2) / before : (plan.releases[0].date - plan.start) / (plan.end - plan.start);
  line.dataset.zoom = radio.value;
  scroll.scrollLeft = middle * scroll.scrollWidth - scroll.clientWidth / 2;
}));

document.querySelectorAll('[data-export]').forEach((button) => button.addEventListener('click', () => {
  const kind = button.dataset.export;
  if (kind === 'print') return window.print();
  const file = kind === 'ics' ? [toIcs(plan), 'text/calendar'] : [toCsv(plan), 'text/csv'];
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([file[0]], { type: `${file[1]};charset=utf-8` }));
  a.download = `release-plan-${iso(plan.start)}.${kind}`;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 10000);
}));
