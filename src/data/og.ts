import type { Lang } from './types';
import { projectPath, route, talkPath } from './i18n';
import { projects } from './projects';
import { talks } from './talks';

/** Text drawn on a page's social card (src/pages/og/[...page].png.ts). */
export interface OgCard {
  lang: Lang;
  eyebrow: string;
  title: string;
  subtitle?: string;
  tags?: string[];
}

const sectionCards: Record<Exclude<Parameters<typeof route>[0], 'home'>, Record<Lang, Omit<OgCard, 'lang'>>> = {
  about: {
    en: { eyebrow: 'About', title: 'Java backend engineer, open-source maintainer, and writer.' },
    fr: { eyebrow: 'À propos', title: 'Ingénieur backend Java, mainteneur open source et auteur.' },
  },
  career: {
    en: { eyebrow: 'Career', title: 'Shipping Java to production since 2013.', subtitle: 'Infotel, then SFEIR: backend work for PSA, ADP, ACPM, Thales, Enedis and Groupe Agrica.' },
    fr: { eyebrow: 'Parcours', title: 'Du Java en production depuis 2013.', subtitle: 'Infotel, puis SFEIR : du backend pour PSA, ADP, l’ACPM, Thales, Enedis et le Groupe Agrica.' },
  },
  now: {
    en: { eyebrow: 'Now', title: 'What I am focused on at the moment.', subtitle: 'Quarkus Goblin, the Falling Whale tavern series, writing and talks.' },
    fr: { eyebrow: 'Maintenant', title: 'Ce qui m’occupe en ce moment.', subtitle: 'Quarkus Goblin, la série de la taverne The Falling Whale, l’écriture et les conférences.' },
  },
  projects: {
    en: { eyebrow: 'Projects', title: 'Tools, experiments and a tavern.' },
    fr: { eyebrow: 'Projets', title: 'Des outils, des expérimentations et une taverne.' },
  },
  writing: {
    en: { eyebrow: 'Writing', title: 'A catalogue, not a mirror.' },
    fr: { eyebrow: 'Articles', title: 'Un catalogue, pas un miroir.' },
  },
  speaking: {
    en: { eyebrow: 'Speaking', title: 'Talks about systems that bend — and do not break.' },
    fr: { eyebrow: 'Conférences', title: 'Des systèmes qui plient — sans casser.' },
  },
  contact: {
    en: { eyebrow: 'Contact', title: 'Let us compare notes.' },
    fr: { eyebrow: 'Contact', title: 'Comparons nos notes.' },
  },
};

/** Page path (e.g. `/fr/conferences/`) → card. Home pages keep the hand-made /og-image.png. */
export const ogCards = new Map<string, OgCard>();

for (const lang of ['en', 'fr'] as const) {
  for (const [key, cards] of Object.entries(sectionCards)) {
    ogCards.set(route(key as keyof typeof sectionCards, lang), { lang, ...cards[lang] });
  }
  for (const project of projects) {
    ogCards.set(projectPath(lang, project.slug), {
      lang,
      eyebrow: lang === 'en' ? 'Project' : 'Projet',
      title: project.name,
      subtitle: project.summary[lang],
      tags: project.technologies.slice(0, 4),
    });
  }
  for (const talk of talks) {
    ogCards.set(talkPath(lang, talk.id), {
      lang,
      eyebrow: lang === 'en' ? 'Talk' : 'Conférence',
      // Talk titles are full sentences: no subtitle, or the card overflows.
      title: talk.title[lang],
      tags: talk.topics.slice(0, 4),
    });
  }
}

/** `/fr/conferences/` → `fr/conferences`, the endpoint parameter. */
export function ogSlug(path: string): string {
  return path.replace(/^\/|\/$/g, '');
}

/** Site path of the card image for a page, or undefined to use the default image. */
export function ogImageFor(path: string): string | undefined {
  return ogCards.has(path) ? `/og/${ogSlug(path)}.png` : undefined;
}
