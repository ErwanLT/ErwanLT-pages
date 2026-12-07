import legacyRedirects from './legacy-redirects.json';
import { articles } from './articles';

/**
 * Number of distinct sfeir.dev articles known to the site (legacy redirects +
 * the curated catalogue), rounded down to the ten, for "more than N" copy.
 */
export function legacyArticleCount(): number {
  const urls = new Set<string>();
  for (const target of Object.values(legacyRedirects as Record<string, string>)) {
    if (target.includes('sfeir.dev')) urls.add(target.split('?')[0]);
  }
  for (const article of articles) {
    if (article.platformKey === 'sfeir') urls.add(article.url.split('?')[0]);
  }
  return Math.floor(urls.size / 10) * 10;
}
