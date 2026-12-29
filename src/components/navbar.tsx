import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import Link from "next/link";

const ITEM =
  "inline-flex h-11 min-w-0 flex-1 items-center justify-center gap-2 rounded-full text-base text-background transition-colors hover:bg-background/15 focus-visible:outline-background focus-visible:-outline-offset-4 md:flex-none md:px-2 lg:px-3";

function Divider() {
  return <span aria-hidden className="h-5 w-px shrink-0 bg-background/30 md:mx-1" />;
}

/** Bottom quick-links bar. Every item shows its icon and its label; on phones (under 768px) only the icons, so all eight fit in one row. */
export default function Navbar() {
  const social = Object.entries(DATA.contact.social).filter(([, s]) => s.navbar);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-30 flex justify-center px-2 pb-[max(1rem,env(safe-area-inset-bottom))]">
      <nav
        aria-label="Quick links"
        className="pointer-events-auto flex w-full max-w-sm items-center rounded-full border border-background/30 bg-foreground p-1 font-display md:w-auto md:max-w-full md:p-1.5 shadow-[0_2px_4px_rgba(0,0,0,.05),0_12px_24px_rgba(0,0,0,.08)]"
      >
        {DATA.navbar.map((item) => (
          <Link key={item.href} href={item.href} className={ITEM}>
            <item.icon className="size-[18px] shrink-0" aria-hidden />
            <span className="sr-only md:not-sr-only">{item.label}</span>
          </Link>
        ))}
        <Divider />
        {social.map(([name, s]) => (
          <Link key={name} href={s.url} className={ITEM} target={s.url.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            <s.icon className="size-[18px] shrink-0" aria-hidden />
            <span className="sr-only md:not-sr-only">{name}</span>
          </Link>
        ))}
        <Divider />
        <ModeToggle className={ITEM} label="Theme" />
      </nav>
    </div>
  );
}
