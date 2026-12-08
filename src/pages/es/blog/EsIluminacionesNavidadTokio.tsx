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
    q: "¿Cuándo están encendidas las luces de Navidad en Tokio en 2026?",
    a: "La mayoría empezó en noviembre y termina el 25 de diciembre de 2026. Keyakizaka (Roppongi Hills) va del 5 de noviembre al 25 de diciembre, de 17:00 a 22:00; la Navidad de Tokyo Midtown, del 26 de noviembre al 25 de diciembre, de 17:00 a 23:00; y el Blue Cave de Shibuya solo del 11 al 27 de diciembre, de 17:00 a 22:00. Algunas siguen en el año nuevo: Marunouchi hasta el 14 de febrero de 2027, el candelabro Baccarat de Ebisu hasta el 11 de enero y el Light Walk de Midtown hasta el 23 de febrero.",
  },
  {
    q: "¿Las iluminaciones de Tokio son gratis?",
    a: "Las de calles y plazas de esta guía (Marunouchi, Gyoko-dori, Keyakizaka, Tokyo Midtown, el Blue Cave de Shibuya y el candelabro de Ebisu) no cobran entrada. El Tokyo Christmas Market sí cobra: 1.000 yenes para adultos entre semana y 1.500 los fines de semana y festivos hasta el 23 de diciembre, y 2.000 yenes el 24 y 25. La Jewellumination de Yomiuriland está dentro de un parque de atracciones, así que necesitas entrada al parque.",
  },
  {
    q: "¿Qué iluminaciones siguen después de Navidad?",
    a: "Marunouchi Naka-dori sigue encendida hasta el 14 de febrero de 2027 (16:00–23:00, hasta medianoche en diciembre), el candelabro Baccarat de Yebisu Garden Place hasta el 11 de enero, el Light Walk de Tokyo Midtown hasta el 23 de febrero y la Jewellumination de Yomiuriland hasta el 4 de abril de 2027. Keyakizaka, la Navidad de Midtown, Gyoko-dori y los mercados navideños terminan el 25 de diciembre, y el Blue Cave el 27.",
  },
  {
    q: "¿La Navidad es festivo en Japón?",
    a: "No. El 24 y el 25 de diciembre son días laborables normales: tiendas, trenes y casi todos los lugares turísticos funcionan como siempre. En Japón la Navidad es sobre todo luces, pastel de Navidad y salir a cenar, por eso la Nochebuena y los fines de semana anteriores son las noches con más gente en las iluminaciones. La gran fiesta familiar es el Año Nuevo.",
  },
  {
    q: "¿Cuál es la mejor zona para ver luces de Navidad en una sola tarde?",
    a: "Combina dos zonas cercanas en tren. Marunouchi y Gyoko-dori están junto a la estación de Tokio, y Roppongi Hills y Tokyo Midtown están a pocos minutos a pie uno del otro alrededor de la estación de Roppongi, así que puedes ver cuatro iluminaciones en una tarde con un solo trayecto en metro.",
  },
];

const EsIluminacionesNavidadTokio = () => {
  return (
    <Layout>
      <SEO
        title="Luces de Navidad en Tokio 2026: Iluminaciones y Fechas"
        description="Dónde ver las luces de Navidad de Tokio en 2026: Marunouchi, Roppongi, Midtown, el Blue Cave de Shibuya y Ebisu, con fechas y horarios oficiales."
        canonicalPath="/es/blog/iluminaciones-navidad-tokio"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-winter-illuminations" },
          { lang: "es", path: "/es/blog/iluminaciones-navidad-tokio" },
          { lang: "x-default", path: "/blog/tokyo-winter-illuminations" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Luces de Navidad en Tokio 2026" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/night-tokyo-tower.jpg"
          imageAlt="La Torre de Tokio iluminada en naranja y blanco sobre la ciudad de noche"
          eyebrow="De temporada · Invierno"
          title="Luces de Navidad en Tokio 2026: Las Mejores Iluminaciones de Invierno"
          subtitle="Dónde ver las iluminaciones de invierno de Tokio esta temporada, cuáles terminan el día de Navidad y cuáles siguen en 2027, y cómo ver varias en una sola tarde."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "De un vistazo", href: "#section-01-de-un-vistazo" },
                { num: "02", label: "Marunouchi", href: "#section-02-marunouchi" },
                { num: "03", label: "Roppongi", href: "#section-03-roppongi" },
                { num: "04", label: "Shibuya y Ebisu", href: "#section-04-shibuya-ebisu" },
                { num: "05", label: "Mercados navideños", href: "#section-05-mercados" },
                { num: "06", label: "Cómo organizarte", href: "#section-06-consejos" },
                { num: "07", label: "Preguntas Frecuentes", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Para una tarde de luces de Navidad en Tokio, combina Marunouchi, junto a la estación de Tokio, con Keyakizaka y Tokyo Midtown en Roppongi.</h2>
                  <p>
                    <span className="hl-gold">La mayoría de las iluminaciones termina el 25 de diciembre de 2026; si llegas después de Navidad, ve a Marunouchi (hasta el 14 de febrero) o al candelabro Baccarat de Ebisu (hasta el 11 de enero).</span>
                  </p>
                  <p>
                    Las fechas y horarios de esta guía salen de la página oficial de cada organizador, revisada a principios de diciembre de 2026. Los horarios pueden cambiar por el tiempo o por eventos, así que revisa la página oficial el mismo día.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  De noviembre a febrero, los barrios de oficinas y las calles comerciales de Tokio llenan sus árboles de millones de luces LED. En japonés estas decoraciones de invierno se llaman <strong className="text-foreground">iruminēshon</strong> (イルミネーション, del inglés <em>illumination</em>), y son una de las formas más fáciles de disfrutar la ciudad en una tarde fría: casi todas están al aire libre, son gratuitas y quedan al lado de una estación.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Esta guía reúne las iluminaciones del centro de Tokio más fáciles de visitar para un viajero, los dos mercados navideños y algunas que duran más allá de Navidad. No son todas las de la ciudad, sino las que recomendaría a quien visita Tokio por primera vez.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · De un vistazo</span></div>
                <h2 id="section-01-de-un-vistazo" className="scroll-mt-20">
                  Las iluminaciones de Tokio 2026–27 de un vistazo
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Iluminación</th>
                        <th>Fechas</th>
                        <th>Horario</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Marunouchi Naka-dori</td><td className="bar-cell win">12 nov – 14 feb</td><td>16:00–23:00 (hasta las 24:00 en diciembre)</td></tr>
                      <tr><td className="scenario">Gyoko-dori</td><td>27 nov – 25 dic</td><td>16:00–24:00</td></tr>
                      <tr><td className="scenario">Keyakizaka, Roppongi Hills</td><td>5 nov – 25 dic</td><td>17:00–22:00</td></tr>
                      <tr><td className="scenario">Navidad de Tokyo Midtown</td><td>26 nov – 25 dic</td><td>17:00–23:00</td></tr>
                      <tr><td className="scenario">Light Walk de Tokyo Midtown</td><td>26 nov – 23 feb</td><td>17:00–23:00</td></tr>
                      <tr><td className="scenario">Blue Cave, Shibuya</td><td>11 dic – 27 dic</td><td>17:00–22:00</td></tr>
                      <tr><td className="scenario">Candelabro Baccarat, Ebisu</td><td>14 nov – 11 ene</td><td>11:00–23:00</td></tr>
                      <tr><td className="scenario">Jewellumination de Yomiuriland</td><td>29 oct – 4 abr</td><td>16:00–20:30 (varía)</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Las fechas van de 2026 a 2027. Fuentes: Mitsubishi Estate, Roppongi Hills, Tokyo Midtown, el comité organizador de Blue Cave SHIBUYA, Yebisu Garden Place y GO TOKYO, el sitio oficial de turismo de Tokio.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Marunouchi</span></div>
                <h2 id="section-02-marunouchi" className="scroll-mt-20">
                  Marunouchi y Gyoko-dori: dorado champán junto a la estación de Tokio
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La <strong className="text-foreground">Marunouchi Illumination</strong> (丸の内イルミネーション) convierte los árboles de Marunouchi Naka-dori, la calle de oficinas y tiendas entre la estación de Tokio y Yurakucho, en una larga avenida de luz dorada y cálida. Este año cumple su 25.ª edición. Dura hasta febrero y está junto a la estación de Tokio, así que es mi primera recomendación si solo tienes una tarde.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Fechas:</strong> del 12 de noviembre de 2026 al 14 de febrero de 2027</li>
                  <li><strong>Horario:</strong> de 16:00 a 23:00, ampliado hasta medianoche del 1 al 31 de diciembre</li>
                  <li><strong>Tamaño:</strong> unos 200 árboles y unas 572.000 luces LED color dorado champán</li>
                  <li><strong>Cómo llegar:</strong> la calle corre paralela al lado Marunouchi de la estación de Tokio, y las estaciones de Nijubashimae, Otemachi y Yurakucho quedan muy cerca</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Hasta el 25 de diciembre también se ilumina <strong className="text-foreground">Gyoko-dori</strong> (行幸通り), la amplia avenida que parte en línea recta desde la salida Marunouchi de la estación de Tokio: unos 20 árboles y 60.000 luces de 16:00 a medianoche. Va desde el edificio de ladrillo rojo de la estación hacia el Palacio Imperial, así que es un buen lugar para fotografiar la estación de noche. Si visitas la zona del palacio de día, mi{" "}
                  <Link to="/es/blog/tour-palacio-imperial-tokio-2026" className="text-accent hover:underline">guía del Palacio Imperial</Link>
                  {" "}explica qué puedes ver antes de que se enciendan las luces.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Roppongi</span></div>
                <h2 id="section-03-roppongi" className="scroll-mt-20">
                  Roppongi: Keyakizaka y Tokyo Midtown
                </h2>

                <h3>Keyakizaka, Roppongi Hills (けやき坂)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La calle en cuesta bajo Roppongi Hills se ilumina en azul y blanco ("Snow &amp; Blue") a lo largo de unos 400 metros, y desde la cuesta se ve la Torre de Tokio por encima de los árboles.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Fechas:</strong> del 5 de noviembre al 25 de diciembre de 2026</li>
                  <li><strong>Horario:</strong> de 17:00 a 22:00</li>
                  <li><strong>Tamaño:</strong> unas 970.000 luces LED</li>
                  <li><strong>Cómo llegar:</strong> a 1 minuto aproximadamente de la salida 1C de la estación de Roppongi (línea Hibiya de Tokyo Metro)</li>
                </ul>

                <h3>Tokyo Midtown (東京ミッドタウン)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A pocos minutos a pie, <strong className="text-foreground">MIDTOWN CHRISTMAS 2026</strong> llena el césped y el jardín de Tokyo Midtown con tres montajes gratuitos:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Midwinter Lights:</strong> un espectáculo de luces de unos cuatro minutos en Midtown Garden, del 26 de noviembre al 25 de diciembre, de 17:00 a 23:00. Hasta el 20 de diciembre, el espectáculo incluye pompas de jabón</li>
                  <li><strong>The Dreaming Tree:</strong> un abeto natural decorado como árbol de Navidad, con las mismas fechas y horario</li>
                  <li><strong>Light Walk (光の散歩道):</strong> un paseo iluminado por el jardín que dura más, hasta el 23 de febrero de 2027, de 17:00 a 23:00, con efectos de luz a la hora en punto y a la media</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Del 5 de diciembre al 23 de febrero (cerrada el 1 de enero), el césped se convierte además en una <strong className="text-foreground">pista de hielo</strong> al aire libre, abierta de 11:00 a 21:00 con última entrada a las 20:00. Los adultos pagan 2.000 yenes entre semana (2.300 en el periodo de fiestas, del 12 de diciembre al 3 de enero) y los niños 1.400 yenes (1.700), más 500 yenes por el alquiler de patines.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong>Cómo llegar:</strong> Tokyo Midtown conecta directamente con la estación de Roppongi de la línea Toei Oedo (salida 8) y, por pasaje subterráneo, con la estación de Roppongi de la línea Hibiya. La estación de Nogizaka (línea Chiyoda) está a unos 3 minutos.
                </p>

                <InlineCTAEs
                  message="¿Quieres conocer Tokio de noche con un guía con licencia que habla español, de las luces a los callejones de izakayas?"
                  linkText="Consulta un tour nocturno →"
                  href={getTourContactHref("es", "tokyo-night-tour")}
                />

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Shibuya y Ebisu</span></div>
                <h2 id="section-04-shibuya-ebisu" className="scroll-mt-20">
                  El Blue Cave de Shibuya y el candelabro de Ebisu
                </h2>

                <h3>Blue Cave SHIBUYA (青の洞窟 SHIBUYA)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Durante unos pocos días de diciembre, unas 500.000 luces azules cubren los árboles desde Shibuya Koen-dori hasta la avenida de zelkovas del parque Yoyogi, y pasear por ahí es como atravesar un túnel azul brillante.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Fechas:</strong> del 11 al 27 de diciembre de 2026, solo 17 días</li>
                  <li><strong>Horario:</strong> de 17:00 a 22:00; los organizadores avisan que el horario puede cambiar si llueve</li>
                  <li><strong>Cómo llegar:</strong> a unos 10 minutos a pie de la estación JR de Harajuku o de la estación de Meiji-jingumae, o subiendo por Koen-dori desde Shibuya</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Como dura poco y está en pleno centro, las tardes de fin de semana se llenan. Si vas a pasar el día por la zona, mi{" "}
                  <Link to="/es/blog/guia-shibuya-harajuku" className="text-accent hover:underline">guía de Shibuya y Harajuku</Link>
                  {" "}cuenta qué ver antes de que oscurezca.
                </p>

                <h3>Baccarat ETERNAL LIGHTS, Yebisu Garden Place</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En la plaza central de Yebisu Garden Place cuelga uno de los candelabros Baccarat más grandes del mundo: unos 5 metros de alto y 3 de ancho, con 8.500 piezas de cristal y 250 luces. Es el 27.º invierno que se expone.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Fechas:</strong> del 14 de noviembre de 2026 al 11 de enero de 2027</li>
                  <li><strong>Horario:</strong> de 11:00 a 23:00, así que también puedes verlo de día</li>
                  <li><strong>Cómo llegar:</strong> a unos 5 minutos de la salida Este de la estación JR de Ebisu por el Yebisu Skywalk, un pasillo rodante cubierto</li>
                </ul>

                <h3>Más lejos: la Jewellumination de Yomiuriland</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si prefieres un gran espectáculo en vez de un paseo por la ciudad, <strong className="text-foreground">Yomiuriland</strong>, un parque de atracciones en las afueras del oeste de Tokio, enciende su Jewellumination de colores de piedras preciosas del 29 de octubre de 2026 al 4 de abril de 2027, de 16:00 a 20:30 (el horario varía según la fecha y el parque tiene días de cierre irregulares). Toma la línea Keio hasta la estación de Keio-Yomiuri-Land y sube en el teleférico Sky Shuttle, unos 5 a 10 minutos. Está dentro del parque, así que revisa el precio de la entrada en el sitio oficial de Yomiuriland antes de ir.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Mercados navideños</span></div>
                <h2 id="section-05-mercados" className="scroll-mt-20">
                  Tokyo Christmas Market: Shin-Toyosu y el parque Shiba
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">Tokyo Christmas Market</strong> (東京クリスマスマーケット) es un mercado navideño de estilo europeo, con puestos de comida y regalos, que este año se celebra en dos lugares. A diferencia de las iluminaciones, cobra entrada.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Shin-Toyosu:</strong> del 20 de noviembre al 25 de diciembre, de 11:00 a 21:30 (última entrada a las 20:30). A unos 2 minutos de la estación de Shin-Toyosu de la línea Yurikamome</li>
                  <li><strong>Parque Shiba:</strong> del 4 al 25 de diciembre, de 11:00 a 22:00 (última entrada a las 21:00). A 1 minuto aproximadamente de la salida A6 de la estación de Onarimon (línea Toei Mita). Los organizadores aclaran que la estación de Shibakoen no es la más cercana</li>
                  <li><strong>Entrada (en ambos lugares):</strong> adultos 1.000 yenes entre semana y 1.500 los fines de semana y festivos hasta el 23 de diciembre, y 2.000 yenes el 24 y 25. Niños de primaria 500 yenes (1.000 el 24 y 25); niños en edad preescolar, gratis</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ninguno de los dos tiene estacionamiento. El del parque Shiba está junto a la Torre de Tokio, así que de noche es el más fotogénico.
                </p>

                {/* Sección 06 */}
                <div className="section-eyebrow"><span>Sección 06 · Cómo organizarte</span></div>
                <h2 id="section-06-consejos" className="scroll-mt-20">
                  Cómo organizar tu tarde
                </h2>
                <h3>En Japón la Navidad es una salida, no un festivo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El 24 y el 25 de diciembre son días laborables normales en Japón. Las tiendas y los trenes funcionan como siempre, y la Navidad consiste sobre todo en luces, pastel de Navidad y una salida en pareja o con amigos. Por eso <strong className="text-foreground">la Nochebuena y los fines de semana de diciembre son las noches con más gente</strong> en las iluminaciones. Una tarde entre semana a principios de diciembre es mucho más tranquila.
                </p>
                <h3>Una tarde sencilla en dos zonas</h3>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Desde las 16:00, Marunouchi:</strong> recorre Naka-dori desde el lado de la estación de Tokio y vuelve por Gyoko-dori para ver la estación iluminada (hasta el 25 de diciembre)</li>
                  <li><strong>Metro a Roppongi:</strong> desde Hibiya o Kasumigaseki, la línea Hibiya va directa a la estación de Roppongi</li>
                  <li><strong>Desde las 17:00, Roppongi:</strong> primero Keyakizaka (salida 1C), luego camina hasta Tokyo Midtown para el espectáculo de luces y quédate a cenar por la zona</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Abrígate bien: vas a pasar un par de horas de pie y caminando al aire libre. Si quieres que las luces formen parte de una noche más completa, mi{" "}
                  <Link to="/es/blog/mejor-tour-nocturno-tokio-2026" className="text-accent hover:underline">guía de tours nocturnos por Tokio</Link>
                  {" "}compara las opciones.
                </p>
                <h3>¿Llegas después de Navidad?</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Casi todas las iluminaciones se apagan el 25 de diciembre, pero Marunouchi, el candelabro de Ebisu, el Light Walk de Midtown y Yomiuriland siguen en 2027. Y si vas a estar en Tokio en el cambio de año, mi{" "}
                  <Link to="/es/blog/ano-nuevo-en-tokio" className="text-accent hover:underline">guía de Año Nuevo en Tokio</Link>
                  {" "}explica el hatsumode, los trenes y qué cierra.
                </p>

                <InlineCTAEs
                  message="¿Estarás en Tokio en diciembre y quieres un día organizado en torno a las luces y lo que está abierto?"
                  linkText="Consulta un día a medida →"
                  href={getTourContactHref("es", "custom")}
                />

                {/* Sección 07 */}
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
                  <RelatedTourCards tourIds={["tokyo-night-tour", "imperial-palace", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Casi todas terminan", value: "25 dic 2026" },
                  { label: "Luces de Marunouchi", value: "Hasta el 14 feb 2027" },
                  { label: "Noche con más gente", value: "24 dic" },
                  { label: "Precio", value: "Calles y plazas, gratis" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Luces de Navidad en Tokio 2026: Las Mejores Iluminaciones de Invierno",
          datePublished: "2026-12-09",
          dateModified: "2026-12-09",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/iluminaciones-navidad-tokio" },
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

export default EsIluminacionesNavidadTokio;
