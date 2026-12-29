import { ExperienceDisclosure } from "@/components/experience-disclosure";
import { T } from "@/components/language";
import Image from "next/image";
import type { DATA } from "@/data/resume";

export function ExperienceTile({ work }: { work: (typeof DATA.work)[number] }) {
  return (
    <ExperienceDisclosure
      summary={
        <>
          <div className="timeline-meta">
            <Image src={work.logoUrl} alt="" {...work.logoSize} className="organization-logo" />
            <p>
              {work.end === "Present" ? (
                <>Since <span>{work.start}</span></>
              ) : (
                <><span>{work.start}</span> – <span>{work.end}</span></>
              )}
            </p>
          </div>
          <div className="experience-heading">
            <h3>
              <a href={work.href} target="_blank" rel="noreferrer">
                {work.company.split(":")[0]} <span aria-hidden>↗</span>
              </a>
            </h3>
            <p className="role"><T>{work.title}</T></p>
          </div>
        </>
      }
    >
      <p className="tech">{work.location}</p>
      <ul>
        {work.details.map((point) => (
          <li key={point}><T>{point}</T></li>
        ))}
      </ul>
      <p className="tech">{work.tags.join(" · ")}</p>
      {work.links.length > 0 && (
        <div className="related">
          {work.links.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          ))}
        </div>
      )}
    </ExperienceDisclosure>
  );
}
