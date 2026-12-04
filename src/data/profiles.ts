import type { Profile } from './types';

export const profiles: Profile[] = [
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/erwan-le-tutour/',
    handle: 'in/erwan-le-tutour',
    icon: 'linkedin',
    description: {
      en: 'Professional profile, experience and day-to-day conversations.',
      fr: 'Profil professionnel, expérience et conversations du quotidien.',
    },
  },
  {
    name: 'GitHub',
    url: 'https://github.com/ErwanLT',
    handle: '@ErwanLT',
    icon: 'github',
    description: {
      en: 'Open-source projects, experiments and the source of this site.',
      fr: 'Projets open source, expérimentations et le code de ce site.',
    },
  },
  {
    name: 'SFEIR.dev',
    url: 'https://www.sfeir.dev/author/erwan/',
    handle: 'author/erwan',
    icon: 'sfeir',
    description: {
      en: 'My author page on the French tech publication I write for.',
      fr: 'Ma page auteur sur le média tech français pour lequel j’écris.',
    },
  },
  {
    name: 'Medium',
    url: 'https://letutour-e.medium.com/',
    handle: '@letutour-e',
    icon: 'medium',
    description: {
      en: 'English articles on Java, backend engineering and technology culture.',
      fr: 'Articles en anglais sur Java, l’ingénierie backend et la culture technologique.',
    },
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@erwanletutour9404',
    handle: '@erwanletutour9404',
    icon: 'youtube',
    description: {
      en: 'Videos and demos, including Quarkus Goblin walkthroughs.',
      fr: 'Vidéos et démos, notamment des présentations de Quarkus Goblin.',
    },
  },
];
