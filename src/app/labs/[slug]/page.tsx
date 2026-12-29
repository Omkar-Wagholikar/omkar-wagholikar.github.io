import { BulletNode } from "@/components/bullets";
import { BloomDemo } from "@/components/labs/bloom-demo";
import { GrepDemo } from "@/components/labs/grep-demo";
import { MyDbDemo } from "@/components/labs/mydb-demo";
import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { LabHeader } from "@/components/labs/lab-header";
import { LABS } from "@/data/labs";
import { statSync } from "fs";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import path from "path";
import Markdown from "react-markdown";
import { OG_IMAGE } from "@/lib/site";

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
    openGraph: { title: `${lab.name} in your browser`, description: lab.blurb, url, images: [OG_IMAGE] },
  };
}

export default function LabPage({ params }: Props) {
  const lab = LABS.find((l) => l.slug === params.slug);
  const Demo = DEMOS[params.slug];
  if (!lab || !Demo) notFound();
  const bytes = statSync(path.join(process.cwd(), "public/wasm", lab.wasm)).size;
  const size = bytes > 1e6 ? `${(bytes / 1e6).toFixed(1)} MB` : `${Math.round(bytes / 1e3)} KB`;

  return (
    <main id="main" className="lab-detail sheet">
      <LabHeader lab={lab} />

      <Demo />

      <div className="lab-notes">
        <section>
          <div>
            <h2>What you are running</h2>
            <p className="folio">{size} of WebAssembly</p>
          </div>
          <ul className="space-y-3">
            {lab.notes.map((note) => (
              <li key={note} className="flex gap-3 text-pretty">
                <BulletNode className="mt-[0.5rem]" />
                <Markdown className="[&_code]:!text-[13px] [&_strong]:font-semibold [&_strong]:text-foreground">{note}</Markdown>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <h2>Run it yourself</h2>
          <pre className="overflow-x-auto rounded-none border-l-2 border-[hsl(var(--brand))] bg-muted/60 !px-4 text-[13px] leading-7">{lab.build}</pre>
        </section>
      </div>
    </main>
  );
}
