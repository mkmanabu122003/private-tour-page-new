import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

const faqs = [
  {
    q: "¿Cuándo son los torneos de sumo en Tokio en 2027?",
    a: "Tokio recibe tres de los seis grandes torneos del año, todos en el Ryogoku Kokugikan: del 10 al 24 de enero, del 9 al 23 de mayo y del 12 al 26 de septiembre de 2027. Los otros tres son en Osaka (14 al 28 de marzo), Nagoya (11 al 25 de julio) y Fukuoka (14 al 28 de noviembre). Las fechas vienen del calendario oficial de la Asociación Japonesa de Sumo.",
  },
  {
    q: "¿Todavía se pueden conseguir boletos para enero de 2027?",
    a: "Cuando revisé la página de boletos de la Asociación Japonesa de Sumo el 14 de diciembre de 2026, decía que los boletos del torneo de enero estaban agotados. La asociación tiene un servicio oficial de reventa a precio original en su sitio de boletos, donde se publican los boletos que otras personas no van a usar y se venden por orden de llegada, hasta tres días antes para los boletos con código QR. Las condiciones de la asociación prohíben revender boletos, así que conviene quedarse con el sitio oficial.",
  },
  {
    q: "¿Cuánto cuestan los boletos de sumo en Tokio?",
    a: "Para el torneo de enero de 2027, el asiento regular más barato es una silla de la última fila del segundo piso, a 3,000 yenes para adultos cualquier día. Las demás sillas del segundo piso van de 5,000 a 13,000 yenes según la fila y el día. Los palcos (masu-seki) se venden completos, por ejemplo de 38,000 a 46,000 yenes un palco C para cuatro personas. Los precios incluyen impuestos, subieron a partir de este torneo y se cobra aparte una comisión. Toda persona de 4 años o más necesita boleto.",
  },
  {
    q: "¿A qué hora conviene llegar?",
    a: "La mayoría de los días del torneo de enero de 2027 las puertas abren a las 8:45, pero los combates que casi todo el mundo quiere ver empiezan al final de la tarde. En el horario oficial del torneo de noviembre de 2026, la ceremonia de entrada al ring de la primera división fue hacia las 15:40, sus combates empezaron hacia las 16:05 y la ceremonia del arco que cierra el día fue hacia las 17:55. Llegar hacia las 14:00 te deja ver la segunda división y todo el ambiente previo.",
  },
  {
    q: "¿Se puede visitar el Museo del Sumo sin boleto del torneo?",
    a: "Sí, fuera de los torneos. El Museo del Sumo, dentro del Kokugikan, es gratuito y abre de 10:00 a 16:30 (última entrada 16:00) entre semana; cierra los fines de semana, los feriados nacionales (con algunas excepciones) y en Año Nuevo, así que revisa su calendario antes de ir. Durante un torneo en Tokio abre de 12:30 a 16:00 y necesitas boleto del torneo.",
  },
];

const EsSumoTokio = () => {
  return (
    <Layout>
      <SEO
        title="Sumo en Tokio 2027: Fechas, Boletos y Consejos"
        description="Los torneos de sumo de Tokio en 2027 son en enero, mayo y septiembre. Fechas oficiales, precios de enero, horario del día y cómo llegar a Ryogoku."
        canonicalPath="/es/blog/sumo-tokio"
        hreflang={[
          { lang: "en", path: "/blog/sumo-in-tokyo" },
          { lang: "es", path: "/es/blog/sumo-tokio" },
          { lang: "x-default", path: "/blog/sumo-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Sumo en Tokio 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/night-asakusa-lanterns.jpg"
          imageAlt="Faroles de papel encendidos de noche en Asakusa, en el lado este y antiguo de Tokio"
          eyebrow="Planifica tu Viaje · Sumo"
          title="Sumo en Tokio 2027: Fechas de los Torneos, Boletos y un Día en Ryogoku"
          subtitle="Cuándo llegan los grandes torneos a Tokio, cómo funcionan los boletos, cuánto cuestan y cómo transcurre un día en el Kokugikan, según las fuentes oficiales."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Fechas 2027", href: "#section-01-fechas" },
                { num: "02", label: "Boletos", href: "#section-02-boletos" },
                { num: "03", label: "Asientos y precios", href: "#section-03-precios" },
                { num: "04", label: "Un día de torneo", href: "#section-04-dia" },
                { num: "05", label: "Ryogoku", href: "#section-05-ryogoku" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Los torneos de sumo de Tokio en 2027 son del 10 al 24 de enero, del 9 al 23 de mayo y del 12 al 26 de septiembre, todos en el Ryogoku Kokugikan.</h2>
                  <p>
                    <span className="hl-gold">Enero de 2027 ya estaba agotado cuando lo revisé el 14 de diciembre de 2026. Si tu viaje cae en mayo o septiembre, anota el día en que salen a la venta los boletos: el 10 de abril para mayo y el 7 de agosto para septiembre.</span>
                  </p>
                  <p>
                    Todas las fechas, precios y horarios de esta guía vienen del sitio oficial de la Asociación Japonesa de Sumo. Indico cuándo un dato es de un torneo anterior.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Un gran torneo de sumo (<em>honbasho</em>, 本場所) es una de las pocas ocasiones en Tokio de ver una tradición de siglos convertida en un deporte vivo y competitivo. Cada torneo dura 15 días, en las divisiones superiores cada luchador pelea una vez al día, y el recinto se llena al final de la tarde para los combates de los rangos más altos.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  El reto es el calendario. Solo hay seis torneos al año, tres de ellos en Tokio, y los días más populares se agotan. Esta guía reúne las fechas de 2027, cómo comprar boletos en inglés, cuánto cuestan los asientos y cómo organizar el día.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Fechas 2027</span></div>
                <h2 id="section-01-fechas" className="scroll-mt-20">
                  Fechas de los Grandes Torneos de Sumo en 2027
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Torneo</th>
                        <th>Fechas</th>
                        <th>Venta de boletos</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Enero · Tokio</td><td className="bar-cell win">10 – 24 ene</td><td>5 dic 2026</td></tr>
                      <tr><td className="scenario">Marzo · Osaka</td><td>14 – 28 mar</td><td>6 feb</td></tr>
                      <tr><td className="scenario">Mayo · Tokio</td><td className="bar-cell win">9 – 23 may</td><td>10 abr</td></tr>
                      <tr><td className="scenario">Julio · Nagoya</td><td>11 – 25 jul</td><td>15 may</td></tr>
                      <tr><td className="scenario">Septiembre · Tokio</td><td className="bar-cell win">12 – 26 sep</td><td>7 ago</td></tr>
                      <tr><td className="scenario">Noviembre · Fukuoka</td><td>14 – 28 nov</td><td>18 sep</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Fuente: calendario de torneos 2027 de la Asociación Japonesa de Sumo, consultado el 14 de diciembre de 2026. Los tres torneos de Tokio se celebran en el <strong className="text-foreground">Ryogoku Kokugikan</strong> (両国国技館), el estadio nacional de sumo. Todos los torneos de 2027 empiezan y terminan en domingo.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Boletos</span></div>
                <h2 id="section-02-boletos" className="scroll-mt-20">
                  Cómo Conseguir Boletos
                </h2>
                <h3>Cómpralos en el sitio oficial, en inglés</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Asociación Japonesa de Sumo vende los boletos en su sitio oficial, <strong className="text-foreground">Ticket Oosumo</strong>, que tiene versión en inglés. Eliges la fecha y el tipo de asiento y pagas en línea. La venta de los torneos de Tokio abre entre cuatro y cinco semanas antes, en las fechas de la tabla de arriba, así que pon ese día en tu calendario si quieres una fecha concreta.
                </p>
                <h3>Si el día que quieres está agotado</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Para enero de 2027, la página de boletos de la asociación decía "入場券は完売しました" (los boletos están agotados) cuando la revisé el 14 de diciembre de 2026. Su respuesta para los días agotados es un <strong className="text-foreground">servicio oficial de reventa a precio original</strong> en el mismo sitio de boletos: quienes no pueden ir publican sus boletos al precio que pagaron, y los compradores los toman por orden de llegada.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Cuándo:</strong> La reventa empieza el lunes siguiente a la apertura de la venta general. Los boletos con código QR se pueden intercambiar hasta las 23:59 de tres días antes, y los que aún no se han emitido, hasta las 23:59 del día anterior</li>
                  <li><strong>Precio:</strong> El precio original más las comisiones que pagó el comprador inicial</li>
                  <li><strong>Idioma:</strong> La guía de reventa que leí está en japonés y no dice si el servicio está preparado para compradores del extranjero, así que date tiempo si lo intentas</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Las condiciones de admisión de la asociación prohíben revender boletos, así que yo me quedaría con el sitio oficial y su servicio de reventa, y no usaría otros sitios de reventa.
                </p>

                <InlineCTAEs
                  message="¿Ya tienes boletos de sumo y quieres pasar la mañana en el Tokio antiguo antes de los combates de la tarde?"
                  linkText="Pregunta por un tour en Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Asientos y precios</span></div>
                <h2 id="section-03-precios" className="scroll-mt-20">
                  Asientos y Precios en el Kokugikan
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La asociación subió sus precios a partir del torneo de enero de 2027. Estos son los precios de enero de 2027 según su lista oficial, con impuestos incluidos y una comisión aparte. Cada tipo de asiento tiene tres precios: entre semana, fines de semana y feriados (el 11 de enero de 2027 es feriado), y los dos últimos días (el día 14 y el día final).
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Asiento</th>
                        <th>Entre semana</th>
                        <th>Fin de semana/feriado</th>
                        <th>Días 14–15</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Silla D (última fila, adulto)</td><td className="bar-cell win">¥3,000</td><td>¥3,000</td><td>¥3,000</td></tr>
                      <tr><td className="scenario">Silla C</td><td>¥5,000</td><td>¥6,000</td><td>¥7,000</td></tr>
                      <tr><td className="scenario">Silla B</td><td>¥6,000</td><td>¥7,000</td><td>¥8,000</td></tr>
                      <tr><td className="scenario">Silla S (primeras filas)</td><td>¥11,000</td><td>¥12,000</td><td>¥13,000</td></tr>
                      <tr><td className="scenario">Palco C para 4 (masu)</td><td>¥38,000</td><td>¥42,000</td><td>¥46,000</td></tr>
                      <tr><td className="scenario">Palco B para 4 (masu)</td><td>¥44,000</td><td>¥50,000</td><td>¥56,000</td></tr>
                      <tr><td className="scenario">Junto al ring (tamari)</td><td>¥25,000</td><td>¥27,500</td><td>¥30,000</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Fuente: Asociación Japonesa de Sumo, lista de precios de enero de 2027, consultada el 14 de diciembre de 2026. La lista tiene más tipos de asiento que esta tabla, entre ellos palcos para una persona y palcos A y S.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Sillas</strong> (イス席): están en el segundo piso. Son la opción más cómoda si te cuesta pasar horas sentado en el suelo</li>
                  <li><strong>Palcos</strong> (<em>masu-seki</em>, 枡席): pequeños espacios delimitados en el primer piso donde te sientas en el suelo. Se venden completos, para entre una y seis personas según el palco</li>
                  <li><strong>Asientos junto al ring</strong> (<em>tamari-seki</em>, 溜席): los asientos en el suelo más cercanos al ring, para una persona de 16 años o más</li>
                  <li><strong>Niños:</strong> Toda persona de 4 años o más necesita boleto. Las sillas D de la última fila tienen precio infantil para niños de 4 a 15 años (500 yenes entre semana y 1,000 yenes los fines de semana y feriados en enero de 2027)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Estos precios son de enero de 2027. Las listas de mayo y septiembre pueden cambiar, así que revisa la página de precios de tu torneo. Si viajas con tus padres o abuelos, las sillas son más amables con las rodillas y la espalda; en mi{" "}
                  <Link to="/es/blog/tokio-con-padres-mayores" className="text-accent hover:underline">guía de Tokio con padres mayores</Link>
                  {" "}hablo más de cómo dosificar el día.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Un día de torneo</span></div>
                <h2 id="section-04-dia" className="scroll-mt-20">
                  Cómo Transcurre un Día de Torneo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Hay combates todo el día: empiezan por las divisiones más bajas en la mañana y van subiendo hasta la primera división, <em>makuuchi</em> (幕内), al final de la tarde. Tu boleto vale para todo el día, así que no hace falta llegar a la hora de apertura.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Apertura de puertas (enero de 2027):</strong> 8:45 del día 1 al día 12, 10:30 los días 13 y 14, y 10:00 el día final</li>
                  <li><strong>Ceremonia de entrada al ring de la segunda división (<em>juryo</em>):</strong> hacia las 14:15</li>
                  <li><strong>Ceremonia de entrada al ring de la primera división:</strong> hacia las 15:40, seguida de la de los <em>yokozuna</em> (grandes campeones) hacia las 15:55</li>
                  <li><strong>Combates de la primera división:</strong> desde las 16:05 aproximadamente. Los rangos <em>sanyaku</em>, de <em>komusubi</em> a <em>ozeki</em>, salen después de las 17:00</li>
                  <li><strong>Ceremonia del arco (<em>yumitori-shiki</em>):</strong> hacia las 17:55, después del último combate</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Los horarios de la tarde son del horario oficial de la asociación para el torneo de noviembre de 2026 en Fukuoka, así que tómalos como referencia y no como horas exactas para Tokio. La asociación aclara que los horarios son aproximados, que el primer día empieza un poco antes y que la lista de combates del día se publica en su sitio antes de las 8:00.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si estuviera planeando una primera visita, llegaría hacia las 14:00. Así tienes tiempo de encontrar tu asiento, ver la segunda división y acomodarte antes de las ceremonias de entrada al ring, que son la parte más vistosa del día.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Ryogoku</span></div>
                <h2 id="section-05-ryogoku" className="scroll-mt-20">
                  Cómo Llegar a Ryogoku y Qué Más Hay Cerca
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Tren:</strong> Unos 2 minutos a pie desde la salida oeste de la estación Ryogoku de la línea JR Sobu, o unos 5 minutos desde la estación Ryogoku de la línea Toei Oedo</li>
                  <li><strong>Auto:</strong> El Kokugikan no tiene estacionamiento, y la asociación pide llegar en transporte público</li>
                  <li><strong>Dirección:</strong> 1-3-28 Yokoami, Sumida, Tokio</li>
                </ul>
                <h3>El Museo del Sumo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">Museo del Sumo</strong> (相撲博物館) está en el primer piso del Kokugikan. La entrada es gratuita. Fuera de los torneos abre de 10:00 a 16:30 (última entrada 16:00) y cierra los fines de semana, los feriados nacionales y en las fiestas de fin de año y Año Nuevo. Durante un torneo en Tokio abre de 12:30 a 16:00 y necesitas boleto del torneo. Las exposiciones cambian, así que revisa su calendario antes de ir.
                </p>
                <h3>Combínalo con el Tokio antiguo</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ryogoku y Asakusa están a orillas del río Sumida, en el lado este y antiguo de Tokio, el <em>shitamachi</em>. Como los combates principales empiezan por la tarde, una mañana en Asakusa encaja muy bien antes de ir al Kokugikan. Mi{" "}
                  <Link to="/es/blog/shitamachi-tokio" className="text-accent hover:underline">guía del shitamachi de Tokio</Link>
                  {" "}cubre los barrios de alrededor, y mi{" "}
                  <Link to="/es/blog/setsubun-tokio" className="text-accent hover:underline">guía del Setsubun</Link>
                  {" "}menciona una ceremonia de febrero en un templo en la que participaron luchadores de sumo en 2026, por si tu viaje no coincide con un torneo.
                </p>

                <InlineCTAEs
                  message="¿Visitas Tokio durante un torneo y quieres un día organizado alrededor del sumo?"
                  linkText="Pregunta por un tour a medida →"
                  href={getTourContactHref("es", "custom")}
                />

                {/* Sección 06 */}
                <div className="section-eyebrow"><span>Sección 06 · Preguntas Frecuentes</span></div>
                <h2 id="section-06-faq" className="scroll-mt-20">
                  Preguntas Frecuentes
                </h2>
                <div className="faq-block space-y-8">
                  {faqs.map((f) => (
                    <div key={f.q}>
                      <h3>{f.q}</h3>
                      <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Tokio 2027", value: "Ene · May · Sep" },
                  { label: "Sede", value: "Ryogoku Kokugikan" },
                  { label: "Asiento más barato", value: "¥3,000 (ene 2027)" },
                  { label: "Llega hacia", value: "Las 14:00" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Sumo en Tokio 2027: Fechas de los Torneos, Boletos y un Día en Ryogoku",
          datePublished: "2026-12-15",
          dateModified: "2026-12-15",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/sumo-tokio" },
        })}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.q,
            acceptedAnswer: { "@type": "Answer", text: f.a },
          })),
        })}} />
      </div>
    </Layout>
  );
};

export default EsSumoTokio;
