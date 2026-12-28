import { research } from "@/data/extras";

type Paper = (typeof research)[number];

export function ResearchList({ items = research }: { items?: readonly Paper[] }) {
  return (
    <ul className="space-y-3">
      {items.map((p) => (
        <li key={p.href}>
          <article className="rounded-2xl border-2 bg-card px-5 py-4 transition-[transform,border-color] duration-300 hover:-rotate-[0.6deg] hover:border-[hsl(var(--brand))] motion-reduce:transform-none">
            <h3 className="text-pretty font-display text-lg font-semibold leading-snug">{p.title}</h3>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="mt-1.5 inline-block text-sm underline decoration-foreground/40 underline-offset-4 transition-colors hover:decoration-[hsl(var(--brand))]"
            >
              {p.publisher}
            </a>
          </article>
        </li>
      ))}
    </ul>
  );
}
