import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { DATA } from "@/data/resume";
import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import Markdown from "react-markdown";

const NAME = "Omkar";

/** Letters that pop in one after another. Screen readers get the whole word from the heading's label. */
function Pop({ text, from = 0 }: { text: string; from?: number }) {
  return (
    <>
      {text.split("").map((c, i) => (
        <span key={i} className="pop-letter" style={{ "--i": from + i } as CSSProperties}>
          {c}
        </span>
      ))}
    </>
  );
}

/** Intro block. The photo takes the sun's place, and the planets around it are the real Orbital8 simulation. */
export function Hero() {
  return (
    <section id="about" aria-labelledby="hero-title" className="tone-plum relative overflow-hidden">
      <div className="mx-auto grid max-w-6xl items-center gap-x-14 gap-y-10 px-6 pb-20 pt-14 md:grid-cols-[minmax(0,1fr)_20rem] lg:grid-cols-[minmax(0,1fr)_23rem] lg:pb-28 lg:pt-24">
        <div className="relative z-10">
          <h1 id="hero-title" aria-label={`Hi, I'm ${NAME}.`} className="font-funk text-6xl leading-[1.02] sm:text-7xl lg:text-8xl">
            <span aria-hidden>
              <span className="block">Hi, I&apos;m</span>
              <span className="block text-[#ffeb55]">
                <Pop text={`${NAME}.`} />
              </span>
            </span>
          </h1>
          <Markdown className="mt-7 max-w-[60ch] space-y-4 text-pretty text-[17px] leading-relaxed text-foreground/90 [&_strong]:font-semibold [&_strong]:text-[#ffeb55]">
            {DATA.summary}
          </Markdown>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-lg">
            <Link
              href="#projects"
              className="tone-yellow rounded-full px-6 py-2.5 font-semibold transition-transform duration-200 hover:-rotate-2 hover:scale-105 active:scale-95 motion-reduce:transform-none"
            >
              See my projects
            </Link>
            <Link
              href="/resume.pdf"
              className="font-semibold underline decoration-[#ee66a6] decoration-2 underline-offset-[6px] transition-[text-decoration-thickness] hover:decoration-4"
            >
              Resume (PDF)
            </Link>
          </div>
        </div>

        <div className="relative order-first mx-auto w-52 sm:w-64 md:order-none md:w-full">
          <Link
            href="/labs/orbital8/"
            aria-label="Open Orbital8, the gravity simulator behind these orbits"
            className="absolute left-1/2 top-1/2 block size-[190%] -translate-x-1/2 -translate-y-1/2 rounded-full"
          >
            <OrbitalDemo bare className="h-full" />
          </Link>
          <Image
            src={DATA.avatarUrl}
            alt="Omkar Wagholikar speaking at a podium, in front of a slide that says It works on my machine"
            width={640}
            height={640}
            priority
            className="photo-in pointer-events-none relative aspect-square w-full rounded-full border-[6px] border-[#ee66a6] object-cover"
          />
        </div>
      </div>
    </section>
  );
}
