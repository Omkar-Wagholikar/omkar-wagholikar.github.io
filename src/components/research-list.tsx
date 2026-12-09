import BlurFade from "@/components/magicui/blur-fade";
import { research } from "@/data/extras";

type Paper = (typeof research)[number];

export function ResearchList({ items = research, start = 1 }: { items?: readonly Paper[]; start?: number }) {
  return (
    <ol className="space-y-3">
      {items.map((p, i) => (
        <li key={p.href}>
          <BlurFade inView delay={Math.min(i, 4) * 0.05}>
            <article className="grid grid-cols-[2.5rem_1fr] gap-x-4 rounded-xl border bg-card px-5 py-4 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
              <span className="pt-1 font-mono text-sm tabular-nums text-muted-foreground">{String(start + i).padStart(2, "0")}</span>
              <div>
                <h3 className="text-pretty font-display text-lg font-semibold leading-snug">{p.title}</h3>
                <a
                  href={p.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1.5 text-sm underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-[hsl(var(--brand))]"
                >
                  {p.publisher}
                  <span aria-hidden>↗︎</span>
                </a>
              </div>
            </article>
          </BlurFade>
        </li>
      ))}
    </ol>
  );
}
