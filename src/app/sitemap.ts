import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { tours } from "@/lib/tours";
import { SITE_URL } from "@/lib/seo";
import { seoPages } from "@/lib/seo-pages";

const staticPaths = ["", "/excursion", "/safari", "/taxi-transfer", "/car-rental", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...staticPaths, ...tours.map((t) => `/excursion/${t.slug}`)];

  // SEO guides exist in one language only (with an optional hreflang pair).
  const guides: MetadataRoute.Sitemap = seoPages.map((page) => ({
    url: `${SITE_URL}/${page.locale}/${page.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.8,
    alternates: {
      languages: {
        [page.locale]: `${SITE_URL}/${page.locale}/${page.slug}`,
        ...(page.alternate && {
          [page.alternate.locale]: `${SITE_URL}/${page.alternate.locale}/${page.alternate.slug}`,
        }),
      },
    },
  }));

  const localized: MetadataRoute.Sitemap = paths.flatMap((path) =>
    routing.locales.map((locale) => ({
      url: `${SITE_URL}/${locale}${path}`,
      lastModified: new Date(),
      changeFrequency: path.startsWith("/excursion/") ? "monthly" : "weekly",
      priority: path === "" ? 1 : path.startsWith("/excursion/") ? 0.8 : 0.9,
      alternates: {
        languages: Object.fromEntries(
          routing.locales.map((l) => [l, `${SITE_URL}/${l}${path}`])
        ),
      },
    }))
  );

  return [...localized, ...guides];
}
