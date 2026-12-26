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
    q: "¿Tokio está abierto el 1 de enero?",
    a: "Los santuarios y templos están en su momento de más gente y los trenes funcionan con horario de festivo, pero buena parte de la ciudad se toma un descanso. Las oficinas públicas cierran del 29 de diciembre al 3 de enero y los bancos del 31 de diciembre al 3 de enero, muchos museos cierran algunos días y algunos grandes almacenes cierran el 1 de enero y vuelven a abrir el 2 con sus primeras rebajas del año.",
  },
  {
    q: "¿Dónde hacer el hatsumode en Tokio?",
    a: "Los dos grandes son el santuario Meiji Jingu y el templo Senso-ji. Meiji Jingu abre toda la noche del 31 de diciembre y recibe varios millones de visitantes entre el 31 de diciembre y el 3 de enero; en Senso-ji las oraciones de Año Nuevo empiezan a medianoche. Si prefieres algo más tranquilo, ve a partir del 4 de enero o temprano por la mañana: el hatsumode sigue durante buena parte de enero.",
  },
  {
    q: "¿Funcionan los trenes toda la noche en Nochevieja?",
    a: "No todos. Para 2026–27, JR East pone trenes extra de madrugada en seis líneas de la zona de Tokio; la línea Yamanote circula aproximadamente de 1:00 a 4:50. Tokyo Metro y el metro Toei no tendrán servicio nocturno ni retrasarán su último tren, y del 30 de diciembre al 3 de enero funcionan con horario de sábados y festivos.",
  },
  {
    q: "¿Cuándo es el saludo de Año Nuevo en el Palacio Imperial en 2027?",
    a: "El Saludo de Año Nuevo al público es el sábado 2 de enero de 2027. Se entra por la Puerta Principal de 9:30 a 14:10, con revisión de bolsos, y el Emperador y la Emperatriz saldrán al balcón unas cinco veces entre las 10:10 y las 14:20. Es gratuito.",
  },
  {
    q: "¿Abren los mercados de Tsukiji y Toyosu en Año Nuevo?",
    a: "La sección de pescado del mercado de Toyosu abre hasta el 30 de diciembre, cierra del 31 de diciembre al 4 de enero y vuelve a abrir el 5 de enero de 2027. En el mercado exterior de Tsukiji cada tienda decide sus días, así que revisa el calendario oficial del mercado antes de ir.",
  },
];

const EsAnoNuevoEnTokio = () => {
  return (
    <Layout>
      <SEO
        title="Año Nuevo en Tokio 2027: Hatsumode y Qué Abre"
        description="¿Pasas el Año Nuevo 2026–27 en Tokio? Un guía con licencia explica el hatsumode en Meiji Jingu y Senso-ji, el saludo del 2 de enero, trenes y qué cierra."
        canonicalPath="/es/blog/ano-nuevo-en-tokio"
        hreflang={[
          { lang: "en", path: "/blog/new-year-in-tokyo" },
          { lang: "es", path: "/es/blog/ano-nuevo-en-tokio" },
          { lang: "x-default", path: "/blog/new-year-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Año Nuevo en Tokio 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/tours/asakusa-kaminarimon-gate.webp"
          imageAlt="La puerta Kaminarimon, con su gran farol rojo, a la entrada del templo Senso-ji en Asakusa"
          eyebrow="De temporada · Año Nuevo"
          title="Año Nuevo en Tokio 2027: Hatsumode, Trenes y Qué Está Abierto"
          subtitle="Cómo organizar tus días en Tokio entre el 28 de diciembre y el 4 de enero: la primera visita del año al santuario, la noche del 31, el saludo del Emperador el 2 de enero y los cierres que sorprenden a los viajeros."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc
                label="En esta página"
                items={[
                  { num: "01", label: "Día a día", href: "#section-01-dia-a-dia" },
                  { num: "02", label: "Hatsumode", href: "#section-02-hatsumode" },
                  { num: "03", label: "La noche del 31", href: "#section-03-nochevieja" },
                  { num: "04", label: "Saludo del 2 de enero", href: "#section-04-saludo" },
                  { num: "05", label: "¿Abierto o cerrado?", href: "#section-05-abierto-cerrado" },
                  { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
                ]}
              />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Tokio no se apaga en Año Nuevo, pero cambia de ritmo: los santuarios y templos se llenan, mientras oficinas, bancos, muchos museos y algunas tiendas cierran unos días.</h2>
                  <p>
                    <span className="hl-gold">Deja las visitas normales para el 28–30 de diciembre y a partir del 4 de enero, y reserva del 31 de diciembre al 3 de enero para el hatsumode, el saludo del 2 de enero en el Palacio Imperial y la comida de Año Nuevo.</span>
                  </p>
                  <p>
                    Las fechas de esta guía son para las fiestas de 2026–27 y salen de las páginas oficiales. Cuando un lugar aún no ha publicado su información de 2027, lo indico.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  El Año Nuevo (shōgatsu) es la fiesta familiar más importante de Japón, algo así como la Navidad en muchos países hispanohablantes. Mucha gente se va de Tokio a visitar a su familia, los barrios de oficinas se quedan en silencio y los santuarios y templos se convierten en los lugares más concurridos del país. Para el viajero es una oportunidad poco común de ver una tradición en la que participa casi todo Japón, siempre que sepas qué días cierran las cosas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Esta guía repasa las fiestas día a día y luego explica dónde hacer el hatsumode (la primera visita del año a un santuario o templo), qué pasa la noche del 31 y qué está abierto o cerrado.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Día a día</span></div>
                <h2 id="section-01-dia-a-dia" className="scroll-mt-20">
                  El Año Nuevo en Tokio, día a día (2026–27)
                </h2>
                <div className="overflow-x-auto mb-8">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Fecha</th>
                        <th>Qué pasa</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Lun 28 dic</td><td>Los Jardines del Este del Palacio Imperial cierran hasta el 4 de enero. El Museo Nacional de Tokio está cerrado del 26 al 31 de diciembre</td></tr>
                      <tr><td className="scenario">Mar 29 dic</td><td>Las oficinas públicas cierran hasta el 3 de enero</td></tr>
                      <tr><td className="scenario">Mié 30 dic</td><td>Tokyo Metro, el metro Toei y JR pasan a horario de festivo hasta el 3 de enero. Último día del año de la sección de pescado del mercado de Toyosu</td></tr>
                      <tr><td className="scenario">Jue 31 dic</td><td>Nochevieja: los bancos cierran hasta el 3 de enero; toshikoshi soba, campanas de los templos a medianoche y Meiji Jingu abierto toda la noche</td></tr>
                      <tr><td className="scenario">Vie 1 ene<span className="tag">Festivo</span></td><td>Multitudes del hatsumode; el sol sale a las 6:50. El Museo Nacional de Tokio reabre (12:00–20:00)</td></tr>
                      <tr><td className="scenario">Sáb 2 ene</td><td className="bar-cell win">Saludo de Año Nuevo en el Palacio Imperial; primeras rebajas en los grandes almacenes</td></tr>
                      <tr><td className="scenario">Dom 3 ene</td><td>Último día de horario de festivo; sigue el hatsumode</td></tr>
                      <tr><td className="scenario">Lun 4 ene</td><td>Reabren los bancos; los Jardines del Este y la sección de pescado de Toyosu siguen cerrados. Es lunes, día de cierre de muchos museos, así que revisa antes de ir</td></tr>
                      <tr><td className="scenario">Mar 5 ene</td><td>Reabre la sección de pescado del mercado de Toyosu</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Fuentes: Agencia de la Casa Imperial, Museo Nacional de Tokio, Tokyo Metro, Toei, JR East, Mercado Central Mayorista Metropolitano de Tokio y Observatorio Astronómico Nacional de Japón, todas consultadas a principios de diciembre de 2026.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Hatsumode</span></div>
                <h2 id="section-02-hatsumode" className="scroll-mt-20">
                  Hatsumode: la primera visita del año al santuario
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">hatsumode</strong> es la primera visita del año a un santuario sintoísta o a un templo budista para pedir buena suerte para los meses que vienen. La gente compra un <strong className="text-foreground">omamori</strong> nuevo (un pequeño amuleto que se lleva encima) o un <strong className="text-foreground">ofuda</strong> (un talismán para la casa), saca un <strong className="text-foreground">omikuji</strong> (un papel con la fortuna) y devuelve los amuletos del año anterior. No hay un único día "correcto": los tres primeros días son los de más gente, pero las visitas siguen durante buena parte de enero.
                </p>

                <h3>Meiji Jingu (明治神宮): las mayores multitudes</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Meiji Jingu, en el bosque entre Harajuku y Yoyogi, es el hatsumode clásico de Tokio. Según GO TOKYO, la web oficial de turismo de la ciudad, lo visitan varios millones de personas entre el 31 de diciembre y el 3 de enero, y el santuario permanece abierto toda la noche del 31 de diciembre de 2026.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Horario:</strong> Abre a las 6:40 del 31 de diciembre y no cierra en toda la noche. Cierra a las 18:30 el 1 de enero de 2027, a las 18:00 el 2 y el 3, y a las 17:30 el 4. El santuario avisa que puede haber cambios</li>
                  <li><strong>Horas de mayor afluencia:</strong> De las 22:00 del 31 de diciembre a las 3:00 del 1 de enero, y a partir de las 10:00 del 1 al 3 de enero</li>
                  <li><strong>Entradas:</strong> Harajuku (a 1 minuto de la estación de Harajuku, de JR, y de la estación Meiji-jingumae), Yoyogi (a 5 minutos de las estaciones de Yoyogi y Kita-sando) y Sangubashi (a 5 minutos de la estación Sangubashi, de la línea Odakyu)</li>
                  <li><strong>Omikuji:</strong> Cuestan ¥100. En lugar de "buena suerte" o "mala suerte", cada uno trae un poema waka del Emperador Meiji o de la Emperatriz Shoken, con traducción al inglés</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En días normales el santuario abre del amanecer al atardecer (de 6:40 a 16:20 en enero), así que si no quieres hacer fila, a partir del 4 de enero estará mucho más tranquilo. En mi{" "}
                  <Link to="/es/blog/santuario-meiji-jingu-tokio" className="text-accent hover:underline">guía de Meiji Jingu</Link>
                  {" "}están los horarios de cada mes y qué ver. Puedes combinarlo con un paseo por{" "}
                  <Link to="/es/blog/guia-shibuya-harajuku" className="text-accent hover:underline">Harajuku y Shibuya</Link>.
                </p>

                <h3>Senso-ji (浅草寺): la campana y el Año Nuevo en Asakusa</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En Senso-ji, el templo más antiguo de Tokio, el año empieza con el <strong className="text-foreground">joya no kane</strong>: a medianoche suena la campana de Benten-yama y los miembros del Hyakuhachi-kai, el grupo que la toca cada año, la golpean 108 veces, algo que lleva unos 40 minutos. El recinto se llena desde la tarde. A las 0:00 del 1 de enero empieza la oración de Año Nuevo en el pabellón principal, y del 1 al 7 de enero hay oraciones durante todo el día.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Pabellón principal:</strong> Normalmente de 6:30 a 17:00 de octubre a marzo</li>
                  <li><strong>Cómo llegar:</strong> Estación de Asakusa (líneas Ginza, Toei Asakusa y Tobu)</li>
                  <li><strong>Para saber más:</strong> Mi{" "}
                    <Link to="/es/blog/sensoji-templo-mas-visitado" className="text-accent hover:underline">guía de Senso-ji</Link>
                    {" "}y mi{" "}
                    <Link to="/es/blog/guia-asakusa" className="text-accent hover:underline">guía del barrio de Asakusa</Link>
                    {" "}cuentan la historia del templo y de las calles de alrededor</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Santuarios y templos tienen costumbres algo distintas, desde cómo saludar hasta cómo lavarse las manos. Mi{" "}
                  <Link to="/es/blog/etiqueta-templos-santuarios" className="text-accent hover:underline">guía de etiqueta en templos y santuarios</Link>
                  {" "}se lee en dos minutos y te hará mucho más fácil la primera visita.
                </p>

                <InlineCTAEs
                  message="¿Quieres visitar Senso-ji y Asakusa con un guía con licencia que te explique las costumbres de Año Nuevo en español?"
                  linkText="Consulta disponibilidad →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · La noche del 31</span></div>
                <h2 id="section-03-nochevieja" className="scroll-mt-20">
                  Nochevieja en Tokio: trenes, Shibuya y el primer amanecer
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Nochevieja japonesa es más tranquila que en España o Latinoamérica: no hay uvas ni grandes fiestas en la calle. Muchas familias cenan en casa <strong className="text-foreground">toshikoshi soba</strong> (fideos de trigo sarraceno que simbolizan una vida larga y cerrar el año viejo), y algunas salen a un santuario o templo hacia la medianoche. Si piensas volver tarde al hotel, mira antes cómo vas a regresar.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>JR East:</strong> Pone trenes extra después del último servicio normal en seis líneas de la zona de Tokio. La línea Yamanote circula aproximadamente de 1:00 a 4:50, cada 10 a 30 minutos</li>
                  <li><strong>Tokyo Metro y metro Toei:</strong> Sin servicio nocturno y sin retrasar el último tren en 2026–27. Ambos funcionan con horario de sábados y festivos del 30 de diciembre al 3 de enero</li>
                  <li><strong>Horarios exactos:</strong> JR East indica que los trenes nocturnos de Nochevieja aparecen en el buscador de rutas de su app y en su horario digital a partir del 7 de diciembre</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>El cruce de Shibuya:</strong> La cuenta regresiva oficial frente a la estación de Shibuya se ha cancelado varios años seguidos (la última vez, para 2025–26), y a principios de diciembre el distrito de Shibuya no había anunciado nada para 2026–27. Además, beber alcohol en la calle alrededor de la estación de Shibuya está prohibido todo el año de 18:00 a 5:00, así que no cuentes con una fiesta callejera allí.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong>El primer amanecer (hatsuhinode):</strong> Ver salir el sol el 1 de enero es otra costumbre de Año Nuevo. En Tokio, el sol sale a las 6:50 del 1 de enero de 2027, según el Observatorio Astronómico Nacional de Japón. JR East también pone trenes especiales de madrugada hacia lugares para ver el amanecer, como uno a Kawaguchiko que sale de Shinjuku a las 4:13.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Saludo del 2 de enero</span></div>
                <h2 id="section-04-saludo" className="scroll-mt-20">
                  2 de enero: el Saludo de Año Nuevo en el Palacio Imperial
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El 2 de enero, los terrenos interiores del Palacio Imperial se abren para el <strong className="text-foreground">Saludo de Año Nuevo al público</strong> (新年一般参賀): el Emperador y la Emperatriz salen al balcón de la sala Chowa-den para saludar a la gente. Es de las pocas ocasiones en que se les puede ver en persona. La Agencia de la Casa Imperial ya lo confirmó para el sábado 2 de enero de 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Entrada:</strong> Por la Puerta Principal (Seimon, junto al puente Nijubashi) de 9:30 a 14:10. Es gratuita</li>
                  <li><strong>Apariciones:</strong> Unas cinco, hacia las 10:10, 11:00, 11:50, 13:30 y 14:20. La Agencia pide a los visitantes que salgan después de ver una aparición para que pueda entrar más gente</li>
                  <li><strong>Seguridad:</strong> Revisión de bolsos en la entrada, que termina hacia las 14:00. Lleva poco equipaje: las maletas van a un casillero, no se pueden usar trípodes ni palos para selfie, no se admiten drones y no conviene llevar cuchillos ni tijeras</li>
                  <li><strong>Clima y filas:</strong> Puede cancelarse por nieve o mal tiempo, y la Agencia pide no hacer fila cerca del Jardín Exterior desde el atardecer del 1 de enero ni de madrugada el día 2</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Los Jardines del Este del Palacio Imperial, en cambio, están cerrados del 28 de diciembre al 4 de enero. Para el resto del año, mi{" "}
                  <Link to="/es/blog/tour-palacio-imperial-tokio-2026" className="text-accent hover:underline">guía del Palacio Imperial</Link>
                  {" "}explica qué se puede visitar y cuándo.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · ¿Abierto o cerrado?</span></div>
                <h2 id="section-05-abierto-cerrado" className="scroll-mt-20">
                  Qué está abierto y qué está cerrado
                </h2>

                <h3>Mercados</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La sección de pescado del mercado de Toyosu abre hasta el 30 de diciembre, cierra del 31 de diciembre al 4 de enero y vuelve a abrir el 5 de enero de 2027. En el{" "}
                  <Link to="/es/blog/guia-tsukiji" className="text-accent hover:underline">mercado exterior de Tsukiji</Link>
                  , cada tienda decide sus días de descanso, así que revisa el calendario oficial del mercado antes de ir.
                </p>

                <h3>Museos</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Museo Nacional de Tokio:</strong> Cerrado del 26 al 31 de diciembre de 2026; abre el 1 de enero de 2027 de 12:00 a 20:00</li>
                  <li><strong>Museo Edo-Tokio:</strong> Cerrado del 25 de diciembre de 2026 al 1 de enero de 2027. El 2 y el 3 de enero las salas permanentes son gratuitas (la exposición temporal se paga aparte)</li>
                  <li><strong>Otros museos:</strong> Muchos cierran varios días alrededor del Año Nuevo, así que revisa el aviso de cada uno</li>
                </ul>

                <h3>Compras y rebajas de Año Nuevo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Algunos grandes almacenes cierran temprano el 31 de diciembre, no abren el 1 de enero y abren el 2 con sus primeras rebajas del año, cuando muchas tiendas venden <strong className="text-foreground">fukubukuro</strong> (bolsas sorpresa a precio fijo). Por ejemplo, Nihombashi Mitsukoshi abre de 10:00 a 17:00 el 31 de diciembre, cierra el 1 de enero y el 2 de enero abre de 10:00 a 18:00 con sus primeras rebajas.
                </p>

                <h3>Bancos, oficinas y dinero</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Las oficinas públicas cierran del 29 de diciembre al 3 de enero y los bancos del 31 de diciembre al 3 de enero; reabren el lunes 4 de enero. Lleva suficiente efectivo para esos días, sobre todo para los amuletos de los santuarios y los puestos de comida.
                </p>

                <h3>La comida de Año Nuevo</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En casa, las familias japonesas comen <strong className="text-foreground">osechi</strong>, un conjunto de platos servidos en cajas apiladas que se comen durante los tres primeros días del año; cada uno simboliza un deseo (los frijoles negros, por ejemplo, la buena salud). Los restaurantes pequeños y familiares pueden cerrar unos días, así que si una comida es importante para ti, revisa qué días abre y reserva con tiempo.
                </p>

                <InlineCTAEs
                  message="¿Pasas el Año Nuevo en Tokio y quieres un día planificado según lo que realmente está abierto?"
                  linkText="Pide un día a tu medida →"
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
                  <RelatedTourCards tourIds={["asakusa", "imperial-palace", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                guideNote="Soy Manabu, guía-intérprete con licencia nacional (全国通訳案内士). Hago tours privados en español por Tokio y alrededores; con gusto respondo dudas sobre tu viaje."
                guideNoteLabel="Nota del guía"
                glanceLabel="De un vistazo"
                glance={[
                  { label: "Hatsumode, más gente", value: "31 dic – 3 ene" },
                  { label: "Saludo en el Palacio", value: "2 ene, 9:30–14:10" },
                  { label: "Bancos cerrados", value: "31 dic – 3 ene" },
                  { label: "Primer amanecer", value: "6:50, 1 ene" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Año Nuevo en Tokio 2027: Hatsumode, Trenes y Qué Está Abierto",
          datePublished: "2026-12-07",
          dateModified: "2026-12-27",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/ano-nuevo-en-tokio" },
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

export default EsAnoNuevoEnTokio;
