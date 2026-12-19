import { SITE_URL, SITE_NAME, pageHead, breadcrumbLd } from "@/lib/seo";
import { PHONE } from "@/components/site/data";
import type { LandingPage } from "@/components/site/landing-types";

const LOCALE = { fr: "fr_MA", en: "en_US", ar: "ar_MA" } as const;
const HOME = { fr: "Accueil", en: "Home", ar: "الرئيسية" } as const;

export function landingHead(p: LandingPage) {
  const url = `${SITE_URL}${p.path}`;
  const alternates = [
    { hreflang: p.lang === "fr" ? "fr-MA" : p.lang, href: url },
    ...Object.entries(p.alt ?? {}).map(([l, path]) => ({ hreflang: l === "fr" ? "fr-MA" : l, href: `${SITE_URL}${path}` })),
  ];
  return {
    ...pageHead({ title: p.metaTitle, description: p.metaDescription, path: p.path, keywords: p.keywords, locale: LOCALE[p.lang], alternates }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Service",
          name: p.title,
          description: p.metaDescription,
          url,
          inLanguage: p.lang,
          serviceType: p.eyebrow,
          provider: { "@type": "ProfessionalService", name: SITE_NAME, url: SITE_URL, telephone: PHONE, address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" } },
          areaServed: { "@type": "Country", name: "Maroc" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          inLanguage: p.lang,
          mainEntity: p.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebPage",
          url,
          name: p.metaTitle,
          inLanguage: p.lang,
          dateModified: "2026-12-19",
          isPartOf: { "@type": "WebSite", name: SITE_NAME, url: SITE_URL },
          speakable: { "@type": "SpeakableSpecification", cssSelector: ["[data-speakable]"] },
        }),
      },
      { type: "application/ld+json", children: JSON.stringify(breadcrumbLd([{ name: HOME[p.lang], path: "/" }, { name: p.eyebrow, path: p.path }])) },
    ],
  };
}
