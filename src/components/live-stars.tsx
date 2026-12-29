"use client";

import { useRepoStars } from "@/lib/live-stars";

/** "★ 1,234", refreshed from GitHub in the browser. Renders nothing if there is no count. */
export function LiveStars({
  repo,
  initial,
  className,
  plain = false,
}: {
  repo: string;
  initial?: number;
  className?: string;
  plain?: boolean;
}) {
  const stars = useRepoStars(repo, initial);
  if (stars == null) return null;
  if (plain)
    return (
      <span>
        {" "}
        · {stars.toLocaleString("en-US")} {stars === 1 ? "star" : "stars"}
      </span>
    );
  return (
    <span className={className} title="GitHub stars">
      ★ {stars.toLocaleString()}
    </span>
  );
}
