import { existsSync, readdirSync } from "node:fs";
import { T } from "@/components/language";
import Image from "next/image";
import { Award, CodeXml, Expand } from "lucide-react";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  position?: string;
  type: string;
  dates: string;
  location: string;
  image: string | null;
  photoFolder: string;
  links?: readonly { title: string; href: string; icon: React.ReactNode }[];
}

export function HackathonCard({ title, description, position, type, dates, location, image, links, photoFolder }: Props) {
  const Icon = type === "Hackathon" ? CodeXml : Award;
  const base = `/achievements/${photoFolder}`;
  const folder = `public${base}`;
  const photos = existsSync(folder)
    ? readdirSync(folder)
        .filter(name => /^\d+-thumb\.webp$/.test(name) && existsSync(`${folder}/${name.replace("-thumb", "")}`))
        .sort((a, b) => parseInt(a) - parseInt(b))
    : [];
  return (
    <li>
      <div className="folio">
        {dates || <T>{type}</T>} {position && <span><T>{position}</T></span>}
      </div>
      <div className="flex items-center gap-4">
        {image ? (
          <Image src={image} alt="" width={64} height={64} className="organization-logo shrink-0" />
        ) : (
          <Icon size={60} strokeWidth={1.4} className="shrink-0 text-[hsl(var(--brand))]" aria-hidden />
        )}
        <div>
          <h4>{title}</h4>
          {location && <p className="text-muted-foreground">{location}</p>}
        </div>
      </div>
      {description && <p className="mt-2"><T>{description}</T></p>}
      {photos.length > 0 && (
        <div className="event-photos">
          {photos.map((name, index) => (
            <a key={name} href={`${base}/${name.replace("-thumb", "")}`}>
              <Image
                src={`${base}/${name}`}
                alt=""
                width={640}
                height={480}
                loading="lazy"
                decoding="async"
                fetchPriority="low"
              />
              <span className="sr-only"><T>View photo</T> {index + 1} · {title}</span>
              <Expand size={16} aria-hidden />
            </a>
          ))}
        </div>
      )}
      {!!links?.length && (
        <div className="related">
          {links.map((link) => (
            <Link key={link.href} href={link.href}>
              {link.icon} {link.title} ↗
            </Link>
          ))}
        </div>
      )}
    </li>
  );
}
