import { SITE_URL } from "@/lib/seo";

// Groupes de pages équivalentes dans plusieurs langues (liens hreflang réciproques).
const CLUSTERS: Partial<Record<"fr" | "en" | "ar", string>>[] = [
  { fr: "/creation-site-e-commerce", en: "/en/ecommerce-website-development-morocco", ar: "/ar/matjar-electroni-maroc" },
  { fr: "/creation-application-web", en: "/en/custom-web-application-development-morocco", ar: "/ar/barmajat-tatbiqat-web-maroc" },
  { fr: "/prix-creation-site-web-maroc", en: "/en/website-cost-morocco", ar: "/ar/thaman-tasmim-mawqi-web-maroc" },
  { fr: "/creation-site-web-casablanca", en: "/website-design-casablanca", ar: "/ar/insha-mawqi-electroni-casablanca" },
  { fr: "/conception-site-web-maroc", en: "/en/web-developer-morocco", ar: "/ar/tasmim-mawaqi-web-maroc" },
  { fr: "/developpeur-web-freelance-maroc", en: "/en/freelance-web-developer-morocco" },
  { fr: "/referencement-ia-geo-aeo-maroc", en: "/en/ai-search-visibility-seo-geo-morocco" },
];

const CODE = { fr: "fr-MA", en: "en", ar: "ar" } as const;

/** Liens alternate hreflang (y compris la page elle-même et x-default) pour un chemin donné. */
export function alternatesFor(path: string): { hreflang: string; href: string }[] {
  const cluster = CLUSTERS.find((c) => Object.values(c).includes(path));
  if (!cluster) return [];
  const out = (Object.entries(cluster) as ["fr" | "en" | "ar", string][]).map(([l, p]) => ({ hreflang: CODE[l], href: `${SITE_URL}${p}` }));
  if (cluster.fr) out.push({ hreflang: "x-default", href: `${SITE_URL}${cluster.fr}` });
  return out;
}
