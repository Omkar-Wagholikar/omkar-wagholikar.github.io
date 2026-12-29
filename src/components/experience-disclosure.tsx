"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export function ExperienceDisclosure({ summary, children }: { summary: ReactNode; children: ReactNode }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  // React 18 only renders the inert attribute when passed as a string.
  const interaction: Record<string, string> = open ? {} : { inert: "" };
  const preview = useRef<number>();
  const toggle = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);

  function cancelPreview() {
    window.clearTimeout(preview.current);
  }

  useEffect(() => cancelPreview, []);

  return (
    <article
      className="timeline experience"
      onPointerEnter={event => {
        if (event.pointerType !== "mouse" || open) return;
        // Don't expand every role when the pointer passes down the list.
        preview.current = window.setTimeout(() => setOpen(true), 160);
      }}
      onPointerLeave={event => {
        cancelPreview();
        if (event.pointerType === "mouse" && !panel.current?.contains(document.activeElement)) {
          setOpen(false);
        }
      }}
      onKeyDown={event => {
        if (event.key === "Escape" && open) {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <div className="experience-summary" id={id}>
        {summary}
        <button
          type="button"
          ref={toggle}
          aria-labelledby={id}
          aria-expanded={open}
          aria-controls={id + "-details"}
          onClick={() => {
            cancelPreview();
            setOpen(value => !value);
          }}
        >
          <span className="experience-mark" aria-hidden />
        </button>
      </div>
      <div
        className="experience-details"
        id={id + "-details"}
        ref={panel}
        aria-hidden={!open}
        {...interaction}
      >
        <div className="experience-body">{children}</div>
      </div>
    </article>
  );
}
