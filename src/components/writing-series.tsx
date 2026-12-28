"use client";

import { writing } from "@/data/extras";
import { cn } from "@/lib/utils";
import { useState } from "react";

export function WritingSeries() {
  const [open, setOpen] = useState<string | null>(null);

  return (
    <div className="space-y-3">
      {writing.map((s) => {
        const isOpen = open === s.id;
        const panelId = `series-${s.id}`;
        return (
          <div key={s.id} className="overflow-hidden rounded-2xl border-2 bg-card transition-colors hover:border-[hsl(var(--brand))]" data-card>
            <h3>
              <button
                id={`${panelId}-btn`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : s.id)}
                className="flex w-full items-center gap-4 p-5 text-left"
              >
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-lg font-semibold">{s.title}</span>
                  </span>
                  <span className="mt-1 block text-sm text-muted-foreground">{s.blurb}</span>
                </span>
                <span className="shrink-0 text-sm text-muted-foreground">
                  {s.posts.length} {s.posts.length === 1 ? "post" : "posts"}
                </span>
                <svg
                  aria-hidden
                  viewBox="0 0 24 24"
                  className={cn("size-5 shrink-0 transition-transform duration-300", isOpen && "rotate-180")}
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
            {/* grid-rows trick animates height without measuring */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={`${panelId}-btn`}
              className={cn("grid transition-[grid-template-rows] duration-300 ease-out", isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
            >
              <div className="overflow-hidden">
                <ol className="border-t">
                  {s.posts.map((p) => (
                    <li key={p.href} className="border-b last:border-b-0">
                      <a
                        href={p.href}
                        target="_blank"
                        rel="noreferrer"
                        tabIndex={isOpen ? 0 : -1}
                        className="group flex items-center gap-4 px-5 py-3 text-sm transition-colors hover:bg-muted/60"
                      >
                        <span className="flex-1 font-medium group-hover:underline">{p.title}</span>
                        <span className="text-sm text-muted-foreground">{p.date}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
