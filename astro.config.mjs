// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Code blocks use the site palette: amber keywords, purple types, blue strings.
/** @type {import('shiki').ThemeRegistration} */
const l1neTheme = {
  name: 'l1ne',
  type: 'dark',
  colors: { 'editor.background': '#0a0805', 'editor.foreground': '#cfcfcf' },
  tokenColors: [
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#6b6457', fontStyle: 'italic' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.control'], settings: { foreground: '#d79326' } },
    { scope: ['entity.name.type', 'support.type', 'entity.name.class', 'storage.type.primitive'], settings: { foreground: '#b98cf0' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call'], settings: { foreground: '#f2f7ff' } },
    { scope: ['string', 'constant.character'], settings: { foreground: '#7f9cf5' } },
    { scope: ['constant.numeric', 'constant.language'], settings: { foreground: '#e0b860' } },
    { scope: ['keyword.operator', 'punctuation'], settings: { foreground: '#8f8a80' } },
    { scope: ['variable', 'variable.parameter'], settings: { foreground: '#cfcfcf' } },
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
