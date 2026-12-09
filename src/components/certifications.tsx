import { Fold } from "@/components/fold";

type Cert = { name: string; href: string };

const issuer = (href: string) =>
  href.includes("coursera") ? "Coursera" : href.includes("credly") ? "Credly" : new URL(href).hostname.replace("www.", "");

export function Certifications({ items }: { items: readonly Cert[] }) {
  return (
    <Fold
      title="Certifications"
      blurb="Courses and credentials, with links to verify each one."
      meta={`${items.length} certificates`}
      flush
    >
      <ol>
        {items.map((c, i) => (
          <li key={c.name} className="border-b last:border-b-0">
            <a
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 px-5 py-3 text-sm transition-colors hover:bg-muted/60"
            >
              <span className="w-6 font-mono text-xs text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
              <span className="flex-1 font-medium group-hover:underline">{c.name}</span>
              <span className="text-xs text-muted-foreground">{issuer(c.href)}</span>
              <span aria-hidden className="transition-transform group-hover:translate-x-1">↗︎</span>
            </a>
          </li>
        ))}
      </ol>
    </Fold>
  );
}
