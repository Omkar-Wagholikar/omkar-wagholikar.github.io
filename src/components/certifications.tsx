"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

type Cert = { name: string; href: string };

const issuer = (href: string) =>
  href.includes("coursera") ? "Coursera" : href.includes("credly") ? "Credly" : new URL(href).hostname.replace("www.", "");

export function Certifications({ items }: { items: readonly Cert[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="mt-4 overflow-hidden rounded-xl border bg-card transition-shadow hover:shadow-md" data-card>
      <h3>
        <button
          id="certifications-btn"
          aria-expanded={open}
          aria-controls="certifications-panel"
          onClick={() => setOpen((v) => !v)}
          className="flex w-full items-center gap-4 p-5 text-left"
        >
          <span className="min-w-0 flex-1">
            <span className="block font-display text-lg font-semibold">Certifications</span>
            <span className="mt-1 block text-sm text-muted-foreground">Courses and credentials, with links to verify each one.</span>
          </span>
          <span className="shrink-0 font-mono text-xs text-muted-foreground">{items.length} certificates</span>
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
        id="certifications-panel"
        role="region"
        aria-labelledby="certifications-btn"
        className={cn("grid transition-[grid-template-rows] duration-300 ease-out", open ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}
      >
        <div className="overflow-hidden">
          <ol className="border-t">
            {items.map((c, i) => (
              <li key={c.name} className="border-b last:border-b-0">
                <a
                  href={c.href}
                  target="_blank"
                  rel="noreferrer"
                  tabIndex={open ? 0 : -1}
                  className="group flex items-center gap-4 px-5 py-3 text-sm transition-colors hover:bg-muted/60"
                >
                  <span className="w-6 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                  <span className="flex-1 font-medium group-hover:underline">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{issuer(c.href)}</span>
                  <span aria-hidden className="transition-transform group-hover:translate-x-1">↗︎</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
