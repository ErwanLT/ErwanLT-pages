#!/usr/bin/env node
/**
 * Reads the Obsidian vault and writes src/data/vault-articles.json: every note
 * whose front matter says `status: Published` and that points to sfeir.dev.
 *
 * The vault lives on the author's machine, not in CI, so this runs locally:
 *   npm run sync:articles               # default vault path
 *   VAULT_PATH=/path/to/vault npm run sync:articles
 *
 * Only metadata and a short excerpt are kept; article bodies are never copied.
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { join, relative, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const VAULT = process.env.VAULT_PATH ?? join(homedir(), 'Documents', 'Obsidian Vault');
const OUT = fileURLToPath(new URL('../src/data/vault-articles.json', import.meta.url));
const EN_TRANSLATIONS = fileURLToPath(new URL('../src/data/excerpts-en.json', import.meta.url));
const EXCERPT_MAX = 220;

/** Excerpts are shown as one line of plain text: drop stray HTML and literal `\n`. */
function plainText(value) {
  return value
    .replace(/\\n/g, ' ')
    .replace(/<\/?(?:a|b|i|p|br|em|hr|li|ol|ul|h[1-6]|div|img|code|span|strong|blockquote|figure|figcaption)\b[^<>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

async function* markdownFiles(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.')) continue;
    const path = join(dir, entry.name);
    if (entry.isDirectory()) yield* markdownFiles(path);
    else if (entry.name.endsWith('.md')) yield path;
  }
}

/** Minimal YAML front matter: `key: value` and `key:` followed by `  - item` lists. */
function parseFrontMatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return null;
  const data = {};
  let listKey = null;
  for (const line of match[1].split('\n')) {
    const item = line.match(/^\s+-\s+(.*)$/);
    if (item && listKey) {
      data[listKey].push(unquote(item[1]));
      continue;
    }
    const pair = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (!pair) continue;
    const [, key, raw] = pair;
    if (raw === '') {
      data[key] = [];
      listKey = key;
    } else {
      listKey = null;
      data[key] = raw.startsWith('[') ? raw.slice(1, -1).split(',').map((v) => unquote(v.trim())).filter(Boolean) : unquote(raw);
    }
  }
  return { data, body: match[2] };
}

const unquote = (value) => value.replace(/^["']|["']$/g, '').trim();

/** First real paragraph of the body, as plain text. */
function excerpt(body) {
  for (const block of body.split(/\n\s*\n/)) {
    const text = block.trim();
    if (!text || /^(#|!|\[!\[|>|```|\||<|---|- |\* |\d+\. )/.test(text)) continue;
    const plain = text
      .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
      .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
      .replace(/\[\[([^\]|]+)(\|([^\]]+))?\]\]/g, (_, target, __, label) => label ?? target)
      .replace(/[*_`~]+/g, '')
      .replace(/\s+/g, ' ')
      .trim();
    if (plain.length < 60) continue;
    if (plain.length <= EXCERPT_MAX) return plain;
    return `${plain.slice(0, EXCERPT_MAX).replace(/[\s,;:.]+\S*$/, '')}…`;
  }
  return '';
}

/** Vault folder and tags → site category ids (see src/data/articles.ts). */
function categoriesFor(folder, tags) {
  const lower = tags.map((tag) => tag.toLowerCase());
  const has = (...names) => names.some((name) => lower.includes(name));
  const set = new Set();
  if (folder.startsWith('Back/Java/Quarkus') || has('quarkus')) set.add('quarkus-open-source');
  if (folder.startsWith('Back/Java/Design Patterns') || has('design-pattern', 'architecture', 'rest', 'api')) set.add('architecture-design');
  if (folder.startsWith('Back/Java/tests') || has('resilience', 'chaos', 'chaos-engineering', 'test', 'gatling')) set.add('resilience-testing');
  if (folder.startsWith('IA') || folder.includes('/IA') || has('ia', 'llm')) set.add('ai-emerging');
  if (/^(Histoires|Portrait|Bugs)/.test(folder) || has('il-etait-une-fois', 'story', 'success-story')) set.add('computing-history');
  if (folder.startsWith('Product') || has('product')) set.add('product-practice');
  if (folder.startsWith('Définition') || has('késaco', 'définition')) set.add('definitions');
  if (folder.startsWith('Conférences') || has('conference')) set.add('events');
  if (folder.startsWith('Back') || folder.startsWith('Cloud')) set.add('java-backend');
  return [...set];
}

const articles = [];
let skipped = 0;
const missingCover = [];
for await (const file of markdownFiles(VAULT)) {
  const parsed = parseFrontMatter(await readFile(file, 'utf8'));
  if (!parsed || !/^published$/i.test(parsed.data.status ?? '')) continue;
  const { data, body } = parsed;
  const url = data.source_url || (data.sfeir_slug ? `https://www.sfeir.dev/${data.sfeir_slug}/` : '');
  // Title: front matter, else the note's first H1.
  const title = data.title || body.match(/^#\s+(.+)$/m)?.[1]?.trim();
  if (!url.includes('sfeir.dev') || !title || !data.published_at) {
    skipped += 1;
    continue;
  }
  const folder = relative(VAULT, file).split(sep).slice(0, -1).join('/');
  const tags = Array.isArray(data.tags) ? data.tags : [];
  const coverImage = data.banner || undefined;
  // `sfeir_slug` can be an empty list or a single-element list in the vault.
  const rawSlug = Array.isArray(data.sfeir_slug) ? data.sfeir_slug[0] : data.sfeir_slug;
  const slug = rawSlug || url.replace(/\/$/, '').split('/').pop();
  if (!coverImage) missingCover.push(slug);
  articles.push({
    slug,
    title,
    url,
    publishedAt: String(data.published_at).slice(0, 10),
    coverImage,
    tags: tags.map((tag) => tag.replace(/-/g, ' ')),
    categories: categoriesFor(folder, tags),
    excerpt: plainText(data.excerpt || excerpt(body)),
  });
}

articles.sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.title.localeCompare(b.title));
await writeFile(OUT, `${JSON.stringify(articles, null, 2)}\n`);
console.log(`${articles.length} published articles written to ${relative(process.cwd(), OUT)} (${skipped} skipped: no sfeir.dev URL, title or date).`);
if (missingCover.length > 0) {
  console.warn(`Warning: ${missingCover.length} article(s) without cover image (banner):`);
  for (const slug of missingCover) console.warn(` - ${slug}`);
}

// English summaries live in src/data/excerpts-en.json. They are hand-maintained,
// so flag entries that need work after a vault update. Curated articles carry
// their bilingual summary in articles.ts, so they are skipped here.
try {
  const articlesSource = await readFile(fileURLToPath(new URL('../src/data/articles.ts', import.meta.url)), 'utf8');
  const curated = new Set(
    [...articlesSource.matchAll(/url: '([^']+)'/g)].map((match) =>
      match[1].replace(/\/$/, '').split('/').pop().toLowerCase(),
    ),
  );
  const translations = JSON.parse(await readFile(EN_TRANSLATIONS, 'utf8'));
  const missing = [];
  const stale = [];
  for (const article of articles) {
    const urlSlug = article.url.replace(/\/$/, '').split('/').pop().toLowerCase();
    if (curated.has(article.slug.toLowerCase()) || curated.has(urlSlug)) continue;
    const entry = translations[article.slug];
    if (!entry?.en) missing.push(article.slug);
    else if (entry.fr !== article.excerpt) stale.push(article.slug);
  }
  if (missing.length > 0 || stale.length > 0) {
    console.warn(`${missing.length} excerpt(s) without English summary, ${stale.length} with an outdated one:`);
    for (const slug of missing) console.warn(` - missing: ${slug}`);
    for (const slug of stale) console.warn(` - stale:   ${slug}`);
  }
} catch (error) {
  if (error.code !== 'ENOENT') throw error;
}
