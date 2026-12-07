import rss from '@astrojs/rss';
import { SITE, absoluteUrl } from '../consts';
import { articles, categoryLabel } from './articles';
import { route } from './i18n';
import type { Lang } from './types';

/** RSS feed of the writing catalogue. Items link to the original publication. */
export function writingFeed(lang: Lang) {
  const items = [...articles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
    .map((article) => ({
      title: article.title,
      link: article.url,
      pubDate: new Date(`${article.publishedAt}T12:00:00Z`),
      description: article.summary[lang],
      categories: [
        ...article.categories.map((id) => categoryLabel(id)?.label[lang]).filter((label): label is string => Boolean(label)),
        ...article.tags,
      ],
    }));

  return rss({
    title: lang === 'en' ? `${SITE.name} — Writing` : `${SITE.name} — Articles`,
    description: SITE.shortDescription[lang],
    site: absoluteUrl(route('writing', lang)),
    items,
    customData: `<language>${SITE.htmlLang[lang]}</language>`,
    trailingSlash: false,
  });
}

export function feedPath(lang: Lang): string {
  return `/${lang}/rss.xml`;
}
