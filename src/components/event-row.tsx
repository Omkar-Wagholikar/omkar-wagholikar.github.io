"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

interface Props {
  title: string;
  heading: ReactNode;
  gallery: ReactNode;
  children: ReactNode;
}

export function EventRow({ title, heading, gallery, children }: Props) {
  const id = useId();
  const [mode, setMode] = useState<"closed" | "preview" | "open">("closed");
  const timer = useRef<number>();
  const expanded = mode !== "closed";

  function cancelPreview() {
    window.clearTimeout(timer.current);
  }

  useEffect(() => cancelPreview, []);

  return (
    <li
      onPointerEnter={event => {
        if (event.pointerType !== "mouse" || expanded) return;
        timer.current = window.setTimeout(() => setMode("preview"), 160);
      }}
      onPointerLeave={() => {
        cancelPreview();
        setMode(current => current === "preview" ? "closed" : current);
      }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          cancelPreview();
          setMode("closed");
        }
      }}
    >
      <div className="event-copy">
        <h4>
          {heading}
          <button
            type="button"
            aria-label={title}
            aria-controls={id}
            aria-expanded={expanded}
            onClick={() => {
              cancelPreview();
              setMode(expanded ? "closed" : "open");
            }}
          >
            <ChevronDown className="event-chevron" size={16} aria-hidden />
          </button>
        </h4>
        <div className="event-details" id={id} aria-hidden={!expanded}>
          <div>{children}</div>
        </div>
      </div>
      {gallery}
    </li>
  );
}
