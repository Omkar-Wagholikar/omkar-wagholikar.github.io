"use client";

import { T } from "./language";

import { OrbitalDemo } from "@/components/labs/orbital-demo";
import { ArrowUpRight, Pause, Play } from "lucide-react";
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
          <g opacity=".5" strokeWidth=".8">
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
          <g fill="currentColor" stroke="none" fontSize="15" fontStyle="italic">
            <text x="243" y="-12">x</text>
            <text x="12" y="-204">y</text>
          </g>
        </svg>
        <OrbitalDemo bare paused={paused} className="absolute inset-0 h-full" />
      </Link>
      <figcaption>
        <Link href="/labs/orbital8/">
          <span className="folio">Fig. 01</span> Orbital8 <ArrowUpRight aria-hidden size={16} />
        </Link>
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? <Play aria-hidden size={13} /> : <Pause aria-hidden size={14} />}
          <T>{paused ? "Play simulation" : "Pause simulation"}</T>
        </button>
      </figcaption>
    </figure>
  );
}
