"use client";

import { useRepoStars } from "@/lib/live-stars";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

interface Props {
  index: number;
  /** Colour block the row fills with when it opens, such as "tone-pink". */
  tone: string;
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
export function ProjectRow({ index, tone, title, href, description, dates, tags, image, links, stars: buildStars, repo, language }: Props) {
  const stars = useRepoStars(repo, buildStars);
  const flip = index % 2 === 0; // alternate image side: odd rows image-left, even rows image-right
  const [open, setOpen] = useState(false);
  const stats = [
    ["Year", dates],
    stars && stars > 0 ? ["Stars", `${stars.toLocaleString("en-US")}`] : null,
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
      className={cn("group relative isolate overflow-hidden rounded-2xl bg-card px-5", open && tone)}
    >
      {/* the closed colour wipes away to show the tone underneath */}
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-10 origin-right transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
          open ? "scale-x-0" : "scale-x-100",
        )}
        style={{ background: "var(--row-closed)" }}
      />
      <Link href={href ?? "#"} target="_blank" rel="noreferrer" className="grid grid-cols-[3.25rem_1fr] gap-x-4 pt-5 -outline-offset-4">
        <span
          className={cn(
            tone,
            "grid size-[3.25rem] place-items-center rounded-full font-funk text-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1.3,.36,1)] motion-reduce:transform-none",
            open && "-rotate-12 scale-110",
          )}
        >
          {index}
        </span>
        <span className="min-w-0">
          <span className="flex items-center gap-3">
            <span
              className={cn(
                "font-display text-xl font-bold underline decoration-2 underline-offset-4 transition-colors",
                open ? "decoration-[hsl(var(--brand))]" : "decoration-foreground/40",
              )}
            >
              {title}
            </span>
            <span aria-hidden className="flex-1" />
            <span aria-hidden className={cn("text-lg leading-none transition-transform duration-300", open && "translate-x-1")}>
              →
            </span>
          </span>
          <span className="mt-1.5 block max-w-[68ch] text-pretty text-[15px] leading-relaxed text-muted-foreground transition-colors duration-300">
            {description}
          </span>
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
          <div className="pb-5 pt-1 sm:pl-[4.25rem]">
            <div aria-hidden className="mb-5 mt-3 border-t" />
            <div
              className={cn("grid items-stretch gap-6", flip ? "md:grid-cols-[minmax(0,1fr)_18rem]" : "md:grid-cols-[18rem_minmax(0,1fr)]")}
            >
              {/* preview */}
              <div className={cn("group/frame relative", flip && "md:order-2")}>
                <div className="flex h-full flex-col overflow-hidden rounded-lg">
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
                      <div className="grid size-full place-items-center bg-muted/50 font-display text-5xl font-bold text-[hsl(var(--brand))]">
                        {title[0]}
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* details */}
              <div className={cn("flex min-w-0 flex-col gap-5", flip && "md:order-1")}>
                <dl className="grid gap-4" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
                  {stats.map(([label, value]) => (
                    <div key={label} className="min-w-0">
                      <dt className="text-sm text-muted-foreground">{label}</dt>
                      <dd className="text-[15px] font-medium leading-snug">{value}</dd>
                    </div>
                  ))}
                </dl>

                <div>
                  <p className="text-sm text-muted-foreground">Built with</p>
                  <p className="text-[15px] font-medium leading-snug">{tags.join(", ")}</p>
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
                          "inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium transition-all hover:-translate-y-0.5",
                          i === 0
                            ? "bg-foreground text-background hover:shadow-md"
                            : "border bg-background hover:border-[hsl(var(--brand)/0.5)] hover:bg-[hsl(var(--brand)/0.06)]",
                        )}
                      >
                        {l.icon}
                        {l.type}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={cn("transition-[padding] duration-500", open ? "pb-0" : "pb-5")} />
    </li>
  );
}
