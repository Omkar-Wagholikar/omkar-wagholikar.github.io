"use client";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronRightIcon } from "lucide-react";
import Link from "next/link";
import React from "react";

const LAYER = "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.22,1,.36,1)]";

/** **bold** markers highlight the key figures. */
function Bold({ text }: { text: string }) {
  return (
    <>
      {text.split("**").map((part, i) =>
        i % 2 ? (
          <strong key={i} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </>
  );
}

/** Concise bullets: a small brand diamond with a soft halo. */
function Points({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-1 py-0.5 pl-1.5">
      {items.map((b) => (
        <li key={b} className="flex gap-2.5 text-pretty text-xs leading-snug text-foreground/75">
          <span
            aria-hidden
            className="mt-[0.45em] size-[5px] shrink-0 rotate-45 rounded-[1px] bg-[hsl(var(--brand))] shadow-[0_0_0_2.5px_hsl(var(--brand)/0.15)]"
          />
          <span>
            <Bold text={b} />
          </span>
        </li>
      ))}
    </ul>
  );
}

const HL = "linear-gradient(hsl(var(--brand) / 0.2), hsl(var(--brand) / 0.2))";

/** Full points. When `show` flips on, each line slides up and sharpens in turn, its diamond spins into
 *  place, and a highlighter sweeps behind the key phrases. */
function FullPoints({ items, show }: { items: readonly string[]; show: boolean }) {
  const reduce = useReducedMotion();
  const STEP = 0.11;
  return (
    <ul className="space-y-2 py-0.5 pl-1.5">
      {items.map((b, i) => {
        const d = reduce ? 0 : 0.15 + i * STEP;
        return (
          <motion.li
            key={b}
            className="flex gap-3 text-pretty text-xs leading-relaxed text-foreground/85 sm:text-[13px]"
            initial={false}
            animate={show ? { opacity: 1, y: 0, filter: "blur(0px)" } : { opacity: 0, y: reduce ? 0 : 10, filter: reduce ? "blur(0px)" : "blur(5px)" }}
            transition={show ? { delay: d, duration: reduce ? 0 : 0.5, ease: [0.22, 1, 0.36, 1] } : { duration: 0.15 }}
          >
            <motion.span
              aria-hidden
              className="mt-[0.5em] size-[6px] shrink-0 rounded-[1px] bg-[hsl(var(--brand))] shadow-[0_0_0_3px_hsl(var(--brand)/0.15)]"
              initial={false}
              animate={show ? { scale: 1, rotate: 45 } : { scale: 0, rotate: -135 }}
              transition={show && !reduce ? { delay: d + 0.05, type: "spring", stiffness: 380, damping: 14 } : { duration: 0 }}
            />
            <span>
              {b.split("**").map((part, j) =>
                j % 2 ? (
                  <motion.strong
                    key={j}
                    className="-mx-0.5 rounded-[2px] px-0.5 font-semibold text-foreground"
                    style={{ backgroundImage: HL, backgroundRepeat: "no-repeat", backgroundPosition: "0 88%" }}
                    initial={false}
                    animate={{ backgroundSize: show ? "100% 42%" : "0% 42%" }}
                    transition={show && !reduce ? { delay: d + 0.35 + j * 0.06, duration: 0.55, ease: "easeOut" } : { duration: 0 }}
                  >
                    {part}
                  </motion.strong>
                ) : (
                  part
                ),
              )}
            </span>
          </motion.li>
        );
      })}
    </ul>
  );
}

interface ResumeCardProps {
  logoUrl: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
  bullets?: readonly string[];
  /** Fuller points, revealed when the card is hovered (after a short wait) or focused. */
  details?: readonly string[];
}
export const ResumeCard = ({
  logoUrl,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
  bullets,
  details,
}: ResumeCardProps) => {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const [open, setOpen] = React.useState(false); // fuller points showing
  const timer = React.useRef<ReturnType<typeof setTimeout>>();
  React.useEffect(() => () => clearTimeout(timer.current), []);
  const schedule = (next: boolean, delay: number) => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(next), delay);
  };
  const canHover = () => typeof window !== "undefined" && window.matchMedia("(hover: hover)").matches;
  const showFull = open && !!details;

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    if (description) {
      e.preventDefault();
      setIsExpanded(!isExpanded);
    } else if (details && !canHover()) {
      // touch: no hover, so a tap toggles the fuller points
      e.preventDefault();
      setOpen((o) => !o);
    }
  };

  return (
    <Link
      href={href || "#"}
      className="block cursor-pointer"
      onClick={handleClick}
      onMouseEnter={() => details && canHover() && schedule(true, 350)}
      onMouseLeave={() => details && schedule(false, 150)}
      onFocus={() => details && schedule(true, 0)}
      onBlur={() => details && schedule(false, 0)}
      onKeyDown={(e) => e.key === "Escape" && schedule(false, 0)}
      {...(!description && href ? { target: "_blank", rel: "noreferrer" } : {})}
    >
      <Card className="flex">
        <div className="flex-none">
          <Avatar className="border size-12 m-auto bg-muted-background dark:bg-foreground">
            <AvatarImage
              src={logoUrl}
              alt={altText}
              className="object-contain"
            />
            <AvatarFallback>{altText[0]}</AvatarFallback>
          </Avatar>
        </div>
        <div className="flex-grow ml-4 items-center flex-col group">
          <CardHeader>
            <div className="flex items-center justify-between gap-x-2 text-base">
              <h3 className="inline-flex items-center justify-center font-semibold leading-none text-xs sm:text-sm">
                {title}
                {badges && (
                  <span className="inline-flex gap-x-1">
                    {badges.map((badge, index) => (
                      <Badge
                        variant="secondary"
                        className="align-middle text-xs"
                        key={index}
                      >
                        {badge}
                      </Badge>
                    ))}
                  </span>
                )}
                <ChevronRightIcon
                  className={cn(
                    "size-4 translate-x-0 transform opacity-0 transition-all duration-300 ease-out group-hover:translate-x-1 group-hover:opacity-100",
                    isExpanded || showFull ? "rotate-90" : "rotate-0"
                  )}
                />
              </h3>
              <div className="text-xs sm:text-sm tabular-nums text-muted-foreground text-right">
                {period}
              </div>
            </div>
            {subtitle && <div className="font-sans text-xs">{subtitle}</div>}
            {bullets && bullets.length > 0 && (
              <div className="mt-2">
                {/* concise points by default; they swap for the fuller points on hover */}
                <div className={cn(LAYER, showFull ? "grid-rows-[0fr] opacity-0" : "grid-rows-[1fr] opacity-100")}>
                  <div className="overflow-hidden">
                    <Points items={bullets} />
                  </div>
                </div>
                {details && (
                  <div className={cn(LAYER, showFull ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <div className="overflow-hidden">
                      <FullPoints items={details} show={showFull} />
                    </div>
                  </div>
                )}
              </div>
            )}
          </CardHeader>
          {description && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{
                opacity: isExpanded ? 1 : 0,

                height: isExpanded ? "auto" : 0,
              }}
              transition={{
                duration: 0.7,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="mt-2 text-xs sm:text-sm"
            >
              {description}
            </motion.div>
          )}
        </div>
      </Card>
    </Link>
  );
};
