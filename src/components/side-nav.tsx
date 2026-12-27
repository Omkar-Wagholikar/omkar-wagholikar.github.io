"use client";

import { BulletNode } from "@/components/bullets";
import { DotPattern } from "@/components/ui/dot-pattern";
import { SECTIONS } from "@/data/extras";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { Boxes, Briefcase, ChevronLeft, GitPullRequest, Mail, MapPin, PenLine, User, type LucideIcon } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

/** Shown in place of the section numbers when the rail is collapsed. */
const ICONS: Record<string, LucideIcon> = {
  about: User,
  work: Briefcase,
  projects: Boxes,
  contributions: GitPullRequest,
  writing: PenLine,
  contact: Mail,
};

export function SideNav() {
  const [active, setActive] = useState<string>(SECTIONS[0].id);
  const lockUntil = useRef(0);
  const itemRefs = useRef<Record<string, HTMLLIElement | null>>({});
  const listRef = useRef<HTMLOListElement | null>(null);
  const [markY, setMarkY] = useState<number | null>(null);
  const placed = useRef(false); // first placement is instant, later moves are animated
  const reduce = useReducedMotion();
  const [collapsed, setCollapsed] = useState(false);

  // The collapsed state lives on <html data-rail>, set before paint by a script in the layout.
  useEffect(() => {
    setCollapsed(document.documentElement.dataset.rail === "collapsed");
  }, []);
  const toggleRail = useCallback(() => {
    const next = document.documentElement.dataset.rail !== "collapsed";
    if (next) document.documentElement.dataset.rail = "collapsed";
    else delete document.documentElement.dataset.rail;
    try {
      localStorage.setItem("rail", next ? "collapsed" : "expanded");
    } catch {}
    setCollapsed(next);
  }, []);

  // Keep the marker on the centre of the active item, also when the list changes size
  // (the rail collapsing or expanding, the window getting taller or shorter).
  useEffect(() => {
    const ol = listRef.current;
    if (!ol) return;
    const update = () => {
      const li = itemRefs.current[active];
      if (li) setMarkY(li.offsetTop + li.offsetHeight / 2);
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(ol);
    const t = requestAnimationFrame(() => { placed.current = true; });
    return () => {
      ro.disconnect();
      cancelAnimationFrame(t);
    };
  }, [active]);

  // Scroll-spy: the section crossing the middle band of the viewport is "active".
  useEffect(() => {
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(
      (el): el is HTMLElement => !!el,
    );
    const atBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
    const last = SECTIONS[SECTIONS.length - 1].id;
    const io = new IntersectionObserver(
      (entries) => {
        if (Date.now() < lockUntil.current) return; // ignore while a click-scroll is animating
        if (atBottom()) return setActive(last); // short final section never reaches the middle band
        const hit = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: "-35% 0px -60% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    // Bottom of page: the last section may never cross the band.
    const onScroll = () => {
      if (Date.now() < lockUntil.current) return;
      if (atBottom()) setActive(last);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  // Honour an initial #hash
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id && SECTIONS.some((s) => s.id === id)) setActive(id);
  }, []);

  const go = useCallback((e: React.MouseEvent, id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    lockUntil.current = Date.now() + 900;
    setActive(id);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    history.replaceState(null, "", `#${id}`);
  }, []);

  return (
    <>
      {/* Desktop rail */}
      <aside
        aria-label="Site sections"
        className="fixed inset-y-0 left-0 z-20 hidden w-[var(--rail-w)] flex-col justify-between overflow-hidden px-10 pb-24 pt-12 transition-[width,padding] duration-300 ease-out motion-reduce:transition-none lg:flex [[data-rail=collapsed]_&]:px-3 [@media(max-height:820px)]:pb-24 [@media(max-height:820px)]:pt-10"
      >
        {/* a dashed edge that fades out top and bottom */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-px border-r border-dashed border-border [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
        />
        {/* barely-there dot grid, so the rail stays calm */}
        <DotPattern className="-z-10 opacity-20 blur-[0.6px] [mask-image:radial-gradient(ellipse_90%_70%_at_0%_40%,white,transparent_80%)]" />

        <div className="flex min-h-0 flex-1 flex-col">
          <Link href="#about" onClick={(e) => go(e, "about")} className="block">
            <div className="relative mb-5 size-12 [@media(max-height:860px)]:hidden">
              <span
                aria-hidden
                className="absolute -inset-1.5 animate-spin rounded-full border-2 border-dotted border-[hsl(var(--brand)/0.55)] [animation-duration:28s] motion-reduce:animate-none"
              />
              <div className="relative size-full overflow-hidden rounded-full border-2 border-card shadow-md ring-1 ring-border">
                <Image
                  src={DATA.avatarUrl}
                  alt=""
                  width={160}
                  height={160}
                  className="size-full object-cover"
                  style={{ objectPosition: "39% 47%", transform: "translate(11%, 3%) scale(2.3)", transformOrigin: "39% 47%" }}
                />
              </div>
            </div>
            <p className="font-serif text-[34px] font-semibold [[data-rail=collapsed]_&]:hidden leading-[1.1] tracking-tight [@media(max-height:780px)]:text-[28px]">{DATA.name}</p>
            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground [[data-rail=collapsed]_&]:hidden">
              Backend &amp; Application Engineer
            </p>
          </Link>

          <nav className="mt-10 [@media(max-height:820px)]:mt-7 [[data-rail=collapsed]_&]:mt-6 [[data-rail=collapsed]_&]:flex-1 [[data-rail=collapsed]_&]:pb-3">
            <ol ref={listRef} className="relative border-l-2 border-dotted border-[hsl(var(--brand)/0.45)] [[data-rail=collapsed]_&]:flex [[data-rail=collapsed]_&]:h-full [[data-rail=collapsed]_&]:flex-col [[data-rail=collapsed]_&]:justify-evenly">
              {/* solid fill: how far down the page you are */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute -left-[2px] top-0 w-[2px] rounded-full bg-[hsl(var(--brand))]"
                initial={false}
                animate={{ height: markY ?? 0 }}
                transition={
                  reduce || !placed.current
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 26, mass: 0.7 }
                }
              />
              {/* glowing marker that glides to the active item */}
              <motion.span
                aria-hidden
                className="pointer-events-none absolute -left-[6px] top-0 will-change-transform"
                initial={false}
                animate={{ y: (markY ?? 0) - 5, opacity: markY === null ? 0 : 1 }}
                transition={
                  reduce || !placed.current
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 220, damping: 26, mass: 0.7 }
                }
              >
                <span className="relative block size-[10px] rounded-full bg-[hsl(var(--brand))] shadow-[0_0_0_3px_hsl(var(--background))]" />
              </motion.span>

              {SECTIONS.map((s, i) => {
                const on = active === s.id;
                const Icon = ICONS[s.id];
                return (
                  <li key={s.id} ref={(el) => { itemRefs.current[s.id] = el; }} className="relative">
                    {/* dotted elbow from the line to the active label */}
                    <span
                      aria-hidden
                      className={cn(
                        "[[data-rail=collapsed]_&]:hidden absolute left-0 top-1/2 h-0 w-5 origin-left border-t-2 border-dotted border-[hsl(var(--brand))] transition-[transform,opacity] duration-500 ease-out will-change-transform",
                        on ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0",
                      )}
                    />
                    <a
                      href={`#${s.id}`}
                      onClick={(e) => go(e, s.id)}
                      aria-current={on ? "location" : undefined}
                      title={collapsed ? s.label : undefined}
                      aria-label={s.label}
                      className={cn(
                        "group flex items-baseline gap-3 py-2 pl-9 [[data-rail=collapsed]_&]:items-center [[data-rail=collapsed]_&]:pl-4 font-serif text-[19px] [@media(max-height:820px)]:py-[6px] font-medium leading-tight transition-[transform,color] duration-500 ease-out will-change-transform",
                        on ? "translate-x-1 text-foreground" : "text-muted-foreground hover:translate-x-0.5 hover:text-foreground",
                      )}
                    >
                      <span
                        className={cn(
                          "font-mono text-[10px] tabular-nums transition-colors [[data-rail=collapsed]_&]:hidden",
                          on ? "text-[hsl(var(--brand))]" : "opacity-50",
                        )}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {Icon && (
                        <Icon
                          aria-hidden
                          className={cn(
                            "hidden size-[18px] shrink-0 transition-colors [[data-rail=collapsed]_&]:block",
                            on ? "text-[hsl(var(--brand))]" : "opacity-70",
                          )}
                        />
                      )}
                      <span className="relative min-w-0 whitespace-nowrap [[data-rail=collapsed]_&]:invisible [[data-rail=collapsed]_&]:w-0">
                        {s.label}
                        <span
                          aria-hidden
                          className={cn(
                            "absolute -bottom-0.5 left-0 h-px w-full origin-left bg-[hsl(var(--brand)/0.6)] transition-transform duration-500 ease-out",
                            on ? "scale-x-100" : "scale-x-0",
                          )}
                        />
                      </span>
                    </a>
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>

        <div className="space-y-5">
          <div className="rounded-xl border bg-card/80 p-3.5 shadow-sm backdrop-blur-sm [@media(max-height:780px)]:hidden [[data-rail=collapsed]_&]:hidden">
            <p className="mb-2.5 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/80">
              <span aria-hidden className="relative flex size-1.5">
                <span className="absolute inset-0 animate-ping rounded-full bg-[hsl(var(--brand)/0.6)] [animation-duration:2.2s] motion-reduce:animate-none" />
                <span className="relative size-1.5 rounded-full bg-[hsl(var(--brand))]" />
              </span>
              Now
            </p>
            <ul className="space-y-2">
              {[
                ["Backend Engineer", "Intangles"],
                ["Master's in AI & ML", "BITS WILP"],
              ].map(([main, sub]) => (
                <li key={main} className="flex gap-2.5 font-serif text-[14px] leading-snug">
                  <BulletNode className="mt-[0.35em] size-[11px]" />
                  <span>
                    {main}
                    <span className="block font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">{sub}</span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <p className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground [[data-rail=collapsed]_&]:hidden">
            <MapPin aria-hidden className="size-4 text-[hsl(var(--brand))]" />
            India
          </p>
        </div>
      </aside>

      <button
        type="button"
        onClick={toggleRail}
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        aria-expanded={!collapsed}
        title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        className="fixed left-[calc(var(--rail-w)-0.875rem)] top-9 z-30 [[data-rail=collapsed]_&]:top-[6.75rem] [@media(max-height:860px)]:[[data-rail=collapsed]_&]:top-9 hidden size-7 place-items-center rounded-full border bg-card text-muted-foreground shadow-sm transition-[left,color,background-color] duration-300 ease-out hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring motion-reduce:transition-none lg:grid"
      >
        <ChevronLeft aria-hidden className="size-4 transition-transform duration-300 [[data-rail=collapsed]_&]:rotate-180" />
      </button>

      {/* Mobile / tablet: scrollable chip bar */}
      <nav
        aria-label="Site sections"
        className="sticky top-0 z-20 flex gap-2 overflow-x-auto border-b bg-background/80 px-4 py-2 backdrop-blur-md lg:hidden [scrollbar-width:none]"
      >
        {SECTIONS.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            onClick={(e) => go(e, s.id)}
            aria-current={active === s.id ? "location" : undefined}
            className={cn(
              "shrink-0 rounded-full border px-3 py-1 text-xs transition-colors",
              active === s.id ? "border-transparent bg-foreground text-background" : "text-muted-foreground",
            )}
          >
            {s.label}
          </a>
        ))}
      </nav>
    </>
  );
}
