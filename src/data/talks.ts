import type { Talk } from './types';

export const talks: Talk[] = [
  {
    id: 'chaos-monkey-spring-boot',
    title: {
      en: 'Unleash the chaos: testing your application’s resilience with Chaos Monkey',
      fr: 'Déchaînez le chaos : tester la résilience de votre application avec Chaos Monkey',
    },
    abstract: {
      en: 'Modern systems are increasingly complex, distributed and unpredictable. How do you make sure your application can survive the unexpected? This talk introduces chaos engineering and shows how Chaos Monkey for Spring Boot can deliberately inject disruptions into a Spring Boot application to test robustness and resilience before a real incident does.',
      fr: 'Les systèmes modernes sont de plus en plus complexes, distribués et imprévisibles. Face à cette réalité, une question se pose : comment s’assurer que votre application peut survivre à l’inattendu ? Ce talk introduit le Chaos Engineering et montre comment Chaos Monkey for Spring Boot permet de simuler des comportements inattendus au sein d’une application Spring Boot pour éprouver sa robustesse et sa résilience avant qu’un incident réel ne survienne.',
    },
    topics: ['Chaos Engineering', 'Spring Boot', 'Resilience', 'Java', 'Testing'],
    languages: { en: ['French'], fr: ['Français'] },
    status: 'delivered',
    objective: {
      en: 'See how Chaos Monkey for Spring Boot simulates unexpected behaviour inside a Spring Boot application, and how to set it up, configure it and read what it reveals.',
      fr: 'Découvrir comment Chaos Monkey for Spring Boot simule des comportements inattendus au sein d’une application Spring Boot, et comment l’installer, le configurer et lire ce qu’il révèle.',
    },
    outline: {
      en: [
        { label: 'What chaos engineering is' },
        { label: 'Chaos Monkey at Netflix, the pioneers' },
        {
          label: 'Chaos Monkey for Spring Boot',
          children: [
            { label: 'What the tool does' },
            { label: 'Installing it' },
            { label: 'Configuration', children: [{ label: 'Watchers' }, { label: 'Assaults' }] },
            { label: 'Live demo' },
          ],
        },
      ],
      fr: [
        { label: 'Présentation du chaos engineering' },
        { label: 'Chaos Monkey par Netflix, les pionniers du domaine' },
        {
          label: 'Chaos Monkey pour Spring Boot',
          children: [
            { label: 'Présentation de l’outil' },
            { label: 'Installation' },
            { label: 'Configuration', children: [{ label: 'Les watchers' }, { label: 'Les assaults' }] },
            { label: 'Démo en direct' },
          ],
        },
      ],
    },
    slidesUrl: 'https://github.com/ErwanLT/talks/blob/main/back/chaos-monkey/ChaosMonkey.pdf',
    source: 'https://github.com/ErwanLT/talks/tree/main/back/chaos-monkey',
    relatedArticles: [
      'sfeir-introduisez-du-chaos-dans-votre-application-spring-boot',
      'sfeir-application-a-toute-epreuve-transformez-votre-application-en-forteresse-de-resilience',
    ],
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
      { label: 'DevFest Nantes 2027', url: 'https://devfest2027.gdgnantes.com/', date: '2027-03-11' },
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
    objective: {
      en: 'Check, from the development loop, that your resilience mechanisms really hold: inject a chosen failure, watch how the system behaves, compare it with what you expected, and fix. With a live demo proving, in five minutes, that a `@Timeout` and its `@Fallback` work.',
      fr: 'Vérifier, dès la boucle de développement, que vos mécanismes de résilience tiennent réellement : injecter une panne choisie, observer le comportement du système, comparer avec l’attendu et corriger. Avec en démonstration la preuve, en 5 minutes, qu’un `@Timeout` et son `@Fallback` fonctionnent.',
    },
    outline: {
      en: [
        { label: 'The awkward question: have you ever seen your `@Fallback` fire?' },
        {
          label: 'Chaos engineering',
          children: [
            { label: 'What it is, its benefits and its limits' },
            { label: 'Four steps: inject, observe, compare, fix' },
          ],
        },
        { label: 'The gap in Quarkus: resilience that is declared but never tested locally' },
        {
          label: 'Quarkus Goblin',
          children: [
            { label: 'The promise: zero lines of code changed, zero chaos artefact in production' },
            { label: 'The architecture: injection on incoming requests, on responses and on outgoing calls' },
            { label: 'The arsenal: performance and stability, corruption and contract' },
            { label: 'Assault profiles: SLOW_FAILURE, INTERMITTENT, TIMEOUT…' },
            { label: 'Controlling the blast radius: share of requests, packages, annotations' },
          ],
        },
        { label: 'The Dev UI: drive the chaos, keep a record of every assault and export a report' },
        { label: 'Demo: prove in five minutes that a `@Timeout` holds' },
        { label: 'Wrapping up: a resilience mechanism is proven, not declared' },
      ],
      fr: [
        { label: 'La question qui fâche : votre `@Fallback`, l’avez-vous déjà vu se déclencher ?' },
        {
          label: 'Le chaos engineering',
          children: [
            { label: 'Définition, avantages et limites' },
            { label: 'Quatre temps : injecter, observer, comparer, corriger' },
          ],
        },
        { label: 'Le trou dans la raquette de Quarkus : une résilience déclarée, jamais éprouvée en local' },
        {
          label: 'Quarkus Goblin',
          children: [
            { label: 'La promesse : zéro ligne de code modifiée, zéro artefact de chaos en production' },
            { label: 'L’architecture : injection en entrée, sur la réponse et sur les appels sortants' },
            { label: 'L’arsenal : performance et stabilité, corruption et contrat' },
            { label: 'Les profils d’assaut : SLOW_FAILURE, INTERMITTENT, TIMEOUT…' },
            { label: 'Le contrôle du rayon d’action : pourcentage de requêtes, packages, annotations' },
          ],
        },
        { label: 'La Dev UI : piloter, garder la trace des assauts et exporter un rapport' },
        { label: 'Démo : prouver en 5 minutes qu’un `@Timeout` tient' },
        { label: 'Pour finir : un mécanisme de résilience se prouve, il ne se déclare pas' },
      ],
    },
    slidesUrl: 'https://github.com/ErwanLT/talks/blob/main/back/goblin/Goblin.pdf',
    source: 'https://github.com/ErwanLT/talks/tree/main/back/goblin',
    relatedArticles: ['goblin-chaos', 'goblin-tavern', 'goblin-horde'],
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
      en: 'Impostor syndrome: from roadblock to springboard',
      fr: 'Syndrome de l’imposteur : de frein à tremplin',
    },
    abstract: {
      en: 'Impostor syndrome affects many people, especially in tech. It shows up as a feeling of illegitimacy and self-doubt despite objective successes. This talk explores what it is, where it comes from, and how to turn it into a lever for confidence and professional growth.',
      fr: 'Le syndrome de l’imposteur est un phénomène psychologique qui touche de nombreuses personnes, en particulier dans le domaine technologique. Il se manifeste par un sentiment d’illégitimité et de doute quant à ses compétences, malgré des réussites objectives. Ce talk explore ce syndrome, ses causes et la façon de le dépasser pour en faire un tremplin vers la confiance en soi et la réussite professionnelle.',
    },
    topics: ['Impostor syndrome', 'Career', 'Soft skills', 'Tech culture'],
    languages: { en: ['French'], fr: ['Français'] },
    status: 'proposed',
    featured: true,
    objective: {
      en: 'Raise awareness of impostor syndrome, share strategies to overcome it, and turn the experience into an asset for your career.',
      fr: 'Sensibiliser au syndrome de l’imposteur, partager des stratégies pour le surmonter et transformer cette expérience en atout pour sa carrière.',
    },
    outline: {
      en: [
        {
          label: 'Opening',
          children: [
            { label: 'Who am I? Ten years of development, a blog built on tutorials, the SFEIR.dev editorial board — and my own worst critic' },
          ],
        },
        {
          label: 'Understanding the syndrome',
          children: [
            { label: 'Sound familiar? The phrases we repeat to ourselves, with a show of hands' },
            { label: 'Definition: the “impostor phenomenon”, named in 1978 by Pauline Rose Clance and Suzanne Imes — constant doubt despite evidence, not a psychiatric diagnosis' },
            { label: 'Why tech? Hidden complexity, tools that change constantly, and permanent comparison (GitHub, LinkedIn, talks)' },
            { label: 'The five faces of the impostor, after Valérie Young: the perfectionist, the genius, the soloist, the expert and the superhero' },
          ],
        },
        {
          label: 'The perception duel',
          children: [
            { label: 'Pittsburgh, 1995: the lemon-juice robber behind Dunning and Kruger’s work' },
            { label: 'The Dunning-Kruger effect (Cornell, 1999): the least skilled outperform only 12% of others, yet believe they outperform 62% of them' },
            { label: 'Two mirror biases: the beginner’s blindness and the expert’s burden, both rooted in misjudging where we stand' },
            { label: 'Finding your true level: the real competence / self-confidence matrix. The goal is not to sit at the top, but on the diagonal' },
            { label: 'Impact on the team: a silent loss of value, fragile decisions, and the weakest ideas taking up the room' },
            { label: 'The cost of doubt: missed opportunities, help we dare not ask for, burnout — and where it all comes from' },
          ],
        },
        {
          label: 'From roadblock to springboard: a personal story',
          children: [
            { label: 'Springboard #1, writing: a CV generator built during the May 2020 lockdown, a first article on HTML to PDF in Java, then the SFEIR.dev editorial board' },
            { label: 'Springboard #2, taking the stage: the DevQuest × Crafts Records springboard, the CFP, the coaching, the big day and the bloopers that gave birth to Chaos Monkey Interface' },
          ],
        },
        {
          label: 'The toolbox',
          children: [
            { label: 'For yourself, five habits: keep a wins journal, aim for right rather than perfect, accept failure, delegate and ask for help, talk about it and take care of yourself' },
            { label: 'For the team: objective markers (quality criteria, code reviews), structured feedback, and the right to say “I don’t know”' },
          ],
        },
        {
          label: 'Conclusion',
          children: [
            { label: '“Erwan was not the impostor”: the Among Us-style twist' },
            { label: 'Knowing how to do is a skill; knowing where you stand is another' },
          ],
        },
      ],
      fr: [
        {
          label: 'Ouverture',
          children: [
            { label: 'Qui suis-je ? Dix ans de développement, un blog construit sur des tutoriels, le comité de rédaction de SFEIR.dev — et mon propre pire critique' },
          ],
        },
        {
          label: 'Comprendre le syndrome',
          children: [
            { label: 'Ça vous parle ? Les petites phrases qu’on se répète, avec un sondage à main levée' },
            { label: 'Définition : le « phénomène de l’imposteur », nommé en 1978 par Pauline Rose Clance et Suzanne Imes — un doute constant malgré les preuves, pas un diagnostic psychiatrique' },
            { label: 'Pourquoi la tech ? La complexité cachée, des technologies qui changent sans cesse et la comparaison permanente (GitHub, LinkedIn, talks)' },
            { label: 'Les cinq visages de l’imposteur selon Valérie Young : le perfectionniste, le génie, le solitaire, l’expert et le super-héros' },
          ],
        },
        {
          label: 'Le duel de la perception',
          children: [
            { label: 'Pittsburgh, 1995 : le braqueur au jus de citron, à l’origine des travaux de Dunning et Kruger' },
            { label: 'L’effet Dunning-Kruger (Cornell, 1999) : les moins performants font mieux que 12 % des autres, mais pensent faire mieux que 62 % d’entre eux' },
            { label: 'Deux biais en miroir : l’aveuglement du débutant et le fardeau de l’expert, tous deux nés de la difficulté à se situer avec justesse' },
            { label: 'Se situer avec justesse : la matrice compétence réelle / confiance en soi. Le but n’est pas d’être en haut, mais sur la diagonale' },
            { label: 'Impact sur l’équipe : une perte de valeur silencieuse, des décisions fragiles et les idées les moins solides qui dominent l’espace' },
            { label: 'Le prix du doute : les opportunités refusées, l’aide qu’on n’ose pas demander, le surmenage — et d’où tout cela vient' },
          ],
        },
        {
          label: 'De frein à tremplin : retour d’expérience',
          children: [
            { label: 'Tremplin n°1, écrire : un générateur de CV codé pendant le confinement de mai 2020, un premier article « HTML to PDF — Java », puis le comité de rédaction de SFEIR.dev' },
            { label: 'Tremplin n°2, monter sur scène : le Tremplin DevQuest × Crafts Records, le CFP, le coaching, le jour J et le bêtisier qui a fait naître Chaos Monkey Interface' },
          ],
        },
        {
          label: 'La boîte à outils',
          children: [
            { label: 'Pour soi, cinq réflexes : tenir son journal de victoires, viser juste plutôt que parfait, accepter l’échec, déléguer et demander de l’aide, en parler et prendre soin de soi' },
            { label: 'Pour l’équipe : des repères objectifs (critères de qualité, revues de code), du feedback structuré et le droit de dire « je ne sais pas »' },
          ],
        },
        {
          label: 'Conclusion',
          children: [
            { label: '« Erwan n’était pas l’imposteur. » : la chute façon Among Us' },
            { label: 'Savoir faire est une compétence, savoir se situer en est une seconde' },
          ],
        },
      ],
    },
    slidesUrl: 'https://github.com/ErwanLT/talks/blob/main/story/imposteur/Syndrome-imposteur-de-frein-a-tremplin.pdf',
    source: 'https://github.com/ErwanLT/talks/tree/main/story/imposteur',
    relatedArticles: [
      'sfeir-syndrome-de-limposteur-vs-effet-dunning-kruger-le-duel-de-la-perception',
      'sfeir-mais-pourquoi-ecris-tu',
      'sfeir-vous-revez-de-donner-un-talk-mais-nosez-pas-voici-mon-retour-dexperience',
    ],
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
