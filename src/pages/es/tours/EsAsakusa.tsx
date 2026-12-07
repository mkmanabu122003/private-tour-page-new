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
    question: "¿Cuánto dura el tour a pie por Asakusa?",
    answer:
      "El tour dura aproximadamente 3 horas. Recorremos el Templo Senso-ji, la calle Nakamise, callejones escondidos y las vistas del río Sumida a un ritmo cómodo.",
  },
  {
    question: "¿El tour por Asakusa es adecuado para niños pequeños?",
    answer:
      "¡Sí! La ruta es plana y apta para carritos de bebé. A los niños les encanta el colorido templo, las fortunas (omikuji) y la comida callejera de Nakamise.",
  },
  {
    question: "¿Cuál es el mejor momento del día para el tour por Asakusa?",
    answer:
      "La mañana (inicio a las 10:00 AM) es ideal por haber menos multitudes y mejores fotos. La sesión de la tarde también funciona muy bien, especialmente para disfrutar de la iluminación nocturna del Senso-ji.",
  },
];

const crumbs = esTourCrumbs("Tour por Asakusa", "asakusa");

const EsAsakusa = () => {
  useEffect(() => { trackTourPageView("Tour Privado por Asakusa"); }, []);
  const bookHref = getTourContactHref("es", "asakusa");

  return (
    <Layout>
      <SEO
        title={`Tour Privado por Asakusa 2026: Senso-ji y Tokio Antiguo (${siteDisplayPrice("asakusa", "es")}~)`}
        description={`Tour privado por Asakusa con guía nativo en español. Templo Senso-ji, calle Nakamise, callejones ocultos, gastronomía local. 3 horas, grupos 1-6 desde ${siteDisplayPrice("asakusa", "es")}.`}
        canonicalPath="/es/tours/asakusa"
        hreflang={[
          { lang: "en", path: "/tours/asakusa" },
          { lang: "es", path: "/es/tours/asakusa" },
          { lang: "x-default", path: "/tours/asakusa" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="asakusa"
        crumbs={crumbs}
        category="Cultura"
        duration="3 horas"
        h1="Tour privado por Asakusa con guía en español"
        sub="Asakusa es el barrio más tradicional de Tokio y el lugar donde Manabu comenzó su carrera como guía. Conoce cada rincón como si fuera su propio barrio."
        images={[
          { src: "/images/tours/asakusa-kaminarimon-morning.webp", alt: "Puerta Kaminarimon en Asakusa - punto de inicio del tour privado" },
          { src: "/images/tours/asakusa-nakamise-street.webp", alt: "Calle Nakamise-dori hacia el Templo Senso-ji" },
          { src: "/images/tours/senso-ji-temple-tokyo.webp", alt: "Templo Senso-ji - el templo más antiguo de Tokio" },
          { src: "/images/tours/asakusa-backstreet-local.webp", alt: "Callejón escondido de Asakusa lejos de las multitudes" },
        ]}
        price={siteDisplayPrice("asakusa", "es")}
        peakLine={peakSeasonLine("asakusa", "es")}
        facts={[
          { label: "Duración", value: "3 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "10:00 AM o 2:00 PM" },
          { label: "Punto de encuentro", value: "Estación de Asakusa, Salida 1" },
        ]}
        about="Vive la magia del distrito más antiguo y tradicional de Tokio. Este tour a pie te lleva por el icónico Templo Senso-ji, la bulliciosa calle comercial Nakamise y rincones escondidos que solo los locales conocen."
        highlights={[
          "Templo Senso-ji, el templo más antiguo y famoso de Tokio",
          "Puerta Kaminarimon, la icónica Puerta del Trueno",
          "Calle comercial Nakamise, dulces tradicionales y recuerdos",
          "Callejones ocultos y rincones locales",
          "Vistas del río Sumida y puntos fotográficos del Skytree",
        ]}
        itinerary={[
          { time: "10:00", activity: "Encuentro en la estación de Asakusa" },
          { time: "10:15", activity: "Puerta Kaminarimon y calle Nakamise" },
          { time: "10:45", activity: "Exploración del Templo Senso-ji" },
          { time: "11:30", activity: "Callejones escondidos y tiendas locales" },
          { time: "12:15", activity: "Paseo por el río Sumida y puntos fotográficos" },
          { time: "13:00", activity: "Fin del tour en la estación de Asakusa" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Comentarios culturales e historias locales",
          "Asistencia fotográfica en puntos clave",
          "Guía de etiqueta en templos",
          "Recomendaciones de comida local",
        ]}
        suitableFor={[
          "Visitantes primerizos en Tokio",
          "Familias con niños",
          "Personas mayores (ritmo tranquilo)",
          "Entusiastas de la fotografía",
          "Amantes de la historia y la cultura",
        ]}
        bookHref={bookHref}
        ctaHeading="¿Listo para conocer Asakusa?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("asakusa", "es")} tourName="Tour Privado por Asakusa" />}
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
      />

      <TourJsonLd
        lang="es"
        name="Tour Privado por Asakusa"
        description={`Tour privado por Asakusa con guía nativo en español. Templo Senso-ji, calle Nakamise, callejones ocultos, gastronomía local. 3 horas, grupos 1-6 desde ${siteDisplayPrice("asakusa", "es")}.`}
        path="/es/tours/asakusa"
        fromPriceYen={String(fixedTourAmount("asakusa", "es"))}
        area="Asakusa"
      />
      <StickyBookingBar lang="es" tourSlug="asakusa" tourName="Tour Privado por Asakusa" price={siteDisplayPrice("asakusa", "es")} />
    </Layout>
  );
};

export default EsAsakusa;
