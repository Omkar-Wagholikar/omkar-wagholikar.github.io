import { BulletNode } from "@/components/bullets";
import { BloomDemo } from "@/components/labs/bloom-demo";
import { GrepDemo } from "@/components/labs/grep-demo";
import { MyDbDemo } from "@/components/labs/mydb-demo";
import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { TILE } from "@/components/labs/ui";
import { SubHeading } from "@/components/section-heading";
import { Icons } from "@/components/icons";
import { LABS } from "@/data/labs";
import { cn } from "@/lib/utils";
import { statSync } from "fs";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import path from "path";
import Markdown from "react-markdown";

const DEMOS: Record<string, React.ComponentType> = {
  "toy-grep": GrepDemo,
  mydb: MyDbDemo,
  bloom: BloomDemo,
  orbital8: OrbitalDemo,
};

type Props = { params: { slug: string } };

export const dynamicParams = false;
export function generateStaticParams() {
  return LABS.map(({ slug }) => ({ slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const lab = LABS.find((l) => l.slug === params.slug);
  if (!lab) return {};
  const url = `/labs/${lab.slug}/`;
  return {
    title: `${lab.name} in your browser`,
    description: lab.blurb,
    alternates: { canonical: url },
    openGraph: { title: `${lab.name} in your browser`, description: lab.blurb, url },
  };
}

export default function LabPage({ params }: Props) {
  const lab = LABS.find((l) => l.slug === params.slug);
  const Demo = DEMOS[params.slug];
  if (!lab || !Demo) notFound();
  const bytes = statSync(path.join(process.cwd(), "public/wasm", lab.wasm)).size;
  const size = bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;

  return (
    <main id="main" className="mx-auto max-w-4xl px-6 pb-32 pt-16 lg:pt-24">
      <header className="mb-8 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--brand))]">
          <Link href="/labs/" className="underline-offset-4 hover:underline">
            <span aria-hidden>←</span> Labs
          </Link>{" "}
          / {lab.tags[0]}
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">{lab.name}</h1>
          <a
            href={lab.repo}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium transition-all hover:-translate-y-0.5 hover:shadow-md"
          >
            <Icons.github className="size-4" />
            Source
            <span aria-hidden>↗&#xFE0E;</span>
          </a>
        </div>
        <p className="max-w-2xl text-pretty text-muted-foreground">{lab.blurb}</p>
      </header>

      <Demo />

      <div className="mt-3 space-y-3">
        <section className={cn(TILE, "p-5")}>
          <SubHeading aside={`${size} of WebAssembly`} className="!mt-0">What you are running</SubHeading>
          <ul className="space-y-3">
            {lab.notes.map((note) => (
              <li key={note} className="flex gap-3 text-pretty text-sm leading-relaxed text-foreground/80">
                <BulletNode className="mt-[0.4rem]" />
                <Markdown className="[&_code]:!text-[13px] [&_strong]:font-semibold [&_strong]:text-foreground">{note}</Markdown>
              </li>
            ))}
          </ul>
        </section>

        <section className={cn(TILE, "p-5")}>
          <SubHeading className="!mt-0">Run it yourself</SubHeading>
          <pre className="overflow-x-auto rounded-lg border bg-background !px-4 text-[13px] leading-7">{lab.build}</pre>
        </section>
      </div>
    </main>
  );
}
