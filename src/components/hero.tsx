import { OrbitalPlate } from "@/components/orbital-plate";
import { DATA } from "@/data/resume";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Markdown from "react-markdown";

export function Hero() {
  const [intro, ...bio] = DATA.summary.split("\n\n");
  const [first, last] = DATA.name.split(" ");
  return (
    <section id="about" aria-labelledby="hero-title">
      <div className="cover">
        <div>
          <p className="folio occupation">
            <svg width="22" height="22" viewBox="-12 -12 24 24" aria-hidden>
              {[0, 30, 60, 90, 120, 150].map((angle) => (
                <path key={angle} d="M0-11V11" transform={`rotate(${angle})`} stroke="currentColor" strokeWidth="2.3" />
              ))}
            </svg>
            Backend &amp; Application Engineer
          </p>
          <h1 id="hero-title">
            {first}
            <br />
            {last}
            <span>.</span>
          </h1>
          <Markdown className="intro">{intro}</Markdown>
          <div className="cover-actions">
            <a className="ink-button" href="#projects">
              See my projects <ArrowDown aria-hidden size={17} />
            </a>
            <a className="text-link" href="/resume.pdf">
              Resume (PDF) <ArrowUpRight aria-hidden size={16} />
            </a>
          </div>
        </div>
        <OrbitalPlate />
      </div>
      <div className="bio">
        <Image
          src={DATA.avatarUrl}
          alt="Omkar Wagholikar speaking at a podium in front of a slide that says It works on my machine"
          width={800}
          height={801}
          className="portrait"
        />
        <Markdown className="space-y-3">{bio.join("\n\n")}</Markdown>
        <aside>
          <h2 className="folio">Now</h2>
          <p>
            Backend Engineer <a href={DATA.work[0].href}>Intangles</a>
          </p>
          <p>
            Master’s in AI &amp; ML <a href={DATA.education[0].href}>BITS WILP</a>
          </p>
        </aside>
      </div>
    </section>
  );
}
