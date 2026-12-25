// Declared text corrections on top of the export: unproven claims are removed or replaced.
// Used by import-posts.mjs and by the tests. Each `from` must match exactly once.
// Rewritten or merged articles (rewritten.mjs) no longer come from the export and need no entry here.
// Removes everything from `start` up to (not including) `end`, or replaces it with `to`.
const cut = (start, end, to = '') => ({ start, end, to });
const sub = (from, to) => ({ from, to });

export const EDITS = {
};

// Replaced meta descriptions.
export const EXCERPTS = {
};

export function applyEdits(slug, html) {
  for (const e of EDITS[slug] ?? []) {
    const needle = e.from ?? e.start;
    const i = html.indexOf(needle);
    if (i < 0 || html.indexOf(needle, i + 1) >= 0) throw new Error(`${slug}: edit does not match exactly once: ${needle}`);
    let j = i + needle.length;
    if (e.end) {
      j = html.indexOf(e.end, i + needle.length);
      if (j < 0) throw new Error(`${slug}: edit end not found: ${e.end}`);
    }
    html = html.slice(0, i) + e.to + html.slice(j);
  }
  return html;
}
