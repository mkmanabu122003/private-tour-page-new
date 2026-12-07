// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { trackContactPageView } from "@/lib/ga4";
import guidePortrait from "@/assets/About_page_Manabu_team_photo.webp";
import "@/styles/jh-contact.css";

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Contacto" }];

// Mismos cuatro pasos que la sección de proceso de la página de inicio (JuiceHome.tsx).
const steps: [string, string][] = [
  ["Consulta", "Cuéntanos tus fechas, la zona y tus intereses."],
  ["Asignación", "Manabu revisa tu solicitud y elige al guía más adecuado para tu viaje."],
  ["Presupuesto y pago", "Recibes un presupuesto en 24 horas. La reserva se confirma con el pago completo por PayPal o Wise."],
  ["Día del tour", "Tu guía te espera en el punto acordado. Solo tienes que disfrutar."],
];

const EsContact = () => {
  const [searchParams] = useSearchParams();
  const initialTour = searchParams.get("tour") || "";

  useEffect(() => {
    trackContactPageView();
  }, []);

  return (
    <Layout>
      <SEO
        title="Reserva tu Tour Privado en Tokio | Tanuki Tabi Travel"
        description="Reserva tu tour privado en Tokio con Manabu, guía japonés nativo con licencia oficial. Respuesta en menos de 24 horas."
        canonicalPath="/es/contact"
        hreflang={[
          { lang: "en", path: "/contact" },
          { lang: "es", path: "/es/contact" },
          { lang: "x-default", path: "/contact" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          crumbsLabel="Ruta de navegación"
          eyebrow="Contacto"
          title="Reserva tu tour o contáctanos"
          sub="¿Listo para explorar Tokio? Completa el formulario y te responderé en menos de 24 horas para confirmar tu reserva o responder tus preguntas."
        />

        <section id="inquiry-form" className="jh-sec scroll-mt-24">
          <div className="jh-container jh-contact-grid">
            <div>
              <div className="jh-contact-note">
                <div className="jh-contact-note__img">
                  <img
                    src={guidePortrait}
                    alt="Manabu, tu guía turístico con licencia en Tokio"
                    loading="lazy"
                    width={56}
                    height={56}
                  />
                </div>
                <p>
                  "Leo personalmente cada mensaje y respondo en menos de 24 horas." — <b>Manabu</b>
                </p>
              </div>
              <InquiryForm lang="es" initialTour={initialTour} />
            </div>

            <aside className="jh-contact-aside">
              <div>
                <span className="jh-eyebrow">Cómo funciona</span>
                <h2 className="jh-h3">Qué pasa después</h2>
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

              <div>
                <span className="jh-eyebrow">Contacto</span>
                <h2 className="jh-h3">Información de contacto</h2>
                <dl className="jh-facts-list">
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href="mailto:info@tanuki-tabi-travel.com" className="jh-gold-link">
                        info@tanuki-tabi-travel.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Ubicación</dt>
                    <dd>Tokio, Japón</dd>
                  </div>
                </dl>
              </div>

              <div>
                <span className="jh-eyebrow">Para tener en cuenta</span>
                <h2 className="jh-h3">Información rápida</h2>
                <ul className="jh-list jh-list--muted">
                  <li>Respuesta en menos de 24 horas</li>
                  <li>Reserva con al menos 48 horas de antelación</li>
                  <li>Tours personalizados disponibles</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </JhPage>
    </Layout>
  );
};

export default EsContact;
