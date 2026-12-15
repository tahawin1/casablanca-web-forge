export const SITE_URL = "https://www.najahweb.ma";
export const SITE_NAME = "Najah Web";
export const OG_IMAGE = `${SITE_URL}/og-image.jpg`;
export const GA_MEASUREMENT_ID = "G-ZWQVNLH16W";

export function pageHead({
  title,
  description,
  path,
  keywords,
  locale = "fr_MA",
  alternates = [],
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
  locale?: string;
  alternates?: { hreflang: string; href: string }[];
}) {
  const url = `${SITE_URL}${path}`;
  return {
    meta: [
      { title },
      { name: "description", content: description },
      ...(keywords ? [{ name: "keywords", content: keywords }] : []),
      { name: "robots", content: "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { property: "og:url", content: url },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:site_name", content: SITE_NAME },
      { property: "og:locale", content: locale },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
      { name: "twitter:image", content: OG_IMAGE },
    ],
    links: [
      { rel: "canonical", href: url },
      ...alternates.map((a) => ({ rel: "alternate", hreflang: a.hreflang, href: a.href })),
    ],
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}
