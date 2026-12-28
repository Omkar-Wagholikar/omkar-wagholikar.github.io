import { Certifications } from "@/components/certifications";
import { ContributionGraph } from "@/components/contribution-graph";
import { Hero } from "@/components/hero";
import { HackathonCard } from "@/components/hackathon-card";
import { OpenSource } from "@/components/open-source";
import { ProjectRow } from "@/components/project-row";
import { ResearchList } from "@/components/research-list";
import { EducationCard } from "@/components/education-card";
import { SectionHeading, SubHeading } from "@/components/section-heading";
import { ExperienceTile } from "@/components/experience-tile";
import { ShowMore } from "@/components/show-more";
import { SideNav } from "@/components/side-nav";
import { WritingSeries } from "@/components/writing-series";
import { FEATURED_PROJECTS, openSource, PROJECT_LANGUAGE, PROJECT_REPOS, research } from "@/data/extras";
import { DATA } from "@/data/resume";
import { getRepoMeta } from "@/lib/github";
import Link from "next/link";

/** Colour blocks, defined in globals.css. */
const TONES = ["tone-yellow", "tone-pink", "tone-crimson", "tone-plum"] as const;

// The left rail (section list, collapse toggle, mobile chip bar) lives in components/side-nav.tsx.
// Set this to false to hide it again, content offset included.
const SHOW_SIDEBAR = true;

export default async function Page() {
  // Build-time GitHub metadata (stars/language). Fails soft to null.
  const projectMeta = Object.fromEntries(
    await Promise.all(Object.entries(PROJECT_REPOS).map(async ([title, repo]) => [title, await getRepoMeta(repo)] as const)),
  );
  const ossStars = Object.fromEntries(
    await Promise.all(openSource.map(async (r) => [r.repo, (await getRepoMeta(r.repo))?.stars] as const)),
  );

  // Headline numbers are derived from the data files so they never drift from the page.
  const mergedPRs = openSource.flatMap((r) => r.prs).filter((p) => p.state === "merged").length;

  const featured = FEATURED_PROJECTS.map((t) => DATA.projects.find((p) => p.title === t)!);
  const more = DATA.projects.filter((p) => !(FEATURED_PROJECTS as readonly string[]).includes(p.title));
  const row = (project: (typeof DATA.projects)[number], index: number) => {
    const meta = projectMeta[project.title];
    return (
      <ProjectRow
        key={project.title}
        index={index}
        tone={TONES[(index + 1) % TONES.length]}
        href={project.href}
        title={project.title}
        description={project.description}
        dates={project.dates}
        tags={project.technologies}
        image={project.image}
        links={project.links}
        stars={meta?.stars}
        repo={PROJECT_REPOS[project.title]}
        language={PROJECT_LANGUAGE[project.title] ?? meta?.language}
      />
    );
  };
  const job = (work: (typeof DATA.work)[number], id: number) => (
    <ExperienceTile
      key={work.company + work.start}
      logoUrl={work.logoUrl}
      company={work.company}
      role={work.title}
      href={work.href}
      period={work.end === "Present" ? `Since ${work.start}` : `${work.start} to ${work.end}`}
      tags={work.tags}
      points={work.details}
      links={work.links}
      location={work.location}
      tone={TONES[id % TONES.length]}
    />
  );

  return (
    <>
      {SHOW_SIDEBAR && <SideNav />}
      <div
        className={
          SHOW_SIDEBAR ? "transition-[padding] duration-300 ease-out motion-reduce:transition-none lg:pl-[var(--rail-w)]" : undefined
        }
      >
        <main id="main">
          <Hero />
          <div className="mx-auto max-w-4xl space-y-28 px-6 py-20 lg:py-28">
            {/* WORK */}
            <section id="work" aria-labelledby="work-title">
              <SectionHeading title={<span id="work-title">Where I&apos;ve worked</span>} mark="#ffeb55" />
              <div className="space-y-6">{DATA.work.slice(0, 3).map((w, i) => job(w, i))}</div>
              <ShowMore label={`Show ${DATA.work.length - 3} earlier roles`}>
                <div className="space-y-6">{DATA.work.slice(3).map((w, i) => job(w, i + 3))}</div>
              </ShowMore>

              <SubHeading>Education</SubHeading>
              <div className="space-y-4">
                {DATA.education.map((e) => (
                  <EducationCard
                    key={e.school}
                    href={e.href}
                    logoUrl={e.logoUrl}
                    school={e.school}
                    degree={e.degree}
                    period={`${e.start} to ${e.end}`}
                  />
                ))}
              </div>
              <div className="mt-4">
                <Certifications items={DATA.certifications} />
              </div>
            </section>

            {/* PROJECTS */}
            <section id="projects" aria-labelledby="projects-title">
              <SectionHeading
                title={
                  <Link href="/labs/" className="rounded-sm">
                    <span id="projects-title">Things I&apos;ve built</span>
                    <span className="sr-only"> (open the labs)</span>
                  </Link>
                }
                lead={
                  <>
                    Each one links to its source, and a few also run in your browser in{" "}
                    <Link
                      href="/labs/"
                      className="text-foreground underline decoration-foreground/30 underline-offset-4 hover:decoration-[hsl(var(--brand))]"
                    >
                      the labs
                    </Link>
                    .
                  </>
                }
              />
              <ol className="space-y-3">{featured.map((p, i) => row(p, i + 1))}</ol>
              <ShowMore label={`Show ${more.length} more projects`}>
                <ol className="space-y-3">{more.map((p, i) => row(p, featured.length + i + 1))}</ol>
              </ShowMore>
            </section>

            {/* CONTRIBUTIONS: open source + research */}
            <section id="contributions" aria-labelledby="contrib-title">
              <SectionHeading title={<span id="contrib-title">Open source and research</span>} mark="#ffeb55" />
              <SubHeading className="!mt-0" aside={`${mergedPRs} merged PRs`}>
                Open source
              </SubHeading>
              <OpenSource stars={ossStars} />
              <ShowMore label="Show last year's GitHub activity" hideLabel="Hide activity">
                <ContributionGraph />
              </ShowMore>

              <SubHeading aside={`${research.length} papers`}>Research</SubHeading>
              <ResearchList items={research.slice(0, 3)} />
              <ShowMore label={`Show ${research.length - 3} more papers`}>
                <ResearchList items={research.slice(3)} />
              </ShowMore>
            </section>

            {/* WRITING & TALKS */}
            <section id="writing" aria-labelledby="writing-title">
              <SectionHeading title={<span id="writing-title">Writing and talks</span>} />
              <SubHeading className="!mt-0">Blog posts</SubHeading>
              <WritingSeries />
              <p className="mt-4 text-sm text-muted-foreground">
                More on{" "}
                <a className="underline underline-offset-4" href="https://medium.com/@Omkar-Wagholikar" target="_blank" rel="noreferrer">
                  Medium
                </a>
              </p>

              <SubHeading>Talks and competitions</SubHeading>
              <ul className="mb-4 ml-4 border-l-2 border-dotted border-[hsl(var(--brand)/0.5)]">
                {DATA.hackathons.map((project) => (
                  <HackathonCard
                    key={project.title + project.dates}
                    title={project.title}
                    position={project.position ?? ""}
                    description={project.description}
                    location={project.location}
                    dates={project.dates}
                    image={project.image}
                    links={project.links}
                  />
                ))}
              </ul>
            </section>
          </div>

          {/* CONTACT */}
          <section id="contact" aria-labelledby="contact-title" className="tone-yellow">
            <div className="mx-auto max-w-4xl px-6 pb-36 pt-20 lg:pt-24">
              <h2 id="contact-title" className="font-funk text-5xl leading-tight sm:text-7xl">
                Get in touch
              </h2>
              <p className="mt-6 text-lg">The best way to reach me is email:</p>
              <a
                href={DATA.contact.social.Email.url}
                className="mt-1 inline-block break-all text-[clamp(1.25rem,5vw,2.5rem)] font-bold leading-tight tracking-tight underline decoration-[#d91656] decoration-4 underline-offset-8 transition-[text-decoration-thickness] hover:decoration-8"
              >
                {DATA.contact.email}
              </a>
              <p className="mt-8 text-lg">
                I&apos;m also on{" "}
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline decoration-2 underline-offset-4"
                >
                  GitHub
                </a>{" "}
                and{" "}
                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noreferrer"
                  className="font-semibold underline decoration-2 underline-offset-4"
                >
                  LinkedIn
                </a>
                .
              </p>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
