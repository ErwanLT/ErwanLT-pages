import type { RouteKey } from './i18n';
import type { Localized } from './types';

/**
 * The /now page (nownownow.com convention): what I am focused on at the moment.
 * Hand-written and dated: update `updatedAt` whenever an entry changes.
 * The home page's "Now" card shows the `short` label of each entry.
 */
export const nowUpdatedAt = '2026-12-07';

/** After this many days without an update, the page says it may be stale. */
export const NOW_STALE_AFTER_DAYS = 90;

export interface NowEntry {
  id: string;
  short: Localized;
  title: Localized;
  body: Localized;
  /** A site section (`route`) or a project page (`project` slug). */
  link?: { label: Localized; route?: RouteKey; project?: string };
}

export const nowEntries: NowEntry[] = [
  {
    id: 'goblin',
    short: {
      en: 'Quarkus Goblin 1.0.2 and its Dev MCP playbook',
      fr: 'Quarkus Goblin 1.0.2 et son playbook Dev MCP',
    },
    title: { en: 'Keeping Quarkus Goblin moving', fr: 'Faire vivre Quarkus Goblin' },
    body: {
      en: 'The extension is past 1.0 in the Quarkiverse. The current work is the Dev MCP playbook: letting an AI agent run chaos experiments under a strict authorisation model, while the developer keeps the final say.',
      fr: 'L’extension a passé la 1.0 dans le Quarkiverse. Le chantier du moment, c’est le playbook Dev MCP : laisser un agent IA mener les expériences de chaos sous un modèle d’autorisation strict, le développeur gardant le dernier mot.',
    },
    link: { label: { en: 'Project page', fr: 'Page du projet' }, project: 'quarkus-goblin' },
  },
  {
    id: 'tavern',
    short: {
      en: 'The Falling Whale, a Quarkus tavern',
      fr: 'The Falling Whale, une taverne Quarkus',
    },
    title: { en: 'Writing the tavern series', fr: 'Écrire la série de la taverne' },
    body: {
      en: 'The Falling Whale is a demo application shaped like a medieval tavern. Each episode on sfeir.dev uses it to explain one piece of Quarkus in a realistic setting: REST clients, native builds, reporting, retries and dead letter queues, incident runbooks.',
      fr: 'The Falling Whale est une application de démonstration en forme de taverne médiévale. Chaque épisode sur sfeir.dev s’en sert pour expliquer une brique de Quarkus en situation : REST Client, compilation native, éditique, retries et dead letter queues, manuel d’incident.',
    },
    link: { label: { en: 'Project page', fr: 'Page du projet' }, project: 'the-falling-whale' },
  },
  {
    id: 'writing',
    short: {
      en: 'Writing for sfeir.dev and Medium',
      fr: 'Des articles pour sfeir.dev et Medium',
    },
    title: { en: 'Writing beyond code', fr: 'Écrire au-delà du code' },
    body: {
      en: 'Alongside the technical pieces, I keep exploring AI and computing culture: AI-generated artists on streaming platforms, the Mechanical Turk, what “thinking artificially” means.',
      fr: 'À côté des articles techniques, je continue d’explorer l’IA et la culture informatique : les artistes générés par IA sur les plateformes de streaming, le Turc mécanique, ce que « penser artificiellement » veut dire.',
    },
    link: { label: { en: 'All writing', fr: 'Tous les articles' }, route: 'writing' },
  },
  {
    id: 'speaking',
    short: {
      en: 'Proposing a talk on taming chaos in Quarkus',
      fr: 'Proposer un talk sur le chaos dans Quarkus',
    },
    title: { en: 'Taking Goblin on stage', fr: 'Emmener Goblin sur scène' },
    body: {
      en: 'After a season with Chaos Monkey for Spring Boot, I am submitting “Taming chaos in Quarkus” to conference programmes, in French or English, with a live Goblin demo.',
      fr: 'Après une saison avec Chaos Monkey for Spring Boot, je propose « Apprivoisez le chaos dans Quarkus » aux programmes de conférences, en français ou en anglais, avec une démo de Goblin en direct.',
    },
    link: { label: { en: 'Talks & speaker kit', fr: 'Talks & kit conférencier' }, route: 'speaking' },
  },
];
