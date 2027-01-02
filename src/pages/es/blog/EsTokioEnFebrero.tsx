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
    q: "¿Febrero es buena época para visitar Tokio?",
    a: "Sí, si vas preparado para el frío. Según los valores normales de la Agencia Meteorológica de Japón (1991–2020), febrero en Tokio tiene una temperatura media de 6.1 °C, con máximas de unos 10.9 °C y mínimas de unos 2.1 °C, 56.5 mm de lluvia y 170.4 horas de sol. Es el mes de los ciruelos en flor, del Setsubun el 3 de febrero y de las últimas iluminaciones de invierno, y todavía no llegan las multitudes de los cerezos.",
  },
  {
    q: "¿Nieva en Tokio en febrero?",
    a: "A veces, pero poco. Los valores normales de la Agencia Meteorológica de Japón para el centro de Tokio cuentan 3.5 días con nevadas en febrero y unos 4 cm de nieve en total en todo el mes, así que la mayoría de los días son secos y es raro que la nieve se quede en el suelo. Revisa el pronóstico antes de los planes al aire libre y deja un día flexible por si toca uno con nieve.",
  },
  {
    q: "¿Cuáles son los feriados de febrero de 2027 en Japón?",
    a: "Son dos, según la Oficina del Gabinete de Japón: el Día de la Fundación Nacional, el jueves 11 de febrero, y el Cumpleaños del Emperador, el martes 23 de febrero. Ninguno forma un fin de semana largo en 2027.",
  },
  {
    q: "¿Se puede ver al Emperador el día de su cumpleaños?",
    a: "El 23 de febrero el Palacio Imperial suele hacer un saludo público en el que el Emperador y miembros de la Familia Imperial salen a un balcón del palacio. En 2026, la Agencia de la Casa Imperial indicó tres apariciones, hacia las 10:20, las 11:00 y las 11:40, con entrada por la Puerta Principal (Nijubashi) desde las 9:30. El programa de 2027 aún no estaba publicado cuando lo revisé en diciembre de 2026, y la agencia advierte que el saludo puede cancelarse por nieve o mal tiempo.",
  },
  {
    q: "¿Dónde ver ciruelos en flor en Tokio en febrero?",
    a: "Yushima Tenjin, cerca de Ueno, Koishikawa Korakuen, Mukojima Hyakkaen y el parque Hanegi celebran festivales del ciruelo. Según el Gobierno Metropolitano de Tokio, los de Mukojima Hyakkaen y Koishikawa Korakuen van del 6 al 28 de febrero de 2027. Yushima Tenjin y el parque Hanegi aún no habían anunciado sus fechas de 2027 cuando lo revisé el 19 de diciembre de 2026; en 2026 sus festivales fueron de principios de febrero a principios de marzo, así que consulta sus páginas oficiales a partir de enero.",
  },
];

const EsTokioEnFebrero = () => {
  return (
    <Layout>
      <SEO
        title="Tokio en Febrero 2027: Clima, Eventos y Qué Ver"
        description="Tokio en febrero de 2027: clima y nieve, puesta de sol, los dos feriados, Setsubun, ciruelos en flor y el Cumpleaños del Emperador, con fechas oficiales."
        canonicalPath="/es/blog/tokio-en-febrero"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-february" },
          { lang: "es", path: "/es/blog/tokio-en-febrero" },
          { lang: "x-default", path: "/blog/tokyo-in-february" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Tokio en Febrero 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/shrine-chozuya-dragon-purification.webp"
          imageAlt="Un dragón de bronce que vierte agua en la fuente de purificación de un templo japonés"
          eyebrow="Planifica tu Viaje · Febrero"
          title="Tokio en Febrero 2027: Clima, Eventos y Qué Ver"
          subtitle="Todavía hace frío y casi siempre está seco, y es el mes en que aparecen las primeras flores. Esto es lo que pasa en la ciudad, qué fechas son oficiales y cómo organizaría yo los días."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Clima y luz", href: "#section-01-clima" },
                { num: "02", label: "Feriados", href: "#section-02-feriados" },
                { num: "03", label: "Calendario de febrero", href: "#section-03-calendario" },
                { num: "04", label: "Consejos", href: "#section-04-consejos" },
                { num: "05", label: "Preguntas Frecuentes", href: "#section-05-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Febrero en Tokio es frío y bastante seco, y es cuando florecen los ciruelos, un mes o más antes que los cerezos.</h2>
                  <p>
                    <span className="hl-gold">Organiza el viaje en torno a tres fechas: el Setsubun, el miércoles 3 de febrero, y los dos feriados, el jueves 11 y el martes 23 de febrero.</span>
                  </p>
                  <p>
                    Abajo encontrarás las cifras y fechas oficiales de febrero de 2027. Si un programa de 2027 aún no estaba publicado cuando lo revisé en diciembre de 2026, lo indico.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Febrero queda entre el enero tranquilo de Tokio y la temporada de los cerezos, que es la más llena del año. El clima sigue siendo de invierno, pero los días se alargan a lo largo del mes, y los santuarios y jardines de la ciudad se llenan de <strong className="text-foreground">ciruelos en flor</strong> (梅, <em>ume</em>), las primeras flores del año.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Armé esta guía con fuentes oficiales: la Agencia Meteorológica de Japón para el clima, el Observatorio Astronómico Nacional de Japón para las horas de sol, la Oficina del Gabinete para los feriados, la Agencia de la Casa Imperial para el Cumpleaños del Emperador y el organizador de cada evento para lo demás.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Clima y luz</span></div>
                <h2 id="section-01-clima" className="scroll-mt-20">
                  El Clima y las Horas de Luz en Febrero
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los valores normales de la Agencia Meteorológica de Japón para el centro de Tokio (1991–2020) dan para febrero una temperatura media de <strong className="text-foreground">6.1 °C</strong>, con una máxima diaria promedio de 10.9 °C y una mínima de 2.1 °C. La lluvia promedia <strong className="text-foreground">56.5 mm</strong> y hay unas <strong className="text-foreground">170.4 horas</strong> de sol, así que la mayoría de los días son secos, con cielos de invierno despejados.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Puede nevar, pero poco. Los mismos valores cuentan <strong className="text-foreground">3.5 días</strong> con nevadas en febrero y unos 4 cm de nieve en todo el mes. Es raro que la nieve se quede en el suelo, pero conviene mirar el pronóstico el día antes de un plan al aire libre.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los días se alargan bastante. Estos son los horarios del Observatorio Astronómico Nacional de Japón para Tokio en 2027:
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
                      <tr><td className="scenario">1 de febrero</td><td>6:41</td><td>17:08</td></tr>
                      <tr><td className="scenario">15 de febrero</td><td>6:29</td><td>17:22</td></tr>
                      <tr><td className="scenario">28 de febrero</td><td>6:13</td><td>17:35</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Vístete en capas: abrigo, bufanda y guantes para caminar al aire libre, y algo más ligero debajo para los trenes, tiendas y restaurantes, donde la calefacción es fuerte.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Feriados</span></div>
                <h2 id="section-02-feriados" className="scroll-mt-20">
                  Feriados de Febrero de 2027
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Oficina del Gabinete de Japón indica dos feriados nacionales en febrero de 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Jueves 11 de febrero:</strong> Día de la Fundación Nacional (建国記念の日).</li>
                  <li><strong>Martes 23 de febrero:</strong> Cumpleaños del Emperador (天皇誕生日), cuando el Palacio Imperial suele hacer un saludo público (más abajo te lo explico).</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En 2027 los dos caen entre semana, así que ninguno forma un fin de semana largo. Esos días, espera más gente en los lugares populares y trenes con horario de feriado. El Setsubun, el 3 de febrero, es una fecha de temporada, no un feriado, así que oficinas y tiendas funcionan con normalidad.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Calendario de febrero</span></div>
                <h2 id="section-03-calendario" className="scroll-mt-20">
                  Qué Hay en Tokio en Febrero de 2027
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
                      <tr><td className="scenario">Mié 3 feb</td><td>Setsubun: lanzamiento de granos de soya en templos y santuarios</td></tr>
                      <tr><td className="scenario">Principios de feb – principios de mar</td><td>Festivales del ciruelo (Mukojima Hyakkaen y Koishikawa Korakuen del 6 al 28 de feb; Yushima Tenjin y Hanegi aún sin anunciar)</td></tr>
                      <tr><td className="scenario">Jue 11 feb</td><td>Día de la Fundación Nacional (feriado)</td></tr>
                      <tr><td className="scenario">Hasta el 14 feb</td><td>Iluminación de Marunouchi, cerca de la estación de Tokio</td></tr>
                      <tr><td className="scenario">Hasta el 20 feb</td><td>Faroles del Año Nuevo chino en el Barrio Chino de Yokohama</td></tr>
                      <tr><td className="scenario">Mar 23 feb</td><td>Cumpleaños del Emperador (feriado); termina el Light Walk de Tokyo Midtown</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Setsubun (3 de febrero)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">Setsubun</strong> (節分) es el día anterior al comienzo de la primavera en el calendario tradicional, y en 2027 cae el miércoles 3 de febrero, según el Observatorio Astronómico Nacional de Japón. Los templos y santuarios hacen ceremonias en las que se lanzan granos de soya para alejar la mala suerte, y las grandes, como las de Senso-ji, Zojoji y Kanda Myojin, atraen a mucha gente. Los horarios de 2027 suelen publicarse en enero. Mi{" "}
                  <Link to="/es/blog/setsubun-tokio" className="text-accent hover:underline">guía del Setsubun en Tokio</Link>
                  {" "}tiene los horarios de 2026 y dónde iría yo a verlo.
                </p>

                <h3>Ciruelos en flor (de principios de febrero a principios de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los ciruelos florecen en las semanas más frías del año, y mientras tanto los santuarios y jardines de Tokio celebran sus <strong className="text-foreground">ume matsuri</strong>, festivales del ciruelo. Para 2027, el Gobierno Metropolitano de Tokio ya anunció que el festival de Mukojima Hyakkaen y el evento de los ciruelos de Koishikawa Korakuen van del sábado 6 al domingo 28 de febrero. Yushima Tenjin y el parque Hanegi aún no habían anunciado sus fechas de 2027 cuando lo revisé el 19 de diciembre de 2026. En 2026, el festival de Yushima Tenjin fue del 8 de febrero al 8 de marzo, y el del parque Hanegi, del 7 de febrero al 1 de marzo. Mi{" "}
                  <Link to="/es/blog/ciruelos-en-flor-tokio" className="text-accent hover:underline">guía de los ciruelos en flor</Link>
                  {" "}explica cada lugar, con precios de entrada y cómo llegar.
                </p>

                <h3>El saludo del Cumpleaños del Emperador (23 de febrero)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El día del Cumpleaños del Emperador, el Palacio Imperial suele hacer un saludo público, uno de solo dos al año (el otro es el 2 de enero). Para el 23 de febrero de 2026, la Agencia de la Casa Imperial indicó que por la mañana se entraba por la Puerta Principal (Nijubashi), de 9:30 a 11:20, y que habría tres apariciones del Emperador y miembros de la Familia Imperial en el balcón del edificio Chowaden, hacia las 10:20, las 11:00 y las 11:40. Por la tarde, de 12:30 a 15:30, en lugar del saludo se podía firmar un libro de felicitaciones, entrando por la Puerta Sakashita.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La agencia pide llevar el menor equipaje posible por las revisiones de seguridad y advierte que el saludo puede cancelarse por nieve o mal tiempo. El programa de 2027 aún no estaba publicado cuando lo revisé en diciembre de 2026. Mi{" "}
                  <Link to="/es/blog/tour-palacio-imperial-tokio-2026" className="text-accent hover:underline">guía del Palacio Imperial</Link>
                  {" "}explica los Jardines del Este y las visitas guiadas al palacio de los demás días.
                </p>

                <h3>Las últimas luces de invierno</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La mayoría de las iluminaciones terminan en Navidad, pero algunas siguen hasta febrero. La <strong className="text-foreground">Iluminación de Marunouchi</strong>, cerca de la estación de Tokio, sigue hasta el 14 de febrero de 2027 (de 16:00 a 23:00), y el <strong className="text-foreground">Light Walk de Tokyo Midtown</strong>, en Roppongi, hasta el 23 de febrero (de 17:00 a 23:00). Las dos son gratis. Mi{" "}
                  <Link to="/es/blog/iluminaciones-navidad-tokio" className="text-accent hover:underline">guía de las luces de Navidad en Tokio</Link>
                  {" "}tiene los detalles.
                </p>

                <h3>Faroles del Año Nuevo chino en Yokohama</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si te interesa pasar medio día fuera de Tokio, el sitio oficial de turismo de Yokohama indica que los <strong className="text-foreground">faroles del Año Nuevo chino</strong> (春節燈花) del Barrio Chino, con faroles y luces en forma de dragón sobre las calles, siguen hasta el sábado 20 de febrero de 2027, encendidos de 16:00 a 23:00, y se pueden ver gratis. Mi{" "}
                  <Link to="/es/blog/excursion-yokohama-desde-tokio" className="text-accent hover:underline">guía de la excursión a Yokohama</Link>
                  {" "}tiene una ruta que termina por la tarde en el Barrio Chino.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Consejos</span></div>
                <h2 id="section-04-consejos" className="scroll-mt-20">
                  Cómo Organizaría un Viaje en Febrero
                </h2>
                <h3>Deja jardines y santuarios para media mañana</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Las mañanas son la parte más fría del día. Me gusta empezar bajo techo o con un desayuno caliente, y visitar jardines de ciruelos y santuarios desde media mañana hasta el principio de la tarde, cuando hace unos grados más y la luz es buena. A finales de mes el sol se pone después de las 17:30, y queda tiempo para un barrio más antes de que oscurezca.
                </p>
                <h3>Combina los ciruelos con un barrio antiguo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Yushima Tenjin está a poca distancia a pie de Ueno, y Mukojima Hyakkaen está a pocas paradas de Asakusa en la línea Tobu Skytree, al otro lado del río Sumida, así que los dos encajan bien en un día por los barrios antiguos del <em>shitamachi</em>. Febrero también es temporada de exámenes de admisión en Japón, así que en Yushima Tenjin, un santuario dedicado al patrono del estudio, es común ver estudiantes rezando por buenos resultados.
                </p>
                <h3>Este mes no hay sumo en Tokio</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En febrero no hay gran torneo de sumo en Tokio. Según el calendario de la Asociación Japonesa de Sumo, el siguiente es en Osaka, del 14 al 28 de marzo de 2027, y el próximo en Tokio es del 9 al 23 de mayo. Mi{" "}
                  <Link to="/es/blog/sumo-tokio" className="text-accent hover:underline">guía del sumo en Tokio</Link>
                  {" "}explica los boletos y qué más puedes ver en Ryogoku. Y si tu viaje empieza a finales de enero, mira también mi guía de{" "}
                  <Link to="/es/blog/tokio-en-enero" className="text-accent hover:underline">Tokio en enero</Link>; si estás comparando fechas de primavera, las de{" "}
                  <Link to="/es/blog/tokio-en-marzo" className="text-accent hover:underline">Tokio en marzo</Link>
                  {" "}y{" "}
                  <Link to="/es/blog/tokio-en-abril" className="text-accent hover:underline">Tokio en abril</Link>.
                </p>

                <InlineCTAEs
                  message="¿Vienes a Tokio en febrero? Febrero está fuera de mis temporadas altas (cerezos y hojas de otoño), así que se aplican los precios normales de los tours."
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
                  Fuentes consultadas del 17 al 19 de diciembre de 2026: Agencia Meteorológica de Japón, valores normales de Tokio (1991–2020); Observatorio Astronómico Nacional de Japón, amanecer y puesta de sol en Tokio, febrero de 2027, y fecha del Setsubun de 2027; Oficina del Gabinete, feriados nacionales de 2027; Agencia de la Casa Imperial, saludo del Cumpleaños del Emperador (programa de 2026); Gobierno Metropolitano de Tokio, festival del ciruelo de Mukojima Hyakkaen y evento de los ciruelos de Koishikawa Korakuen de 2027; sitio oficial de turismo de Yokohama, faroles del Año Nuevo chino de 2027. Las fechas de los demás festivales del ciruelo, las iluminaciones y el sumo vienen de las páginas oficiales citadas en mis guías de cada tema, revisadas en diciembre de 2026.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "imperial-palace"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Temperatura media", value: "6.1 °C" },
                  { label: "Feriados", value: "11 y 23 de febrero" },
                  { label: "Setsubun", value: "Miércoles 3 de febrero" },
                  { label: "Puesta de sol", value: "17:08 – 17:35" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokio en Febrero 2027: Clima, Eventos y Qué Ver",
          datePublished: "2026-12-19",
          dateModified: "2026-12-19",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/tokio-en-febrero" },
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

export default EsTokioEnFebrero;
