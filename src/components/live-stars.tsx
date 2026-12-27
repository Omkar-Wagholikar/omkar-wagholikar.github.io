"use client";

import { useRepoStars } from "@/lib/live-stars";

/** "★ 1,234", refreshed from GitHub in the browser. Renders nothing if there is no count. */
export function LiveStars({ repo, initial, className }: { repo: string; initial?: number; className?: string }) {
  const stars = useRepoStars(repo, initial);
  if (stars == null) return null;
  return (
    <span className={className} title="GitHub stars">
      ★ {stars.toLocaleString()}
    </span>
  );
}
