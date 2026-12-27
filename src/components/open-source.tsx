import { BulletNode } from "@/components/bullets";
import { LiveStars } from "@/components/live-stars";
import BlurFade from "@/components/magicui/blur-fade";
import { openSource, type PR } from "@/data/extras";
import { cn } from "@/lib/utils";

const STATE: Record<PR["state"], string> = {
  merged: "bg-purple-500/15 text-purple-700 dark:text-purple-300",
  open: "bg-green-500/15 text-green-700 dark:text-green-300",
  closed: "bg-muted text-muted-foreground",
};

export function OpenSource({ stars }: { stars: Record<string, number | undefined> }) {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {openSource.map((r, i) => (
        <BlurFade key={r.repo} inView delay={i * 0.05}>
          <article className="flex h-full flex-col rounded-xl border bg-card p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg" data-card>
            <div className="flex items-start justify-between gap-3">
              <h3 className="font-mono text-sm font-semibold">
                <a href={`https://github.com/${r.repo}`} className="hover:underline" target="_blank" rel="noreferrer">
                  {r.repo}
                </a>
              </h3>
              <LiveStars repo={r.repo} initial={stars[r.repo]} className="shrink-0 font-mono text-xs text-muted-foreground" />
            </div>
            <p className="mt-1 text-xs text-muted-foreground">{r.blurb}</p>
            <ul className="mt-4 space-y-2">
              {r.prs.map((p) => (
                <li key={p.url} className="flex items-start gap-2.5 text-sm">
                  <BulletNode className="mt-[0.3rem]" />
                  {/* every listed PR is merged, so only an open or closed one gets a label */}
                  {p.state !== "merged" && (
                    <span className={cn("mt-0.5 shrink-0 rounded-md px-1.5 py-px text-[10px] font-medium capitalize", STATE[p.state])}>{p.state}</span>
                  )}
                  <a href={p.url} target="_blank" rel="noreferrer" className="text-pretty leading-snug text-foreground/90 hover:underline">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </article>
        </BlurFade>
      ))}
    </div>
  );
}
