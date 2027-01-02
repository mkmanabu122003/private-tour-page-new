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
    question: "¿Se puede ver el Monte Fuji desde Hakone?",
    answer:
      "La visibilidad del Monte Fuji depende del clima. Las vistas más despejadas suelen darse de octubre a febrero. Tu guía monitorea las condiciones y ajusta el itinerario para maximizar tus posibilidades de ver el Fuji.",
  },
  {
    question: "¿Qué es el Hakone Free Pass?",
    answer:
      "El Hakone Free Pass (¥7,100 por 2 días, adulto) cubre la ida y vuelta desde Shinjuku en tren regular de Odakyu, más viajes ilimitados en el tren Hakone Tozan, el funicular, el teleférico, el barco del lago Ashi y los autobuses designados. El expreso Romancecar cuesta ¥1,200 más por trayecto. No está incluido en la tarifa del guía, pero es muy recomendable.",
  },
  {
    question: "¿Se puede visitar un onsen (aguas termales) durante el tour?",
    answer:
      "¡Sí! Podemos incluir un baño de pies público (gratuito) o una instalación de onsen de uso diario. Indícale tu preferencia al guía al momento de reservar.",
  },
  {
    question: "¿La excursión a Hakone es demasiado larga para personas mayores?",
    answer:
      "El tour se basa principalmente en transporte con caminatas cortas, por lo que es manejable para la mayoría de los niveles de condición física. Podemos ajustar el ritmo y omitir los tramos más exigentes si es necesario.",
  },
  {
    question: "¿Funciona todo el teleférico de Hakone este invierno?",
    answer:
      "Del 12 de enero al 26 de febrero de 2027, no. El tramo Togendai–Ubako–Owakudani cierra por mantenimiento programado y lo sustituyen autobuses que salen más o menos cada 15 minutos. El tramo Sounzan–Owakudani funciona con normalidad, así que puedes visitar igual el valle volcánico. En esas fechas, tu guía organiza el día contando con el autobús.",
  },
];

const crumbs = esTourCrumbs("Excursión a Hakone", "hakone-day-trip");

const EsHakone = () => {
  useEffect(() => { trackTourPageView("Excursión Privada a Hakone"); }, []);
  const bookHref = getTourContactHref("es", "hakone-day-trip");

  return (
    <Layout>
      <SEO
        title="Excursión Privada a Hakone desde Tokio 2026: Monte Fuji y Onsen"
        description={`Excursión privada a Hakone desde Tokio con guía nativo en español. Monte Fuji, lago Ashi y aguas termales en un día completo. Grupos 1-6 desde ${siteDisplayPrice("hakone-day-trip", "es")}/grupo.`}
        canonicalPath="/es/tours/hakone-day-trip"
        hreflang={[
          { lang: "en", path: "/tours/hakone-day-trip" },
          { lang: "es", path: "/es/tours/hakone-day-trip" },
          { lang: "x-default", path: "/tours/hakone-day-trip" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="hakone-day-trip"
        crumbs={crumbs}
        category="Excursión"
        duration="8-10 horas"
        h1="Excursión privada a Hakone con guía en español"
        sub="Vive lo mejor de Hakone en un solo día: navega por el Lago Ashi con el Monte Fuji como telón de fondo, sube en el teleférico sobre valles volcánicos humeantes y descubre el icónico torii junto al lago del Santuario de Hakone. Tu guía navega el complejo sistema de transporte para que tú te concentres en las vistas."
        images={[
          { src: "/images/tours/hakone-lake-ashi-fuji.webp", alt: "Lago Ashi con vista del Monte Fuji - excursión desde Tokio" },
          { src: "/images/tours/hakone-ropeway-owakudani.webp", alt: "Teleférico de Hakone sobre el valle volcánico de Owakudani" },
          { src: "/images/tours/hakone-pirate-ship-ashi.webp", alt: "Crucero en barco pirata por el Lago Ashi en Hakone" },
        ]}
        price={siteDisplayPrice("hakone-day-trip", "es")}
        peakLine={peakSeasonLine("hakone-day-trip", "es")}
        facts={[
          { label: "Duración", value: "8-10 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "8:00 AM" },
          { label: "Punto de encuentro", value: "Tu hotel en Tokio" },
        ]}
        highlights={[
          "Crucero en barco pirata por el Lago Ashi con vistas al Monte Fuji (si el clima lo permite)",
          "Teleférico de Hakone: vistas aéreas sobre el valle volcánico de Owakudani",
          "Owakudani: aguas termales volcánicas, famosos huevos negros",
          "Santuario de Hakone: icónico torii junto al lago",
          "Opcional: Museo al Aire Libre de Hakone o experiencia de onsen (aguas termales)",
        ]}
        itinerary={[
          { time: "8:00", activity: "Encuentro en tu hotel en Tokio" },
          { time: "9:30", activity: "Llegada a Hakone-Yumoto en Romancecar (tren exprés panorámico)" },
          { time: "10:00", activity: "Teleférico de Hakone a Owakudani" },
          { time: "11:00", activity: "Valle volcánico de Owakudani (¡prueba los famosos huevos negros!)" },
          { time: "12:00", activity: "Continuar en teleférico hasta Togendai (en autobús del 12 de enero al 26 de febrero de 2027)" },
          { time: "12:30", activity: "Crucero por el Lago Ashi (vistas del Monte Fuji en días despejados)" },
          { time: "13:30", activity: "Santuario de Hakone (camino del torii junto al lago)" },
          { time: "14:30", activity: "Almuerzo en un restaurante local" },
          { time: "15:30", activity: "Opción: Museo al Aire Libre O baño de pies en onsen" },
          { time: "17:00", activity: "Regreso a Tokio en Romancecar" },
          { time: "18:30", activity: "Llegada a Tokio" },
        ]}
        included={[
          "Guía con licencia oficial que habla español durante todo el día",
          "Planificación personalizada del itinerario",
          "Navegación del transporte de Hakone (teleférico, crucero, autobuses... ¡es complejo!)",
          "Recomendaciones de restaurantes y onsen",
          "Explicaciones culturales y geológicas",
        ]}
        excluded={[
          "Hakone Free Pass (¥7,100 por 2 días; ida y vuelta desde Shinjuku en tren regular + el transporte principal de Hakone)",
          "Almuerzo",
          "Entradas al museo / tarifas de onsen",
          "Suplemento Romancecar (¥1,200 por trayecto, opcional)",
        ]}
        whyGuide={'El sistema de transporte de Hakone (trenes, funiculares, teleféricos, autobuses, barcos) puede ser abrumador para los visitantes primerizos. Un guía navega el famoso "Circuito de Hakone" de manera eficiente, ahorrándote tiempo y confusión. Más importante aún, la visibilidad del Monte Fuji cambia cada hora, y tu guía ajusta el itinerario en tiempo real para maximizar tus posibilidades de esa vista icónica.'}
        practicalInfo={[
          { label: "Duración", value: "8-10 horas" },
          { label: "Mejor época", value: "Oct-feb para visibilidad del Monte Fuji. Todo el año para aguas termales" },
          { label: "Dificultad", value: "Fácil. Mayormente transporte con paseos cortos" },
          { label: "Ideal para", value: "Amantes de la naturaleza, fotógrafos, parejas" },
        ]}
        ctaHeading="¿Listo para conocer Hakone?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("hakone-day-trip", "es")} tourName="Excursión Privada a Hakone" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Excursión Privada a Hakone"
        description={`Excursión privada a Hakone desde Tokio con guía nativo en español. Monte Fuji, lago Ashi y aguas termales. Grupos 1-6 desde ${siteDisplayPrice("hakone-day-trip", "es")}.`}
        path="/es/tours/hakone-day-trip"
        fromPriceYen={String(fixedTourAmount("hakone-day-trip", "es"))}
        area="Hakone"
      />
      <StickyBookingBar lang="es" tourSlug="hakone-day-trip" tourName="Excursión Privada a Hakone" price={siteDisplayPrice("hakone-day-trip", "es")} />
    </Layout>
  );
};

export default EsHakone;
