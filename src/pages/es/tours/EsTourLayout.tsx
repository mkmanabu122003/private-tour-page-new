import type { ReactNode } from "react";
import { JhPage } from "@/components/jh/JhPage";
import { TourHero } from "@/components/jh/TourHero";
import { BookingCard, type Fact } from "@/components/jh/BookingCard";
import { Gallery } from "@/components/jh/Gallery";
import { RelatedTours } from "@/components/jh/RelatedTours";
import { CtaBand } from "@/components/jh/CtaBand";
import type { Crumb } from "@/components/jh/Breadcrumbs";
import { TourInclusions } from "@/components/tours/TourInclusions";
import { TourTrustBlock } from "@/components/tours/TourTrustBlock";
import { withFrom, perGroupNote } from "@/data/tourPrices";
import { trackBookNowClick } from "@/lib/ga4";
import { tokyoTours, dayTrips } from "@/pages/es/EsTours";

/** Related tours per slug: the same mapping as the English tour detail page. */
const relatedTours: Record<string, string[]> = {
  asakusa: ["yanaka", "tsukiji-ginza", "kamakura-day-trip"],
  yanaka: ["asakusa", "imperial-palace", "nikko-day-trip"],
  "shibuya-harajuku": ["tsukiji-ginza", "asakusa", "hakone-day-trip"],
  "tsukiji-ginza": ["asakusa", "imperial-palace", "kamakura-day-trip"],
  "imperial-palace": ["asakusa", "tsukiji-ginza", "nikko-day-trip"],
  custom: ["asakusa", "shibuya-harajuku", "hakone-day-trip"],
  "kamakura-day-trip": ["hakone-day-trip", "nikko-day-trip", "custom"],
  "hakone-day-trip": ["kamakura-day-trip", "nikko-day-trip", "custom"],
  "nikko-day-trip": ["kamakura-day-trip", "hakone-day-trip", "custom"],
};

const allTours = [...tokyoTours, ...dayTrips];

export const esTourCrumbs = (name: string, slug: string): Crumb[] => [
  { name: "Inicio", path: "/es" },
  { name: "Tours", path: "/es/tours" },
  { name, path: `/es/tours/${slug}` },
];

export interface EsTourImage {
  src: string;
  alt: string;
}

export interface EsTourLayoutProps {
  slug: string;
  crumbs: Crumb[];
  category: string;
  duration: string;
  h1: string;
  sub?: ReactNode;
  images: EsTourImage[];
  /** Display price from siteDisplayPrice(slug, "es"). */
  price: string;
  peakLine?: string | null;
  /** Duración, Tamaño del grupo, Hora de inicio, Punto de encuentro (only those the page has). */
  facts: Fact[];
  about?: ReactNode;
  highlightsHeading?: string;
  highlights: string[];
  itineraryHeading?: string;
  itinerary: { time: string; activity: string }[];
  included: string[];
  excluded?: string[];
  whyGuide?: ReactNode;
  practicalInfo?: Fact[];
  suitableFor?: string[];
  bookHref: string;
  ctaHeading: string;
  /** Rendered after the gallery (ValueComparisonEs) when the tour has a fixed price. */
  valueComparison?: ReactNode;
  /** The page's TourCommonFaq block. */
  faq: ReactNode;
}

/** Shared render for the Spanish tour detail pages (same structure as TourDetail.tsx). */
export const EsTourLayout = ({
  slug,
  crumbs,
  category,
  duration,
  h1,
  sub,
  images,
  price,
  peakLine,
  facts,
  about,
  highlightsHeading = "Puntos destacados",
  highlights,
  itineraryHeading = "Itinerario",
  itinerary,
  included,
  excluded,
  whyGuide,
  practicalInfo,
  suitableFor,
  bookHref,
  ctaHeading,
  valueComparison,
  faq,
}: EsTourLayoutProps) => {
  const isYen = Boolean(perGroupNote(price, "es"));
  const heroFacts: Fact[] = [
    { label: "Precio", value: isYen ? `${withFrom(price, "es")} por grupo` : price },
    ...facts.filter((f) => f.label !== "Punto de encuentro"),
  ];
  const timed = itinerary.some((i) => i.time);
  const related = (relatedTours[slug] || []).flatMap((id) => {
    const t = allTours.find((tour) => tour.id === id);
    if (!t) return [];
    return [{
      key: t.id,
      to: `/es/tours/${t.id}`,
      image: t.image,
      imageAlt: t.title,
      category: t.category,
      title: t.title,
      meta: `${t.duration} · Inglés · Español`,
      price: withFrom(t.price, "es"),
      priceNote: perGroupNote(t.price, "es"),
    }];
  });

  return (
    <JhPage>
      <TourHero
        crumbs={crumbs}
        crumbsLabel="Ruta de navegación"
        eyebrow={`${category} · ${duration}`}
        title={h1}
        sub={sub}
        image={images[0]}
        facts={heroFacts}
      />

      <section className="jh-detail">
        <div className="jh-container jh-detail__grid">
          <div className="jh-detail__main">
            {about && (
              <section>
                <h2 className="jh-h2">Sobre este tour</h2>
                <p className="jh-text">{about}</p>
              </section>
            )}

            <section>
              <h2 className="jh-h2">{highlightsHeading}</h2>
              <ol className="jh-numlist">
                {highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </section>

            <section>
              <h2 className="jh-h2">{itineraryHeading}</h2>
              <ol className={timed ? "jh-timeline" : "jh-timeline jh-timeline--untimed"}>
                {itinerary.map((item, index) => (
                  <li key={index}>
                    {timed && <span className="jh-timeline__time">{item.time}</span>}
                    <span>{item.activity}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section>
              <TourInclusions lang="es" tourIncluded={included} tourExcluded={excluded} />
              <div className="jh-detail__trust">
                <TourTrustBlock lang="es" />
              </div>
            </section>

            {whyGuide && (
              <section>
                <h2 className="jh-h2">¿Por qué con guía?</h2>
                <p className="jh-text">{whyGuide}</p>
              </section>
            )}

            {practicalInfo && (
              <section>
                <h2 className="jh-h2">Información práctica</h2>
                <dl className="jh-facts-list">
                  {practicalInfo.map((f) => (
                    <div key={f.label}>
                      <dt>{f.label}</dt>
                      <dd>{f.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {suitableFor && suitableFor.length > 0 && (
              <section>
                <h2 className="jh-h2">Ideal para</h2>
                <ul className="jh-tags">
                  {suitableFor.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          <aside className="jh-detail__aside">
            <BookingCard
              price={price}
              lang="es"
              peakLine={peakLine}
              facts={facts}
              ctaHref={bookHref}
              ctaLabel="Consultar disponibilidad"
              dataCta="book-now-tour-sidebar"
              onCtaClick={() => trackBookNowClick("Consultar disponibilidad", "tour-sidebar")}
              note="Tour privado · Guía con licencia · Inglés o español"
            />
          </aside>
        </div>
      </section>

      {images.length > 2 && <Gallery images={images.slice(1, 4)} />}

      {valueComparison}

      {faq}

      {related.length > 0 && (
        <RelatedTours
          eyebrow="Sigue explorando"
          heading="También te puede gustar"
          allLabel="Ver todos los tours"
          allHref="/es/tours"
          tours={related}
        />
      )}

      <CtaBand
        heading={ctaHeading}
        text="Cuéntanos tus fechas y el tamaño del grupo. Solemos responder en menos de 24 horas."
        ctaLabel="Consultar disponibilidad"
        to={bookHref}
        imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
      />
    </JhPage>
  );
};
