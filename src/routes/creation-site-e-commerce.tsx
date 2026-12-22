import { createFileRoute } from "@tanstack/react-router";
import { ServiceLanding } from "@/components/site/ServiceLanding";
import { serviceLandings } from "@/components/site/data";
import { pageHead, breadcrumbLd } from "@/lib/seo";
import { alternatesFor } from "@/lib/hreflang";
import { kw, KW_CREATION, KW_VITRINE, KW_ECOMMERCE, KW_APPLICATION, KW_SERVICES_WEB, KW_VILLES } from "@/lib/keywords";

const service = serviceLandings.find((s) => s.slug === "creation-site-e-commerce")!;

export const Route = createFileRoute("/creation-site-e-commerce")({
  head: () => ({
    ...pageHead({
      title: "Création site e-commerce Casablanca, boutique en ligne Maroc | Najah Web",
      description:
        "Création de boutique en ligne au Maroc : catalogue, paiement, livraison et gestion des stocks. Site e-commerce à partir de 5 600 DH, livré en 2 à 4 semaines.",
      path: "/creation-site-e-commerce",
      alternates: alternatesFor("/creation-site-e-commerce"),
      keywords: kw(KW_ECOMMERCE, KW_CREATION),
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
            { name: "Site e-commerce", path: "/creation-site-e-commerce" },
          ]),
        ),
      },
    ],
  }),
  component: () => <ServiceLanding service={service} />,
});
