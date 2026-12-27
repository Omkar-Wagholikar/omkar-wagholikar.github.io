import { BulletNode } from "@/components/bullets";
import { Icons } from "@/components/icons";
import { MavisDemo } from "@/components/labs/mavis-demo";
import { MavisFlow } from "@/components/labs/mavis-flow";
import { TILE } from "@/components/labs/ui";
import { SubHeading } from "@/components/section-heading";
import { HOSTED, MAVIS_API, MAVIS_UI_URL } from "@/data/labs";
import { cn } from "@/lib/utils";
import { ExternalLinkIcon, ServerIcon } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

const lab = HOSTED.find((l) => l.slug === "mavis")!;
const title = "MAVIS watermark service";

export const metadata: Metadata = {
  title,
  description: lab.blurb,
  alternates: { canonical: "/labs/mavis/" },
  openGraph: { title: `${title} | Omkar Wagholikar`, description: lab.blurb, url: "/labs/mavis/" },
};

export default function MavisLabPage() {
  return (
    <main id="main" className="mx-auto max-w-4xl px-6 pb-32 pt-16 lg:pt-24">
      <header className="mb-8 space-y-3">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--brand))]">
          <Link href="/labs/" className="underline-offset-4 hover:underline">
            <span aria-hidden>←</span> Labs
          </Link>{" "}
          / Hosted
        </p>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h1 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">MAVIS</h1>
          <div className="flex flex-wrap gap-2">
            <a
              href={`${MAVIS_API}/docs`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-all hover:-translate-y-0.5 hover:shadow-md"
            >
              API docs
              <span aria-hidden>↗&#xFE0E;</span>
            </a>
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
        </div>
        <p className="max-w-2xl text-pretty text-muted-foreground">
          Embed a short text into an image as a QR watermark, and read it back out. This is the processing service from Project MAVIS, a media authenticity system, and the interface below talks to it directly.
        </p>
      </header>

      {/* The interface */}
      <section className={cn(TILE, "overflow-hidden")} aria-label="MAVIS interface">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3">
          <span className="inline-flex items-center gap-2 rounded-md bg-muted px-2 py-1 font-mono text-[11px] font-medium">
            <ServerIcon aria-hidden className="size-3.5 text-sky-500" />
            Hosted
            <span className="inline-flex items-center gap-1.5 text-muted-foreground">
              <span aria-hidden className="size-1.5 rounded-full bg-emerald-500" />
              API live
            </span>
          </span>
          {MAVIS_UI_URL && (
            <a href={MAVIS_UI_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
              Open in a new tab <ExternalLinkIcon aria-hidden className="size-3.5" />
            </a>
          )}
        </div>
        {MAVIS_UI_URL ? (
          <>
            <iframe
            src={MAVIS_UI_URL}
            title="MAVIS web interface"
            loading="lazy"
            referrerPolicy="no-referrer"
            sandbox="allow-scripts allow-forms allow-same-origin allow-downloads"
            className="block h-[760px] w-full bg-background"
            />
            <p className="border-t px-5 py-3 text-pretty text-xs text-muted-foreground">
              This interface runs on a free server that sleeps when idle, so the first load can take about a minute. Images you upload are sent to that server.
            </p>
          </>
        ) : (
          <MavisDemo />
        )}
      </section>

      <div className="mt-3 space-y-3">
        <section className={cn(TILE, "p-5")}>
          <SubHeading className="!mt-0">How it works</SubHeading>
          <MavisFlow />
        </section>

        <section className={cn(TILE, "p-5")}>
          <SubHeading className="!mt-0">Good to know</SubHeading>
          <ul className="space-y-3">
            {[
              "Images are limited to **1.5 megapixels**, and requests and responses to **4.5 MB**. Anything larger is rejected with a 413.",
              "**embed** and **extract** need an access token, so the interactive docs can show you the shape of a call but cannot run one for you.",
              "The service is **FastAPI on Vercel** with no database. Your image is sent to a server, so don't upload anything private.",
              "A cold start can add a few seconds to the first call. `/health` is a cheap way to wake it.",
              ...(process.env.NEXT_PUBLIC_MAVIS_TOKEN
                ? ["The interface on this page uses a **shared demo token**, so you don't need to sign in. It can only embed and extract, within the size limits, and it can be revoked if it is abused."]
                : []),
            ].map((note) => (
              <li key={note} className="flex gap-3 text-pretty text-sm leading-relaxed text-foreground/80">
                <BulletNode className="mt-[0.4rem]" />
                <span>
                  {note.split("**").map((part, i) =>
                    i % 2 ? (
                      <strong key={i} className="font-semibold text-foreground">
                        {part}
                      </strong>
                    ) : (
                      part.split("`").map((p, j) => (j % 2 ? <code key={j} className="!text-[13px]">{p}</code> : p))
                    ),
                  )}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
