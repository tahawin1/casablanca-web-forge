import { createFileRoute } from "@tanstack/react-router";
import { BlogIndex } from "@/components/site/BlogIndex";
import { pageHead, breadcrumbLd } from "@/lib/seo";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    ...pageHead({
      title: "Blog — Création de site web, SEO et freelance au Maroc | Najah Web",
      description:
        "Guides pratiques sur la création de site web, le référencement Google et le choix d'un développeur freelance ou d'une agence au Maroc.",
      path: "/blog",
    }),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify(
          breadcrumbLd([
            { name: "Accueil", path: "/" },
            { name: "Blog", path: "/blog" },
          ]),
        ),
      },
    ],
  }),
  component: BlogIndex,
});
