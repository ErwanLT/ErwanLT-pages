export const SITE = {
  url: 'https://erwanlt.github.io',
  base: '/ErwanLT-pages',
  name: 'Erwan Le Tutour',
  tagline: {
    en: 'Java Backend Engineer · Open Source Maintainer · Writer',
    fr: 'Ingénieur backend Java · Mainteneur open source · Auteur',
  },
  shortDescription: {
    en: 'Java backend engineer working with Spring Boot and Quarkus, creator of Quarkus Goblin, and a technical writer exploring architecture, resilience and computing culture.',
    fr: 'Ingénieur backend Java, Spring Boot et Quarkus, créateur de Quarkus Goblin, auteur technique explorant l’architecture, la résilience et la culture informatique.',
  },
  locale: {
    en: 'en_GB',
    fr: 'fr_FR',
  },
  htmlLang: {
    en: 'en',
    fr: 'fr',
  },
  ogImage: '/og-image.png',
} as const;

/** Astro injects BASE_URL with a trailing slash. */
export const BASE_PATH = import.meta.env.BASE_URL.replace(/\/$/, '');

/** Prefix an absolute site path with the GitHub Pages base path. */
export function withBase(path: string): string {
  if (/^(https?:)?\/\//.test(path) || path.startsWith('mailto:')) return path;
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${BASE_PATH}${clean}`;
}

/** Absolute canonical URL for a site path, including the base path. */
export function absoluteUrl(path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  return `${SITE.url}${BASE_PATH}${clean}`;
}

/** Hosts of the author's own publications, whose analytics read `?ref=`. */
const REF_HOSTS = [/(^|\.)sfeir\.dev$/, /(^|\.)medium\.com$/];

/**
 * Tag an outbound link to sfeir.dev or Medium with `?ref=<this site>`, so the
 * platforms' analytics can attribute the visit even when the browser strips the
 * Referer header. Other URLs are returned unchanged.
 */
export function withRef(url: string): string {
  let parsed: URL;
  try {
    parsed = new URL(url);
  } catch {
    return url;
  }
  if (!REF_HOSTS.some((host) => host.test(parsed.hostname)) || parsed.searchParams.has('ref')) return url;
  parsed.searchParams.set('ref', new URL(SITE.url).hostname);
  return parsed.toString();
}
