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
    q: "¿Enero es buena época para visitar Tokio?",
    a: "Sí, si no te molesta el frío. Según los valores normales de la Agencia Meteorológica de Japón (1991–2020), enero en Tokio tiene una temperatura media de 5.4 °C, 59.7 mm de lluvia y 192.6 horas de sol, así que la mayoría de los días son secos y despejados. Además coinciden las tradiciones de Año Nuevo, el torneo de sumo de enero y las iluminaciones de invierno que siguen hasta febrero.",
  },
  {
    q: "¿Qué cierra en Tokio a principios de enero?",
    a: "Los tres primeros días de enero son la fiesta principal. Las oficinas públicas cierran del 29 de diciembre al 3 de enero y los bancos del 31 de diciembre al 3 de enero, y algunos museos y tiendas cierran parte de esos días. Los santuarios y templos, en cambio, están en su momento de más gente. A partir del lunes 4 de enero de 2027 la ciudad vuelve a su horario normal, aunque muchos museos cierran los lunes.",
  },
  {
    q: "¿Cuáles son los feriados de enero de 2027 en Japón?",
    a: "Son dos, según la Oficina del Gabinete de Japón: el Día de Año Nuevo, el viernes 1 de enero, y el Día de la Mayoría de Edad, el lunes 11 de enero. Este último hace que del 9 al 11 de enero sea un fin de semana largo.",
  },
  {
    q: "¿A qué hora oscurece en Tokio en enero?",
    a: "Temprano. El Observatorio Astronómico Nacional de Japón da para Tokio la puesta de sol a las 16:38 el 1 de enero de 2027, a las 16:51 el 15 de enero y a las 17:07 el 31 de enero. El amanecer es entre las 6:42 y las 6:51 todo el mes.",
  },
  {
    q: "¿Se puede ver sumo en Tokio en enero de 2027?",
    a: "El torneo de enero es del 10 al 24 de enero de 2027 en el Ryogoku Kokugikan. Cuando se revisó la página de boletos de la Asociación Japonesa de Sumo el 14 de diciembre de 2026, decía que los boletos de enero estaban agotados. La asociación tiene en su sitio de boletos un servicio oficial de reventa a precio original, donde a veces aparecen boletos que otras personas no van a usar.",
  },
];

const EsTokioEnEnero = () => {
  return (
    <Layout>
      <SEO
        title="Tokio en Enero 2027: Clima, Eventos y Qué Abre"
        description="Tokio en enero de 2027: clima promedio, horas de sol, feriados, cierres de Año Nuevo y fechas oficiales de eventos, con consejos de un guía con licencia."
        canonicalPath="/es/blog/tokio-en-enero"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-january" },
          { lang: "es", path: "/es/blog/tokio-en-enero" },
          { lang: "x-default", path: "/blog/tokyo-in-january" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Tokio en Enero 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/meiji-shrine-forest.webp"
          imageAlt="El camino del bosque que lleva al santuario Meiji Jingu, en Tokio"
          eyebrow="Planifica tu Viaje · Enero"
          title="Tokio en Enero 2027: Clima, Eventos y Qué Está Abierto"
          subtitle="Frío, seco y casi siempre soleado, con las tradiciones de Año Nuevo en la primera semana y sumo a mitad de mes. Esto es lo que puedes esperar y cómo organizaría yo los días."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Clima y luz", href: "#section-01-clima" },
                { num: "02", label: "Feriados y cierres", href: "#section-02-feriados" },
                { num: "03", label: "Calendario de enero", href: "#section-03-calendario" },
                { num: "04", label: "Consejos", href: "#section-04-consejos" },
                { num: "05", label: "Preguntas Frecuentes", href: "#section-05-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Enero es uno de los meses más fríos de Tokio, pero también es seco y luminoso, y la ciudad está tranquila en cuanto termina la fiesta de Año Nuevo.</h2>
                  <p>
                    <span className="hl-gold">No planees museos para el 1, 2 y 3 de enero, cuando muchos lugares cierran, y planea los paseos al aire libre antes de las 16:00, porque casi todo el mes el sol se pone antes de las 17:00.</span>
                  </p>
                  <p>
                    Abajo están las fechas oficiales de enero de 2027: los feriados, el saludo de Año Nuevo en el Palacio Imperial, la ceremonia de Año Nuevo de los bomberos y el torneo de sumo, además de las iluminaciones de invierno y los eventos de principios de la primavera que empiezan justo después.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Enero en Tokio empieza con la fiesta más grande del año. Durante los primeros días, las familias visitan santuarios y templos para el <strong className="text-foreground">hatsumode</strong> (初詣), la primera oración del año, mientras muchas oficinas, museos y algunas tiendas cierran. Después, la ciudad vuelve al trabajo y la mayoría de los lugares turísticos se ven bastante más tranquilos que en primavera u otoño.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Armé esta guía con fuentes oficiales: la Agencia Meteorológica de Japón para el clima, el Observatorio Astronómico Nacional de Japón para las horas de luz, la Oficina del Gabinete para los feriados y el organizador de cada evento. Cuando una fecha de 2027 todavía no estaba publicada, lo digo.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Clima y luz</span></div>
                <h2 id="section-01-clima" className="scroll-mt-20">
                  El Clima y las Horas de Luz en Enero
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los valores normales de la Agencia Meteorológica de Japón para el centro de Tokio (1991–2020) dan para enero una temperatura media de <strong className="text-foreground">5.4 °C</strong>, <strong className="text-foreground">59.7 mm</strong> de lluvia y <strong className="text-foreground">192.6 horas</strong> de sol. Dicho de forma sencilla: hace frío de verdad, de los que piden abrigo de invierno, pero hay pocos días de lluvia y mucho cielo azul.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los días son cortos. Estos son los horarios del Observatorio Astronómico Nacional de Japón para Tokio en 2027:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Amanecer</th>
                        <th>Puesta de sol</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">1 de enero</td><td>6:50</td><td>16:38</td></tr>
                      <tr><td className="scenario">15 de enero</td><td>6:50</td><td>16:51</td></tr>
                      <tr><td className="scenario">31 de enero</td><td>6:42</td><td>17:07</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En Japón la calefacción de interiores es fuerte, así que funcionan mejor varias capas que un solo abrigo muy grueso: vas a estar a gusto en el tren y en las tiendas, y con frío parado frente a un templo. Lleva guantes si piensas salir de noche a ver las iluminaciones.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Feriados y cierres</span></div>
                <h2 id="section-02-feriados" className="scroll-mt-20">
                  Feriados y Cierres de Año Nuevo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Oficina del Gabinete de Japón indica dos feriados nacionales en enero de 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Viernes 1 de enero:</strong> Día de Año Nuevo (元日). Con el fin de semana, del 1 al 3 de enero cae de viernes a domingo.</li>
                  <li><strong>Lunes 11 de enero:</strong> Día de la Mayoría de Edad (成人の日), que hace del 9 al 11 de enero un fin de semana largo. Las ciudades celebran ceremonias para los jóvenes que cumplen la mayoría de edad alrededor de esa fecha, así que es posible que veas gente con kimono de gala y traje cerca de los salones de ceremonias y los santuarios.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La fiesta de Año Nuevo pesa más que cualquiera de las dos fechas. Las oficinas públicas cierran del 29 de diciembre al 3 de enero y los bancos del 31 de diciembre al 3 de enero, y algunos museos y grandes almacenes cierran parte de esos días. Los trenes funcionan con horario de feriado. Los santuarios y templos, en cambio, están en su momento de más gente.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Para el detalle día por día de la fiesta, con dónde hacer el hatsumode y qué trenes funcionan toda la noche del 31 de diciembre, mira mi{" "}
                  <Link to="/es/blog/ano-nuevo-en-tokio" className="text-accent hover:underline">guía del Año Nuevo en Tokio</Link>.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Calendario de enero</span></div>
                <h2 id="section-03-calendario" className="scroll-mt-20">
                  Qué Hay en Tokio en Enero de 2027
                </h2>
                <div className="overflow-x-auto mb-6">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Evento</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">1 – 3 ene</td><td>Hatsumode en santuarios y templos; cierres de Año Nuevo</td></tr>
                      <tr><td className="scenario">Sáb 2 ene</td><td>Saludo de Año Nuevo en el Palacio Imperial</td></tr>
                      <tr><td className="scenario">Mié 6 ene</td><td>Ceremonia de Año Nuevo de los bomberos de Tokio (Dezome-shiki) y exhibición gratuita</td></tr>
                      <tr><td className="scenario">10 – 24 ene</td><td>Gran Torneo de Sumo de enero, Ryogoku Kokugikan</td></tr>
                      <tr><td className="scenario">Lun 11 ene</td><td>Día de la Mayoría de Edad (feriado)</td></tr>
                      <tr><td className="scenario">Hasta el 14 feb</td><td>Iluminación de Marunouchi, cerca de la estación de Tokio</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Saludo de Año Nuevo en el Palacio Imperial (2 de enero)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El 2 de enero, el Emperador y miembros de la Familia Imperial salen al balcón del palacio para saludar al público. GO TOKYO, el sitio oficial de turismo de Tokio, indica cinco apariciones en 2027, hacia las 10:10, 11:00 y 11:50 por la mañana y las 13:30 y 14:20 por la tarde. Se entra por la Puerta Principal (Nijubashi) desde las 9:30 y es gratis. Cuenta con controles de seguridad y filas largas. Mi{" "}
                  <Link to="/es/blog/tour-palacio-imperial-tokio-2026" className="text-accent hover:underline">guía del Palacio Imperial</Link>
                  {" "}tiene el programa completo del 2 de enero y explica las visitas el resto del año.
                </p>

                <h3>Ceremonia de Año Nuevo de los bomberos (6 de enero)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">Dezome-shiki</strong> (出初式) es la ceremonia de Año Nuevo del Departamento de Bomberos de Tokio. Su página de 2027 da como fecha el miércoles 6 de enero, y este año los lugares son distintos a los de años anteriores. La ceremonia, que empieza hacia las 10:00 en el Parque de Prevención de Desastres del Área Costera de Tokio, en el distrito de Koto, es solo para quienes ganaron el sorteo, y el plazo para inscribirse ya cerró. La exhibición pública en <strong className="text-foreground">Ariake Garden</strong>, también en Koto, es gratuita, va de las 10:00 a las 15:00 y no necesita inscripción. El departamento anuncia un simulador de terremotos, una experiencia de prevención de desastres en realidad virtual, vehículos en exhibición como una ambulancia especial y un concierto de Año Nuevo. Las acrobacias en escaleras (<em>hashigo-nori</em>) de la tradición de los bomberos de Edo forman parte de la ceremonia, no de la exhibición pública.
                </p>

                <h3>Gran Torneo de Sumo de enero (10 al 24 de enero)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El primer torneo de sumo del año en Tokio dura 15 días en el Ryogoku Kokugikan. Cuando se revisó la página de boletos de la Asociación Japonesa de Sumo el 14 de diciembre de 2026, decía que los boletos de enero estaban agotados. Su sitio de boletos tiene también un servicio oficial de reventa a precio original, donde a veces aparecen boletos devueltos. Mi{" "}
                  <Link to="/es/blog/sumo-tokio" className="text-accent hover:underline">guía del sumo en Tokio</Link>
                  {" "}explica ese servicio de reventa, el horario de un día de torneo y los torneos de mayo y septiembre.
                </p>

                <h3>Iluminaciones de invierno</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Muchas decoraciones de Navidad terminan el 25 de diciembre, pero algunas siguen. GO TOKYO indica que la <strong className="text-foreground">Iluminación de Marunouchi</strong>, los árboles iluminados en las calles cercanas a la estación de Tokio, va del 12 de noviembre de 2026 al 14 de febrero de 2027, de 16:00 a 23:00, y se puede ver gratis. Mi{" "}
                  <Link to="/es/blog/iluminaciones-navidad-tokio" className="text-accent hover:underline">guía de las luces de Navidad en Tokio</Link>
                  {" "}reúne las demás que siguen en el año nuevo.
                </p>

                <h3>Mirando a febrero</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si tu viaje se alarga a principios de febrero, hay dos eventos de temporada que empiezan poco después de que termina enero. El{" "}
                  <Link to="/es/blog/setsubun-tokio" className="text-accent hover:underline">Setsubun</Link>, la fiesta en la que se lanzan granos de soya para alejar la mala suerte, es el 3 de febrero de 2027. Los festivales de los{" "}
                  <Link to="/es/blog/ciruelos-en-flor-tokio" className="text-accent hover:underline">ciruelos en flor</Link>
                  {" "}empiezan a principios de febrero: los de Mukojima Hyakkaen y Koishikawa Korakuen van del 6 al 28 de febrero de 2027, según el Gobierno Metropolitano de Tokio. Para todo el mes, mira mi guía de{" "}
                  <Link to="/es/blog/tokio-en-febrero" className="text-accent hover:underline">Tokio en febrero</Link>.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Consejos</span></div>
                <h2 id="section-04-consejos" className="scroll-mt-20">
                  Cómo Organizaría un Viaje en Enero
                </h2>
                <h3>Usa los tres primeros días para santuarios, no para museos</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Del 1 al 3 de enero es el mejor momento para ver el hatsumode en Senso-ji o Meiji Jingu, y el peor para museos y oficinas. Si llegas esos días, planea la visita al santuario y deja los lugares cerrados para más adelante en la semana. Espera mucha gente en los santuarios grandes. Si quieres ver el ambiente de Año Nuevo sin tanta multitud, ve a partir del 4 de enero; ten en cuenta que ese día es lunes y muchos museos cierran.
                </p>
                <h3>Empieza temprano y termina temprano</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Con la puesta de sol antes de las 17:00, dejo los barrios para caminar, como Asakusa y Yanaka, para la mañana o el principio de la tarde, cuando la luz es buena y hace un poco menos de frío. La noche es mejor para las iluminaciones, un izakaya o un plato de ramen bien caliente.
                </p>
                <h3>Cuidado con el fin de semana largo</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Del 9 al 11 de enero de 2027 es fin de semana largo y coincide con el primer fin de semana del torneo de sumo. Los lugares populares y los trenes de excursión de un día van a estar más llenos que los días entre semana de alrededor.
                </p>

                <InlineCTAEs
                  message="¿Vienes a Tokio en enero? Enero está fuera de mis temporadas altas de cerezos y hojas de otoño, así que se aplican los precios normales de los tours."
                  linkText="Pregunta por un tour en Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Preguntas Frecuentes</span></div>
                <h2 id="section-05-faq" className="scroll-mt-20">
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

                <p className="text-sm text-muted-foreground leading-relaxed mt-10">
                  Fuentes consultadas el 16 y 17 de diciembre de 2026: Agencia Meteorológica de Japón, valores normales de Tokio para enero (1991–2020); Observatorio Astronómico Nacional de Japón, amanecer y puesta de sol en Tokio, enero de 2027; Oficina del Gabinete, feriados nacionales de 2027; GO TOKYO, Saludo de Año Nuevo 2027 e Iluminación de Marunouchi 2026; Departamento de Bomberos de Tokio, página del Dezome-shiki 2027; Asociación Japonesa de Sumo, sitio oficial de boletos (fechas del torneo de enero de 2027; la página de boletos agotados se revisó el 14 de diciembre de 2026). Los cierres de oficinas públicas y bancos siguen los días de descanso que fija la ley japonesa.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "imperial-palace"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Temperatura media", value: "5.4 °C" },
                  { label: "Feriados", value: "1 y 11 de enero" },
                  { label: "Sumo", value: "10 – 24 ene" },
                  { label: "Puesta de sol", value: "16:38 – 17:07" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokio en Enero 2027: Clima, Eventos y Qué Está Abierto",
          datePublished: "2026-12-17",
          dateModified: "2026-12-19",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/tokio-en-enero" },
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

export default EsTokioEnEnero;
