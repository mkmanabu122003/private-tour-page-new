// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { AnchorNav } from "@/components/jh/AnchorNav";
import { TourSection } from "@/components/jh/TourSection";
import { InfoBand } from "@/components/jh/InfoBand";
import { CtaBand } from "@/components/jh/CtaBand";
import { siteDisplayPrice, withFrom, perGroupNote } from "@/data/tourPrices";
import { customTokyoLine, largeGroupShort, paymentShort } from "@/data/bookingRules";
import tourUeno from "@/assets/tour-ueno.webp";
import tourYanaka from "@/assets/tour-yanaka.webp";
import shibuyaCrossing from "@/assets/shibuya-crossing.webp";
import tsukijiMarket from "@/assets/tsukiji-market.webp";
import imperialPalace from "@/assets/imperial-palace.webp";
import hamarikyu from "@/assets/hamarikyu.webp";

export const tokyoTours = [
  {
    id: "asakusa",
    category: "Cultura",
    title: "Tour por Asakusa",
    description: "Descubre el corazón del viejo Tokio. Visita el Templo Senso-ji, explora tiendas tradicionales y prueba la comida callejera auténtica.",
    duration: "3 horas",
    price: siteDisplayPrice("asakusa", "es"),
    difficulty: "Fácil",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
  },
  {
    id: "yanaka",
    category: "Tokio antiguo",
    title: "Descubrimiento de Ueno y Yanaka",
    description: "Experimenta el encanto nostálgico de los barrios antiguos de Tokio. Pasea por templos tradicionales, senderos de cementerios y cafés locales escondidos.",
    duration: "4 horas",
    price: siteDisplayPrice("yanaka", "es"),
    difficulty: "Fácil",
    image: tourYanaka,
  },
  {
    id: "shibuya-harajuku",
    category: "Cultura pop",
    title: "Tour por Shibuya y Harajuku",
    description: "Explora el centro de la cultura juvenil de Tokio. Desde el famoso cruce de Shibuya hasta las calles de moda de Harajuku y el Santuario Meiji.",
    duration: "3.5 horas",
    price: siteDisplayPrice("shibuya-harajuku", "es"),
    difficulty: "Fácil",
    image: shibuyaCrossing,
  },
  {
    id: "tsukiji-ginza",
    category: "Gastronomía",
    title: "Tour por Tsukiji y Ginza",
    description: "Experimenta las delicias culinarias de Tokio en el Mercado Exterior de Tsukiji y pasea por el elegante distrito comercial de Ginza.",
    duration: "3 horas",
    price: siteDisplayPrice("tsukiji-ginza", "es"),
    difficulty: "Fácil",
    image: tsukijiMarket,
  },
  {
    id: "imperial-palace",
    category: "Historia",
    title: "Palacio Imperial y Marunouchi",
    description: "Descubre el corazón histórico y el distrito empresarial moderno de Tokio. Pasea por los Jardines del Este y contempla el Palacio Imperial.",
    duration: "2.5 horas",
    price: siteDisplayPrice("imperial-palace", "es"),
    difficulty: "Fácil",
    image: imperialPalace,
  },
  {
    id: "custom",
    category: "Tu plan",
    title: "Tour Privado Personalizado",
    description: "Crea tu experiencia perfecta en Tokio. Cuéntame tus intereses y diseñaré un itinerario personalizado solo para ti.",
    duration: "Flexible",
    price: siteDisplayPrice("custom", "es"),
    difficulty: "Personalizable",
    image: hamarikyu,
  },
];

export const dayTrips = [
  {
    id: "kamakura-day-trip",
    category: "Excursión",
    title: "Excursión a Kamakura",
    description: "Explora el Gran Buda de Kamakura, templos ancestrales y el encanto costero en una excursión privada de un día desde Tokio.",
    duration: "7-8 horas",
    price: siteDisplayPrice("kamakura-day-trip", "es"),
    difficulty: "Fácil-Moderado",
    image: "/images/tours/kamakura-great-buddha.webp",
  },
  {
    id: "hakone-day-trip",
    category: "Excursión",
    title: "Excursión a Hakone",
    description: "Contempla el Monte Fuji, navega por el Lago Ashi, sube en teleférico sobre valles volcánicos y vive la cultura de aguas termales.",
    duration: "8-10 horas",
    price: siteDisplayPrice("hakone-day-trip", "es"),
    difficulty: "Fácil",
    image: "/images/tours/hakone-lake-ashi-fuji.webp",
  },
  {
    id: "nikko-day-trip",
    category: "Excursión",
    title: "Excursión a Nikko",
    description: "Visita el Santuario Toshogu, Patrimonio de la Humanidad, impresionantes cascadas y paisajes de montaña en una excursión desde Tokio.",
    duration: "9-10 horas",
    price: siteDisplayPrice("nikko-day-trip", "es"),
    difficulty: "Moderado",
    image: "/images/blog/nikko-toshogu-hero.webp",
  },
];

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Tours" }];

type ListingTour = (typeof tokyoTours)[number];

const toCard = (tour: ListingTour) => ({
  key: tour.id,
  to: `/es/tours/${tour.id}`,
  image: tour.image,
  imageAlt: tour.title,
  category: tour.category,
  title: tour.title,
  meta: `${tour.duration} · Español · Inglés`,
  price: withFrom(tour.price, "es"),
  priceNote: perGroupNote(tour.price, "es"),
});

const EsTours = () => {
  return (
    <Layout>
      <SEO
        title="Tours Privados en Tokio en Español | Tanuki Tabi Travel"
        description="Explora todos los tours privados por Tokio con Manabu, guía japonés nativo en español. Asakusa, Shibuya, Kamakura, Hakone y más. Itinerario 100% personalizado."
        canonicalPath="/es/tours"
        hreflang={[
          { lang: "en", path: "/tours" },
          { lang: "es", path: "/es/tours" },
          { lang: "x-default", path: "/tours" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          crumbsLabel="Ruta de navegación"
          eyebrow="Explora Tokio"
          title="Tours Privados y Excursiones"
          sub="Descubre la rica cultura de Tokio a través de tours a pie inmersivos, o explora más allá de la ciudad con excursiones privadas a Kamakura, Hakone y Nikko."
          image={{
            src: "/images/pages/tours-hero-nakamise-1200.webp",
            srcSet: "/images/pages/tours-hero-nakamise-800.webp 800w, /images/pages/tours-hero-nakamise-1200.webp 1200w",
            alt: "Viajeros en un tour a pie por la mañana en una galería comercial de Asakusa",
            width: 1200,
            height: 640,
          }}
        />
        <AnchorNav
          label="Categorías de tours"
          items={[
            { id: "a-pie", label: "Tours a pie por Tokio", count: tokyoTours.length },
            { id: "excursiones", label: "Excursiones", count: dayTrips.length },
            { id: "reservas", label: "Cómo reservar" },
          ]}
        />
        <TourSection
          id="a-pie"
          eyebrow="Con guía con licencia"
          heading="Tours a Pie por Tokio"
          intro="Paseos por barrios de 2,5 a 4 horas. Todos los tours son privados: solo tu grupo, a tu ritmo."
          tours={tokyoTours.map(toCard)}
        />
        <TourSection
          id="excursiones"
          eyebrow="Más allá de la ciudad"
          heading="Excursiones de un Día desde Tokio"
          intro="Explora fuera de Tokio con un guía privado. Cada excursión incluye servicio de guía durante todo el día, navegación de transporte y comentarios culturales."
          tours={dayTrips.map(toCard)}
        />
        <InfoBand
          id="reservas"
          columns={[
            {
              eyebrow: "En cada tour",
              title: "Qué Incluye",
              items: [
                "Guía local profesional con licencia",
                "Información cultural e historias locales",
                "Oportunidades fotográficas",
                "Ritmo y paradas flexibles",
              ],
            },
            {
              eyebrow: "Cómo funcionan",
              title: "Detalles del Tour",
              items: [
                "Solo tours privados",
                "Guía en español o inglés",
                "Horarios de mañana o tarde",
                "Con lluvia o sol (con ajustes)",
                customTokyoLine("es"),
                largeGroupShort("es"),
              ],
            },
            {
              eyebrow: "Antes de reservar",
              title: "Información de Reserva",
              items: [
                "Reserva con al menos 48 horas de antelación",
                ...paymentShort("es"),
                "Tours personalizados disponibles",
                <Link key="cancel" to="/es/cancellation-policy">Política de cancelación</Link>,
              ],
            },
          ]}
        />
        <CtaBand
          heading="¿No sabes qué tour elegir?"
          text="Cuéntanos tus fechas e intereses. Manabu te sugerirá una ruta y el guía adecuado, normalmente en menos de 24 horas."
          ctaLabel="Planear un tour a medida"
          to="/es/contact"
          imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
        />
      </JhPage>
    </Layout>
  );
};

export default EsTours;
