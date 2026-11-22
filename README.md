# l1ne.company

L1NE is an independent research lab. l1ne company has one duty: to fix cloud computing.

The site is static and built with [Astro](https://astro.build). It ships no framework runtime. The only script is about 2.5 KB and draws the animated logo on a canvas.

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

Research programs on the home page live in `src/data/research.ts`.
