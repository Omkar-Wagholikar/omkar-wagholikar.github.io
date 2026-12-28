import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import Link from "next/link";

interface Props {
  title: string;
  description: string;
  position?: string;
  dates: string;
  location: string;
  image?: string;
  links?: readonly { title: string; href: string }[];
}

// A 16-point rosette in a 100x100 box.
const ROSETTE = Array.from({ length: 32 }, (_, i) => {
  const r = i % 2 ? 41 : 50;
  const a = (i * Math.PI) / 16;
  return `${(50 + r * Math.cos(a)).toFixed(2)},${(50 + r * Math.sin(a)).toFixed(2)}`;
}).join(" ");

/** Award sticker. The rosette turns on hover while the words stay upright. */
function Sticker({ children }: { children: string }) {
  const color = children.startsWith("1st") ? "fill-[#ffeb55]" : "fill-[#ee66a6]";
  return (
    <span className="relative grid size-20 shrink-0 -rotate-12 place-items-center text-center font-funk text-[15px] leading-none text-[#290a28] sm:size-24 sm:text-lg sm:leading-none">
      <svg aria-hidden viewBox="0 0 100 100" className={cn("burst absolute inset-0 size-full", color)}>
        <polygon points={ROSETTE} />
      </svg>
      <span className={cn("relative", children.includes(" ") ? "max-w-[3.6em]" : "text-[13px] sm:text-[15px]")}>{children}</span>
    </span>
  );
}

export function HackathonCard({ title, description, position, dates, location, image, links }: Props) {
  return (
    <li className="group/talk relative ml-10 flex items-center justify-between gap-5 py-6">
      <Avatar className="absolute -left-[4.05rem] top-6 size-12 border-2 border-[hsl(var(--brand))] bg-white">
        <AvatarImage src={image} alt="" className="object-contain" />
        <AvatarFallback>{title[0]}</AvatarFallback>
      </Avatar>
      <div className="min-w-0">
        <h4 className="font-display text-xl font-bold leading-snug">{title}</h4>
        <p className="text-sm text-muted-foreground">
          {location}, {dates}
        </p>
        <p className="mt-1.5 max-w-[58ch] text-pretty text-[15px] leading-relaxed text-foreground/85">{description}</p>
        {links && links.length > 0 && (
          <p className="mt-1.5 flex flex-wrap gap-x-5 text-sm">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-medium underline decoration-[hsl(var(--brand))] decoration-2 underline-offset-4"
              >
                {link.title}
              </Link>
            ))}
          </p>
        )}
      </div>
      {position && <Sticker>{position}</Sticker>}
    </li>
  );
}
