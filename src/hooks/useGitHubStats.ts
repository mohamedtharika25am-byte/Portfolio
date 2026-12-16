import { useEffect, useState } from 'react';

export interface GitHubRepoSummary {
  id: number;
  name: string;
  description: string | null;
  htmlUrl: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
}

export interface GitHubStatsState {
  publicRepos: number | null;
  followers: number | null;
  totalStars: number | null;
  recentRepos: GitHubRepoSummary[];
  loading: boolean;
  isLive: boolean;
  lastUpdated: string | null;
}

interface CachedGitHubPayload {
  timestamp: number;
  publicRepos: number;
  followers: number;
  totalStars: number;
  recentRepos: GitHubRepoSummary[];
}

const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

export function useGitHubStats(username: string): GitHubStatsState {
  const [state, setState] = useState<GitHubStatsState>({
    publicRepos: null,
    followers: null,
    totalStars: null,
    recentRepos: [],
    loading: true,
    isLive: false,
    lastUpdated: null,
  });

  useEffect(() => {
    if (!username) return;
    let active = true;
    const controller = new AbortController();
    const cacheKey = `portfolio-gh-stats-${username}`;

    try {
      const raw = window.localStorage.getItem(cacheKey);
      if (raw) {
        const cached = JSON.parse(raw) as CachedGitHubPayload;
        if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
          setState({
            publicRepos: cached.publicRepos,
            followers: cached.followers,
            totalStars: cached.totalStars,
            recentRepos: cached.recentRepos,
            loading: false,
            isLive: true,
            lastUpdated: new Date(cached.timestamp).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            }),
          });
          return;
        }
      }
    } catch {
      // Ignore storage errors
    }

    async function fetchStats() {
      try {
        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }),
          fetch(
            `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=10`,
            {
              signal: controller.signal,
              headers: { Accept: 'application/vnd.github+json' },
            },
          ),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const userJson = (await userRes.json()) as {
          public_repos?: number;
          followers?: number;
        };
        const reposJson = (await reposRes.json()) as Array<{
          id: number;
          name: string;
          description: string | null;
          html_url: string;
          language: string | null;
          stargazers_count: number;
          forks_count: number;
          updated_at: string;
          fork: boolean;
        }>;

        if (!active) return;

        const nonForks = reposJson.filter((r) => !r.fork);
        const totalStars = reposJson.reduce((acc, r) => acc + (r.stargazers_count || 0), 0);
        const recentRepos: GitHubRepoSummary[] = (nonForks.length > 0 ? nonForks : reposJson)
          .slice(0, 3)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            htmlUrl: r.html_url,
            language: r.language,
            stars: r.stargazers_count,
            forks: r.forks_count,
            updatedAt: r.updated_at,
          }));

        const payload: CachedGitHubPayload = {
          timestamp: Date.now(),
          publicRepos: userJson.public_repos ?? reposJson.length,
          followers: userJson.followers ?? 0,
          totalStars,
          recentRepos,
        };

        try {
          window.localStorage.setItem(cacheKey, JSON.stringify(payload));
        } catch {
          // Ignore storage quota errors
        }

        setState({
          publicRepos: payload.publicRepos,
          followers: payload.followers,
          totalStars: payload.totalStars,
          recentRepos: payload.recentRepos,
          loading: false,
          isLive: true,
          lastUpdated: new Date(payload.timestamp).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          }),
        });
      } catch {
        if (!active) return;
        setState((prev) => ({
          ...prev,
          loading: false,
          isLive: false,
        }));
      }
    }

    fetchStats();
    return () => {
      active = false;
      controller.abort();
    };
  }, [username]);

  return state;
}
