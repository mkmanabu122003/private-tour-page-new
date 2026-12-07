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
      description="Cómo usa Tanuki Tabi Travel los enlaces de afiliado a sitios de reservas externos, cómo elegimos qué recomendar y cómo distinguirlos de nuestros tours privados."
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
        sub="Algunos enlaces de este sitio nos generan una comisión. Les explicamos exactamente cómo funciona."
      />

      <section className="jh-sec">
        <div className="jh-container">
          <div className="jh-prose jh-policy-prose">
            <h2>Qué es un enlace de afiliado</h2>
            <p>
              Algunos de nuestros artículos y nuestra página de logística del viaje enlazan a
              tours, entradas, pases de transporte, alquileres y otros servicios en sitios de
              reservas externos. Si hacen clic en uno de esos enlaces y reservan, el sitio de
              reservas nos paga una pequeña comisión. <strong>Ustedes pagan el mismo precio</strong>{" "}
              que si entraran directamente en ese sitio.
            </p>

            <h2>Cómo reconocerlos</h2>
            <ul>
              <li>Las páginas con enlaces de afiliado lo indican al principio.</li>
              <li>
                Los enlaces de afiliado llevan a un sitio de reservas externo. Algunos van
                directamente y otros pasan antes por una dirección corta
                tanuki-tabi-travel.com/go/.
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
              conocer Japón para muchos viajeros, pero no para todos. Un plan de datos, un pase de
              tren, una entrada o una experiencia corta suelen ser cosas que conviene reservar por
              cuenta propia. En esos casos les indicamos un sitio de reservas donde pueden
              comparar opciones, opiniones y condiciones de cancelación.
            </p>
            <p>
              Una comisión nunca decide lo que escribimos. No aceptamos pagos por reseñas y ningún
              sitio de reservas interviene en nuestro contenido.
            </p>

            <h2>Reservas hechas en otros sitios</h2>
            <p>
              Una reserva hecha a través de un enlace de afiliado es un contrato entre ustedes, el
              sitio de reservas y el proveedor del servicio. Los precios, la disponibilidad, los
              reembolsos y la atención al cliente los gestiona el sitio de reservas según sus
              propias condiciones. Nuestra{" "}
              <Link to="/es/cancellation-policy">
                política de cancelación
              </Link>{" "}
              se aplica solo a los tours reservados con nosotros.
            </p>

            <h2>Preguntas</h2>
            <p>
              Si algo no queda claro,{" "}
              <Link to="/es/contact">
                escríbannos
              </Link>
              .
            </p>

            <p className="jh-updated">Última actualización: diciembre de 2026</p>
          </div>
        </div>
      </section>
      <CtaBand
        heading="¿Les quedan dudas?"
        text="Cuéntennos su viaje y Manabu buscará personalmente el guía adecuado para ustedes. Solemos responder en menos de 24 horas."
        ctaLabel="Enviar una consulta"
        to="/es/contact"
        imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
      />
    </JhPage>
  </Layout>
);

export default EsAffiliateDisclosure;
