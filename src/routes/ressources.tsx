import { createFileRoute } from "@tanstack/react-router";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { PageHero } from "@/components/site/PageHero";
import { landingPages } from "@/components/site/landing-pages";
import type { Group } from "@/components/site/landing-types";
import { pageHead, breadcrumbLd } from "@/lib/seo";

const GROUPS: { id: Group; label: string }[] = [
  { id: "service", label: "Services web" },
  { id: "app", label: "Applications web sur mesure" },
  { id: "secteur", label: "Sites web par secteur d'activité" },
  { id: "ville", label: "Création de site web par ville" },
  { id: "en", label: "English" },
  { id: "ar", label: "العربية والدارجة" },
];

export const Route = createFileRoute("/ressources")({
  head: () => ({
    ...pageHead({
      title: "Tous nos services web au Maroc : sites, applications, SEO | Najah Web",
      description:
        "Plan complet des services Najah Web : création de site, e-commerce, applications sur mesure, SEO, maintenance, sites par secteur et par ville, en français, anglais et arabe.",
      path: "/ressources",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(breadcrumbLd([{ name: "Accueil", path: "/" }, { name: "Ressources", path: "/ressources" }])),
      },
    ],
  }),
  component: Resources,
});

function Resources() {
  return (
    <div className="relative min-h-screen text-foreground">
      <Header />
      <main>
        <PageHero
          eyebrow="Plan du site"
          title="Tous nos services web au Maroc"
          description="Site vitrine, e-commerce, applications sur mesure, SEO, maintenance : retrouvez toutes nos pages par thème, par secteur et par ville."
        />
        <div className="mx-auto max-w-4xl space-y-12 px-5 py-16">
          {GROUPS.map((g) => (
            <section key={g.id}>
              <h2 className="text-xl font-bold sm:text-2xl">{g.label}</h2>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {landingPages.filter((p) => p.group === g.id).map((p) => (
                  <li key={p.path}>
                    <a href={p.path} lang={p.lang} className="text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">
                      {p.title}
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
