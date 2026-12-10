import type { Article, Category } from './types';
import vaultArticles from './vault-articles.json';
import englishExcerptsJson from './excerpts-en.json';

/** English translations of the vault excerpts, keyed by slug. */
const englishExcerpts = englishExcerptsJson as Record<string, { fr: string; en: string }>;

/** The sync script already normalises excerpts; this keeps older JSON safe. */
const plainExcerpt = (value: string) =>
  value
    .replace(/\\n/g, ' ')
    .replace(/<\/?(?:a|b|i|p|br|em|hr|li|ol|ul|h[1-6]|div|img|code|span|strong|blockquote|figure|figcaption)\b[^<>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

export const categories: Category[] = [
  {
    id: 'java-backend',
    label: { en: 'Java & Backend Engineering', fr: 'Java & Backend' },
  },
  {
    id: 'quarkus-open-source',
    label: { en: 'Quarkus & Open Source', fr: 'Quarkus & Open Source' },
  },
  {
    id: 'architecture-design',
    label: { en: 'Architecture & Design', fr: 'Architecture & Design' },
  },
  {
    id: 'resilience-testing',
    label: { en: 'Resilience & Testing', fr: 'Résilience & Tests' },
  },
  {
    id: 'ai-emerging',
    label: { en: 'AI & Emerging Technologies', fr: 'IA & Technologies émergentes' },
  },
  {
    id: 'computing-history',
    label: { en: 'Computing History & Technology Culture', fr: 'Histoire & Culture informatique' },
  },
  {
    id: 'product-practice',
    label: { en: 'Product & Engineering Practice', fr: 'Produit & Pratique d’ingénierie' },
  },
  {
    id: 'definitions',
    label: { en: 'Definitions', fr: 'Définitions' },
  },
  {
    id: 'events',
    label: { en: 'Conferences & Events', fr: 'Conférences & événements' },
  },
];

const MEDIUM_GTA =
  'https://letutour-e.medium.com/is-gta-vi-the-last-video-game-made-by-humans-ai-wants-to-take-over-our-virtual-worlds-91ae041be743';
const MEDIUM_GOBLIN =
  'https://medium.com/javarevisited/quarkus-chaos-engineering-meet-goblin-a-chaos-monkey-for-quarkus-58360758f679';
const MEDIUM_BENCHMARK =
  'https://medium.com/javarevisited/spring-boot-vs-quarkus-vs-struts-2-a-practical-java-backend-benchmark-96b1f41d669e';
const MEDIUM_PANDEMIC =
  'https://letutour-e.medium.com/what-if-one-the-great-plague-of-the-century-happen-in-a-video-game-68efc672f5c1';

/** Hand-written entries: bilingual summaries, Medium versions, featured flags. */
const curatedArticles: Article[] = [
  {
    id: 'spotify-ai-artists',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/11/Re--verie-musicale-entre-ciel-et-taverne.png',
    title: "Spotify est-il en train de remplir vos playlists avec des artistes qui n'existent pas ?",
    url: 'https://www.sfeir.dev/ia/spotify-artistes-ia-qui-nexistent-pas/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-12-07',
    categories: ['ai-emerging'],
    tags: ['AI', 'Music', 'Spotify', 'Suno'],
    summary: {
      en: 'A medieval-tavern playlist, three unknown bands, and a question I can no longer shake: who is really singing? A small investigation by a listener who uses AI himself to make music.',
      fr: "Une playlist de tavernes médiévales, trois groupes inconnus, et une question que je n'arrive plus à chasser : qui chante vraiment ? Petite enquête d'un auditeur qui utilise lui-même l'IA pour faire de la musique.",
    },
  },
  {
    id: 'tavern-rest-client',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/11/L---Auberge-de-la-Baleine-Vagabonde.png',
    title: 'Le coursier de la taverne : consommer une API REST avec le REST Client de Quarkus',
    url: 'https://www.sfeir.dev/back/le-coursier-de-la-taverne-consommer-une-api-rest-avec-le-rest-client-de-quarkus/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-12-03',
    categories: ['java-backend', 'quarkus-open-source'],
    tags: ['Java', 'Quarkus', 'REST', 'HTTP'],
    summary: {
      en: 'At The Falling Whale tavern, Brune takes to the road to query a REST API. A look at how Quarkus REST Client simplifies HTTP calls, configuration, error handling and testing.',
      fr: 'À la taverne The Falling Whale, Brune prend la route pour interroger une API REST. Découvrez comment Quarkus REST Client simplifie les appels HTTP, la configuration, la gestion des erreurs et les tests.',
    },
  },
  {
    id: 'tavern-native-graalvm',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/11/Barde-et-golem-musical-a---l---auberge-enchante--e.png',
    title: 'Le barde figé dans la pierre : compiler Quarkus en natif avec GraalVM',
    url: 'https://www.sfeir.dev/back/le-barde-fige-dans-la-pierre-quarkus-natif/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-12-02',
    categories: ['java-backend', 'quarkus-open-source'],
    tags: ['Java', 'Quarkus', 'GraalVM', 'Native'],
    summary: {
      en: 'JVM or native binary? Compiling a Quarkus application with GraalVM, understanding the closed-world assumption, getting past its three traps (reflection, resources, build-time initialisation) and measuring what you really gain.',
      fr: "JVM ou binaire natif ? Compiler une application Quarkus avec GraalVM, comprendre l'hypothèse du monde fermé, déjouer ses trois pièges (réflexion, ressources, initialisation au build) et mesurer ce qu'on gagne vraiment.",
    },
  },
  {
    id: 'thinking-artificially',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/10/je-pense-donc-je-suis.png',
    title: 'Je pense, donc je suis… artificiellement ?',
    url: 'https://www.sfeir.dev/ia/je-pense-donc-je-suis-artificiellement/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-27',
    categories: ['ai-emerging'],
    tags: ['AI', 'Philosophy', 'Cognition'],
    summary: {
      en: 'What if an artificial intelligence declared “I think, therefore I am” — what could we possibly answer? From Descartes to Ghost in the Shell, via Turing and geek culture, a look at what distinguishes thought, consciousness and existence.',
      fr: 'Et si une intelligence artificielle affirmait « Je pense, donc je suis », que serions-nous en mesure de lui répondre ? De Descartes à Ghost in the Shell, en passant par Turing et la culture geek, explorons ce qui distingue la pensée, la conscience et l’existence.',
    },
  },
  {
    id: 'mechanical-turk',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/10/Le-Turc-me--canique-_-l---humain-cache--.png',
    title: "Le Turc mécanique : l'IA qui cachait un humain",
    url: 'https://www.sfeir.dev/ia/le-turc-mecanique-lia-qui-cachait-un-humain/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-20',
    categories: ['computing-history', 'ai-emerging'],
    tags: ['AI', 'Computing history', 'Automata'],
    featured: true,
    summary: {
      en: 'Kempelen’s Turk played chess like no one else, but its only machine was the cabinet. From Vienna in 1770 to the shutdown of Mechanical Turk, a look back at an illusion that never really went away: behind the AI, there is always someone.',
      fr: 'Le Turc de Kempelen jouait aux échecs comme personne, mais n’avait de machine que le meuble. De Vienne en 1770 à la fermeture de Mechanical Turk, retour sur une illusion qui n’a jamais disparu : derrière l’IA, il y a toujours quelqu’un.',
    },
  },
  {
    id: 'gta-vi-humans',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/11/Coucher-de-soleil-ne--on-a---Miami.png',
    title:
      'GTA VI : le pari titanesque de Rockstar sera-t-il le dernier jeu vidéo créé par des humains ?',
    url: 'https://www.sfeir.dev/ia/gta-vi-le-pari-titanesque-de-rockstar-sera-t-il-le-dernier-jeu-video-cree-par-des-humains/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-17',
    categories: ['ai-emerging'],
    tags: ['AI', 'Video games', 'Creative work'],
    englishUrl: MEDIUM_GTA,
    summary: {
      en: 'Rockstar builds Vice City street by street while generative AI promises whole worlds from a single sentence. What if the real luxury of tomorrow’s video games is human work?',
      fr: "Rockstar construit Vice City rue par rue pendant que l'IA générative promet des mondes entiers en une phrase. Et si le vrai luxe du jeu vidéo de demain, c'était le travail humain ?",
    },
  },
  {
    id: 'goblin-horde',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/10/Raid-gobelin-a---l---Auberge-de-la-Baleine-Chute--e.png',
    title: 'La horde : des gobelins pilotés par une entité supérieure',
    url: 'https://www.sfeir.dev/back/la-horde-attendre-le-goblin-dans-la-taverne-des-gobelins-pilotes-par-une-entite-superieure/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-13',
    categories: ['resilience-testing', 'ai-emerging'],
    tags: ['Quarkus', 'Goblin', 'Resilience', 'AI agents'],
    featured: true,
    summary: {
      en: 'What if an AI ran the chaos? With Goblin 0.4.0 and Dev MCP, hand the horde to an autonomous agent. Thanks to the playbook and the RESILIENCE.md file, the AI tests your Quarkus defences and analyses the failures. The goblin strikes, the entity concludes, the developer decides!',
      fr: "Et si une IA pilotait le chaos ? Avec Goblin 0.4.0 et Dev MCP, confiez la horde à un agent autonome. Grâce au carnet d'ordres et au fichier RESILIENCE.md, l'IA éprouve vos défenses Quarkus et analyse les pannes. Le gobelin frappe, l'entité conclut, le développeur décide !",
    },
  },
  {
    id: 'goblin-tavern',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/09/goblin-taverne.png',
    title: 'Le gobelin dans la taverne : éprouver la résilience de Quarkus avec Goblin',
    url: 'https://www.sfeir.dev/back/le-gobelin-dans-la-taverne-eprouver-la-resilience-de-quarkus-avec-goblin/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-13',
    categories: ['resilience-testing', 'quarkus-open-source'],
    tags: ['Quarkus', 'Goblin', 'Chaos engineering', 'Fault Tolerance'],
    summary: {
      en: 'A @Timeout in the code has never proved that it actually fires. Tonight we unleash Quarkus Goblin in The Falling Whale tavern and, with metrics, traces and logs, look at what our defences are really worth.',
      fr: "Un @Timeout dans le code n'a jamais prouvé qu'il se déclenche. Cette nuit, on lâche Quarkus Goblin dans la taverne de The Falling Whale, et on regarde, métriques, traces et logs à l'appui, ce que valent vraiment nos défenses.",
    },
  },
  {
    id: 'tavern-jasperreports',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/10/Factures-au-Falling-Whale.png',
    title: "L'imprimerie de la taverne : tickets et factures avec JasperReports et Quarkus",
    url: 'https://www.sfeir.dev/back/limprimerie-de-la-taverne-tickets-et-factures-avec-jasperreports-et-quarkus/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-06',
    categories: ['java-backend', 'architecture-design'],
    tags: ['Java', 'Quarkus', 'JasperReports', 'PDF'],
    summary: {
      en: 'At The Falling Whale tavern, orders pile up and customers want their invoices. With JasperReports and Quarkus, let’s turn that chaos into receipts, PDFs and Excel exports, without losing the thread between Java data and layout.',
      fr: 'À la taverne The Falling Whale, les commandes s’accumulent et les clients réclament leurs factures. Avec JasperReports et Quarkus, transformons ce chaos en tickets, PDF et exports Excel, sans perdre le fil entre données Java et mise en page.',
    },
  },
  {
    id: 'tavern-retry-dlq',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/08/quarkusKakfka2.png',
    title: 'Le filet de secours de la volière : Retry et Dead Letter Queue',
    url: 'https://www.sfeir.dev/back/le-filet-de-secours-de-la-voliere-retry-et-dead-letter-queue/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-11-05',
    categories: ['resilience-testing', 'architecture-design'],
    tags: ['Messaging', 'Retry', 'Dead Letter Queue', 'Resilience'],
    summary: {
      en: 'When a raven comes back empty-handed, should you release it or isolate it? A look at how Quarkus handles unruly messages with Retry and the Dead Letter Queue, absorbing temporary errors without blocking the whole aviary.',
      fr: "Quand un corbeau revient bredouille, faut-il le relâcher ou l'isoler ? Découvrez comment Quarkus gère les messages récalcitrants avec le Retry et la Dead Letter Queue, pour absorber les erreurs temporaires sans bloquer toute la volière.",
    },
  },
  {
    id: 'goblin-chaos',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/09/goblin-img.png',
    title: 'Quarkus Goblin : le chaos arrive dans Quarkus',
    url: 'https://www.sfeir.dev/back/quarkus-goblin-le-chaos-arrive-dans-quarkus/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-10-23',
    categories: ['quarkus-open-source', 'resilience-testing'],
    tags: ['Quarkus', 'Goblin', 'Open source', 'Chaos engineering'],
    featured: true,
    englishUrl: MEDIUM_GOBLIN,
    summary: {
      en: 'The launch of Quarkus Goblin: why I built a chaos engineering extension for Quarkus, the failures it injects (latency, exceptions, HTTP errors) and its one firm rule: development mode only, never production.',
      fr: "Le lancement de Quarkus Goblin : pourquoi j'ai créé une extension de chaos engineering pour Quarkus, les pannes qu'elle injecte (latence, exceptions, erreurs HTTP) et sa règle d'or : le mode développement uniquement, jamais la production.",
    },
  },
  {
    id: 'tavern-incident-manual',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/08/taverneFlamme.png',
    title: 'La taverne en flammes : un manuel de résilience opérationnelle pour Quarkus',
    url: 'https://www.sfeir.dev/back/la-taverne-en-flammes-un-manuel-de-resilience-operationnelle-pour-quarkus/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-10-22',
    categories: ['resilience-testing', 'architecture-design'],
    tags: ['Quarkus', 'Resilience', 'Observability', 'Operations'],
    summary: {
      en: 'Midnight, and The Falling Whale’s kitchen is on fire! Don’t panic: this practical guide puts Quarkus to the test against chaos. Graceful shutdown, probes, timeouts and robust transactions… a look at how to master operational resilience and save your service in the middle of the flames.',
      fr: 'Minuit, la cuisine de The Falling Whale prend feu ! Pas de panique : ce guide pratique met Quarkus à l’épreuve du chaos. Arrêt gracieux, sondes, timeouts et transactions robustes... découvrez comment maîtriser la résilience opérationnelle pour sauver votre service au milieu des flammes.',
    },
  },
  {
    id: 'darwin-ai',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/10/Darwin-et-l---e--volution-de-l---IA.png',
    title: "Darwin et l'IA : la sélection artificielle des machines",
    url: 'https://www.sfeir.dev/ia/darwin-ia-selection-artificielle-des-machines/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-10-14',
    categories: ['ai-emerging', 'computing-history'],
    tags: ['AI', 'Evolution', 'Computing history'],
    summary: {
      en: 'Genetic algorithms, AlphaEvolve, model collapse: what Darwin teaches us about AI, and why our models owe more to the farm pigeon than to the wild species.',
      fr: "Algorithmes génétiques, AlphaEvolve, model collapse : ce que Darwin nous apprend sur l'IA, et pourquoi nos modèles tiennent plus du pigeon d'élevage que de l'espèce sauvage.",
    },
  },
  {
    id: 'ai-genealogy',
    coverImage: 'https://images.unsplash.com/photo-1595806038522-c4aeb0ab953e?auto=format&fit=crop&w=1200&q=80',
    title: "IA et généalogie : comment l'IA m'a aidé à remonter le fil de ma généalogie",
    url: 'https://www.sfeir.dev/ia/ia-et-genealogie-comment-lia-ma-aide-a-remonter-le-fil-de-ma-genealogie/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-10-09',
    categories: ['ai-emerging'],
    tags: ['AI', 'Research', 'Personal essay'],
    summary: {
      en: 'Illegible handwritten records, archives destroyed by war: how I use AI to help me trace my genealogy, without ever letting it replace archival evidence.',
      fr: "Actes manuscrits illisibles, archives détruites par la guerre : comment j'utilise l'IA pour m'aider à remonter ma généalogie, sans jamais lui laisser remplacer la preuve archivistique.",
    },
  },
  {
    id: 'pdlc',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/09/PDLC.png',
    title: "Qu'est ce que le PDLC ?",
    url: 'https://www.sfeir.dev/product/quest-ce-que-le-pdlc/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-09-25',
    categories: ['product-practice', 'architecture-design'],
    tags: ['Product', 'PDLC', 'Engineering practice'],
    summary: {
      en: 'The PDLC (Product Delivery Life Cycle) turns a need into a usable product. From the discovery phase to continuous learning through user feedback, a look at why a product is never finished, and what sets it apart from the SDLC.',
      fr: "Le PDLC (Product Delivery Life Cycle) transforme un besoin en un produit utilisable. De la phase de discovery à l'apprentissage continu via les retours utilisateurs, découvrez pourquoi un produit n'est jamais terminé, et ce qui le distingue du SDLC.",
    },
  },
  {
    id: 'claude-literature',
    coverImage: 'https://storage.ghost.io/c/0b/31/0b31478e-a66a-46f1-8c34-d44388e21192/content/images/size/w1200/2026/09/giverny.jpeg',
    title: "Claude : quand les modèles d'IA parlent le langage de la littérature",
    url: 'https://www.sfeir.dev/ia/claude-quand-les-modeles-dia-parlent-le-langage-de-la-litterature/',
    platform: 'SFEIR.dev',
    platformKey: 'sfeir',
    language: 'fr',
    publishedAt: '2026-09-17',
    categories: ['ai-emerging'],
    tags: ['AI', 'Literature', 'Language models'],
    summary: {
      en: 'What if Claude’s model names told us more than a simple product range? From Haiku to Sonnet, from Opus to Fable and Mythos, Anthropic seems to draw on centuries of poetry and literature: a naming scheme where AI finally meets art and storytelling.',
      fr: 'Et si les noms de Claude racontaient plus qu’une simple gamme de modèles ? De Haiku à Sonnet, d’Opus à Fable et Mythos, Anthropic semble puiser dans des siècles de poésie et de littérature. Une nomenclature où l’IA croise finalement l’art et le récit.',
    },
  },
  {
    id: 'java-benchmark',
    coverImage: 'https://miro.medium.com/v2/resize:fit:1400/format:webp/1*ipudkoOsBOvuCMFs_o20eQ.png',
    title: 'Spring Boot vs Quarkus vs Struts 2: A Practical Java Backend Benchmark',
    url: MEDIUM_BENCHMARK,
    platform: 'Medium · Javarevisited',
    platformKey: 'medium',
    language: 'en',
    publishedAt: '2026-06-02',
    categories: ['java-backend', 'architecture-design'],
    tags: ['Java', 'Spring Boot', 'Quarkus', 'Benchmark'],
    featured: true,
    summary: {
      en: 'Same application, same dataset, same JVM: a practical comparison of Spring Boot, Quarkus and Struts 2, with an explicit protocol and a clear account of what a benchmark can and cannot prove.',
      fr: 'Même application, même jeu de données, même JVM : une comparaison pratique de Spring Boot, Quarkus et Struts 2, avec un protocole explicite et ce qu’un benchmark peut — ou non — démontrer.',
    },
  },
  {
    id: 'wow-pandemic',
    coverImage: 'https://miro.medium.com/v2/resize:fit:1400/format:webp/0*M6lKtlrdY4iaRkYe',
    title: 'What if one of the great plagues of the century happened in a video game?',
    url: MEDIUM_PANDEMIC,
    platform: 'Medium',
    platformKey: 'medium',
    language: 'en',
    publishedAt: '2025-11-24',
    categories: ['computing-history'],
    tags: ['Video games', 'Computing history', 'Emergence'],
    summary: {
      en: 'In 2005, a virtual plague escaped a World of Warcraft boss room and spread across the servers. A story about emergent behaviour, epidemiology and unintended design.',
      fr: 'En 2005, une peste virtuelle s’échappe d’une salle de boss de World of Warcraft et se répand sur les serveurs. Une histoire de comportement émergent, d’épidémiologie et de design involontaire.',
    },
  },
];

/**
 * Last path segment of an article URL. Ghost serves the same post at
 * `/<slug>/` and `/<primary-tag>/<slug>/`, so the slug is the reliable key.
 */
const slugOf = (url: string) => url.split('?')[0].replace(/\/$/, '').split('/').pop()?.toLowerCase() ?? url;

/**
 * Every published sfeir.dev article, from the Obsidian vault
 * (`npm run sync:articles` → vault-articles.json). A curated entry with the
 * same slug wins, so its summaries and Medium link are kept.
 */
const curatedSlugs = new Set(curatedArticles.filter((article) => article.platformKey === 'sfeir').map((article) => slugOf(article.url)));
const fromVault: Article[] = vaultArticles
  .filter((entry) => !curatedSlugs.has(slugOf(entry.url)))
  .map((entry) => ({
    id: `sfeir-${entry.slug}`,
    title: entry.title,
    url: entry.url,
    platform: 'SFEIR.dev',
    platformKey: 'sfeir' as const,
    language: 'fr' as const,
    publishedAt: entry.publishedAt,
    categories: entry.categories,
    tags: entry.tags,
    summary: {
      en: englishExcerpts[entry.slug]?.en ?? plainExcerpt(entry.excerpt),
      fr: plainExcerpt(entry.excerpt),
    },
    coverImage: entry.coverImage,
  }));

export const articles: Article[] = [...curatedArticles, ...fromVault].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

/** Number of published sfeir.dev articles, rounded down to the ten, for "more than N" copy. */
export function sfeirArticleCount(): number {
  return Math.floor(articles.filter((article) => article.platformKey === 'sfeir').length / 10) * 10;
}

export const featuredArticleIds = [
  'spotify-ai-artists',
  'goblin-chaos',
  'goblin-horde',
  'mechanical-turk',
  'java-benchmark',
];

export function articleById(id: string): Article | undefined {
  return articles.find((article) => article.id === id);
}

export function categoryLabel(id: string): Category | undefined {
  return categories.find((category) => category.id === id);
}
