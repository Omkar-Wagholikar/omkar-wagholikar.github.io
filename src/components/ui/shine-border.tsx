"use client";

import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

type TColorProp = string | string[];

interface ShineBorderProps {
  borderRadius?: number;
  borderWidth?: number;
  duration?: number;
  color?: TColorProp;
  className?: string;
  children: React.ReactNode;
}

/**
 * @name Shine Border
 * @description It is an animated background border effect component with easy to use and configurable props.
 * @param borderRadius defines the radius of the border.
 * @param borderWidth defines the width of the border.
 * @param duration defines the animation duration to be applied on the shining border
 * @param color a string or string array to define border color.
 * @param className defines the class name to be applied to the component
 * @param children contains react node elements.
 */
export default function ShineBorder({
  borderRadius = 8,
  borderWidth = 1,
  duration = 14,
  color = "#000000",
  className,
  children,
}: ShineBorderProps) {
  const colors = color instanceof Array ? color : [color];
  const ref = useRef<HTMLDivElement>(null);
  // The spinning square must be at least as long as the frame's diagonal, or tall frames
  // (a phone-width card) would have bare stretches of border.
  const [side, setSide] = useState<number | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const measure = () => setSide(Math.ceil(Math.hypot(el.offsetWidth, el.offsetHeight)) + 4);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div
      ref={ref}
      style={{ borderRadius, padding: borderWidth }}
      className="relative isolate w-full overflow-hidden [transform:translateZ(0)]"
    >
      {/* Rotating conic gradient: animated with transform only (GPU-composited),
          so it never repaints or flickers while scrolling. */}
      <div
        aria-hidden
        style={{
          animationDuration: `${duration}s`,
          ...(side ? { width: side, height: side } : {}),
          background: `conic-gradient(from 0deg, ${[...colors, colors[0]].join(",")})`,
        }}
        className="pointer-events-none absolute left-1/2 top-1/2 -z-10 aspect-square w-[300%] -translate-x-1/2 -translate-y-1/2 animate-spin will-change-transform [animation-timing-function:linear] motion-reduce:animate-none"
      />
      <div
        style={{ borderRadius: Math.max(borderRadius - borderWidth, 0) }}
        className={cn(
          "relative grid min-h-[60px] w-full min-w-[300px] place-items-center bg-white p-3 text-black dark:bg-black dark:text-white",
          className,
        )}
      >
        {children}
      </div>
    </div>
  );
}
