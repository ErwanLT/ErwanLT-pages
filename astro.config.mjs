// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages project site. If a custom domain is adopted, update `site`,
// remove `base`, and update SITE_URL / SITE_BASE in src/consts.ts.
export default defineConfig({
  site: 'https://erwanlt.github.io',
  base: '/ErwanLT-pages',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://erwanlt.github.io/ErwanLT-pages/',
    }),
  ],
  build: {
    format: 'directory',
  },
});
