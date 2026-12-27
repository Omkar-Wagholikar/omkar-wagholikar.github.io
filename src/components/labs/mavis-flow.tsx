"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const DUR = 7; // seconds per loop
const loop = { duration: DUR, repeat: Infinity, ease: "linear" as const };
// A fixed 7x7 pattern, so the "hidden watermark" looks like a QR code.
const QR = ["1110111", "1010101", "1110111", "0001000", "1101011", "0110100", "1011101"].join("").split("");

/** True once mounted if the visitor asked for less motion. The first render must match the server's, which can't know. */
function useStill() {
  const [still, setStill] = useState(false);
  useEffect(() => setStill(window.matchMedia("(prefers-reduced-motion: reduce)").matches), []);
  return still;
}

function Picture({ qr }: { qr?: boolean }) {
  const reduce = useStill();
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg border bg-gradient-to-br from-[#33477f] to-[#1d2747]">
      <span className="absolute left-1/2 top-[44%] aspect-square w-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#f0aa3c]" />
      <span className="absolute bottom-0 left-0 h-[28%] w-full bg-[#14203d]/70" />
      {qr && (
        <motion.div
          aria-hidden
          className="absolute inset-0 grid place-items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: reduce ? 0.5 : [0, 0, 0.6, 0.6, 0] }}
          transition={reduce ? { duration: 0 } : { ...loop, times: [0, 0.3, 0.4, 0.94, 1] }}
        >
          <div className="grid size-[58%] grid-cols-7 gap-px">
            {QR.map((c, i) => (
              <span key={i} className={c === "1" ? "bg-white" : "bg-transparent"} />
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

function Caption({ children }: { children: React.ReactNode }) {
  return <p className="mt-2 text-center font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">{children}</p>;
}

function Arrow({ label, delay, kind }: { label: string; delay: "embed" | "extract"; kind: "chip" | "dot" }) {
  const reduce = useStill();
  const embed = delay === "embed";
  return (
    <div className="flex w-12 flex-col items-center gap-1 sm:w-24">
      <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</span>
      <div className="relative h-px w-full border-t border-dashed border-[hsl(var(--brand)/0.6)]">
        <span aria-hidden className="absolute -right-0.5 top-0 -translate-y-[58%] leading-none text-[hsl(var(--brand))]">›</span>
        {!reduce && (
          <motion.span
            aria-hidden
            className={
              kind === "chip"
                ? "absolute -top-3 -translate-x-1/2 rounded-md bg-[hsl(var(--brand))] px-1.5 py-0.5 font-mono text-[10px] text-white dark:text-black"
                : "absolute -top-[5px] size-2.5 -translate-x-1/2 rounded-full bg-[hsl(var(--brand))]"
            }
            animate={
              embed
                ? { left: ["0%", "0%", "100%", "100%", "100%"], opacity: [0, 1, 1, 0, 0] }
                : { left: ["0%", "0%", "0%", "100%", "100%", "100%"], opacity: [0, 0, 1, 1, 0, 0] }
            }
            transition={{ ...loop, times: embed ? [0, 0.04, 0.3, 0.34, 1] : [0, 0.5, 0.52, 0.7, 0.74, 1] }}
          >
            {kind === "chip" ? "hello" : null}
          </motion.span>
        )}
      </div>
    </div>
  );
}

/** A looping picture of what the service does: text goes into an image, then comes back out. */
export function MavisFlow() {
  const reduce = useStill();
  return (
    <div
      className="grid grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-x-1 sm:gap-x-2"
      role="img"
      aria-label="An image gets the text hello hidden in it as a QR watermark, and the text is read back out of the marked image."
    >
      <Picture />
      <Arrow label="embed" delay="embed" kind="chip" />
      <Picture qr />
      <Arrow label="extract" delay="extract" kind="dot" />
      <div className="grid aspect-[4/3] w-full place-items-center rounded-lg border bg-background font-mono text-sm sm:text-base">
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: reduce ? 1 : [0, 0, 1, 1, 0] }}
          transition={reduce ? { duration: 0 } : { ...loop, times: [0, 0.72, 0.78, 0.95, 1] }}
        >
          hello<span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-foreground motion-reduce:animate-none" />
        </motion.span>
      </div>
      <Caption>Image</Caption>
      <span />
      <Caption>Marked PNG</Caption>
      <span />
      <Caption>Payload</Caption>
    </div>
  );
}
