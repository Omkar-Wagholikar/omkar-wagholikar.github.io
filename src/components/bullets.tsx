import { cn } from "@/lib/utils";

/** Ring-and-dot marker in the brand colour. */
export function BulletNode({ className }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "relative inline-grid size-3 shrink-0 place-items-center rounded-full border-[1.5px] border-[hsl(var(--brand))] bg-card",
        "after:size-1 after:rounded-full after:bg-[hsl(var(--brand))] after:content-['']",
        className,
      )}
    />
  );
}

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

/** Timeline-style points: ring markers joined by a dashed connector. */
export function Bullets({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("relative", className)}>
      {items.map((p, i) => (
        <li key={p} className="relative flex gap-3.5 pb-3.5 text-pretty text-sm leading-relaxed text-foreground/80 last:pb-0">
          {i < items.length - 1 && (
            <span aria-hidden className="absolute bottom-0 left-[5.5px] top-[1.15rem] border-l border-dashed border-[hsl(var(--brand)/0.35)]" />
          )}
          <BulletNode className="mt-[0.4rem] bg-card" />
          <span>
            <Bold text={p} />
          </span>
        </li>
      ))}
    </ul>
  );
}
