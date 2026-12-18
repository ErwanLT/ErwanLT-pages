export type Lang = 'en' | 'fr';

export type Localized<T = string> = Record<Lang, T>;

export interface Category {
  id: string;
  label: Localized;
}

export interface Article {
  id: string;
  title: string;
  url: string;
  platform: string;
  platformKey: 'sfeir' | 'medium';
  language: Lang;
  publishedAt: string;
  categories: string[];
  tags: string[];
  summary: Localized;
  englishUrl?: string | null;
  featured?: boolean;
  coverImage?: string;
}

export interface ProjectSection {
  title: Localized;
  paragraphs: Localized<string[]>;
  bullets?: Localized<string[]>;
}

export interface ProjectLink {
  label: Localized;
  url: string;
  external?: boolean;
}

/** A presentation video, embedded on the project page (YouTube). */
export interface ProjectVideo {
  lang: Lang;
  youtubeId: string;
  title: string;
}

/** A screenshot or animation of the project, served from public/. */
export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  alt: Localized;
  caption: Localized;
}

/** Third-party coverage of a project: “they talk about it”. */
export interface ProjectMention {
  title: string;
  url: string;
  author: string;
  authorRole: Localized;
  publication: string;
  publishedAt: string;
  language: Lang;
  summary: Localized;
}

/** A small headline number shown on the project page. */
export interface ProjectStat {
  value: string;
  label: Localized;
}

/** One row in a benchmark results table. */
export interface ProjectBenchmarkRow {
  framework: string;
  startup: string;
  response: string;
  p95: string;
  artifact: string;
  best?: Array<'startup' | 'response' | 'p95' | 'artifact'>;
}

/** A compact benchmark table (values are the source of truth in data). */
export interface ProjectBenchmark {
  caption: Localized;
  rows: ProjectBenchmarkRow[];
  /** Display date for the measurement (e.g. "2026-06"). */
  measuredAt: string;
  /** What the numbers are (conditions, statistic), shown under the table. */
  note: Localized;
  /** Where the code and raw results of this round live. */
  sourceUrl: string;
  /** Article describing this round, if published. */
  articleUrl?: string;
}

/** One node in a repository/domain map. */
export interface ProjectRepoNode {
  name: string;
  url: string;
  count?: string;
  description: Localized;
  detached?: boolean;
}

/** A compact map of a repository's structure. */
export interface ProjectRepoMap {
  root: string;
  nodes: ProjectRepoNode[];
  legend: Localized;
}

export interface Project {
  slug: string;
  name: string;
  order: number;
  featured: boolean;
  role: Localized;
  status: Localized;
  summary: Localized;
  description: Localized;
  repository: string;
  documentation?: string;
  /** Where a newcomer starts: drives the “Try it” buttons. */
  quickStart?: string;
  legacyRepository?: string;
  videos?: ProjectVideo[];
  /** Thumbnail for the projects list; decorative, so no alt text. */
  cover?: { src: string; width: number; height: number };
  /** The first image is shown large; the others as a grid. */
  gallery?: ProjectImage[];
  mentions?: ProjectMention[];
  /** Headline numbers shown above the project overview. */
  stats?: ProjectStat[];
  /** Benchmark results table (e.g. Java Benchmark). */
  benchmarks?: ProjectBenchmark[];
  /** Repository/domain map (e.g. The Falling Whale). */
  repoMap?: ProjectRepoMap;
  technologies: string[];
  sections: ProjectSection[];
  links: ProjectLink[];
  relatedArticles: string[];
}

export interface TalkLink {
  label: Localized;
  url: string;
}

export interface TalkReference {
  label: string;
  url?: string;
  /** ISO date (YYYY-MM-DD) of the appearance. */
  date?: string;
  /** Photo from this appearance, served from public/. */
  photo?: string;
}

/** One entry of a talk outline; children are nested sub-points. */
export interface TalkOutlineItem {
  label: string;
  children?: TalkOutlineItem[];
}

export interface Talk {
  /** Also the URL slug of the talk page. */
  id: string;
  title: Localized;
  abstract: Localized;
  /** What the audience leaves with (from the talk's README in ErwanLT/talks). */
  objective?: Localized;
  outline?: Localized<TalkOutlineItem[]>;
  /** The talk's folder in the ErwanLT/talks repository. */
  source?: string;
  /** Article ids from articles.ts. */
  relatedArticles?: string[];
  topics: string[];
  languages: Localized<string[]>;
  status: 'proposed' | 'accepted' | 'delivered';
  /** Highlighted on the home page as the current talk. */
  featured?: boolean;
  /** Who the talk is for (shown in the speaker kit). */
  audience?: Localized;
  duration?: string;
  links?: TalkLink[];
  references?: TalkReference[];
  slidesUrl?: string | null;
  recordingUrl?: string | null;
  event?: string | null;
}

export interface Profile {
  name: string;
  url: string;
  handle: string;
  description: Localized;
  icon: 'github' | 'linkedin' | 'youtube' | 'medium' | 'sfeir';
}
