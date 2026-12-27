import { research } from "@/data/extras";
import { DATA } from "@/data/resume";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/site";

export function JsonLd() {
  const graph = [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#me`,
      name: DATA.name,
      url: SITE_URL,
      image: `${SITE_URL}/me.jpg`,
      jobTitle: "Backend Software Engineer",
      description: SITE_DESCRIPTION,
      address: { "@type": "PostalAddress", addressLocality: "Pune", addressCountry: "IN" },
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "BITS Pilani" }],
      knowsAbout: ["Backend engineering", "Distributed systems", "Data engineering", "OpenTelemetry", "Retrieval-augmented generation", "Python", "Java", "TypeScript"],
      sameAs: [
        "https://github.com/Omkar-Wagholikar",
        "https://linkedin.com/in/omkar-wagholikar",
        "https://medium.com/@Omkar-Wagholikar",
      ],
      worksFor: { "@type": "Organization", name: "Intangles", url: "https://www.intangles.ai/" },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE_URL}/#profile`,
      url: SITE_URL,
      mainEntity: { "@id": `${SITE_URL}/#me` },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: DATA.name,
      inLanguage: "en",
      author: { "@id": `${SITE_URL}/#me` },
    },
    ...research.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      url: p.href,
      sameAs: p.href,
      publisher: { "@type": "Organization", name: p.publisher },
      author: { "@id": `${SITE_URL}/#me` },
    })),
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
