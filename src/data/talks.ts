import type { Talk } from './types';

export const talks: Talk[] = [
  {
    id: 'chaos-monkey-spring-boot',
    title: {
      en: 'Chaos Monkey for Spring Boot',
      fr: 'Chaos Monkey for Spring Boot',
    },
    abstract: {
      en: 'Modern systems are increasingly complex, distributed and unpredictable. How do you make sure your application can survive the unexpected? This talk introduces chaos engineering and shows how Chaos Monkey for Spring Boot can deliberately inject disruptions into a Spring Boot application to test robustness and resilience before a real incident does.',
      fr: 'Les systèmes modernes sont de plus en plus complexes, distribués et imprévisibles. Face à cette réalité, une question se pose : comment s’assurer que votre application peut survivre à l’inattendu ? Ce talk introduit le Chaos Engineering et montre comment Chaos Monkey for Spring Boot permet de simuler des comportements inattendus au sein d’une application Spring Boot pour éprouver sa robustesse et sa résilience avant qu’un incident réel ne survienne.',
    },
    topics: ['Chaos Engineering', 'Spring Boot', 'Resilience', 'Java', 'Testing'],
    languages: { en: ['French'], fr: ['Français'] },
    status: 'delivered',
    audience: {
      en: 'Java developers, Spring Boot users, backend engineers and architects.',
      fr: 'Développeurs Java, utilisateurs de Spring Boot, ingénieurs backend et architectes.',
    },
    links: [
      {
        label: { en: 'Github', fr: 'Github' },
        url: 'https://github.com/ErwanLT/chaos-monkey-application',
      },
      {
        label: { en: 'Article', fr: 'Article' },
        url: 'https://www.sfeir.dev/back/application-a-toute-epreuve-transformez-votre-application-en-forteresse-de-resilience/'
      }
    ],
    references: [
      { label: 'Tremplin devQuest', url: 'https://www.youtube.com/watch?v=u3J6q4bj9Zc', date: '2025-05-14', photo: '/images/talks/tremplin.webp' },
      { label: 'JUG Summer Camp 2025', url: 'https://youtu.be/KoZB4NWN7_c?si=6iVyb53oApqTiL0J', date: '2025-09-05', photo: '/images/talks/jug-summer-camp.webp' },
      { label: 'Codeurs en Seine 2025', date: '2025-11-20' },
      { label: 'DevFest Lyon 2025', date: '2025-11-28' },
      { label: 'Touraine Tech 2026', url: 'https://www.youtube.com/watch?v=bjDRvj5V4dU&list=PLLh1aYCogl4eIU0IabERKBrdvjbtapzhh&index=4', date: '2026-02-13' },
      { label: 'DevLille 2026', url: 'https://www.youtube.com/watch?v=gW3edlRSr4g&t=836s', date: '2026-06-12', photo: '/images/talks/dev-lille.webp' },
      { label: 'Snowcamp 2027 (Grenoble)', url: 'https://snowcamp.io/', date: '2027-01-15' },
    ],
  },
  {
    id: 'quarkus-goblin-chaos',
    title: {
      en: 'Taming chaos in Quarkus',
      fr: 'Apprivoisez le chaos dans Quarkus',
    },
    abstract: {
      en: 'Have you ever seen your `@Fallback` trigger for real — not in a mock test, but under actual latency? Quarkus offers excellent resilience mechanisms (`@Timeout`, `@Retry`, `@Fallback`, `@CircuitBreaker`), but no simple way to trigger the failures they are meant to handle. Quarkus Goblin fills that gap by injecting faults directly into a dev-mode application: latency, exceptions, forced HTTP statuses, degraded dependencies and corrupted responses. All controlled from the Dev UI, with no code changes and no chaos artefact in the production build.',
      fr: 'Votre `@Fallback`, vous l’avez déjà vu se déclencher ? Pas dans un test avec un mock, mais en vrai, sous une vraie latence ? Quarkus offre d’excellents mécanismes de résilience (`@Timeout`, `@Retry`, `@Fallback`, `@CircuitBreaker`), mais aucun moyen simple de déclencher les pannes qu’ils sont censés gérer. Quarkus Goblin comble ce manque en injectant des pannes directement dans l’application en mode dev : latence, exceptions, statuts HTTP forcés, dépendances dégradées, réponses corrompues. Le tout piloté depuis la Dev UI, sans modifier une seule ligne de code et sans aucun artefact de chaos dans le build de production.',
    },
    topics: ['Quarkus', 'Chaos Engineering', 'Fault Tolerance', 'Resilience', 'Dev UI'],
    languages: { en: ['French', 'English'], fr: ['Français', 'Anglais'] },
    status: 'proposed',
    audience: {
      en: 'Java developers, Quarkus users, backend engineers and architects.',
      fr: 'Développeurs Java, utilisateurs de Quarkus, ingénieurs backend et architectes.',
    },
    links: [
      {
        label: { en: 'Documentation', fr: 'Documentation' },
        url: 'https://docs.quarkiverse.io/quarkus-goblin/dev',
      },
      {
        label: { en: 'GitHub', fr: 'GitHub' },
        url: 'https://github.com/quarkiverse/quarkus-goblin',
      },
    ],
  },
  {
    id: 'impostor-syndrome',
    title: {
      en: 'Impostor syndrome: from doubt to confidence',
      fr: 'Syndrome de l’imposteur : du doute à la confiance',
    },
    abstract: {
      en: 'Impostor syndrome affects many people, especially in tech. It shows up as a feeling of illegitimacy and self-doubt despite objective successes. This talk explores what it is, where it comes from, and how to turn it into a lever for confidence and professional growth.',
      fr: 'Le syndrome de l’imposteur est un phénomène psychologique qui touche de nombreuses personnes, en particulier dans le domaine technologique. Il se manifeste par un sentiment d’illégitimité et de doute quant à ses compétences, malgré des réussites objectives. Ce talk explore ce syndrome, ses causes et la façon de le dépasser pour en faire un tremplin vers la confiance en soi et la réussite professionnelle.',
    },
    topics: ['Impostor syndrome', 'Career', 'Soft skills', 'Tech culture'],
    languages: { en: ['French'], fr: ['Français'] },
    status: 'proposed',
    audience: {
      en: 'Developers, engineering teams, students and tech communities.',
      fr: 'Développeurs, équipes d’ingénierie, étudiants et communautés tech.',
    },
  },
];

export interface StageAppearance {
  event: string;
  talk: Talk;
  url?: string;
  date?: string;
}

/** Every event where a talk was given, in the order listed in the data. */
export const stageAppearances: StageAppearance[] = talks.flatMap((talk) =>
  (talk.references ?? []).map((ref) => ({ event: ref.label, talk, url: ref.url, date: ref.date })),
);

/**
 * Headline numbers for the stage proof lines. Only counts what already
 * happened: events dated before the build, talks actually delivered.
 * Upcoming dates are counted apart so they are not passed off as done.
 */
export function stageStats(now = new Date()) {
  const today = now.toISOString().slice(0, 10);
  const dated = stageAppearances.filter((appearance) => appearance.date);
  const past = dated.filter((appearance) => appearance.date! <= today);
  const years = past.map((appearance) => appearance.date!.slice(0, 4)).sort();
  return {
    events: past.length,
    upcoming: dated.length - past.length,
    talks: talks.filter((talk) => talk.status === 'delivered').length,
    since: years[0],
  };
}
