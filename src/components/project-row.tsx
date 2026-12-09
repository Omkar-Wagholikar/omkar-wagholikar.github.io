"use client";

import { Badge } from "@/components/ui/badge";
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
  language?: string | null;
}

const OPEN_DELAY = 350; // hover and wait
const CLOSE_DELAY = 150;

/** A numbered project tile that expands in place on hover (after a short wait) or keyboard focus,
 *  and contracts again when the pointer or focus moves elsewhere. */
export function ProjectRow({ index, title, href, description, dates, tags, image, links, stars, language }: Props) {
  const [open, setOpen] = useState(false);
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
          <div className="grid gap-4 pb-4 pl-[3.5rem] pt-4 sm:grid-cols-[11rem_1fr]">
            {image ? (
              <Image
                src={image}
                alt=""
                width={440}
                height={280}
                className="aspect-[16/10] w-full rounded-lg border object-cover object-top"
              />
            ) : null}
            <div className={cn("flex min-w-0 flex-col gap-3", !image && "sm:col-span-2")}>
              <p className="font-mono text-[11px] text-muted-foreground">
                {[dates, stars && stars > 0 ? `★ ${stars}` : null, language].filter(Boolean).join("  ·  ")}
              </p>
              <div className="flex flex-wrap gap-1">
                {tags.map((t) => (
                  <Badge key={t} variant="secondary" className="rounded-full px-2 py-0 text-[10px] font-normal">
                    {t}
                  </Badge>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {links?.map((l, i) => (
                  <Link key={i} href={l.href} target="_blank">
                    <Badge variant="outline" className="flex gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-normal">
                      {l.icon}
                      {l.type}
                    </Badge>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className={cn("transition-[padding] duration-500", open ? "pb-0" : "pb-4")} />
    </li>
  );
}
