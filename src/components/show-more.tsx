"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";

/** Reveals extra content below a list. The rest stays out of the tab order while closed. */
export function ShowMore({
  label,
  hideLabel = "Show fewer",
  children,
}: {
  label: string;
  hideLabel?: string;
  children: React.ReactNode;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div>
      <div
        className={cn(
          "grid transition-[grid-template-rows,visibility] duration-500 ease-out",
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <div className="pt-3">{children}</div>
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="mt-5 flex items-center gap-2 rounded-full border-2 border-[hsl(var(--brand))] px-4 py-2 text-sm font-semibold text-[hsl(var(--brand))] transition-colors hover:bg-[hsl(var(--brand))] hover:text-background"
      >
        {open ? hideLabel : label}
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={cn("size-4 transition-transform duration-300", open && "rotate-180")}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
    </div>
  );
}
