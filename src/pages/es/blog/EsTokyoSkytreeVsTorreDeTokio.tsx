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
    q: "¿Qué es mejor, la Tokyo Skytree o la Torre de Tokio?",
    a: "La Skytree es mejor si quieres el mirador más alto de Tokio: sus plataformas están a 350 m y 450 m, frente a los 150 m y 250 m de la Torre de Tokio. La Torre de Tokio es mejor si prefieres una entrada más barata y sin reserva (el Main Deck cuesta ¥1,500 por adulto), una vista en la que aparece la propia Skytree y un horario que llega hasta la noche. Si solo tienes tiempo para una, elige la que quede en tu ruta de ese día.",
  },
  {
    q: "¿Cuánto cuesta subir a la Tokyo Skytree?",
    a: "Desde el 1 de abril de 2026, la Skytree fija el precio de sus miradores según la fecha. En su página oficial de entradas, en diciembre de 2026, el Tembo Deck (350 m) costaba desde ¥1,800 para adultos (15 años o más) y desde ¥900 para niños de 6 a 14 años, y la entrada combinada con la Tembo Galleria (450 m), desde ¥3,000 y ¥1,500. Los niños de hasta 5 años no pagan. Comprar en la taquilla o en las máquinas del 4.º piso cuesta ¥500 más por entrada, así que conviene comprar en línea.",
  },
  {
    q: "¿Cuánto cuesta subir a la Torre de Tokio?",
    a: "Según la página oficial de tarifas, revisada en diciembre de 2026, el Main Deck (150 m) cuesta ¥1,500 para adultos, ¥1,200 para estudiantes de preparatoria, ¥900 para niños de primaria y secundaria y ¥600 para niños desde 4 años. El Top Deck Tour (150 m y 250 m) cuesta ¥3,300 por adulto en línea o ¥3,500 en taquilla, y el Tokyo Diamond Tour, ¥7,000 por adulto.",
  },
  {
    q: "¿Hay que reservar con anticipación?",
    a: "Para el Main Deck de la Torre de Tokio no hace falta reservar. Su Top Deck Tour tiene horarios asignados, y se puede reservar el mismo día si quedan lugares. En la Skytree, comprar en línea evita el recargo de ¥500 de la taquilla y, según sus preguntas frecuentes oficiales, también la fila para comprar la entrada, aunque es posible que tengas que esperar para subir.",
  },
  {
    q: "¿A qué hora cierran?",
    a: "El Main Deck de la Torre de Tokio abre de 9:00 a 23:00, con última entrada a las 22:30, y el Top Deck Tour funciona de 9:00 a 22:45, con el último tour a las 22:15. El horario de la Skytree cambia según el día: del 3 al 31 de enero de 2027, el calendario oficial indica de 9:00 a 22:00 los fines de semana y feriados, y de 10:00 a 22:00 los demás días. La última entrada es una hora antes del cierre.",
  },
];

const EsTokyoSkytreeVsTorreDeTokio = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo Skytree o Torre de Tokio 2027: ¿Cuál Elegir?"
        description="Tokyo Skytree o Torre de Tokio: altura de los miradores, precios oficiales, horarios, reservas y cómo llegar. Un guía con licencia te ayuda a elegir."
        canonicalPath="/es/blog/tokyo-skytree-vs-torre-de-tokio"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-skytree-vs-tokyo-tower" },
          { lang: "es", path: "/es/blog/tokyo-skytree-vs-torre-de-tokio" },
          { lang: "x-default", path: "/blog/tokyo-skytree-vs-tokyo-tower" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Tokyo Skytree o Torre de Tokio" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/night-tokyo-tower.jpg"
          imageAlt="La Torre de Tokio iluminada de noche sobre la ciudad"
          eyebrow="Guía para Decidir · Miradores"
          title="Tokyo Skytree o Torre de Tokio: ¿Cuál Elegir en 2027?"
          subtitle="Una es la torre más alta de Japón; la otra, la clásica. Aquí comparo su altura, precios, horarios y ubicación con los datos de sus páginas oficiales."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "De un vistazo", href: "#section-01-comparacion" },
                { num: "02", label: "Entradas y precios", href: "#section-02-precios" },
                { num: "03", label: "Horarios", href: "#section-03-horarios" },
                { num: "04", label: "Cómo llegar", href: "#section-04-llegar" },
                { num: "05", label: "Cuál elegir", href: "#section-05-elegir" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Elige la Skytree si quieres el mirador más alto de Tokio, y la Torre de Tokio si prefieres algo más barato, sin reserva y con la Skytree en la vista.</h2>
                  <p>
                    <span className="hl-gold">Si pasas el día en Asakusa, la Skytree está a un corto viaje en tren. Si andas por Roppongi, Shiba o el Palacio Imperial, lo fácil es la Torre de Tokio.</span>
                  </p>
                  <p>
                    Los precios y horarios vienen de la página oficial de cada torre, revisada en diciembre de 2026. La Skytree ahora cambia sus precios según la fecha, así que toma sus cifras como precios mínimos.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Ver Tokio desde arriba está en casi todas las listas de un primer viaje, y la duda suele ser la misma: <strong className="text-foreground">¿Skytree o Torre de Tokio?</strong> Son visitas distintas. La Skytree, en Sumida, al este de la ciudad, es la torre más alta de Japón, con 634 m. La Torre de Tokio, en Minato, junto al parque Shiba, mide 333 m, abrió en 1958 y es la torre roja y blanca de las postales clásicas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  No hace falta subir a las dos. Elige la que mejor encaje con tu ruta, tu presupuesto y la hora a la que quieras subir.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · De un vistazo</span></div>
                <h2 id="section-01-comparacion" className="scroll-mt-20">
                  Skytree y Torre de Tokio, Cara a Cara
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Tokyo Skytree</th>
                        <th>Torre de Tokio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Altura total</td><td>634 m</td><td>333 m</td></tr>
                      <tr><td className="scenario">Mirador principal</td><td>Tembo Deck, 350 m</td><td>Main Deck, 150 m</td></tr>
                      <tr><td className="scenario">Mirador superior</td><td>Tembo Galleria, 450 m</td><td>Top Deck, 250 m (visita guiada)</td></tr>
                      <tr><td className="scenario">Adulto, mirador principal</td><td>Desde ¥1,800 (varía según la fecha)</td><td>¥1,500</td></tr>
                      <tr><td className="scenario">Adulto, los dos miradores</td><td>Desde ¥3,000</td><td>¥3,300 en línea, ¥3,500 en taquilla</td></tr>
                      <tr><td className="scenario">Reserva</td><td>Mejor en línea (¥500 más en taquilla)</td><td>Main Deck: no hace falta</td></tr>
                      <tr><td className="scenario">Estaciones cercanas</td><td>Tokyo Skytree, Oshiage</td><td>Akabanebashi, Kamiyacho, Onarimon</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Las alturas son las que indica la página oficial de cada torre. El mirador superior de la Skytree, la Tembo Galleria, va del piso 445 al 450.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Entradas y precios</span></div>
                <h2 id="section-02-precios" className="scroll-mt-20">
                  Entradas y Precios
                </h2>
                <h3>Tokyo Skytree</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Desde el 1 de abril de 2026, la Skytree fija el precio de sus miradores día por día, para repartir mejor a los visitantes entre las fechas llenas y las tranquilas, y ya no distingue entre entrada anticipada y entrada del mismo día. Estos son los precios mínimos de su página oficial en diciembre de 2026:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Tembo Deck (350 m):</strong> adultos (15 años o más) desde ¥1,800; niños (de 6 a 14) desde ¥900.</li>
                  <li><strong>Entrada combinada, Tembo Deck y Tembo Galleria (350 m y 450 m):</strong> adultos desde ¥3,000; niños desde ¥1,500.</li>
                  <li><strong>Suplemento para la Tembo Galleria:</strong> ¥1,400 adultos y ¥700 niños. Se compra el mismo día dentro del Tembo Deck, y la venta puede suspenderse si el mirador superior está lleno.</li>
                  <li><strong>Niños de hasta 5 años:</strong> gratis.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <span className="hl-gold">Compra en línea: en la taquilla o en las máquinas del 4.º piso, cada entrada cuesta ¥500 más.</span> Para una familia de cuatro que paga entrada, son ¥2,000 de diferencia. Las preguntas frecuentes oficiales también dicen que no se devuelve ni se cambia la entrada si las nubes tapan la vista, así que mira el pronóstico antes de elegir la fecha.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  La Skytree vende además el Morning View Ticket (adultos desde ¥2,500, con una bebida sin alcohol y algo de comer) y el Night Viewing Ticket (adultos desde ¥2,400, con una bebida alcohólica). La página oficial avisa que los dos suben ¥100 para las visitas a partir del 1 de febrero de 2027.
                </p>

                <h3>Torre de Tokio</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Torre de Tokio tiene precios fijos. Estos son los de su página oficial de tarifas, revisada en diciembre de 2026:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Entrada</th>
                        <th>Adultos</th>
                        <th>Preparatoria</th>
                        <th>Primaria y secundaria</th>
                        <th>Desde 4 años</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Main Deck (150 m)</td><td>¥1,500</td><td>¥1,200</td><td>¥900</td><td>¥600</td></tr>
                      <tr><td className="scenario">Top Deck Tour, en línea</td><td>¥3,300</td><td>¥3,100</td><td>¥2,100</td><td>¥1,500</td></tr>
                      <tr><td className="scenario">Top Deck Tour, en taquilla</td><td>¥3,500</td><td>¥3,300</td><td>¥2,300</td><td>¥1,700</td></tr>
                      <tr><td className="scenario">Tokyo Diamond Tour</td><td>¥7,000</td><td>¥6,500</td><td>¥4,700</td><td>¥3,300</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Para el Main Deck no hace falta reservar. El <strong className="text-foreground">Top Deck Tour</strong> es una visita guiada con horario asignado que sube hasta los 250 m e incluye una bebida y una tarjeta con foto de recuerdo. El <strong className="text-foreground">Tokyo Diamond Tour</strong> es la opción premium, con bebidas y dulces en una sala exclusiva, para un máximo de 70 personas al día.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Horarios</span></div>
                <h2 id="section-03-horarios" className="scroll-mt-20">
                  Horarios y la Mejor Hora para Subir
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Torre de Tokio:</strong> el Main Deck abre de 9:00 a 23:00, con última entrada a las 22:30 (o antes, si hay mucha gente). El Top Deck Tour sale cada 15 minutos desde las 9:00, y el último es a las 22:15. El Diamond Tour sale a cada hora en punto, de 12:00 a 18:00.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Tokyo Skytree:</strong> el horario cambia según el día. En el calendario oficial de enero de 2027, a partir del día 3 abre de 9:00 a 22:00 los fines de semana y feriados, y de 10:00 a 22:00 los demás días. La última entrada es una hora antes del cierre, y con la misma entrada no puedes salir y volver a entrar.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Fin de año en la Skytree:</strong> del 29 al 31 de diciembre de 2026 abre de 9:00 a 22:30, y el 1 y 2 de enero de 2027, de 8:00 a 22:00. Para ver el primer amanecer del año, de 5:30 a 7:30 del 1 de enero, hay una entrada especial de ¥11,000 cuyo sorteo ya cerró; la página oficial dice que podría haber venta el mismo día solo si sobran lugares.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Mi consejo es subir un poco antes de la puesta de sol: ves la ciudad de día, cómo se encienden las luces y la vista nocturna con una sola entrada. En diciembre, el sol se pone hacia las 16:30, y cada vez más tarde hasta el verano. El mal tiempo puede cerrar los miradores altos: la Torre de Tokio avisa que el Top Deck Tour y el Diamond Tour pueden suspenderse con vientos de 20 m/s o más, o si nieva.
                </p>

                <InlineCTAEs
                  message="¿Quieres combinar la Skytree con tu día en Asakusa? La última parte de mi tour por Asakusa es un paseo por el río Sumida, con puntos para fotografiar la Skytree, así que la torre es una buena siguiente parada."
                  linkText="Pregunta por un tour en Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Cómo llegar</span></div>
                <h2 id="section-04-llegar" className="scroll-mt-20">
                  Cómo Llegar y Qué Hay Cerca
                </h2>
                <h3>Skytree: al este, al lado de Asakusa</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Skytree está junto a la estación de Oshiage (líneas Hanzomon, Asakusa y Keisei) y a la de Tokyo Skytree, en la línea Tobu Skytree. Según su página oficial de acceso, son unos 5 minutos en tren desde Asakusa y unos 20 minutos desde la estación de Tokio, pasando por Kinshicho. En la base está Solamachi, un centro comercial con tiendas y restaurantes.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Por eso es fácil sumarla a una mañana en Senso-ji. También puedes ir caminando desde Asakusa por el río Sumida, con la zona del templo a un lado y la torre delante. Mi{" "}
                  <Link to="/es/blog/guia-asakusa-completa" className="text-accent hover:underline">guía de Asakusa</Link>
                  {" "}cuenta qué más ver en el barrio.
                </p>
                <h3>Torre de Tokio: en Shiba, entre Roppongi y la bahía</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La página oficial de acceso de la Torre de Tokio indica las estaciones de Akabanebashi (línea Oedo), Kamiyacho (línea Hibiya, salida 1), Onarimon (línea Mita, salida A1), Shibakoen (línea Mita, salida A4) y Daimon (línea Asakusa, salida A6). Desde la estación JR de Hamamatsucho son unos 15 minutos a pie.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  La torre está junto al parque Shiba y al templo Zojoji, así que en un solo paseo corto ves un gran templo budista y la torre, y después puedes seguir hacia Roppongi o la{" "}
                  <Link to="/es/blog/tour-palacio-imperial-tokio-2026" className="text-accent hover:underline">zona del Palacio Imperial</Link>.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Cuál elegir</span></div>
                <h2 id="section-05-elegir" className="scroll-mt-20">
                  ¿Cuál Te Conviene Más?
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">La vista más alta</p>
                    <h3>Elige la Skytree si…</h3>
                    <ul>
                      <li>Quieres el mirador más alto de Tokio (350 m y 450 m).</li>
                      <li>Ese día vas a estar en Asakusa o en el este de la ciudad.</li>
                      <li>Puedes comprar en línea para tu fecha y evitar el recargo de la taquilla.</li>
                      <li>Te gusta tener tiendas y restaurantes en el mismo lugar.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Clásica y sencilla</p>
                    <h3>Elige la Torre de Tokio si…</h3>
                    <ul>
                      <li>Quieres pagar menos y no depender de una reserva (Main Deck, ¥1,500).</li>
                      <li>Quieres ver la Skytree dentro del paisaje.</li>
                      <li>Vas a subir tarde: el Main Deck recibe visitantes hasta las 22:30.</li>
                      <li>Estás cerca de Roppongi, Shiba o el Palacio Imperial.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En los dos casos, mira antes el pronóstico: las nubes bajas pueden tapar la vista. Mi guía de{" "}
                  <Link to="/es/blog/dia-de-lluvia-en-tokio" className="text-accent hover:underline">Tokio en un día de lluvia</Link>
                  {" "}tiene más ideas bajo techo, y mi{" "}
                  <Link to="/es/blog/itinerario-tokio-3-dias" className="text-accent hover:underline">itinerario de 3 días en Tokio</Link>
                  {" "}te ayuda a ver en qué día encaja mejor una torre.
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
                  Última actualización: diciembre de 2026. Fuentes oficiales, revisadas entre el 20 y el 25 de diciembre de 2026: Tokyo Skytree (entradas y precios, anuncio de precios variables del 5 de septiembre de 2025, preguntas frecuentes, calendario de horarios de diciembre y enero, horario especial de fin de año, acceso); Torre de Tokio (tarifas y horarios, acceso) y las columnas del personal en su sitio oficial de entradas, del 19 de noviembre y el 4 de diciembre de 2026. Los precios incluyen impuestos y pueden cambiar, así que revisa las páginas oficiales antes de ir.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "imperial-palace", "tokyo-night-tour"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Miradores de la Skytree", value: "350 m y 450 m" },
                  { label: "Miradores de la Torre", value: "150 m y 250 m" },
                  { label: "Skytree, adulto", value: "Desde ¥1,800" },
                  { label: "Torre, Main Deck", value: "¥1,500" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo Skytree o Torre de Tokio: ¿Cuál Elegir en 2027?",
          datePublished: "2026-12-25",
          dateModified: "2026-12-25",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/tokyo-skytree-vs-torre-de-tokio" },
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

export default EsTokyoSkytreeVsTorreDeTokio;
