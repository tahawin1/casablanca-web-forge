import { createFileRoute } from "@tanstack/react-router";
import { CityLanding } from "@/components/site/CityLanding";
import { cities, PHONE } from "@/components/site/data";
import { pageHead, breadcrumbLd, SITE_URL } from "@/lib/seo";
import { kw, KW_CREATION, KW_VITRINE, KW_ECOMMERCE, KW_APPLICATION, KW_SERVICES_WEB, KW_VILLES } from "@/lib/keywords";

const city = cities.find((c) => c.slug === "marrakech")!;

export const Route = createFileRoute("/creation-site-web-marrakech")({
  head: () => ({
    ...pageHead({
      title: "Création de site web à Marrakech | Najah Web",
      description:
        "Développeur web pour les entreprises de Marrakech : sites vitrines, boutiques en ligne et applications sur mesure, projet mené à distance.",
      path: "/creation-site-web-marrakech",
      keywords: kw(KW_CREATION, KW_VILLES),
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ProfessionalService",
          name: "Najah Web",
          url: `${SITE_URL}/creation-site-web-marrakech`,
          telephone: PHONE,
          areaServed: "Marrakech",
          address: { "@type": "PostalAddress", addressLocality: "Casablanca", addressCountry: "MA" },
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Marrakech", path: "/creation-site-web-marrakech" },
          ]),
        ),
      },
    ],
  }),
  component: () => <CityLanding city={city} />,
});
