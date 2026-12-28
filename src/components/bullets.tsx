import { cn } from "@/lib/utils";

/** Small round list marker in the brand colour. */
export function BulletNode({ className }: { className?: string }) {
  return <span aria-hidden className={cn("mt-[0.6em] size-1.5 shrink-0 rounded-full bg-[hsl(var(--brand)/0.7)]", className)} />;
}

export function Bullets({ items, className }: { items: readonly string[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5", className)}>
      {items.map((p) => (
        <li key={p} className="flex gap-3 text-pretty text-[15px] leading-relaxed text-foreground/85">
          <BulletNode />
          <span>{p}</span>
        </li>
      ))}
    </ul>
  );
}
