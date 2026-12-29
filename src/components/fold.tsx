"use client";
import { T } from "@/components/language";

import { cn } from "@/lib/utils";
import { useId, useState } from "react";

/** Boxed accordion: same look as the blog series. `flush` removes the inner padding for list content. */
export function Fold({
  title,
  blurb,
  meta,
  flush = false,
  children,
}: {
  title: string;
  blurb?: string;
  meta?: string;
  flush?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const id = useId();
  return (
    <div className="border-t" data-card>
      <h3>
        <button
          id={`${id}-btn`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center gap-3 py-5 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-display text-2xl font-medium"><T>{title}</T></span>
            {blurb && <span className="mt-1 block text-base text-muted-foreground">{blurb}</span>}
          </span>
          {meta && <span className="folio shrink-0 text-muted-foreground"><T>{meta}</T></span>}
          <svg
            aria-hidden
            viewBox="0 0 24 24"
            className={cn("size-5 shrink-0 transition-transform duration-300", open && "rotate-180")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </button>
      </h3>
      <div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-btn`}
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-300 ease-out",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className={cn("border-t", !flush && "p-5")}>{children}</div>
        </div>
      </div>
    </div>
  );
}
