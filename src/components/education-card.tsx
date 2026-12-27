interface EducationCardProps {
  logoUrl: string;
  school: string;
  degree: string;
  period: string;
  href?: string;
}

/** One education entry: a roomy card with a large logo, the school and degree, and the dates. */
export function EducationCard({ logoUrl, school, degree, period, href }: EducationCardProps) {
  return (
    <article className="group/edu relative flex flex-col gap-3 rounded-xl border bg-card p-4 text-card-foreground transition-[border-color,box-shadow] duration-300 hover:border-[hsl(var(--brand)/0.45)] hover:shadow-md sm:flex-row sm:items-center sm:gap-4 sm:px-5">
      <div className="size-12 shrink-0 overflow-hidden rounded-full border dark:bg-[hsl(40_14%_84%)] sm:size-14">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoUrl} alt={`${school} logo`} className="size-full object-contain" />
      </div>
      <div className="min-w-0 flex-1 space-y-0.5">
        <h4 className="font-display text-base font-semibold leading-snug tracking-tight">
          {href ? (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              className="decoration-[hsl(var(--brand))] underline-offset-4 after:absolute after:inset-0 after:content-[''] hover:underline"
            >
              {school}
            </a>
          ) : (
            school
          )}
        </h4>
        <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{degree}</p>
      </div>
      <p className="w-fit shrink-0 rounded-md border bg-background px-2.5 py-1 font-mono text-[11px] tabular-nums text-muted-foreground">{period}</p>
    </article>
  );
}
