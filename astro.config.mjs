// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Code blocks are ink with the site's colours: keywords vermilion, numbers yellow, functions sky.
/** @type {import('shiki').ThemeRegistration} */
const l1neTheme = {
  name: 'l1ne',
  type: 'dark',
  colors: { 'editor.background': '#111416', 'editor.foreground': '#f4e8d0' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#b6a888', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control', 'storage.type.primitive'], settings: { foreground: '#f1602e' } },
    { scope: ['entity.name.type', 'support.type', 'entity.name.class'], settings: { foreground: '#e9c996' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#5da2ed' } },
    { scope: ['string', 'constant.character'], settings: { foreground: '#e9c996' } },
    { scope: ['constant.numeric', 'constant.language'], settings: { foreground: '#e1c71e' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#b6a888' } },
    { scope: ['variable', 'variable.parameter'], settings: { foreground: '#f4e8d0' } },
  ],
};

export default defineConfig({
  site: 'https://l1ne.company',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Every page is a few KB of CSS: inline it so a page is one request plus the font.
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
  markdown: {
    shikiConfig: {
      theme: l1neTheme,
      // l1ne source (.ln) has no grammar yet; Rust's is the closest fit.
      langAlias: { ln: 'rust' },
    },
  },
});
