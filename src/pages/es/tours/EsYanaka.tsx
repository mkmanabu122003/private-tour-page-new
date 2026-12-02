// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Clock, Users, MapPin, Check, ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { StickyBookingBar } from "@/components/tours/StickyBookingBar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { TourInclusions } from "@/components/tours/TourInclusions";
import { TourTrustBlock } from "@/components/tours/TourTrustBlock";
import { TourCommonFaq } from "@/components/tours/TourCommonFaq";
import { TourJsonLd } from "@/components/tours/TourJsonLd";
import { siteDisplayPrice, fixedTourAmount, peakSeasonLine } from "@/data/tourPrices";
import { ValueComparisonEs } from "@/components/tours/ValueComparison";
import { trackBookNowClick, trackTourPageView } from "@/lib/ga4";
import yanakaGinzaStairs from "@/assets/yanaka-ginza-stairs.webp";
import tourYanaka from "@/assets/tour-yanaka.webp";
import yanakaCandyShop from "@/assets/yanaka-candy-shop.webp";

const EsYanaka = () => {
  useEffect(() => { trackTourPageView("Descubrimiento de Ueno y Yanaka"); }, []);

  return (
    <Layout>
      <SEO
        title={`Tour Privado por Yanaka y Ueno 2026: Tokio Antiguo (${siteDisplayPrice("yanaka", "es")}~)`}
        description={`Tour privado de 3 horas por Yanaka y Ueno con guía nativo en español. El Tokio más nostálgico: templos, tiendas vintage, vida local. Grupos 1-6 desde ${siteDisplayPrice("yanaka", "es")}.`}
        canonicalPath="/es/tours/yanaka"
        hreflang={[
          { lang: "en", path: "/tours/yanaka" },
          { lang: "es", path: "/es/tours/yanaka" },
          { lang: "x-default", path: "/tours/yanaka" },
        ]}
      />

      {/* Back Navigation */}
      <section className="pt-8 pb-4">
        <div className="container-section">
          <Link to="/es" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Volver a Tours
          </Link>
        </div>
      </section>

      {/* Hero */}
      <section className="pb-12">
        <div className="container-section">
          <div className="max-w-4xl">
            <h1 className="heading-display text-foreground">
              Descubrimiento de Ueno y Yanaka con Guía en Español
            </h1>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              Escapa de la ciudad moderna y descubre el barrio más nostálgico de Tokio. Yanaka sobrevivió a la guerra y los terremotos, preservando la atmósfera del viejo Tokio con sus casas de madera, tiendas tradicionales y templos tranquilos.
            </p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="pb-12">
        <div className="container-section">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { src: yanakaGinzaStairs, alt: "Calle comercial Yanaka Ginza vista desde las escaleras Yuyake Dandan" },
              { src: tourYanaka, alt: "Calle comercial retro Yanaka Ginza con tiendas locales" },
              { src: yanakaCandyShop, alt: "Tienda tradicional de dulces Goto no Ame en Yanaka" },
            ].map((img) => (
              <div key={img.src} className="aspect-[4/3] rounded-lg overflow-hidden">
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover" loading="lazy" width={600} height={450} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tour Details */}
      <section className="py-12">
        <div className="container-section">
          <div className="grid lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-12">
              {/* Highlights */}
              <div>
                <h2 className="heading-section text-foreground mb-6">Puntos Destacados</h2>
                <ul className="space-y-3">
                  {[
                    "Yanaka Ginza: encantadora calle comercial retro",
                    "Templos históricos y cementerios",
                    "Tiendas de artesanía tradicional y cafés",
                    "Observación de gatos en el barrio felino de Japón",
                    "Impresionantes vistas del atardecer desde las escaleras Yuyake Dandan",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Itinerary */}
              <div>
                <h2 className="heading-section text-foreground mb-6">Itinerario</h2>
                <div className="space-y-4">
                  {[
                    { time: "9:30", activity: "Encuentro en la estación de Nippori" },
                    { time: "9:45", activity: "Cementerio de Yanaka y templos históricos" },
                    { time: "10:30", activity: "Exploración de tiendas de artesanía tradicional" },
                    { time: "11:15", activity: "Calle comercial Yanaka Ginza" },
                    { time: "12:00", activity: "Pausa para almuerzo local (opcional)" },
                    { time: "13:00", activity: "Puntos destacados del Parque Ueno" },
                    { time: "13:30", activity: "Fin del tour en la estación de Ueno" },
                  ].map((item) => (
                    <div key={item.time} className="flex gap-4 items-start">
                      <span className="text-sm font-medium text-accent min-w-[60px]">{item.time}</span>
                      <span className="text-muted-foreground">{item.activity}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Includes */}
              <div>
                <h2 className="heading-section text-foreground mb-6">Incluido</h2>
                <ul className="space-y-3">
                  {[
                    "Guía con licencia oficial que habla español",
                    "Información cultural e histórica en profundidad",
                    "Recomendaciones de cafés y comida local",
                    "Guía de etiqueta en templos y santuarios",
                    "Consejos y asistencia fotográfica",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-highlight mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <TourInclusions lang="es" />
              <TourTrustBlock lang="es" />

              {/* Suitable For */}
              <div>
                <h2 className="heading-section text-foreground mb-6">Ideal Para</h2>
                <ul className="space-y-3">
                  {[
                    "Visitantes que regresan a Tokio",
                    "Quienes buscan experiencias auténticas",
                    "Amantes de los gatos",
                    "Entusiastas de la fotografía",
                    "Cualquiera que ame los barrios tranquilos y con encanto",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <Users className="w-5 h-5 text-accent mt-0.5 shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 bg-card border border-border rounded-lg p-6 space-y-6">
                <div>
                  <span className="text-xs text-muted-foreground">Desde</span>
                  <p className="text-3xl font-serif font-semibold text-foreground">{siteDisplayPrice("yanaka", "es")}</p>
                  <p className="mt-2 text-xs text-muted-foreground">{peakSeasonLine("yanaka", "es")}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <Clock className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Duración</p>
                      <p className="text-sm text-muted-foreground">4 horas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Users className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Tamaño del grupo</p>
                      <p className="text-sm text-muted-foreground">1-4 personas</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Horario</p>
                      <p className="text-sm text-muted-foreground">9:30 AM o 1:30 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-accent" />
                    <div>
                      <p className="text-sm font-medium text-foreground">Punto de encuentro</p>
                      <p className="text-sm text-muted-foreground">Estación de Nippori, Salida Norte</p>
                    </div>
                  </div>
                </div>

                <Link to={getTourContactHref("es", "yanaka")} className="btn-accent w-full text-center" data-cta="book-now-tour-sidebar" onClick={() => trackBookNowClick("Reservar Este Tour", "tour-sidebar")}>
                  Reservar Este Tour
                  <ArrowRight className="btn-arrow" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <TourCommonFaq lang="es" />

      {/* Inline Booking CTA */}
      <section className="py-12 bg-accent/5 border-y border-accent/10">
        <div className="container-section text-center">
          <p className="text-lg sm:text-xl font-semibold text-foreground">
            ¿Listo para reservar? Asegura tu tour privado →
          </p>
          <Link
            to={getTourContactHref("es", "yanaka")}
            className="btn-accent-lg mt-6"
            data-cta="book-now-tour-inline"
            onClick={() => trackBookNowClick("Reservar Ahora", "tour-inline")}
          >
            Reservar Ahora
          </Link>
          <p className="mt-3 text-sm text-muted-foreground">
            Guía con licencia · Tour privado
          </p>
        </div>
      </section>

      {/* Value Comparison */}
      <ValueComparisonEs tourPrice={fixedTourAmount("yanaka", "es")} tourName="Descubrimiento de Ueno y Yanaka" />

      {/* CTA */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="container-section text-center">
          <h2 className="heading-section">¿Listo para Descubrir Yanaka?</h2>
          <p className="mt-4 text-primary-foreground/70 max-w-xl mx-auto">
            Reserva tu tour privado por Ueno y Yanaka con un guía japonés nativo que habla español.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={getTourContactHref("es", "yanaka")} className="btn-accent-on-dark" data-cta="book-now-tour-footer" onClick={() => trackBookNowClick("Reservar Mi Tour", "tour-footer")}>
              Reservar Mi Tour
            </Link>
            <Link to="/es" className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary-foreground/30 text-primary-foreground font-medium rounded-full transition-all duration-300 ease-out hover:bg-primary-foreground/10 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-foreground/50">
              Ver Todos los Tours
            </Link>
          </div>
        </div>
      </section>
      <TourJsonLd
        lang="es"
        name="Descubrimiento de Ueno y Yanaka"
        description={`Tour privado por Yanaka y Ueno con guía nativo en español. El Tokio nostálgico: templos, tiendas vintage y vida local. Grupos 1-4 desde ${siteDisplayPrice("yanaka", "es")}.`}
        path="/es/tours/yanaka"
        fromPriceYen={String(fixedTourAmount("yanaka", "es"))}
        area="Yanaka"
      />
      <StickyBookingBar lang="es" tourSlug="yanaka" tourName="Descubrimiento de Ueno y Yanaka" price={siteDisplayPrice("yanaka", "es")} />
    </Layout>
  );
};

export default EsYanaka;
