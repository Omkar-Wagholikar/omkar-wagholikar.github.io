"use client";

import { SECTIONS } from "@/data/extras";
import { DATA } from "@/data/resume";
import {
  Boxes,
  Briefcase,
  ChevronsLeftRight,
  ChevronsRightLeft,
  GitPullRequest,
  Globe2,
  Mail,
  Menu,
  PenLine,
  User,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const icons = {
  about: User,
  work: Briefcase,
  projects: Boxes,
  contributions: GitPullRequest,
  writing: PenLine,
  contact: Mail,
};

export function Masthead() {
  const [active, setActive] = useState<string>("about");
  const [open, setOpen] = useState(false);
  const [compact, setCompact] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Carry over the old sidebar preference to the compact section index.
  const toggleCompact = () => {
    setCompact(!compact);
    try {
      localStorage.setItem("rail", compact ? "expanded" : "collapsed");
    } catch {}
  };

  useEffect(() => {
    try {
      setCompact(localStorage.getItem("rail") === "collapsed");
    } catch {}
    const sections = SECTIONS.map(({ id }) => document.getElementById(id)!);
    const update = () => {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = sections.filter((el) => el.getBoundingClientRect().top <= window.innerHeight * 0.32);
      setActive(bottom ? "contact" : (current.at(-1)?.id ?? "about"));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <header
      className="masthead"
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="sheet mast-inner">
        <a className="monogram" href="#about" aria-label={DATA.name} onClick={() => setOpen(false)}>
          {DATA.name.split(" ")[0]}
          <span>.</span>
        </a>
        <a className="location folio" href={DATA.locationLink} target="_blank" rel="noreferrer">
          <Globe2 aria-hidden size={16} strokeWidth={1.5} /> Pune, India
        </a>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden size={18} /> : <Menu aria-hidden size={18} />} Menu
        </button>
        <nav id="sections" aria-label="Site sections" data-open={open} data-compact={compact}>
          {SECTIONS.map(({ id, label }) => {
            const Icon = icons[id];
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                aria-label={label}
                title={compact ? label : undefined}
                onClick={() => setOpen(false)}
              >
                <Icon size={18} aria-hidden />
                <span>{label}</span>
              </a>
            );
          })}
          <button
            className="compact-toggle"
            onClick={toggleCompact}
            aria-pressed={compact}
            aria-label="Compact navigation"
            title={compact ? "Show section names" : "Show icons only"}
          >
            {compact ? <ChevronsLeftRight size={17} aria-hidden /> : <ChevronsRightLeft size={17} aria-hidden />}
          </button>
        </nav>
      </div>
    </header>
  );
}
