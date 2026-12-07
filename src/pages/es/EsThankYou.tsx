import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { Arrow } from "@/components/jh/Arrow";
import "@/styles/jh-contact.css";

// Solo con lo que la página ya dice (respuesta en 24 horas, sin reserva
// hasta completar ese intercambio).
const steps: [string, string][] = [
  ["Consulta recibida", "La solicitud ya nos llegó."],
  ["Respuesta en menos de 24 horas", "Un coordinador responde con disponibilidad y un plan sugerido."],
  ["Confirmación de la reserva", "La reserva no queda confirmada hasta completar ese intercambio."],
];

const EsThankYou = () => {
  return (
    <Layout>
      <SEO
        title="Recibimos su consulta | Tanuki Tabi Travel"
        description="Su consulta de tour privado en Tokio ya llegó. Un coordinador responderá en menos de 24 horas."
        canonicalPath="/es/thank-you"
      />
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <JhPage>
        <PageHero
          crumbs={[]}
          crumbsLabel="Ruta de navegación"
          eyebrow="Consulta recibida"
          title="Gracias. Ya llegó la solicitud."
          sub="Un coordinador responderá en menos de 24 horas con disponibilidad y un plan sugerido. La reserva no queda confirmada hasta ese intercambio."
        />

        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-contact-narrow">
              <div>
                <p className="jh-text">
                  Mientras tanto, la guía sobre qué esperar de un tour privado responde las
                  preguntas prácticas más comunes: punto de encuentro, ritmo, comida y planes si llueve.
                </p>
                <div className="jh-contact-actions">
                  <Link to="/es/blog/que-esperar-tour-privado-tokio" className="jh-pill jh-pill--dark">
                    Qué esperar el día del tour
                    <Arrow />
                  </Link>
                  <Link to="/es/tours" className="jh-gold-link">
                    Ver todos los tours
                  </Link>
                </div>
              </div>

              <div>
                <span className="jh-eyebrow">Próximos pasos</span>
                <h2 className="jh-h2">Qué pasa después</h2>
                <ol className="jh-steps">
                  {steps.map(([title, desc]) => (
                    <li key={title}>
                      <div>
                        <b>{title}</b>
                        <span>{desc}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="jh-text jh-muted">
                Si hace falta escribir antes:{" "}
                <a href="mailto:info@tanuki-tabi-travel.com" className="jh-gold-link">
                  info@tanuki-tabi-travel.com
                </a>
                {" · "}
                <Link to="/es/faq" className="jh-gold-link">
                  Preguntas frecuentes
                </Link>
              </p>
            </div>
          </div>
        </section>
      </JhPage>
    </Layout>
  );
};

export default EsThankYou;
