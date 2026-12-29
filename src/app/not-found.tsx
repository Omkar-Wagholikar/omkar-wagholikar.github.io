import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="sheet portfolio pt-24">
      <p className="folio">Error 404</p>
      <h1 className="my-6 text-5xl tracking-tight">Page not found</h1>
      <Link href="/" className="text-link">
        ← Return to the portfolio
      </Link>
    </main>
  );
}
