# Erwan Le Tutour — personal website

A bilingual personal website built with [Astro](https://astro.build/), TypeScript and static HTML. English is the default language; French lives under `/fr/`.

Live site (once GitHub Pages is switched to GitHub Actions): **https://erwanlt.github.io/ErwanLT-pages/**

## What is here

- **Home** — introduction, featured project, selected writing, speaking topics and contact.
- **About** — role, focus, working principles, expertise and links.
- **Career** — professional timeline (Infotel, then SFEIR, with clients and highlights), education and certifications, from `src/data/career.ts`, plus a downloadable CV in French and English (`/cv/erwan-le-tutour-cv-fr.pdf`, `/cv/erwan-le-tutour-cv-en.pdf`) drawn with pdfkit at build time from the same data (`src/data/cv.ts`), so updating `career.ts` updates both.
- **Now** — a dated now page (nownownow.com convention) from `src/data/now.ts`, with the current mission, the latest Goblin release and the latest articles filled in at build time. The home page's “Now” card reads the same entries. Update `nowUpdatedAt` with each change; after 90 days the page warns that it may be stale.
- **Projects** — Quarkus Goblin, The Falling Whale and Java Benchmark, each with a dedicated page.
- **Writing** — the full catalogue of published articles (every sfeir.dev article plus the Medium versions) with canonical links, platform and language labels, client-side search, filters by category and platform, a “show more” button, and an RSS feed per language (latest 40 entries).
- **Speaking** — talks already given (with the events and recordings) and talks proposed to organisers, plus the speaker bio and downloadable speaker kits (`/speaker-kit-fr.pdf`, `/speaker-kit-en.pdf`), drawn with pdfkit at build time from `talks.ts`, `projects.ts` and `profiles.ts` (`src/data/speaker-kit.ts`): a new event or talk updates the kits too.
- **Contact** — LinkedIn and GitHub, without a form, newsletter, analytics or tracking.

The site is fully static. There is no backend, database, comment system, newsletter or third-party analytics, and no third-party request at runtime: fonts are self-hosted.

## Stack

- Astro 7 (static output)
- TypeScript (strict)
- `@astrojs/sitemap` and `@astrojs/rss`
- Self-hosted fonts via Fontsource (Space Grotesk, Source Serif 4)
- Social cards rendered at build time with `satori` + `sharp`
- Plain CSS with a light/dark theme and system/`localStorage` preference
- GitHub Actions + GitHub Pages

## Commands

```bash
npm install       # install dependencies
npm run dev       # local dev server
npm run build     # production build to dist/
npm run preview   # preview the production build
npm run check     # Astro + TypeScript diagnostics
npm run sync:articles  # refresh the article list from the Obsidian vault (local only)
```

Node 22 or newer is required.

## Project structure

```text
src/
  components/       # shared UI, layout pieces and page bodies
    pages/          # one component per page, shared by EN and FR routes
  data/             # typed content: articles, projects, talks, profiles, i18n strings
  layouts/          # BaseLayout
  pages/            # EN/FR route files, project dynamic routes, 404, root redirect
  styles/           # global.css
public/             # favicon, social image, robots.txt
.github/workflows/  # Pages deployment
docs/               # legacy Jekyll site, kept untouched
```

### Routes

| Page      | English              | French                |
| --------- | -------------------- | --------------------- |
| Home      | `/en/`               | `/fr/`                |
| About     | `/en/about/`         | `/fr/a-propos/`       |
| Career    | `/en/career/`        | `/fr/parcours/`       |
| Now       | `/en/now/`           | `/fr/now/`            |
| Projects  | `/en/projects/`      | `/fr/projets/`        |
| Project   | `/en/projects/:slug/`| `/fr/projets/:slug/`  |
| Writing   | `/en/writing/`       | `/fr/articles/`       |
| Speaking  | `/en/speaking/`      | `/fr/conferences/`    |
| Contact   | `/en/contact/`       | `/fr/contact/`        |

The site root `/` redirects to `/en/`. The French navigation and metadata are localized.

## Editing content

All content is typed and lives in `src/data/`:

- `articles.ts` — writing catalogue, built from two sources:
  - hand-written entries (`curatedArticles`): canonical URL, original title, language, platform, date, categories, tags and EN/FR summaries. Use them for Medium articles and for anything featured on the home page or linked from a project;
  - `vault-articles.json`, generated from the Obsidian vault (see below). A hand-written entry wins over a vault entry with the same URL.

  Never rehost an article; keep linking to the publication.

### Syncing articles from the Obsidian vault

Every sfeir.dev article lives as a note in the Obsidian vault. The vault is not in this repository nor in CI, so the sync runs locally and its output is committed:

```bash
npm run sync:articles
```

It reads `~/Documents/Obsidian Vault` (override with `VAULT_PATH=/path/to/vault`) and keeps only notes whose front matter has `status: Published` and a sfeir.dev URL (`source_url`, or `sfeir_slug`). Drafts are ignored. From each note it keeps the title, URL, `published_at`, `banner`, tags, a category guessed from the folder and tags, and an excerpt (`excerpt`, or the first paragraph cut to 220 characters); the article body is never copied. Run it after publishing, check the diff of `src/data/vault-articles.json`, then commit.
- `projects.ts` — project pages, technologies, sections, links and related articles.
- `talks.ts` — speaking topics, also used by the speaker kits (abstract, audience, languages, events with dates, recordings, links). Only add `accepted` or `delivered` talks when an event, date and (ideally) slides or a recording are confirmed.
- `profiles.ts` — public profile links.
- `i18n.ts` — routes, UI strings and date formatting.
- `types.ts` — shared content types.

When adding a page, add both an English and a French route under `src/pages/`, pass the matching `path` and `alternatePath` to `BaseLayout`, and add the route to `src/data/i18n.ts` if it belongs in the navigation.

## Deployment

`.github/workflows/deploy.yml` builds the site on every push to `main`, runs `npm run check`, uploads `dist/` and deploys it with GitHub Pages. The build reads the latest Quarkus Goblin release from the GitHub API (`src/data/github.ts`), authenticated with the workflow's `GITHUB_TOKEN`; if the API is unreachable the facts are simply omitted.

For the workflow to publish, the repository must use **GitHub Actions** as its Pages source:

1. Open **Settings → Pages**.
2. Under **Build and deployment → Source**, choose **GitHub Actions**.
3. Push to `main` or run the workflow manually.

### Weekly link check

`.github/workflows/links.yml` runs every Monday (and on demand from the Actions tab). It builds the site and checks every link with [lychee](https://lychee.cli.rs/), configured in `lychee.toml`: internal pages, sfeir.dev articles, legacy redirects, images. Links to the site itself are checked against the build, not the live site. When something is broken, the workflow opens an issue labelled `broken-links`, or updates the one already open. LinkedIn and Medium refuse automated requests, so they are skipped.

To run it locally (with `lychee` installed, after `npm run build`):

```bash
rm -rf .linkcheck && mkdir .linkcheck && cp -R dist .linkcheck/ErwanLT-pages && lychee --config lychee.toml --root-dir "$PWD/.linkcheck" --remap "https://erwanlt.github.io/ErwanLT-pages file://$PWD/.linkcheck/ErwanLT-pages" '.linkcheck/ErwanLT-pages/**/*.html'
```

The previous Jekyll site remains in `docs/` as historical content. The new site is built from the repository root and outputs to `dist/`.

### Base path and custom domain

The project site is served from `/ErwanLT-pages`, configured in `astro.config.mjs` (`base`) and mirrored in `src/consts.ts`. If the site moves to a custom domain or a user/organization Pages repository:

1. Update `site` and remove (or change) `base` in `astro.config.mjs`.
2. Update `SITE.url` and `SITE.base` in `src/consts.ts`.
3. Update the sitemap URL in `public/robots.txt`.

## Accessibility and SEO

- Semantic landmarks, skip link, visible focus styles, labelled navigation and external links.
- Responsive layout from small phones to wide screens.
- Unique titles, descriptions and canonical URLs.
- `hreflang` alternates and `x-default`, Open Graph and Twitter metadata.
- Generated sitemap and `robots.txt`.
- RSS feeds at `/en/rss.xml` and `/fr/rss.xml`, advertised in every page head.
- A generated Open Graph image for each section and project page (`src/data/og.ts`, `src/pages/og/`); home pages use the hand-made `public/og-image.png`.
- Structured data: `Person` and `WebSite` on the home page, `SoftwareSourceCode` on project pages.
- `prefers-reduced-motion` respected; print styles included.

## Legacy content

`docs/` contains the previous Jekyll site and articles. It is intentionally preserved; `Gemfile` and `Dockerfile` only exist to preview it locally. Its URLs (the `permalink` of each page) still resolve: `src/data/legacy-redirects.json`, loaded by `astro.config.mjs`, maps each of the 174 former URLs to the article on sfeir.dev (with `?ref=erwanlt.github.io`), or to the French writing catalogue for tag pages and articles with no published equivalent. GitHub Pages cannot send HTTP 301s, so Astro emits small `noindex` pages with a meta refresh and a canonical link; they are left out of the sitemap.
