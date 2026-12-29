import { T } from "@/components/language";
import { LiveStars } from "@/components/live-stars";
import type { DATA } from "@/data/resume";
import Link from "next/link";

interface Props {
  project: (typeof DATA.projects)[number];
  stars?: number;
  repo?: string;
  language?: string | null;
}

export function ProjectRow({ project, stars, repo, language }: Props) {
  const { title, href, description, dates, technologies, links } = project;

  return (
    <li className="project">
      <div>
        <h3>
          <a href={href} target="_blank" rel="noreferrer">
            {title}
          </a>
        </h3>
        <p className="project-meta">
          {dates} · {language}
          {repo && <LiveStars repo={repo} initial={stars} plain />}
        </p>
      </div>
      <div>
        <p className="project-desc"><T>{description}</T></p>
        <p className="tech">{technologies.join(" · ")}</p>
      </div>
      <div className="project-links">
        {links.map((link) => (
          <Link key={link.href} target="_blank" rel="noreferrer" href={link.href}>
            <T>{link.type}</T>
            <span className="sr-only"> for {title}</span>
          </Link>
        ))}
        {title === "Project MAVIS" && (
          <Link href="/labs/mavis/">
            <T>Try it</T><span className="sr-only"> in the MAVIS lab</span>
          </Link>
        )}
      </div>
    </li>
  );
}
