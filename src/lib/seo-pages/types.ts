export type SeoLocale = "fr" | "en";

export interface SeoSection {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  /** Optional link shown under the section, e.g. to a tour or service page. */
  link?: { href: string; label: string };
}

export interface SeoPage {
  slug: string;
  locale: SeoLocale;
  /** Same topic in the other language, for hreflang alternates. */
  alternate?: { locale: SeoLocale; slug: string };
  /** Main keyword this page targets (from Google Autocomplete + Keyword Planner). */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  subtitle: string;
  heroImage: string;
  heroAlt: string;
  intro: string[];
  sections: SeoSection[];
  /** Tour slugs from src/lib/tours.ts to feature as cards. */
  relatedTours: string[];
  faqs: { q: string; a: string }[];
  /** Short label used in footer / related-guide links. */
  linkLabel: string;
}
