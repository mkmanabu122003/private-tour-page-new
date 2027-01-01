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
    question: "¿Veremos el cruce de Shibuya desde arriba?",
    answer:
      "¡Sí! Tu guía te llevará a los mejores puntos de observación para ver y fotografiar el famoso cruce desde lo alto.",
  },
  {
    question: "¿Este tour es adecuado para adolescentes?",
    answer:
      "Sin duda, este es uno de nuestros tours más populares para familias con adolescentes. La escena de moda de Harajuku, las crepas y la cultura pop lo convierten en una experiencia inolvidable.",
  },
  {
    question: "¿Se visita el Santuario Meiji en este tour?",
    answer:
      "Sí. El Santuario Meiji ofrece un contraste sereno con el bullicioso Harajuku y es uno de los puntos destacados del tour. Caminamos por el sendero arbolado y explicamos los rituales sintoístas.",
  },
];

const crumbs = esTourCrumbs("Tour por Shibuya y Harajuku", "shibuya-harajuku");

const EsShibuyaHarajuku = () => {
  useEffect(() => { trackTourPageView("Tour Privado por Shibuya y Harajuku"); }, []);
  const bookHref = getTourContactHref("es", "shibuya-harajuku");

  return (
    <Layout>
      <SEO
        title={`Tour Privado Shibuya y Harajuku 2026: Cultura Pop y Meiji (${siteDisplayPrice("shibuya-harajuku", "es")})`}
        description={`Tour privado por Shibuya y Harajuku con guía nativo en español. Cruce de Shibuya, Takeshita-dori, Santuario Meiji. Cultura pop explicada. 3.5h, grupos 1-6 desde ${siteDisplayPrice("shibuya-harajuku", "es")}.`}
        canonicalPath="/es/tours/shibuya-harajuku"
        hreflang={[
          { lang: "en", path: "/tours/shibuya-harajuku" },
          { lang: "es", path: "/es/tours/shibuya-harajuku" },
          { lang: "x-default", path: "/tours/shibuya-harajuku" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="shibuya-harajuku"
        crumbs={crumbs}
        category="Cultura pop"
        duration="3.5 horas"
        h1="Tour privado por Shibuya y Harajuku con guía en español"
        sub="Sumérgete en el corazón del Tokio moderno donde la moda, la tecnología y la tradición coexisten. Desde el cruce peatonal más transitado del mundo hasta los tranquilos jardines del santuario, este tour muestra la energía dinámica de Tokio y sus contrastes culturales."
        images={[
          { src: "/images/tours/shibuya-scramble-crossing.webp", alt: "Cruce de Shibuya - la intersección más famosa de Tokio" },
          { src: "/images/tours/harajuku-takeshita-street.webp", alt: "Calle Takeshita en Harajuku - centro de la cultura juvenil de Tokio" },
          { src: "/images/tours/meiji-shrine-torii-gate.webp", alt: "Patio principal del Santuario Meiji, un contraste tranquilo con el bullicio de Harajuku" },
        ]}
        price={siteDisplayPrice("shibuya-harajuku", "es")}
        peakLine={peakSeasonLine("shibuya-harajuku", "es")}
        facts={[
          { label: "Duración", value: "3.5 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "10:30 AM o 2:30 PM" },
          { label: "Punto de encuentro", value: "Estación de Shibuya, Salida Hachiko" },
        ]}
        highlights={[
          "Cruce de Shibuya: el cruce peatonal más transitado del mundo",
          "Estatua de Hachiko: el punto de encuentro más famoso de Tokio",
          "Calle Takeshita en Harajuku: paraíso de la moda adolescente",
          "Santuario Meiji: oasis de paz en la ciudad",
          "Omotesando: los Campos Elíseos de Tokio",
        ]}
        itinerary={[
          { time: "10:30", activity: "Encuentro en la estatua de Hachiko, estación de Shibuya" },
          { time: "10:45", activity: "Experiencia del cruce de Shibuya y puntos de observación" },
          { time: "11:15", activity: "Paseo a Harajuku por Omotesando" },
          { time: "11:45", activity: "Exploración de la calle Takeshita y moda de Harajuku" },
          { time: "12:30", activity: "Visita al Santuario Meiji y paseo por el bosque" },
          { time: "13:45", activity: "Arquitectura y boutiques de Omotesando" },
          { time: "14:00", activity: "Fin del tour en la estación de Harajuku/Omotesando" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Información sobre cultura juvenil y moda",
          "Guía de etiqueta en santuarios",
          "Oportunidades fotográficas en lugares emblemáticos",
          "Recomendaciones de cafés y restaurantes de moda",
        ]}
        suitableFor={[
          "Visitantes primerizos en Tokio",
          "Entusiastas de la moda y cultura pop",
          "Familias con adolescentes",
          "Amantes de la fotografía",
          "Interesados en la cultura japonesa moderna",
        ]}
        ctaHeading="¿Listo para conocer Shibuya y Harajuku?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("shibuya-harajuku", "es")} tourName="Tour Privado por Shibuya y Harajuku" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Tour Privado por Shibuya y Harajuku"
        description={`Tour privado por Shibuya y Harajuku con guía nativo en español. Cruce de Shibuya, Takeshita y santuario Meiji. 3.5 horas, grupos 1-6 desde ${siteDisplayPrice("shibuya-harajuku", "es")}.`}
        path="/es/tours/shibuya-harajuku"
        fromPriceYen={String(fixedTourAmount("shibuya-harajuku", "es"))}
        area="Shibuya y Harajuku"
      />
      <StickyBookingBar lang="es" tourSlug="shibuya-harajuku" tourName="Tour Privado por Shibuya y Harajuku" price={siteDisplayPrice("shibuya-harajuku", "es")} />
    </Layout>
  );
};

export default EsShibuyaHarajuku;
