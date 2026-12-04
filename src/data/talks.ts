import type { Talk } from './types';

/**
 * Only proposed topics are listed for now. Do not add `accepted` or `delivered`
 * talks without a confirmed event, date and, when available, slides or recording.
 */
export const talks: Talk[] = [
  {
    id: 'chaos-engineering-quarkus',
    title: {
      en: 'Chaos Engineering for Quarkus: proving resilience instead of hoping',
      fr: 'Chaos Engineering pour Quarkus : prouver la résilience au lieu de l’espérer',
    },
    abstract: {
      en: 'Your application declares timeouts, retries, circuit breakers and fallbacks. But have you ever seen them work under a realistic failure? This talk introduces chaos engineering in development with Quarkus Goblin: what to inject, where, and how to keep the experiment safe. Live demo on The Falling Whale, a Quarkus tavern with a fragile cellar.',
      fr: 'Votre application déclare des timeouts, des retries, des disjoncteurs et des replis. Mais les avez-vous déjà vus fonctionner face à une panne réaliste ? Cette conférence introduit le chaos engineering en développement avec Quarkus Goblin : quoi injecter, où, et comment garder l’expérience sûre. Démo en direct sur The Falling Whale, une taverne Quarkus à la cave fragile.',
    },
    topics: ['Quarkus', 'Chaos engineering', 'Resilience', 'Fault Tolerance', 'Testing'],
    languages: { en: ['English', 'French'], fr: ['Anglais', 'Français'] },
    status: 'proposed',
    duration: '45 min + Q&A',
  },
  {
    id: 'falling-whale',
    title: {
      en: 'The Falling Whale: architecture and resilience lessons from a Quarkus tavern',
      fr: 'The Falling Whale : leçons d’architecture et de résilience d’une taverne Quarkus',
    },
    abstract: {
      en: 'A fictional tavern, a menu that must survive a database outage, orders with a time budget and a merchant who sometimes disappears. Through a demo application, this talk explores how to make architecture decisions visible: what a customer sees when a dependency fails, how to observe it, and when degrading is better than failing.',
      fr: 'Une taverne fictive, une carte qui doit survivre à une panne de base, des commandes avec un budget de temps et un marchand qui disparaît parfois. À travers une application de démonstration, cette conférence rend les décisions d’architecture visibles : ce que voit un client quand une dépendance tombe, comment l’observer, et quand dégrader vaut mieux qu’échouer.',
    },
    topics: ['Quarkus', 'Architecture', 'Fault Tolerance', 'Observability', 'REST'],
    languages: { en: ['English', 'French'], fr: ['Anglais', 'Français'] },
    status: 'proposed',
    duration: '45 min + Q&A',
  },
  {
    id: 'open-source-maintainer',
    title: {
      en: 'From an article to an open-source extension: building Quarkus Goblin',
      fr: 'D’un article à une extension open source : construire Quarkus Goblin',
    },
    abstract: {
      en: 'What does it take to turn an idea into a Quarkiverse extension that people can install, document and trust? A maintainer’s account of API design, safety boundaries, documentation, Dev UI, releases and the feedback loop between writing and open source.',
      fr: 'Que faut-il pour transformer une idée en extension Quarkiverse que d’autres peuvent installer, documenter et utiliser en confiance ? Le récit d’un mainteneur sur le design d’API, les frontières de sécurité, la documentation, la Dev UI, les releases et la boucle de retour entre écriture et open source.',
    },
    topics: ['Open source', 'Quarkus', 'Maintenance', 'Documentation', 'API design'],
    languages: { en: ['English', 'French'], fr: ['Anglais', 'Français'] },
    status: 'proposed',
    duration: '30–45 min',
  },
  {
    id: 'agents-meet-chaos',
    title: {
      en: 'When an AI agent meets chaos engineering',
      fr: 'Quand un agent IA rencontre le chaos engineering',
    },
    abstract: {
      en: 'Giving an AI agent access to a chaos tool is easy. Making that access safe is the hard part. This talk looks at the permission model, playbook, resilience inventory and human decision points behind Goblin’s Dev MCP integration, and at what an agent found that the documentation did not say.',
      fr: 'Donner à un agent IA accès à un outil de chaos est facile. Rendre cet accès sûr est le plus difficile. Cette conférence revient sur le modèle d’autorisation, le playbook, l’inventaire de résilience et les points de décision humaine derrière l’intégration Dev MCP de Goblin — et sur ce que l’agent a trouvé que la documentation ne disait pas.',
    },
    topics: ['AI agents', 'MCP', 'Chaos engineering', 'Quarkus', 'Resilience'],
    languages: { en: ['English', 'French'], fr: ['Anglais', 'Français'] },
    status: 'proposed',
    duration: '30–45 min',
  },
  {
    id: 'computing-history',
    title: {
      en: 'The Mechanical Turk and the dream of thinking machines',
      fr: 'Le Turc mécanique et le rêve des machines pensantes',
    },
    abstract: {
      en: 'In 1770, an automaton beat famous opponents at chess while a human hid inside its cabinet. Three centuries later, we are still asking what it means for a machine to think. A story-driven talk about automation, illusion, trust and the long history of artificial intelligence.',
      fr: 'En 1770, un automate battait de célèbres adversaires aux échecs pendant qu’un humain se cachait dans son meuble. Trois siècles plus tard, nous demandons toujours ce que signifie penser pour une machine. Une conférence narrative sur l’automatisation, l’illusion, la confiance et la longue histoire de l’intelligence artificielle.',
    },
    topics: ['Computing history', 'AI', 'Automata', 'Technology culture'],
    languages: { en: ['English', 'French'], fr: ['Anglais', 'Français'] },
    status: 'proposed',
    duration: '30–45 min',
  },
];
