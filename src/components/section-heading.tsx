import BlurFade from "@/components/magicui/blur-fade";

export function SectionHeading({
  index,
  eyebrow,
  title,
  lead,
}: {
  index: string;
  eyebrow: string;
  title: React.ReactNode;
  lead?: string;
}) {
  return (
    <BlurFade inView>
      <header className="mb-8 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--brand))]">
          {index} / {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
        {lead && <p className="max-w-2xl text-pretty text-muted-foreground">{lead}</p>}
      </header>
    </BlurFade>
  );
}
