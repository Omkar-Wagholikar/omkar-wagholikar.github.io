import { T } from "@/components/language";
export function SectionHeading({
  title,
  lead,
  number,
}: {
  title: React.ReactNode;
  lead?: React.ReactNode;
  number?: string;
}) {
  return (
    <header className="section-head">
      <h2>
        {number && (
          <span className="folio" aria-hidden>
            {number}
          </span>
        )}
        {title}
      </h2>
      {lead && <p>{lead}</p>}
    </header>
  );
}

export function SubHeading({
  children,
  aside,
  className,
}: {
  children: React.ReactNode;
  aside?: string;
  className?: string;
}) {
  return (
    <div className={`mb-4 mt-14 flex flex-wrap items-baseline justify-between gap-2 ${className ?? ""}`}>
      <h3 className="font-display text-3xl font-medium tracking-tight">{children}</h3>
      {aside && <span className="folio text-muted-foreground"><T>{aside}</T></span>}
    </div>
  );
}
