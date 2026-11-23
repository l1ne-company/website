# l1ne.company

L1NE is an independent research lab from Brazil. It has no funding, and it works on problems of the internet: cloud, network and cyber.

The site is static and built with [Astro](https://astro.build). It ships no framework runtime. The only script is a few lines that pause animations while they are off screen; the art is SVG and CSS rendered at build time.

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

Brazil is in the forms, not in flag colours. The colours come from Engenho de Dentro: ten flat colours sampled from paintings by Adelina Gomes, Fernando Diniz and Carlos Pertuis, artists of the Museu de Imagens do Inconsciente. They are tokens at the top of `src/styles/global.css` and the swatch strip in `src/data/research.ts`. Text on a colour is always ink.

- **The mark.** `src/lib/mark.ts` holds the geometry of the L1NE mark, measured from the master drawing: twelve bars, three cuts. `Logo.astro`, the hero, the mandala, `favicon.svg`, `icon.png` and `og.png` are all drawn from it.
- **Ipanema.** The hero (`src/components/Scene.astro`) stands the mark on the pavement of the Ipanema promenade at sunset. The pavement is the pattern Renato Primavera Marinho drew in 1965, as one tiled background (`src/lib/ipanema.ts`). The footer repeats one course of it.
- **Nise da Silveira.** `src/components/Mandala.astro` is our own figure, after the mandalas painted in her studio in Engenho de Dentro: the twelve bars of the mark, four times around a centre. It copies no work. `src/components/Seal.astro` draws a small one for each program and article from the SHA-256 of its text.

## Performance rules

- Animate only `transform` and `opacity`. Nothing animates layout, SVG paths or filters.
- Mark an animated block with `data-live`: it runs only while it is on screen and the tab is visible. `prefers-reduced-motion` makes everything still.
- Give every art block a fixed height or an `aspect-ratio`, so nothing shifts while the page loads.
- Textures are one tiled background, not thousands of nodes.
