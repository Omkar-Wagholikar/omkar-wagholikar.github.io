import { cn } from "@/lib/utils";

/** Building blocks shared by the demos, in the same style as the portfolio tiles. */
export const TILE = "relative overflow-hidden rounded-xl border bg-card text-card-foreground";
export const FIELD =
  "w-full rounded-lg border bg-background px-3 py-2 font-mono text-sm outline-none transition-colors focus:border-[hsl(var(--brand)/0.6)]";

export function Label({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <div className="mb-2 flex items-baseline justify-between gap-3">
      <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[hsl(var(--brand))]">{children}</span>
      {aside && <span className="font-mono text-[11px] text-muted-foreground">{aside}</span>}
    </div>
  );
}

export function Chip({ active, className, ...props }: React.ButtonHTMLAttributes<HTMLButtonElement> & { active?: boolean }) {
  return (
    <button
      type="button"
      className={cn(
        "rounded-md border px-2.5 py-1 font-mono text-xs transition-colors disabled:opacity-50",
        active
          ? "border-[hsl(var(--brand)/0.5)] bg-[hsl(var(--brand)/0.1)] text-[hsl(var(--brand))]"
          : "bg-background hover:border-[hsl(var(--brand)/0.5)] hover:bg-[hsl(var(--brand)/0.06)]",
        className,
      )}
      {...props}
    />
  );
}
