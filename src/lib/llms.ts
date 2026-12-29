import { openSource, research, writing } from "@/data/extras";
import { DATA } from "@/data/resume";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

const plain = (s: string) => s.replace(/\*\*/g, "");
const period = (w: { start: string; end?: string }) => `${w.start} - ${w.end ?? "Present"}`;
const GITHUB = "https://github.com/Omkar-Wagholikar";
const LINKEDIN = "https://linkedin.com/in/omkar-wagholikar";

const header = (extra: string) => `# ${DATA.name}

> ${SITE_DESCRIPTION}

${extra}Based in ${DATA.location}, India. Updated ${new Date().toISOString().slice(0, 10)}.

## Links

- [Portfolio](${SITE_URL}/)
- [GitHub](${GITHUB})
- [LinkedIn](${LINKEDIN})
- [Resume (PDF)](${SITE_URL}/resume.pdf)
- [Writing on Medium](https://medium.com/@Omkar-Wagholikar)
`;

const focus = `
## Focus areas

- **Backend and event-driven systems**: high-throughput consumers, caching and invalidation, TimescaleDB and PostgreSQL tuning
- **Observability**: OpenTelemetry rollout, distributed tracing
- **Data engineering**: Airflow, dbt, BigQuery ingestion pipelines
- **Applied AI**: RAG systems, on-device inference, media provenance and verification
- **Systems programming**: Rust, terminal and PTY internals, SIMD
`;

/** Compact profile for llms.txt: who, what, where to look. */
export function buildLlmsTxt() {
  const work = DATA.work
    .map((w) => `- **${w.company.split(":")[0]}**, ${w.title} (${period(w)}): ${plain(w.bullets.join("; "))}`)
    .join("\n");
  const projects = DATA.projects
    .map((p) => `- [${p.title}](${p.href}): ${p.description}`)
    .join("\n");
  const oss = openSource
    .map((o) => `- [${o.repo}](https://github.com/${o.repo}): ${o.blurb} ${o.prs.length} merged PRs.`)
    .join("\n");
  const papers = research.map((r) => `- [${r.title}](${r.href}) (${r.publisher})`).join("\n");
  const posts = writing
    .map((s) => `- **${s.title}**: ${s.blurb} (${s.posts.length} posts)`)
    .join("\n");
  const edu = DATA.education.map((e) => `- ${e.school}, ${e.degree} (${e.start} - ${e.end})`).join("\n");
  return `${header(`Full detail for every role, project, paper and post: [llms-full.txt](${SITE_URL}/llms-full.txt)\n\n`)}${focus}
## Experience

${work}

## Projects

${projects}

## Open source

${oss}

## Research

${papers}

## Writing

${posts}

## Education

${edu}

## Certifications

${DATA.certifications.map((c) => `- [${c.name}](${c.href})`).join("\n")}

## Contact

- Email: ${DATA.contact.email}
- [LinkedIn](${LINKEDIN}) · [GitHub](${GITHUB})
`;
}

/** Everything on the site, in plain markdown. */
export function buildLlmsFull() {
  const work = DATA.work
    .map(
      (w) => `### ${w.company.split(":")[0]} - ${w.title}

**${period(w)}** | ${w.location} | ${w.tags.join(", ")}

${w.details.map((d) => `- ${plain(d)}`).join("\n")}${w.links.length ? `\n\nLinks: ${w.links.map((l) => `[${l.label}](${l.href})`).join(", ")}` : ""}`,
    )
    .join("\n\n");
  const projects = DATA.projects
    .map((p) => `### ${p.title}\n\n${p.dates} | ${p.technologies.join(", ")}\n\n${p.description}\n\nSource: ${p.href}`)
    .join("\n\n");
  const oss = openSource
    .map((o) => `### ${o.repo}\n\n${o.blurb}\n\n${o.prs.map((p) => `- [${p.title}](${p.url}) (${p.state})`).join("\n")}`)
    .join("\n\n");
  const posts = writing
    .map((s) => `### ${s.title}\n\n${s.blurb}\n\n${s.posts.map((p) => `- [${p.title}](${p.href}) (${p.date})`).join("\n")}`)
    .join("\n\n");
  const talks = DATA.hackathons
    .map((h) => {
      const context = [h.dates || h.type, h.location].filter(Boolean).join(", ");
      return `- **${h.title}** (${context}): ${h.position}. ${h.description}`.trimEnd();
    })
    .join("\n");
  return `${header("")}${focus}
## Summary

${plain(DATA.summary)}

## Skills

${DATA.skills.join(", ")}

## Experience

${work}

## Projects

${projects}

## Open source contributions

${oss}

## Research

${research.map((r) => `- [${r.title}](${r.href}) (${r.publisher})`).join("\n")}

## Writing

${posts}

## Talks, Competitions and Events

${talks}

## Education

${DATA.education.map((e) => `- ${e.school}, ${e.degree} (${e.start} - ${e.end})`).join("\n")}

## Certifications

${DATA.certifications.map((c) => `- [${c.name}](${c.href})`).join("\n")}

## Contact

- Email: ${DATA.contact.email}
`;
}
