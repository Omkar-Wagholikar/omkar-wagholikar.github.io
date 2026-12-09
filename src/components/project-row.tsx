"use client";

import { Badge } from "@/components/ui/badge";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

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

const POP_W = 380;
const POP_H = 440; // approximate; used only to decide whether to flip above the row

export function ProjectRow({ index, title, href, description, dates, tags, image, links, stars, language }: Props) {
  const rowRef = useRef<HTMLLIElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>();
  const [pop, setPop] = useState<{ top: number; left: number } | null>(null);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const show = useCallback(() => {
    if (!window.matchMedia("(hover: hover) and (min-width: 1024px)").matches) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      const r = rowRef.current?.getBoundingClientRect();
      if (!r) return;
      const left = Math.min(Math.max(12, r.left + 48), window.innerWidth - POP_W - 12);
      const below = r.bottom + 8;
      const top = below + POP_H < window.innerHeight ? below : Math.max(12, r.top - POP_H - 8);
      setPop({ top, left });
    }, 150);
  }, []);
  const hide = useCallback(() => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setPop(null), 120);
  }, []);
  useEffect(() => {
    const off = () => setPop(null);
    window.addEventListener("scroll", off, { passive: true });
    return () => {
      window.removeEventListener("scroll", off);
      clearTimeout(timer.current);
    };
  }, []);

  return (
    <li
      ref={rowRef}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
      className="group rounded-xl border bg-card px-5 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
    >
      <Link href={href ?? "#"} target="_blank" rel="noreferrer" className="grid grid-cols-[2.5rem_1fr] gap-x-4 py-4 outline-offset-4">
        <span className="pt-0.5 font-mono text-sm text-muted-foreground tabular-nums">{String(index).padStart(2, "0")}</span>
        <span className="min-w-0">
          <span className="flex items-center gap-3">
            <span className="font-medium underline decoration-foreground/40 underline-offset-4 transition-colors group-hover:decoration-[hsl(var(--brand))]">
              {title}
            </span>
            <span aria-hidden className="h-px flex-1 border-t border-dotted border-muted-foreground/50" />
            <span aria-hidden className="text-lg leading-none transition-transform duration-200 group-hover:translate-x-1">→</span>
          </span>
          <span className="mt-2 line-clamp-2 block text-pretty text-sm leading-relaxed text-muted-foreground">{description}</span>
        </span>
      </Link>

      {mounted &&
        pop &&
        createPortal(
          <div
            role="tooltip"
            onMouseEnter={() => clearTimeout(timer.current)}
            onMouseLeave={hide}
            style={{ top: pop.top, left: pop.left, width: POP_W }}
            className="fixed z-40 animate-in fade-in-0 zoom-in-95 overflow-hidden rounded-xl border bg-popover text-popover-foreground shadow-2xl duration-150"
          >
            {image && <Image src={image} alt="" width={720} height={400} className="h-44 w-full object-cover object-top" />}
            <div className="space-y-3 p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h4 className="font-display text-base font-semibold leading-tight">{title}</h4>
                  <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">{dates}</p>
                </div>
                {typeof stars === "number" && (
                  <span className="shrink-0 font-mono text-xs text-muted-foreground" title="GitHub stars">★ {stars}</span>
                )}
              </div>
              <p className="text-pretty text-xs leading-relaxed text-muted-foreground">{description}</p>
              <div className="flex flex-wrap gap-1">
                {tags.map((t) => (
                  <Badge key={t} variant="secondary" className="rounded-full px-2 py-0 text-[10px] font-normal">{t}</Badge>
                ))}
              </div>
              <div className="flex items-center justify-between pt-1">
                <div className="flex flex-wrap gap-1.5">
                  {links?.map((l, i) => (
                    <Link key={i} href={l.href} target="_blank">
                      <Badge variant="outline" className="flex gap-1.5 rounded-full px-2.5 py-0.5 text-[10px] font-normal">
                        {l.icon}
                        {l.type}
                      </Badge>
                    </Link>
                  ))}
                </div>
                {language && <span className="text-[10px] text-muted-foreground">{language}</span>}
              </div>
            </div>
          </div>,
          document.body,
        )}
    </li>
  );
}
