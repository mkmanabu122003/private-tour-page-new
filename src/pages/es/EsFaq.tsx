// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { siteDisplayPrice } from "@/data/tourPrices";
import { customTokyoLine, largeGroupLine, paymentLine } from "@/data/bookingRules";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { AnchorNav } from "@/components/jh/AnchorNav";
import { FaqAccordion } from "@/components/jh/FaqAccordion";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";

interface FAQItem {
  question: string;
  answer: string;
  link?: { text: string; to: string };
}

interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "reservas",
    title: "Reservas y precios",
    items: [
      {
        question: "¿Cuánto cuesta un tour privado?",
        answer: `Nuestros tours a pie por Tokio con guía en español oscilan entre ${siteDisplayPrice("imperial-palace", "es")} y ${siteDisplayPrice("yanaka", "es")} por grupo, dependiendo del tour y la duración. Las excursiones de un día a Kamakura (${siteDisplayPrice("kamakura-day-trip", "es")}), Hakone (${siteDisplayPrice("hakone-day-trip", "es")}) y Nikko (${siteDisplayPrice("nikko-day-trip", "es")}) también tienen precio por grupo. En fechas de cerezos (20 mar – 10 abr) y hojas de otoño (15 nov – 5 dic), los precios suben un 15%. ${customTokyoLine("es")}. Los precios cubren de 1 a 6 personas. ${largeGroupLine("es")} Consulta cada página de tour para tarifas específicas, o contáctanos para un presupuesto personalizado.`,
      },
      {
        question: "¿Cómo reservo un tour?",
        answer: "Simplemente visita nuestra página de Contacto y cuéntanos tu fecha preferida, tamaño del grupo e intereses. Responderemos en un plazo de 24 horas con disponibilidad y un itinerario sugerido.",
      },
      {
        question: "¿Con cuánta antelación debo reservar?",
        answer: "Recomendamos reservar al menos 1-2 semanas antes, especialmente durante las temporadas altas (marzo-mayo para los cerezos en flor, octubre-noviembre para el otoño). Las reservas de último momento a veces son posibles. ¡Solo pregunta!",
      },
      {
        question: "¿Puedo reservar para una sola persona?",
        answer: "¡Sí! Los viajeros individuales son muy bienvenidos. El precio es por grupo de 1 a 6 personas, así que una persona sola paga el mismo precio de grupo.",
      },
      {
        question: "¿Cómo se paga?",
        answer: `${paymentLine("es")} Te enviamos una factura de PayPal y no necesitas cuenta de PayPal para pagarla. El tour queda confirmado al recibir el pago.`,
      },
    ],
  },
  {
    id: "tours",
    title: "Sobre los tours",
    items: [
      {
        question: '¿Qué es un "Guía con Licencia del Gobierno"?',
        answer: "El Intérprete-Guía con Licencia Nacional del Gobierno (全国通訳案内士) es una certificación nacional emitida por el gobierno japonés. Requiere aprobar exámenes rigurosos sobre historia, geografía, cultura japonesa y competencia en idiomas. Es la única certificación profesional de guía turístico reconocida a nivel nacional en Japón.",
      },
      {
        question: "¿Son privados sus tours?",
        answer: "Sí, todos nuestros tours son 100% privados. Solo estás tú y tu grupo con tu guía: sin desconocidos, sin horarios fijos. Tú marcas el ritmo.",
      },
      {
        question: "¿Qué pasa si llueve?",
        answer: "Los tours se realizan con lluvia o sol. Tokio tiene muchas zonas cubiertas, paradas interiores y pasajes subterráneos. Tu guía adaptará la ruta según el clima. Solo cancelamos por alertas meteorológicas graves (tifones, etc.), en cuyo caso recibirás un reembolso completo o podrás reprogramar. Para más detalles, consulta nuestra política de cancelación.",
        link: { text: "Ver nuestra política de cancelación →", to: "/es/cancellation-policy" },
      },
      {
        question: "¿Pueden acomodar restricciones alimentarias?",
        answer: "Absolutamente. Avísanos con antelación y tu guía recomendará restaurantes que atienden necesidades vegetarianas, veganas, halal, sin gluten o con alergias específicas.",
      },
      {
        question: "¿Sus tours son aptos para niños?",
        answer: "¡Sí! Recibimos regularmente familias con niños de todas las edades. Nuestras rutas son mayormente planas y aptas para carritos. Tu guía ajustará el ritmo y el contenido para mantener a los viajeros más jóvenes interesados.",
      },
      {
        question: "¿Pueden acomodar usuarios de silla de ruedas?",
        answer: "Hacemos todo lo posible para que los tours sean accesibles. Por favor, avísanos con antelación y planificaremos una ruta que evite escaleras y use entradas accesibles. Algunos sitios históricos tienen accesibilidad limitada, pero tu guía planificará en consecuencia.",
      },
    ],
  },
  {
    id: "excursiones",
    title: "Excursiones de un día",
    items: [
      {
        question: "¿Cómo llegamos a Kamakura / Hakone / Nikko?",
        answer: "En tren desde el centro de Tokio. Tu guía te recoge en tu hotel o en una estación conveniente y se encarga de toda la navegación. Los billetes de tren no están incluidos en el precio del tour, pero tu guía te ayudará a comprarlos.",
      },
      {
        question: "¿Vale la pena hacer una excursión con guía en vez de ir por mi cuenta?",
        answer: 'Aunque ciertamente puedes visitar estos destinos por tu cuenta, un guía aporta tres beneficios clave: (1) navegación eficiente de sistemas de transporte complejos, (2) contexto cultural e histórico profundo en cada sitio, y (3) flexibilidad para ajustar el itinerario según el clima, las multitudes y tu nivel de energía. La mayoría de los viajeros nos dicen que el guía transformó su experiencia de "visitar lugares" a "entender Japón."',
      },
      {
        question: "¿Puedo combinar una excursión con un tour por Tokio?",
        answer: "¡Sí! Muchos huéspedes reservan un tour a pie por Tokio un día y una excursión otro. Ofrecemos paquetes de varios días. Contáctanos para más detalles.",
      },
    ],
  },
  {
    id: "informacion-practica",
    title: "Información práctica",
    items: [
      {
        question: "¿Dónde nos encontramos?",
        answer: "Tu guía puede recogerte en el vestíbulo de tu hotel, en una estación de tren cercana o en cualquier ubicación conveniente del centro de Tokio. Confirmaremos el punto de encuentro al reservar.",
      },
      {
        question: "¿Qué debo llevar puesto / traer?",
        answer: "Zapatos cómodos para caminar son esenciales. Recomendamos vestirse por capas (el clima de Tokio cambia rápidamente), una botella de agua y protección solar en verano. Tu guía te aconsejará sobre cualquier necesidad específica para el tour elegido.",
      },
      {
        question: "¿Debo dejar propina?",
        answer: "La propina no es costumbre en Japón y no se espera. Si disfrutaste del tour, ¡una reseña amable siempre se agradece!",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((cat) => cat.items);

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Preguntas frecuentes" }];

const EsFaq = () => {
  return (
    <Layout>
      <SEO
        title="Preguntas Frecuentes sobre Tours en Tokio en Español | Tanuki Tabi Travel"
        description="Respuestas a las preguntas más frecuentes sobre los tours privados en Tokio con Tanuki Tabi Travel: reservas, precios, cancelaciones y qué esperar del tour."
        canonicalPath="/es/faq"
        hreflang={[
          { lang: "en", path: "/faq" },
          { lang: "es", path: "/es/faq" },
          { lang: "x-default", path: "/faq" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Preguntas"
          title="Preguntas frecuentes"
          sub={
            <>
              Encuentra respuestas a las preguntas más comunes sobre nuestros tours. ¿No encuentras lo que buscas?{" "}
              <Link to="/es/contact" className="jh-gold-link">
                Contáctanos directamente
              </Link>
              .
            </>
          }
        />
        <AnchorNav
          label="Categorías de preguntas"
          items={faqCategories.map((cat) => ({ id: cat.id, label: cat.title, count: cat.items.length }))}
        />

        <div className="jh-container jh-policy-cats">
          {faqCategories.map((category) => (
            <section key={category.id} id={category.id} className="jh-policy-cat jh-anchor-target">
              <div>
                <h2 className="jh-h2">{category.title}</h2>
              </div>
              <FaqAccordion
                items={category.items.map((faq) => ({
                  question: faq.question,
                  answer: (
                    <div className="jh-policy-answer">
                      <p>{faq.answer}</p>
                      {faq.link && (
                        <p>
                          <Link to={faq.link.to}>{faq.link.text}</Link>
                        </p>
                      )}
                    </div>
                  ),
                }))}
              />
            </section>
          ))}
        </div>

        <CtaBand
          heading="¿Te quedan dudas?"
          text="Cuéntanos tu viaje y Manabu buscará personalmente el guía adecuado para ti. Solemos responder en menos de 24 horas."
          ctaLabel="Enviar una consulta"
          to="/es/contact"
          imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
        />

        {/* FAQPage Schema: construido con los mismos datos que las preguntas visibles */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": allFaqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            }),
          }}
        />
      </JhPage>
    </Layout>
  );
};

export default EsFaq;
