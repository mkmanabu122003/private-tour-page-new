import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Política de afiliados" }];

const EsAffiliateDisclosure = () => (
  <Layout>
    <SEO
      title="Política de Afiliados | Tanuki Tabi Travel"
      description="Cómo usa Tanuki Tabi Travel los enlaces de afiliado a GetYourGuide, cómo elegimos qué recomendar y cómo distinguirlos de nuestros tours privados."
      canonicalPath="/es/affiliate-disclosure"
      hreflang={[
        { lang: "en", path: "/affiliate-disclosure" },
        { lang: "es", path: "/es/affiliate-disclosure" },
        { lang: "x-default", path: "/affiliate-disclosure" },
      ]}
      breadcrumbs={crumbs}
    />

    <JhPage>
      <PageHero
        crumbs={crumbs}
        eyebrow="Política"
        title="Política de afiliados"
        sub="Algunos enlaces de este sitio nos generan una comisión. Te explicamos exactamente cómo funciona."
      />

      <section className="jh-sec">
        <div className="jh-container">
          <div className="jh-prose jh-policy-prose">
            <h2>Qué es un enlace de afiliado</h2>
            <p>
              Algunos de nuestros artículos enlazan a tours, entradas y experiencias en GetYourGuide.
              Si haces clic en uno de esos enlaces y reservas, GetYourGuide nos paga una pequeña
              comisión. <strong>Tú pagas el mismo precio</strong> que si
              entraras directamente en GetYourGuide.
            </p>

            <h2>Cómo reconocerlos</h2>
            <ul>
              <li>Los artículos con enlaces de afiliado lo indican al principio de la página.</li>
              <li>
                Los enlaces de afiliado son enlaces de texto normales dentro del artículo. Siempre
                llevan a GetYourGuide y se abren en una pestaña nueva.
              </li>
              <li>
                Los enlaces a nuestros tours privados y a nuestro formulario de contacto no son
                enlaces de afiliado. Esos tours los organiza Tanuki Tabi Travel y se reservan
                directamente con nosotros.
              </li>
            </ul>

            <h2>Cómo decidimos qué recomendar</h2>
            <p>
              Organizamos tours privados con guías con licencia y creemos que es la mejor forma de
              conocer Japón para muchos viajeros, pero no para todos. Para un presupuesto ajustado,
              un viaje en solitario o una sola atracción, un tour en grupo, una entrada o una
              experiencia corta suelen ser mejor opción. En esos casos te enviamos a GetYourGuide,
              donde puedes comparar opciones, opiniones y condiciones de cancelación por tu cuenta.
            </p>
            <p>
              Una comisión nunca decide lo que escribimos. No aceptamos pagos por reseñas y
              GetYourGuide no interviene en nuestro contenido.
            </p>

            <h2>Reservas hechas en GetYourGuide</h2>
            <p>
              Una reserva hecha a través de un enlace de afiliado es un contrato entre tú,
              GetYourGuide y el proveedor del tour. Los precios, la disponibilidad, los reembolsos
              y la atención al cliente los gestiona GetYourGuide según sus propias condiciones.
              Nuestra{" "}
              <Link to="/es/cancellation-policy">
                política de cancelación
              </Link>{" "}
              se aplica solo a los tours reservados con nosotros.
            </p>

            <h2>Preguntas</h2>
            <p>
              Si algo no queda claro,{" "}
              <Link to="/es/contact">
                escríbenos
              </Link>
              .
            </p>

            <p className="jh-updated">Última actualización: diciembre de 2026</p>
          </div>
        </div>
      </section>
      <CtaBand
        heading="¿Te quedan dudas?"
        text="Cuéntanos tu viaje y Manabu buscará personalmente el guía adecuado para ti. Solemos responder en menos de 24 horas."
        ctaLabel="Enviar una consulta"
        to="/es/contact"
        imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
      />
    </JhPage>
  </Layout>
);

export default EsAffiliateDisclosure;
