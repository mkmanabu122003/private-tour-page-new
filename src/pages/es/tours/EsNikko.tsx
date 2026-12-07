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
import nikkoToshogu from "@/assets/nikko-toshogu.webp";

const extraFaqs: TourFaqItem[] = [
  {
    question: "¿Cómo se llega a Nikko desde Tokio?",
    answer:
      "Tomamos el Shinkansen JR Tohoku hasta Utsunomiya y luego hacemos trasbordo a la línea JR Nikko. El trayecto total es de unas 2 horas. Tu guía se encarga de toda la navegación y los billetes.",
  },
  {
    question: "¿La excursión a Nikko es adecuada para niños?",
    answer:
      "Sí, aunque hay algunas escaleras y subidas en el Santuario Toshogu. A los niños suelen encantarles las tallas ornamentadas (especialmente el gato dormido y los tres monos sabios) y las cascadas.",
  },
  {
    question: "¿Cuál es la mejor época para visitar Nikko?",
    answer:
      "De octubre a noviembre ofrece un espectacular follaje otoñal. Mayo trae un exuberante verdor primaveral. El verano es más fresco que Tokio, lo que lo convierte en una escapada agradable. El invierno tiene menos multitudes, pero algunas instalaciones pueden estar cerradas.",
  },
  {
    question: "¿Qué no incluye el precio del tour?",
    answer:
      "Los billetes de tren (aprox. ¥5,000-8,000 ida y vuelta), la entrada al Santuario Toshogu (¥1,600), el almuerzo, el ascensor de las Cascadas Kegon (¥570, opcional) y las tarifas de autobús local no están incluidos en la tarifa del guía.",
  },
];

const crumbs = esTourCrumbs("Excursión a Nikko", "nikko-day-trip");

const EsNikko = () => {
  useEffect(() => { trackTourPageView("Excursión Privada a Nikko"); }, []);
  const bookHref = getTourContactHref("es", "nikko-day-trip");

  return (
    <Layout>
      <SEO
        title="Excursión Privada a Nikko desde Tokio 2026: Santuario UNESCO"
        description={`Excursión privada a Nikko desde Tokio con guía nativo en español. Santuario Toshogu UNESCO, templos de la era Edo, paisajes de montaña. Día completo, grupos 1-6 desde ${siteDisplayPrice("nikko-day-trip", "es")}.`}
        canonicalPath="/es/tours/nikko-day-trip"
        hreflang={[
          { lang: "en", path: "/tours/nikko-day-trip" },
          { lang: "es", path: "/es/tours/nikko-day-trip" },
          { lang: "x-default", path: "/tours/nikko-day-trip" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="nikko-day-trip"
        crumbs={crumbs}
        category="Excursión"
        duration="9-10 horas"
        h1="Excursión privada a Nikko con guía en español"
        sub="Viaja a Nikko, hogar del complejo de santuarios más ornamentado de Japón y un paisaje montañoso impresionante. Descubre el Santuario Toshogu, Patrimonio de la Humanidad, con sus más de 5.000 tallas intrincadas, contempla las poderosas Cascadas Kegon y disfruta de la serena belleza del Lago Chuzenji, todo con comentarios históricos expertos de tu guía."
        images={[
          { src: nikkoToshogu, alt: "Puerta torii de piedra y edificios del Santuario Toshogu en Nikko" },
        ]}
        price={siteDisplayPrice("nikko-day-trip", "es")}
        peakLine={peakSeasonLine("nikko-day-trip", "es")}
        facts={[
          { label: "Duración", value: "9-10 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "7:30 AM" },
          { label: "Punto de encuentro", value: "Estación de Tokio" },
        ]}
        highlights={[
          "Santuario Toshogu, Patrimonio de la Humanidad UNESCO, el complejo de santuarios más ornamentado de Japón",
          "Tallas originales de \"no ver el mal, no hablar el mal, no oír el mal\"",
          "Puente Shinkyo: puente sagrado bermellón sobre el río Daiya",
          "Cascadas Kegon: una de las cascadas más famosas de Japón (caída de 97m)",
          "Lago Chuzenji: lago de montaña a 1.269m de altitud",
        ]}
        itinerary={[
          { time: "7:30", activity: "Encuentro en la estación de Tokio" },
          { time: "9:30", activity: "Llegada a Nikko en Shinkansen + tren local (~2 horas)" },
          { time: "10:00", activity: "Puente Shinkyo (parada fotográfica)" },
          { time: "10:30", activity: "Complejo del Santuario Toshogu (1,5-2 horas)" },
          { time: "12:30", activity: "Almuerzo (prueba la especialidad local: yuba, platos de piel de tofu)" },
          { time: "13:30", activity: "Viaje en autobús a la zona de Chuzenji" },
          { time: "14:00", activity: "Plataforma de observación de las Cascadas Kegon" },
          { time: "14:30", activity: "Paseo por la orilla del Lago Chuzenji" },
          { time: "15:30", activity: "Regreso a la estación de Nikko" },
          { time: "16:00", activity: "Tren de vuelta a Tokio" },
          { time: "18:00", activity: "Llegada a Tokio" },
        ]}
        included={[
          "Guía con licencia oficial que habla español durante todo el día",
          "Planificación personalizada del itinerario",
          "Navegación de trenes y autobuses",
          "Explicaciones detalladas de las tallas de Toshogu y la historia sintoísta/budista",
          "Recomendaciones de comida local",
        ]}
        excluded={[
          "Billetes de tren (aprox. ¥5,000-8,000 ida y vuelta según tipo de tren)",
          "Entrada al Santuario Toshogu (¥1,600)",
          "Almuerzo",
          "Ascensor de las Cascadas Kegon (¥570, opcional)",
          "Tarifas de autobús dentro de la zona de Nikko",
        ]}
        whyGuide={'El Santuario Toshogu tiene más de 5.000 tallas intrincadas. Sin un guía, pasarás de largo el 90% de ellas sin entender su significado. El complejo del santuario es una obra maestra de la artesanía de la era Tokugawa, y un guía conocedor transforma la visita de "edificios bonitos" en una inmersión profunda en la historia política y espiritual de Japón. El guía también gestiona la compleja logística de transporte entre la ciudad de Nikko y la zona del lago de montaña.'}
        practicalInfo={[
          { label: "Duración", value: "9-10 horas (Nikko está más lejos de Tokio)" },
          { label: "Mejor época", value: "Oct-nov para follaje otoñal espectacular. Mayo para verdor primaveral" },
          { label: "Dificultad", value: "Moderado. Algunas subidas y escaleras en Toshogu" },
          { label: "Ideal para", value: "Amantes de la historia, naturaleza, patrimonio UNESCO, fotógrafos" },
        ]}
        ctaHeading="¿Listo para conocer Nikko?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("nikko-day-trip", "es")} tourName="Excursión Privada a Nikko" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Excursión Privada a Nikko"
        description={`Excursión privada a Nikko desde Tokio con guía nativo en español. Santuario Toshogu UNESCO y paisaje de montaña. Día completo, grupos 1-6 desde ${siteDisplayPrice("nikko-day-trip", "es")}.`}
        path="/es/tours/nikko-day-trip"
        fromPriceYen={String(fixedTourAmount("nikko-day-trip", "es"))}
        area="Nikko"
      />
      <StickyBookingBar lang="es" tourSlug="nikko-day-trip" tourName="Excursión Privada a Nikko" price={siteDisplayPrice("nikko-day-trip", "es")} />
    </Layout>
  );
};

export default EsNikko;
