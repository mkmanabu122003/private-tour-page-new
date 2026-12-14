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
import type { TourFaqItem } from "@/components/tours/tourPolicyCopy";

const extraFaqs: TourFaqItem[] = [
  {
    question: "¿A qué hora debería reservar el tour por Tsukiji y Ginza?",
    answer:
      "Se recomienda encarecidamente la sesión matutina que comienza a las 9:00 AM. El Mercado Exterior de Tsukiji está más fresco y animado por la mañana, y la mayoría de los puestos cierran antes de las 2:00 PM.",
  },
  {
    question: "¿El Mercado Exterior de Tsukiji sigue abierto?",
    answer:
      "¡Sí! Solo el mercado mayorista interior se trasladó a Toyosu en 2018. El mercado exterior, con más de 460 tiendas, restaurantes y puestos de comida, sigue completamente abierto.",
  },
  {
    question: "¿Qué restricciones alimentarias pueden acomodar?",
    answer:
      "Podemos adaptarnos a la mayoría de las restricciones alimentarias, incluyendo vegetariana, pescetariana, halal y alergias comunes. Indícanoslo al reservar y planificaremos las paradas gastronómicas en consecuencia.",
  },
  {
    question: "¿La comida está incluida en el precio?",
    answer:
      "No. El precio del tour cubre al guía, y lo que comas lo pagas en cada puesto; normalmente son unos ¥3.000–5.000 por persona. Así puedes comer tanto o tan poco como quieras.",
  },
  {
    question: "¿Cuántas personas pueden unirse al tour?",
    answer:
      "Nuestros tours privados acomodan de 1 a 6 personas por grupo. El precio es por grupo, lo que significa que cuantas más personas vengan, mejor es el valor por persona.",
  },
];

const crumbs = esTourCrumbs("Tour por Tsukiji y Ginza", "tsukiji-ginza");

const EsTsukijiGinza = () => {
  useEffect(() => { trackTourPageView("Tour Privado por Tsukiji y Ginza"); }, []);
  const bookHref = getTourContactHref("es", "tsukiji-ginza");

  return (
    <Layout>
      <SEO
        title={`Tour Privado Tsukiji y Ginza 2026: Mercado y Gastronomía (${siteDisplayPrice("tsukiji-ginza", "es")})`}
        description={`Tour privado por el Mercado Exterior de Tsukiji y Ginza con guía nativo en español. Comida callejera, degustación, lujo de Ginza. 3 horas, grupos 1-6 desde ${siteDisplayPrice("tsukiji-ginza", "es")}.`}
        canonicalPath="/es/tours/tsukiji-ginza"
        hreflang={[
          { lang: "en", path: "/tours/tsukiji-ginza" },
          { lang: "es", path: "/es/tours/tsukiji-ginza" },
          { lang: "x-default", path: "/tours/tsukiji-ginza" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="tsukiji-ginza"
        crumbs={crumbs}
        category="Gastronomía"
        duration="3 horas"
        h1="Tour privado por Tsukiji y Ginza con guía en español"
        sub="Experimenta dos caras de Tokio en un solo tour. Empieza en el bullicioso Mercado Exterior de Tsukiji con mariscos frescos y delicias locales, y luego pasea por el sofisticado Ginza con sus tiendas de lujo, galerías de arte y joyas arquitectónicas."
        images={[
          { src: "/images/tours/tsukiji-outer-market.webp", alt: "Mercado Exterior de Tsukiji - tour gastronómico privado en Tokio" },
          { src: "/images/tours/tsukiji-street-food.webp", alt: "Brochetas de mariscos frescos en el Mercado de Tsukiji" },
          { src: "/images/tours/ginza-shopping-district.webp", alt: "Distrito de compras de lujo de Ginza" },
        ]}
        price={siteDisplayPrice("tsukiji-ginza", "es")}
        peakLine={peakSeasonLine("tsukiji-ginza", "es")}
        facts={[
          { label: "Duración", value: "3 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "9:00 AM o 1:00 PM" },
          { label: "Punto de encuentro", value: "Estación de Tsukiji, Salida A1" },
        ]}
        highlights={[
          "Mercado Exterior de Tsukiji: mariscos frescos y comida callejera",
          "Degustaciones locales: delicias japonesas de temporada",
          "Distrito de compras de Ginza: desde marcas de lujo hasta tiendas tradicionales",
          "Teatro histórico Kabuki-za",
          "Callejones escondidos e izakayas locales",
        ]}
        itinerary={[
          { time: "9:00", activity: "Encuentro en la estación de Tsukiji" },
          { time: "9:15", activity: "Exploración del Mercado Exterior de Tsukiji y degustaciones" },
          { time: "10:15", activity: "Paseo por el Templo Tsukiji Honganji" },
          { time: "10:45", activity: "Recorrido arquitectónico por la calle principal de Ginza" },
          { time: "11:15", activity: "Tiendas tradicionales y grandes almacenes" },
          { time: "11:45", activity: "Callejones escondidos y joyas locales" },
          { time: "12:00", activity: "Fin del tour en la estación de Ginza" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Ayuda para elegir y pedir en los puestos del mercado",
          "Recomendaciones de compras y restaurantes",
          "Información cultural sobre la gastronomía japonesa",
          "Asistencia fotográfica en lugares clave",
        ]}
        excluded={[
          "Comida y bebida en el mercado (se paga en cada puesto; normalmente ¥3.000–5.000 por persona)",
        ]}
        suitableFor={[
          "Amantes de la gastronomía",
          "Entusiastas de las compras",
          "Interesados en la cocina japonesa",
          "Entusiastas de la fotografía",
          "Amantes de la cultura y la historia",
        ]}
        ctaHeading="¿Listo para conocer Tsukiji y Ginza?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("tsukiji-ginza", "es")} tourName="Tour Privado por Tsukiji y Ginza" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Tour Privado por Tsukiji y Ginza"
        description={`Tour privado por el mercado exterior de Tsukiji y Ginza con guía nativo en español. 3 horas, grupos 1-6 desde ${siteDisplayPrice("tsukiji-ginza", "es")}.`}
        path="/es/tours/tsukiji-ginza"
        fromPriceYen={String(fixedTourAmount("tsukiji-ginza", "es"))}
        area="Tsukiji y Ginza"
      />
      <StickyBookingBar lang="es" tourSlug="tsukiji-ginza" tourName="Tour Privado por Tsukiji y Ginza" price={siteDisplayPrice("tsukiji-ginza", "es")} />
    </Layout>
  );
};

export default EsTsukijiGinza;
