"use client";
import { LanguageSelect, useTranslation } from "@/components/language";

import { SECTIONS } from "@/data/extras";
import { DATA } from "@/data/resume";
import { ChevronsLeftRight, ChevronsRightLeft, Menu, X } from "lucide-react";
import { DraftIcon } from "./draft-icon";
import { ModeToggle } from "./mode-toggle";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Masthead() {
  const t = useTranslation();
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
        <Link className="labs-button" href="/labs/" prefetch={false} onClick={() => setOpen(false)}>
          <DraftIcon name="labs" /> {t("Labs")}
        </Link>
        <div className="header-tools">
          <a className="location folio" href={DATA.locationLink} target="_blank" rel="noreferrer">
            <DraftIcon name="pin" size={17} /> {t("India")}
          </a>
          <LanguageSelect onOpen={() => setOpen(false)} />
        </div>
        <button
          ref={toggle}
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden size={18} /> : <Menu aria-hidden size={18} />} {t("Menu")}
        </button>
        <nav id="sections" aria-label={t("Site sections")} data-open={open} data-compact={compact}>
          {SECTIONS.map(({ id, label: original }) => {
            const label = t(original);
            return (
              <a
                key={id}
                href={`#${id}`}
                aria-current={active === id ? "location" : undefined}
                aria-label={label}
                title={compact ? label : undefined}
                onClick={() => setOpen(false)}
              >
                <DraftIcon name={id} />
                <span>{label}</span>
              </a>
            );
          })}
          <button
            className="compact-toggle"
            onClick={toggleCompact}
            aria-pressed={compact}
            aria-label={t("Compact navigation")}
            title={t(compact ? "Show section names" : "Show icons only")}
          >
            {compact ? <ChevronsLeftRight size={17} aria-hidden /> : <ChevronsRightLeft size={17} aria-hidden />}
          </button>
        </nav>
        <ModeToggle className="theme-switch" />
      </div>
    </header>
  );
}
