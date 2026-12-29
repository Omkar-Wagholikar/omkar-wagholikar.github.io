"use client";

import type { DATA } from "@/data/resume";
import { useRepoStars } from "@/lib/live-stars";
import { FlaskConical, Images } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const plates: Record<string, string> = {
  "Project MAVIS": "mavis",
  "BRAGS: Build your own RAGs": "brags",
  Cloudrive: "cloudrive",
};

interface Props {
  project: (typeof DATA.projects)[number];
  stars?: number;
  repo?: string;
  language?: string | null;
}

export function ProjectRow({ project, stars: initial, repo, language }: Props) {
  const stars = useRepoStars(repo, initial);
  const [preview, setPreview] = useState(false);
  const { title, href, description, dates, technologies, links, image } = project;
  const plate = plates[title];
  const illustrated = plate && !preview;

  return (
    <li className="project">
      <div className="project-art">
        <Link href={href} aria-label={title} target="_blank" rel="noreferrer">
          <Image
            width={680}
            height={420}
            src={illustrated ? `/plates/${plate}.svg` : image}
            alt={illustrated ? "" : `${title} preview`}
            className={illustrated ? "engraving" : "screenshot"}
          />
        </Link>
        {plate && (
          <button
            type="button"
            onClick={() => setPreview(!preview)}
            aria-label={`Show ${preview ? "illustration" : "preview"} for ${title}`}
            title={preview ? "Show illustration" : "Show preview"}
          >
            <Images aria-hidden size={17} />
          </button>
        )}
      </div>
      <p className="project-meta">
        {[dates, language, stars ? `★ ${stars.toLocaleString("en-US")}` : null].filter(Boolean).join("  /  ")}
      </p>
      <h3>
        <a target="_blank" rel="noreferrer" href={href}>
          {title}
        </a>
      </h3>
      <p className="project-desc">{description}</p>
      <p className="tech">{technologies.join(" · ")}</p>
      <div className="related">
        {links.map((link) => (
          <Link key={link.href} target="_blank" rel="noreferrer" href={link.href}>
            {link.icon} {link.type}
          </Link>
        ))}
        {plate === "mavis" && (
          <Link href="/labs/mavis/">
            <FlaskConical aria-hidden /> Try it
          </Link>
        )}
      </div>
    </li>
  );
}
