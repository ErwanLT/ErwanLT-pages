import type { Project } from './types';

export const projects: Project[] = [
  {
    slug: 'quarkus-goblin',
    name: 'Quarkus Goblin',
    order: 1,
    featured: true,
    role: { en: 'Creator & maintainer', fr: 'Créateur & mainteneur' },
    status: {
      en: 'Open source · Development mode only',
      fr: 'Open source · Mode développement uniquement',
    },
    summary: {
      en: 'A Quarkus extension that injects latency, exceptions, HTTP failures and dependency degradation in development, so teams can prove their resilience mechanisms actually work.',
      fr: 'Une extension Quarkus qui injecte latence, exceptions, erreurs HTTP et dégradation de dépendances en développement, pour vérifier que les mécanismes de résilience tiennent vraiment.',
    },
    description: {
      en: 'Chaos engineering for Quarkus applications, with a deliberate safety boundary: development only, never production.',
      fr: 'Du chaos engineering pour les applications Quarkus, avec une frontière de sécurité assumée : le développement uniquement, jamais la production.',
    },
    repository: 'https://github.com/Quarkiverse/quarkus-goblin',
    documentation: 'https://docs.quarkiverse.io/quarkus-goblin/dev/',
    quickStart: 'https://docs.quarkiverse.io/quarkus-goblin/dev/#_quick_start',
    videos: [
      { lang: 'fr', youtubeId: 'w8k4nZndldg', title: 'Quarkus Goblin : le guide complet du chaos engineering pour Quarkus' },
      { lang: 'en', youtubeId: 'm1r9_GVlTNs', title: 'Quarkus Goblin: The Complete Guide to Chaos Engineering for Quarkus' },
    ],
    cover: { src: '/images/goblin/goblin.webp', width: 1000, height: 1000 },
    gallery: [
      {
        src: '/images/goblin/demo.webp',
        width: 960,
        height: 600,
        alt: {
          en: 'Animation: latency then an exception are switched on from the Goblin Dev UI; the endpoint retries, @Fallback answers, and every assault appears in the history.',
          fr: 'Animation : latence puis exception activées depuis la Dev UI de Goblin ; l’endpoint réessaie, @Fallback répond, et chaque assaut apparaît dans l’historique.',
        },
        caption: {
          en: 'Latency, then an exception, switched on from the Dev UI: the endpoint retries, @Fallback answers, and every assault shows up in the history.',
          fr: 'Latence, puis exception, activées depuis la Dev UI : l’endpoint réessaie, @Fallback répond, et chaque assaut apparaît dans l’historique.',
        },
      },
      {
        src: '/images/goblin/dev-ui-dashboard.webp',
        width: 1200,
        height: 934,
        alt: {
          en: 'Goblin chaos dashboard in the Quarkus Dev UI: activation, level, auto-off and the chaos layers (database, messaging, service, outbound HTTP, inbound REST).',
          fr: 'Tableau de bord de Goblin dans la Dev UI de Quarkus : activation, niveau, auto-off et couches de chaos (base de données, messaging, service, HTTP sortant, REST entrant).',
        },
        caption: { en: 'The chaos dashboard, in the Quarkus Dev UI.', fr: 'Le tableau de bord du chaos, dans la Dev UI de Quarkus.' },
      },
      {
        src: '/images/goblin/dev-ui-history.webp',
        width: 1200,
        height: 658,
        alt: {
          en: 'Goblin assault history: each injected latency or exception with its time, method, type, duration and active configuration.',
          fr: 'Historique des assauts de Goblin : chaque latence ou exception injectée avec son heure, sa méthode, son type, sa durée et la configuration active.',
        },
        caption: { en: 'Every assault is recorded, filterable and exportable as Markdown.', fr: 'Chaque assaut est historisé, filtrable et exportable en Markdown.' },
      },
      {
        src: '/images/goblin/grafana-taverne.webp',
        width: 1200,
        height: 1088,
        alt: {
          en: 'Grafana dashboard of the demo tavern under chaos: assaults per type and layer, injected latency, responses by status and fallbacks served.',
          fr: 'Dashboard Grafana de la taverne de démonstration sous le chaos : assauts par type et par couche, latence injectée, réponses par statut et replis servis.',
        },
        caption: {
          en: 'With the metrics module, in Grafana: the demo tavern under assault, and its fallbacks taking over.',
          fr: 'Avec le module de métriques, dans Grafana : la taverne de démonstration sous les assauts, et ses replis qui prennent le relais.',
        },
      },
    ],
    mentions: [
      {
        title: 'Quarkus Goblin: Learn Chaos Engineering on One REST Call',
        url: 'https://www.the-main-thread.com/p/quarkus-goblin-chaos-engineering',
        author: 'Markus Eisele',
        authorRole: { en: 'Java Champion', fr: 'Java Champion' },
        publication: 'The Main Thread',
        publishedAt: '2026-09-24',
        language: 'en',
        summary: {
          en: 'A hands-on tutorial: target one REST resource with latency and 503 errors, then check that the caller’s timeout, retry and fallback return honest degraded data.',
          fr: 'Un tutoriel pratique : cibler une seule ressource REST avec de la latence et des erreurs 503, puis vérifier que le timeout, le retry et le repli de l’appelant renvoient des données dégradées honnêtes.',
        },
      },
    ],
    technologies: [
      'Java',
      'Quarkus',
      'MicroProfile Fault Tolerance',
      'Dev UI',
      'Dev MCP',
      'Micrometer',
      'OpenTelemetry',
    ],
    sections: [
      {
        title: { en: 'Why it exists', fr: 'Pourquoi cet outil' },
        paragraphs: {
          en: [
            'Quarkus already gives teams the tools to survive failure: MicroProfile Fault Tolerance, timeouts, retries, circuit breakers, fallbacks and health probes. What it does not give them is an easy way to trigger the failures those mechanisms are supposed to handle. Too often, the first realistic failure is discovered in production.',
            'Goblin fills that gap during development. It makes failure a deliberate, observable experiment rather than a surprise.',
          ],
          fr: [
            'Quarkus donne déjà aux équipes les outils pour survivre aux pannes : MicroProfile Fault Tolerance, timeouts, retries, disjoncteurs, replis et health probes. Ce qui manque, c’est un moyen simple de déclencher les pannes que ces mécanismes sont censés absorber. Trop souvent, la première panne réaliste est découverte en production.',
            'Goblin comble ce vide pendant le développement. Il transforme la panne en expérience volontaire et observable, plutôt qu’en surprise.',
          ],
        },
      },
      {
        title: { en: 'How it works', fr: 'Comment ça marche' },
        paragraphs: {
          en: [
            'Goblin is a Quarkus extension that injects faults at the HTTP boundary, in the service layer and on outgoing REST Client or Vert.x WebClient calls. Application code stays free of chaos annotations: configuration, the Dev UI and, since 0.4, Dev MCP are the interfaces.',
            'Assaults can be combined, targeted with a blast radius, saved as scenarios and observed through structured logs, history, metrics and tracing.',
          ],
          fr: [
            'Goblin est une extension Quarkus qui injecte des pannes à la frontière HTTP, dans la couche service et sur les appels sortants REST Client ou Vert.x WebClient. Le code applicatif reste exempt d’annotations de chaos : la configuration, la Dev UI et, depuis la 0.4, Dev MCP sont les interfaces.',
            'Les assauts peuvent être combinés, ciblés avec un blast radius, enregistrés comme scénarios et observés via les logs structurés, l’historique, les métriques et le tracing.',
          ],
        },
        bullets: {
          en: [
            'Latency, exceptions, forced HTTP statuses, dependency degradation, response bodies and headers.',
            'A service-layer interceptor that composes with MicroProfile Fault Tolerance.',
            'Targeting by package, annotation and percentage of affected requests.',
            'Profiles, auto-off, assault history, Prometheus metrics, OpenTelemetry spans and replayable scenarios.',
          ],
          fr: [
            'Latence, exceptions, statuts HTTP forcés, dégradation de dépendances, corps et en-têtes de réponse.',
            'Un intercepteur de couche service qui se combine avec MicroProfile Fault Tolerance.',
            'Ciblage par package, annotation et pourcentage de requêtes affectées.',
            'Profils, auto-off, historique des assauts, métriques Prometheus, spans OpenTelemetry et scénarios rejouables.',
          ],
        },
      },
      {
        title: { en: 'Safety boundaries', fr: 'Frontières de sécurité' },
        paragraphs: {
          en: [
            'Goblin is deliberately a development-mode tool. It is declared with provided scope, excluded from the packaged application, and a production build that still carries it fails. It is not a production or staging chaos platform, not a CI verdict engine, and not a native-mode feature.',
            'Chaos belongs to someone who is watching the application, with an auto-off armed. That constraint is part of the design, not a missing feature.',
          ],
          fr: [
            'Goblin est volontairement un outil de mode développement. Il est déclaré en scope provided, exclu de l’application packagée, et un build de production qui le contient encore échoue. Ce n’est ni une plateforme de chaos de production ou de staging, ni un moteur de verdict pour la CI, ni une fonctionnalité du mode natif.',
            'Le chaos appartient à quelqu’un qui regarde l’application, avec un auto-off armé. Cette contrainte fait partie du design, ce n’est pas une fonctionnalité manquante.',
          ],
        },
      },
      {
        title: { en: 'The AI agent experiment', fr: 'L’expérience de l’agent IA' },
        paragraphs: {
          en: [
            'Version 0.4 opened Goblin to AI agents through Quarkus Dev MCP. The interesting design problem was not giving an agent access to the controls, but making that access safe and legible: a playbook, an inventory of resilience annotations, a RESILIENCE.md contract and a permission model.',
            'An agent can observe the state, read the history and stop the chaos on its own. It must ask a human before arming an assault. The experiment produced better questions than a rules engine would have — and a useful division of labour: the goblin strikes, the entity concludes, the developer decides.',
          ],
          fr: [
            'La version 0.4 a ouvert Goblin aux agents IA via Quarkus Dev MCP. Le vrai problème de design n’était pas de donner accès aux manettes, mais de rendre cet accès sûr et lisible : un playbook, un inventaire des annotations de résilience, un contrat RESILIENCE.md et un modèle d’autorisation.',
            'Un agent peut observer l’état, lire l’historique et arrêter le chaos seul. Il doit demander à un humain avant d’armer un assaut. L’expérience a produit de meilleures questions qu’un moteur de règles — et une répartition utile : le gobelin frappe, l’entité conclut, le développeur décide.',
          ],
        },
      },
      {
        title: { en: 'Evolution & milestones', fr: 'Évolution & jalons' },
        paragraphs: {
          en: [
            'Goblin grew in public, one capability boundary at a time — from raw fault injection to agent-readable resilience verification, then to broader Quarkus coverage and a stable public API.',
          ],
          fr: [
            'Goblin a grandi en public, une frontière de capacité à la fois — de l’injection brute de pannes à la vérification de résilience lisible par un agent, puis à une couverture Quarkus plus large et une API publique stabilisée.',
          ],
        },
        bullets: {
          en: [
            '0.1 – 0.3 · Building the chaos engine — fault injection, targeting, chaos layers and observability.',
            '0.4.0 · From chaos injection to resilience verification — Dev MCP, saved scenarios, a resilience inventory and a playbook for AI agents.',
            '0.5.0 · Expanding Quarkus coverage — support for Reactive Routes.',
            '1.0.x · Stability and maturity — stable public API, production guardrails and consolidation.',
            '2.0.0 · Quarkus 4 — migration to the new Quarkus major line, released 18 December 2026.',
          ],
          fr: [
            '0.1 – 0.3 · Construction du moteur de chaos — injection de pannes, ciblage, couches de chaos et observabilité.',
            '0.4.0 · De l’injection de chaos à la vérification de résilience — Dev MCP, scénarios sauvegardés, inventaire de résilience et playbook pour agents IA.',
            '0.5.0 · Élargissement de la couverture Quarkus — prise en charge des Reactive Routes.',
            '1.0.x · Stabilité et maturité — API publique stabilisée, garde-fous de production et consolidation.',
            '2.0.0 · Migration vers Quarkus 4 — passage à la nouvelle majeure, publiée le 18 décembre 2026.',
          ],
        },
      },
    ],
    links: [
      {
        label: { en: 'Source repository', fr: 'Dépôt source' },
        url: 'https://github.com/Quarkiverse/quarkus-goblin',
        external: true,
      },
      {
        label: { en: 'Official documentation', fr: 'Documentation officielle' },
        url: 'https://docs.quarkiverse.io/quarkus-goblin/dev/',
        external: true,
      },
      {
        label: { en: 'Demo application', fr: 'Application de démonstration' },
        url: 'https://github.com/ErwanLT/quarkus-goblin-demo',
        external: true,
      },
      {
        label: { en: 'Full roadmap', fr: 'Roadmap complète' },
        url: 'https://github.com/quarkiverse/quarkus-goblin/blob/main/ROADMAP.md',
        external: true,
      },
    ],
    relatedArticles: ['goblin-chaos', 'goblin-tavern', 'goblin-horde', 'tavern-incident-manual'],
  },
  {
    slug: 'the-falling-whale',
    name: 'The Falling Whale',
    order: 2,
    featured: false,
    role: { en: 'Designer & maintainer', fr: 'Concepteur & mainteneur' },
    status: { en: 'Open source · Demonstration project', fr: 'Open source · Projet de démonstration' },
    summary: {
      en: 'A Quarkus demonstration application built around a fictional medieval tavern, used to explore backend architecture, fault tolerance, observability, reporting and chaos engineering.',
      fr: 'Une application de démonstration Quarkus construite autour d’une taverne médiévale fictive, pour explorer l’architecture backend, la tolérance aux pannes, l’observabilité, l’édition et le chaos engineering.',
    },
    description: {
      en: 'A tavern, a set of services, and a narrative way to make architecture and resilience decisions concrete.',
      fr: 'Une taverne, des services, et une narration pour rendre concrètes les décisions d’architecture et de résilience.',
    },
    repository: 'https://github.com/ErwanLT/quarkus-goblin-demo',
    legacyRepository: 'https://github.com/ErwanLT/quarkus-demo',
    cover: { src: '/images/falling-whale/tavern.webp', width: 1024, height: 682 },
    gallery: [
      {
        src: '/images/falling-whale/tavern.webp',
        width: 1024,
        height: 682,
        alt: {
          en: 'Illustration of The Falling Whale, the fictional medieval tavern that gives the demo project its domain.',
          fr: 'Illustration de The Falling Whale, la taverne médiévale fictive qui sert de domaine au projet de démonstration.',
        },
        caption: {
          en: 'The Falling Whale: a fictional tavern used as a concrete domain for Quarkus backend concerns.',
          fr: 'The Falling Whale : une taverne fictive utilisée comme domaine concret pour des problématiques backend Quarkus.',
        },
      },
    ],
    stats: [
      { value: '35+', label: { en: 'independent Quarkus apps', fr: 'apps Quarkus indépendantes' } },
      { value: '5', label: { en: 'domains, built in parallel in CI', fr: 'domaines, buildés en parallèle en CI' } },
      { value: '1 port', label: { en: 'per tutorial, all runnable together', fr: 'par tutoriel, tous lançables ensemble' } },
      { value: 'MIT', label: { en: 'licence, Postman collection included', fr: 'licence, collection Postman incluse' } },
    ],
    repoMap: {
      root: 'quarkus-demo/',
      nodes: [
        {
          name: 'core-concept',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/core-concept',
          count: '10',
          description: { en: 'banner, cache, OpenAPI, exceptions, validation, security, native', fr: 'bannière, cache, OpenAPI, exceptions, validation, sécurité, natif' },
        },
        {
          name: 'web-concept',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/web-concept',
          count: '11',
          description: { en: 'Qute, GraphQL (server, clients, federation), Vaadin, i18n, versioning, reactive', fr: 'Qute, GraphQL (serveur, clients, fédération), Vaadin, i18n, versioning, réactif' },
        },
        {
          name: 'operations',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/operations',
          count: '8',
          description: { en: 'observability ×2, Gatling, batch, scheduler, CLI, extension, resilience', fr: 'observabilité ×2, Gatling, batch, scheduler, CLI, extension, résilience' },
        },
        {
          name: 'database-access',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/database-access',
          count: '3',
          description: { en: 'Panache, Flyway & Liquibase, MongoDB', fr: 'Panache, Flyway & Liquibase, MongoDB' },
        },
        {
          name: 'integration',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/integration',
          count: '5',
          description: { en: 'REST Client, FitNesse, Kafka, SSE, LangChain4j', fr: 'REST Client, FitNesse, Kafka, SSE, LangChain4j' },
        },
        {
          name: 'quarkus-taverne-extension',
          url: 'https://github.com/ErwanLT/quarkus-demo/tree/main/operations/quarkus-taverne-extension',
          description: { en: 'detached from the root POM', fr: 'détachée du POM racine' },
          detached: true,
        },
      ],
      legend: {
        en: 'Each module is an independent Quarkus application with its own dedicated port.',
        fr: 'Chaque module est une application Quarkus indépendante avec son port dédié.',
      },
    },
    technologies: [
      'Java',
      'Quarkus',
      'PostgreSQL',
      'REST Client',
      'Messaging',
      'JasperReports',
      'GraalVM',
      'Prometheus',
      'Grafana',
      'Loki',
      'Tempo',
      'Gatling',
    ],
    sections: [
      {
        title: { en: 'A demo with a story', fr: 'Une démo avec une histoire' },
        paragraphs: {
          en: [
            'The Falling Whale is a fictional medieval tavern used as the domain of a Quarkus demonstration application. Behind the menu, orders, merchants and cellar, each service is an excuse to exercise a real backend concern: persistence, REST calls, caching, messaging, fault tolerance, observability, reporting or native compilation.',
            'The tavern is not a thin CRUD example. It is a small system with dependencies, failure modes and customers who expect an answer even when something is broken.',
          ],
          fr: [
            'The Falling Whale est une taverne médiévale fictive utilisée comme domaine d’une application de démonstration Quarkus. Derrière la carte, les commandes, les marchands et la cave, chaque service est un prétexte pour exercer une préoccupation backend réelle : persistance, appels REST, cache, messaging, tolérance aux pannes, observabilité, édition ou compilation native.',
            'La taverne n’est pas un exemple CRUD minimal. C’est un petit système avec des dépendances, des modes de panne et des clients qui attendent une réponse même quand quelque chose casse.',
          ],
        },
      },
      {
        title: { en: 'What it explores', fr: 'Ce qu’il explore' },
        paragraphs: {
          en: [
            'The project has been used to explore MicroProfile Fault Tolerance, Quarkus REST Client, PostgreSQL, JasperReports, retries and dead-letter queues, GraalVM native builds, Prometheus, Grafana, Loki and Tempo, Gatling load tests, and Quarkus Goblin.',
            'Each capability is documented through an article that starts from a concrete tavern problem rather than from a framework feature list.',
          ],
          fr: [
            'Le projet a servi à explorer MicroProfile Fault Tolerance, Quarkus REST Client, PostgreSQL, JasperReports, les retries et dead-letter queues, les builds natifs GraalVM, Prometheus, Grafana, Loki et Tempo, les tests de charge Gatling, et Quarkus Goblin.',
            'Chaque capacité est documentée par un article qui part d’un problème concret de taverne plutôt que d’une liste de fonctionnalités de framework.',
          ],
        },
        bullets: {
          en: [
            'A menu service with cache and fallback behaviour.',
            'Orders protected by timeouts, rate limiting and explicit error contracts.',
            'A merchant REST client protected by retry, circuit breaker and fallback.',
            'Observability, printable tickets, messaging, native builds and chaos experiments.',
          ],
          fr: [
            'Un service de carte avec cache et comportement de repli.',
            'Des commandes protégées par timeout, rate limiting et contrats d’erreur explicites.',
            'Un client REST marchand protégé par retry, disjoncteur et repli.',
            'Observabilité, tickets imprimables, messaging, builds natifs et expériences de chaos.',
          ],
        },
      },
      {
        title: { en: 'Why a tavern?', fr: 'Pourquoi une taverne ?' },
        paragraphs: {
          en: [
            'The tavern gives resilience a vocabulary. “What does a customer see when the cellar is down?” and “how long may an order take before it should fail?” are easier to debate with a concrete domain than with an abstract diagram.',
            'The narrative is a teaching device. The engineering decisions remain the point.',
          ],
          fr: [
            'La taverne donne un vocabulaire à la résilience. « Que voit un client quand la cave est en panne ? » et « combien de temps une commande peut-elle prendre avant d’échouer ? » se discutent plus facilement avec un domaine concret qu’avec un diagramme abstrait.',
            'La narration est un outil pédagogique. Les décisions d’ingénierie restent le sujet.',
          ],
        },
      },
      {
        title: { en: 'A deliberate caveat', fr: 'Une réserve assumée' },
        paragraphs: {
          en: [
            'It is a demonstration project. Some choices exist to make a mechanism visible, not to prescribe how a production system should be built. Read it as a laboratory notebook, not as a template to copy blindly.',
          ],
          fr: [
            'C’est un projet de démonstration. Certains choix existent pour rendre un mécanisme visible, pas pour prescrire la construction d’un système de production. À lire comme un carnet de laboratoire, pas comme un modèle à copier aveuglément.',
          ],
        },
      },
    ],
    links: [
      {
        label: { en: 'Tavern demo repository', fr: 'Dépôt de la démo taverne' },
        url: 'https://github.com/ErwanLT/quarkus-goblin-demo',
        external: true,
      },
      {
        label: { en: 'Earlier Quarkus experiments', fr: 'Premières expérimentations Quarkus' },
        url: 'https://github.com/ErwanLT/quarkus-demo',
        external: true,
      },
    ],
    relatedArticles: [
      'goblin-tavern',
      'goblin-horde',
      'tavern-rest-client',
      'tavern-native-graalvm',
      'tavern-jasperreports',
      'tavern-retry-dlq',
    ],
  },
  {
    slug: 'java-benchmark',
    name: 'Java Benchmark',
    order: 3,
    featured: false,
    role: { en: 'Author & maintainer', fr: 'Auteur & mainteneur' },
    status: { en: 'Open source · Experimental benchmark, two rounds', fr: 'Open source · Benchmark expérimental, deux manches' },
    summary: {
      en: 'A practical comparison of Java backend frameworks built on the same application and dataset: Spring Boot, Quarkus and Struts 2 on the JVM first, then Spring Boot, Quarkus and Micronaut compiled to native with GraalVM.',
      fr: 'Une comparaison pratique de frameworks backend Java construite sur la même application et le même jeu de données : Spring Boot, Quarkus et Struts 2 sur la JVM d’abord, puis Spring Boot, Quarkus et Micronaut compilés en natif avec GraalVM.',
    },
    description: {
      en: 'Less a ranking, more an experiment in making framework comparisons reproducible and honest.',
      fr: 'Moins un classement qu’une expérience pour rendre les comparaisons de frameworks reproductibles et honnêtes.',
    },
    repository: 'https://github.com/ErwanLT/java-benchmark',
    stats: [
      { value: '4', label: { en: 'frameworks over two rounds', fr: 'frameworks sur deux manches' } },
      { value: '6', label: { en: 'routes, same API and dataset', fr: 'routes, même API et mêmes données' } },
      { value: '10', label: { en: 'iterations per combination', fr: 'itérations par combinaison' } },
      { value: 'JVM + native', label: { en: 'JDK 21, then GraalVM 25', fr: 'JDK 21, puis GraalVM 25' } },
    ],
    benchmarks: [
      {
        caption: { en: 'Round 1, JVM — Spring Boot vs Quarkus vs Struts 2', fr: 'Manche 1, JVM — Spring Boot vs Quarkus vs Struts 2' },
        rows: [
          { framework: 'Spring Boot', startup: '1.52 s', response: '14.88 ms', p95: '20 ms', artifact: '56.3 MB' },
          { framework: 'Quarkus', startup: '1.01 s', response: '14.55 ms', p95: '19 ms', artifact: '42 MB', best: ['startup', 'response'] },
          { framework: 'Struts 2', startup: '3.32 s', response: '14.66 ms', p95: '18 ms', artifact: '33.1 MB', best: ['p95', 'artifact'] },
        ],
        measuredAt: '2026-06',
        note: {
          en: 'Same application, same dataset, same JVM (JDK 21); averages over 10 runs.',
          fr: 'Même application, même jeu de données, même JVM (JDK 21) ; moyennes sur 10 lancements.',
        },
        sourceUrl: 'https://github.com/ErwanLT/java-benchmark',
        articleUrl: 'https://medium.com/javarevisited/spring-boot-vs-quarkus-vs-struts-2-a-practical-java-backend-benchmark-96b1f41d669e',
      },
      {
        caption: { en: 'Round 2, native — Spring Boot vs Quarkus vs Micronaut', fr: 'Manche 2, natif — Spring Boot vs Quarkus vs Micronaut' },
        rows: [
          { framework: 'Spring Boot', startup: '64 ms', response: '0.14 ms', p95: '0.19 ms', artifact: '143.6 MB', best: ['startup'] },
          { framework: 'Quarkus', startup: '87 ms', response: '0.13 ms', p95: '0.16 ms', artifact: '87.0 MB', best: ['response', 'artifact'] },
          { framework: 'Micronaut', startup: '78 ms', response: '0.13 ms', p95: '0.15 ms', artifact: '137.3 MB', best: ['response', 'p95'] },
        ],
        measuredAt: '2026-12',
        note: {
          en: 'GraalVM 25 native binaries, same JPA/Hibernate stack and H2 dataset; medians over 10 runs. Startup differences under 30 ms are within the noise, and response times come from a local client after warm-up, so they are not comparable with round 1.',
          fr: 'Binaires natifs GraalVM 25, même pile JPA/Hibernate et même jeu de données H2 ; médianes sur 10 lancements. Les écarts de démarrage sous 30 ms restent dans le bruit, et les temps de réponse viennent d’un client local après échauffement : ils ne se comparent pas à la manche 1.',
        },
        sourceUrl: 'https://github.com/ErwanLT/java-benchmark/tree/benchmark-natif',
      },
    ],
    technologies: ['Java', 'Spring Boot', 'Quarkus', 'Struts 2', 'Micronaut', 'JVM', 'GraalVM'],
    sections: [
      {
        title: { en: 'Why another benchmark?', fr: 'Pourquoi un benchmark de plus ?' },
        paragraphs: {
          en: [
            'Framework comparisons are often a collection of marketing numbers produced on different applications. This project starts from a simpler question: what happens when the same application, the same dataset and the same JVM are used to compare Spring Boot, Quarkus and Struts 2? A second round asks the same question in native mode, with Micronaut in place of Struts 2.',
          ],
          fr: [
            'Les comparaisons de frameworks sont souvent une collection de chiffres marketing produits sur des applications différentes. Ce projet part d’une question plus simple : que se passe-t-il quand la même application, le même jeu de données et la même JVM servent à comparer Spring Boot, Quarkus et Struts 2 ? Une deuxième manche pose la même question en natif, avec Micronaut à la place de Struts 2.',
          ],
        },
      },
      {
        title: { en: 'Round 2: native', fr: 'Manche 2 : le natif' },
        paragraphs: {
          en: [
            'The second round drops Struts 2, adds a Micronaut module written on the same JPA/Hibernate stack, and compiles all three applications to native with GraalVM 25. Each framework is measured on the JVM and as a native binary: startup, first call, latency, throughput, memory, build time and artifact size.',
            'Native startup falls under 100 ms for all three and memory roughly halves; the cost moves to the build, between one and two and a half minutes per binary. Quarkus needed nothing, Spring Boot one Maven plugin, Micronaut one exclusion to keep Hibernate from loading ByteBuddy at runtime. The code and raw results live on the benchmark-natif branch, so the main branch keeps the first round intact.',
          ],
          fr: [
            'La deuxième manche retire Struts 2, ajoute un module Micronaut écrit sur la même pile JPA/Hibernate, et compile les trois applications en natif avec GraalVM 25. Chaque framework est mesuré sur la JVM et en binaire natif : démarrage, premier appel, latence, débit, mémoire, durée du build et taille de l’artefact.',
            'En natif, les trois démarrent en moins de 100 ms et la mémoire est à peu près divisée par deux ; le coût se déplace vers le build, entre une et deux minutes et demie par binaire. Quarkus n’a rien demandé, Spring Boot un plugin Maven, Micronaut une exclusion pour empêcher Hibernate de charger ByteBuddy à l’exécution. Le code et les résultats bruts sont sur la branche benchmark-natif, la branche main garde la première manche intacte.',
          ],
        },
      },
      {
        title: { en: 'What is measured', fr: 'Ce qui est mesuré' },
        paragraphs: {
          en: [
            'The benchmark is a harness and a protocol, not a universal verdict. It documents the application, the workload, the environment and the framework versions so that a reader can reproduce the experiment or challenge its assumptions.',
            'Startup, throughput and latency are properties of an implementation on a given machine. They do not transfer automatically to another application with another data model or another tuning strategy.',
          ],
          fr: [
            'Le benchmark est un harnais et un protocole, pas un verdict universel. Il documente l’application, la charge, l’environnement et les versions des frameworks, pour que le lecteur puisse reproduire l’expérience ou contester ses hypothèses.',
            'Le démarrage, le débit et la latence sont les propriétés d’une implémentation sur une machine donnée. Ils ne se transfèrent pas automatiquement à une autre application, avec un autre modèle de données ou une autre stratégie de réglage.',
          ],
        },
      },
      {
        title: { en: 'Limits of the exercise', fr: 'Limites de l’exercice' },
        paragraphs: {
          en: [
            'A benchmark measures a specific implementation on specific hardware with a specific dataset. Results are a snapshot and should be read with the protocol, not as a permanent ranking. Framework versions, JVM options and tuning choices can move the conclusion.',
            'The right use of this project is to reproduce it locally, change one variable at a time, and measure your own workload.',
          ],
          fr: [
            'Un benchmark mesure une implémentation précise sur un matériel précis avec un jeu de données précis. Les résultats sont un instantané et doivent être lus avec le protocole, pas comme un classement permanent. Les versions des frameworks, les options JVM et les choix de réglage peuvent déplacer la conclusion.',
            'Le bon usage de ce projet est de le reproduire localement, de changer une variable à la fois et de mesurer votre propre charge.',
          ],
        },
      },
      {
        title: { en: 'What the project taught me', fr: 'Ce que le projet m’a appris' },
        paragraphs: {
          en: [
            'Most of the work is controlling variables: identical endpoints, identical data, warm-up, measurement windows and a clear account of what was tuned. The project is as much about benchmark discipline as about the frameworks themselves.',
          ],
          fr: [
            'L’essentiel du travail consiste à contrôler les variables : endpoints identiques, données identiques, warm-up, fenêtres de mesure et description claire de ce qui a été réglé. Le projet parle autant de discipline de benchmark que des frameworks eux-mêmes.',
          ],
        },
      },
    ],
    links: [
      {
        label: { en: 'Source repository', fr: 'Dépôt source' },
        url: 'https://github.com/ErwanLT/java-benchmark',
        external: true,
      },
      {
        label: { en: 'Round 1 article on Medium', fr: 'Article de la manche 1 sur Medium' },
        url: 'https://medium.com/javarevisited/spring-boot-vs-quarkus-vs-struts-2-a-practical-java-backend-benchmark-96b1f41d669e',
        external: true,
      },
      {
        label: { en: 'Round 2 code and results (benchmark-natif branch)', fr: 'Code et résultats de la manche 2 (branche benchmark-natif)' },
        url: 'https://github.com/ErwanLT/java-benchmark/tree/benchmark-natif',
        external: true,
      },
    ],
    relatedArticles: ['java-benchmark'],
  },
  {
    slug: 'micronaut-demo',
    name: 'Micronaut Demo',
    order: 4,
    featured: false,
    role: { en: 'Author & maintainer', fr: 'Auteur & mainteneur' },
    status: { en: 'Open source · French-language tutorial series', fr: 'Open source · Série de tutoriels en français' },
    summary: {
      en: 'A French-language Micronaut series that assembles a fictional orbital station module by module, from compile-time dependency injection to a native binary.',
      fr: 'Une série Micronaut en français qui assemble une station orbitale fictive module par module, de l’injection de dépendances à la compilation au binaire natif.',
    },
    description: {
      en: 'Fifteen episodes and seven side explorations, built around one idea: Micronaut decides much of its wiring at compile time.',
      fr: 'Quinze épisodes et sept explorations à part, construits autour d’une idée : Micronaut règle une grande partie de son câblage à la compilation.',
    },
    repository: 'https://github.com/ErwanLT/micronaut-demo',
    quickStart: 'https://github.com/ErwanLT/micronaut-demo#d%C3%A9marrer-ici',
    cover: { src: '/images/micronaut/cover.webp', width: 1280, height: 853 },
    gallery: [
      {
        src: '/images/micronaut/cover.webp',
        width: 1280,
        height: 853,
        alt: {
          en: 'Illustration of the AOT-1 station, the fictional orbital station assembled over the course of the Micronaut episodes.',
          fr: 'Illustration de la station AOT-1, la station orbitale fictive assemblée au fil des épisodes Micronaut.',
        },
        caption: {
          en: 'The AOT-1 station: one module per episode, ending with a native build.',
          fr: 'La station AOT-1 : un module par épisode, jusqu’au build natif final.',
        },
      },
    ],
    stats: [
      { value: '15', label: { en: 'episodes assembling the station', fr: 'épisodes pour assembler la station' } },
      { value: '7', label: { en: 'side explorations', fr: 'explorations à part' } },
      { value: '22', label: { en: 'independent Maven modules', fr: 'modules Maven indépendants' } },
      { value: 'JDK 25', label: { en: 'for the whole series', fr: 'pour toute la série' } },
    ],
    repoMap: {
      root: 'micronaut-demo/',
      nodes: [
        {
          name: 'ep01-noyau-central … ep15-blindage-titane',
          url: 'https://github.com/ErwanLT/micronaut-demo/tree/main/ep01-noyau-central',
          count: '15',
          description: { en: 'the station, one episode after another', fr: 'la station, épisode après épisode' },
        },
        {
          name: 'expl01-orbis … expl07-oracula',
          url: 'https://github.com/ErwanLT/micronaut-demo/tree/main/expl01-orbis',
          count: '7',
          description: { en: 'one planetary mission per exploration', fr: 'une mission planétaire par exploration' },
        },
        {
          name: 'scripts/derive.sh',
          url: 'https://github.com/ErwanLT/micronaut-demo/blob/main/scripts/derive.sh',
          description: { en: 'inherited-code drift check', fr: 'contrôle de la dérive du code hérité' },
          detached: true,
        },
      ],
      legend: {
        en: 'Each module is autonomous and declares its own HTTP port.',
        fr: 'Chaque module est autonome et déclare son propre port HTTP.',
      },
    },
    technologies: [
      'Java',
      'Micronaut',
      'Maven',
      'Micronaut Data',
      'GraalVM',
      'OpenTelemetry',
      'Kafka',
      'LangChain4j',
    ],
    sections: [
      {
        title: { en: 'Why it exists', fr: 'Pourquoi ce projet existe' },
        paragraphs: {
          en: [
            'Micronaut resolves much of its wiring at compile time: no reflection, no runtime proxies. This French-language series makes that difference visible by assembling a fictional orbital station, one module at a time.',
            'Each episode adds a section to the station and a concrete capability, ending with a complete native binary. The story is a teaching device; the compile-time mechanics are the subject.',
          ],
          fr: [
            'Micronaut règle une grande partie de son câblage à la compilation : pas de réflexion, pas de proxy au runtime. Cette série en français rend cette différence visible en assemblant une station orbitale fictive, module par module.',
            'Chaque épisode ajoute une section à la station et une capacité concrète, jusqu’au binaire natif complet. L’histoire est un outil pédagogique ; les mécanismes à la compilation sont le sujet.',
          ],
        },
      },
      {
        title: { en: 'The station, episode by episode', fr: 'La station, épisode par épisode' },
        paragraphs: {
          en: [
            'The fifteen episodes form a linear trunk: each one reuses the previous code and adds a section. They cover dependency injection, configuration and conditional beans, compile-time AOP, REST and Serde, validation, OpenAPI, declarative HTTP clients, resilience, SQL persistence, caching, Basic Auth and JWT security, scheduling, observability and finally GraalVM native compilation.',
            'Every station module is meant to compile natively as the series progresses, not only in the last episode.',
          ],
          fr: [
            'Les quinze épisodes forment un tronc linéaire : chacun reprend le code du précédent et ajoute une section. Ils couvrent l’injection de dépendances, la configuration et les beans conditionnels, l’AOP à la compilation, REST et Serde, la validation, OpenAPI, les clients HTTP déclaratifs, la résilience, la persistance SQL, le cache, la sécurité Basic Auth et JWT, la planification, l’observabilité et enfin la compilation native GraalVM.',
            'Chaque module de la station doit pouvoir compiler en natif au fil de la série, pas seulement dans le dernier épisode.',
          ],
        },
        bullets: {
          en: [
            'Compile-time generated bean definitions, serializers and queries instead of runtime reflection.',
            'One application per module, with its own HTTP port so several episodes can run together.',
            'Test Resources for PostgreSQL, MongoDB and Kafka; a Docker-based observability stack.',
          ],
          fr: [
            'Définitions de beans, sérialiseurs et requêtes générés à la compilation, sans réflexion au runtime.',
            'Une application par module, avec son port HTTP, pour lancer plusieurs épisodes ensemble.',
            'Test Resources pour PostgreSQL, MongoDB et Kafka ; une stack d’observabilité via Docker.',
          ],
        },
      },
      {
        title: { en: 'The explorations', fr: 'Les explorations' },
        paragraphs: {
          en: [
            'Seven missions leave the station for a planet and bring back one technology: GraphQL, server-side templates, WebSocket and SSE, MongoDB, Kafka, a Picocli CLI, and a local LLM through LangChain4j and Ollama.',
            'An exploration starts from an episode but does not rejoin the station. It stays in its own module so that the main series is not weighed down by technologies that do not belong on board.',
          ],
          fr: [
            'Sept missions quittent la station pour une planète et en rapportent une technologie : GraphQL, les templates côté serveur, WebSocket et SSE, MongoDB, Kafka, une CLI Picocli et un LLM local via LangChain4j et Ollama.',
            'Une exploration part d’un épisode mais ne revient pas à bord. Elle reste dans son module, pour ne pas alourdir la série avec des technologies qui n’ont pas vocation à rester sur la station.',
          ],
        },
      },
      {
        title: { en: 'Protocol and limits', fr: 'Protocole et limites' },
        paragraphs: {
          en: [
            'The baseline is JDK 25 with the Maven wrapper; Docker is needed for Test Resources, the observability stack and Ollama, and GraalVM 25 for native builds. CI builds and tests every module in JVM mode, in parallel; native compilation is run locally because of build time.',
            'Because modules inherit code from earlier ones, a check compares each inherited file with its source and requires a recorded reason for intentional differences. The articles that accompany the episodes are still to come: this is a demonstration series, not a production recommendation.',
          ],
          fr: [
            'Le socle est JDK 25 avec le wrapper Maven ; Docker est nécessaire pour Test Resources, la stack d’observabilité et Ollama, et GraalVM 25 pour les builds natifs. La CI construit et teste chaque module en mode JVM, en parallèle ; la compilation native se lance localement, pour des raisons de temps de build.',
            'Comme les modules héritent du code des précédents, un contrôle compare chaque fichier hérité à sa source et exige une raison enregistrée pour les écarts voulus. Les articles qui accompagnent les épisodes restent à écrire : c’est une série de démonstration, pas une recommandation de production.',
          ],
        },
      },
    ],
    links: [
      {
        label: { en: 'Source repository', fr: 'Dépôt source' },
        url: 'https://github.com/ErwanLT/micronaut-demo',
        external: true,
      },
      {
        label: { en: 'Start here (README)', fr: 'Démarrer ici (README)' },
        url: 'https://github.com/ErwanLT/micronaut-demo#d%C3%A9marrer-ici',
        external: true,
      },
    ],
    relatedArticles: [],
  },
];

export function projectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
