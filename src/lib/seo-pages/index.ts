import { frSeoPages } from "./fr";
import { enSeoPages } from "./en";
import type { SeoPage } from "./types";

export type { SeoPage, SeoSection, SeoLocale } from "./types";

export const seoPages: SeoPage[] = [...frSeoPages, ...enSeoPages];

export function getSeoPage(locale: string, slug: string): SeoPage | undefined {
  return seoPages.find((p) => p.locale === locale && p.slug === slug);
}

export function getSeoPagesForLocale(locale: string): SeoPage[] {
  return seoPages.filter((p) => p.locale === locale);
}
