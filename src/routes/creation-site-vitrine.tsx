import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { serviceLandings } from "@/components/site/data";
import { pageHead, breadcrumbLd } from "@/lib/seo";
import { kw, KW_CREATION, KW_VITRINE, KW_ECOMMERCE, KW_APPLICATION, KW_SERVICES_WEB, KW_VILLES } from "@/lib/keywords";

const service = serviceLandings.find((s) => s.slug === "creation-site-vitrine")!;

export const Route = createFileRoute("/creation-site-vitrine")({
  head: () => ({
    ...pageHead({
      title: "Création site vitrine Casablanca et Maroc dès 2 450 DH | Najah Web",
      description:
        "Site vitrine professionnel pour indépendants et petites entreprises à Casablanca : 5 à 8 pages, responsive, référencement local, livré en 7 à 10 jours. Devis gratuit sous 24h.",
      path: "/creation-site-vitrine",
      keywords: kw(KW_VITRINE, KW_CREATION),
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
            { name: "Site vitrine", path: "/creation-site-vitrine" },
          ]),
        ),
      },
    ],
  }),
  component: () => <ServiceLanding service={service} />,
});
