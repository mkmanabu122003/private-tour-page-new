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
    question: "¿Qué tan lejos está Kamakura de Tokio?",
    answer:
      "Kamakura está a aproximadamente 1 hora de Tokio en tren. Normalmente tomamos la línea JR Yokosuka desde la estación de Tokio directamente hasta la estación de Kamakura.",
  },
  {
    question: "¿Se puede personalizar el itinerario de Kamakura?",
    answer:
      "Por supuesto. Kamakura tiene más de 65 templos y santuarios. Tu guía adaptará la ruta a tus intereses, ya sea historia, rutas de senderismo, jardines zen o vistas al mar.",
  },
  {
    question: "¿Vale la pena visitar Kamakura con niños?",
    answer:
      "¡Sí! A los niños les encanta el Gran Buda (se puede entrar dentro de la estatua), la playa y la comida callejera en Komachi-dori. El recorrido es mayormente plano y accesible.",
  },
  {
    question: "¿Qué ropa debo llevar a Kamakura?",
    answer:
      "Es imprescindible llevar calzado cómodo para caminar. Algunos recintos de templos tienen caminos de grava y escaleras. Viste con modestia para las visitas a templos (hombros y rodillas cubiertos). En verano, lleva sombrero y protector solar.",
  },
];

const crumbs = esTourCrumbs("Excursión a Kamakura", "kamakura-day-trip");

const EsKamakura = () => {
  useEffect(() => { trackTourPageView("Excursión Privada a Kamakura"); }, []);
  const bookHref = getTourContactHref("es", "kamakura-day-trip");

  return (
    <Layout>
      <SEO
        title="Excursión Privada a Kamakura desde Tokio 2026: Gran Buda y Templos"
        description={`Excursión privada a Kamakura desde Tokio con guía nativo en español. Gran Buda, templos ancestrales, vistas de Enoshima. Día completo, grupos 1-6 desde ${siteDisplayPrice("kamakura-day-trip", "es")}.`}
        canonicalPath="/es/tours/kamakura-day-trip"
        hreflang={[
          { lang: "en", path: "/tours/kamakura-day-trip" },
          { lang: "es", path: "/es/tours/kamakura-day-trip" },
          { lang: "x-default", path: "/tours/kamakura-day-trip" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="kamakura-day-trip"
        crumbs={crumbs}
        category="Excursión"
        duration="7-8 horas"
        h1="Excursión privada a Kamakura con guía en español"
        sub="Escapa de Tokio por un día y explora Kamakura, la primera capital militar de Japón. Esta excursión privada te lleva al icónico Gran Buda, templos serenos con vistas al océano y la encantadora calle comercial Komachi-dori, todo con un guía con licencia que da vida a 800 años de historia samurái."
        images={[
          { src: "/images/tours/kamakura-great-buddha.webp", alt: "Gran Buda de Kamakura - excursión desde Tokio con guía" },
          { src: "/images/tours/kamakura-coast-enoden.webp", alt: "Vista costera de Kamakura - excursión de un día desde Tokio" },
          { src: "/images/tours/kamakura-hasedera-temple.webp", alt: "Jardines del Templo Hasedera en Kamakura" },
        ]}
        price={siteDisplayPrice("kamakura-day-trip", "es")}
        peakLine={peakSeasonLine("kamakura-day-trip", "es")}
        facts={[
          { label: "Duración", value: "7-8 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "8:30 AM" },
          { label: "Punto de encuentro", value: "Tu hotel en Tokio" },
        ]}
        highlights={[
          "Gran Buda en Kotoku-in, estatua de bronce del siglo XIII, uno de los monumentos más icónicos de Japón",
          "Templo Hasedera: vistas al océano, estatua de Kannon, hortensias en junio",
          "Santuario Tsurugaoka Hachimangu: el santuario más importante de Kamakura",
          "Calle comercial Komachi-dori: aperitivos locales, recuerdos, artesanía",
          "Opcional: bosque de bambú del Templo Hokokuji + experiencia de matcha",
        ]}
        itinerary={[
          { time: "8:30", activity: "Encuentro en tu hotel en Tokio" },
          { time: "9:30", activity: "Llegada a Kamakura en tren (~1 hora desde Tokio)" },
          { time: "10:00", activity: "Santuario Tsurugaoka Hachimangu" },
          { time: "11:00", activity: "Bosque de bambú del Templo Hokokuji (matcha opcional)" },
          { time: "12:00", activity: "Almuerzo en un restaurante local (el guía recomienda según tus preferencias)" },
          { time: "13:30", activity: "Gran Buda en Kotoku-in" },
          { time: "14:30", activity: "Templo Hasedera (vistas al océano desde la plataforma de observación)" },
          { time: "15:30", activity: "Calle Komachi-dori: comida callejera, compras" },
          { time: "16:30", activity: "Regreso a Tokio en tren" },
          { time: "17:30", activity: "Llegada a Tokio" },
        ]}
        included={[
          "Guía con licencia oficial que habla español durante todo el día",
          "Planificación personalizada del itinerario según tus intereses",
          "Navegación de trenes y transporte local",
          "Recomendaciones y reservas en restaurantes",
          "Contexto cultural y explicaciones históricas en cada lugar",
        ]}
        excluded={[
          "Billetes de tren (aprox. ¥1,500-2,000 ida y vuelta por persona)",
          "Almuerzo y aperitivos",
          "Entradas a templos (aprox. ¥200-400 por sitio)",
        ]}
        whyGuide="Kamakura tiene más de 65 templos y santuarios. Un guía te ayuda a priorizar y entender la rica historia de la primera capital militar de Japón. Evita la confusión de las conexiones de tren y navega las multitudes de manera eficiente, especialmente en los lugares más populares. Tu guía proporciona contexto cultural que transforma las visitas a templos de simple turismo en experiencias significativas."
        practicalInfo={[
          { label: "Duración", value: "7-8 horas (flexible)" },
          { label: "Mejor época", value: "Todo el año. Junio para hortensias, nov-dic para hojas otoñales" },
          { label: "Dificultad", value: "Fácil a moderado, terreno mayormente plano" },
          { label: "Ideal para", value: "Familias, parejas, amantes de la historia, primerizos en Japón" },
        ]}
        ctaHeading="¿Listo para conocer Kamakura?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("kamakura-day-trip", "es")} tourName="Excursión Privada a Kamakura" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Excursión Privada a Kamakura"
        description={`Excursión privada a Kamakura desde Tokio con guía nativo en español. Gran Buda, templos y vistas a Enoshima. Día completo, grupos 1-6 desde ${siteDisplayPrice("kamakura-day-trip", "es")}.`}
        path="/es/tours/kamakura-day-trip"
        fromPriceYen={String(fixedTourAmount("kamakura-day-trip", "es"))}
        area="Kamakura"
      />
      <StickyBookingBar lang="es" tourSlug="kamakura-day-trip" tourName="Excursión Privada a Kamakura" price={siteDisplayPrice("kamakura-day-trip", "es")} />
    </Layout>
  );
};

export default EsKamakura;
