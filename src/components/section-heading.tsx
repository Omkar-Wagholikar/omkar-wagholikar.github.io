import type { CSSProperties } from "react";

/** Section title in the display face, with a highlighter stroke in `mark`. */
export function SectionHeading({ title, lead, mark = "#ee66a6" }: { title: React.ReactNode; lead?: React.ReactNode; mark?: string }) {
  return (
    <header className="mb-9 space-y-4">
      <h2 className="text-balance font-funk text-4xl leading-[1.2] sm:text-5xl sm:leading-[1.2]">
        <span className="marker" style={{ "--mark": mark } as CSSProperties}>
          {title}
        </span>
      </h2>
      {lead && <p className="max-w-[62ch] text-pretty text-lg leading-relaxed text-muted-foreground">{lead}</p>}
    </header>
  );
}

export function SubHeading({ children, aside, className }: { children: React.ReactNode; aside?: string; className?: string }) {
  return (
    <div className={`mb-4 mt-14 flex items-baseline justify-between gap-4 ${className ?? ""}`}>
      <h3 className="font-display text-2xl font-bold tracking-tight">{children}</h3>
      {aside && <span className="tone-yellow rounded-full px-3 py-1 text-sm font-semibold tabular-nums">{aside}</span>}
    </div>
  );
}
