import BlurFade from "@/components/magicui/blur-fade";

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
}: {
  index?: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <BlurFade inView>
      <header className="mb-8 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--brand))]">
          {index && `${index} / `}
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {lead && <p className="max-w-2xl text-pretty text-muted-foreground">{lead}</p>}
      </header>
    </BlurFade>
  );
}

export function SubHeading({ children, aside, className }: { children: React.ReactNode; aside?: string; className?: string }) {
  return (
    <div className={`mb-4 mt-12 flex items-baseline justify-between gap-4 border-b border-dashed pb-2 ${className ?? ""}`}>
      <h3 className="font-display text-xl font-semibold tracking-tight">{children}</h3>
      {aside && <span className="font-mono text-xs text-muted-foreground">{aside}</span>}
    </div>
  );
}
