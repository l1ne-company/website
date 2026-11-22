# l1ne.company

L1NE is an independent research lab from Brazil. It has no funding, and it works on problems of the internet: cloud, network and cyber.

The site is static and built with [Astro](https://astro.build). It ships no framework runtime. The only script moves the bars of the hero artwork; the artwork itself is SVG rendered at build time.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run check    # type check
```

## Writing an article

Add a Markdown file to `src/content/articles/`:

```md
---
title: Title of the article
description: One or two sentences, shown in listings, RSS and link previews.
date: 2026-11-22
program: l1ne          # research program, shown as a tag
draft: true            # optional; drafts only appear in `npm run dev`
---
```

The file name becomes the URL (`/articles/<file-name>/`). Code blocks with the `ln` language are highlighted as l1ne source.

Research fields and programs on the home page live in `src/data/research.ts`.

## Art direction

Brazil is in the forms, not in flag colours. Two elements carry it:

- **The calçadão.** The hero (`src/components/Calcadao.astro`, geometry in `src/lib/calcadao.ts`) is the wave of the Copacabana promenade in Portuguese stone. The diagonal of the L1NE mark cuts it, and on the other side the same wave is sampled into the mark's bars.
- **Azulejos.** `src/components/Azulejo.astro` lays a tile panel after Athos Bulcão: one quarter-circle tile turned four ways. The SHA-256 of a text turns each tile, two bits per tile, so every program and article has its own panel.
