// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { StickyBookingBar } from "@/components/tours/StickyBookingBar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { TourCommonFaq } from "@/components/tours/TourCommonFaq";
import { TourJsonLd } from "@/components/tours/TourJsonLd";
import { siteDisplayPrice, fixedTourAmount, peakSeasonLine } from "@/data/tourPrices";
import { ValueComparisonEs } from "@/components/tours/ValueComparison";
import { trackTourPageView } from "@/lib/ga4";
import { EsTourLayout, esTourCrumbs } from "./EsTourLayout";
import yanakaGinzaStairs from "@/assets/yanaka-ginza-stairs.webp";
import tourYanaka from "@/assets/tour-yanaka.webp";
import yanakaCandyShop from "@/assets/yanaka-candy-shop.webp";

const crumbs = esTourCrumbs("Descubrimiento de Ueno y Yanaka", "yanaka");

const EsYanaka = () => {
  useEffect(() => { trackTourPageView("Descubrimiento de Ueno y Yanaka"); }, []);
  const bookHref = getTourContactHref("es", "yanaka");

  return (
    <Layout>
      <SEO
        title={`Tour Privado por Yanaka y Ueno 2026: Tokio Antiguo (${siteDisplayPrice("yanaka", "es")}~)`}
        description={`Tour privado de 4 horas por Yanaka y Ueno con guía nativo en español. El Tokio más nostálgico: templos, tiendas vintage, vida local. Grupos 1-6 desde ${siteDisplayPrice("yanaka", "es")}.`}
        canonicalPath="/es/tours/yanaka"
        hreflang={[
          { lang: "en", path: "/tours/yanaka" },
          { lang: "es", path: "/es/tours/yanaka" },
          { lang: "x-default", path: "/tours/yanaka" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="yanaka"
        crumbs={crumbs}
        category="Tokio antiguo"
        duration="4 horas"
        h1="Descubrimiento de Ueno y Yanaka con guía en español"
        sub="Escapa de la ciudad moderna y descubre el barrio más nostálgico de Tokio. Yanaka sobrevivió a la guerra y los terremotos, preservando la atmósfera del viejo Tokio con sus casas de madera, tiendas tradicionales y templos tranquilos."
        images={[
          { src: yanakaGinzaStairs, alt: "Calle comercial Yanaka Ginza vista desde las escaleras Yuyake Dandan" },
          { src: tourYanaka, alt: "Calle comercial retro Yanaka Ginza con tiendas locales" },
          { src: yanakaCandyShop, alt: "Tienda tradicional de dulces Goto no Ame en Yanaka" },
        ]}
        price={siteDisplayPrice("yanaka", "es")}
        peakLine={peakSeasonLine("yanaka", "es")}
        facts={[
          { label: "Duración", value: "4 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "9:30 AM o 1:30 PM" },
          { label: "Punto de encuentro", value: "Estación de Nippori, Salida Norte" },
        ]}
        highlights={[
          "Yanaka Ginza: encantadora calle comercial retro",
          "Templos históricos y cementerios",
          "Tiendas de artesanía tradicional y cafés",
          "Observación de gatos en el barrio felino de Japón",
          "Impresionantes vistas del atardecer desde las escaleras Yuyake Dandan",
        ]}
        itinerary={[
          { time: "9:30", activity: "Encuentro en la estación de Nippori" },
          { time: "9:45", activity: "Cementerio de Yanaka y templos históricos" },
          { time: "10:30", activity: "Exploración de tiendas de artesanía tradicional" },
          { time: "11:15", activity: "Calle comercial Yanaka Ginza" },
          { time: "12:00", activity: "Pausa para almuerzo local (opcional)" },
          { time: "13:00", activity: "Puntos destacados del Parque Ueno" },
          { time: "13:30", activity: "Fin del tour en la estación de Ueno" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Información cultural e histórica en profundidad",
          "Recomendaciones de cafés y comida local",
          "Guía de etiqueta en templos y santuarios",
          "Consejos y asistencia fotográfica",
        ]}
        suitableFor={[
          "Visitantes que regresan a Tokio",
          "Quienes buscan experiencias auténticas",
          "Amantes de los gatos",
          "Entusiastas de la fotografía",
          "Cualquiera que ame los barrios tranquilos y con encanto",
        ]}
        ctaHeading="¿Listo para conocer Yanaka?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("yanaka", "es")} tourName="Descubrimiento de Ueno y Yanaka" />}
        faq={<TourCommonFaq lang="es" />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Descubrimiento de Ueno y Yanaka"
        description={`Tour privado por Yanaka y Ueno con guía nativo en español. El Tokio nostálgico: templos, tiendas vintage y vida local. Grupos 1-6 desde ${siteDisplayPrice("yanaka", "es")}.`}
        path="/es/tours/yanaka"
        fromPriceYen={String(fixedTourAmount("yanaka", "es"))}
        area="Yanaka"
      />
      <StickyBookingBar lang="es" tourSlug="yanaka" tourName="Descubrimiento de Ueno y Yanaka" price={siteDisplayPrice("yanaka", "es")} />
    </Layout>
  );
};

export default EsYanaka;
