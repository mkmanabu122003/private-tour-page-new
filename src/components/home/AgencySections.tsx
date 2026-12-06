import { Link } from "react-router-dom";
import { ArrowRight, BadgeCheck, Clock3, Globe2, Languages, MessageSquare, ShieldCheck, Star, UsersRound } from "lucide-react";
import { trackBookNowClick } from "@/lib/ga4";
import guidePortrait from "@/assets/About_page_Manabu_team_photo.webp";

/**
 * Home-page sections for the guide-network ("agency") positioning.
 * Shared by the English (/) and Spanish (/es) home pages so both stay in sync.
 * Copy follows docs/agency-pivot-requirements-2026-12.md §3–§5 and
 * docs/design-proposal.md (direction A, "Editorial Trust 2.0").
 */

export type HomeLang = "en" | "es";

const HERO_IMAGE = "/images/hero-hakone-fuji-torii.webp";
const HERO_IMAGE_SM = "/images/hero-hakone-fuji-torii-800.webp";

const COPY = {
  en: {
    hero: {
      eyebrow: "Private guides across Japan · English & Español",
      titleA: "Private Tours Across Japan",
      titleB: "with Licensed Local Guides",
      lead: "Tell us about your trip. Manabu — a licensed guide with 500+ tours — matches you with the right guide from our network.",
      primary: "Plan Your Private Tour",
      secondary: "See Tours",
      contact: "/contact",
      tours: "/tours",
      imageAlt: "Mt. Fuji and the red torii gate of Hakone Shrine seen across Lake Ashi",
      scrollLabel: "See featured tours",
    },
    stats: [
      { icon: UsersRound, value: "20+", label: "Private guides" },
      { icon: Languages, value: "EN · ES", label: "English & Spanish" },
      { icon: Globe2, value: "Japan-wide", label: "All regions" },
      { icon: Clock3, value: "24h", label: "Typical reply time" },
    ],
    how: {
      eyebrow: "How it works",
      title: "From First Message to Tour Day",
      steps: [
        {
          meta: "Step 1 · 2 min",
          title: "Tell us your trip",
          body: "Dates, places, interests and pace. Ask anything — there's no commitment.",
        },
        {
          meta: "Step 2 · Within 24h",
          title: "Matched by Manabu",
          body: "Manabu reads every request and picks the guide whose knowledge and style fit your trip, with a draft itinerary.",
        },
        {
          meta: "Step 3 · Your call",
          title: "Quote & confirm",
          body: "Adjust the plan until it feels right. Nothing to pay until you approve; larger bookings are secured with a deposit via PayPal.",
        },
        {
          meta: "Step 4 · Tour day",
          title: "Meet your guide",
          body: "Your guide meets you at the agreed spot. Their licence number is shared once your booking is confirmed.",
        },
      ],
    },
    network: {
      eyebrow: "Our guide network",
      title: "The Right Guide for Your Trip — Not Just Any Guide",
      body: "Tanuki Tabi Travel is a network of 20+ private guides who can take you anywhere in Japan. Many hold Japan's national guide-interpreter licence (全国通訳案内士), and Manabu knows each of them personally.",
      points: [
        { icon: BadgeCheck, title: "Licence checked", body: "We verify each guide's national licence before they guide for us." },
        { icon: MessageSquare, title: "Interviewed by Manabu", body: "Every guide is interviewed, and new guides are reviewed on their first tours." },
        { icon: Star, title: "Rated after every tour", body: "Guest feedback after each tour decides who we match next." },
      ],
      note: "Your guide's licence number is shared with you once your booking is confirmed.",
    },
    founder: {
      eyebrow: "Founder",
      title: "Every Request Is Read by Manabu",
      p1: "I'm Manabu, a National Government Licensed Guide Interpreter (全国通訳案内士) with over 500 tours completed and a 4.86-star average rating. Born in Kanazawa, raised in Kyoto, and now based in Tokyo.",
      p2a: "I started Tanuki Tabi Travel so more travelers could have the kind of private tour I'd want myself.",
      p2b: "I match you with the guide who fits your trip",
      p2c: " — and for some special trips, I guide you myself.",
      stats: [
        { value: "500+", label: "Tours guided" },
        { value: "4.86★", label: "Manabu's rating" },
        { value: "EN · ES", label: "Languages" },
      ],
      link: "More about Manabu",
      about: "/about",
      imageAlt: "Manabu, founder of Tanuki Tabi Travel and a government-licensed guide",
    },
  },
  es: {
    hero: {
      eyebrow: "Guías privados por todo Japón · Español & English",
      titleA: "Tours Privados por Todo Japón",
      titleB: "con Guías Locales con Licencia",
      lead: "Cuéntanos tu viaje. Manabu — guía con licencia y más de 500 tours — te asigna el guía ideal de nuestra red, también guías de habla hispana.",
      primary: "Planifica tu Tour Privado",
      secondary: "Ver Tours",
      contact: "/es/contact",
      tours: "/es/tours",
      imageAlt: "El monte Fuji y el torii rojo del santuario de Hakone vistos desde el lago Ashi",
      scrollLabel: "Ver tours destacados",
    },
    stats: [
      { icon: UsersRound, value: "20+", label: "Guías privados" },
      { icon: Languages, value: "ES · EN", label: "Guías de habla hispana" },
      { icon: Globe2, value: "Todo Japón", label: "Todas las regiones" },
      { icon: Clock3, value: "24 h", label: "Respuesta habitual" },
    ],
    how: {
      eyebrow: "Cómo funciona",
      title: "Del Primer Mensaje al Día del Tour",
      steps: [
        {
          meta: "Paso 1 · 2 min",
          title: "Cuéntanos tu viaje",
          body: "Fechas, lugares, intereses y ritmo. Pregunta lo que quieras, sin compromiso.",
        },
        {
          meta: "Paso 2 · En 24 h",
          title: "Manabu elige a tu guía",
          body: "Manabu lee cada solicitud y elige al guía cuyo conocimiento y estilo encajan con tu viaje, con un itinerario propuesto.",
        },
        {
          meta: "Paso 3 · Tú decides",
          title: "Presupuesto y confirmación",
          body: "Ajusta el plan hasta que te convenza. No pagas nada hasta aprobarlo; las reservas grandes se aseguran con un depósito por PayPal.",
        },
        {
          meta: "Paso 4 · El día del tour",
          title: "Conoce a tu guía",
          body: "Tu guía te espera en el punto acordado. Te enviamos su número de licencia cuando se confirma la reserva.",
        },
      ],
    },
    network: {
      eyebrow: "Nuestra red de guías",
      title: "El Guía Adecuado para tu Viaje, No Uno Cualquiera",
      body: "Tanuki Tabi Travel es una red de más de 20 guías privados que pueden acompañarte por todo Japón, incluidos guías de habla hispana, algo poco común en Japón. Muchos tienen la licencia nacional de guía-intérprete (全国通訳案内士), y Manabu los conoce a todos personalmente.",
      points: [
        { icon: BadgeCheck, title: "Licencia verificada", body: "Comprobamos la licencia nacional de cada guía antes de que trabaje con nosotros." },
        { icon: MessageSquare, title: "Entrevistados por Manabu", body: "Cada guía pasa una entrevista y revisamos sus primeros tours." },
        { icon: Star, title: "Valorados tras cada tour", body: "Las opiniones de los viajeros deciden a quién asignamos después." },
      ],
      note: "Te enviamos el número de licencia de tu guía cuando se confirma la reserva.",
    },
    founder: {
      eyebrow: "Fundador",
      title: "Manabu Lee Cada Solicitud",
      p1: "Soy Manabu, guía-intérprete con licencia nacional (全国通訳案内士), con más de 500 tours realizados y una valoración media de 4,86 estrellas. Nací en Kanazawa, crecí en Kioto y vivo en Tokio.",
      p2a: "Creé Tanuki Tabi Travel para que más viajeros vivan el tipo de tour privado que me gustaría vivir a mí.",
      p2b: "Te asigno el guía que mejor encaja con tu viaje",
      p2c: " y, en algunos viajes especiales, te guío yo mismo.",
      stats: [
        { value: "500+", label: "Tours guiados" },
        { value: "4,86★", label: "Valoración de Manabu" },
        { value: "ES · EN", label: "Idiomas" },
      ],
      link: "Más sobre Manabu",
      about: "/es/about",
      imageAlt: "Manabu, fundador de Tanuki Tabi Travel y guía con licencia oficial",
    },
  },
} as const;

const highlightStyle = { background: "linear-gradient(transparent 62%, #f4e5b6 62%)" };

const scrollToTours = () =>
  document.getElementById("featured-tours")?.scrollIntoView({ behavior: "smooth", block: "start" });

export const AgencyHero = ({ lang }: { lang: HomeLang }) => {
  const t = COPY[lang].hero;
  return (
    <section className="relative min-h-[80vh] md:min-h-[84vh] flex items-end md:items-center overflow-hidden">
      {/* Clicking the image area scrolls to Featured Tours (dead-click fix from
          Clarity, 2026-04). The CTAs sit in a sibling layer above it. */}
      <div
        className="absolute inset-0 cursor-pointer"
        onClick={scrollToTours}
        role="button"
        tabIndex={0}
        aria-label={t.scrollLabel}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            scrollToTours();
          }
        }}
      >
        <img
          src={HERO_IMAGE}
          srcSet={`${HERO_IMAGE_SM} 800w, ${HERO_IMAGE} 1600w`}
          sizes="100vw"
          alt={t.imageAlt}
          className="w-full h-full object-cover object-[50%_40%]"
          fetchpriority="high"
          width={1600}
          height={900}
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(10,16,32,0.25)_0%,rgba(10,16,32,0.55)_55%,rgba(10,16,32,0.82)_100%)] md:bg-[linear-gradient(90deg,rgba(10,16,32,0.78)_0%,rgba(10,16,32,0.55)_45%,rgba(10,16,32,0.12)_100%)]" />
      </div>

      <div className="relative w-full container-section pb-14 pt-28 md:py-24">
        <div className="max-w-[720px]">
          <p className="inline-flex items-center gap-3 text-[11px] sm:text-[12px] font-bold uppercase tracking-[0.18em] text-[#f4e5b6] animate-fade-in-up">
            <span className="inline-block h-0.5 w-10 bg-accent" aria-hidden="true" />
            {t.eyebrow}
          </p>
          <h1
            className="mt-5 text-[2.5rem] font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-[4rem] animate-fade-in-up"
            style={{ animationDelay: "0.1s", textShadow: "0 2px 24px rgba(0,0,0,0.35)" }}
          >
            {t.titleA} <span className="text-[#f4e5b6]">{t.titleB}</span>
          </h1>
          <p
            className="mt-6 max-w-[600px] text-lg leading-[1.6] text-white/95 md:text-xl animate-fade-in-up"
            style={{ animationDelay: "0.2s", textShadow: "0 1px 14px rgba(0,0,0,0.4)" }}
          >
            {t.lead}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
            <Link
              to={t.contact}
              data-cta="book-now-hero"
              className="btn-accent-on-dark px-8 py-4 text-base"
              onClick={() => trackBookNowClick(t.primary, "hero")}
            >
              {t.primary}
              <ArrowRight className="btn-arrow" />
            </Link>
            <Link
              to={t.tours}
              className="inline-flex items-center justify-center rounded-full border-[1.5px] border-white/60 px-7 py-[0.9rem] text-base font-semibold text-white transition-all duration-300 ease-out hover:bg-white/10 hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.secondary}
              <ArrowRight className="btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const NetworkStats = ({ lang }: { lang: HomeLang }) => (
  <section className="border-b border-border bg-card">
    <div className="container-section">
      <ul
        className="grid grid-cols-2 gap-y-7 gap-x-4 py-9 lg:grid-cols-4 lg:divide-x lg:divide-border"
        aria-label={lang === "es" ? "Nuestra red en cifras" : "Our network at a glance"}
      >
        {COPY[lang].stats.map((s) => (
          <li key={s.label} className="flex items-center gap-4 lg:px-8 first:lg:pl-0 last:lg:pr-0">
            <span className="hidden sm:flex h-12 w-12 shrink-0 items-center justify-center rounded-full border-[1.5px] border-border bg-background text-accent-ink">
              <s.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-serif text-[1.75rem] md:text-[2rem] font-semibold leading-none tracking-tight text-foreground lining-nums">
                {s.value}
              </span>
              <span className="mt-2 block text-[11px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                {s.label}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  </section>
);

export const HowItWorks = ({ lang }: { lang: HomeLang }) => {
  const t = COPY[lang].how;
  return (
    <section className="py-20 md:py-28">
      <div className="container-section">
        <div className="mb-12 max-w-3xl">
          <p className="eyebrow mb-4">{t.eyebrow}</p>
          <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
            {t.title}
          </h2>
        </div>
        <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {t.steps.map((step, i) => (
            <li key={step.title} className="relative rounded-lg border border-border bg-card p-6 md:p-7">
              <span
                className="font-serif text-[2.25rem] md:text-[3rem] font-semibold leading-none text-accent/70 lining-nums"
                aria-hidden="true"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.16em] text-accent-ink">{step.meta}</p>
              <h3 className="mt-2 font-serif text-[1.5rem] font-semibold leading-[1.2] text-foreground">{step.title}</h3>
              <p className="mt-3 text-[0.95rem] leading-[1.65] text-muted-foreground">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export const GuideNetwork = ({ lang }: { lang: HomeLang }) => {
  const t = COPY[lang].network;
  return (
    <section className="py-20 md:py-28 bg-indigo text-indigo-foreground">
      <div className="container-section">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <div>
            <p className="inline-flex items-center gap-3.5 text-[12px] font-bold uppercase tracking-[0.18em] text-[#f4e5b6] mb-4">
              <span className="inline-block h-0.5 w-14 bg-accent" aria-hidden="true" />
              {t.eyebrow}
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight">
              {t.title}
            </h2>
            <p className="mt-5 text-[1.0625rem] leading-[1.7] text-indigo-foreground/85">{t.body}</p>
            <p className="mt-6 flex items-start gap-3 rounded-md border border-white/15 bg-white/5 px-4 py-3 text-sm leading-[1.6] text-indigo-foreground/90">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-accent" aria-hidden="true" />
              {t.note}
            </p>
          </div>
          <ul className="grid gap-4">
            {t.points.map((p) => (
              <li key={p.title} className="flex gap-5 rounded-lg border border-white/12 bg-white/[0.04] p-6">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-accent/50 text-accent">
                  <p.icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <span>
                  <span className="block font-serif text-[1.375rem] font-semibold leading-tight">{p.title}</span>
                  <span className="mt-1.5 block text-[0.95rem] leading-[1.6] text-indigo-foreground/80">{p.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export const FounderNote = ({ lang }: { lang: HomeLang }) => {
  const t = COPY[lang].founder;
  return (
    <section className="py-20 md:py-28">
      <div className="container-section">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 items-center">
          <div className="mx-auto w-full max-w-[420px]">
            <div className="aspect-[4/5] overflow-hidden rounded-lg shadow-[var(--shadow-medium)]">
              <img
                src={guidePortrait}
                alt={t.imageAlt}
                className="h-full w-full object-cover"
                loading="lazy"
                width={600}
                height={750}
              />
            </div>
          </div>
          <div>
            <p className="eyebrow mb-4">{t.eyebrow}</p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              {t.title}
            </h2>
            <p className="mt-5 text-body">{t.p1}</p>
            <p className="mt-4 text-body">
              {t.p2a}{" "}
              <span className="font-semibold text-foreground" style={highlightStyle}>
                {t.p2b}
              </span>
              {t.p2c}
            </p>
            <dl className="mt-8 flex flex-wrap gap-x-12 gap-y-5 border-y border-border py-5">
              {t.stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-serif text-[2.25rem] font-semibold leading-none tracking-tight text-accent-ink lining-nums">
                    {s.value}
                  </dd>
                  <dd className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
            <Link to={t.about} className="btn-outline mt-8 inline-flex">
              {t.link}
              <ArrowRight className="btn-arrow" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
