# l1ne.company

l1ne is an independent research lab from Brazil. It has no funding, and it works on problems of the internet: cloud, network and cyber.

The site is static and built with [Astro](https://astro.build). It ships no framework runtime. The only script is a few lines that pause animations while they are off screen; the art is SVG and CSS rendered at build time.

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # static output in dist/
npm run check    # type check
```

## Content

- The home page text (statement, vision and fields) lives in `src/data/research.ts`.
- `public/rafael.html` is Rafael's profile page: plain HTML, served as written at `/rafael.html` and linked only from the footer.
- Write the name as l1ne, always lower case, also where the CSS sets text in capitals.

## Art direction

Brazil is in the forms, not in flag colours. The colours come from Engenho de Dentro: ten flat colours sampled from paintings by Adelina Gomes, Fernando Diniz and Carlos Pertuis, artists of the Museu de Imagens do Inconsciente. They are tokens at the top of `src/styles/global.css`. Text on a colour is always ink.

- **The mark.** `src/lib/mark.ts` holds the geometry of the l1ne mark, measured from the master drawing: twelve bars, three cuts. `Logo.astro`, the hero, `favicon.svg`, `icon.png` and `og.png` are all drawn from it.
- **Ipanema.** The hero (`src/components/Scene.astro`) stands the mark on the pavement of the Ipanema promenade at sunset. The pavement is the pattern Renato Primavera Marinho drew in 1965, as one tiled background (`src/lib/ipanema.ts`). The footer repeats one course of it.

## Performance rules

- Animate only `transform` and `opacity`. Nothing animates layout, SVG paths or filters.
- Mark an animated block with `data-live`: it runs only while it is on screen and the tab is visible. `prefers-reduced-motion` makes everything still.
- Give every art block a fixed height or an `aspect-ratio`, so nothing shifts while the page loads.
- Textures are one tiled background, not thousands of nodes.
