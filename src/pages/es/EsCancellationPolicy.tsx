import type { ReactNode } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";
import { depositRefundLine, paymentLine } from "@/data/bookingRules";

interface PolicySection {
  title: string;
  content: ReactNode;
}

const EMAIL = "info@tanuki-tabi-travel.com";
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Política de cancelación" }];

const glance = [
  { when: "7+ días", term: "Reembolso total" },
  { when: "3–6 días", term: "Reembolso 50%" },
  { when: "<72 horas", term: "Sin reembolso" },
  { when: "No presentarse", term: "Sin reembolso" },
];

const sections: PolicySection[] = [
  {
    title: "Cancelación por tu parte",
    content: (
      <>
        <p>Los planes de viaje cambian, y lo entendemos. Así funcionan las cancelaciones.</p>
        <div className="jh-policy-table">
          <table className="jh-compare">
            <thead>
              <tr>
                <th scope="col">Cuándo cancelas</th>
                <th scope="col">Reembolso</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>7 o más días antes del tour</td>
                <td>Reembolso completo</td>
              </tr>
              <tr>
                <td>De 3 a 6 días antes del tour</td>
                <td>Reembolso del 50%</td>
              </tr>
              <tr>
                <td>Menos de 72 horas antes del tour</td>
                <td>Sin reembolso</td>
              </tr>
              <tr>
                <td>No presentarse (sin contacto)</td>
                <td>Sin reembolso</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="jh-policy-small">
          Todos los horarios se basan en la hora estándar de Japón (JST / UTC+9). Para cancelar, envíanos un
          correo a {mail}.
        </p>
        <p>{depositRefundLine("es")}</p>
      </>
    ),
  },
  {
    title: "Cancelación por nuestra parte (guía)",
    content: (
      <>
        <p>
          Si necesitamos cancelar tu tour, siempre recibirás un reembolso completo o la opción de reprogramar. Tú
          decides.
        </p>
        <p>Situaciones en las que podríamos cancelar:</p>
        <ul className="jh-list">
          <li>
            <strong>Clima severo:</strong> La Agencia Meteorológica de Japón emite una alerta (tifón, lluvia
            intensa, inundaciones, etc.)
          </li>
          <li>
            <strong>Desastres naturales:</strong> Terremotos, actividad volcánica u otros eventos donde no se puede
            garantizar la seguridad
          </li>
          <li>
            <strong>Interrupción importante del transporte público:</strong> Si el transporte principal de la ruta
            del tour se suspende, podemos proponer una ruta alternativa o cancelar
          </li>
          <li>
            <strong>Enfermedad o lesión del guía:</strong> Si el guía no puede realizar el tour de forma segura
          </li>
          <li>
            <strong>Emergencia personal:</strong> Emergencias familiares u otras circunstancias personales
            inevitables
          </li>
        </ul>
        <p>
          Te contactaremos lo antes posible por correo electrónico. Si eliges reprogramar, priorizaremos encontrar
          una fecha alternativa durante tu estancia.
        </p>
      </>
    ),
  },
  {
    title: "Circunstancias excepcionales",
    content: (
      <>
        <p>
          A veces surgen imprevistos que no puedes controlar. En estos casos, el plazo estándar de cancelación no
          se aplica:
        </p>
        <ul className="jh-list">
          <li>
            <strong>Enfermedad o lesión:</strong> Tú o alguien de tu grupo se enferma o sufre una lesión
          </li>
          <li>
            <strong>Retrasos o cancelaciones de vuelos:</strong> Tu vuelo tiene un retraso significativo o es
            cancelado
          </li>
          <li>
            <strong>Problemas de entrada:</strong> Problemas de pasaporte o visa que impiden la entrada a Japón
          </li>
          <li>
            <strong>Emergencia familiar:</strong> Enfermedad grave o fallecimiento de un familiar cercano
          </li>
          <li>
            <strong>Alertas de viaje:</strong> Se elevan las advertencias oficiales del gobierno para tu destino
          </li>
        </ul>
        <p>
          En estos casos, recibirás un reembolso completo o reprogramación. Podemos solicitar documentación (por
          ejemplo, un aviso de tu aerolínea), pero no siempre es necesario. En caso de duda, decidimos a tu favor.
        </p>
      </>
    ),
  },
  {
    title: "Reprogramación",
    content: (
      <>
        <p>
          ¿Necesitas otra fecha? Podemos reprogramar tu tour durante tu estancia, sujeto a disponibilidad.
        </p>
        <ul className="jh-list">
          <li>La primera reprogramación es gratuita</li>
          <li>
            Para solicitudes de reprogramación posteriores, haremos lo posible para acomodarte, pero no podemos
            garantizar disponibilidad
          </li>
          <li>Para reprogramar, envíanos un correo a {mail}</li>
        </ul>
      </>
    ),
  },
  {
    title: "Llegada tardía y no presentarse",
    content: (
      <>
        <div className="jh-policy-table">
          <table className="jh-compare">
            <thead>
              <tr>
                <th scope="col">Situación</th>
                <th scope="col">Qué ocurre</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Hasta 15 minutos de retraso</td>
                <td>Tu guía te esperará. El tiempo del tour se ajustará en consecuencia.</td>
              </tr>
              <tr>
                <td>Más de 15 minutos de retraso (sin contacto)</td>
                <td>Se considera como no presentarse. Sin reembolso.</td>
              </tr>
              <tr>
                <td>Salida anticipada</td>
                <td>Si decides terminar el tour antes, el tiempo restante no se reembolsa.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="jh-policy-small">¿Llegas tarde? Envía un mensaje a tu guía. Lo solucionamos.</p>
      </>
    ),
  },
  {
    title: "Pago y reembolsos",
    content: (
      <ul className="jh-list">
        <li>{paymentLine("es")}</li>
        <li>Tu tour queda confirmado cuando recibimos el pago (factura de PayPal; no necesitas cuenta de PayPal)</li>
        <li>
          Los reembolsos se procesan al método de pago original en un plazo de 7 a 14 días hábiles
        </li>
        <li>
          Los montos de reembolso se determinan según el plazo de cancelación indicado anteriormente
        </li>
      </ul>
    ),
  },
  {
    title: "Cómo cancelar o reprogramar",
    content: (
      <>
        <p>Para cancelar o reprogramar tu tour, envíanos un correo a:</p>
        <p>{mail}</p>
        <p>Por favor incluye:</p>
        <ul className="jh-list">
          <li>Tu nombre y la fecha de la reserva</li>
          <li>Si deseas cancelar o reprogramar</li>
          <li>Si reprogramas, tu(s) fecha(s) alternativa(s) preferida(s)</li>
        </ul>
        <p className="jh-policy-small">
          Nos esforzamos por responder a todas las solicitudes de cancelación y reprogramación en un plazo de 24
          horas.
        </p>
      </>
    ),
  },
];

const EsCancellationPolicy = () => {
  return (
    <Layout>
      <SEO
        title="Política de Cancelación | Tanuki Tabi Travel - Tours Privados en Tokio"
        description="Política de cancelación flexible para tours privados en Tokio. Cancelación gratuita hasta 7 días antes del tour. Opciones de reprogramación disponibles."
        canonicalPath="/es/cancellation-policy"
        hreflang={[
          { lang: "en", path: "/cancellation-policy" },
          { lang: "es", path: "/es/cancellation-policy" },
          { lang: "x-default", path: "/cancellation-policy" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Política"
          title="Política de cancelación"
          sub="Los planes cambian, y lo entendemos. Así es como lo gestionamos."
        />

        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-sec__head jh-policy-head">
              <span className="jh-eyebrow">Plazos de reembolso</span>
              <h2 className="jh-h2">Resumen</h2>
            </div>
            <div className="jh-tiles jh-policy-tiles">
              {glance.map((tile) => (
                <div key={tile.when} className="jh-tile">
                  <p className="jh-tile__num">{tile.when}</p>
                  <p className="jh-policy-tile__term">{tile.term}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="jh-sec">
          <div className="jh-container">
            <span className="jh-eyebrow">La política completa</span>
            <div className="jh-faq jh-policy-full">
              {sections.map((section, index) => (
                <details key={section.title} open={index === 0}>
                  <summary>
                    <h2>{section.title}</h2>
                  </summary>
                  <div className="jh-faq__answer jh-policy-answer">{section.content}</div>
                </details>
              ))}
            </div>
            <div className="jh-policy-after">
              <p className="jh-updated">
                Esta política puede actualizarse periódicamente. La versión vigente al momento de tu reserva se
                aplica a tu tour. Última actualización: abril de 2026.
              </p>
              <Link to="/es/faq" className="jh-gold-link">
                Ver preguntas frecuentes
              </Link>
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
};

export default EsCancellationPolicy;
