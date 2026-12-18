import type { Lang, Localized } from './types';

/**
 * Career timeline, from the LinkedIn profile export (December 2026).
 * Dates are `YYYY-MM`; `end: null` means "today". Most recent first.
 */
export interface CareerRole {
  start: string;
  end: string | null;
  employer: string;
  client?: string;
  title: Localized;
  context: Localized;
  highlights: Localized<string[]>;
  stack?: string[];
  team?: Localized;
}

export const roles: CareerRole[] = [
  {
    start: '2021-03',
    end: null,
    employer: 'SFEIR',
    client: 'Groupe Agrica',
    title: { en: 'Java backend developer', fr: 'Développeur backend Java' },
    context: {
      en: 'Backend work on the sales platform (espace commercial) and on MAGI, which organises board meetings and handles expense reports.',
      fr: 'Développement backend sur l’espace commercial et sur MAGI, l’outil d’organisation des réunions d’administrateurs et de gestion des fiches de frais.',
    },
    highlights: {
      en: [
        'Led the JasperReports migration: retired the obsolete Jasper stack, migrated and updated the reports, and built a report-generation client now shared by the group’s projects.',
        'Retired the legacy authentication stack.',
        'New features, maintenance, unit tests and estimation in planning poker.',
      ],
      fr: [
        'Responsable de la migration JasperReports : désengagement de l’ancienne stack obsolète, migration et mise à jour des rapports, création d’un client de génération de rapports partagé par les projets du groupe.',
        'Désengagement de l’ancienne stack d’authentification.',
        'Nouvelles fonctionnalités, maintenance, tests unitaires et chiffrage en poker planning.',
      ],
    },
    stack: ['Java', 'JasperReports', 'Spring Boot', 'OpenAPI'],
  },
  {
    start: '2019-06',
    end: '2020-12',
    employer: 'SFEIR',
    client: 'Enedis',
    title: { en: 'Full-stack developer', fr: 'Développeur full stack' },
    context: {
      en: 'CAPELLA, the customer-relationship tool used by Enedis agents for both residential and business customers.',
      fr: 'CAPELLA, l’outil de gestion de la relation client utilisé par les agents d’Enedis, pour les particuliers comme pour les professionnels.',
    },
    highlights: {
      en: [
        'Set up the Swagger contract and the architecture of a new internal micro-application.',
        'Non-regression tests with FitNesse, alongside unit tests.',
        'Back-up Scrum Master.',
      ],
      fr: [
        'Mise en place du Swagger et de l’architecture d’une nouvelle micro-application interne.',
        'Tests de non-régression avec FitNesse, en plus des tests unitaires.',
        'Scrum Master suppléant.',
      ],
    },
    stack: ['Swagger', 'FitNesse', 'Spring Boot'],
    team: {
      en: '1 PO, 1 tech lead, 6 developers · Scrum, Kanban, SAFe',
      fr: '1 PO, 1 tech lead, 6 développeurs · Scrum, Kanban, SAFe',
    },
  },
  {
    start: '2018-05',
    end: '2019-05',
    employer: 'SFEIR',
    client: 'Thales RCS',
    title: { en: 'Full-stack developer', fr: 'Développeur full stack' },
    context: {
      en: 'Transcity UP.',
      fr: 'Transcity UP.',
    },
    highlights: {
      en: ['Introduced integration tests.', 'New features, maintenance and unit tests.'],
      fr: ['Mise en place de tests d’intégration.', 'Nouvelles fonctionnalités, maintenance et tests unitaires.'],
    },
    team: {
      en: '2 POs, 3 tech leads, 10 developers and DevOps · Scrum, Kanban, Lean',
      fr: '2 PO, 3 tech leads, 10 développeurs et DevOps · Scrum, Kanban, Lean',
    },
  },
  {
    start: '2017-06',
    end: '2017-09',
    employer: 'Infotel',
    client: 'ACPM',
    title: { en: 'Lead developer', fr: 'Lead développeur' },
    context: {
      en: 'DOOH Trust, for the ACPM.',
      fr: 'DOOH Trust, pour l’ACPM.',
    },
    highlights: {
      en: [
        'File upload, download and preview, with multi-criteria search and rights-based visibility.',
        'Batch that parses the files and loads their data into the database.',
        'Wrote the user manual.',
      ],
      fr: [
        'Dépôt, téléchargement et visualisation de fichiers, avec recherche multicritère et affichage selon les droits.',
        'Batch de traitement et d’intégration en base des informations des fichiers.',
        'Rédaction du manuel utilisateur.',
      ],
    },
    stack: ['Java EE', 'Spring Boot', 'Spring Batch', 'SQL'],
  },
  {
    start: '2016-01',
    end: '2018-04',
    employer: 'Infotel',
    client: 'PSA',
    title: { en: 'Analyst developer', fr: 'Analyste programmeur' },
    context: {
      en: 'e-Liade/Reclid and e-Programme, which match production zones with the orders and delegations attached to them.',
      fr: 'e-Liade/Reclid et e-Programme, qui met en relation les zones de production, les commandes associées et leurs délégations.',
    },
    highlights: {
      en: ['Application maintenance and new features.', 'Functional testing.'],
      fr: ['Maintenance applicative et nouvelles fonctionnalités.', 'Tests fonctionnels.'],
    },
    stack: ['Java EE', 'Struts 1', 'SQL', 'JUnit'],
  },
  {
    start: '2014-03',
    end: '2015-12',
    employer: 'Infotel',
    client: 'ADP',
    title: { en: 'Software engineer', fr: 'Ingénieur d’études et développement' },
    context: {
      en: 'Zadig-TGE, pooling payroll for Carrefour.',
      fr: 'Zadig-TGE, mutualisation de la paie de Carrefour.',
    },
    highlights: {
      en: ['Stabilised the back office.', 'Built the front office.', 'Application configuration.'],
      fr: ['Stabilisation du back office.', 'Mise en place du front office.', 'Paramétrage applicatif.'],
    },
  },
  {
    start: '2013-06',
    end: '2014-02',
    employer: 'Infotel',
    client: 'PSA',
    title: { en: 'Software engineer', fr: 'Ingénieur d’études et développement' },
    context: {
      en: 'e-Liade, which follows customer orders and links them to cars on the production line, and Reclid, the reference data for points of sale and addresses.',
      fr: 'e-Liade, qui suit les commandes clients et les relie aux voitures en construction, et Reclid, le référentiel des points de vente et des adresses.',
    },
    highlights: {
      en: ['First professional Java role.'],
      fr: ['Première mission Java en entreprise.'],
    },
    stack: ['Java EE', 'Struts 1', 'SQL', 'JUnit'],
  },
];

export interface CareerMilestone {
  year: string;
  label: Localized;
}

/** Training and early steps, oldest last. */
export const education: CareerMilestone[] = [
  {
    year: '2013',
    label: {
      en: 'Intensive Java EE / Android developer training (2.5 months): Spring, Hibernate, JSF, Struts 2, AngularJS, Elasticsearch',
      fr: 'Formation intensive développeur Java EE / Android (2,5 mois) : Spring, Hibernate, JSF, Struts 2, AngularJS, Elasticsearch',
    },
  },
  {
    year: '2010 – 2012',
    label: {
      en: 'BTS in Computing and Networks for Industry and Services (two-year technical degree), Lycée Jules Ferry',
      fr: 'BTS Informatique et Réseaux pour l’Industrie et les Services, lycée Jules Ferry',
    },
  },
  {
    year: '2011',
    label: {
      en: 'PHP developer internship at Neurones (3 months)',
      fr: 'Stage de développeur PHP chez Neurones (3 mois)',
    },
  },
  {
    year: '2008 – 2010',
    label: {
      en: 'Baccalauréat STI, electrical engineering, Lycée Villaroy',
      fr: 'Baccalauréat STI génie électrotechnique, lycée Villaroy',
    },
  },
];

/** Course completion certificates grouped by issuer (not proctored certifications). */
export interface Certification {
  name: string;
  url?: string;
}

export interface CertificationGroup {
  issuer: string;
  items: Certification[];
}

export const certifications: CertificationGroup[] = [
  {
    issuer: 'Anthropic Academy',
    items: [
      { name: 'AI Fluency: Framework & Foundations', url: 'https://verify.skilljar.com/c/rni25x473dcf' },
      { name: 'AI Fluency for Builders', url: 'https://verify.skilljar.com/c/nnvatvkoyzuc' },
      { name: 'Building with the Claude API', url: 'https://verify.skilljar.com/c/u6yvzdrqfbei' },
      { name: 'Introduction to Model Context Protocol', url: 'https://verify.skilljar.com/c/ofsv8zktupsc' },
      { name: 'Model Context Protocol: Advanced Topics', url: 'https://verify.skilljar.com/c/hw78rc8mtox9' },
      { name: 'Claude Code in Action', url: 'https://verify.skilljar.com/c/ntoefeswtajc' },
    ],
  },
];

/** First year of professional experience, for "since …" copy. */
export const CAREER_START_YEAR = 2013;

export function formatPeriod(start: string, end: string | null, lang: Lang): string {
  const fmt = (value: string) =>
    new Intl.DateTimeFormat(lang === 'en' ? 'en-GB' : 'fr-FR', { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(
      new Date(`${value}-15T12:00:00Z`),
    );
  return `${fmt(start)} – ${end ? fmt(end) : lang === 'en' ? 'today' : 'aujourd’hui'}`;
}

/** Whole months between two `YYYY-MM` values, inclusive of both ends. */
export function durationLabel(start: string, end: string | null, lang: Lang, now = new Date()): string {
  const [sy, sm] = start.split('-').map(Number);
  const [ey, em] = end ? end.split('-').map(Number) : [now.getUTCFullYear(), now.getUTCMonth() + 1];
  const months = (ey - sy) * 12 + (em - sm) + 1;
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const y = years ? (lang === 'en' ? `${years} yr${years > 1 ? 's' : ''}` : `${years} an${years > 1 ? 's' : ''}`) : '';
  const m = rest ? (lang === 'en' ? `${rest} mo` : `${rest} mois`) : '';
  return [y, m].filter(Boolean).join(' ');
}
