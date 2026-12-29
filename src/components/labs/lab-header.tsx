import { Icons } from "@/components/icons";
import { EXPERIMENTS, type HostedLab, type Lab } from "@/data/labs";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export function LabHeader({ lab, docs, children }: {
  lab: Lab | HostedLab;
  docs?: string;
  children?: React.ReactNode;
}) {
  const number = EXPERIMENTS.findIndex(({ slug }) => slug === lab.slug) + 1;
  return (
    <header className="lab-header">
      <div className="lab-byline folio">
        <Link href="/labs/"><ArrowLeft size={15} aria-hidden /> Labs</Link>
        <span>No. {String(number).padStart(2, "0")} · {"wasm" in lab ? "WebAssembly" : "Hosted"}</span>
      </div>
      <h1>{lab.name}<span aria-hidden>.</span></h1>
      <p>{children ?? lab.blurb}</p>
      <div className="lab-resources">
        <span className="tech">{lab.tags.join(" · ")}</span>
        {docs && (
          <a className="text-link" href={docs} target="_blank" rel="noreferrer">
            API docs <ArrowUpRight size={16} aria-hidden />
          </a>
        )}
        <a className="text-link" href={lab.repo} target="_blank" rel="noreferrer">
          <Icons.github className="size-4" aria-hidden /> Source
        </a>
      </div>
    </header>
  );
}
