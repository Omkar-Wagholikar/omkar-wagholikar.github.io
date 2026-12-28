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
  /** Colour block for the left side, such as "tone-pink". */
  tone: string;
}

/** One job: who and when on the left, what I did on the right. */
export function ExperienceTile({ logoUrl, company, role, href, period, location, tags, points, links, tone }: ExperienceTileProps) {
  const name = company.split(":")[0];
  return (
    <article className="group/tile grid overflow-hidden rounded-2xl bg-card text-card-foreground md:grid-cols-[13rem_minmax(0,1fr)]">
      <div className={cn(tone, "flex items-center gap-5 p-5 md:flex-col md:items-start md:justify-between md:p-6")}>
        <div className="logo-chip flex h-16 w-32 shrink-0 items-center justify-center rounded-lg bg-white p-2.5 md:h-20 md:w-full">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logoUrl} alt="" className="size-full object-contain" />
        </div>
        <div className="leading-snug">
          <p className="font-bold">{period}</p>
          {location && <p>{location}</p>}
        </div>
      </div>

      <div className="min-w-0 p-5 sm:p-7">
        <h3 className="font-display text-2xl font-bold leading-snug tracking-tight">
          {href ? (
            <a href={href} target="_blank" rel="noreferrer" className="decoration-[hsl(var(--brand))] underline-offset-4 hover:underline">
              {name}
            </a>
          ) : (
            name
          )}
        </h3>
        <p className="text-muted-foreground">{role}</p>
        <Bullets items={points} className="mt-4" />
        {tags && tags.length > 0 && <p className="mt-4 text-sm text-muted-foreground">{tags.join(", ")}</p>}
        {links && links.length > 0 && (
          <p className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-sm">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                target="_blank"
                rel="noreferrer"
                className="underline decoration-foreground/30 underline-offset-4 transition-colors hover:decoration-[hsl(var(--brand))]"
              >
                {l.label}
              </a>
            ))}
          </p>
        )}
      </div>
    </article>
  );
}
