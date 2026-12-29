import { EventRow } from "@/components/event-row";
import { existsSync, readdirSync } from "node:fs";
import { EventPhoto } from "@/components/event-photo";
import { T } from "@/components/language";
import Image from "next/image";
import { Award, CodeXml } from "lucide-react";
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
  const photoTitle = type === "Conference" ? `${title} · ${dates}` : title;
  const base = `/achievements/${photoFolder}`;
  const folder = `public${base}`;
  const photos = existsSync(folder)
    ? readdirSync(folder)
        .filter(name => /^\d+-thumb\.webp$/.test(name) && existsSync(`${folder}/${name.replace("-thumb", "")}`))
        .sort((a, b) => parseInt(a) - parseInt(b))
    : [];
  return (
    <EventRow
      title={photoTitle}
      heading={
        <>
          {image ? (
            <Image src={image} alt="" width={44} height={44} className="organization-logo" />
          ) : (
            <Icon size={40} strokeWidth={1.4} className="event-icon" aria-hidden />
          )}
          <span>
            {title}
            {links?.map(link => (
              <Link className="event-link" key={link.href} href={link.href}>
                <T>{link.title}</T> ↗
              </Link>
            ))}
            <span className="event-meta">
              {dates}
              {position && <span><T>{position}</T></span>}
            </span>
          </span>
        </>
      }
      gallery={photos.length > 0 && (
        <EventPhoto title={photoTitle} photos={photos.map(name => `${base}/${name}`)} />
      )}
    >
      {location && <p className="text-muted-foreground">{location}</p>}
      {description && <p><T>{description}</T></p>}
    </EventRow>
  );
}
