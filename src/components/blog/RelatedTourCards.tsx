import { Link } from "react-router-dom";
import { Clock, ArrowRight } from "lucide-react";
import { trackBookNowClick } from "@/lib/ga4";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { siteDisplayPrice } from "@/data/tourPrices";
import { GROUP_TIER_PRICES } from "@/data/groupTierPrices";
import { useBlogLang } from "./useBlogLang";

interface TourInfo {
  id: string;
  title: string;
  duration: string;
  price: string;
  link: string;
  image: string;
  subtitle?: string;
}

// Shared image paths — same as Tour list page (Tours.tsx)
const tourImages: Record<string, string> = {
  asakusa: "/images/tours/asakusa-kaminarimon-gate.webp",
  yanaka: "/images/blog/yanaka-ginza-shopping-street.webp",
  "shibuya-harajuku": "/images/tours/shibuya-crossing-tokyo.webp",
  "tsukiji-ginza": "/images/tours/tsukiji-outer-market.webp",
  "imperial-palace": "/images/tours/imperial-palace-gardens.webp",
  custom: "/images/tour-photos/group-photo.webp",
  "tokyo-food-tour": "/images/tours/tokyo-food-tour-hero.webp",
  "tokyo-night-tour": "/images/tours/tokyo-night-tour-hero.webp",
  "kamakura-day-trip": "/images/tours/kamakura-great-buddha.webp",
  "hakone-day-trip": "/images/tours/hakone-lake-ashi-fuji.webp",
  "nikko-day-trip": "/images/blog/nikko-toshogu-hero.webp",
};

const tourCatalog: Record<string, TourInfo> = {
  asakusa: {
    id: "asakusa",
    title: "Asakusa Walking Tour",
    duration: "3 hours",
    price: `From ${siteDisplayPrice("asakusa", "en")}`,
    link: "/tours/asakusa",
    image: tourImages.asakusa,
  },
  yanaka: {
    id: "yanaka",
    title: "Ueno & Yanaka Discovery",
    duration: "4 hours",
    price: `From ${siteDisplayPrice("yanaka", "en")}`,
    link: "/tours/yanaka",
    image: tourImages.yanaka,
  },
  "shibuya-harajuku": {
    id: "shibuya-harajuku",
    title: "Shibuya & Harajuku Tour",
    duration: "3.5 hours",
    price: `From ${siteDisplayPrice("shibuya-harajuku", "en")}`,
    link: "/tours/shibuya-harajuku",
    image: tourImages["shibuya-harajuku"],
  },
  "tsukiji-ginza": {
    id: "tsukiji-ginza",
    title: "Tsukiji & Ginza Tour",
    duration: "3 hours",
    price: `From ${siteDisplayPrice("tsukiji-ginza", "en")}`,
    link: "/tours/tsukiji-ginza",
    image: tourImages["tsukiji-ginza"],
  },
  "imperial-palace": {
    id: "imperial-palace",
    title: "Imperial Palace Tour",
    duration: "2.5 hours",
    price: `From ${siteDisplayPrice("imperial-palace", "en")}`,
    link: "/tours/imperial-palace",
    image: tourImages["imperial-palace"],
  },
  custom: {
    id: "custom",
    title: "Custom Private Tour",
    duration: "Flexible",
    price: "Tailored to your trip",
    link: "/tours/custom",
    image: tourImages.custom,
  },
  "tokyo-food-tour": {
    id: "tokyo-food-tour",
    title: "Tokyo Food Tour",
    duration: "3-7 hours",
    price: `${siteDisplayPrice("tokyo-food-tour", "en")}, ${GROUP_TIER_PRICES["tokyo-food-tour"].includesEn}`,
    link: "/tours/tokyo-food-tour",
    image: tourImages["tokyo-food-tour"],
  },
  "tokyo-night-tour": {
    id: "tokyo-night-tour",
    title: "Tokyo Night Tour",
    duration: "3-4 hours",
    price: `${siteDisplayPrice("tokyo-night-tour", "en")}, ${GROUP_TIER_PRICES["tokyo-night-tour"].includesEn}`,
    link: "/tours/tokyo-night-tour",
    image: tourImages["tokyo-night-tour"],
  },
  "kamakura-day-trip": {
    id: "kamakura-day-trip",
    title: "Kamakura Day Trip",
    duration: "7-8 hours",
    price: `From ${siteDisplayPrice("kamakura-day-trip", "en")}`,
    link: "/tours/kamakura-day-trip",
    image: tourImages["kamakura-day-trip"],
  },
  "hakone-day-trip": {
    id: "hakone-day-trip",
    title: "Hakone Day Trip",
    duration: "8-10 hours",
    price: `From ${siteDisplayPrice("hakone-day-trip", "en")}`,
    link: "/tours/hakone-day-trip",
    image: tourImages["hakone-day-trip"],
  },
  "nikko-day-trip": {
    id: "nikko-day-trip",
    title: "Nikko Day Trip",
    duration: "9-10 hours",
    price: `From ${siteDisplayPrice("nikko-day-trip", "en")}`,
    link: "/tours/nikko-day-trip",
    image: tourImages["nikko-day-trip"],
  },
};

const esTourCatalog: Record<string, TourInfo> = {
  asakusa: {
    id: "asakusa",
    title: "Tour por Asakusa",
    duration: "3 horas",
    price: `Desde ${siteDisplayPrice("asakusa", "es")}`,
    link: "/es/tours/asakusa",
    image: tourImages.asakusa,
  },
  yanaka: {
    id: "yanaka",
    title: "Ueno y Yanaka",
    duration: "4 horas",
    price: `Desde ${siteDisplayPrice("yanaka", "es")}`,
    link: "/es/tours/yanaka",
    image: tourImages.yanaka,
  },
  "shibuya-harajuku": {
    id: "shibuya-harajuku",
    title: "Shibuya y Harajuku",
    duration: "3.5 horas",
    price: `Desde ${siteDisplayPrice("shibuya-harajuku", "es")}`,
    link: "/es/tours/shibuya-harajuku",
    image: tourImages["shibuya-harajuku"],
  },
  "tsukiji-ginza": {
    id: "tsukiji-ginza",
    title: "Tsukiji y Ginza",
    duration: "3 horas",
    price: `Desde ${siteDisplayPrice("tsukiji-ginza", "es")}`,
    link: "/es/tours/tsukiji-ginza",
    image: tourImages["tsukiji-ginza"],
  },
  "imperial-palace": {
    id: "imperial-palace",
    title: "Palacio Imperial",
    duration: "2.5 horas",
    price: `Desde ${siteDisplayPrice("imperial-palace", "es")}`,
    link: "/es/tours/imperial-palace",
    image: tourImages["imperial-palace"],
  },
  custom: {
    id: "custom",
    title: "Tour Personalizado",
    duration: "Flexible",
    price: "A medida de tu viaje",
    link: "/es/tours/custom",
    image: tourImages.custom,
  },
  "tokyo-food-tour": {
    id: "tokyo-food-tour",
    title: "Tour Gastronómico",
    duration: "3-7 horas",
    price: `${siteDisplayPrice("tokyo-food-tour", "es")}, ${GROUP_TIER_PRICES["tokyo-food-tour"].includesEs}`,
    link: "/es/tours/custom",
    image: tourImages["tokyo-food-tour"],
  },
  "tokyo-night-tour": {
    id: "tokyo-night-tour",
    title: "Tour Nocturno",
    duration: "3-4 horas",
    price: `${siteDisplayPrice("tokyo-night-tour", "es")}, ${GROUP_TIER_PRICES["tokyo-night-tour"].includesEs}`,
    link: "/es/tours/custom",
    image: tourImages["tokyo-night-tour"],
  },
  "kamakura-day-trip": {
    id: "kamakura-day-trip",
    title: "Excursión a Kamakura",
    duration: "7-8 horas",
    price: `Desde ${siteDisplayPrice("kamakura-day-trip", "es")}`,
    link: "/es/tours/kamakura-day-trip",
    image: tourImages["kamakura-day-trip"],
  },
  "hakone-day-trip": {
    id: "hakone-day-trip",
    title: "Excursión a Hakone",
    duration: "8-10 horas",
    price: `Desde ${siteDisplayPrice("hakone-day-trip", "es")}`,
    link: "/es/tours/hakone-day-trip",
    image: tourImages["hakone-day-trip"],
  },
  "nikko-day-trip": {
    id: "nikko-day-trip",
    title: "Excursión a Nikko",
    duration: "9-10 horas",
    price: `Desde ${siteDisplayPrice("nikko-day-trip", "es")}`,
    link: "/es/tours/nikko-day-trip",
    image: tourImages["nikko-day-trip"],
  },
};

interface RelatedTourCardsProps {
  tourIds: string[];
  showViewAll?: boolean;
  customSubtitles?: Record<string, string>;
  /** Defaults to the language of the current route (/es/... = Spanish). */
  lang?: "en" | "es";
}

export const RelatedTourCards = ({
  tourIds,
  showViewAll = false,
  customSubtitles,
  lang: langProp,
}: RelatedTourCardsProps) => {
  const routeLang = useBlogLang();
  const lang = langProp ?? routeLang;
  const catalog = lang === "es" ? esTourCatalog : tourCatalog;
  const toursPath = lang === "es" ? "/es/tours" : "/tours";

  const tours = tourIds
    .map((id) => catalog[id])
    .filter(Boolean);

  if (tours.length === 0) return null;

  const labels = lang === "es"
    ? { tag: "Tours Privados", heading: "Explora Tokio con un Guía con Licencia", bookNow: "Reservar Ahora", viewDetails: "Ver detalles", viewAll: "Ver Todos los Tours" }
    : { tag: "Private Tours", heading: "Explore Tokyo With a Licensed Guide", bookNow: "Book Now", viewDetails: "View details", viewAll: "View All Tours" };

  return (
    <section className="py-16 bg-secondary/30 border-t border-border">
      <div className="container-section">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-label text-accent mb-3">{labels.tag}</p>
            <h2 className="heading-section text-foreground">
              {labels.heading}
            </h2>
          </div>

          <div className="grid gap-4 max-w-3xl mx-auto">
            {tours.map((tour) => (
              <div
                key={tour.id}
                className="group bg-card border border-border rounded-lg overflow-hidden grid grid-cols-[120px_1fr] sm:grid-cols-[140px_1fr_auto] gap-4 sm:gap-5 items-center p-3 sm:p-4 shadow-[var(--shadow-card)] hover:border-accent/50 hover:shadow-[var(--shadow-medium)] transition-all"
              >
                <Link to={tour.link} data-cta="blog-tour-card-image" className="block aspect-[4/3] overflow-hidden rounded-md bg-muted">
                  <img
                    src={tour.image}
                    alt={tour.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={280}
                    height={210}
                  />
                </Link>
                <div className="min-w-0">
                  <Link to={tour.link} data-cta="blog-tour-card" className="block">
                    <h3 className="text-base font-semibold text-foreground leading-snug group-hover:text-accent transition-colors">
                      {tour.title}
                    </h3>
                  </Link>
                  {customSubtitles?.[tour.id] && (
                    <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                      {customSubtitles[tour.id]}
                    </p>
                  )}
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      {tour.duration}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-foreground">{tour.price}</span>
                  </div>
                </div>
                <Link
                  to={getTourContactHref(lang, tour.id)}
                  data-cta="book-now-blog-related"
                  className="btn-accent-sm max-sm:min-h-[44px] col-span-2 sm:col-span-1 sm:whitespace-nowrap"
                  onClick={() => trackBookNowClick(labels.bookNow, "blog-related")}
                >
                  {labels.bookNow}
                  <ArrowRight className="btn-arrow" />
                </Link>
              </div>
            ))}
          </div>

          {showViewAll && (
            <div className="mt-8 text-center">
              <Link
                to={toursPath}
                className="inline-flex items-center gap-2 text-accent font-medium hover:underline"
              >
                {labels.viewAll}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
