import type { Lang, Localized } from './types';

export const routes = {
  home: { en: '/en/', fr: '/fr/' },
  about: { en: '/en/about/', fr: '/fr/a-propos/' },
  career: { en: '/en/career/', fr: '/fr/parcours/' },
  now: { en: '/en/now/', fr: '/fr/now/' },
  projects: { en: '/en/projects/', fr: '/fr/projets/' },
  writing: { en: '/en/writing/', fr: '/fr/articles/' },
  speaking: { en: '/en/speaking/', fr: '/fr/conferences/' },
  contact: { en: '/en/contact/', fr: '/fr/contact/' },
} as const;

export type RouteKey = keyof typeof routes;

export function route(key: RouteKey, lang: Lang): string {
  return routes[key][lang];
}

export function projectPath(lang: Lang, slug: string): string {
  return lang === 'en' ? `/en/projects/${slug}/` : `/fr/projets/${slug}/`;
}

export function talkPath(lang: Lang, id: string): string {
  return lang === 'en' ? `/en/speaking/${id}/` : `/fr/conferences/${id}/`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'fr' : 'en';
}

export function pick<T>(lang: Lang, value: Localized<T>): T {
  return value[lang];
}

export const navItems = (lang: Lang) =>
  [
    { key: 'home' as const, label: lang === 'en' ? 'Home' : 'Accueil', href: route('home', lang) },
    { key: 'about' as const, label: lang === 'en' ? 'About' : 'À propos', href: route('about', lang) },
    { key: 'career' as const, label: lang === 'en' ? 'Career' : 'Parcours', href: route('career', lang) },
    {
      key: 'projects' as const,
      label: lang === 'en' ? 'Projects' : 'Projets',
      href: route('projects', lang),
    },
    {
      key: 'writing' as const,
      label: lang === 'en' ? 'Writing' : 'Articles',
      href: route('writing', lang),
    },
    { key: 'now' as const, label: 'Now', href: route('now', lang) },
    {
      key: 'speaking' as const,
      label: lang === 'en' ? 'Speaking' : 'Conférences',
      href: route('speaking', lang),
    },
    {
      key: 'contact' as const,
      label: lang === 'en' ? 'Contact' : 'Contact',
      href: route('contact', lang),
    },
  ];

export const ui = {
  en: {
    skip: 'Skip to content',
    primaryNav: 'Primary navigation',
    language: 'Language',
    languageSwitch: 'Passer en français',
    theme: 'Toggle light and dark theme',
    footerNote: 'Java, open source, and the stories we tell about software.',
    builtWith: 'Built with Astro. Hosted on GitHub Pages.',
    source: 'Source code',
    allProjects: 'All projects',
    featuredProject: 'Featured project',
    selectedProjects: 'Selected projects',
    selectedWriting: 'Selected writing',
    allWriting: 'All writing',
    readArticle: 'Read the article',
    readOn: 'Read on',
    englishVersion: 'English version',
    frenchVersion: 'Version française',
    repository: 'Repository',
    documentation: 'Documentation',
    relatedWriting: 'Related writing',
    relatedProject: 'Related project',
    backToProjects: 'All projects',
    backToWriting: 'All writing',
    technologies: 'Technologies',
    role: 'Role',
    status: 'Status',
    links: 'Links',
    proposed: 'Proposed topic',
    accepted: 'Accepted',
    delivered: 'Delivered',
    talksIn: 'Delivered in',
    filterByCategory: 'Filter by category',
    filterByPlatform: 'Filter by platform',
    all: 'All',
    allPlatforms: 'All platforms',
    showing: 'Showing',
    articles: 'articles',
    noResults: 'No article matches these filters.',
    externalLink: 'opens in a new tab',
    lastUpdated: 'Last updated',
    contactIntro: 'The fastest way to reach me is LinkedIn. I am always happy to talk about Java, Quarkus, resilience, open source, or a good computing story.',
  },
  fr: {
    skip: 'Aller au contenu',
    primaryNav: 'Navigation principale',
    language: 'Langue',
    languageSwitch: 'Switch to English',
    theme: 'Basculer entre thème clair et sombre',
    footerNote: 'Java, open source, et les histoires que nous racontons sur le logiciel.',
    builtWith: 'Construit avec Astro. Hébergé sur GitHub Pages.',
    source: 'Code source',
    allProjects: 'Tous les projets',
    featuredProject: 'Projet à la une',
    selectedProjects: 'Projets sélectionnés',
    selectedWriting: 'Articles sélectionnés',
    allWriting: 'Tous les articles',
    readArticle: 'Lire l’article',
    readOn: 'Lire sur',
    englishVersion: 'Version anglaise',
    frenchVersion: 'Version française',
    repository: 'Dépôt',
    documentation: 'Documentation',
    relatedWriting: 'Articles liés',
    relatedProject: 'Projet lié',
    backToProjects: 'Tous les projets',
    backToWriting: 'Tous les articles',
    technologies: 'Technologies',
    role: 'Rôle',
    status: 'Statut',
    links: 'Liens',
    proposed: 'Sujet proposé',
    accepted: 'Accepté',
    delivered: 'Présenté',
    talksIn: 'Présenté en',
    filterByCategory: 'Filtrer par catégorie',
    filterByPlatform: 'Filtrer par plateforme',
    all: 'Tout',
    allPlatforms: 'Toutes les plateformes',
    showing: 'Affichage de',
    articles: 'articles',
    noResults: 'Aucun article ne correspond à ces filtres.',
    externalLink: 'ouvre un nouvel onglet',
    lastUpdated: 'Dernière mise à jour',
    contactIntro: 'Le plus simple pour me joindre est LinkedIn. Je parle volontiers de Java, Quarkus, résilience, open source — ou d’une bonne histoire informatique.',
  },
} as const;

export function formatDate(date: string, lang: Lang): string {
  const value = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(value);
}

/** Convert backtick-wrapped terms to <code> and escape the rest for safe HTML injection. */
export function inlineCode(text: string): string {
  const escape = (value: string) =>
    value
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  return text
    .split(/(`[^`]+`)/g)
    .map((part) => {
      const match = part.match(/^`([^`]+)`$/);
      if (match) return `<code>${escape(match[1])}</code>`;
      return escape(part);
    })
    .join('');
}
