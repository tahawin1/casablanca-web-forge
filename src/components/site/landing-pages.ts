import { frServices, frApps } from "./landing-fr";
import { frSectors, frCities } from "./landing-fr2";
import { enPages, arPages } from "./landing-intl";
import { PREFIX, type LandingPage, type Lang } from "./landing-types";

export const landingPages: LandingPage[] = [...frServices, ...frApps, ...frSectors, ...frCities, ...enPages, ...arPages];

export const findLanding = (lang: Lang, slug: string) => landingPages.find((p) => p.lang === lang && p.slug === slug);
export { PREFIX };
