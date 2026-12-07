// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JuiceHome, type Testimonial } from "@/components/home/JuiceHome";

const testimonials: Testimonial[] = [
  {
    text: "We did 3 tours in Tokyo and Manabu's was by far the most informative and engaging. He was very clear in his delivery and offered interesting cultural insights as sidebars to each venue we visited. Highly recommended!",
    author: "Pareja de visita en Tokio",
    rating: 5,
  },
  {
    text: "Manabu's tour was one of the best I've been on. He is professional, kind, very knowledgeable and an awesome story-teller. His route is well-planned and offers fun experiences. You can tell he is a full-time tour guide because of the effort he puts in.",
    author: "Viajero en solitario",
    rating: 5,
  },
  {
    text: "Our children loved it and as we wrap up our stay in Japan my daughter is still saying it was one of her favorite parts.",
    author: "Familia de cinco, tour por Asakusa con Nozomi",
    source: "email",
  },
  {
    text: "Nozomi was great and we had a nice tour. Thanks for your responsiveness!",
    author: "Pareja, tour a pie por Tokio con Nozomi",
    source: "email",
  },
];

const EsIndex = () => {
  return (
    <Layout>
      <SEO
        title="Tour Privado en Tokio con Guía Japonés Nativo en Español | Tanuki Tabi Travel"
        description="Tour privado por Tokio con Manabu, guía japonés nativo con licencia oficial del gobierno (全国通訳案内士). Más de 500 tours completados y valoración de 4.86★. Itinerario 100% personalizado."
        canonicalPath="/es"
        hreflang={[
          { lang: "en", path: "/" },
          { lang: "es", path: "/es" },
          { lang: "x-default", path: "/" },
        ]}
      />

      {/* Home design: Juice layout (2026-12), shared with the other language
          via components/home/JuiceHome. */}
      <JuiceHome lang="es" testimonials={testimonials} />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "TouristInformationCenter"],
            "name": "Tanuki Tabi Travel",
            "url": "https://tanuki-tabi-travel.com/es/",
            "description": "Tours privados por Tokio con Manabu, guía japonés nativo con licencia del gobierno y más de 500 tours completados.",
            "image": "https://tanuki-tabi-travel.com/assets/About_page_Manabu_team_photo-kZpmorG3.webp",
            "email": "info@tanuki-tabi-travel.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tokyo",
              "addressCountry": "JP",
            },
            "priceRange": "¥¥¥",
            "knowsLanguage": ["en", "es"],
            "hasCredential": "National Government Licensed Guide Interpreter (全国通訳案内士)",
          }),
        }}
      />
    </Layout>
  );
};

export default EsIndex;
