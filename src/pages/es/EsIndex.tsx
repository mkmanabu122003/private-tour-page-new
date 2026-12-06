// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { trackBookNowClick } from "@/lib/ga4";
import { TourCard } from "@/components/tours/TourCard";
import { AgencyHero, NetworkStats, HowItWorks, GuideNetwork, FounderNote } from "@/components/home/AgencySections";
import { siteDisplayPrice } from "@/data/tourPrices";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import tourUeno from "@/assets/tour-ueno.webp";
import imperialPalace from "@/assets/imperial-palace.webp";
import hamarikyu from "@/assets/hamarikyu.webp";

const tours = [
  {
    id: "asakusa",
    title: "Tour por Asakusa",
    description: "Descubre el corazón del viejo Tokio. Visita el Templo Senso-ji, explora tiendas tradicionales y prueba la comida callejera local.",
    duration: "3 horas",
    price: siteDisplayPrice("asakusa", "es"),
    difficulty: "Fácil",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
  },
  {
    id: "yanaka",
    title: "Descubrimiento de Ueno y Yanaka",
    description: "Experimenta el encanto nostálgico de los barrios antiguos de Tokio, templos tradicionales y rincones locales escondidos.",
    duration: "4 horas",
    price: siteDisplayPrice("yanaka", "es"),
    difficulty: "Fácil",
    image: tourUeno,
  },
  {
    id: "shibuya-harajuku",
    title: "Tour por Shibuya y Harajuku",
    description: "Explora el centro de la cultura juvenil de Tokio. Desde el famoso cruce de Shibuya hasta las calles de moda de Harajuku y el Santuario Meiji.",
    duration: "3.5 horas",
    price: siteDisplayPrice("shibuya-harajuku", "es"),
    difficulty: "Fácil",
    image: "/images/tours/shibuya-crossing-tokyo.webp",
  },
  {
    id: "tsukiji-ginza",
    title: "Tour por Tsukiji y Ginza",
    description: "Experimenta las delicias culinarias de Tokio en el Mercado Exterior de Tsukiji y pasea por el elegante distrito comercial de Ginza.",
    duration: "3 horas",
    price: siteDisplayPrice("tsukiji-ginza", "es"),
    difficulty: "Fácil",
    image: "/images/tours/tsukiji-market-food-tokyo.webp",
  },
  {
    id: "imperial-palace",
    title: "Palacio Imperial y Marunouchi",
    description: "Descubre el corazón histórico y el distrito empresarial moderno de Tokio. Pasea por los Jardines del Este y contempla el Palacio Imperial.",
    duration: "2.5 horas",
    price: siteDisplayPrice("imperial-palace", "es"),
    difficulty: "Fácil",
    image: imperialPalace,
  },
  {
    id: "kamakura-day-trip",
    title: "Excursión a Kamakura",
    description: "Explora el Gran Buda de Kamakura, templos ancestrales y el encanto costero en una excursión privada de un día desde Tokio.",
    duration: "7-8 horas",
    price: siteDisplayPrice("kamakura-day-trip", "es"),
    difficulty: "Fácil-Moderado",
    image: "/images/tours/kamakura-great-buddha.webp",
  },
  {
    id: "hakone-day-trip",
    title: "Excursión a Hakone",
    description: "Contempla el Monte Fuji, navega por el Lago Ashi y vive la cultura termal en una excursión privada guiada desde Tokio.",
    duration: "8-10 horas",
    price: siteDisplayPrice("hakone-day-trip", "es"),
    difficulty: "Fácil",
    image: "/images/tours/hakone-lake-ashi-fuji.webp",
  },
  {
    id: "nikko-day-trip",
    title: "Excursión a Nikko",
    description: "Visita el Santuario Toshogu, Patrimonio de la Humanidad, impresionantes cascadas y paisajes de montaña en una excursión desde Tokio.",
    duration: "9-10 horas",
    price: siteDisplayPrice("nikko-day-trip", "es"),
    difficulty: "Moderado",
    // TODO: replace with Nikko image (e.g. toshogu shrine, kegon falls)
    image: hamarikyu,
  },
  {
    id: "custom",
    title: "Tour Privado Personalizado",
    description: "Crea tu experiencia perfecta en Tokio. Cuéntame tus intereses y diseñaré un itinerario personalizado solo para ti.",
    duration: "Flexible",
    price: "A medida de tu viaje",
    difficulty: "Personalizable",
    // TODO: replace with custom tour image (e.g. a map, planning scene, or collage)
    image: "/images/tour-photos/group-photo.webp",
  },
];

const testimonials = [
  {
    text: "We did 3 tours in Tokyo and Manabu's was by far the most informative and engaging. He was very clear in his delivery and offered interesting cultural insights as sidebars to each venue we visited. Highly recommended!",
    author: "Couple visiting Tokyo",
    rating: 5,
  },
  {
    text: "Manabu's tour was one of the best I've been on. He is professional, kind, very knowledgeable and an awesome story-teller. His route is well-planned and offers fun experiences. You can tell he is a full-time tour guide because of the effort he puts in.",
    author: "Solo traveler",
    rating: 5,
  },
  {
    text: "This was an excellent tour. Manabu was entertaining, charismatic and knowledgeable. All places visited were awesome and he provided very interesting tips. A great start to our Japan trip.",
    author: "First-time visitors to Japan",
    rating: 5,
  },
];

const EsIndex = () => {
  return (
    <Layout>
      <SEO
        title="Tour Privado en Tokio con Guía Japonés Nativo en Español | Tanuki Tabi Travel"
        description="Tour privado por Tokio con Manabu, guía japonés nativo con licencia oficial del gobierno (全国通訳案内士). Más de 500 tours completados y valoración de 4.86★. Itinerario 100% personalizado."
        canonicalPath="/es"
        hreflang={[
          { lang: "en", path: "/" },
          { lang: "es", path: "/es" },
          { lang: "x-default", path: "/" },
        ]}
      />

      {/* Agency positioning (docs/design-proposal.md, direction A) — same
          sections as the English home, via components/home/AgencySections. */}
      <AgencyHero lang="es" />
      <NetworkStats lang="es" />
      <HowItWorks lang="es" />
      <GuideNetwork lang="es" />
      <FounderNote lang="es" />

      {/* Testimonials — moved up to deliver credibility before Tours (synced with EN) */}
      <section className="py-20 md:py-28 bg-card border-b border-border">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Opiniones de los tours de Manabu
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Lo Que Dicen los Viajeros
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <blockquote className="flex h-full flex-col overflow-hidden bg-background border border-border rounded-lg shadow-[var(--shadow-card)]">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img
                  src="/images/tour-photos/asakusa-guest-selfie.webp"
                  alt="Manabu con huéspedes durante un tour privado a pie por Asakusa"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  width={900}
                  height={506}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: testimonials[0].rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif leading-snug text-foreground">
                  "{testimonials[0].text}"
                </p>
                <footer className="mt-auto pt-6">
                  <div className="border-t border-border pt-5">
                    <cite className="not-italic font-medium text-foreground text-sm">
                      - {testimonials[0].author}
                    </cite>
                  </div>
                </footer>
              </div>
            </blockquote>

            <div className="grid gap-6">
              {testimonials.slice(1).map((testimonial) => (
                <blockquote
                  key={testimonial.author}
                  className="bg-background border border-border rounded-lg p-6"
                >
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 fill-gold text-gold"
                      />
                    ))}
                  </div>
                  <p className="text-muted-foreground leading-[1.65] mb-4">
                    "{testimonial.text}"
                  </p>
                  <footer className="pt-4 border-t border-border">
                    <cite className="not-italic font-medium text-foreground text-sm">
                      - {testimonial.author}
                    </cite>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            Más de 500 tours guiados con viajeros de todo el mundo
          </p>
        </div>
      </section>

      {/* Tours Available */}
      <section id="featured-tours" className="py-20 md:py-28 bg-secondary/30 scroll-mt-20">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Explora Tokio
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Tours Disponibles en Español
            </h2>
            <p className="mt-5 text-[1.0625rem] md:text-[1.1875rem] leading-[1.6] text-muted-foreground max-w-2xl">
              Elige entre tours cuidadosamente diseñados o crea tu propia experiencia personalizada.
            </p>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {tours.map((tour) => (
                  <CarouselItem key={tour.id} className="md:basis-1/2 lg:basis-1/3">
                    <Link to={`/es/tours/${tour.id}`} className="group card-elevated">
                      <div className="relative aspect-[4/3] overflow-hidden">
                        <img
                          src={tour.image}
                          alt={tour.title}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                          loading="lazy"
                          width={600}
                          height={450}
                        />
                        <div className="absolute top-4 left-4">
                          <span className="text-label px-3 py-1.5 bg-background/90 backdrop-blur-sm rounded-full">
                            {tour.difficulty}
                          </span>
                        </div>
                      </div>
                      <div className="p-6">
                        <h3 className="heading-card text-foreground group-hover:text-accent transition-colors">
                          {tour.title}
                        </h3>
                        <p className="mt-2 text-body line-clamp-2">{tour.description}</p>
                        <div className="mt-4 flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{tour.duration}</span>
                          <span>Privado</span>
                        </div>
                        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                          <div>
                            <span className="text-xs text-muted-foreground">Desde</span>
                            <p className="text-lg font-semibold text-foreground">{tour.price}</p>
                          </div>
                          <div className="flex items-center gap-2 text-accent font-medium text-sm group-hover:gap-3 transition-all">
                            <span>Ver Detalles</span>
                            <ArrowRight className="w-4 h-4" />
                          </div>
                        </div>
                      </div>
                    </Link>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* Tour Photos */}
      <section aria-label="Fotos de tours" className="py-20 md:py-28 bg-secondary/30">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Tours Reales
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Tours en Fotos
            </h2>
          </div>
          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {[
                  { src: "/images/tour-photos/sumida-river-group-selfie.webp", alt: "Manabu y los invitados del tour posan para una selfie a lo largo del río Sumida en Tokio", caption: "Paseo junto al río con invitados" },
                  { src: "/images/tour-photos/sumida-river-skytree-view.webp", alt: "Invitados contemplando Tokyo Skytree desde el paseo del río Sumida", caption: "Vistas del Skytree desde la ribera del Sumida" },
                  { src: "/images/tour-photos/asakusa-incense-cauldron-guests.webp", alt: "Invitados recibiendo el humo curativo del incienso en el caldero del salón principal de Senso-ji", caption: "Guiando el ritual del incienso en Senso-ji" },
                  { src: "/images/tour-photos/asakusa-kaminarimon-dragon-detail.webp", alt: "Manabu señalando el dragón tallado bajo el farolillo de Kaminarimon en Asakusa", caption: "El dragón oculto bajo Kaminarimon" },
                  { src: "/images/tour-photos/asakusa-omikuji-fortune-drawing.webp", alt: "Invitados sacando papeletas omikuji en Senso-ji en Asakusa", caption: "Sacando fortunas en Senso-ji" },
                  { src: "/images/tour-photos/asakusa-nakamise-morning-walk.webp", alt: "Invitados recorriendo la calle comercial Nakamise-dori en Asakusa", caption: "Paseo tranquilo por Nakamise-dori" },
                  { src: "/images/tour-photos/group-photo.webp", alt: "Foto grupal con invitados durante un tour privado a pie por Tokio", caption: "Tour privado en Tokio" },
                  { src: "/images/tour-photos/photo1.webp", alt: "Explorando los monumentos culturales de Tokio en un tour guiado", caption: "Explorando el viejo Tokio juntos" },
                  { src: "/images/tour-photos/photo2.webp", alt: "Descubriendo los tesoros ocultos de Tokio con un guía local", caption: "Descubriendo Tokio" },
                  { src: "/images/tour-photos/asakusa-guest-selfie.webp", alt: "Selfie con invitados junto al río Sumida cerca de Asakusa con la Torre Asahi Beer de fondo", caption: "Explorando Asakusa con invitados" },
                ].map((photo) => (
                  <CarouselItem key={photo.src} className="md:basis-1/2 lg:basis-1/3">
                    <figure className="flex flex-col">
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                          width={600}
                          height={450}
                        />
                      </div>
                      <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption>
                    </figure>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-indigo text-indigo-foreground">
        <div className="container-section text-center">
          <p className="inline-flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f4e5b6] mb-4">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Planifica tu viaje
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
          </p>
          <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight">¿Listo para Explorar Japón?</h2>
          <p className="mt-4 text-indigo-foreground/80 max-w-xl mx-auto">
            Cuéntanos tus fechas e intereses: en menos de 24 horas te respondemos con un guía
            asignado y un plan personalizado. Paga solo cuando el plan te encaje.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/es/contact"
              data-cta="book-now-footer"
              className="btn-accent-on-dark"
              onClick={() => trackBookNowClick("Solicitar un Tour", "footer")}
            >
              Solicitar un Tour
              <ArrowRight className="btn-arrow" />
            </Link>
            <Link to="/es/tours" className="inline-flex items-center justify-center px-6 py-3 border-2 border-indigo-foreground/30 text-indigo-foreground font-medium rounded-full transition-all duration-300 ease-out hover:bg-indigo-foreground/10 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-foreground/50">
              Ver Tours
            </Link>
          </div>
          <p className="mt-5 text-xs text-indigo-foreground/65 tracking-wide">
            Respuesta en menos de 24 horas · Sin depósito hasta que apruebes
          </p>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "TouristInformationCenter"],
            "name": "Tanuki Tabi Travel",
            "url": "https://tanuki-tabi-travel.com/es/",
            "description": "Tours privados por Tokio con Manabu, guía japonés nativo con licencia del gobierno y más de 500 tours completados.",
            "image": "https://tanuki-tabi-travel.com/assets/About_page_Manabu_team_photo-kZpmorG3.webp",
            "email": "info@tanuki-tabi-travel.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tokyo",
              "addressCountry": "JP",
            },
            "priceRange": "¥¥¥",
            "knowsLanguage": ["en", "es"],
            "hasCredential": "National Government Licensed Guide Interpreter (全国通訳案内士)",
          }),
        }}
      />
    </Layout>
  );
};

export default EsIndex;
