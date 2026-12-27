import { Bullets } from "@/components/bullets";
import { cn } from "@/lib/utils";

interface ExperienceTileProps {
  logoUrl: string;
  company: string;
  role: string;
  href?: string;
  period: string;
  location?: string;
  tags?: readonly string[];
  points: readonly string[];
  /** Related pages, such as product docs. */
  links?: readonly { label: string; href: string }[];
  /** Puts the identity tile on the right (desktop) so rows alternate. */
  flip?: boolean;
}

const TILE =
  "group/tile relative overflow-hidden rounded-xl border bg-card text-card-foreground transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[hsl(var(--brand)/0.45)] hover:shadow-lg motion-reduce:hover:translate-y-0";

/** Two bordered tiles: identity (logo, company, dates, tech) and role with full points. `flip` swaps their sides. */
export function ExperienceTile({ logoUrl, company, role, href, period, location, tags, points, links, flip }: ExperienceTileProps) {
  const name = company.split(":")[0];
  return (
    <article className={cn("grid gap-3", flip ? "md:grid-cols-[minmax(0,1fr)_15rem]" : "md:grid-cols-[15rem_minmax(0,1fr)]")}>
      <div className={cn(TILE, "flex flex-col p-5", flip && "md:order-2")}>
        <div className="relative flex items-center justify-between gap-2">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[hsl(var(--brand))]">Experience</p>
        </div>
        <div className="relative mt-4 flex h-28 w-full items-center justify-center overflow-hidden rounded-lg border bg-[hsl(220_14%_96.5%)] dark:bg-[hsl(40_14%_84%)] shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={`${name} logo`}
            className="size-full object-contain p-3 transition-transform duration-500 group-hover/tile:scale-105 motion-reduce:transform-none"
          />
        </div>
        <h3 className="relative mt-4 font-display text-xl font-bold leading-tight tracking-tight">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="decoration-[hsl(var(--brand))] underline-offset-4 hover:underline">
              {name}
              <span aria-hidden className="ml-1 text-sm text-muted-foreground">↗&#xFE0E;</span>
            </a>
          ) : (
            name
          )}
        </h3>
        <p className="relative mt-1 text-sm tabular-nums text-muted-foreground">{period}</p>
        {location && <p className="relative mt-0.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground/70">{location}</p>}
        {tags && tags.length > 0 && (
          <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-4" aria-label="Technologies">
            {tags.map((t) => (
              <li key={t} className="rounded-md border border-[hsl(var(--brand)/0.35)] bg-[hsl(var(--brand)/0.08)] px-2 py-0.5 text-[11px] font-medium text-[hsl(var(--brand))]">
                {t}
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className={cn(TILE, "p-5 sm:p-6", flip && "md:order-1")}>
        <h4 className="relative font-display text-lg font-semibold leading-snug tracking-tight">{role}</h4>
        <div aria-hidden className="mt-3 border-t border-dashed" />
        <Bullets items={points} className="relative mt-4" />
        {links && links.length > 0 && (
          <div className="relative mt-5 flex flex-wrap gap-2 border-t border-dashed pt-4">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border bg-background px-2.5 py-1 text-xs font-medium transition-colors hover:border-[hsl(var(--brand)/0.5)] hover:bg-[hsl(var(--brand)/0.06)]"
              >
                {l.label}
                <span aria-hidden className="text-muted-foreground">↗&#xFE0E;</span>
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
