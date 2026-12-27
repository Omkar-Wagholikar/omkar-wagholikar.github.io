"use client";

import { useRepoStars } from "@/lib/live-stars";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  index: number;
  title: string;
  href?: string;
  description: string;
  dates: string;
  tags: readonly string[];
  image?: string;
  links?: readonly { icon: React.ReactNode; type: string; href: string }[];
  stars?: number;
  /** "owner/name", so the star count can be refreshed live. */
  repo?: string;
  language?: string | null;
}

const OPEN_DELAY = 350; // hover and wait
const CLOSE_DELAY = 150;

/** A numbered project tile that expands in place on hover (after a short wait) or keyboard focus,
 *  and contracts again when the pointer or focus moves elsewhere. */
export function ProjectRow({ index, title, href, description, dates, tags, image, links, stars: buildStars, repo, language }: Props) {
  const stars = useRepoStars(repo, buildStars);
  const flip = index % 2 === 0; // alternate image side: odd rows image-left, even rows image-right
  const [open, setOpen] = useState(false);
  const shortUrl = (links?.[0]?.href ?? href ?? "").replace(/^https?:\/\//, "").replace(/\/$/, "");
  const stats = [
    ["Year", dates],
    stars && stars > 0 ? ["Stars", `★ ${stars.toLocaleString("en-US")}`] : null,
    language ? ["Language", language] : null,
  ].filter(Boolean) as [string, string][];
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const schedule = useCallback((next: boolean, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  }, []);

  const onEnter = () => {
    // Touch devices have no hover; they just open the project link.
    if (window.matchMedia("(hover: hover)").matches) schedule(true, OPEN_DELAY);
  };

  return (
    <li
      onMouseEnter={onEnter}
      onMouseLeave={() => schedule(false, CLOSE_DELAY)}
      onFocus={() => schedule(true, 0)}
      onBlur={(e) => {
        // Contract only when focus leaves the whole tile
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) schedule(false, 0);
      }}
      onKeyDown={(e) => e.key === "Escape" && schedule(false, 0)}
      className={cn(
        "group rounded-xl border bg-card px-5 transition-all duration-300",
        open ? "shadow-lg" : "hover:shadow-md",
      )}
    >
      <Link href={href ?? "#"} target="_blank" rel="noreferrer" className="grid grid-cols-[2.5rem_1fr] gap-x-4 pt-4 outline-offset-4">
        <span className="pt-0.5 font-mono text-sm tabular-nums text-muted-foreground">{String(index).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="flex items-center gap-3">
            <span
              className={cn(
                "font-medium underline underline-offset-4 transition-colors",
                open ? "decoration-[hsl(var(--brand))]" : "decoration-foreground/40",
              )}
            >
              {title}
            </span>
            <span aria-hidden className="h-px flex-1 border-t border-dotted border-muted-foreground/50" />
            <span aria-hidden className={cn("text-lg leading-none transition-transform duration-300", open && "translate-x-1")}>→</span>
          </span>
          <span className="mt-2 block text-pretty text-sm leading-relaxed text-muted-foreground">{description}</span>
        </span>
      </Link>

      {/* Expanding details. Invisible while closed, so its links are not tabbable. */}
      <div
        className={cn(
          "grid transition-[grid-template-rows,opacity,visibility] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
          open ? "visible grid-rows-[1fr] opacity-100" : "invisible grid-rows-[0fr] opacity-0",
        )}
      >
        <div className="overflow-hidden">
          <div className="pb-5 pt-1 sm:pl-[3.5rem]">
            <div aria-hidden className="mb-5 border-t border-dashed" />
            <div className={cn("grid items-stretch gap-6", flip ? "md:grid-cols-[minmax(0,1fr)_18rem]" : "md:grid-cols-[18rem_minmax(0,1fr)]")}>
              {/* preview in a small browser frame */}
              <div className={cn("group/frame relative", flip && "md:order-2")}>
                <div className="flex h-full flex-col overflow-hidden rounded-xl border bg-muted/40 shadow-sm">
                  <div className="flex items-center gap-1.5 border-b bg-muted/60 px-3 py-2">
                    <span aria-hidden className="size-2 rounded-full bg-foreground/15" />
                    <span aria-hidden className="size-2 rounded-full bg-foreground/15" />
                    <span aria-hidden className="size-2 rounded-full bg-foreground/15" />
                    <span className="ml-2 min-w-0 flex-1 truncate rounded-md bg-background/70 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
                      {shortUrl}
                    </span>
                  </div>
                  <div className="relative min-h-[10.5rem] flex-1 bg-[hsl(220_14%_96.5%)] dark:bg-[hsl(40_14%_84%)]">
                    {image ? (
                      <Image
                        src={image}
                        alt={`${title} preview`}
                        width={680}
                        height={408}
                        className="absolute inset-0 size-full object-cover object-top transition-transform duration-700 group-hover/frame:scale-[1.04] motion-reduce:transform-none"
                      />
                    ) : (
                      <div className="grid size-full place-items-center bg-muted/50 font-display text-5xl font-bold text-[hsl(var(--brand))]">{title[0]}</div>
                    )}
                  </div>
                </div>
              </div>

              {/* details */}
              <div className={cn("flex min-w-0 flex-col gap-5", flip && "md:order-1")}>
                <dl className="grid divide-x divide-dashed overflow-hidden rounded-lg border bg-background/50" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
                  {stats.map(([label, value]) => (
                    <div key={label} className="min-w-0 px-3.5 py-2.5">
                      <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{label}</dt>
                      <dd className="mt-1 font-display text-sm font-semibold leading-snug">
                        {value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">Built with</p>
                  <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Technologies">
                    {tags.map((t) => (
                      <li key={t} className="rounded-md border border-[hsl(var(--brand)/0.35)] bg-[hsl(var(--brand)/0.08)] px-2 py-0.5 text-[11px] font-medium text-[hsl(var(--brand))]">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>

                {links && links.length > 0 && (
                  <div className="mt-auto flex flex-wrap gap-2">
                    {links.map((l, i) => (
                      <Link
                        key={i}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className={cn(
                          "inline-flex items-center gap-2 rounded-md px-3.5 py-1.5 text-sm font-medium transition-all hover:-translate-y-0.5",
                          i === 0
                            ? "bg-foreground text-background hover:shadow-md"
                            : "border bg-background hover:border-[hsl(var(--brand)/0.5)] hover:bg-[hsl(var(--brand)/0.06)]",
                        )}
                      >
                        {l.icon}
                        {l.type}
                        <span aria-hidden className="opacity-60">↗&#xFE0E;</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={cn("transition-[padding] duration-500", open ? "pb-0" : "pb-4")} />
    </li>
  );
}
