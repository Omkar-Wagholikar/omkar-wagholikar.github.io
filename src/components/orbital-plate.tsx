"use client";

import { T } from "./language";

import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { DraftIcon } from "./draft-icon";
import { EngravedSphere } from "./engraved-sphere";
import { Pause, Play } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

export function OrbitalPlate() {
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(motion.matches);
    update();
    motion.addEventListener("change", update);
    return () => motion.removeEventListener("change", update);
  }, []);

  return (
    <figure className="orbital">
      <Link className="orbit-art" href="/labs/orbital8/" aria-label="Open Orbital8, an eight-body gravity simulator">
        <svg aria-hidden viewBox="-270 -224 540 448" fill="none" stroke="currentColor" className="absolute inset-0 w-full">
          <g opacity=".33" strokeWidth=".75">
            <path d="M-199-26V-192M199-26V-192M-199-182H-94M94-182H199M-208 143H-105M-208 0V143" />
            <path d="M-182-200H182V200H-182Z" strokeDasharray="1 6" />
            <circle cx="1" cy="-.65" r="200.5" />
            <ellipse rx="230" ry="82" transform="rotate(-28)" />
            <path d="M-231 123L231-123M-99-186L99 186" strokeDasharray="10 4 2 4" />
          </g>
          <g opacity=".63" strokeWidth=".85">
            <circle r="199" />
            <circle r="178" strokeDasharray="1 4" />
            <circle r="106" strokeDasharray="5 6" />
            <circle r="69" strokeDasharray="1 4" />
            <path d="M-251 0H251M0-218V218" strokeDasharray="8 3 1 3" />
            {Array.from({ length: 120 }, (_, i) => (
              <path key={i} d={i % 10 === 0 ? "M0-199v12" : "M0-199v4"} transform={`rotate(${3 * i})`} />
            ))}
          </g>
          <path d="M-251-5V5M251-5V5M-5-218H5M-5 218H5" />
          <g stroke="var(--red)" strokeWidth="1.15">
            <path d="M-199-182l10-3v6zM199-182l-10-3v6z" fill="var(--red)" />
            <path d="M-216 0h16m-8-8V8M-216 143h16m-8-8v16M-249 190h70l46-46" />
            <path d="M199 0A199 199 0 0 0 176-93M157-83l39-21h57" />
            <circle cx="157" cy="-83" r="3" fill="var(--paper)" />
          </g>
          <g fill="currentColor" stroke="none" fontSize="13" fontFamily="var(--font-mono)">
            <text x="-244" y="181">R</text>
            <text x="204" y="-114">28°</text>
            <text x="237" y="-12">+x</text>
            <text x="12" y="-202">+y</text>
            <text x="225" y="186" textAnchor="end">N = 8</text>
          </g>
          <g opacity=".55" transform="translate(209 152)">
            {Array.from({length: 10}, (_, i) => <path key={i} d="M0 0l-8 13" transform={`translate(${i*4-18} 0)`} />)}
          </g>
        </svg>
        <EngravedSphere paused={paused} />
        <OrbitalDemo bare paused={paused} className="absolute inset-0 h-full" />
      </Link>
      <figcaption>
        <Link href="/labs/orbital8/">
          <span className="folio">Fig. 01</span> Orbital8 <DraftIcon name="arrow" size={16} />
        </Link>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? <Play aria-hidden size={13} /> : <Pause aria-hidden size={14} />}
          <T>{paused ? "Play simulation" : "Pause simulation"}</T>
        </button>
      </figcaption>
    </figure>
  );
}
