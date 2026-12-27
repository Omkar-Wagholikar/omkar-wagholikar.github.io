import { writing } from "@/data/extras";
import { DATA } from "@/data/resume";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Oct 2025" -> a valid RFC 822 date (the 1st of that month). */
function rfc822(label: string) {
  const [m, y] = label.split(" ");
  const d = new Date(Date.UTC(Number(y), Math.max(MONTHS.indexOf(m), 0), 1));
  return d.toUTCString();
}

export function GET() {
  const items = writing
    .flatMap((s) => s.posts.map((p) => ({ ...p, series: s.title })))
    .sort((a, b) => +new Date(rfc822(b.date)) - +new Date(rfc822(a.date)))
    .map(
      (p) => `    <item>
      <title>${esc(p.title)}</title>
      <link>${esc(p.href)}</link>
      <guid isPermaLink="true">${esc(p.href)}</guid>
      <pubDate>${rfc822(p.date)}</pubDate>
      <category>${esc(p.series)}</category>
    </item>`,
    )
    .join("\n");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${esc(DATA.name)}: writing</title>
    <link>${SITE_URL}/</link>
    <description>${esc(SITE_DESCRIPTION)}</description>
    <language>en</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
