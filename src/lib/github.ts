export type RepoMeta = { stars: number; language: string | null; pushedAt: string };

// Runs at build time (static export). Fails soft: offline or rate-limited builds just hide the stats.
export async function getRepoMeta(ownerRepo: string): Promise<RepoMeta | null> {
  // In development, let the existing client-side star refresh handle GitHub.
  // Neither a first visit nor a return from Labs should wait on external APIs.
  if (process.env.NODE_ENV === "development") return null;
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${ownerRepo}`, { headers, signal: AbortSignal.timeout(4000) });
    if (!res.ok) return null;
    const j = await res.json();
    return { stars: j.stargazers_count ?? 0, language: j.language ?? null, pushedAt: j.pushed_at };
  } catch {
    return null;
  }
}
