import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

// Tarifas y tiempos de las páginas oficiales de cada operador, revisadas el
// 22 y 23 de diciembre de 2026 (ver la nota de fuentes al final del artículo).
const faqs = [
  {
    q: "¿Qué aeropuerto de Tokio está más cerca del centro, Narita o Haneda?",
    a: "Haneda. Está dentro de Tokio, junto a la bahía, y el monorriel llega a Hamamatsucho desde 13 minutos. Narita está en la prefectura vecina de Chiba; el tren más rápido, el Skyliner, tarda desde 41 minutos hasta Ueno.",
  },
  {
    q: "¿Cuál es la forma más barata de llegar al centro desde Haneda?",
    a: "El tren. La línea Keikyu cuesta unos 330 yenes hasta Shinagawa (327 yenes con tarjeta IC) y el Tokyo Monorail 520 yenes hasta Hamamatsucho (519 yenes con tarjeta IC). Desde ahí tomas la línea JR Yamanote hasta tu barrio, que se paga aparte.",
  },
  {
    q: "¿Cuánto cuesta ir de Narita al centro de Tokio?",
    a: "El Keisei Skyliner cuesta 2.470 yenes hasta Ueno o Nippori, y el Access Express de Keisei, más lento, 1.240 yenes hasta Ueno o Nippori y 1.290 yenes hasta Asakusa. El Narita Express (N'EX) cuesta 3.140 yenes hasta la estación de Tokio y 3.330 yenes hasta Shinjuku o Shibuya en clase normal. El autobús Airport Limousine hasta la zona de Shinjuku cuesta 3.600 yenes. Son tarifas de adulto por persona y por trayecto.",
  },
  {
    q: "¿Vale la pena el boleto de ida y vuelta del Narita Express?",
    a: "Si llegas y sales por Narita, suele valer la pena. El N'EX TOKYO Round Trip Ticket cuesta 5.200 yenes por adulto, sirve 14 días para un viaje de ida y uno de vuelta en el N'EX e incluye el transbordo a trenes de JR East en Tokio y alrededores en esos dos trayectos (no es un pase ilimitado). Es solo para pasaportes no japoneses, y la ida tiene que ser del aeropuerto hacia Tokio. Dos trayectos sueltos hasta Shinjuku cuestan 6.660 yenes.",
  },
  {
    q: "¿Qué debo hacer antes de aterrizar en Japón?",
    a: "Registra tus datos en Visit Japan Web, el servicio oficial de la Agencia Digital de Japón. Completas en línea los trámites de inmigración y la declaración de aduanas antes del viaje, y al llegar usas el código QR que genera la web tanto en inmigración como en aduanas.",
  },
];

const EsNaritaVsHaneda = () => {
  return (
    <Layout>
      <SEO
        title="Narita o Haneda 2027: ¿Qué Aeropuerto de Tokio Elegir?"
        description="Narita o Haneda: tarifas oficiales y tiempos al centro de Tokio en tren, Skyliner, N'EX y autobús, y cuál te conviene según tu hotel."
        canonicalPath="/es/blog/narita-vs-haneda"
        hreflang={[
          { lang: "en", path: "/blog/narita-vs-haneda" },
          { lang: "es", path: "/es/blog/narita-vs-haneda" },
          { lang: "x-default", path: "/blog/narita-vs-haneda" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Narita o Haneda" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/tokyo-airport-terminal.webp"
          imageAlt="Terminal de un aeropuerto de Tokio con viajeros y maletas"
          eyebrow="Planifica tu Viaje · Llegada a Tokio"
          title="Narita o Haneda: ¿Qué Aeropuerto de Tokio Elegir?"
          subtitle="Haneda está más cerca y sale más barato llegar al centro. Narita tiene más vuelos de bajo costo y, si duermes en Ueno o Asakusa, la diferencia es menor de lo que parece. Aquí van las tarifas oficiales y cómo decidir."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Cuál elegir", href: "#section-01-elegir" },
                { num: "02", label: "Desde Haneda", href: "#section-02-haneda" },
                { num: "03", label: "Desde Narita", href: "#section-03-narita" },
                { num: "04", label: "Comparativa de precios", href: "#section-04-precios" },
                { num: "05", label: "Consejos de llegada", href: "#section-05-consejos" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Si los vuelos cuestan parecido, elige Haneda.</h2>
                  <p>
                    <span className="hl-gold">Desde Haneda llegas en tren a Shinagawa o Hamamatsucho por unos 330 a 520 yenes; desde Narita, el Skyliner, el tren más rápido, cuesta 2.470 yenes.</span>
                  </p>
                  <p>
                    Narita conviene cuando el vuelo sale bastante más barato, cuando vuelas con una aerolínea de bajo costo o cuando tu hotel está en Ueno, Asakusa o el noreste de Tokio, donde el Skyliner te deja cerca.
                  </p>
                </div>

                {/* Aviso temporal: quitarlo cuando Keisei, Toei y Keikyu informen de servicio normal. */}
                <div className="bg-secondary/50 rounded-lg p-5 mb-8" role="note">
                  <p className="text-muted-foreground leading-relaxed">
                    <strong className="text-foreground">Alteraciones en los trenes, revisado la mañana del 25 de diciembre de 2026:</strong> tras un descarrilamiento en la línea Keisei Oshiage el 23 de diciembre, la línea Toei Asakusa no circula entre Asakusabashi y Oshiage (el tramo incluye la estación de Asakusa) y no hay trenes directos entre las líneas Keisei, Asakusa y Keikyu. Keisei informa que el Access Express solo llega hasta Shin-Kamagaya o Keisei Takasago, y que el Skyliner puede tener retrasos o cancelaciones. Los trenes de Keikyu desde y hacia Haneda también pueden sufrir retrasos o cancelaciones. El 24 de diciembre, Keisei informó que su objetivo era reabrir la línea el 25 o el 26 de diciembre. Consulta el estado del servicio de cada operador antes de viajar.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Tokio tiene dos aeropuertos internacionales: <strong className="text-foreground">Haneda</strong> (código HND), dentro de la ciudad y junto a la bahía, y <strong className="text-foreground">Narita</strong> (código NRT), en la prefectura vecina de Chiba. Si tu boleto dice solo "Tokio", mira el código: ahí sabrás a cuál llegas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Para esta guía revisé las tarifas y los tiempos en las páginas oficiales de cada operador (Tokyo Monorail, Keikyu, Keisei, JR East y Airport Limousine) el 22 y 23 de diciembre de 2026. Todas las tarifas son de adulto, por persona y por trayecto, salvo que se indique lo contrario.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Cuál elegir</span></div>
                <h2 id="section-01-elegir" className="scroll-mt-20">
                  ¿Narita o Haneda? Cómo Decidir
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">La opción por defecto</p>
                    <h3>Elige Haneda si…</h3>
                    <ul>
                      <li>Los vuelos a los dos aeropuertos cuestan parecido.</li>
                      <li>Llegas cansado y con maletas grandes.</li>
                      <li>Tu hotel está en Shinagawa, Shinjuku, Shibuya o el sur y oeste de Tokio.</li>
                      <li>Aterrizas tarde y quieres el trayecto más corto al hotel.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Cuando vale la pena</p>
                    <h3>Elige Narita si…</h3>
                    <ul>
                      <li>El vuelo a Narita te ahorra bastante más de lo que cuesta el traslado.</li>
                      <li>Vuelas con una aerolínea de bajo costo que solo opera en Narita.</li>
                      <li>Te alojas en Ueno, Asakusa o cerca, donde el Skyliner te deja a pocos minutos.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Para muchos viajeros de habla hispana, el aeropuerto lo decide la aerolínea. Aeroméxico, por ejemplo, anuncia sus vuelos a Tokio con llegada a Narita. En Narita también operan aerolíneas de bajo costo como Jetstar Japan (Terminal 3) y Peach (Terminal 1), que sirven para vuelos dentro de Asia y de Japón.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Desde Haneda</span></div>
                <h2 id="section-02-haneda" className="scroll-mt-20">
                  Cómo Llegar al Centro desde Haneda
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La mayoría de los vuelos internacionales llegan a la <strong className="text-foreground">Terminal 3</strong>; algunos de ANA usan la Terminal 2. Las dos terminales tienen estación del monorriel y de la línea Keikyu.
                </p>
                <h3>Tokyo Monorail: hasta Hamamatsucho desde 13 minutos</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El monorriel va de la Terminal 3 a Hamamatsucho <strong className="text-foreground">desde 13 minutos</strong>, con trenes cada 5 minutos de media, y cuesta <strong className="text-foreground">520 yenes</strong> (519 con tarjeta IC). En Hamamatsucho cambias a la línea JR Yamanote, que da la vuelta al centro. Es buena opción si tu hotel está en la Yamanote o cerca.
                </p>
                <h3>Línea Keikyu: lo más barato hasta Shinagawa</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La línea Keikyu llega de la Terminal 3 a Shinagawa <strong className="text-foreground">desde 11 minutos</strong> (unos 20 en los trenes más lentos) y cuesta <strong className="text-foreground">327 yenes con tarjeta IC</strong>. En Shinagawa conectas con la Yamanote y con el Shinkansen, así que también sirve si sigues el viaje hacia Kioto u Osaka.
                </p>
                <h3>Autobús Airport Limousine: de la puerta del aeropuerto a tu hotel</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El autobús a la zona de Shinjuku cuesta <strong className="text-foreground">1.400 yenes</strong> y para en la estación de Shinjuku y en varios hoteles grandes, como el Keio Plaza o el Hilton Tokyo. Las maletas van en el compartimento de equipaje del autobús, y no tienes que subir y bajar escaleras con ellas en las estaciones. El tiempo de viaje depende del tráfico, así que revisa el horario de tu salida en la página de Airport Limousine.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Desde Narita</span></div>
                <h2 id="section-03-narita" className="scroll-mt-20">
                  Cómo Llegar al Centro desde Narita
                </h2>
                <h3>Keisei Skyliner: el más rápido a Ueno y Nippori</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El Skyliner llega a Keisei Ueno <strong className="text-foreground">desde 41 minutos</strong> y para antes en Nippori. Cuesta <strong className="text-foreground">2.470 yenes</strong> hasta cualquiera de las dos (2.465 con tarjeta IC). En Nippori cambias a la línea JR Yamanote, y desde Ueno llegas a Asakusa en metro en pocos minutos. Si te alojas en el este o el norte del centro, es mi primera recomendación. Si prefieres ahorrar, el <strong className="text-foreground">Access Express</strong> de Keisei, más lento y sin asiento reservado, cuesta 1.240 yenes hasta Ueno o Nippori y 1.290 yenes hasta Asakusa, adonde llega sin transbordo.
                </p>
                <h3>Narita Express (N'EX): sin transbordos hacia el oeste</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El N'EX de JR East llega sin transbordo a la estación de Tokio, Shibuya y Shinjuku, entre otras. En clase normal cuesta <strong className="text-foreground">3.140 yenes</strong> hasta Tokio y <strong className="text-foreground">3.330 yenes</strong> hasta Shinjuku o Shibuya; en Green Car (primera clase) son 4.100 yenes hasta Shinjuku. Si también sales por Narita, mira el <strong className="text-foreground">N'EX TOKYO Round Trip Ticket</strong>: 5.200 yenes por una ida y una vuelta en 14 días, con el transbordo a trenes de JR East de Tokio y alrededores incluido en esos dos trayectos (no es un pase ilimitado). Es solo para pasaportes no japoneses.
                </p>
                <h3>Autobús Airport Limousine</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Desde Narita el autobús a la zona de Shinjuku cuesta <strong className="text-foreground">3.600 yenes</strong>. Es más lento que el tren y depende del tráfico, pero te deja en la estación de Shinjuku o en la puerta de varios hoteles, lo que se agradece con maletas grandes o con niños o personas mayores.
                </p>

                <InlineCTAEs
                  message="¿Llegas a Tokio y quieres un primer día tranquilo? Armo tours privados a la medida de tu hora de llegada."
                  linkText="Pregunta por un tour a medida →"
                  href={getTourContactHref("es", "custom")}
                />

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Comparativa de precios</span></div>
                <h2 id="section-04-precios" className="scroll-mt-20">
                  Comparativa de Precios: Aeropuerto → Centro
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tarifas de adulto, por persona y por trayecto, según cada operador (diciembre de 2026):
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Opción</th>
                        <th>Hasta</th>
                        <th>Precio</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Haneda · Keikyu</td><td>Shinagawa</td><td>327 yenes (IC)</td></tr>
                      <tr><td className="scenario">Haneda · Tokyo Monorail</td><td>Hamamatsucho</td><td>520 yenes</td></tr>
                      <tr><td className="scenario">Haneda · Airport Limousine</td><td>Zona de Shinjuku</td><td>1.400 yenes</td></tr>
                      <tr><td className="scenario">Narita · Keisei Access Express</td><td>Ueno / Nippori</td><td>1.240 yenes</td></tr>
                      <tr><td className="scenario">Narita · Keisei Skyliner</td><td>Ueno / Nippori</td><td>2.470 yenes</td></tr>
                      <tr><td className="scenario">Narita · N'EX (clase normal)</td><td>Shinjuku / Shibuya</td><td>3.330 yenes</td></tr>
                      <tr><td className="scenario">Narita · Airport Limousine</td><td>Zona de Shinjuku</td><td>3.600 yenes</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Para dos personas que duermen en Shinjuku, la ida en autobús cuesta 2.800 yenes desde Haneda y 7.200 yenes desde Narita, y la diferencia se repite a la vuelta. <span className="hl-gold">Si el vuelo a Narita te ahorra más que esa diferencia de ida y vuelta, te conviene Narita.</span> Si te ahorra menos, Haneda gana también por tiempo.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Consejos de llegada</span></div>
                <h2 id="section-05-consejos" className="scroll-mt-20">
                  Consejos para el Día de Llegada
                </h2>
                <h3>Registra Visit Japan Web antes de volar</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Visit Japan Web es el servicio oficial de la Agencia Digital de Japón para hacer en línea los trámites de inmigración y la declaración de aduanas antes del viaje. Al llegar usas el código QR que genera la web tanto en inmigración como en aduanas. En las terminales 2 y 3 de Haneda y en las tres de Narita hay quioscos conjuntos: escaneas el código y el pasaporte una sola vez y pasas a un mostrador de inmigración para quienes usaron el quiosco. Hazlo con calma en casa, con el pasaporte a mano.
                </p>
                <h3>Consigue una tarjeta IC</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Con una tarjeta IC como Suica o PASMO pagas el monorriel, la línea Keikyu y casi todos los trenes y metros de Tokio pasando la tarjeta por el torniquete, sin comprar boleto en cada viaje. Varias tarifas de esta guía son incluso un poco más baratas con tarjeta IC.
                </p>
                <h3>No planees mucho para el primer día</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Entre el desembarque, la inmigración, las maletas y el traslado se van varias horas, y después de un vuelo largo el cansancio pesa. Te recomiendo dejar el día de llegada para instalarte, cenar cerca del hotel y empezar a recorrer la ciudad al día siguiente. Si no sabes dónde alojarte, mi{" "}
                  <Link to="/es/blog/donde-alojarse-en-tokio" className="text-accent hover:underline">guía de dónde alojarse en Tokio</Link>
                  {" "}compara los barrios, y si vas a moverte por Japón en tren, lee también si te conviene el{" "}
                  <Link to="/es/blog/japan-rail-pass-vale-la-pena" className="text-accent hover:underline">Japan Rail Pass</Link>.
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
                  Fuentes consultadas el 22 y 23 de diciembre de 2026: Tokyo Monorail, tabla de tarifas y tiempo a Hamamatsucho; Keikyu, tabla de tarifas IC (vigente desde el 1 de octubre de 2023) y tiempos a las estaciones principales; Keisei, tarifas del Skyliner y del Access Express y tiempo a Keisei Ueno; JR East, tarifas del N'EX y N'EX TOKYO Round Trip Ticket; Airport Limousine, líneas Haneda–Shinjuku y Narita–Shinjuku; Aeropuerto de Narita, terminales de Jetstar Japan y Peach; ANA, terminales internacionales de Haneda; Aeroméxico, página de vuelos a Tokio; Agencia Digital de Japón, guía de Visit Japan Web. Las tarifas pueden cambiar; revisa la página del operador antes de viajar.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["custom", "asakusa"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Más cerca", value: "Haneda" },
                  { label: "Tren más barato", value: "Keikyu, 327 yenes (IC)" },
                  { label: "Más rápido desde Narita", value: "Skyliner, desde 41 min" },
                  { label: "Antes de volar", value: "Visit Japan Web" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Narita o Haneda: ¿Qué Aeropuerto de Tokio Elegir?",
          datePublished: "2026-12-23",
          dateModified: "2026-12-24",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/narita-vs-haneda" },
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

export default EsNaritaVsHaneda;
