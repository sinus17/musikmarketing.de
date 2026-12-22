# musikmarketing.de

Static site built with Astro. The build needs no database, network or secret. Node version: see `.nvmrc`.

## Commands

- `npm ci` installs the dependencies.
- `npm run dev` starts the local dev server.
- `npm run build` writes the site to `dist/`.
- `npm test` checks the built site (run `npm run build` first).
- `npm run check:release` fails while details that only the owner can supply are missing.

## Add an article

Create `src/content/blog/<slug>.html`. It is served at `/blog/<slug>/`.

```html
---
title: Titel des Artikels
description: Ein bis zwei Sätze für Suchergebnisse und Vorschauen.
author: musikmarketing.de
published: 2027-01-15T09:00:00+01:00
created: 2027-01-15T09:00:00+01:00
tags:
  - Spotify
---
<p>Text als HTML. Kein H1: die Überschrift kommt aus `title`.</p>
```

Optional fields: `seoTitle`, `updated`, `cover` (local path), `note`. Wrap a table in
`<div class="table-scroll" tabindex="0" role="region" aria-label="Tabelle: …">`.

`npm test` compares the articles from the export in `../relaunch-2027/baseline/` with their built pages, so it
needs that folder next to this repository. `npm run import:posts` rebuilds those articles from the export and
overwrites manual edits to them; lasting corrections belong in `scripts/content-edits.mjs`.

## Release check

`npm run check:release` checks `CONTACT_EMAIL` and `ARBITRATION_STATEMENT` in `src/config.mjs`.
The privacy page also needs a legal review before release.
