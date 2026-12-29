import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { SectionHeading } from "@/components/section-heading";
import { HOSTED, LABS } from "@/data/labs";
import type { Metadata } from "next";
import { CpuIcon, ServerIcon } from "lucide-react";
import Link from "next/link";
import { OG_IMAGE } from "@/lib/site";

const description = "Programs by Omkar Wagholikar in Go, Rust and C, compiled to WebAssembly and running in your browser.";

export const metadata: Metadata = {
  title: "Labs",
  description,
  alternates: { canonical: "/labs/" },
  openGraph: { title: "Labs | Omkar Wagholikar", description, url: "/labs/", images: [OG_IMAGE] },
};

export default function LabsPage() {
  return (
    <main id="main" className="mx-auto max-w-4xl space-y-16 px-6 pb-32 pt-16 lg:pt-24">
      <section aria-labelledby="labs-title" className="space-y-10">
        <div className="space-y-4">
          <h1 id="labs-title" className="font-display font-medium tracking-[-0.055em] text-6xl leading-[1.05] lg:text-8xl">
            Labs
          </h1>
          <p className="max-w-2xl text-pretty font-display text-xl text-muted-foreground">
            Things I built to find out how they work. Most of them are the actual programs, compiled to WebAssembly and running in this tab.
          </p>
        </div>
        <div className="overflow-hidden border bg-muted">
          <Link prefetch={false} href="/labs/orbital8/" aria-label="Open Orbital8" className="group relative block">
            <OrbitalDemo bare />
            <span className="absolute bottom-4 left-5 font-mono text-[11px] text-muted-foreground transition-colors group-hover:text-foreground">
              Orbital8, live <span aria-hidden>→</span>
            </span>
          </Link>
        </div>
      </section>

      <section id="playable" aria-labelledby="playable-title" className="pb-16">
        <SectionHeading
          title={<span id="playable-title">Try them here</span>}
          lead="The WebAssembly ones stay in this tab, so nothing you type leaves the page. MAVIS runs on a server, so the image you pick is sent there."
        />
        <div className="grid gap-3 md:grid-cols-2">
          {HOSTED.map((lab) => (
            <LabTile
              key={lab.slug}
              kind="hosted"
              name={lab.name}
              slug={lab.slug}
              image={lab.image}
              blurb={lab.blurb}
              tags={lab.tags}
              repo={lab.repo}
              href={lab.href}
              cta={lab.cta}
              status={lab.status}
              note={lab.privacy}
            />
          ))}
          {LABS.map((lab) => (
            <LabTile
              key={lab.slug}
              kind="wasm"
              name={lab.name}
              slug={lab.slug}
              image={lab.image}
              blurb={lab.blurb}
              tags={lab.tags}
              repo={lab.repo}
              href={`/labs/${lab.slug}/`}
              cta="Open demo"
            />
          ))}
        </div>
      </section>
    </main>
  );
}

type TileProps = {
  kind: "wasm" | "hosted";
  name: string;
  slug: string;
  image: string;
  blurb: string;
  tags: readonly string[];
  repo: string;
  href: string;
  cta: string;
  status?: string;
  note?: string;
};

/** One lab card. A badge on the preview says whether it runs in the browser (WebAssembly) or on a server. */
function LabTile({ kind, name, slug, image, blurb, tags, repo, href, cta, status, note }: TileProps) {
  const external = /^https?:/.test(href);
  return (
    <article className="group/tile relative flex h-full flex-col overflow-hidden border bg-card text-card-foreground transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[hsl(var(--brand)/0.45)] hover:shadow-lg motion-reduce:hover:translate-y-0">
      <div className="relative aspect-[16/9] overflow-hidden border-b bg-[#211b18]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          loading="lazy"
          decoding="async"
          alt=""
          className="absolute inset-0 size-full object-cover transition-transform duration-700 group-hover/tile:scale-[1.04] motion-reduce:transform-none"
        />
        {kind === "wasm" ? (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
            <CpuIcon aria-hidden className="size-3.5 text-[#f4713c]" />
            WebAssembly
          </span>
        ) : (
          <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
            <ServerIcon aria-hidden className="size-3.5 text-sky-300" />
            Hosted
            {status && (
              <span className="inline-flex items-center gap-1.5 text-white/70">
                <span aria-hidden className="relative flex size-1.5">
                  <span className="absolute inset-0 animate-ping rounded-full bg-emerald-400/70 [animation-duration:2.2s] motion-reduce:animate-none" />
                  <span className="relative size-1.5 rounded-full bg-emerald-400" />
                </span>
                {status}
              </span>
            )}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-2xl font-medium leading-tight tracking-tight">
          {/* stretched link: the whole tile opens the demo */}
          <Link
            href={href}
            prefetch={false}
            {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
            className="after:absolute after:inset-0 after:content-['']"
          >
            {name}
          </Link>
        </h3>
        <p className="mt-2 text-pretty text-[15px] leading-relaxed text-muted-foreground">{blurb}</p>
        {note && <p className="mt-3 text-sm text-muted-foreground">{note}</p>}
        <p className="mb-5 mt-3 text-sm text-muted-foreground">{tags.join(", ")}</p>
        <div className="mt-auto flex items-center justify-between border-t pt-4">
          <a
            href={repo}
            target="_blank"
            rel="noreferrer"
            className="relative z-10 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Source
          </a>
          <span
            aria-hidden
            className="pointer-events-none inline-flex items-center gap-2 rounded-md bg-foreground px-3.5 py-1.5 text-sm font-medium text-background transition-transform duration-300 group-hover/tile:translate-x-0.5"
          >
            {cta}
          </span>
        </div>
      </div>
    </article>
  );
}
