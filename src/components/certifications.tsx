import { Fold } from "@/components/fold";

type Cert = { name: string; href: string };

const issuer = (href: string) =>
  href.includes("coursera") ? "Coursera" : href.includes("credly") ? "Credly" : new URL(href).hostname.replace("www.", "");

export function Certifications({ items }: { items: readonly Cert[] }) {
  return (
    <Fold
      title="Certifications"
      meta={`${items.length} courses`}
      flush
    >
      <ol>
        {items.map((c) => (
          <li key={c.name} className="border-b last:border-b-0">
            <a
              href={c.href}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 px-2 py-3 text-base transition-colors hover:bg-muted/60"
            >
              <span className="flex-1 font-medium group-hover:underline">{c.name}</span>
              <span className="text-base text-muted-foreground">{issuer(c.href)}</span>
            </a>
          </li>
        ))}
      </ol>
    </Fold>
  );
}
