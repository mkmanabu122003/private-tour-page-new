import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { PEAK_SEASON } from "@/data/tourPrices";

// Weather, holiday and event figures from official pages: see the sources note
// at the end of the article. The cherry blossom forecast is the December 17, 2026
// one; update it with the January 5, 2027 forecast (Section 02, FAQ, glance box).
const faqs = [
  {
    q: "¿Marzo es buena época para visitar Tokio?",
    a: "Sí, sobre todo la segunda mitad. Según los valores normales de la Agencia Meteorológica de Japón (1991–2020), marzo en Tokio tiene una temperatura media de 9.4 °C, con máximas de unos 14.2 °C y mínimas de unos 5.0 °C. También es cuando suelen empezar a florecer los cerezos. A cambio, llueve más que en invierno (116.0 mm en promedio) y hay mucha más gente en cuanto se abren las flores.",
  },
  {
    q: "¿Veré cerezos en flor en Tokio en marzo de 2027?",
    a: "Probablemente, si vienes en el último tercio del mes. El primer pronóstico de Japan Meteorological Corporation, del 17 de diciembre de 2026, calcula la primera floración en Tokio hacia el 19 de marzo y la plena floración hacia el 27 de marzo de 2027. Los promedios son el 24 y el 31 de marzo. El pronóstico cambia a medida que se acerca la primavera, y el siguiente está previsto para el 5 de enero.",
  },
  {
    q: "¿Cuándo es la Semana Santa de 2027? ¿Es feriado en Japón?",
    a: "Va del domingo 21 al domingo 28 de marzo de 2027. En Japón no es feriado: el Jueves y el Viernes Santo son días laborables normales, con tiendas, museos y trenes en su horario habitual. Lo que sí coincide es el fin de semana largo japonés del 20 al 22 de marzo.",
  },
  {
    q: "¿Cuáles son los feriados de marzo de 2027 en Japón?",
    a: "El Día del Equinoccio de Primavera cae en domingo, el 21 de marzo, así que el lunes 22 también es feriado, según la Oficina del Gabinete de Japón. Del sábado 20 al lunes 22 se forma un fin de semana largo, justo cuando el pronóstico espera las primeras flores de cerezo.",
  },
  {
    q: "¿Qué ropa llevo a Tokio en marzo?",
    a: "Ropa por capas. A principios de marzo las noches todavía se sienten de invierno, así que lleva un abrigo y una bufanda. A finales de mes suele bastar una chaqueta más ligera durante el día. Agrega un paraguas plegable, porque llueve más que en enero y febrero.",
  },
  {
    q: "¿Hay sumo en Tokio en marzo?",
    a: "No. El gran torneo de marzo es en Osaka, del 14 al 28 de marzo de 2027. El siguiente en Tokio es del 9 al 23 de mayo.",
  },
];

const EsTokioEnMarzo = () => {
  return (
    <Layout>
      <SEO
        title="Tokio en Marzo 2027: Clima, Cerezos y Semana Santa"
        description="Tokio en marzo de 2027: clima, pronóstico de los cerezos, Semana Santa, el fin de semana largo del 20 al 22 y festivales. Elige bien tu semana."
        canonicalPath="/es/blog/tokio-en-marzo"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-march" },
          { lang: "es", path: "/es/blog/tokio-en-marzo" },
          { lang: "x-default", path: "/blog/tokyo-in-march" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Tokio en Marzo 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/meguro-river-cherry-blossoms.webp"
          imageAlt="Cerezos en flor a los dos lados del río Meguro, en Tokio, con faroles rosas en las barandas"
          eyebrow="Planifica tu Viaje · Marzo"
          title="Tokio en Marzo 2027: Clima, Cerezos y Semana Santa"
          subtitle="El mes empieza con abrigo de invierno y suele terminar bajo los cerezos. Esto es lo que dice el primer pronóstico de 2027, qué fechas ya son oficiales y cómo elegiría yo la semana."
          date="enero de 2027"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Clima y luz", href: "#section-01-clima" },
                { num: "02", label: "Cerezos", href: "#section-02-cerezos" },
                { num: "03", label: "Semana Santa y feriados", href: "#section-03-semana-santa" },
                { num: "04", label: "Calendario de marzo", href: "#section-04-calendario" },
                { num: "05", label: "Qué semana elegir", href: "#section-05-consejos" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Ven en el último tercio de marzo si quieres cerezos, o en la primera mitad si prefieres menos gente y festivales antiguos.</h2>
                  <p>
                    <span className="hl-gold">El primer pronóstico de 2027 pone la primera floración de Tokio hacia el 19 de marzo y la plena floración hacia el 27, en plena Semana Santa.</span>
                  </p>
                  <p>
                    Dos fines de semana piden más planificación: el del Maratón de Tokio, el domingo 7 de marzo, y el fin de semana largo japonés del 20 al 22.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Marzo es el mes que más cambia en Tokio. En la primera semana todavía quedan <strong className="text-foreground">ciruelos en flor</strong> y las noches son frías. En la última, la gente ya extiende sus manteles bajo los cerezos.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Armé esta guía con fuentes oficiales para el clima, las horas de sol y los feriados, y con las páginas de los organizadores o de las oficinas de turismo para los eventos. Si la fecha de 2027 aún no estaba publicada cuando lo revisé, entre el 24 de diciembre de 2026 y el 2 de enero de 2027, lo indico.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Clima y luz</span></div>
                <h2 id="section-01-clima" className="scroll-mt-20">
                  El Clima y las Horas de Luz en Marzo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los valores normales de la Agencia Meteorológica de Japón para el centro de Tokio (1991–2020) dan para marzo una temperatura media de <strong className="text-foreground">9.4 °C</strong>, con una máxima diaria promedio de 14.2 °C y una mínima de 5.0 °C. Son unos tres grados más que en febrero, y el final del mes es claramente más templado que el principio.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  También llueve más: <strong className="text-foreground">116.0 mm</strong> en promedio, cerca del doble que en febrero (56.5 mm), aunque el mes suma 175.3 horas de sol. Ten listo un plan bajo techo; mi{" "}
                  <Link to="/es/blog/dia-de-lluvia-en-tokio" className="text-accent hover:underline">guía de Tokio con lluvia</Link>
                  {" "}tiene varias ideas. La nieve es rara, pero no imposible: los valores normales cuentan 1.4 días con nevadas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los días se alargan más de una hora entre el principio y el final del mes. Estos son los horarios del Observatorio Astronómico Nacional de Japón para Tokio en 2027:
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
                      <tr><td className="scenario">1 de marzo</td><td>6:12</td><td>17:36</td></tr>
                      <tr><td className="scenario">15 de marzo</td><td>5:53</td><td>17:48</td></tr>
                      <tr><td className="scenario">31 de marzo</td><td>5:30</td><td>18:01</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Japón no usa horario de verano. Si tu país cambia la hora en marzo, la diferencia con Tokio también puede cambiar una hora durante tu viaje.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Cerezos</span></div>
                <h2 id="section-02-cerezos" className="scroll-mt-20">
                  Los Cerezos en Marzo de 2027: Qué Dice el Primer Pronóstico
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Japan Meteorological Corporation, una empresa privada de meteorología, publicó su primer pronóstico de 2027 el 17 de diciembre de 2026. Para Tokio espera la <strong className="text-foreground">primera floración hacia el 19 de marzo</strong> y la <strong className="text-foreground">plena floración hacia el 27 de marzo</strong>, unos días antes del promedio:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Tokio</th>
                        <th>Primera floración</th>
                        <th>Plena floración</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Pronóstico 2027 (17 dic)</td><td>Hacia el 19 de marzo</td><td>Hacia el 27 de marzo</td></tr>
                      <tr><td className="scenario">Promedio 1991–2020</td><td>24 de marzo</td><td>31 de marzo</td></tr>
                      <tr><td className="scenario">2026, fecha real</td><td>19 de marzo</td><td>28 de marzo</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Un pronóstico hecho con tres meses de anticipación es una orientación, no una promesa, y las fechas se moverán según avance el invierno. La próxima actualización de la empresa está prevista para el 5 de enero de 2027. Si los cerezos son el motivo del viaje, no reserves la ventana más justa: una estadía que cubra la última semana de marzo y los primeros días de abril deja margen para un cambio de unos días en cualquier dirección.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En mi{" "}
                  <Link to="/es/blog/cerezos-en-flor-tokio" className="text-accent hover:underline">guía de los cerezos en Tokio</Link>
                  {" "}comparo siete lugares, con precios de entrada y la regla de reserva de Shinjuku Gyoen. Si llegas en los primeros días de marzo, te sirve más la{" "}
                  <Link to="/es/blog/ciruelos-en-flor-tokio" className="text-accent hover:underline">guía de los ciruelos en flor</Link>.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Semana Santa y feriados</span></div>
                <h2 id="section-03-semana-santa" className="scroll-mt-20">
                  Semana Santa y el Fin de Semana Largo del 20 al 22 de Marzo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En 2027, la Semana Santa va del <strong className="text-foreground">domingo 21 al domingo 28 de marzo</strong>. En Japón no es feriado, así que el Jueves y el Viernes Santo todo funciona como cualquier día laborable: las tiendas abren, los museos siguen su horario normal y los trenes se llenan en la hora pico.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El feriado japonés de marzo es otro: el <strong className="text-foreground">Día del Equinoccio de Primavera</strong> (春分の日), cuando muchas familias visitan las tumbas de sus antepasados. En 2027 cae en domingo, 21 de marzo, así que el <strong className="text-foreground">lunes 22 también es feriado</strong>, según la Oficina del Gabinete de Japón.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El resultado es un fin de semana largo justo al empezar la Semana Santa y cuando se esperan las primeras flores. Cuenta con trenes llenos hacia Hakone, Nikko y Kamakura, y reserva pronto los asientos. Muchos museos que cierran los lunes abren cuando el lunes es feriado y cierran el martes, así que revisa el horario si piensas ir el 22 o el 23.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Para organizar esos ocho días, mi{" "}
                  <Link to="/es/blog/semana-santa-tokio-2027" className="text-accent hover:underline">guía de Semana Santa en Tokio</Link>
                  {" "}propone cuatro planes concretos.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Calendario de marzo</span></div>
                <h2 id="section-04-calendario" className="scroll-mt-20">
                  Qué Hay en Tokio en Marzo de 2027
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
                      <tr><td className="scenario">Mié 3 mar</td><td>Hinamatsuri, el festival de las muñecas</td></tr>
                      <tr><td className="scenario">3 y 4 mar*</td><td>Feria de los daruma en el templo Jindaiji, en Chofu</td></tr>
                      <tr><td className="scenario">Dom 7 mar</td><td>Maratón de Tokio, salida a las 9:10</td></tr>
                      <tr><td className="scenario">Dom 14 mar*</td><td>Caminata sobre las brasas al pie del monte Takao</td></tr>
                      <tr><td className="scenario">Jue 18 mar</td><td>Aniversario de Senso-ji y Danza del Dragón Dorado, en Asakusa</td></tr>
                      <tr><td className="scenario">20 al 22 mar</td><td>Fin de semana largo (Equinoccio de Primavera)</td></tr>
                      <tr><td className="scenario">21 al 28 mar</td><td>Semana Santa (no es feriado en Japón)</td></tr>
                      <tr><td className="scenario">Mediados de mar*</td><td>Empieza el festival de los cerezos del parque Ueno</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  * Según la costumbre de otros años. No encontré el anuncio de 2027 del organizador cuando lo revisé, así que confírmalo antes de ir.
                </p>

                <h3>Hinamatsuri, el festival de las muñecas (3 de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En el <strong className="text-foreground">Hinamatsuri</strong> (ひな祭り), las familias piden salud y felicidad para sus hijas. En casa colocan las muñecas <em>hina</em>, vestidas como la corte imperial de la época Heian (794–1185), muchas veces sobre una tarima escalonada cubierta con tela roja. No es feriado, así que todo abre con normalidad, y en los días anteriores verás muñecas expuestas en algunos hoteles y edificios públicos.
                </p>

                <h3>Feria de los daruma en Jindaiji (suele ser el 3 y 4 de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Jindaiji, un templo antiguo de Chofu, en el oeste de Tokio, celebra cada marzo una feria de <strong className="text-foreground">daruma</strong>, los muñecos rojos y redondos que se compran al pedir un deseo. GO TOKYO, la guía oficial de turismo de la ciudad, habla de unos 150 puestos, y cuenta que un monje escribe un carácter sánscrito en el daruma nuevo. Se llega en autobús desde las estaciones Chofu, Mitaka o Kichijoji.
                </p>

                <h3>Maratón de Tokio (domingo 7 de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La edición de 2027 tiene un cupo de 40,000 corredores. Sale a las 9:10 desde el Gobierno Metropolitano de Tokio, en Shinjuku, cinco minutos después de la carrera en silla de ruedas, y pasa por Ueno, Nihombashi, la puerta Kaminarimon de Asakusa, Ryogoku y Ginza hasta llegar a la estación de Tokio. El tiempo límite es de siete horas, hasta las 16:10.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Es un buen día para animar desde la acera y uno malo para taxis y autobuses, porque las calles del recorrido cierran durante horas. Muévete en metro y mira el mapa del recorrido en la página del maratón antes de planear Asakusa o Ginza para ese domingo.
                </p>

                <h3>Caminata sobre las brasas en el monte Takao (segundo domingo de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Yakuoin, el templo del monte Takao, celebra el <strong className="text-foreground">Hiwatari-sai</strong> (火渡り祭) cada segundo domingo de marzo, que en 2027 es el 14. Los monjes de montaña rezan alrededor de una gran hoguera y después cruzan descalzos las brasas; cuando el fuego se apaga, el público también puede cruzar. En 2026, el templo repartió pulseras desde las 9:00 a las primeras 1,000 personas que querían caminar, y la ceremonia empezó a las 13:00 en la explanada al pie del monte, a unos 5 minutos a pie de la estación Takaosanguchi, en la línea Keio. A quienes caminan, el templo les pide no llevar telas sintéticas, como el poliéster, porque las chispas pueden agujerearlas.
                </p>

                <h3>Danza del Dragón Dorado en Senso-ji (18 de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Según la tradición, Senso-ji nació el 18 de marzo del año 628, cuando dos pescadores sacaron del río Sumida una estatua de Kannon. Cada 18 de marzo el templo lo celebra, con una procesión de monjes por Nakamise y una ceremonia a las 14:00, y en el recinto se presenta el <strong className="text-foreground">Kinryu-no-Mai</strong> (金龍の舞), la Danza del Dragón Dorado, con un dragón de 18 metros de largo. Los horarios de la danza en 2027 aún no estaban publicados. Mi{" "}
                  <Link to="/es/blog/guia-asakusa-completa" className="text-accent hover:underline">guía completa de Asakusa</Link>
                  {" "}te ayuda a llenar el resto del día.
                </p>

                <h3>Festival de los cerezos de Ueno (suele empezar a mediados de marzo)</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El parque Ueno cuelga unos 800 faroles de papel en su paseo central y los enciende por la noche mientras florecen los cerezos. En 2026, el festival fue del 14 de marzo al 5 de abril. Las fechas pueden moverse con las flores, y las de 2027 aún no estaban anunciadas.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Qué semana elegir</span></div>
                <h2 id="section-05-consejos" className="scroll-mt-20">
                  Qué Semana de Marzo Elegir
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">Del 1 al 18 de marzo</p>
                    <h3>Ven antes si…</h3>
                    <ul>
                      <li>Prefieres evitar las multitudes, aunque te pierdas los cerezos.</li>
                      <li>Quieres ver un festival: los daruma, las brasas o el dragón.</li>
                      <li>No te molestan las noches frías.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Del 23 de marzo en adelante</p>
                    <h3>Ven después si…</h3>
                    <ul>
                      <li>Los cerezos son el motivo del viaje, o viajas en Semana Santa.</li>
                      <li>Puedes reservar hotel y guía con mucha anticipación.</li>
                      <li>Puedes quedarte hasta los primeros días de abril, por si la floración se atrasa.</li>
                    </ul>
                  </div>
                </div>
                <h3>Cuando abran los cerezos, empieza temprano</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En la última semana de marzo el sol sale antes de las 5:45, y los lugares más famosos están mucho más tranquilos a primera hora. Yo iría a uno antes del desayuno y dejaría el mediodía para un barrio al que la gente no va por los árboles.
                </p>
                <h3>Lo que este mes no está en Tokio</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Dos eventos que muchos viajeros buscan en Tokio son en Osaka. El gran torneo de sumo de marzo es allí, del 14 al 28 de marzo de 2027, y AnimeJapan, la gran feria del anime, tiene sus días abiertos al público el 27 y 28 de marzo en Intex Osaka. Mi{" "}
                  <Link to="/es/blog/sumo-tokio" className="text-accent hover:underline">guía del sumo en Tokio</Link>
                  {" "}cuenta qué puedes ver en Ryogoku aunque no haya torneo.
                </p>
                <h3>Los precios de los tours cambian el 20 de marzo</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Con los cerezos hay mucha más demanda de guías, así que mis tours cuestan un {PEAK_SEASON.surchargePercent}% más del 20 de marzo al 10 de abril. Antes del 20 de marzo se aplican los precios normales. Si quieres una fecha de finales de marzo o de Semana Santa, escríbeme lo antes posible. Y si tu viaje sigue en abril, continúa con mi guía de{" "}
                  <Link to="/es/blog/tokio-en-abril" className="text-accent hover:underline">Tokio en abril</Link>.
                </p>

                <InlineCTAEs
                  message="¿Vienes a Tokio en marzo? Cuéntame tus fechas y te propongo una ruta según la temporada."
                  linkText="Pregunta por un tour en Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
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

                <p className="text-sm text-muted-foreground leading-relaxed mt-10">
                  Fuentes, consultadas entre el 24 de diciembre de 2026 y el 2 de enero de 2027: Agencia Meteorológica de Japón, valores normales de Tokio y de los cerezos (1991–2020); Observatorio Astronómico Nacional de Japón, amanecer y puesta de sol de 2027; Oficina del Gabinete, feriados de 2027; Japan Meteorological Corporation, primer pronóstico de cerezos de 2027 (17 de diciembre de 2026); Fundación del Maratón de Tokio, información de la edición de 2027; Senso-ji, eventos anuales; Takaosan Yakuoin, Hiwatari-sai; distrito de Taito, festival de los cerezos de Ueno (fechas de 2026) y Danza del Dragón Dorado; GO TOKYO, eventos de marzo y feria de Jindaiji; Kids Web Japan, Hinamatsuri; Asociación Japonesa de Sumo, calendario de 2027; AnimeJapan 2027. Las fechas pueden cambiar, así que revisa la página del organizador antes de ir.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Temperatura media", value: "9.4 °C" },
                  { label: "Plena floración prevista", value: "Hacia el 27 de marzo" },
                  { label: "Semana Santa", value: "21 – 28 de marzo" },
                  { label: "Fin de semana largo", value: "20 – 22 de marzo" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokio en Marzo 2027: Clima, Cerezos y Semana Santa",
          datePublished: "2027-01-02",
          dateModified: "2027-01-02",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/tokio-en-marzo" },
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

export default EsTokioEnMarzo;
