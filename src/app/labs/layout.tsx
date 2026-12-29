import { ModeToggle } from "@/components/mode-toggle";
import { DATA } from "@/data/resume";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function LabsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="sheet mast-inner lab-mast">
        <Link href="/" className="monogram" aria-label={DATA.name}>
          {DATA.name.split(" ")[0]}
          <span>.</span>
        </Link>
        <Link href="/" className="text-link">
          <ArrowLeft size={16} aria-hidden /> Back to portfolio
        </Link>
        <ModeToggle className="theme-switch" />
      </header>
      {children}
    </>
  );
}
