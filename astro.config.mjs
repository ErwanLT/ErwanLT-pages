// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
// URLs of the former Jekyll site (docs/) → the article on sfeir.dev, or the
// writing catalogue when there is no published equivalent.
import legacyRedirects from './src/data/legacy-redirects.json' with { type: 'json' };

const BASE = '/ErwanLT-pages';
// Astro does not prefix internal redirect targets with `base`, so do it here.
const redirects = Object.fromEntries(
  Object.entries(legacyRedirects).map(([from, to]) => [from, to.startsWith('/') ? `${BASE}${to}` : to]),
);

// GitHub Pages project site. If a custom domain is adopted, update `site`,
// remove `base`, and update SITE_URL / SITE_BASE in src/consts.ts.
export default defineConfig({
  site: 'https://erwanlt.github.io',
  base: BASE,
  trailingSlash: 'always',
  redirects,
  integrations: [
    sitemap({
      filter: (page) => page !== 'https://erwanlt.github.io/ErwanLT-pages/',
    }),
  ],
  build: {
    format: 'directory',
  },
});
