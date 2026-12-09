import data from "@/data/contributions.json";

// Static snapshot, regenerate with scripts/update-contributions.sh
export function ContributionGraph() {
  const days = data.days as [string, number][];
  const max = Math.max(...days.map((d) => d[1]), 1);
  const level = (n: number) => (n === 0 ? 0 : Math.min(4, Math.ceil((n / max) * 4)));

  // Pad so the first column starts on Sunday
  const firstDow = new Date(days[0][0] + "T00:00:00Z").getUTCDay();
  const cells: ([string, number] | null)[] = [...Array(firstDow).fill(null), ...days];
  const weeks: ([string, number] | null)[][] = [];
  for (let i = 0; i < cells.length; i += 7) weeks.push(cells.slice(i, i + 7));

  const months: { label: string; col: number }[] = [];
  weeks.forEach((w, i) => {
    const d = w.find(Boolean);
    if (!d) return;
    const m = new Date(d[0] + "T00:00:00Z").toLocaleString("en", { month: "short", timeZone: "UTC" });
    if (months.length === 0 || months[months.length - 1].label !== m) months.push({ label: m, col: i });
  });

  return (
    <figure className="rounded-xl border bg-card p-5" data-card>
      <figcaption className="mb-4 flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-display text-lg font-semibold">
          {data.total} contributions <span className="text-sm font-normal text-muted-foreground">in the last year</span>
        </span>
        <span className="font-mono text-xs text-muted-foreground">
          {[`${data.prs} PRs`, `${data.commits} commits`, data.reviews > 0 && `${data.reviews} reviews`].filter(Boolean).join(" · ")}
        </span>
      </figcaption>
      <div className="overflow-x-auto pb-1">
        <div className="relative w-max">
          <div className="relative mb-1 h-4 text-[10px] text-muted-foreground" style={{ width: weeks.length * 14 }}>
            {months.map((m) => (
              <span key={m.label + m.col} className="absolute" style={{ left: m.col * 14 }}>
                {m.label}
              </span>
            ))}
          </div>
          <div className="flex gap-[3px]" role="img" aria-label={`GitHub contribution calendar: ${data.total} contributions in the last year`}>
            {weeks.map((w, i) => (
              <div key={i} className="flex flex-col gap-[3px]">
                {w.map((d, j) =>
                  d ? (
                    <span
                      key={j}
                      title={`${d[1]} contribution${d[1] === 1 ? "" : "s"} on ${d[0]}`}
                      className="size-[11px] rounded-[2px] transition-transform hover:scale-150"
                      style={{
                        background:
                          level(d[1]) === 0
                            ? "hsl(var(--muted))"
                            : `hsl(var(--brand) / ${[0, 0.28, 0.5, 0.75, 1][level(d[1])]})`,
                      }}
                    />
                  ) : (
                    <span key={j} className="size-[11px]" />
                  ),
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-3 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
        Less
        {[0, 1, 2, 3, 4].map((l) => (
          <span
            key={l}
            className="size-[10px] rounded-[2px]"
            style={{ background: l === 0 ? "hsl(var(--muted))" : `hsl(var(--brand) / ${[0, 0.28, 0.5, 0.75, 1][l]})` }}
          />
        ))}
        More
      </div>
    </figure>
  );
}
