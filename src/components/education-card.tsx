import { T } from "@/components/language";
import Image from "next/image";
import type { DATA } from "@/data/resume";

export function EducationCard({ entry }: { entry: (typeof DATA.education)[number] }) {
  return (
    <article className="timeline">
      <div className="timeline-meta">
        <Image src={entry.logoUrl} alt="" width={148} height={148} className="organization-logo" />
        <p>{entry.start} – {entry.end}</p>
      </div>
      <div>
        <h4>
          <a href={entry.href} target="_blank" rel="noreferrer">
            {entry.school} <span aria-hidden>↗</span>
          </a>
        </h4>
        <p><T>{entry.degree}</T></p>
      </div>
    </article>
  );
}
