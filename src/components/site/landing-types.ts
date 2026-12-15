import type { ServiceLandingInfo } from "./data";

export type Lang = "fr" | "en" | "ar";
export type Group = "service" | "app" | "secteur" | "ville" | "en" | "ar";

export type LandingPage = ServiceLandingInfo & {
  lang: Lang;
  group: Group;
  path: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  alt?: Partial<Record<Lang, string>>;
};

export const PREFIX: Record<Lang, string> = { fr: "", en: "/en", ar: "/ar" };

type Input = Omit<ServiceLandingInfo, "price" | "delay" | "accent"> &
  Partial<Pick<ServiceLandingInfo, "price" | "delay" | "accent">> & {
    lang?: Lang;
    group: Group;
    t: string;
    d: string;
    k: string[];
    alt?: LandingPage["alt"];
  };

const DEFAULTS: Record<Lang, { price: string; delay: string }> = {
  fr: { price: "à partir de 3 500 DH", delay: "7 à 10 jours" },
  en: { price: "from 3,500 MAD", delay: "7 to 10 days" },
  ar: { price: "ابتداءً من 3500 درهم", delay: "من 7 إلى 10 أيام" },
};

export function mk(i: Input): LandingPage {
  const lang = i.lang ?? "fr";
  const { t, d, k, lang: _l, ...rest } = i;
  return {
    price: DEFAULTS[lang].price,
    delay: DEFAULTS[lang].delay,
    accent: "teal",
    ...rest,
    lang,
    path: `${PREFIX[lang]}/${i.slug}`,
    metaTitle: t,
    metaDescription: d,
    keywords: k.join(", "),
  };
}
