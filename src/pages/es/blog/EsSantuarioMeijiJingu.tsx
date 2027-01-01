import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

// Horario de las puertas según la página oficial "How to visit" del santuario,
// revisada en diciembre de 2026. Debe coincidir con la versión en inglés.
const gateHours = [
  { month: "Enero", open: "6:40", close: "16:20" },
  { month: "Febrero", open: "6:20", close: "16:50" },
  { month: "Marzo", open: "5:40", close: "17:20" },
  { month: "Abril", open: "5:10", close: "17:50" },
  { month: "Mayo", open: "5:00", close: "18:10" },
  { month: "Junio", open: "5:00", close: "18:30" },
  { month: "Julio", open: "5:00", close: "18:20" },
  { month: "Agosto", open: "5:00", close: "18:00" },
  { month: "Septiembre", open: "5:20", close: "17:20" },
  { month: "Octubre", open: "5:40", close: "16:40" },
  { month: "Noviembre", open: "6:10", close: "16:10" },
  { month: "Diciembre", open: "6:40", close: "16:00" },
];

const faqs = [
  {
    q: "¿Cuánto cuesta entrar al santuario Meiji Jingu?",
    a: "Nada: la entrada al santuario es gratis y abre todos los días del año. Solo se paga en algunos espacios: el Museo de Meiji Jingu cuesta 1.000 yenes por adulto y el jardín interior (Gyoen) pide una contribución de 500 yenes para su mantenimiento.",
  },
  {
    q: "¿A qué hora abre y cierra Meiji Jingu?",
    a: "Abre al amanecer y cierra al atardecer, así que el horario cambia cada mes. En enero abre de 6:40 a 16:20; en junio, de 5:00 a 18:30, y en diciembre, de 6:40 a 16:00. Algunas instalaciones del recinto tienen un horario más corto, por lo general de 9:00 a 16:00.",
  },
  {
    q: "¿Cuánto tiempo necesito para visitar Meiji Jingu?",
    a: "Alrededor de 1 hora para el santuario y unas 2 horas si sumas el jardín interior y el museo, según el propio santuario. Desde cualquiera de las entradas hay unos 10 minutos a pie hasta los edificios principales, y luego hay que volver.",
  },
  {
    q: "¿Se pueden tomar fotos en Meiji Jingu?",
    a: "Sí, con límites. El santuario pide no tomar fotos frente al edificio principal, donde la gente está rezando, ni del puesto de amuletos. En el resto del recinto puedes tomar fotos para tu uso personal.",
  },
  {
    q: "¿Cuál es la estación más cercana a Meiji Jingu?",
    a: "Harajuku (JR) y Meiji-jingumae (Tokyo Metro), junto a la entrada sur. Para la entrada norte, las más cercanas son Yoyogi y Kita-sando, y para la entrada oeste, Sangubashi, de la línea Odakyu.",
  },
];

const EsSantuarioMeijiJingu = () => {
  return (
    <Layout>
      <SEO
        title="Santuario Meiji Jingu 2027: Horarios, Entrada y Qué Ver"
        description="Guía de Meiji Jingu en Tokio: horario oficial mes a mes, entrada gratis, precio del museo y del jardín, cómo rezar, reglas para fotos y cómo llegar."
        canonicalPath="/es/blog/santuario-meiji-jingu-tokio"
        hreflang={[
          { lang: "en", path: "/blog/meiji-jingu-shrine-guide" },
          { lang: "es", path: "/es/blog/santuario-meiji-jingu-tokio" },
          { lang: "x-default", path: "/blog/meiji-jingu-shrine-guide" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Santuario Meiji Jingu" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/tours/meiji-shrine-torii-gate.webp"
          imageAlt="Patio principal del santuario Meiji Jingu, en Tokio, rodeado de galerías de madera y árboles"
          eyebrow="Barrios de Tokio · Harajuku"
          title="Santuario Meiji Jingu 2027: Horarios, Etiqueta y Qué Ver"
          subtitle="El gran santuario del bosque de Tokio es gratis, abre todos los días y está al lado de la estación de Harajuku. Aquí te explico a qué hora ir y qué no perderte, con los datos oficiales del santuario."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Datos clave", href: "#section-01-datos" },
                { num: "02", label: "Horarios por mes", href: "#section-02-horarios" },
                { num: "03", label: "Qué ver", href: "#section-03-que-ver" },
                { num: "04", label: "Cómo rezar y reglas", href: "#section-04-etiqueta" },
                { num: "05", label: "Cómo llegar", href: "#section-05-llegar" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Meiji Jingu es gratis y abre todos los días, del amanecer al atardecer. Calcula una hora, o dos con el jardín y el museo.</h2>
                  <p>
                    <span className="hl-gold">En invierno las puertas cierran temprano: a las 16:00 en diciembre y a las 16:20 en enero.</span>
                  </p>
                  <p>
                    Los horarios, precios y reglas de esta guía vienen de la web oficial de Meiji Jingu, revisada en diciembre de 2026.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Meiji Jingu (明治神宮), también conocido como santuario Meiji, es el santuario sintoísta dedicado al <strong className="text-foreground">emperador Meiji y a la emperatriz Shoken</strong>. Durante el reinado de Meiji, a finales del siglo XIX, Japón se abrió al mundo y se modernizó. El santuario se fundó en 1920 y está dentro de un bosque de unas 70 hectáreas, entre Harajuku y Yoyogi.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Es un buen primer santuario para tu viaje: en una hora tranquila entiendes cómo funciona un santuario sintoísta, y al salir ya estás a un paso de Harajuku y Shibuya.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Datos clave</span></div>
                <h2 id="section-01-datos" className="scroll-mt-20">
                  Meiji Jingu de un Vistazo
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <tbody>
                      <tr><td className="scenario">Entrada al santuario</td><td>Gratis, abierto todos los días del año</td></tr>
                      <tr><td className="scenario">Horario</td><td>Del amanecer al atardecer; cambia cada mes (tabla abajo)</td></tr>
                      <tr><td className="scenario">Jardín interior (Gyoen)</td><td>500 yenes, como contribución al mantenimiento</td></tr>
                      <tr><td className="scenario">Museo de Meiji Jingu</td><td>Adultos 1.000 yenes; hasta preparatoria (bachillerato), 900 yenes. Cierra los jueves</td></tr>
                      <tr><td className="scenario">Tiempo de visita</td><td>1 hora, o 2 horas con el jardín y el museo</td></tr>
                      <tr><td className="scenario">Estaciones más cercanas</td><td>Harajuku (JR) y Meiji-jingumae (Tokyo Metro)</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El santuario no ofrece visitas guiadas propias ni tiene dónde guardar maletas. Si llevas equipaje grande, déjalo en el hotel o en los casilleros de una estación.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Horarios por mes</span></div>
                <h2 id="section-02-horarios" className="scroll-mt-20">
                  Horario de Meiji Jingu Mes a Mes
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Las puertas abren al amanecer y cierran al atardecer. Estas son las horas que publica el santuario:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Mes</th>
                        <th>Abre</th>
                        <th>Cierra</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gateHours.map((h) => (
                        <tr key={h.month}><td className="scenario">{h.month}</td><td>{h.open}</td><td>{h.close}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">En Año Nuevo es distinto:</strong> el santuario no cierra en la noche del 31 de diciembre, y del 1 al 4 de enero cierra más tarde de lo normal.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Dentro del recinto, algunas instalaciones tienen un horario más corto, por lo general de 9:00 a 16:00. El mostrador del goshuin, el sello del santuario que se escribe en un cuaderno especial, atiende desde las 9:00 hasta que cierran las puertas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong className="text-foreground">Mi consejo:</strong> ve temprano. El camino del bosque está más tranquilo en las primeras horas, y en invierno la tarde se queda corta, porque necesitas unos 10 minutos de ida y otros 10 de vuelta entre la entrada y el santuario. En los primeros días de enero llegan las mayores multitudes del año; si viajas en esas fechas, lee antes mi{" "}
                  <Link to="/es/blog/ano-nuevo-en-tokio" className="text-accent hover:underline">guía de Año Nuevo en Tokio</Link>.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Qué ver</span></div>
                <h2 id="section-03-que-ver" className="scroll-mt-20">
                  Qué Ver en Meiji Jingu
                </h2>
                <h3>El bosque y el gran torii</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Parece un bosque natural, pero se plantó a mano. Según el santuario, unos 110.000 voluntarios plantaron árboles de 234 especies donados desde todo Japón, pensando en cómo se vería el bosque 100 o 200 años después. Como se considera sagrado, no se añade ni se retira nada: los árboles que caen se quedan allí y vuelven a la tierra. Por eso se pide a los visitantes que no se salgan de los caminos.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En el camino pasas bajo el Ootorii, la gran puerta de madera, de 12 metros de alto y 17,1 de ancho. En 1966 un rayo dañó la original, de 1920. La actual se terminó en 1975 con madera de un ciprés de Taiwán de más de 1.500 años.
                </p>

                <h3>Los barriles de sake y de vino</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En el camino sur vas a ver una pared de barriles de sake envueltos en paja. Son decorativos y están vacíos: los ofrece cada año una asociación de productores de sake de todo Japón. Enfrente hay barricas de vino de Borgoña. En 2006 varias bodegas de esa región donaron una barrica cada una, y desde entonces se ofrece vino todos los años. Es un guiño al emperador Meiji, que adoptó ideas de Occidente sin dejar las tradiciones japonesas.
                </p>

                <h3>El santuario principal, los árboles sagrados y los omikuji</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En el patio principal busca el <strong className="text-foreground">Meoto Kusu</strong>, dos alcanforeros plantados cuando se fundó el santuario y unidos por una cuerda sagrada. Simbolizan el buen matrimonio, y mucha gente viene a pedir pareja. Cerca se cuelgan los ema, tablillas de madera en las que cada persona escribe su deseo o su agradecimiento.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <span className="hl-gold">Los omikuji (papelitos de la fortuna) cuestan 100 yenes y traen traducción al inglés.</span> Aquí no dicen "buena suerte" o "mala suerte": cada uno trae un waka, un poema clásico corto, escrito por el emperador Meiji o la emperatriz Shoken.
                </p>

                <h3>El jardín interior (Gyoen) y el pozo de Kiyomasa</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El jardín es más antiguo que el santuario: en el período Edo perteneció a dos familias de señores feudales, los Kato y los Ii, y después pasó a la casa imperial. Tiene unos 1.500 lirios japoneses (hanashobu) de cerca de 150 variedades, que florecen en junio. Al fondo está el pozo de Kiyomasa, un manantial del que brotan en promedio 60 litros de agua por minuto, a unos 15 °C todo el año.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>De marzo a octubre:</strong> de 9:00 a 16:30</li>
                  <li><strong>De noviembre a febrero:</strong> de 9:00 a 16:00</li>
                  <li><strong>En junio:</strong> de 8:00 a 17:00, y hasta las 18:00 los sábados y domingos</li>
                  <li><strong>Precio:</strong> 500 yenes, como contribución al mantenimiento</li>
                </ul>

                <h3>El Museo de Meiji Jingu</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Muestra objetos del emperador y la emperatriz en exposiciones que van cambiando. Abre de 10:00 a 16:30, con última entrada a las 16:00. Cierra casi todos los jueves (abre si es festivo y en alguna fecha especial) y entre una exposición y otra, así que revisa el calendario en la web del museo. Cuesta 1.000 yenes por adulto y 900 yenes para estudiantes hasta preparatoria (bachillerato); los niños que aún no van a la primaria entran gratis.
                </p>

                <InlineCTAEs
                  message="¿Quieres que un guía te explique Meiji Jingu en español?"
                  linkText="Pregunta por el tour de Shibuya y Harajuku →"
                  href={getTourContactHref("es", "shibuya-harajuku")}
                />

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Cómo rezar y reglas</span></div>
                <h2 id="section-04-etiqueta" className="scroll-mt-20">
                  Cómo Rezar y Qué Reglas Respetar
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  No hace falta ser sintoísta: el santuario recibe a personas de cualquier religión. Estos son los pasos que explica:
                </p>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>En la fuente (temizuya):</strong> enjuágate las manos, luego la boca y otra vez las manos.</li>
                  <li><strong>Frente al santuario:</strong> deja tu ofrenda en la caja y ponte derecho.</li>
                  <li><strong>Haz dos reverencias,</strong> junta las manos a la altura del pecho, <strong>da dos palmadas</strong> y, con las manos juntas, haz tu oración.</li>
                  <li><strong>Termina con una reverencia</strong> profunda.</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  También conviene conocer estas reglas antes de ir:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Fotos:</strong> no se permiten frente al edificio principal, donde la gente reza, ni del puesto de amuletos.</li>
                  <li><strong>Comida y bebida:</strong> solo en las zonas señaladas.</li>
                  <li><strong>Pagos:</strong> los restaurantes y la tienda aceptan tarjeta. El puesto de amuletos, el Kaguraden (la sala de ceremonias) y el mostrador del goshuin no, así que lleva efectivo.</li>
                  <li><strong>Bicicletas:</strong> se dejan en el estacionamiento de la entrada.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si quieres prepararte mejor, en mi{" "}
                  <Link to="/es/blog/etiqueta-templos-santuarios" className="text-accent hover:underline">guía de etiqueta en templos y santuarios</Link>
                  {" "}explico en qué se diferencian un templo budista y un santuario sintoísta.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Cómo llegar</span></div>
                <h2 id="section-05-llegar" className="scroll-mt-20">
                  Cómo Llegar y Combinarlo con Harajuku
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Hay tres entradas principales. Desde cualquiera de ellas se tarda unos 10 minutos a pie hasta los edificios del santuario:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Entrada de Harajuku (sur):</strong> junto a la estación de Harajuku (JR) y la de Meiji-jingumae (líneas Chiyoda y Fukutoshin). Es la entrada clásica.</li>
                  <li><strong>Entrada de Yoyogi (norte):</strong> cerca de las estaciones de Yoyogi y Kita-sando.</li>
                  <li><strong>Entrada de Sangubashi (oeste):</strong> cerca de la estación de Sangubashi, de la línea Odakyu.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Si alguien del grupo usa silla de ruedas, GO TOKYO, la web oficial de turismo de Tokio, indica que el santuario presta sillas de ruedas y cuenta con rampas, un elevador y baños accesibles.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El plan más fácil es entrar por Harajuku en la mañana, visitar el santuario, salir por el mismo lado y seguir a pie por la calle Takeshita hasta Shibuya. Esa segunda parte del día está en mi{" "}
                  <Link to="/es/blog/guia-shibuya-harajuku" className="text-accent hover:underline">guía de Shibuya y Harajuku</Link>. Si quieres descansar un rato, el parque Yoyogi está justo al lado.
                </p>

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
                  Fuentes, revisadas en diciembre de 2026: web oficial de Meiji Jingu (horarios, preguntas y respuestas, acceso, mapa del recinto, historia, bosque, jardín interior, omikuji, etiqueta y museo, en inglés y japonés); descripción multilingüe del jardín interior de la Agencia de Turismo de Japón; GO TOKYO, web oficial de turismo de Tokio. Los horarios y precios pueden cambiar; revisa las páginas oficiales antes de ir.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["shibuya-harajuku", "asakusa", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Entrada", value: "Gratis" },
                  { label: "Horario en enero", value: "6:40–16:20" },
                  { label: "Jardín interior", value: "500 yenes" },
                  { label: "Museo (adulto)", value: "1.000 yenes" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Santuario Meiji Jingu 2027: Horarios, Etiqueta y Qué Ver",
          datePublished: "2026-12-27",
          dateModified: "2026-12-27",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/santuario-meiji-jingu-tokio" },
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

export default EsSantuarioMeijiJingu;
