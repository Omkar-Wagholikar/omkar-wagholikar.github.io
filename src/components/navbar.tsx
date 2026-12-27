import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { cn } from "@/lib/utils";
import Link from "next/link";

const ITEM =
  "inline-flex h-10 shrink-0 items-center gap-2 rounded-full px-3 text-sm sm:px-3.5 font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground focus-visible:bg-muted focus-visible:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring [&_svg]:size-4 [&_svg]:shrink-0";

function Divider() {
  return <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-border" />;
}

/** Bottom quick-links bar. Every item shows its icon and its label; on phones (under 640px) only the icons, so all eight fit in one row. */
export default function Navbar() {
  const social = Object.entries(DATA.contact.social).filter(([, s]) => s.navbar);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-2 pb-4">
      <div className="fixed inset-x-0 bottom-0 h-16 w-full bg-background backdrop-blur-lg [-webkit-mask-image:linear-gradient(to_top,black,transparent)]" />
      <nav
        aria-label="Quick links"
        className="pointer-events-auto relative z-50 flex max-w-full items-center gap-0.5 overflow-x-auto rounded-full border bg-card p-1.5 shadow-[0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.08)] [scrollbar-width:none]"
      >
        {DATA.navbar.map((item) => (
          <Link key={item.href} href={item.href} className={ITEM}>
            <item.icon />
            <span className="sr-only sm:not-sr-only">{item.label}</span>
          </Link>
        ))}
        <Divider />
        {social.map(([name, s]) => (
          <Link key={name} href={s.url} className={ITEM} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            <s.icon />
            <span className="sr-only sm:not-sr-only">{name}</span>
          </Link>
        ))}
        <Divider />
        <ModeToggle className={cn(ITEM)} label="Theme" />
      </nav>
    </div>
  );
}
