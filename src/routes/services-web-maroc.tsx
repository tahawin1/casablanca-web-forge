import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { serviceLandings } from "@/components/site/data";
import { pageHead, breadcrumbLd } from "@/lib/seo";
import { kw, KW_ALL, KW_CREATION } from "@/lib/keywords";

const service = serviceLandings.find((s) => s.slug === "services-web-maroc")!;

export const Route = createFileRoute("/services-web-maroc")({
  head: () => ({
    ...pageHead({
      title: "Services web au Maroc : création de site, application, SEO | Najah Web",
      description:
        "Création de site internet, boutique en ligne, application web sur mesure, SEO, hébergement et maintenance au Maroc. Développeur web à Casablanca, devis gratuit sous 24h.",
      path: "/services-web-maroc",
      keywords: kw(KW_CREATION, KW_ALL),
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: service.faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Services web", path: "/services-web-maroc" },
          ]),
        ),
      },
    ],
  }),
  component: () => <ServiceLanding service={service} />,
});
