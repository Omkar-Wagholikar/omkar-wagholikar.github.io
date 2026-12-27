import { openSource, PROJECT_REPOS } from "@/data/extras";
import { useEffect, useState } from "react";

/**
 * Fresh GitHub star counts, fetched in the visitor's browser so they stay current between deploys.
 * One search request covers every repo on the page, and the answer is cached for a few hours, which keeps
 * well inside GitHub's anonymous limit. If anything fails, the numbers baked in at build time stay.
 */
const KEY = "gh-stars-v1";
const TTL = 6 * 60 * 60 * 1000;
const REPOS = Array.from(new Set([...Object.values(PROJECT_REPOS), ...openSource.map((r) => r.repo)]));

type Counts = Record<string, number>; // lower-cased "owner/name" -> stars

let pending: Promise<Counts> | null = null;

function loadStars(): Promise<Counts> {
  if (pending) return pending; // every star on the page shares one request
  pending = (async () => {
    try {
      const cached = JSON.parse(localStorage.getItem(KEY) ?? "null");
      if (cached && Date.now() - cached.t < TTL) return cached.d as Counts;
    } catch {}
    try {
      const q = REPOS.map((r) => `repo:${r}`).join(" ");
      const res = await fetch(`https://api.github.com/search/repositories?per_page=100&q=${encodeURIComponent(q)}`, {
        headers: { Accept: "application/vnd.github+json" },
      });
      if (!res.ok) return {};
      const j = await res.json();
      const d: Counts = Object.fromEntries(
        (j.items ?? []).map((i: { full_name: string; stargazers_count: number }) => [i.full_name.toLowerCase(), i.stargazers_count]),
      );
      if (Object.keys(d).length) {
        try {
          localStorage.setItem(KEY, JSON.stringify({ t: Date.now(), d }));
        } catch {}
      }
      return d;
    } catch {
      return {};
    }
  })();
  return pending;
}

/** The live star count for a repo, starting from the build-time number. */
export function useRepoStars(repo: string | undefined, initial?: number) {
  const [stars, setStars] = useState(initial);
  useEffect(() => {
    if (!repo) return;
    let live = true;
    loadStars().then((d) => {
      const v = d[repo.toLowerCase()];
      if (live && v !== undefined) setStars(v);
    });
    return () => {
      live = false;
    };
  }, [repo]);
  return stars;
}
