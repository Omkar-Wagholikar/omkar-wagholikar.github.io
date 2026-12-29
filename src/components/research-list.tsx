import { research } from "@/data/extras";

type Paper = (typeof research)[number];

export function ResearchList({ items = research }: { items?: readonly Paper[] }) {
  return (
    <ul className="divide-y border-t">
      {items.map((p) => (
        <li key={p.href}>
          <article className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 py-5">
            <h4 className="basis-[42rem] text-pretty text-xl leading-snug">{p.title}</h4>
            <a
              href={p.href}
              target="_blank"
              rel="noreferrer"
              className="text-link"
            >
              {p.publisher} ↗
            </a>
          </article>
        </li>
      ))}
    </ul>
  );
}
