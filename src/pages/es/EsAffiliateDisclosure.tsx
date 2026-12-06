import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";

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
    />

    <section className="pt-16 pb-12 bg-secondary/30">
      <div className="container-section">
        <div className="max-w-2xl">
          <p className="text-label text-accent mb-3">Política</p>
          <h1 className="heading-display text-foreground">Política de Afiliados</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Algunos enlaces de este sitio nos generan una comisión. Te explicamos exactamente cómo funciona.
          </p>
        </div>
      </div>
    </section>

    <section className="py-12">
      <div className="container-section">
        <div className="max-w-2xl space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Qué es un enlace de afiliado</h2>
            <p>
              Algunos de nuestros artículos enlazan a tours, entradas y experiencias en GetYourGuide.
              Si haces clic en uno de esos enlaces y reservas, GetYourGuide nos paga una pequeña
              comisión. <strong className="text-foreground">Tú pagas el mismo precio</strong> que si
              entraras directamente en GetYourGuide.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Cómo reconocerlos</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Los artículos con enlaces de afiliado lo indican al principio de la página.</li>
              <li>
                Los enlaces de afiliado aparecen en recuadros marcados como{" "}
                <strong className="text-foreground">"Enlaces de afiliado"</strong> y abren
                GetYourGuide en una pestaña nueva.
              </li>
              <li>
                Los enlaces a nuestros tours privados y a nuestro formulario de contacto no son
                enlaces de afiliado. Esos tours los organiza Tanuki Tabi Travel y se reservan
                directamente con nosotros.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Cómo decidimos qué recomendar</h2>
            <p>
              Organizamos tours privados con guías con licencia y creemos que es la mejor forma de
              conocer Japón para muchos viajeros, pero no para todos. Para un presupuesto ajustado,
              un viaje en solitario o una sola atracción, un tour en grupo, una entrada o una
              experiencia corta suelen ser mejor opción. En esos casos te enviamos a GetYourGuide,
              donde puedes comparar opciones, opiniones y condiciones de cancelación por tu cuenta.
            </p>
            <p className="mt-3">
              Una comisión nunca decide lo que escribimos. No aceptamos pagos por reseñas y
              GetYourGuide no interviene en nuestro contenido.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Reservas hechas en GetYourGuide</h2>
            <p>
              Una reserva hecha a través de un enlace de afiliado es un contrato entre tú,
              GetYourGuide y el proveedor del tour. Los precios, la disponibilidad, los reembolsos
              y la atención al cliente los gestiona GetYourGuide según sus propias condiciones.
              Nuestra{" "}
              <Link to="/es/cancellation-policy" className="text-accent hover:underline">
                política de cancelación
              </Link>{" "}
              se aplica solo a los tours reservados con nosotros.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Preguntas</h2>
            <p>
              Si algo no queda claro,{" "}
              <Link to="/es/contact" className="text-accent hover:underline">
                escríbenos
              </Link>
              .
            </p>
          </div>

          <p className="text-sm">Última actualización: diciembre de 2026</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default EsAffiliateDisclosure;
