import { PortfolioLanguage, T } from "@/components/language";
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
import { Masthead } from "@/components/masthead";
import { WritingSeries } from "@/components/writing-series";
import { FEATURED_PROJECTS, openSource, PROJECT_LANGUAGE, PROJECT_REPOS, research } from "@/data/extras";
import { DATA } from "@/data/resume";
import { getRepoMeta } from "@/lib/github";
import { DraftIcon } from "@/components/draft-icon";
import Link from "next/link";

export default async function Page() {
  // Build-time GitHub metadata (stars/language). Fails soft to null.
  const projectMeta = Object.fromEntries(
    await Promise.all(
      Object.entries(PROJECT_REPOS).map(async ([title, repo]) => [title, await getRepoMeta(repo)] as const),
    ),
  );
  const ossStars = Object.fromEntries(
    await Promise.all(openSource.map(async (r) => [r.repo, (await getRepoMeta(r.repo))?.stars] as const)),
  );

  // Headline numbers are derived from the data files so they never drift from the page.
  const mergedPRs = openSource.flatMap((r) => r.prs).filter((p) => p.state === "merged").length;

  const featured = FEATURED_PROJECTS.map((t) => DATA.projects.find((p) => p.title === t)!);
  const more = DATA.projects.filter((p) => !(FEATURED_PROJECTS as readonly string[]).includes(p.title));
  const row = (project: (typeof DATA.projects)[number]) => {
    const meta = projectMeta[project.title];
    return (
      <ProjectRow
        key={project.title}
        project={project}
        stars={meta?.stars}
        repo={PROJECT_REPOS[project.title]}
        language={PROJECT_LANGUAGE[project.title] ?? meta?.language ?? (project.title === "EduNexus" ? "Python" : project.technologies[0])}
      />
    );
  };
  const job = (work: (typeof DATA.work)[number]) => <ExperienceTile key={work.company + work.start} work={work} />;

  return (
    <PortfolioLanguage>
      <Masthead />
      <main id="main" className="sheet portfolio">
        <Hero />
        <section id="work" aria-labelledby="work-title">
          <SectionHeading
            number="01"
            title={<span id="work-title"><T>Experience</T></span>}
            lead={
              <a className="text-link" href="/resume.pdf">
                <T>Resume (PDF) ↗</T>
              </a>
            }
          />
          {DATA.work.slice(0, 3).map(job)}
          <ShowMore label={`Show ${DATA.work.length - 3} more roles`}>{DATA.work.slice(3).map(job)}</ShowMore>

          <SubHeading><T>Education</T></SubHeading>
          {DATA.education.map((entry) => (
            <EducationCard key={entry.school} entry={entry} />
          ))}
          <Certifications items={DATA.certifications} />
        </section>

        <section id="projects" aria-labelledby="projects-title">
          <SectionHeading
            number="02"
            title={
              <Link id="projects-title" href="/labs/">
                <T>Things I&apos;ve built</T> <DraftIcon name="arrow" size="0.59em" />
              </Link>
            }
            lead={
              <Link href="/labs/" className="labs-button">
                <DraftIcon name="labs" /> <T>Explore the labs</T> <DraftIcon name="arrow" size={15} />
              </Link>
            }
          />
          <ol className="project-list">{featured.map(row)}</ol>
          <ShowMore label={`Show ${more.length} more projects`}>
            <ol className="project-list">{more.map(row)}</ol>
          </ShowMore>
        </section>

        {/* CONTRIBUTIONS: open source + research */}
        <section id="contributions" aria-labelledby="contrib-title">
          <SectionHeading title={<span id="contrib-title"><T>Open source and research</T></span>} number="03" />
          <SubHeading className="!mt-0" aside={`${mergedPRs} merged PRs`}>
            <T>Open source</T>
          </SubHeading>
          <OpenSource stars={ossStars} />
          <ShowMore label="Show last year's GitHub activity" hideLabel="Hide activity">
            <ContributionGraph />
          </ShowMore>

          <SubHeading aside={`${research.length} papers`}><T>Research</T></SubHeading>
          <ResearchList items={research.slice(0, 3)} />
          <ShowMore label={`Show ${research.length - 3} more papers`}>
            <ResearchList items={research.slice(3)} />
          </ShowMore>
        </section>

        {/* WRITING & TALKS */}
        <section id="writing" aria-labelledby="writing-title">
          <SectionHeading number="04" title={<span id="writing-title"><T>Writing and talks</T></span>} />
          <SubHeading className="!mt-0"><T>Blog posts</T></SubHeading>
          <WritingSeries />
          <p className="mt-4 text-base text-muted-foreground">
            <T>More on</T>{" "}
            <a
              className="underline underline-offset-4"
              href="https://medium.com/@Omkar-Wagholikar"
              target="_blank"
              rel="noreferrer"
            >
              Medium
            </a>
          </p>

          <SubHeading><T>Talks, Competitions and Events</T></SubHeading>
          <ul className="talks">
            {DATA.hackathons.map((project) => (
              <HackathonCard
                key={project.title + project.dates}
                title={project.title}
                position={project.position ?? ""}
                description={project.description}
                location={project.location}
                type={project.type}
                dates={project.dates}
                photoFolder={project.photoFolder}
                image={project.image}
                links={project.links}
              />
            ))}
          </ul>
        </section>

        <section id="contact" aria-labelledby="contact-title">
          <div>
            <h2 id="contact-title">
              <T>Get in touch</T><span>.</span>
            </h2>
            <a className="email" href={DATA.contact.social.Email.url}>
              {DATA.contact.email}
            </a>
          </div>
          <div className="grid gap-3 justify-items-start">
            {[DATA.contact.social.GitHub, DATA.contact.social.LinkedIn].map((s) => (
              <a key={s.name} className="text-link" target="_blank" rel="noreferrer" href={s.url}>
                <s.icon className="size-4" aria-hidden /> {s.name} ↗
              </a>
            ))}
            <a href="#about" className="text-link">
              <T>Back to top ↑</T>
            </a>
          </div>
        </section>
      </main>
    </PortfolioLanguage>
  );
}
