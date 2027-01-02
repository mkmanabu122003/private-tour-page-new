import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

// Precios, horarios y tarifas revisados el 30 y 31 de diciembre de 2026
// (ver la nota de fuentes al final del artículo).
const faqs = [
  {
    q: "¿Se pueden visitar Harajuku, Shibuya y Shinjuku en un solo día?",
    a: "Sí. Están en la misma línea de tren, la JR Yamanote: de Shinjuku a Harajuku son unos 5 minutos y de Harajuku a Shibuya, unos 3. Un orden que funciona es Shinjuku por la mañana, Harajuku al mediodía y Shibuya desde media tarde. Si quieres ver los bares de Golden Gai, vuelve a Shinjuku por la noche: la mayoría abre hacia las 20:00.",
  },
  {
    q: "¿Es mejor alojarse en Shinjuku o en Shibuya?",
    a: "Shinjuku es más práctico para moverte: tiene muchas líneas de tren y metro, trenes directos al aeropuerto de Narita y autobuses a otras regiones. Shibuya conviene si quieres salir de noche y tener cerca tiendas y restaurantes modernos. Harajuku es más tranquilo por la noche y tiene menos hoteles, así que lo dejaría como visita de día.",
  },
  {
    q: "¿Cuánto cuesta ir en tren entre Harajuku, Shibuya y Shinjuku?",
    a: "En la línea JR Yamanote, Shinjuku–Harajuku y Harajuku–Shibuya cuestan 160 yenes cada tramo (155 con tarjeta IC), y Shinjuku–Shibuya, 200 yenes (199 con tarjeta IC). Son tarifas de adulto por trayecto, vigentes desde marzo de 2026.",
  },
  {
    q: "¿Hay que reservar Shibuya Sky?",
    a: "Sí, sobre todo si quieres subir al atardecer. Las entradas salen a la venta en la web oficial dos semanas antes, a medianoche hora de Japón, y cuestan 2.700 yenes por adulto si entras antes de las 15:00 y 3.400 yenes desde las 15:00. Si un horario se agota en la web, tampoco se vende en la taquilla.",
  },
  {
    q: "¿Es seguro Kabukicho de noche?",
    a: "En general sí, si caminas por las calles principales. El riesgo real es la gente que ofrece bares baratos en la calle: suelen llevarte a locales con cuentas infladas. No sigas a nadie y entra solo en sitios con los precios a la vista.",
  },
];

const EsHarajukuShibuyaShinjuku = () => {
  return (
    <Layout>
      <SEO
        title="Harajuku, Shibuya o Shinjuku: ¿Cuál Elegir en 2027?"
        description="Harajuku, Shibuya o Shinjuku: compara ambiente, tiempo, precios oficiales y vida nocturna, y mira cómo combinar los tres barrios en un solo día."
        canonicalPath="/es/blog/harajuku-shibuya-shinjuku"
        hreflang={[
          { lang: "en", path: "/blog/harajuku-vs-shibuya-vs-shinjuku" },
          { lang: "es", path: "/es/blog/harajuku-shibuya-shinjuku" },
          { lang: "x-default", path: "/blog/harajuku-vs-shibuya-vs-shinjuku" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Harajuku, Shibuya o Shinjuku" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/tours/shibuya-scramble-crossing.webp"
          imageAlt="Peatones en el cruce de Shibuya, en Tokio"
          eyebrow="Guías de Barrios de Tokio"
          title="Harajuku, Shibuya o Shinjuku: ¿Cuál Elegir?"
          subtitle="Tres barrios famosos en la misma línea de tren, a pocos minutos uno de otro. Más que elegir uno, se trata de decidir cuánto tiempo darle a cada uno y en qué orden."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Comparativa rápida", href: "#section-01-comparativa" },
                { num: "02", label: "Cómo se conectan", href: "#section-02-conexion" },
                { num: "03", label: "Harajuku", href: "#section-03-harajuku" },
                { num: "04", label: "Shibuya", href: "#section-04-shibuya" },
                { num: "05", label: "Shinjuku", href: "#section-05-shinjuku" },
                { num: "06", label: "Según tu tiempo", href: "#section-06-tiempo" },
                { num: "07", label: "Preguntas Frecuentes", href: "#section-07-faq" },
              ]} />

              <article>
                <p className="text-sm text-muted-foreground mb-8">Última actualización: diciembre de 2026</p>

                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Shibuya si solo tienes una tarde, Shinjuku para la noche y Harajuku como parada corta de día.</h2>
                  <p>
                    <span className="hl-gold">Los tres están en la línea JR Yamanote, y de Shinjuku a Shibuya hay unos 7 minutos: con un día entero puedes ver los tres.</span>
                  </p>
                  <p>
                    Abajo tienes la comparación, las tarifas de tren, los precios y horarios oficiales de los miradores y jardines, y un orden para 2 horas, 4 horas o un día completo.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Harajuku, Shibuya y Shinjuku aparecen en casi todos los itinerarios de Tokio, y a menudo se tratan como si fueran lo mismo: tres barrios modernos, con neones y mucha gente. En realidad piden ritmos distintos. <strong className="text-foreground">Harajuku</strong> se recorre en una o dos horas, <strong className="text-foreground">Shibuya</strong> mejora al caer la tarde y <strong className="text-foreground">Shinjuku</strong> da para un día entero, con jardín por la mañana y bares por la noche.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Para esta guía revisé precios y horarios el 30 y 31 de diciembre de 2026, en las páginas oficiales y en las demás fuentes que cito al final. Los precios son por adulto.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Comparativa rápida</span></div>
                <h2 id="section-01-comparativa" className="scroll-mt-20">
                  Harajuku, Shibuya y Shinjuku en una Tabla
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Harajuku</th>
                        <th>Shibuya</th>
                        <th>Shinjuku</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Ambiente</td><td>Moda joven y un gran santuario</td><td>Pantallas, compras, miradores</td><td>De todo: jardín, rascacielos, bares</td></tr>
                      <tr><td className="scenario">Tiempo</td><td>1,5 a 3 horas</td><td>3 a 5 horas</td><td>4 horas o más</td></tr>
                      <tr><td className="scenario">Mejor momento</td><td>Mañana o mediodía</td><td>Tarde y anochecer</td><td>Mañana y noche</td></tr>
                      <tr><td className="scenario">Lo más famoso</td><td>Calle Takeshita</td><td>El cruce de Shibuya</td><td>Golden Gai y Kabukicho</td></tr>
                      <tr><td className="scenario">Gratis</td><td>Santuario Meiji</td><td>El cruce y Hachiko</td><td>Mirador del Gobierno de Tokio</td></tr>
                      <tr><td className="scenario">De pago</td><td>Jardín interior de Meiji, 500 yenes</td><td>Shibuya Sky, 2.700 a 3.400 yenes</td><td>Shinjuku Gyoen, 500 yenes</td></tr>
                      <tr><td className="scenario">De noche</td><td>Casi todo cierra temprano</td><td>Bares y discotecas</td><td>Muchísima oferta: bares, izakayas, karaoke</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  El tiempo y el mejor momento son mi recomendación; los precios son los oficiales (Shibuya Sky, con compra en la web).
                </p>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">Primera vez, poco tiempo</p>
                    <h3>Elige Shibuya si…</h3>
                    <ul>
                      <li>Solo tienes una tarde para ver el Tokio moderno.</li>
                      <li>Quieres fotos del cruce y un mirador al atardecer.</li>
                      <li>Te interesan las compras de moda.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Más tiempo o más noche</p>
                    <h3>Elige Shinjuku si…</h3>
                    <ul>
                      <li>Lo que más te interesa es cenar y salir de noche.</li>
                      <li>Quieres combinar un jardín, una vista gratis y bares en el mismo barrio.</li>
                      <li>Ya conoces Shibuya o tienes varios días en Tokio.</li>
                    </ul>
                  </div>
                </div>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Cómo se conectan</span></div>
                <h2 id="section-02-conexion" className="scroll-mt-20">
                  Cómo Ir de un Barrio a Otro
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Las tres estaciones están en el lado oeste de la línea JR Yamanote, el tren que da la vuelta al centro de Tokio. Viniendo desde el norte, el orden es Shinjuku, Yoyogi, Harajuku y Shibuya.
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Trayecto (JR Yamanote)</th>
                        <th>Tiempo</th>
                        <th>Boleto</th>
                        <th>Tarjeta IC</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Shinjuku – Harajuku (2 paradas)</td><td>Unos 5 min</td><td>160 yenes</td><td>155 yenes</td></tr>
                      <tr><td className="scenario">Harajuku – Shibuya (1 parada)</td><td>Unos 3 min</td><td>160 yenes</td><td>155 yenes</td></tr>
                      <tr><td className="scenario">Shinjuku – Shibuya (3 paradas)</td><td>Unos 7 min</td><td>200 yenes</td><td>199 yenes</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Son las tarifas nuevas de JR East, vigentes desde el 14 de marzo de 2026. Si lees en otra guía que Shinjuku–Shibuya cuesta menos, seguramente usa la tarifa anterior.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Entre Harajuku y Shibuya te recomiendo caminar: por <strong className="text-foreground">Cat Street</strong> son unos 25 minutos entre tiendas pequeñas y cafés. De Shinjuku a Harajuku hay algo más de 2 km; el paseo bonito es por el bosque del santuario Meiji, entrando por el lado de Yoyogi. Calcula entre 35 y 40 minutos y hazlo de día, porque las puertas cierran al ponerse el sol.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Harajuku</span></div>
                <h2 id="section-03-harajuku" className="scroll-mt-20">
                  Harajuku: Moda Joven y un Santuario en el Bosque
                </h2>
                <h3>Calle Takeshita</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Es la calle de las crepas, los algodones de azúcar gigantes y las tiendas de moda juvenil. Mide unos 350 metros y va de la estación de Harajuku a la avenida Meiji. De 11:00 a 18:00 se cierra al tráfico y es toda para los peatones; a esas horas también está más llena. Con 30 a 60 minutos basta. Si no te gustan las multitudes, evita las tardes de fin de semana.
                </p>
                <h3>Santuario Meiji</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Al otro lado de la estación empieza el bosque de <strong className="text-foreground">Meiji Jingu</strong>, el santuario dedicado al emperador Meiji y a la emperatriz Shoken, fundado en 1920. La entrada es gratis; el jardín interior pide una contribución de 500 yenes. Abre al amanecer y cierra al atardecer, así que el horario cambia cada mes: de 6:40 a 16:20 en enero y de 5:00 a 18:30 en junio. Desde la entrada hasta el edificio principal hay unos 10 minutos a pie. En invierno, ve por la mañana.
                </p>
                <h3>Omotesando y Cat Street</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Omotesando es la avenida arbolada de las grandes marcas, y también un paseo de arquitectura: el edificio de Dior es de SANAA, el centro comercial Omotesando Hills es de Tadao Ando y el edificio de hormigón con forma de ramas, construido para Tod's, es de Toyo Ito. De ahí sale Cat Street, la calle peatonal por la que llegas a Shibuya sin tomar el tren.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Shibuya</span></div>
                <h2 id="section-04-shibuya" className="scroll-mt-20">
                  Shibuya: el Cruce, las Vistas y la Tarde
                </h2>
                <h3>El cruce de Shibuya</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En las horas de más gente cruzan hasta unas 3.000 personas con cada semáforo en verde, según la asociación de comerciantes de Center-gai. Verlo y cruzarlo es gratis. Para mirarlo desde arriba hay dos opciones sencillas: el Starbucks del segundo piso del edificio Tsutaya, con una bebida, o <strong className="text-foreground">Crossing View</strong>, la azotea de MAGNET by SHIBUYA109, que cuesta 1.800 yenes con una bebida incluida y abre de 10:00 a 22:00 (última entrada a las 21:30).
                </p>
                <h3>Shibuya Sky</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Es el mirador al aire libre de Shibuya Scramble Square, a 229 metros de altura. En la web oficial cuesta:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Entrada antes de las 15:00:</strong> 2.700 yenes</li>
                  <li><strong>Entrada desde las 15:00:</strong> 3.400 yenes</li>
                  <li><strong>En la taquilla, si quedan:</strong> 3.000 y 3.700 yenes</li>
                  <li><strong>Horario:</strong> de 10:00 a 22:30, última entrada a las 21:20</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <span className="hl-gold">Las entradas salen a la venta dos semanas antes, a medianoche hora de Japón. En España y en América Latina todavía es el día anterior: por ejemplo, las 9:00 en Ciudad de México y las 16:00 en Madrid en horario de invierno.</span> Los horarios del atardecer son los primeros en agotarse. Con lluvia o viento fuerte la azotea cierra, y una vez dentro no devuelven el dinero. En enero de 2027 el mirador cierra el día 1 y el día 19.
                </p>
                <h3>La noche en Shibuya</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Las calles alrededor de Center-gai y Dogenzaka concentran izakayas, bares y discotecas. Más tranquilo es <strong className="text-foreground">Nonbei Yokocho</strong>, un callejón con unos 38 bares muy pequeños junto a las vías del tren. Una norma que sorprende a muchos viajeros: en las calles cercanas a la estación está prohibido beber alcohol todos los días de 18:00 a 5:00. Bebe dentro de los bares.
                </p>

                <InlineCTAEs
                  message="¿Quieres recorrer Shibuya y Harajuku con un guía con licencia, en español y a tu ritmo?"
                  linkText="Ver el tour privado por Shibuya y Harajuku →"
                  href="/es/tours/shibuya-harajuku"
                />

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Shinjuku</span></div>
                <h2 id="section-05-shinjuku" className="scroll-mt-20">
                  Shinjuku: Jardín de Día, Bares de Noche
                </h2>
                <h3>Shinjuku Gyoen</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Un antiguo jardín imperial de 58 hectáreas con zonas de estilo japonés, inglés y francés. Cuesta <strong className="text-foreground">500 yenes</strong> y abre siempre a las 9:00, pero la hora de cierre cambia con la temporada:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Del 1 de octubre al 14 de marzo:</strong> hasta las 16:30</li>
                  <li><strong>Del 15 de marzo al 30 de septiembre:</strong> hasta las 18:00 (salvo el período siguiente)</li>
                  <li><strong>Del 11 de junio al 31 de julio:</strong> hasta las 19:00</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La última entrada es 30 minutos antes. Cierra los lunes (o el siguiente día laborable, si el lunes es feriado) y del 29 de diciembre al 3 de enero. Del 25 de marzo al 24 de abril, la época de los cerezos, abre todos los días, aunque los fines de semana puede pedir reserva previa.
                </p>
                <h3>El mirador gratuito del Gobierno Metropolitano</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En el piso 45, a 202 metros de altura, hay dos miradores <strong className="text-foreground">gratis</strong>. El sur abre de 9:30 a 22:00 (última entrada a las 21:30) y cierra el primer y el tercer martes del mes. El norte abre de 9:30 a 17:30 (última entrada a las 17:00) y cierra el segundo y el cuarto lunes; los días en que cierra el sur, abre hasta las 22:00. Si ese día es feriado, el cierre pasa al siguiente día laborable. Los dos cierran del 29 al 31 de diciembre y el 2 y 3 de enero. En los días despejados se ve el Monte Fuji hacia el oeste.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Por la noche, la fachada del edificio se convierte en pantalla: es un espectáculo gratis de proyecciones, todos los días si el clima lo permite. En enero de 2027 empieza a las 17:30 y en febrero a las 18:00; el último pase es a las 21:30.
                </p>
                <h3>Omoide Yokocho, Kabukicho y Golden Gai</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Omoide Yokocho</strong>, a unos 2 minutos de la salida oeste, es un callejón de brochetas y ramen que nació de los puestos callejeros de la posguerra. <strong className="text-foreground">Kabukicho</strong> es el gran barrio de ocio nocturno, con su arco de neón y la cabeza de Godzilla. Y <strong className="text-foreground">Golden Gai</strong> son seis callejones con unos 280 bares diminutos; en muchos caben cinco o seis personas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En Golden Gai la mayoría de los bares abre hacia las 20:00, y muchos cobran un cargo por asiento, normalmente entre 500 y 1.000 yenes. Pregunta el precio antes de sentarte y ve en grupo pequeño. La oficina de turismo de Tokio recuerda tres normas: no fumar ni beber en los callejones, y pedir permiso antes de tomar fotos. Tienes más detalles en mi{" "}
                  <Link to="/es/blog/guia-shinjuku" className="text-accent hover:underline">guía de Shinjuku</Link>.
                </p>

                {/* Sección 06 */}
                <div className="section-eyebrow"><span>Sección 06 · Según tu tiempo</span></div>
                <h2 id="section-06-tiempo" className="scroll-mt-20">
                  Qué Hacer Según el Tiempo que Tengas
                </h2>
                <h3>2 horas: solo Shibuya</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El cruce, la estatua de Hachiko y un mirador. Si consigues entrada para Shibuya Sky al atardecer, ajusta el resto a esa hora.
                </p>
                <h3>4 horas: Harajuku y Shibuya a pie</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Empieza en el santuario Meiji, sigue por la calle Takeshita, baja por Cat Street y termina en Shibuya al anochecer. Es la combinación que más rinde para una primera visita, y casi no necesitas tren. En mi{" "}
                  <Link to="/es/blog/guia-shibuya-harajuku" className="text-accent hover:underline">guía de Shibuya y Harajuku</Link>
                  {" "}están las paradas intermedias.
                </p>
                <h3>Un día completo: los tres</h3>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>9:00, Shinjuku:</strong> Shinjuku Gyoen a la hora de abrir, o el mirador gratuito desde las 9:30 si el jardín está cerrado.</li>
                  <li><strong>Mediodía, Harajuku:</strong> santuario Meiji y calle Takeshita.</li>
                  <li><strong>Media tarde, Shibuya:</strong> bajas por Cat Street, ves el cruce y subes a un mirador al atardecer.</li>
                  <li><strong>Noche, Shinjuku:</strong> cena en Omoide Yokocho y una copa en Golden Gai.</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Es un día largo, con mucha caminata. Si viajas con niños o con personas mayores, quita la noche en Shinjuku y déjala para otro día. Para repartir el resto del viaje, mira mi{" "}
                  <Link to="/es/blog/itinerario-tokio-3-dias" className="text-accent hover:underline">itinerario de 3 días en Tokio</Link>
                  {" "}y, si todavía no tienes hotel, la guía de{" "}
                  <Link to="/es/blog/donde-alojarse-en-tokio" className="text-accent hover:underline">dónde alojarse en Tokio</Link>.
                </p>

                <InlineCTAEs
                  message="¿Quieres ver los tres barrios en un día sin perder tiempo en las estaciones? Te preparo una ruta a medida."
                  linkText="Pide tu itinerario a medida →"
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

                <p className="text-sm text-muted-foreground leading-relaxed mt-10">
                  Fuentes consultadas el 30 y 31 de diciembre de 2026: Shibuya Sky, entradas, horario y avisos de cierre; MAGNET by SHIBUYA109, Crossing View; Gobierno Metropolitano de Tokio, miradores; Tokyo Night &amp; Light, horario de proyecciones; Shinjuku Gyoen (Ministerio de Medio Ambiente y Fundación del Jardín Nacional), horarios y precios; JR East, tarifas desde el 14 de marzo de 2026, y Ekitan, tiempos y tarifas entre estaciones; GO TOKYO, calle Takeshita y Golden Gai; Nippon.com, Golden Gai y norma sobre el alcohol en las calles de Shibuya; Shibuya Keizai Shimbun, zona de esa norma; JNTO, mapa de arquitectura de Omotesando. La cifra de peatones del cruce es de la asociación de Center-gai (2016), citada por la prensa japonesa. Los horarios de Meiji Jingu vienen de su página oficial, revisada en diciembre de 2026. Los precios pueden cambiar; revisa la página de cada lugar antes de ir.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["shibuya-harajuku", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Una tarde", value: "Shibuya" },
                  { label: "De noche", value: "Shinjuku" },
                  { label: "Parada corta", value: "Harajuku" },
                  { label: "Shinjuku–Shibuya", value: "7 min, 200 yenes" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Harajuku, Shibuya o Shinjuku: ¿Cuál Elegir?",
          datePublished: "2026-12-31",
          dateModified: "2026-12-31",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/harajuku-shibuya-shinjuku" },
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

export default EsHarajukuShibuyaShinjuku;
