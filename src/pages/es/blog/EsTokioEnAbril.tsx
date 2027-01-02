import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { PEAK_SEASON } from "@/data/tourPrices";

const faqs = [
  {
    q: "¿Abril es buena época para visitar Tokio?",
    a: "Sí, es uno de los meses más agradables. Según los valores normales de la Agencia Meteorológica de Japón (1991–2020), abril en Tokio tiene una temperatura media de 14.3 °C, con máximas de unos 19.4 °C y mínimas de unos 9.8 °C. Llueve más que en invierno (133.7 mm en el mes), así que lleva paraguas. Los primeros días todavía son temporada de cerezos, y a finales de mes empieza la Golden Week; entre el 11 y el 28 de abril queda la mejor ventana, con menos presión en hoteles y trenes.",
  },
  {
    q: "¿Todavía hay cerezos en flor en Tokio en abril?",
    a: "Los primeros días, probablemente sí. La plena floración promedio en Tokio es el 31 de marzo, y en 2024 llegó el 4 de abril; en 2026, en cambio, fue el 28 de marzo. Después siguen las variedades tardías: en Shinjuku Gyoen, los cerezos de flor doble de la variedad Kanzan florecen de mediados a finales de abril, según la página oficial del jardín.",
  },
  {
    q: "¿Cuándo empieza la Golden Week en 2027?",
    a: "El jueves 29 de abril de 2027, Día de Showa, es el primer feriado. Los otros tres son el lunes 3, el martes 4 y el miércoles 5 de mayo, según la Oficina del Gabinete de Japón. Con el fin de semana del 1 y 2 de mayo se forman cinco días seguidos de descanso, y el viernes 30 de abril es un día laborable normal en medio.",
  },
  {
    q: "¿Hay sumo en Tokio en abril de 2027?",
    a: "No hay gran torneo, pero sí exhibiciones de un día de la gira de primavera: el miércoles 14 de abril en el gimnasio municipal de Sumida (Higashin Arena, en Kinshicho) y el jueves 15 de abril en Ariake Arena. Los boletos de las dos ya salieron a la venta. El siguiente gran torneo en Tokio es del 9 al 23 de mayo de 2027.",
  },
  {
    q: "¿Cuándo florecen las glicinas y las azaleas en Tokio?",
    a: "Las glicinas de Kameido Tenjin suelen florecer de mediados a finales de abril, y las azaleas del santuario Nezu, a lo largo de abril. En 2026, el festival de las glicinas fue del 4 al 30 de abril y el de las azaleas, del 1 al 30 de abril. Las fechas de 2027 aún no estaban publicadas cuando lo revisé el 29 de diciembre de 2026.",
  },
];

const EsTokioEnAbril = () => {
  return (
    <Layout>
      <SEO
        title="Tokio en Abril 2027: Clima, Flores y Golden Week"
        description="Tokio en abril de 2027: clima, últimos cerezos, glicinas y azaleas, sumo de un día, festivales y cuándo empieza la Golden Week, con fechas oficiales."
        canonicalPath="/es/blog/tokio-en-abril"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-april" },
          { lang: "es", path: "/es/blog/tokio-en-abril" },
          { lang: "x-default", path: "/blog/tokyo-in-april" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Tokio en Abril 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/shinjuku-gyoen-cherry-blossoms.webp"
          imageAlt="Visitantes frente a un cerezo llorón en flor en el jardín Shinjuku Gyoen de Tokio"
          eyebrow="Planifica tu Viaje · Abril"
          title="Tokio en Abril 2027: Clima, Flores y Golden Week"
          subtitle="Empieza con los últimos cerezos y termina con glicinas y la Golden Week. Esto es lo que pasa en la ciudad, qué fechas son oficiales y qué semanas elegiría yo."
          date="enero de 2027"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Clima y luz", href: "#section-01-clima" },
                { num: "02", label: "Flores de abril", href: "#section-02-flores" },
                { num: "03", label: "Calendario de abril", href: "#section-03-calendario" },
                { num: "04", label: "Golden Week", href: "#section-04-golden-week" },
                { num: "05", label: "Qué semana elegir", href: "#section-05-consejos" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Abril en Tokio es templado y lleno de flores: cerezos al principio, azaleas y glicinas después.</h2>
                  <p>
                    <span className="hl-gold">Si puedes elegir, ven entre el 11 y el 28 de abril: ya pasó lo más fuerte de los cerezos y todavía no empieza la Golden Week, que arranca el jueves 29 de abril.</span>
                  </p>
                  <p>
                    Abajo encontrarás las cifras y fechas oficiales de abril de 2027. Si un programa de 2027 aún no estaba publicado cuando lo revisé a finales de diciembre de 2026, lo indico y te doy las fechas de 2026 como referencia.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  En Japón, abril es el mes de los comienzos: empiezan el año escolar y el año fiscal, y la ciudad cambia de ritmo. Para quien viaja, son en realidad tres meses en uno: los <strong className="text-foreground">últimos cerezos</strong>, unas semanas de plena primavera y la <strong className="text-foreground">Golden Week</strong>, una de las épocas en que más viajan los japoneses.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Armé esta guía con fuentes oficiales: la Agencia Meteorológica de Japón para el clima, el Observatorio Astronómico Nacional de Japón para las horas de sol, la Oficina del Gabinete para los feriados y el organizador, el distrito o la oficina de turismo de cada evento para lo demás.
                </p>

                {/* Sección 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Clima y luz</span></div>
                <h2 id="section-01-clima" className="scroll-mt-20">
                  El Clima y las Horas de Luz en Abril
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los valores normales de la Agencia Meteorológica de Japón para el centro de Tokio (1991–2020) dan para abril una temperatura media de <strong className="text-foreground">14.3 °C</strong>, casi cinco grados más que en marzo (9.4 °C). La máxima diaria promedio es de 19.4 °C y la mínima, de 9.8 °C, así que los días son templados, pero las mañanas y las noches siguen frescas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  También llueve más que en invierno: <strong className="text-foreground">133.7 mm</strong> en promedio, con unas <strong className="text-foreground">178.8 horas</strong> de sol en el mes. Conviene tener un plan bajo techo para algún día gris; mi{" "}
                  <Link to="/es/blog/dia-de-lluvia-en-tokio" className="text-accent hover:underline">guía de Tokio con lluvia</Link>
                  {" "}tiene varias ideas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los días ya son largos. Estos son los horarios del Observatorio Astronómico Nacional de Japón para Tokio en 2027:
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
                      <tr><td className="scenario">1 de abril</td><td>5:29</td><td>18:02</td></tr>
                      <tr><td className="scenario">15 de abril</td><td>5:09</td><td>18:14</td></tr>
                      <tr><td className="scenario">30 de abril</td><td>4:51</td><td>18:26</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Lleva capas: una camiseta o camisa para el mediodía, un suéter o chaqueta ligera para la mañana y la noche, y un paraguas plegable. A principios de mes, si vas a cenar al aire libre bajo los cerezos, agrega algo más abrigado.
                </p>

                {/* Sección 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Flores de abril</span></div>
                <h2 id="section-02-flores" className="scroll-mt-20">
                  Qué Flores Verás en Abril
                </h2>

                <h3>Los últimos cerezos (principios de abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En promedio, los cerezos de Tokio llegan a plena floración el <strong className="text-foreground">31 de marzo</strong>, según la Agencia Meteorológica de Japón, pero cambia mucho de un año a otro: en 2024 fue el 4 de abril y en 2026, el 28 de marzo. Para 2027, el primer pronóstico de la empresa Japan Meteorological Corporation, del 17 de diciembre de 2026, calcula la plena floración hacia el 27 de marzo. Es una estimación hecha con tres meses de anticipación, así que revísala de nuevo antes de viajar.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Si llegas en los primeros días de abril, lo más probable es que veas la caída de los pétalos. Mi{" "}
                  <Link to="/es/blog/cerezos-en-flor-tokio" className="text-accent hover:underline">guía de los cerezos en Tokio</Link>
                  {" "}explica los mejores lugares, con horarios y precios.
                </p>

                <h3>Cerezos tardíos en Shinjuku Gyoen (mediados y finales de abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Si los cerezos más famosos ya terminaron, ve a <strong className="text-foreground">Shinjuku Gyoen</strong>. El jardín tiene unos 900 cerezos de unas 70 variedades, y los de flor doble (<em>yaezakura</em>) florecen después: según su página oficial, los Ichiyo, de principios a mediados de abril, y los Kanzan, de un rosa intenso, de mediados a finales de abril. La entrada cuesta 500 yenes. El jardín normalmente cierra los lunes, pero abre todos los días del 25 de marzo al 24 de abril. En los días de más gente de ese período puede pedir reserva previa, así que revisa su página antes de ir.
                </p>

                <h3>Azaleas en el santuario Nezu (abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">santuario Nezu</strong> abre cada primavera su jardín de azaleas (<em>tsutsuji</em>) en una ladera junto al santuario. En 2026, el festival fue del 1 al 30 de abril, y el jardín abría de 9:00 a 17:30, con una contribución de entrada de 500 a 1,000 yenes según el día (gratis hasta los 12 años). El santuario está a 5 minutos a pie de las estaciones Nezu y Sendagi, así que combina bien con un paseo por{" "}
                  <Link to="/es/blog/yanaka-tokio-itinerario" className="text-accent hover:underline">Yanaka</Link>. Las fechas de 2027 aún no estaban publicadas cuando lo revisé el 29 de diciembre de 2026.
                </p>

                <h3>Glicinas en Kameido Tenjin (mediados y finales de abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En <strong className="text-foreground">Kameido Tenjin</strong>, más de 50 glicinas (<em>fuji</em>) cuelgan sobre el estanque y los puentes rojos del santuario. El santuario dice que suelen florecer de mediados a finales de abril, aunque el clima puede mover la fecha varios días. En 2026, el festival fue del 4 al 30 de abril, gratis, con iluminación desde el atardecer hasta las 21:00. Está a unos 15 minutos a pie de las estaciones Kameido y Kinshicho. Las fechas de 2027 aún no estaban publicadas.
                </p>

                <h3>Fuera de Tokio: campos azules y rosas</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Dos paisajes de abril justifican una excursión larga. En el <strong className="text-foreground">parque Hitachi Seaside</strong>, en Ibaraki, las nemófilas cubren una colina de azul de mediados de abril a principios de mayo; en la temporada de 2026 la entrada costaba 800 yenes. Cerca del lago Motosu, el <strong className="text-foreground">Fuji Shibazakura Festival</strong> llena de rosa un campo frente al Monte Fuji; en 2026 fue del 11 de abril al 24 de mayo. Ninguno de los dos había publicado su programa de 2027 en las páginas que revisé. Si te interesa la zona del Fuji, mira mi comparación entre{" "}
                  <Link to="/es/blog/kawaguchiko-vs-hakone-monte-fuji" className="text-accent hover:underline">Kawaguchiko y Hakone</Link>.
                </p>

                {/* Sección 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Calendario de abril</span></div>
                <h2 id="section-03-calendario" className="scroll-mt-20">
                  Qué Hay en Tokio en Abril de 2027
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
                      <tr><td className="scenario">Dom 4 abr*</td><td>Kanamara Matsuri, en Kawasaki</td></tr>
                      <tr><td className="scenario">Jue 8 abr</td><td>Hana Matsuri, el nacimiento de Buda, en Senso-ji</td></tr>
                      <tr><td className="scenario">Sáb 10 abr</td><td>Salen a la venta los boletos del torneo de sumo de mayo</td></tr>
                      <tr><td className="scenario">Dom 11 abr*</td><td>Danza de la Garza Blanca en Senso-ji</td></tr>
                      <tr><td className="scenario">Mié 14 abr</td><td>Sumo de un día en Sumida (Higashin Arena)</td></tr>
                      <tr><td className="scenario">Jue 15 abr</td><td>Sumo de un día en Ariake Arena</td></tr>
                      <tr><td className="scenario">Sáb 17 abr</td><td>Yabusame (tiro con arco a caballo) en el parque Sumida, Asakusa</td></tr>
                      <tr><td className="scenario">Jue 29 abr</td><td>Día de Showa (feriado): empieza la Golden Week</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  * Fecha calculada con la regla habitual del evento (primer domingo de abril y segundo domingo de abril). El programa de 2027 aún no estaba publicado; confírmalo antes de ir.
                </p>

                <h3>Sumo de un día: Sumida (14 de abril) y Ariake (15 de abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En abril los luchadores salen de gira, y en 2027 la gira de primavera pasa por Tokio. El miércoles <strong className="text-foreground">14 de abril</strong> hay una jornada en el gimnasio municipal de Sumida (Higashin Arena), a unos 3 minutos a pie de la estación Kinshicho; según la prensa japonesa, es la primera vez que la gira se detiene en Sumida, el distrito del estadio nacional de sumo. El jueves <strong className="text-foreground">15 de abril</strong> es el turno de Ariake Arena, en la bahía de Tokio, con asientos desde 3,000 yenes en el cuarto piso.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  En las dos fechas las puertas abren a las 9:00 y todo termina hacia las 14:30. Son exhibiciones: los combates no cuentan para la clasificación, y el ambiente es más relajado que en un torneo. El programa de Sumida incluye entrenamiento abierto al público desde las 9:00. Los boletos ya están a la venta desde el otoño de 2026. Si prefieres un torneo de verdad, el siguiente en Tokio es del 9 al 23 de mayo; mi{" "}
                  <Link to="/es/blog/sumo-tokio" className="text-accent hover:underline">guía del sumo en Tokio</Link>
                  {" "}explica cómo comprar los boletos.
                </p>

                <h3>Abril en Asakusa: Buda, garzas y arqueros a caballo</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">8 de abril</strong>, los templos budistas celebran el nacimiento de Buda con el <em>Hana Matsuri</em> (festival de las flores), y Senso-ji hace una ceremonia en el edificio principal. El segundo domingo de abril, el templo suele recibir la <strong className="text-foreground">Danza de la Garza Blanca</strong> (<em>Shirasagi no Mai</em>), un desfile con trajes de la época Heian; en 2026 hubo dos presentaciones, a las 11:30 y a las 14:40, y se cancela si llueve.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El <strong className="text-foreground">sábado 17 de abril</strong>, el parque Sumida, a orillas del río, recibe el <strong className="text-foreground">yabusame</strong>, tiro con arco a caballo de la escuela Ogasawara. Según el distrito de Taito, en 2027 será de 13:00 a 14:30, con una demostración gratuita de tiro con arco a pie desde las 11:45. El tiro a caballo requiere boleto; en 2026 costaba 4,000 yenes. Para armar el resto del día, mira mi{" "}
                  <Link to="/es/blog/guia-asakusa-completa" className="text-accent hover:underline">guía completa de Asakusa</Link>.
                </p>

                <h3>Kanamara Matsuri, en Kawasaki (primer domingo de abril)</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  El santuario Kanayama, junto a la estación Kawasaki-Daishi, celebra el primer domingo de abril uno de los festivales más llamativos de Japón: tres santuarios portátiles con forma de falo recorren las calles para pedir fertilidad, buenos matrimonios y protección contra enfermedades. Es una celebración religiosa y también muy festiva, y atrae a muchísimos visitantes extranjeros. En 2026 fue el 5 de abril; en 2027, el primer domingo es el <strong className="text-foreground">4 de abril</strong>.
                </p>

                {/* Sección 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Golden Week</span></div>
                <h2 id="section-04-golden-week" className="scroll-mt-20">
                  La Golden Week de 2027: del 29 de Abril al 5 de Mayo
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La Golden Week es una serie de feriados muy cercanos entre sí. Estos son los de 2027, según la Oficina del Gabinete de Japón:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Jueves 29 de abril:</strong> Día de Showa (昭和の日)</li>
                  <li><strong>Lunes 3 de mayo:</strong> Día de la Constitución (憲法記念日)</li>
                  <li><strong>Martes 4 de mayo:</strong> Día del Verde (みどりの日)</li>
                  <li><strong>Miércoles 5 de mayo:</strong> Día de los Niños (こどもの日)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  El viernes 30 de abril es laborable, pero quien lo pida libre tendrá siete días seguidos. Durante esa semana, muchos japoneses viajan al mismo tiempo: se llenan los trenes bala, los hoteles y las excursiones clásicas como Kamakura, Nikko y Hakone.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si tu viaje cae ahí, no hace falta cambiarlo, pero sí conviene reservar hoteles y trenes en cuanto puedas, dejar las excursiones para antes del 29 y visitar Tokio temprano por la mañana. Y si piensas salir de la ciudad, mi{" "}
                  <Link to="/es/blog/comparativa-excursiones" className="text-accent hover:underline">comparativa de excursiones</Link>
                  {" "}te ayuda a elegir.
                </p>

                {/* Sección 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Qué semana elegir</span></div>
                <h2 id="section-05-consejos" className="scroll-mt-20">
                  Qué Semana de Abril Elegiría Yo
                </h2>
                <h3>Del 1 al 10 de abril: por los cerezos</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Es la apuesta por los pétalos y, si la primavera viene fría, por la plena floración. También es temporada alta: hoteles más llenos y más gente en los parques. Mis tours cuestan un {PEAK_SEASON.surchargePercent}% más hasta el 10 de abril. Si vienes por Semana Santa, que en 2027 termina el 28 de marzo, mira mi{" "}
                  <Link to="/es/blog/semana-santa-tokio-2027" className="text-accent hover:underline">guía de Semana Santa en Tokio</Link>
                  {" "}y la de{" "}
                  <Link to="/es/blog/tokio-en-marzo" className="text-accent hover:underline">Tokio en marzo</Link>.
                </p>
                <h3>Del 11 al 28 de abril: mi favorita</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Clima templado, cerezos tardíos en Shinjuku Gyoen, azaleas en Nezu y glicinas en Kameido, con menos presión en hoteles y trenes que durante los cerezos o la Golden Week. Eso sí, los dos santuarios se llenan cuando las flores están en su punto, sobre todo el fin de semana, así que ve entre semana y temprano. Un buen día sería Nezu a la hora de abrir, Yanaka después y Kameido Tenjin al anochecer, si ya anunciaron la iluminación.
                </p>
                <h3>Del 29 de abril en adelante: con todo reservado</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Funciona si te quedas en Tokio y llevas hotel y trenes confirmados. Si puedes mover el viaje, los días posteriores al 5 de mayo suelen ser más tranquilos, y coinciden con el torneo de sumo de mayo. Para comparar con otros meses, tengo una guía de{" "}
                  <Link to="/es/blog/mejor-epoca-visitar-tokio" className="text-accent hover:underline">la mejor época para visitar Tokio</Link>.
                </p>

                <InlineCTAEs
                  message="¿Vienes a Tokio en abril? Desde el 11 de abril se aplican los precios normales de los tours, y te propongo una ruta según lo que esté en flor esa semana."
                  linkText="Pregunta por tus fechas de abril →"
                  href={getTourContactHref("es", "yanaka")}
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
                  Fuentes consultadas el 28 y 29 de diciembre de 2026: Agencia Meteorológica de Japón, valores normales de Tokio (1991–2020); Observatorio Astronómico Nacional de Japón, amanecer y puesta de sol en Tokio, abril de 2027; Oficina del Gabinete, feriados de 2027; Shinjuku Gyoen (Ministerio de Medio Ambiente), variedades de cerezos; santuario Nezu y distrito de Bunkyo, festival de las azaleas de 2026; santuario Kameido Tenjin, distrito de Koto y GO TOKYO, festival de las glicinas de 2026; parque Hitachi Seaside; oficina de turismo de Yamanashi; organizadores de las jornadas de sumo de Sumida y Ariake; GO TOKYO y Federación de Turismo de Asakusa, eventos de Senso-ji; distrito de Taito, yabusame de 2027 (revisado el 2 de enero de 2027); Ciudad de Kawasaki, Kanamara Matsuri. El pronóstico de cerezos es de Japan Meteorological Corporation. Las fechas del torneo de sumo de mayo y los horarios de Shinjuku Gyoen vienen de las páginas oficiales citadas en mis guías de cada tema, revisadas en diciembre de 2026.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["yanaka", "asakusa", "imperial-palace"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Temperatura media", value: "14.3 °C" },
                  { label: "Lluvia", value: "133.7 mm" },
                  { label: "Feriado", value: "Jueves 29 de abril" },
                  { label: "Mejor ventana", value: "11 – 28 de abril" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokio en Abril 2027: Clima, Flores y Golden Week",
          datePublished: "2026-12-29",
          dateModified: "2027-01-02",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/tokio-en-abril" },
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

export default EsTokioEnAbril;
