// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://l1ne.company',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  // Every page is a few KB of CSS: inline it so a page is one request plus the font.
  build: { inlineStylesheets: 'always' },
  prefetch: { prefetchAll: true, defaultStrategy: 'hover' },
});
