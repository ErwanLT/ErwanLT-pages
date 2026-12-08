import type { Article, Category } from './types';
import vaultArticles from './vault-articles.json';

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
      en: 'After making a song with Suno, a closer look at three medieval tavern “artists” on Spotify shows how AI-made music can hide in plain sight, with uneven disclosure across platforms.',
      fr: "Après avoir généré une chanson avec Suno, enquête sur trois « artistes » de taverne médiévale sur Spotify : comment la musique faite avec l'IA se glisse dans nos playlists, avec une transparence inégale selon les plateformes.",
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
      en: 'The tavern sends a courier to call a remote REST API with Quarkus REST Client — and, as usual, the interesting part is what happens when the road is blocked.',
      fr: 'La taverne envoie un coursier consommer une API REST avec le REST Client de Quarkus — et, comme toujours, l’intérêt est dans ce qui se passe quand la route est bloquée.',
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
      en: 'What changes when the tavern leaves the JVM and becomes a native executable: build, startup, constraints and the trade-offs of GraalVM.',
      fr: 'Ce qui change quand la taverne quitte la JVM pour devenir un exécutable natif : build, démarrage, contraintes et compromis de GraalVM.',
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
      en: 'A philosophical detour through machine consciousness: what we mean when we say a model “thinks”, and why the question is more useful than the answer.',
      fr: 'Un détour philosophique par la conscience des machines : ce que l’on veut dire quand un modèle « pense », et pourquoi la question est plus utile que la réponse.',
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
      en: 'Before neural networks, the Mechanical Turk amazed Europe with a chess-playing automaton. The trick was older than the algorithm: a human was hiding inside.',
      fr: 'Avant les réseaux de neurones, le Turc mécanique fascinait l’Europe avec un automate joueur d’échecs. La supercherie précédait l’algorithme : un humain se cachait à l’intérieur.',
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
      en: 'Every street, sign and passer-by in Vice City was designed by someone. As generative AI enters game production, what is actually at stake?',
      fr: 'Chaque rue, chaque enseigne et chaque passant de Vice City a été conçu par quelqu’un. À l’heure où l’IA générative entre dans la production de jeux, qu’est-ce qui se joue vraiment ?',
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
      en: 'Goblin 0.4 hands the chaos to an AI agent through Dev MCP: a playbook, a resilience inventory and a strict permission model. The goblin strikes, the entity concludes, the developer decides.',
      fr: 'Goblin 0.4 confie le chaos à un agent IA via Dev MCP : un playbook, un inventaire de résilience et un modèle d’autorisation strict. Le gobelin frappe, l’entité conclut, le développeur décide.',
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
      en: 'A guided tour of Quarkus Goblin in The Falling Whale: inject latency and failures, watch Fault Tolerance react, and keep the experiment under control.',
      fr: 'Une visite guidée de Quarkus Goblin dans The Falling Whale : injecter latence et pannes, observer la réaction de Fault Tolerance et garder l’expérience sous contrôle.',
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
      en: 'Generating printable tickets and invoices from a Quarkus service, with reusable templates and a clear separation between data and layout.',
      fr: 'Générer des tickets et factures imprimables depuis un service Quarkus, avec des modèles réutilisables et une séparation nette entre données et mise en page.',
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
      en: 'When a message keeps failing, retrying forever is not resilience. A practical look at retries, dead-letter queues and the decisions behind them.',
      fr: 'Quand un message échoue encore et encore, réessayer sans fin n’est pas de la résilience. Retour pratique sur les retries, les dead-letter queues et les décisions qu’ils imposent.',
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
      en: 'Why I built a chaos engineering extension for Quarkus, what it injects, and the safety boundary that matters most: development mode only, never production.',
      fr: 'Pourquoi j’ai créé une extension de chaos engineering pour Quarkus, ce qu’elle injecte et la frontière de sécurité qui compte le plus : le mode développement uniquement, jamais la production.',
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
      en: 'Beyond annotations: timeouts, fallbacks, observability and incident response assembled into a practical operational resilience manual.',
      fr: 'Au-delà des annotations : timeouts, replis, observabilité et gestion d’incident réunis dans un manuel pratique de résilience opérationnelle.',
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
      en: 'What Darwin’s mechanism of selection can — and cannot — tell us about the way models are trained, selected and retired.',
      fr: 'Ce que le mécanisme de sélection de Darwin peut — et ne peut pas — nous dire sur la manière dont les modèles sont entraînés, sélectionnés et retirés.',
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
      en: 'A personal experiment with AI as a research assistant: transcribing, cross-checking and challenging family history without delegating the judgement.',
      fr: 'Une expérience personnelle de l’IA comme assistante de recherche : transcrire, recouper et questionner l’histoire familiale sans déléguer le jugement.',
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
      en: 'A plain-language definition of the product development lifecycle, from discovery to retirement, and why the boundaries between stages matter.',
      fr: 'Une définition claire du cycle de vie de développement produit, de la découverte à la fin de vie, et pourquoi les frontières entre les étapes comptent.',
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
      en: 'What happens when a language model stops answering like a manual and starts writing like a reader: style, ambiguity and the limits of literary evaluation.',
      fr: 'Que se passe-t-il quand un modèle de langage cesse de répondre comme un manuel et se met à écrire comme un lecteur : style, ambiguïté et limites de l’évaluation littéraire.',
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
    summary: { en: entry.excerpt, fr: entry.excerpt },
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
