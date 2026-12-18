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
    q: "¿Cuándo florecen los ciruelos en Tokio?",
    a: "Los ciruelos (ume) florecen a finales del invierno, bastante antes que los cerezos. Los festivales del ciruelo de Tokio van de principios de febrero a principios de marzo: para 2027, el Gobierno Metropolitano de Tokio ya anunció del 6 al 28 de febrero tanto en Koishikawa Korakuen como en Mukojima Hyakkaen. Las fechas de 2027 de Yushima Tenjin y del parque Hanegi aún no se habían anunciado cuando lo revisé el 19 de diciembre de 2026; en 2026 fueron del 8 de febrero al 8 de marzo y del 7 de febrero al 1 de marzo, así que consulta sus páginas oficiales a partir de enero.",
  },
  {
    q: "¿Es gratis ver los ciruelos en flor en Tokio?",
    a: "Yushima Tenjin es un santuario y el parque Hanegi es un parque público, y ninguno de los dos cobra entrada por su festival del ciruelo. Los dos jardines metropolitanos sí cobran: Koishikawa Korakuen, 300 yenes para adultos (150 para mayores de 65), y Mukojima Hyakkaen, 150 yenes (70 para mayores de 65).",
  },
  {
    q: "¿Qué diferencia hay entre la flor del ciruelo y la del cerezo?",
    a: "El ciruelo florece primero, desde febrero, mientras que en Tokio los cerezos suelen abrirse a finales de marzo. Los pétalos del ciruelo son redondeados y los del cerezo tienen una pequeña muesca en la punta. La flor del ciruelo tiene además un aroma dulce que se nota, y viene en más colores, del blanco al rosa intenso y el rojo.",
  },
  {
    q: "¿Qué lugar es el más fácil de combinar con un día de turismo?",
    a: "Yushima Tenjin está a unos 2 minutos de la estación de Yushima y a unos 5 de la de Ueno-hirokoji, así que encaja muy bien en un día por Ueno. Mukojima Hyakkaen está a unos 8 minutos a pie de la estación de Higashi-Mukojima, en la línea Tobu Skytree, a pocas paradas de Asakusa.",
  },
  {
    q: "Si viajo a Tokio a finales de marzo, ¿veré ciruelos en flor?",
    a: "Seguramente solo algún árbol tardío. Los festivales del ciruelo suelen terminar a principios de marzo, y a finales de mes toda la atención de la ciudad pasa a los cerezos. Si tu viaje es a finales de marzo o principios de abril, te conviene más mi guía de los cerezos en flor.",
  },
];

const EsCiruelosEnFlorTokio = () => {
  return (
    <Layout>
      <SEO
        title="Ciruelos en Flor en Tokio 2027: Dónde y Cuándo Verlos"
        description="Dónde ver ciruelos en flor en Tokio en 2027: Yushima Tenjin, Koishikawa Korakuen, Mukojima Hyakkaen y Hanegi, con fechas habituales, precios y estaciones."
        canonicalPath="/es/blog/ciruelos-en-flor-tokio"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-plum-blossoms" },
          { lang: "es", path: "/es/blog/ciruelos-en-flor-tokio" },
          { lang: "x-default", path: "/blog/tokyo-plum-blossoms" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Ciruelos en Flor en Tokio 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/hamarikyu-gardens-lawn.webp"
          imageAlt="Césped y pinos de un jardín japonés de Tokio con rascacielos al fondo"
          eyebrow="De temporada · Finales del invierno"
          title="Ciruelos en Flor en Tokio 2027: Dónde y Cuándo Ver el Ume"
          subtitle="Las primeras flores del año en Tokio: cuatro lugares de ciruelos que recomendaría a un visitante, cuándo suelen ser sus festivales, cuánto cuestan y cómo llegar."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "De un vistazo", href: "#section-01-de-un-vistazo" },
                { num: "02", label: "Yushima Tenjin", href: "#section-02-yushima" },
                { num: "03", label: "Koishikawa Korakuen", href: "#section-03-koishikawa" },
                { num: "04", label: "Mukojima Hyakkaen", href: "#section-04-mukojima" },
                { num: "05", label: "Parque Hanegi", href: "#section-05-hanegi" },
                { num: "06", label: "Cómo organizarte", href: "#section-06-consejos" },
                { num: "07", label: "Preguntas Frecuentes", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>En Tokio los ciruelos florecen de febrero a principios de marzo, más o menos un mes antes que los cerezos.</h2>
                  <p>
                    <span className="hl-gold">Si solo vas a visitar un lugar, elige Yushima Tenjin, junto a Ueno: unos 300 ciruelos, entrada gratuita y a 2 minutos de la estación de Yushima.</span>
                  </p>
                  <p>
                    Dos de los cuatro lugares ya anunciaron sus fechas de 2027: Koishikawa Korakuen y Mukojima Hyakkaen, ambos del 6 al 28 de febrero de 2027. Yushima Tenjin y el parque Hanegi aún no las habían anunciado cuando lo revisé el 19 de diciembre de 2026, así que para esos dos doy las fechas de 2026, que muestran la temporada habitual. Consulta sus páginas oficiales a partir de enero antes de fijar un día.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Si visitas Tokio en febrero, llegas demasiado pronto para los cerezos, pero no para las flores. El <strong className="text-foreground">ciruelo</strong> (梅, <em>ume</em>) florece en las semanas más frías del año, y mientras dura, santuarios y jardines de toda la ciudad celebran sus <strong className="text-foreground">ume matsuri</strong>, los festivales del ciruelo.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Esta guía reúne cuatro lugares a los que un viajero llega con facilidad y que publican oficialmente los datos de su festival. No es una lista de todos los ciruelos de Tokio, solo los que te recomendaría primero.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Sección 01 · De un vistazo</span></div>
                <h2 id="section-01-de-un-vistazo" className="scroll-mt-20">
                  Los ciruelos de Tokio de un vistazo
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Lugar</th>
                        <th>Fechas del festival</th>
                        <th>Entrada</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Yushima Tenjin</td><td className="bar-cell win">8 feb – 8 mar (2026)</td><td>Gratis</td></tr>
                      <tr><td className="scenario">Koishikawa Korakuen</td><td>6 – 28 feb 2027</td><td>300 yenes</td></tr>
                      <tr><td className="scenario">Mukojima Hyakkaen</td><td>6 – 28 feb 2027</td><td>150 yenes</td></tr>
                      <tr><td className="scenario">Parque Hanegi</td><td>7 feb – 1 mar (2026)</td><td>Gratis</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Precios para adultos. Fuentes: el distrito de Bunkyo, el Gobierno Metropolitano de Tokio, el distrito de Setagaya y GO TOKYO, la web oficial de turismo de Tokio, consultadas en diciembre de 2026. Las fechas de 2027 de Koishikawa Korakuen y Mukojima Hyakkaen son de los anuncios del Gobierno Metropolitano de Tokio del 9 y el 16 de diciembre de 2026.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Yushima Tenjin</span></div>
                <h2 id="section-02-yushima" className="scroll-mt-20">
                  Yushima Tenjin: ciruelos blancos a un paso de Ueno
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Yushima Tenmangu</strong> (湯島天満宮), conocido como Yushima Tenjin, es un santuario dedicado a Sugawara no Michizane, un erudito venerado como dios del estudio. En su recinto hay unos 300 ciruelos, en su mayoría de flor blanca, y cada año acoge el <strong className="text-foreground">Festival del Ciruelo de Bunkyo</strong> (文京梅まつり). El de 2026 fue la 69.ª edición.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Festival de 2026:</strong> del 8 de febrero al 8 de marzo. El distrito de Bunkyo indica que los árboles están en su mejor momento entre mediados de febrero y principios de marzo</li>
                  <li><strong>Horario del festival:</strong> de 8:00 a 19:30 en 2026, con iluminación nocturna de los ciruelos al caer la tarde (el distrito la llama <em>Yakanbai</em>, 夜神梅)</li>
                  <li><strong>Entrada:</strong> gratuita</li>
                  <li><strong>Cómo llegar:</strong> a unos 2 minutos de la salida 3 de la estación de Yushima (línea Chiyoda del metro de Tokio), a unos 5 de la estación de Ueno-hirokoji (línea Ginza) o de Ueno-okachimachi (línea Toei Oedo), y a unos 8 de la estación JR de Okachimachi</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Febrero es temporada de exámenes de acceso en Japón, así que es probable que veas estudiantes y padres rezando por un buen resultado, y filas de <em>ema</em>, tablillas de madera llenas de deseos. Como está tan cerca de Ueno, Yushima encaja fácilmente en un día por los barrios antiguos del <em>shitamachi</em>; mi{" "}
                  <Link to="/es/blog/shitamachi-tokio" className="text-accent hover:underline">guía del Tokio antiguo</Link>
                  {" "}cubre la zona de alrededor.
                </p>

                <InlineCTAEs
                  message="¿Vienes en febrero y te gustaría un paseo en español que pase por los ciruelos y el Tokio antiguo de Ueno?"
                  linkText="Pregunta por un paseo por Yanaka y Ueno →"
                  href={getTourContactHref("es", "yanaka")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Koishikawa Korakuen</span></div>
                <h2 id="section-03-koishikawa" className="scroll-mt-20">
                  Koishikawa Korakuen: ciruelos en un jardín de la época Edo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Koishikawa Korakuen</strong> (小石川後楽園) es uno de los nueve jardines metropolitanos de Tokio, un jardín paisajista que empezó a construir en 1629 Tokugawa Yorifusa, fundador de la rama de Mito del clan Tokugawa, y que continuó su sucesor, Mitsukuni. Su arboleda de ciruelos tiene unos 150 árboles de unas 45 variedades, así que verás flores blancas, rosas y rojas una junto a otra. Su evento del ciruelo, "Baika Kaoru Teien e" (梅香る庭園へ), va del sábado 6 al domingo 28 de febrero de 2027, según el Gobierno Metropolitano de Tokio, con música de festival de Kanda y danza del león el 11 de febrero y un concierto de koto el 23 de febrero.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Horario:</strong> de 9:00 a 17:00, última entrada a las 16:30. Cerrado en las fiestas de Año Nuevo</li>
                  <li><strong>Entrada:</strong> 300 yenes para adultos, 150 para mayores de 65</li>
                  <li><strong>Cómo llegar:</strong> la puerta oeste está a unos 3 minutos de la salida C3 de la estación de Iidabashi (línea Toei Oedo), o a unos 8 de la estación JR de Iidabashi (salida este) o de la estación de Korakuen (metro de Tokio). La puerta este está a unos 5 minutos de la salida oeste de la estación JR de Suidobashi</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Es el más tranquilo de los cuatro si quieres ver los ciruelos dentro de un auténtico jardín japonés, con estanques, puentes y caminos de piedra. El Tokyo Dome está justo al lado, así que la ciudad nunca desaparece del todo del paisaje.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Mukojima Hyakkaen</span></div>
                <h2 id="section-04-mukojima" className="scroll-mt-20">
                  Mukojima Hyakkaen: un jardín de flores de finales de la época Edo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Mukojima Hyakkaen</strong> (向島百花園) es un pequeño jardín al otro lado del río Sumida, frente a Asakusa. Abrió a finales de la época Edo con unos 360 ciruelos plantados, y hoy tiene más de 20 variedades. Su festival del ciruelo de 2027 va del sábado 6 al domingo 28 de febrero, según el Gobierno Metropolitano de Tokio, con espectáculos callejeros al estilo de Edo el 6 y el 28 de febrero y una ceremonia del té el 13 y el 14 de febrero (1.500 yenes por persona, además de la entrada al jardín).
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Horario:</strong> de 9:00 a 17:00, última entrada a las 16:30. Cerrado del 29 de diciembre al 3 de enero</li>
                  <li><strong>Entrada:</strong> 150 yenes para adultos, 70 para mayores de 65</li>
                  <li><strong>Cómo llegar:</strong> a unos 8 minutos a pie de la estación de Higashi-Mukojima (línea Tobu Skytree) o a unos 13 de la estación de Keisei-Hikifune. No tiene aparcamiento</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  La línea Tobu Skytree sale de Asakusa, así que este es el lugar de ciruelos más fácil de combinar con el templo Senso-ji en un mismo día. Mi{" "}
                  <Link to="/es/blog/asakusa-tokio-guia" className="text-accent hover:underline">guía de Asakusa</Link>
                  {" "}tiene consejos para la parte del templo.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Parque Hanegi</span></div>
                <h2 id="section-05-hanegi" className="scroll-mt-20">
                  Parque Hanegi: el gran festival del ciruelo de barrio
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Para ver la mayor cantidad de árboles, ve al oeste, al <strong className="text-foreground">parque Hanegi</strong> (羽根木公園), en Setagaya, una zona residencial de la ciudad. Según el distrito de Setagaya, el parque tiene unos 650 ciruelos de unas 60 variedades (la ficha del propio parque en la web del distrito habla de unos 670), y cada año celebra el <strong className="text-foreground">Festival del Ciruelo de Setagaya</strong> (せたがや梅まつり). El de 2026 fue la 47.ª edición.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Festival de 2026:</strong> del 7 de febrero al 1 de marzo</li>
                  <li><strong>2027:</strong> las fechas del festival aún no estaban publicadas cuando lo revisé en diciembre de 2026, pero la página del parque del distrito de Setagaya indica que dos de sus edificios, Seishindo y la casa de té Nichigetsu-an, no se pueden usar la mayoría de los fines de semana y festivos del 6 al 28 de febrero de 2027 por el festival, así que toma esas fechas como referencia</li>
                  <li><strong>Entrada:</strong> gratuita</li>
                  <li><strong>Cómo llegar:</strong> a unos 5 minutos a pie de la estación de Umegaoka (línea Odakyu) o a unos 7 de la estación de Higashi-Matsubara (línea Keio Inokashira)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Es una fiesta de parque de barrio más que un lugar turístico, y ahí está parte de su encanto: casi todos los que verás son vecinos de Tokio disfrutando de una salida de fin de semana. Umegaoka, el nombre de la estación más cercana, significa "la colina de los ciruelos".
                </p>

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Sección 06 · Cómo organizarte</span></div>
                <h2 id="section-06-consejos" className="scroll-mt-20">
                  Cómo organizar tu visita a los ciruelos
                </h2>
                <h3>Cuándo ir</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cada árbol florece a su ritmo, y en estos lugares se mezclan variedades tempranas y tardías, así que durante casi todo el festival suele haber algo en flor. Aun así, la floración depende del tiempo de cada año, por lo que conviene mirar la página del jardín o del santuario poco antes de ir. En febrero hace frío en Tokio y vas a estar al aire libre, así que abrígate bien.
                </p>
                <h3>¿Ciruelo o cerezo?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El ciruelo florece primero, desde febrero. Sus pétalos son redondeados, hay flores blancas, rosas y rojo intenso, y notarás un aroma dulce. Los cerezos de Tokio suelen abrirse a finales de marzo, y sus pétalos tienen una pequeña muesca en la punta. Si tu viaje es en primavera y no en invierno, la que necesitas es mi{" "}
                  <Link to="/es/blog/cerezos-en-flor-tokio" className="text-accent hover:underline">guía de los cerezos en flor</Link>.
                </p>
                <h3>Evita las multitudes</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Los fines de semana del festival son los días con más gente. Una mañana entre semana suele ser el momento más tranquilo en los cuatro lugares. Para ver qué más ofrece cada época del año, mi{" "}
                  <Link to="/es/blog/mejor-epoca-visitar-tokio" className="text-accent hover:underline">guía de la mejor época para visitar Tokio</Link>
                  {" "}va mes a mes.
                </p>

                <InlineCTAEs
                  message="¿Vas a estar en Tokio en febrero y quieres un día en español con los ciruelos y Asakusa?"
                  linkText="Pregunta por un tour por Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Section 07 */}
                <div className="section-eyebrow"><span>Sección 07 · Preguntas Frecuentes</span></div>
                <h2 id="section-07-faq" className="scroll-mt-20">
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
                  { label: "Temporada", value: "Principios feb – principios mar" },
                  { label: "El más fácil", value: "Yushima Tenjin" },
                  { label: "Más árboles", value: "Parque Hanegi" },
                  { label: "Precio", value: "De gratis a 300 yenes" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Ciruelos en Flor en Tokio 2027: Dónde y Cuándo Ver el Ume",
          datePublished: "2026-12-11",
          dateModified: "2026-12-19",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/ciruelos-en-flor-tokio" },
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

export default EsCiruelosEnFlorTokio;
