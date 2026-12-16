export type RepoStats = { description?: string; language?: string; stars?: number; forks?: number };

// Build-time repo stats. Any failure (offline, rate limit, 404) yields {} so the build never breaks.
export async function repoStats(name: string): Promise<RepoStats> {
  try {
    const res = await fetch(`https://api.github.com/repos/thinterberger/${name}`, {
      headers: { accept: "application/vnd.github+json" },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return {};
    const r = await res.json();
    return {
      description: r.description ?? undefined,
      language: r.language ?? undefined,
      stars: r.stargazers_count,
      forks: r.forks_count,
    };
  } catch {
    return {};
  }
}
