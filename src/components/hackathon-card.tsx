import { T } from "@/components/language";
import Image from "next/image";
import { Award } from "lucide-react";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  position?: string;
  dates: string;
  location: string;
  image: string | null;
  links?: readonly { title: string; href: string; icon: React.ReactNode }[];
}

export function HackathonCard({ title, description, position, dates, location, image, links }: Props) {
  return (
    <li>
      <div className="folio">
        {dates} {position && <span><T>{position}</T></span>}
      </div>
      <div className="flex items-center gap-4">
        {image ? (
          <Image src={image} alt="" width={64} height={64} className="organization-logo shrink-0" />
        ) : (
          <Award size={60} strokeWidth={1.4} className="shrink-0 text-[hsl(var(--brand))]" aria-hidden />
        )}
        <div>
          <h4>{title}</h4>
          <p className="text-muted-foreground">{location}</p>
        </div>
      </div>
      <p className="mt-2"><T>{description}</T></p>
      {links && (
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
