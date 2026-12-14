import { useState } from "react";
import { Link } from "react-router-dom";
import { trackBookNowClick } from "@/lib/ga4";
import { siteDisplayPrice } from "@/data/tourPrices";
import manabuPortrait from "@/assets/About_page_Manabu_team_photo.webp";
import imperialPalace from "@/assets/imperial-palace.webp";
import "@/styles/jh-base.css";
import "@/styles/juice-home.css";

/**
 * Home page in the "Juice" layout (2026-12), shared by / and /es.
 *
 * Photos: people appear only in Manabu's own photos (portrait and a real
 * tour). Scenery is from Unsplash (Unsplash License — free for commercial
 * use, no permission or credit required); sources are listed in
 * docs/home-photo-credits.md. Temple/shrine photos whose owners ask for
 * permission before commercial use (e.g. Itsukushima, Kotoku-in) are not used.
 */

export type HomeLang = "en" | "es";

export interface Testimonial {
  text: string;
  author: string;
  /** Star rating from a review platform. Omit for feedback sent by email. */
  rating?: number;
  source?: "email";
}

const IMG = "/images/home";

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

type TourId = "asakusa" | "tsukiji-ginza" | "imperial-palace" | "kamakura-day-trip" | "hakone-day-trip" | "nikko-day-trip";

const TOURS: { id: TourId; image: string; en: [string, string, string]; es: [string, string, string] }[] = [
  { id: "asakusa", image: `${IMG}/tour-asakusa-pagoda-900.webp`, en: ["Culture", "Asakusa Walking Tour", "3 hours"], es: ["Cultura", "Tour por Asakusa", "3 horas"] },
  { id: "tsukiji-ginza", image: `${IMG}/tour-tsukiji-kaisendon-900.webp`, en: ["Food", "Tsukiji & Ginza Tour", "3 hours"], es: ["Gastronomía", "Tsukiji y Ginza", "3 horas"] },
  { id: "hakone-day-trip", image: `${IMG}/tour-hakone-ashi-fuji-900.webp`, en: ["Nature", "Hakone Day Trip", "8–10 hours"], es: ["Naturaleza", "Excursión a Hakone", "8–10 horas"] },
  { id: "imperial-palace", image: imperialPalace, en: ["History", "Imperial Palace & Marunouchi", "2.5 hours"], es: ["Historia", "Palacio Imperial y Marunouchi", "2,5 horas"] },
  { id: "kamakura-day-trip", image: `${IMG}/tour-kamakura-coast-fuji-900.webp`, en: ["Day trip", "Kamakura Day Trip", "7–8 hours"], es: ["Excursión", "Excursión a Kamakura", "7–8 horas"] },
  { id: "nikko-day-trip", image: `${IMG}/tour-nikko-autumn-falls-900.webp`, en: ["Day trip", "Nikko Day Trip", "9–10 hours"], es: ["Excursión", "Excursión a Nikko", "9–10 horas"] },
];

const COPY = {
  en: {
    base: "",
    heroAlt: "Mount Fuji glowing at sunrise, mirrored in Lake Kawaguchi",
    h1: ["Private tours across Japan", "with licensed local guides"],
    heroSub: "Explore Japan at your own pace, with a personal guide who knows the place like no one else.",
    heroCta: "Book a tour",
    display: "Our Tours",
    introH2: ["Experience Japan with a", "personal touch"],
    intro: [
      "We arrange ",
      "private tours",
      " across Japan with licensed local guides, matched personally by ",
      "Manabu",
      ", a guide with 500+ tours. He selects the guide best suited to your interests and travel style, then coordinates everything from the first message to the day of the tour. On special occasions, Manabu himself will be your guide.",
    ],
    introCta: "About us",
    introAlt: "Manabu talking with a group of guests at a shrine during a tour",
    figH2: "Trusted by travelers from around the world",
    figQuote: "Manabu's tour was one of the best I've been on.",
    figQuoteBy: "Solo traveler, walking tour with Manabu",
    figures: [
      ["500", "+", "walking tours guided by Manabu"],
      ["4.86", "★", "average rating from guests on Manabu's walking tours"],
      ["40", "+", "local guides across Japan in our network"],
      ["24", "h", "to hear back from a real person"],
    ],
    procEyebrow: "How it works",
    procH2: "From inquiry to tour day",
    procAlt: "A quiet, snow-dusted street of old wooden houses in Takayama",
    steps: [
      ["Inquiry", "Tell us your travel dates, region, and interests."],
      ["Matching", "Manabu reviews your request and selects the guide best suited to your trip."],
      ["Quote & Payment", "You receive a quote within 24 hours. Your booking is confirmed once payment arrives by PayPal: in full, or a 30% deposit for bookings of 2+ days."],
      ["Tour Day", "Your guide meets you at the arranged spot. Just enjoy the tour."],
    ],
    guidesEyebrow: "Guides",
    guidesH2: ["Access to Japan's best", "local guides"],
    guidesLead: "Our guides know their own regions deeply, from food and history to art and everyday local life.",
    guidesAlt: "A lantern-lit stone lane leading to the Yasaka Pagoda in Kyoto at night",
    tabs: [
      [
        "Licensed & experienced",
        "Many of our guides hold Japan's national guide-interpreter licence (全国通訳案内士). The state exam covers Japanese history, culture and geography, as well as fluent foreign-language skills.",
      ],
      [
        "Personal matching by Manabu",
        "Manabu reads every request himself and chooses the guide whose knowledge, language and style fit your trip — whether that's food, history, photography or a relaxed family day.",
      ],
    ],
    tabNote: "Guide credentials and licence numbers are shared once your booking is confirmed.",
    founderEyebrow: "Manabu",
    founderH2: ["From guide to", "curator"],
    founderAlt: "Manabu, founder of Tanuki Tabi Travel",
    quote:
      "“I have guided more than 500 tours in Tokyo. The best ones were never about the guide showing off — they were about travelers seeing a place through the eyes of someone who truly knows it. That is why I now focus on finding the right guide for each traveler.”",
    founderRole: "Founder · Licensed guide · 500+ tours · 4.86★",
    reviewsH2: "What travelers say",
    reviewsNote: "From guests on tours with Manabu and our local guides.",
    fromEmail: "From a guest’s email",
    guestPhotos: [
      ["guests-asakusa-omikuji", "Manabu helping guests draw an omikuji fortune at Senso-ji in Asakusa"],
      ["guests-sumida-family", "Manabu with a family of guests on the Sumida River promenade"],
      ["guests-nakamise-walk", "Guests walking with their guide down Nakamise shopping street in Asakusa"],
      ["guests-old-house", "Two guests smiling in front of an old wooden townhouse in Tokyo"],
    ],
    stars: "5 out of 5 stars",
    toursEyebrow: "Featured tours",
    toursH2: "Tours we offer",
    toursCta: "View all tours",
    from: "From",
    langs: "English · Spanish",
    inqAlt: "Sunlight on a quiet moss garden in Kyoto",
    inqH2: "Let's plan your Japan tour",
    inqText: "Tell us about your trip and Manabu will personally find the right guide for you. We typically respond within 24 hours.",
    inqCta: "Send an inquiry",
    blog: [
      { tag: "Food", title: "Ramen Guide Tokyo: What a Local Guide Orders", href: "/blog/ramen-guide-tokyo", image: "/images/blog/ramen-guide-hero.webp" },
      { tag: "Guides", title: "How to Choose a Private Tokyo Guide: 7 Questions to Ask", href: "/blog/how-to-choose-private-tokyo-guide", image: `${IMG}/blog-stone-steps-900.webp` },
      { tag: "Plan your trip", title: "Where to Stay in Tokyo: 7 Areas Ranked", href: "/blog/where-to-stay-in-tokyo-area-guide", image: `${IMG}/blog-tokyo-tower-900.webp` },
    ],
    blogCta: "View all articles",
  },
  es: {
    base: "/es",
    heroAlt: "El monte Fuji iluminado al amanecer y reflejado en el lago Kawaguchi",
    h1: ["Tours privados por todo Japón", "con guías locales con licencia"],
    heroSub: "Descubre Japón a tu ritmo, con un guía personal que conoce cada lugar como nadie.",
    heroCta: "Reserva un tour",
    display: "Tours",
    introH2: ["Japón con un", "toque personal"],
    intro: [
      "Organizamos ",
      "tours privados",
      " por todo Japón con guías locales con licencia, elegidos personalmente por ",
      "Manabu",
      ", un guía con más de 500 tours. Él selecciona al guía que mejor encaja con tus intereses y tu forma de viajar, y coordina todo desde el primer mensaje hasta el día del tour. En ocasiones especiales, el propio Manabu será tu guía.",
    ],
    introCta: "Sobre nosotros",
    introAlt: "Manabu conversando con un grupo de clientes en un santuario durante un tour",
    figH2: "La confianza de viajeros de todo el mundo",
    figQuote: "Manabu's tour was one of the best I've been on.",
    figQuoteBy: "Viajero en solitario, tour a pie con Manabu",
    figures: [
      ["500", "+", "tours a pie guiados por Manabu"],
      ["4,86", "★", "valoración media de los clientes de los tours a pie de Manabu"],
      ["40", "+", "guías locales en todo Japón en nuestra red"],
      ["24", "h", "para recibir respuesta de una persona real"],
    ],
    procEyebrow: "Cómo funciona",
    procH2: "De la consulta al día del tour",
    procAlt: "Una calle tranquila de casas antiguas de madera en Takayama, con restos de nieve",
    steps: [
      ["Consulta", "Cuéntanos tus fechas, la zona y tus intereses."],
      ["Asignación", "Manabu revisa tu solicitud y elige al guía más adecuado para tu viaje."],
      ["Presupuesto y pago", "Recibes un presupuesto en 24 horas. La reserva se confirma al recibir el pago por PayPal: completo, o un depósito del 30% en reservas de 2 días o más."],
      ["Día del tour", "Tu guía te espera en el punto acordado. Solo tienes que disfrutar."],
    ],
    guidesEyebrow: "Guías",
    guidesH2: ["Los mejores guías", "locales de Japón"],
    guidesLead: "Nuestros guías conocen a fondo su región: la gastronomía, la historia, el arte y la vida local. Incluye guías de habla hispana, algo poco común en Japón.",
    guidesAlt: "Un callejón empedrado iluminado por faroles hacia la pagoda Yasaka en Kioto, de noche",
    tabs: [
      [
        "Con licencia y experiencia",
        "Muchos de nuestros guías tienen la licencia nacional de guía-intérprete de Japón (全国通訳案内士). El examen estatal abarca la historia, la cultura y la geografía de Japón, además de un idioma extranjero con fluidez.",
      ],
      [
        "Asignación personal de Manabu",
        "Manabu lee cada solicitud y elige al guía cuyo conocimiento, idioma y estilo encajan con tu viaje: gastronomía, historia, fotografía o un día tranquilo en familia.",
      ],
    ],
    tabNote: "Te enviamos las credenciales y el número de licencia del guía cuando se confirma la reserva.",
    founderEyebrow: "Manabu",
    founderH2: ["De guía a", "curador"],
    founderAlt: "Manabu, fundador de Tanuki Tabi Travel",
    quote:
      "“He guiado más de 500 tours en Tokio. Los mejores nunca consistieron en que el guía se luciera, sino en que el viajero descubriera un lugar a través de los ojos de alguien que lo conoce de verdad. Por eso ahora me dedico a encontrar el guía adecuado para cada viajero.”",
    founderRole: "Fundador · Guía con licencia · 500+ tours · 4,86★",
    reviewsH2: "Lo que dicen los viajeros",
    reviewsNote: "De clientes de tours con Manabu y nuestros guías locales.",
    fromEmail: "De un correo de un cliente",
    guestPhotos: [
      ["guests-asakusa-omikuji", "Manabu ayudando a unos clientes a sacar un omikuji (papel de la fortuna) en Senso-ji, Asakusa"],
      ["guests-sumida-family", "Manabu con una familia de clientes en el paseo del río Sumida"],
      ["guests-nakamise-walk", "Clientes paseando con su guía por la calle comercial Nakamise, en Asakusa"],
      ["guests-old-house", "Dos clientes sonriendo frente a una antigua casa de madera en Tokio"],
    ],
    stars: "5 de 5 estrellas",
    toursEyebrow: "Tours destacados",
    toursH2: "Nuestros tours",
    toursCta: "Ver todos los tours",
    from: "Desde",
    langs: "Español · Inglés",
    inqAlt: "Luz del sol sobre un tranquilo jardín de musgo en Kioto",
    inqH2: "Planifiquemos tu viaje a Japón",
    inqText: "Cuéntanos tu viaje y Manabu buscará personalmente el guía adecuado para ti. Solemos responder en menos de 24 horas.",
    inqCta: "Enviar consulta",
    blog: [
      { tag: "Gastronomía", title: "Guía de ramen en Tokio: lo que pide un guía local", href: "/es/blog/guia-ramen-tokio", image: "/images/blog/ramen-guide-hero.webp" },
      { tag: "Guías", title: "Cómo elegir un guía privado en Tokio: 7 preguntas", href: "/es/blog/como-elegir-guia-privado-tokio", image: `${IMG}/blog-stone-steps-900.webp` },
      { tag: "Planifica tu viaje", title: "Dónde alojarse en Tokio: 7 zonas clasificadas", href: "/es/blog/donde-alojarse-en-tokio", image: `${IMG}/blog-tokyo-tower-900.webp` },
    ],
    blogCta: "Ver todos los artículos",
  },
} as const;

export const JuiceHome = ({ lang, testimonials }: { lang: HomeLang; testimonials: Testimonial[] }) => {
  const t = COPY[lang];
  const tabs = t.tabs as readonly (readonly [string, string])[];
  const [tab, setTab] = useState(0);
  const path = (p: string) => `${t.base}${p}`;
  const contact = path("/contact");

  return (
    <div className="jh">
      {/* Hero */}
      <section className="jh-hero" aria-labelledby="jh-hero-title">
        <img
          className="jh-hero__img"
          src={`${IMG}/hero-fuji-reflection-2000.webp`}
          srcSet={`${IMG}/hero-fuji-reflection-800.webp 800w, ${IMG}/hero-fuji-reflection-1200.webp 1200w, ${IMG}/hero-fuji-reflection-2000.webp 2000w`}
          sizes="100vw"
          alt={t.heroAlt}
          width={2000}
          height={1125}
          fetchpriority="high"
        />
        <div className="jh-hero__wash" aria-hidden="true" />
        <div className="jh-hero__content">
          <div className="jh-hero__left">
            <h1 id="jh-hero-title" className="jh-hero__headline">
              <span className="jh-hero__line">{t.h1[0]}</span>
              <span className="jh-hero__line">{t.h1[1]}</span>
            </h1>
            <p className="jh-hero__sub">{t.heroSub}</p>
            <div className="jh-hero__cta">
              <Link
                to={contact}
                data-cta="book-now-hero"
                className="jh-pill jh-pill--light"
                onClick={() => trackBookNowClick(t.heroCta, "hero")}
              >
                {t.heroCta}
                <Arrow />
              </Link>
            </div>
          </div>
          <span className="jh-hero__display" aria-hidden="true">
            {t.display}
          </span>
        </div>
      </section>

      {/* Introduction */}
      <section className="jh-intro">
        <div className="jh-container jh-intro__grid">
          <div>
            <h2 className="jh-heading">
              {t.introH2[0]}
              <br />
              {t.introH2[1]}
            </h2>
            <p className="jh-lead jh-intro__body">
              {t.intro[0]}
              <Link to={path("/tours")} className="jh-gold-link">
                {t.intro[1]}
              </Link>
              {t.intro[2]}
              <Link to={path("/about")} className="jh-gold-link">
                {t.intro[3]}
              </Link>
              {t.intro[4]}
            </p>
            <div className="jh-intro__cta">
              <Link to={path("/about")} className="jh-pill jh-pill--dark">
                {t.introCta}
                <Arrow />
              </Link>
            </div>
          </div>
          <div className="jh-intro__media">
            <img
              src="/images/tour-photos/group-photo.webp"
              alt={t.introAlt}
              loading="lazy"
              width={1600}
              height={1067}
              style={{ objectPosition: "62% 50%" }}
            />
          </div>
        </div>
      </section>

      {/* Figures */}
      <section className="jh-figures" aria-labelledby="jh-figures-title">
        <div className="jh-container jh-figures__inner">
          <div className="jh-figures__intro">
            <h2 id="jh-figures-title" className="jh-figures__heading">{t.figH2}</h2>
            <figure className="jh-figures__quote">
              <blockquote lang="en">{t.figQuote}</blockquote>
              <figcaption>{t.figQuoteBy}</figcaption>
            </figure>
          </div>
          <ul className="jh-figures__grid">
            {t.figures.map(([num, unit, label]) => (
              <li key={label}>
                <div className="jh-figures__num">
                  {num}
                  <span className="jh-figures__unit" aria-hidden={unit === "★" ? true : undefined}>{unit}</span>
                  {unit === "★" && <span className="sr-only">{lang === "es" ? " de 5 estrellas" : " out of 5 stars"}</span>}
                </div>
                <div className="jh-figures__label">{label}</div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Process */}
      <section className="jh-process">
        <div className="jh-container">
          <div className="jh-process__header">
            <span className="jh-eyebrow">{t.procEyebrow}</span>
            <h2 className="jh-heading">{t.procH2}</h2>
          </div>
          <div className="jh-process__media">
            <img
              src={`${IMG}/process-takayama-old-town-1600.webp`}
              srcSet={`${IMG}/process-takayama-old-town-800.webp 800w, ${IMG}/process-takayama-old-town-1600.webp 1600w`}
              sizes="(max-width: 1440px) 100vw, 1380px"
              alt={t.procAlt}
              loading="lazy"
              width={1600}
              height={900}
              style={{ objectPosition: "50% 60%" }}
            />
          </div>
          <ol className="jh-process__steps">
            {t.steps.map(([title, desc], i) => (
              <li key={title}>
                <div className="jh-step__num" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="jh-step__title">{title}</h3>
                <p className="jh-step__desc">{desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Guides */}
      <section className="jh-guides">
        <div className="jh-container jh-guides__grid">
          <div className="jh-guides__media">
            <img
              src={`${IMG}/guides-kyoto-yasaka-night-1000.webp`}
              srcSet={`${IMG}/guides-kyoto-yasaka-night-600.webp 600w, ${IMG}/guides-kyoto-yasaka-night-1000.webp 1000w`}
              sizes="(max-width: 800px) 100vw, 50vw"
              alt={t.guidesAlt}
              loading="lazy"
              width={1000}
              height={1250}
            />
          </div>
          <div className="jh-guides__content">
            <span className="jh-eyebrow">{t.guidesEyebrow}</span>
            <h2 className="jh-heading">
              {t.guidesH2[0]}
              <br />
              {t.guidesH2[1]}
            </h2>
            <p className="jh-lead jh-guides__lead">{t.guidesLead}</p>
            <div className="jh-tabs">
              <div className="jh-tabs__list" role="tablist" aria-label={t.guidesEyebrow}>
                {tabs.map(([label], i) => (
                  <button
                    key={label}
                    type="button"
                    role="tab"
                    id={`jh-tab-${i}`}
                    aria-selected={tab === i}
                    aria-controls="jh-tabpanel"
                    tabIndex={tab === i ? 0 : -1}
                    className="jh-tabs__btn"
                    onClick={() => setTab(i)}
                    onKeyDown={(e) => {
                      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
                        const next = (i + 1) % tabs.length;
                        setTab(next);
                        document.getElementById(`jh-tab-${next}`)?.focus();
                      }
                    }}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <div className="jh-tabs__panel" id="jh-tabpanel" role="tabpanel" aria-labelledby={`jh-tab-${tab}`}>
                <p>{tabs[tab][1]}</p>
                <p className="jh-tabs__note">{t.tabNote}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="jh-founder">
        <div className="jh-container jh-founder__grid">
          <div className="jh-founder__media">
            <img src={manabuPortrait} alt={t.founderAlt} loading="lazy" width={600} height={800} />
          </div>
          <div className="jh-founder__content">
            <span className="jh-eyebrow">{t.founderEyebrow}</span>
            <h2 className="jh-heading">
              {t.founderH2[0]}
              <br />
              {t.founderH2[1]}
            </h2>
            <blockquote className="jh-founder__quote">{t.quote}</blockquote>
            <p className="jh-founder__name">Manabu</p>
            <p className="jh-founder__role">{t.founderRole}</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="jh-reviews">
        <div className="jh-container">
          <h2 className="jh-heading">{t.reviewsH2}</h2>
          <p className="jh-reviews__note">{t.reviewsNote}</p>
          <ul className="jh-reviews__photos">
            {t.guestPhotos.map(([file, alt]) => (
              <li key={file}>
                <img
                  src={`${IMG}/${file}-800.webp`}
                  srcSet={`${IMG}/${file}-400.webp 400w, ${IMG}/${file}-800.webp 800w`}
                  sizes="(max-width: 800px) 50vw, 25vw"
                  alt={alt}
                  loading="lazy"
                  width={800}
                  height={800}
                />
              </li>
            ))}
          </ul>
          <div className="jh-reviews__grid">
            {testimonials.map((r) => (
              <figure key={r.author} className="jh-review">
                <div>
                  {r.rating ? (
                    <div className="jh-review__stars" role="img" aria-label={t.stars}>
                      {Array.from({ length: r.rating }).map((_, i) => (
                        <Star key={i} />
                      ))}
                    </div>
                  ) : (
                    <div className="jh-review__source">{t.fromEmail}</div>
                  )}
                  <blockquote className="jh-review__quote" lang="en">“{r.text}”</blockquote>
                </div>
                <figcaption className="jh-review__author">{r.author}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Featured tours */}
      <section id="featured-tours" className="jh-tours scroll-mt-20">
        <div className="jh-container">
          <div className="jh-tours__header">
            <div>
              <span className="jh-eyebrow">{t.toursEyebrow}</span>
              <h2 className="jh-heading">{t.toursH2}</h2>
            </div>
            <Link to={path("/tours")} className="jh-pill jh-pill--dark">
              {t.toursCta}
              <Arrow />
            </Link>
          </div>
          <div className="jh-tours__grid">
            {TOURS.map((tour) => {
              const [cat, title, duration] = tour[lang];
              return (
                <Link key={tour.id} to={path(`/tours/${tour.id}`)} className="jh-tour">
                  <div className="jh-tour__media">
                    <img src={tour.image} alt="" loading="lazy" width={900} height={600} />
                  </div>
                  <div className="jh-tour__body">
                    <div className="jh-tour__cat">{cat}</div>
                    <h3 className="jh-tour__title">{title}</h3>
                    <div className="jh-tour__meta">
                      <div>
                        {duration} · {t.from} {siteDisplayPrice(tour.id, lang)}
                      </div>
                      <div>{t.langs}</div>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Inquiry banner */}
      <section className="jh-inquiry">
        <img
          src={`${IMG}/inquiry-moss-sunlit-2000.webp`}
          srcSet={`${IMG}/inquiry-moss-sunlit-1000.webp 1000w, ${IMG}/inquiry-moss-sunlit-2000.webp 2000w`}
          sizes="100vw"
          alt={t.inqAlt}
          loading="lazy"
          width={2000}
          height={856}
        />
        <div className="jh-inquiry__wash" aria-hidden="true" />
        <div className="jh-inquiry__content">
          <h2 className="jh-inquiry__heading">{t.inqH2}</h2>
          <p className="jh-inquiry__text">{t.inqText}</p>
          <div className="jh-inquiry__cta">
            <Link
              to={contact}
              data-cta="book-now-footer"
              className="jh-pill jh-pill--light"
              onClick={() => trackBookNowClick(t.inqCta, "footer")}
            >
              {t.inqCta}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="jh-blog">
        <div className="jh-container">
          <div className="jh-blog__grid">
            {t.blog.map((post) => (
              <Link key={post.href} to={post.href} className="jh-blog-card">
                <div className="jh-blog-card__media">
                  <img src={post.image} alt="" loading="lazy" width={900} height={600} />
                </div>
                <div className="jh-blog-card__tag">{post.tag}</div>
                <h3 className="jh-blog-card__title">{post.title}</h3>
              </Link>
            ))}
          </div>
          <div className="jh-blog__footer">
            <Link to={path("/blog")} className="jh-pill jh-pill--dark">
              {t.blogCta}
              <Arrow />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
