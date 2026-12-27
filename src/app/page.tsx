import { Certifications } from "@/components/certifications";
import { ContributionGraph } from "@/components/contribution-graph";
import { HackathonCard } from "@/components/hackathon-card";
import BlurFade from "@/components/magicui/blur-fade";
import { OpenSource } from "@/components/open-source";
import { ProjectRow } from "@/components/project-row";
import { ResearchList } from "@/components/research-list";
import { EducationCard } from "@/components/education-card";
import { SectionHeading, SubHeading } from "@/components/section-heading";
import { ExperienceTile } from "@/components/experience-tile";
import { ShowMore } from "@/components/show-more";
import { SideNav } from "@/components/side-nav";
import { LineShadowText } from "@/components/ui/line-shadow-text";
import ShineBorder from "@/components/ui/shine-border";
import { WritingSeries } from "@/components/writing-series";
import { FEATURED_PROJECTS, openSource, PROJECT_LANGUAGE, PROJECT_REPOS, research } from "@/data/extras";
import { DATA } from "@/data/resume";
import { getRepoMeta } from "@/lib/github";
import { FlaskConical } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import Markdown from "react-markdown";

const D = 0.04;

// The left rail (section list, collapse toggle, mobile chip bar) lives in components/side-nav.tsx.
// It is switched off for now. Set this to true to bring it back, content offset included.
const SHOW_SIDEBAR = false;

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
  const row = (project: (typeof DATA.projects)[number], index: number) => {
    const meta = projectMeta[project.title];
    return (
      <ProjectRow
        key={project.title}
        index={index}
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
  const job = (work: (typeof DATA.work)[number], id: number, offset = 0) => (
    <BlurFade key={work.company + work.start} inView delay={id * 0.05}>
      <ExperienceTile
        logoUrl={work.logoUrl}
        company={work.company}
        role={work.title}
        href={work.href}
        period={`${work.start} - ${work.end ?? "Present"}`}
        tags={work.tags}
        points={work.details}
        links={work.links}
        location={work.location}
        flip={(id + offset) % 2 === 1}
      />
    </BlurFade>
  );

  return (
    <>
      {SHOW_SIDEBAR && <SideNav />}
      <div
        className={
          SHOW_SIDEBAR
            ? "transition-[padding] duration-300 ease-out motion-reduce:transition-none lg:pl-[var(--rail-w)]"
            : undefined
        }
      >
        <main id="main" className="mx-auto max-w-4xl space-y-28 px-6 py-16 lg:py-24">
          {/* HERO / ABOUT */}
          <section id="about" aria-labelledby="hero-title" className="space-y-10">
            <div className="space-y-4">
              <BlurFade delay={D}>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-[hsl(var(--brand))]">
                  Application engineering · Pune
                </p>
              </BlurFade>
              <BlurFade delay={D}>
                <h1
                  id="hero-title"
                  className="font-display text-5xl font-bold leading-[1.05] tracking-tighter text-balance lg:text-7xl"
                >
                  Hi, I&apos;m <LineShadowText className="italic">Omkar</LineShadowText> 👋
                </h1>
              </BlurFade>
            </div>

            <BlurFade delay={D * 2}>
              <ShineBorder
                borderRadius={12}
                color={["#640D5F", "#D91656", "#EE66A6", "#FFEB55"]}
                className="w-full place-items-stretch rounded-xl bg-card p-6 text-card-foreground shadow-xl sm:p-8 dark:bg-card dark:text-card-foreground"
              >
                {/* text wraps around the photo, like a magazine inset */}
                <div className="flow-root">
                  <figure className="mx-auto mb-6 w-56 sm:float-right sm:mb-3 sm:ml-8 sm:mr-0 sm:w-64">
                    <Image
                      src={DATA.avatarUrl}
                      alt="Omkar Wagholikar speaking at a podium during a talk"
                      width={640}
                      height={640}
                      priority
                      className="aspect-square w-full rotate-[1.5deg] rounded-2xl border-2 border-card object-cover shadow-xl ring-1 ring-border transition-transform duration-500 hover:rotate-0"
                    />
                  </figure>
                  <Markdown className="prose max-w-full text-pretty bg-transparent text-muted-foreground dark:prose-invert prose-p:my-0 prose-p:mb-3 prose-p:text-sm prose-p:leading-6 prose-strong:text-foreground">
                    {DATA.summary}
                  </Markdown>
                </div>
              </ShineBorder>
            </BlurFade>

            <BlurFade delay={D * 3}>
              <div className="flex flex-wrap gap-3 text-sm">
                <Link
                  href="#projects"
                  className="rounded-full bg-foreground px-4 py-2 font-medium text-background transition-transform hover:-translate-y-0.5"
                >
                  See my work
                </Link>
                <Link
                  href="/resume.pdf"
                  className="rounded-full border px-4 py-2 font-medium transition-colors hover:bg-muted"
                >
                  Resume ↗︎
                </Link>
              </div>
            </BlurFade>
          </section>

          {/* WORK */}
          <section id="work" aria-labelledby="work-title">
            <SectionHeading
              index="02"
              eyebrow="Work"
              title={<span id="work-title">Where I&apos;ve worked</span>}
              lead="What I owned and what moved, role by role."
            />
            <SubHeading className="!mt-0">Experience</SubHeading>
            <div className="space-y-6">{DATA.work.slice(0, 3).map((w, i) => job(w, i))}</div>
            <ShowMore label={`Show ${DATA.work.length - 3} earlier roles`}>
              <div className="space-y-6">{DATA.work.slice(3).map((w, i) => job(w, i, 3))}</div>
            </ShowMore>

            <SubHeading>Education</SubHeading>
            <div className="space-y-4">
              {DATA.education.map((e) => (
                <BlurFade key={e.school} inView>
                  <EducationCard
                    href={e.href}
                    logoUrl={e.logoUrl}
                    school={e.school}
                    degree={e.degree}
                    period={`${e.start} - ${e.end}`}
                  />
                </BlurFade>
              ))}
            </div>
            <div className="mt-4">
              <Certifications items={DATA.certifications} />
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects" aria-labelledby="projects-title">
            <SectionHeading
              index="03"
              eyebrow="Projects"
              title={
                <Link href="/labs/" className="group/labs inline-flex items-center gap-3 rounded-md outline-offset-4">
                  {/* marker stroke under the words; it fills up on hover */}
                  <span
                    id="projects-title"
                    className="bg-[linear-gradient(hsl(var(--brand)/0.22),hsl(var(--brand)/0.22))] bg-[length:100%_38%] bg-[position:0_90%] bg-no-repeat px-1 -mx-1 transition-[background-size] duration-300 group-hover/labs:bg-[length:100%_100%]"
                  >
                    Things I&apos;ve built
                  </span>
                  <span className="sr-only">(open the labs)</span>
                  <span
                    aria-hidden
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[hsl(var(--brand)/0.45)] bg-[hsl(var(--brand)/0.08)] px-3 py-1.5 text-base leading-none text-[hsl(var(--brand))] transition-all duration-300 group-hover/labs:translate-x-1 group-hover/labs:shadow-md"
                  >
                    <FlaskConical className="size-[18px]" />→
                  </span>
                </Link>
              }
              lead="Three flagship projects first. Pause on one to expand it, click to open the source. The title opens the labs, where some run in your browser."
            />
            <BlurFade inView>
              <ol className="space-y-3">{featured.map((p, i) => row(p, i + 1))}</ol>
            </BlurFade>
            <ShowMore label={`Show ${more.length} more projects`}>
              <ol className="space-y-3">{more.map((p, i) => row(p, featured.length + i + 1))}</ol>
            </ShowMore>
          </section>

          {/* CONTRIBUTIONS: open source + research */}
          <section id="contributions" aria-labelledby="contrib-title">
            <SectionHeading
              index="04"
              eyebrow="Contributions"
              title={<span id="contrib-title">Open source &amp; research</span>}
              lead="Code merged into public projects, and papers I have co-authored."
            />
            <SubHeading aside={`${mergedPRs} merged PRs`}>Open source</SubHeading>
            <OpenSource stars={ossStars} />
            <ShowMore label="Show last year's GitHub activity" hideLabel="Hide activity">
              <ContributionGraph />
            </ShowMore>

            <SubHeading aside={`${research.length} papers`}>Research</SubHeading>
            <ResearchList items={research.slice(0, 3)} />
            <ShowMore label={`Show ${research.length - 3} more papers`}>
              <ResearchList items={research.slice(3)} start={4} />
            </ShowMore>
          </section>

          {/* WRITING & TALKS */}
          <section id="writing" aria-labelledby="writing-title">
            <SectionHeading
              index="05"
              eyebrow="Writing & Talks"
              title={<span id="writing-title">Writing and talks</span>}
              lead="Long-form explainers on Medium, and where I have spoken or competed."
            />
            <SubHeading>Blog series</SubHeading>
            <BlurFade inView>
              <WritingSeries />
            </BlurFade>
            <p className="mt-4 text-sm text-muted-foreground">
              More on{" "}
              <a
                className="underline underline-offset-4"
                href="https://medium.com/@Omkar-Wagholikar"
                target="_blank"
                rel="noreferrer"
              >
                Medium ↗︎
              </a>
            </p>

            <SubHeading>Talks, hackathons &amp; competitions</SubHeading>
            <BlurFade inView>
              <ul className="mb-4 ml-4 divide-y divide-dashed border-l">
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
            </BlurFade>
          </section>

          {/* CONTACT */}
          <section id="contact" aria-labelledby="contact-title" className="pb-16 text-center">
            <SectionHeading index="06" eyebrow="Contact" title={<span id="contact-title">Get in touch</span>} />
            <p className="mx-auto max-w-lg text-muted-foreground">
              Want to chat about backend systems, observability or open source? Send a{" "}
              <Link
                href={DATA.contact.social.Email.url}
                className="text-[hsl(var(--brand))] underline underline-offset-4"
              >
                mail
              </Link>{" "}
              and I&apos;ll reply as soon as I can.
            </p>
            <ul className="mt-6 flex flex-wrap items-center justify-center gap-3 text-sm">
              {[
                { label: "GitHub", href: DATA.contact.social.GitHub.url },
                { label: "LinkedIn", href: DATA.contact.social.LinkedIn.url },
                { label: "Email", href: DATA.contact.social.Email.url },
              ].map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border bg-card px-4 py-2 font-medium transition-all hover:-translate-y-0.5 hover:shadow-md"
                  >
                    {l.label}
                    <span aria-hidden>↗︎</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </>
  );
}
