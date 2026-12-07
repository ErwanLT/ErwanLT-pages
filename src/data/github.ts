/**
 * Repository facts fetched once at build time from the public GitHub API.
 * Any failure (offline build, rate limit) returns null so the page still builds.
 * In CI, GITHUB_TOKEN raises the rate limit.
 */
export interface RepoStats {
  stars: number;
  latestRelease: string | null;
  releasedAt: string | null;
}

const cache = new Map<string, Promise<RepoStats | null>>();

async function getJson(url: string): Promise<any | null> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;
  try {
    const response = await fetch(url, { headers, signal: AbortSignal.timeout(5000) });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}

async function load(slug: string): Promise<RepoStats | null> {
  const [repo, release] = await Promise.all([
    getJson(`https://api.github.com/repos/${slug}`),
    getJson(`https://api.github.com/repos/${slug}/releases/latest`),
  ]);
  if (!repo) return null;
  return {
    stars: repo.stargazers_count ?? 0,
    latestRelease: release?.tag_name ?? null,
    releasedAt: release?.published_at?.slice(0, 10) ?? null,
  };
}

/** Accepts a full GitHub URL or an `owner/name` slug. */
export function repoStats(repository: string): Promise<RepoStats | null> {
  const slug = repository.replace(/^https:\/\/github\.com\//, '').replace(/\/$/, '').toLowerCase();
  if (!cache.has(slug)) cache.set(slug, load(slug));
  return cache.get(slug)!;
}

/** Below this, a star count reads as a weakness rather than proof. */
export const STAR_DISPLAY_THRESHOLD = 25;
