import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import HeroSection from "@/components/sections/HeroSection";
import TourCardServer from "@/components/ui/TourCardServer";
import { tours } from "@/lib/tours";
import { SITE_URL } from "@/lib/seo";
import { getSeoPage, getSeoPagesForLocale, seoPages } from "@/lib/seo-pages";

type Params = { locale: string; seoSlug: string };

// Each guide exists only in its own language (e.g. /fr/que-faire-a-zanzibar,
// /en/things-to-do-in-zanzibar). Anything else is a 404.
export const dynamicParams = false;

export function generateStaticParams({ params }: { params: { locale: string } }) {
  return getSeoPagesForLocale(params.locale).map((p) => ({ seoSlug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { locale, seoSlug } = await params;
  const page = getSeoPage(locale, seoSlug);
  if (!page) return {};

  const url = `${SITE_URL}/${page.locale}/${page.slug}`;
  const languages: Record<string, string> = { [page.locale]: url };
  if (page.alternate) {
    languages[page.alternate.locale] = `${SITE_URL}/${page.alternate.locale}/${page.alternate.slug}`;
  }

  return {
    // `absolute` keeps the keyword-led title instead of appending the site name.
    title: { absolute: page.metaTitle },
    description: page.metaDescription,
    alternates: { canonical: url, languages },
    openGraph: {
      title: page.metaTitle,
      description: page.metaDescription,
      url,
      type: "article",
      locale: page.locale === "fr" ? "fr_FR" : "en_GB",
      images: [{ url: page.heroImage, alt: page.heroAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.metaTitle,
      description: page.metaDescription,
      images: [page.heroImage],
    },
  };
}

const WHATSAPP = "255777596239";

export default async function SeoGuidePage({ params }: { params: Promise<Params> }) {
  const { locale, seoSlug } = await params;
  const page = getSeoPage(locale, seoSlug);
  if (!page) notFound();
  setRequestLocale(locale);

  const fr = page.locale === "fr";
  const related = page.relatedTours
    .map((slug) => tours.find((t) => t.slug === slug))
    .filter((t): t is (typeof tours)[number] => Boolean(t));
  const otherGuides = seoPages.filter((p) => p.locale === page.locale && p.slug !== page.slug);
  const waText = encodeURIComponent(
    fr
      ? `Bonjour AlSham ! J'ai lu votre page « ${page.h1} » et j'aimerais organiser mon séjour.`
      : `Hello AlSham! I read your page "${page.h1}" and would like to plan my trip.`
  );

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: fr ? "Accueil" : "Home", item: `${SITE_URL}/${page.locale}` },
        { "@type": "ListItem", position: 2, name: page.h1, item: `${SITE_URL}/${page.locale}/${page.slug}` },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <HeroSection
        compact
        titleLine1={page.h1}
        subtitle={page.subtitle}
        imageSrc={page.heroImage}
        imageAlt={page.heroAlt}
      />

      <article className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <nav aria-label="Breadcrumb" className="text-sm text-brand-gray mb-8">
            <Link href="/" className="hover:text-brand-gold transition-colors">
              {fr ? "Accueil" : "Home"}
            </Link>
            <span className="mx-2">/</span>
            <span className="text-brand-blue-dark">{page.h1}</span>
          </nav>

          <div className="space-y-4 text-lg text-gray-700 leading-relaxed">
            {page.intro.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>

          {page.sections.map((section) => (
            <section key={section.heading} className="mt-12">
              <h2 className="text-2xl md:text-3xl font-black text-brand-blue-dark mb-4">
                {section.heading}
              </h2>
              <div className="space-y-4 text-gray-700 leading-relaxed">
                {section.paragraphs?.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
              {section.bullets && (
                <ul className="mt-4 space-y-2 text-gray-700">
                  {section.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="text-brand-gold font-black" aria-hidden="true">•</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.link && (
                <Link
                  href={section.link.href}
                  className="inline-block mt-4 font-semibold text-brand-blue hover:text-brand-gold transition-colors"
                >
                  {section.link.label} →
                </Link>
              )}
            </section>
          ))}
        </div>
      </article>

      {related.length > 0 && (
        <section className="bg-gray-50 py-14">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl font-black text-brand-blue-dark mb-8 text-center">
              {fr ? "Excursions recommandées" : "Recommended tours"}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {related.map((tour) => (
                <TourCardServer key={tour.slug} tour={tour} locale={locale} />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="bg-white py-14">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-2xl md:text-3xl font-black text-brand-blue-dark mb-6">
            {fr ? "Questions fréquentes" : "Frequently asked questions"}
          </h2>
          <div className="space-y-3">
            {page.faqs.map((f) => (
              <details key={f.q} className="group rounded-xl border border-gray-200 p-5">
                <summary className="cursor-pointer font-bold text-brand-blue-dark list-none flex justify-between gap-4">
                  {f.q}
                  <span className="text-brand-gold group-open:rotate-45 transition-transform" aria-hidden="true">+</span>
                </summary>
                <p className="mt-3 text-gray-700 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-blue-dark py-14 text-white text-center">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-black mb-3">
            {fr ? "Organisons votre séjour ensemble" : "Let's plan your Zanzibar trip"}
          </h2>
          <p className="text-brand-sky mb-8">
            {fr
              ? "Écrivez-nous sur WhatsApp : nous répondons vite, en français, avec un programme et un prix clair."
              : "Message us on WhatsApp: we reply quickly with a clear plan and price, in English or French."}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href={`https://wa.me/${WHATSAPP}?text=${waText}`}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] hover:brightness-110 text-white font-bold px-7 py-3.5 rounded-full transition"
            >
              WhatsApp
            </a>
            <Link
              href="/excursion"
              className="bg-brand-gold hover:bg-brand-gold-light text-white font-bold px-7 py-3.5 rounded-full transition-colors"
            >
              {fr ? "Voir toutes les excursions" : "See all tours"}
            </Link>
          </div>
        </div>
      </section>

      {otherGuides.length > 0 && (
        <section className="bg-white py-12">
          <div className="max-w-3xl mx-auto px-4 sm:px-6">
            <h2 className="text-xl font-black text-brand-blue-dark mb-4">
              {fr ? "À lire aussi" : "More Zanzibar guides"}
            </h2>
            <ul className="grid sm:grid-cols-2 gap-3">
              {otherGuides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${g.slug}`}
                    className="block rounded-xl border border-gray-200 px-4 py-3 font-semibold text-brand-blue hover:border-brand-gold hover:text-brand-gold transition-colors"
                  >
                    {g.linkLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
