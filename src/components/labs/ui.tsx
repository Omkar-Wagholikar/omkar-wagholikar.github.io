import { cn } from "@/lib/utils";

/** Building blocks shared by the demos, in the same style as the portfolio tiles. */
export const TILE = "relative min-w-0 overflow-hidden border-t border-foreground bg-card/60 text-card-foreground";
export const FIELD =
  "w-full rounded-none border bg-background px-3 py-2 font-mono text-sm transition-colors focus:border-[hsl(var(--brand))]";

export function Label({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-3 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <span className="font-display text-2xl font-medium leading-tight tracking-tight">{children}</span>
      {aside && <span className="font-mono text-xs text-muted-foreground">{aside}</span>}
    </div>
  );
}

export function Chip({ active, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cn(
        "min-h-9 rounded-sm border px-3 py-2 font-mono text-xs transition-colors disabled:opacity-50",
        active
          ? "border-foreground bg-foreground text-background"
          : "bg-background hover:border-[hsl(var(--brand)/0.5)] hover:bg-[hsl(var(--brand)/0.06)]",
        className,
      )}
      {...props}
    />
  );
}
