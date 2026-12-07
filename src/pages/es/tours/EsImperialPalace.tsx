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
import imperialPalace from "@/assets/imperial-palace.webp";
import imperialBridge from "@/assets/imperial-bridge.webp";
import tokyoStation from "@/assets/tokyo-station.webp";

const crumbs = esTourCrumbs("Palacio Imperial y Marunouchi", "imperial-palace");

const EsImperialPalace = () => {
  useEffect(() => { trackTourPageView("Tour del Palacio Imperial y Marunouchi"); }, []);
  const bookHref = getTourContactHref("es", "imperial-palace");

  return (
    <Layout>
      <SEO
        title="Tour Privado al Palacio Imperial de Tokio 2026: Historia y Jardines"
        description={`Recorrido privado por los Jardines del Este del Palacio Imperial y Marunouchi con guía nativo en español. El corazón histórico de Tokio en 2.5 horas. Grupos 1-6 desde ${siteDisplayPrice("imperial-palace", "es")}.`}
        canonicalPath="/es/tours/imperial-palace"
        hreflang={[
          { lang: "en", path: "/tours/imperial-palace" },
          { lang: "es", path: "/es/tours/imperial-palace" },
          { lang: "x-default", path: "/tours/imperial-palace" },
        ]}
        breadcrumbs={crumbs}
      />

      <EsTourLayout
        slug="imperial-palace"
        crumbs={crumbs}
        category="Historia"
        duration="2.5 horas"
        h1="Tour privado del Palacio Imperial y Marunouchi con guía en español"
        sub="Recorre siglos de historia en los Jardines del Este del Palacio Imperial y contrástalo con los relucientes rascacielos de Marunouchi. Este tour equilibra perfectamente el patrimonio imperial de Tokio con su papel como capital empresarial moderna."
        images={[
          { src: imperialPalace, alt: "Jardines del Este del Palacio Imperial con paisajismo japonés tradicional" },
          { src: imperialBridge, alt: "Puente Nijubashi en el Palacio Imperial, icono de Tokio" },
          { src: tokyoStation, alt: "Edificio histórico de ladrillo rojo de la estación de Tokio en Marunouchi" },
        ]}
        price={siteDisplayPrice("imperial-palace", "es")}
        peakLine={peakSeasonLine("imperial-palace", "es")}
        facts={[
          { label: "Duración", value: "2.5 horas" },
          { label: "Tamaño del grupo", value: "1-6 personas" },
          { label: "Hora de inicio", value: "10:00 AM o 2:00 PM" },
          { label: "Punto de encuentro", value: "Estación de Tokio, Salida Norte Marunouchi" },
        ]}
        highlights={[
          "Jardines del Este del Palacio Imperial: hermosos jardines japoneses",
          "Cimientos históricos del castillo y fosos",
          "Puente Nijubashi: el icónico puente doble",
          "Arquitectura del distrito empresarial de Marunouchi",
          "Edificio restaurado de ladrillo rojo de la estación de Tokio",
        ]}
        itinerary={[
          { time: "10:00", activity: "Encuentro en la estación de Tokio, salida norte de Marunouchi" },
          { time: "10:15", activity: "Plaza del Palacio Imperial y puente Nijubashi" },
          { time: "10:45", activity: "Exploración e historia de los Jardines del Este" },
          { time: "11:30", activity: "Antiguos terrenos del castillo y murallas de piedra" },
          { time: "12:00", activity: "Distrito de Marunouchi y arquitectura moderna" },
          { time: "12:20", activity: "Recorrido por el edificio de la estación de Tokio" },
          { time: "12:30", activity: "Fin del tour en la estación de Tokio" },
        ]}
        included={[
          "Guía con licencia oficial que habla español",
          "Información sobre historia japonesa y cultura imperial",
          "Consejos de fotografía en jardines y arquitectura",
          "Recomendaciones de restaurantes locales",
          "Puntos de interés de temporada (cerezos en flor, hojas de otoño)",
        ]}
        suitableFor={[
          "Entusiastas de la historia",
          "Visitantes primerizos en Tokio",
          "Quienes buscan jardines urbanos tranquilos",
          "Amantes de la arquitectura",
          "Entusiastas de la fotografía",
        ]}
        ctaHeading="¿Listo para conocer el Palacio Imperial?"
        valueComparison={<ValueComparisonEs tourPrice={fixedTourAmount("imperial-palace", "es")} tourName="Tour del Palacio Imperial y Marunouchi" />}
        faq={<TourCommonFaq lang="es" />}
        bookHref={bookHref}
      />

      <TourJsonLd
        lang="es"
        name="Tour del Palacio Imperial y Marunouchi"
        description={`Tour privado por los Jardines del Este del Palacio Imperial y Marunouchi con guía nativo en español. 2.5 horas, grupos 1-6 desde ${siteDisplayPrice("imperial-palace", "es")}.`}
        path="/es/tours/imperial-palace"
        fromPriceYen={String(fixedTourAmount("imperial-palace", "es"))}
        area="Palacio Imperial y Marunouchi"
      />
      <StickyBookingBar lang="es" tourSlug="imperial-palace" tourName="Tour del Palacio Imperial y Marunouchi" price={siteDisplayPrice("imperial-palace", "es")} />
    </Layout>
  );
};

export default EsImperialPalace;
