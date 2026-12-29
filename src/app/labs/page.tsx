import { OrbitalPlate } from "@/components/orbital-plate";
import { Icons } from "@/components/icons";
import { EXPERIMENTS, type HostedLab, type Lab } from "@/data/labs";
import { OG_IMAGE } from "@/lib/site";
import { DraftIcon } from "@/components/draft-icon";
import type { Metadata } from "next";
import { ExperimentDrawing } from "@/components/labs/experiment-drawing";
import Link from "next/link";

const description =
  "Programs by Omkar Wagholikar in Go, Rust and C, compiled to WebAssembly and running in your browser.";

export const metadata: Metadata = {
  title: "Labs",
  description,
  alternates: { canonical: "/labs/" },
  openGraph: { title: "Labs | Omkar Wagholikar", description, url: "/labs/", images: [OG_IMAGE] },
};

export default function LabsPage() {
  return (
    <main id="main" className="sheet portfolio labs">
      <section aria-labelledby="labs-title" className="lab-cover">
        <div>
          <p className="folio occupation">Software experiments</p>
          <h1 id="labs-title">
            Labs<span>.</span>
          </h1>
          <p className="lab-lead">Things I built to find out how they work.</p>
          <p className="intro">
            Most of these programs run in this tab using WebAssembly. What you type stays in your browser. MAVIS runs on
            a server and processes the image you send it.
          </p>
        </div>
        <OrbitalPlate />
      </section>

      <section id="playable" aria-labelledby="playable-title">
        <header className="experiment-heading">
          <h2 id="playable-title">Try them here</h2>
          <span className="folio">{EXPERIMENTS.length} experiments</span>
        </header>
        <ol className="experiment-list">
          {EXPERIMENTS.map((lab) => (
            <Experiment key={lab.slug} lab={lab} />
          ))}
        </ol>
      </section>
    </main>
  );
}

function Experiment({ lab }: { lab: Lab | HostedLab }) {
  const hosted = "href" in lab;
  const href = hosted ? lab.href : `/labs/${lab.slug}/`;
  const external = /^https?:/.test(href);
  return (
    <li className="experiment">
      <div className="experiment-meta folio">
        {hosted ? (
          <span>
            <DraftIcon name="server" size={15} /> Hosted · {lab.status}
          </span>
        ) : (
          <span>
            <DraftIcon name="chip" size={15} /> WebAssembly
          </span>
        )}
      </div>
      <ExperimentDrawing slug={lab.slug} />
      <div className="experiment-title">
        <h3>
          <Link href={href} prefetch={false} {...(external ? { target: "_blank", rel: "noreferrer" } : {})}>
            {lab.name}
          </Link>
        </h3>
        <p>{lab.blurb}</p>
        {hosted && <p className="privacy">{lab.privacy}</p>}
        <p className="tech">{lab.tags.join(" · ")}</p>
      </div>
      <div className="experiment-links">
        <span aria-hidden>
          {hosted ? lab.cta : "Open demo"} <DraftIcon name="arrow" size={16} />
        </span>
        <a href={lab.repo} target="_blank" rel="noreferrer">
          <Icons.github aria-hidden className="size-4" /> Source<span className="sr-only"> for {lab.name}</span>
        </a>
      </div>
    </li>
  );
}
