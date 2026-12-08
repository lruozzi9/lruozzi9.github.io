import { profile } from '../data/profile';

export type RepoContribution = {
  repo: string;
  url: string;
  prs: { title: string; url: string }[];
};

export type OpenSourceStats = {
  externalMerged: number;
  syliusCoreMerged: number;
  repos: RepoContribution[];
};

type SearchItem = {
  title: string;
  html_url: string;
  repository_url: string;
};

const FALLBACK: OpenSourceStats = {
  externalMerged: 40,
  syliusCoreMerged: 10,
  repos: [],
};

async function searchMergedPrs(query: string): Promise<SearchItem[]> {
  const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
  if (import.meta.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${import.meta.env.GITHUB_TOKEN}`;
  }
  const url = `https://api.github.com/search/issues?per_page=100&q=${encodeURIComponent(query)}`;
  const response = await fetch(url, { headers });
  if (!response.ok) {
    throw new Error(`GitHub search failed: ${response.status}`);
  }
  const data = (await response.json()) as { items: SearchItem[] };
  return data.items;
}

let cached: Promise<OpenSourceStats> | undefined;

export function getOpenSourceStats(): Promise<OpenSourceStats> {
  cached ??= load();
  return cached;
}

async function load(): Promise<OpenSourceStats> {
  try {
    const items = await searchMergedPrs(
      `author:${profile.github} type:pr is:merged -org:webgriffe -user:${profile.github}`,
    );
    const byRepo = new Map<string, RepoContribution>();
    for (const item of items) {
      const repo = item.repository_url.replace('https://api.github.com/repos/', '');
      const entry = byRepo.get(repo) ?? { repo, url: `https://github.com/${repo}`, prs: [] };
      entry.prs.push({ title: item.title, url: item.html_url });
      byRepo.set(repo, entry);
    }
    const repos = [...byRepo.values()].sort((a, b) => b.prs.length - a.prs.length);
    return {
      externalMerged: items.length,
      syliusCoreMerged: byRepo.get('Sylius/Sylius')?.prs.length ?? 0,
      repos,
    };
  } catch (error) {
    console.warn(`[github] using fallback stats: ${(error as Error).message}`);
    return FALLBACK;
  }
}
