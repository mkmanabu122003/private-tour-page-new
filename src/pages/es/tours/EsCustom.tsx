// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { StickyBookingBar } from "@/components/tours/StickyBookingBar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { TourCommonFaq } from "@/components/tours/TourCommonFaq";
import { TourJsonLd } from "@/components/tours/TourJsonLd";
import { siteDisplayPrice } from "@/data/tourPrices";
import { customTokyoLine } from "@/data/bookingRules";
import { trackTourPageView } from "@/lib/ga4";
import { EsTourLayout, esTourCrumbs } from "./EsTourLayout";
import type { TourFaqItem } from "@/components/tours/tourPolicyCopy";
import hamarikyu from "@/assets/hamarikyu.webp";

const extraFaqs: TourFaqItem[] = [
  {
    question: "¿Cómo le indico lo que quiero ver?",
    answer:
      "Después de reservar, intercambiamos mensajes sobre tus intereses, ritmo, preferencias gastronómicas y cualquier lugar específico que quieras visitar. Tu guía diseña entonces un itinerario personalizado.",
  },
  {
    question: "¿Cuál es la duración mínima de un tour personalizado?",
    answer:
      "El mínimo es de 3 horas. La mayoría de los visitantes reservan de 4 a 6 horas para una experiencia de medio día, o de 7 a 8 horas para un día completo.",
  },
  {
    question: "¿Cuánto cuesta un tour personalizado por Tokio?",
    answer: `${customTokyoLine("es")} (de 1 a 6 personas). Las excursiones fuera de Tokio y los viajes de varios días se presupuestan aparte.`,
  },
  {
    question: "¿Se pueden combinar varios barrios?",
    answer:
      "¡Sí! Un tour personalizado puede cubrir de 2 a 3 zonas según la duración. Tu guía planifica rutas eficientes utilizando la excelente red de trenes de Tokio.",
  },
];

const crumbs = esTourCrumbs("Tour privado personalizado", "custom");

const EsCustom = () => {
  useEffect(() => { trackTourPageView("Tour Privado Personalizado"); }, []);
  const bookHref = getTourContactHref("es", "custom");

  return (
    <Layout>
      <SEO
        title="Tour Privado Personalizado en Tokio 2026: Diseña tu Itinerario"
        description="Tour privado personalizado en Tokio con guía nativo en español. Diseñamos el itinerario según tus intereses. Medio día o día completo, grupos 1-6, tarifa a medida."
        canonicalPath="/es/tours/custom"
        hreflang={[
          { lang: "en", path: "/tours/custom" },
          { lang: "es", path: "/es/tours/custom" },
          { lang: "x-default", path: "/tours/custom" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="custom"
        crumbs={crumbs}
        category="Tu plan"
        duration="Flexible (3-8 horas)"
        h1="Tour privado personalizado con guía en español"
        sub="Cuéntame tus intereses y crearé un itinerario personalizado solo para ti. Ya sea que te apasione la gastronomía, la historia, el anime, la fotografía o algo completamente único, diseñemos juntos tu día perfecto en Tokio."
        images={[
          { src: hamarikyu, alt: "Jardines Hamarikyu con casa de té y horizonte de Tokio" },
        ]}
        price={siteDisplayPrice("custom", "es")}
        facts={[
          { label: "Duración", value: "Flexible (3-8 horas)" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Punto de encuentro", value: "A tu elección" },
        ]}
        highlights={[
          "Itinerario personalizado según tus intereses",
          "Horarios y ritmo flexibles",
          "Acceso a lugares locales que no están en las guías",
          "Intereses especiales: gastronomía, anime, fotografía, historia",
          "Posibilidad de combinar múltiples zonas",
        ]}
        itineraryHeading="Cómo funciona"
        itinerary={[
          { time: "Flexible", activity: "Encuentro en tu ubicación preferida" },
          { time: "", activity: "Exploración según tu itinerario personalizado" },
          { time: "", activity: "Almuerzo en restaurantes locales seleccionados a mano" },
          { time: "", activity: "Continúa explorando tus intereses" },
          { time: "", activity: "Fin del tour en una ubicación conveniente" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Planificación personalizada del itinerario",
          "Recomendaciones locales privilegiadas",
          "Ritmo y horario flexibles",
          "Asistencia con reservas en restaurantes",
        ]}
        suitableFor={[
          "Cualquiera con intereses específicos",
          "Quienes buscan experiencias fuera de lo común",
          "Ocasiones especiales y celebraciones",
          "Viajeros de negocios con tiempo limitado",
          "Familias con necesidades únicas",
        ]}
        ctaHeading="¿Listo para diseñar tu día en Tokio?"
        faq={<TourCommonFaq lang="es" extraFaqs={extraFaqs} />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Tour Privado Personalizado"
        description="Tour privado personalizado en Tokio con guía nativo en español. Medio día o día completo, grupos 1-6. Precio a medida del viaje."
        path="/es/tours/custom"
        area="Tokio"
      />
      <StickyBookingBar lang="es" tourSlug="custom" tourName="Tour Privado Personalizado" price={siteDisplayPrice("custom", "es")} />
    </Layout>
  );
};

export default EsCustom;
