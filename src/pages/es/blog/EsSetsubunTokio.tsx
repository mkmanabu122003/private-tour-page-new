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
    q: "¿Cuándo es Setsubun en 2027?",
    a: "Setsubun cae el miércoles 3 de febrero de 2027, el día anterior a Risshun, el inicio tradicional de la primavera, que es el 4 de febrero. Esas fechas vienen del calendario de 2027 del Observatorio Astronómico Nacional de Japón. Los templos y santuarios de Tokio hacen sus ceremonias de lanzamiento de soya ese mismo día.",
  },
  {
    q: "¿Cuesta algo ver el lanzamiento de soya?",
    a: "Las fichas que consulté de Senso-ji, Zojoji y Kanda Myojin no mencionan ningún precio para verlo, y en los tres se puede entrar al recinto sin boleto.",
  },
  {
    q: "¿A qué hora empieza el lanzamiento de soya?",
    a: "Cada lugar fija su horario, y cuando lo revisé en diciembre de 2026 todavía no se habían publicado los de 2027. En 2026, Senso-ji tuvo desfiles hacia las 11:30 y las 13:30 y el lanzamiento con celebridades hacia las 16:00, la ceremonia de Zojoji empezó a las 12:20 y la de Kanda Myojin a las 14:00. Consulta las páginas oficiales cuando se acerque la fecha.",
  },
  {
    q: "¿Por qué en Senso-ji no se grita \"Oni wa soto\"?",
    a: "En casi todos lados se grita \"Oni wa soto, fuku wa uchi\" (fuera los demonios, que entre la fortuna). En Senso-ji se grita \"Senshu banzei, fuku wa uchi\" (larga vida, que entre la fortuna), porque se cree que los demonios no pueden estar frente a Kannon, la deidad budista a la que está dedicado el templo.",
  },
  {
    q: "¿Setsubun es día feriado?",
    a: "No. Setsubun es una fecha tradicional de cambio de estación, no un feriado nacional, así que las tiendas, las oficinas y los trenes funcionan como siempre. En 2027 el 3 de febrero es miércoles, un día laborable normal.",
  },
];

const EsSetsubunTokio = () => {
  return (
    <Layout>
      <SEO
        title="Setsubun en Tokio 2027: Lanzamiento de Soya en Templos"
        description="Setsubun es el 3 de febrero de 2027. Dónde ver el lanzamiento de soya en Tokio (Senso-ji, Zojoji, Kanda Myojin), horarios de 2026 y cómo llegar."
        canonicalPath="/es/blog/setsubun-tokio"
        hreflang={[
          { lang: "en", path: "/blog/setsubun-in-tokyo" },
          { lang: "es", path: "/es/blog/setsubun-tokio" },
          { lang: "x-default", path: "/blog/setsubun-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Setsubun en Tokio 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/asakusa-sensoji-pagoda.webp"
          imageAlt="La pagoda de cinco pisos del templo Senso-ji en Asakusa, Tokio"
          eyebrow="De temporada · Febrero"
          title="Setsubun en Tokio 2027: Dónde Ver el Lanzamiento de Soya"
          subtitle="El 3 de febrero, templos y santuarios de todo Tokio lanzan granos de soya tostados para ahuyentar la mala suerte antes de la primavera. Te cuento qué pasa, adónde iría a verlo y cómo organizar el día."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Qué es Setsubun", href: "#section-01-que-es-setsubun" },
                { num: "02", label: "Senso-ji", href: "#section-02-sensoji" },
                { num: "03", label: "Zojoji", href: "#section-03-zojoji" },
                { num: "04", label: "Kanda Myojin", href: "#section-04-kanda" },
                { num: "05", label: "Cómo organizarte", href: "#section-05-consejos" },
                { num: "06", label: "Preguntas Frecuentes", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Setsubun es el miércoles 3 de febrero de 2027, y ese día se hacen las grandes ceremonias de lanzamiento de soya de Tokio.</h2>
                  <p>
                    <span className="hl-gold">Si solo vas a ir a un lugar, elige Senso-ji, en Asakusa: ahí celebridades vinculadas al barrio lanzan soya (hacia las 16:00 en 2026) y se grita "que entre la fortuna" sin "fuera los demonios".</span>
                  </p>
                  <p>
                    Cuando revisé las fichas oficiales en diciembre de 2026 todavía no se habían publicado los horarios de 2027. Los que doy abajo son de 2026 y sirven para darte una idea de cómo suele ser. Revisa la página oficial de cada lugar a partir de enero antes de organizarte en torno a una hora.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Si estás en Tokio a principios de febrero, puedes ver una de las costumbres de temporada más antiguas de Japón. En <strong className="text-foreground">Setsubun</strong> (節分), la gente lanza granos de soya tostados para sacar la mala suerte y atraer la buena fortuna para el año. En casa es un pequeño ritual familiar. En los grandes templos y santuarios se vuelve una ceremonia pública, con desfiles, música y multitudes que estiran los brazos para atrapar la soya que se lanza desde un escenario.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Esta guía cubre tres lugares conocidos del centro de Tokio que publican los detalles de su Setsubun en GO TOKYO, el sitio oficial de turismo de la ciudad. No son los únicos, pero es fácil llegar a ellos y cada uno tiene su propio carácter.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Sección 01 · Qué es Setsubun</span></div>
                <h2 id="section-01-que-es-setsubun" className="scroll-mt-20">
                  ¿Qué es Setsubun?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Setsubun significa "división de las estaciones". Hoy el nombre se usa para el día anterior a <strong className="text-foreground">Risshun</strong> (立春), el primer día de la primavera en el calendario antiguo. En 2027, Risshun cae el 4 de febrero, así que Setsubun es el <strong className="text-foreground">3 de febrero</strong>, según el Observatorio Astronómico Nacional de Japón.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  La costumbre principal es el <strong className="text-foreground">mamemaki</strong> (豆まき), el lanzamiento de granos de soya. Se lanzan granos de soya tostados mientras se grita "¡Oni wa soto, fuku wa uchi!", que quiere decir "¡Fuera los demonios, que entre la fortuna!". En muchas casas, el papá o la mamá se pone una máscara de papel de <em>oni</em> (demonio) y los niños le lanzan soya. Mucha gente también se come los granos tostados, uno por cada año de edad, para tener buena salud.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  En los días previos también verás montones de <strong className="text-foreground">ehomaki</strong> (恵方巻), unos rollos gruesos de sushi, en supermercados y tiendas de conveniencia. La costumbre es comerse uno entero, en silencio, mirando hacia la dirección de la suerte del año, que en 2027 es el norte-noroeste según el calendario tradicional. Es una forma fácil y barata de sumarte aunque no puedas ir a ninguna ceremonia.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Sección 02 · Senso-ji</span></div>
                <h2 id="section-02-sensoji" className="scroll-mt-20">
                  Senso-ji, Asakusa: celebridades y un grito diferente
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Senso-ji</strong> (浅草寺), el templo más antiguo de Tokio, celebra su <strong className="text-foreground">Setsubun-e</strong> (節分会) el 3 de febrero. GO TOKYO cuenta que Senso-ji fue el primer templo en celebrar Setsubun para la gente común, y que su magnitud ya aparecía descrita en una antigua guía de los lugares famosos de Edo.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Horario de 2026:</strong> desfiles hacia las 11:30 y las 13:30, cada uno seguido de un servicio budista, el lanzamiento de soya y el Fukuju-no-mai, la danza de los siete dioses de la fortuna</li>
                  <li><strong>Lanzamiento con celebridades:</strong> hacia las 16:00 en 2026, organizado por la Federación de Turismo de Asakusa, con artistas y personalidades vinculadas a Asakusa</li>
                  <li><strong>El grito:</strong> "Senshu banzei, fuku wa uchi" (larga vida, que entre la fortuna). No se dice "fuera los demonios", porque se cree que los demonios no pueden estar frente a Kannon, la deidad del templo</li>
                  <li><strong>Cómo llegar:</strong> unos 5 minutos a pie desde la estación de Asakusa (línea Ginza de Tokyo Metro, línea Tobu Skytree, Tsukuba Express) o desde la salida A4 de la línea Toei Asakusa</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Asakusa es donde empecé como guía. La sesión con celebridades al final de la tarde es la que más gente atrae, así que si prefieres ver la ceremonia con más espacio, ve a una de las sesiones más tempranas. En mi{" "}
                  <Link to="/es/blog/asakusa-tokio-guia" className="text-accent hover:underline">guía de Asakusa</Link>
                  {" "}tienes ideas para el resto del día.
                </p>

                <InlineCTAEs
                  message="¿Vas a estar en Tokio el 3 de febrero y te gustaría ver Setsubun en Senso-ji con alguien que te explique lo que está pasando, en español?"
                  linkText="Pregunta por un tour por Asakusa →"
                  href={getTourContactHref("es", "asakusa")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Sección 03 · Zojoji</span></div>
                <h2 id="section-03-zojoji" className="scroll-mt-20">
                  Zojoji, Shiba: soya al pie de la Torre de Tokio
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Zojoji</strong> (増上寺) es un gran templo en el parque Shiba, con la Torre de Tokio justo detrás. Su <strong className="text-foreground">Setsubun Tsuina-shiki</strong> (節分追儺式), una ceremonia para alejar la desgracia, empieza con un desfile frente al Sangedatsumon, la gran puerta de madera del templo, declarada Bien Cultural Importante.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Inicio en 2026:</strong> 12:20</li>
                  <li><strong>Qué pasa:</strong> hombres y mujeres nacidos en un año del animal del zodiaco en curso (<em>toshi-otoko</em> y <em>toshi-onna</em>) encabezan el desfile con el traje tradicional <em>kamishimo</em>, seguidos de niños de preescolar. Se prepara mochi (pastel de arroz) en un escenario, los niños hacen una pequeña obra en la que ahuyentan a los demonios con soya, y luego luchadores de sumo, deportistas y artistas hacen el lanzamiento principal</li>
                  <li><strong>Cómo llegar:</strong> unos 3 minutos desde la salida A1 de la estación de Onarimon (línea Toei Mita), unos 7 minutos desde la salida A6 de la estación de Daimon (líneas Toei Oedo y Asakusa) o unos 15 minutos desde la estación JR de Hamamatsucho</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Si tu viaje no coincide con un torneo de sumo, es una oportunidad de ver luchadores fuera de uno (participaron en 2026). La Torre de Tokio está a pocos pasos, así que es fácil pasar ahí toda la tarde.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Sección 04 · Kanda Myojin</span></div>
                <h2 id="section-04-kanda" className="scroll-mt-20">
                  Kanda Myojin: demonios, dioses de la fortuna y un rito con arco
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Kanda Myojin</strong> (神田明神) es un santuario sintoísta entre Ochanomizu y Akihabara. Su <strong className="text-foreground">Setsubun-sai</strong> (節分祭) es de los más teatrales: un demonio rojo y uno azul desfilan junto a Daikoku y Ebisu, dos de los dioses de la fortuna.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Inicio en 2026:</strong> 14:00</li>
                  <li><strong>Qué pasa:</strong> antes de que vuele la soya, sacerdotes vestidos de guerreros antiguos hacen el <em>meigen no gi</em> (鳴弦の儀), un rito con arco en el que simulan disparar flechas hacia el noreste y el suroeste, las direcciones por las que, según la tradición, entran los demonios. Después, hombres y mujeres nacidos en un año del animal del zodiaco en curso lanzan soya desde una pasarela especial</li>
                  <li><strong>Cómo llegar:</strong> unos 5 minutos a pie desde la estación de Ochanomizu (JR o línea Marunouchi de Tokyo Metro), unos 5 minutos desde la salida B1 de la estación de Shin-Ochanomizu (línea Chiyoda de Tokyo Metro) o unos 7 minutos desde la estación de Akihabara (JR o línea Hibiya de Tokyo Metro)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Akihabara está al lado, por si quieres juntar el Tokio antiguo y el moderno en una sola tarde.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Sección 05 · Cómo organizarte</span></div>
                <h2 id="section-05-consejos" className="scroll-mt-20">
                  Cómo organizar tu día de Setsubun
                </h2>
                <h3>Revisa los horarios en enero</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los horarios de arriba son de 2026. Los templos y santuarios suelen anunciar el programa del nuevo año en enero, y GO TOKYO también publica los eventos principales. En 2027, el 3 de febrero es miércoles.
                </p>
                <h3>Multitudes y cómo atrapar soya</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Cuando empiezan a lanzar la soya, la gente se echa hacia adelante. Si vas con niños pequeños o con personas mayores, quédate atrás o a un lado, desde donde también se ve bien. Cuida tu celular y tu bolsa, y no empujes para atrapar soya: la ceremonia vale la pena aunque solo la veas.
                </p>
                <h3>Elige uno, quizá dos</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ver los tres te obligaría a cruzar la ciudad corriendo entre multitudes. Una visita tranquila y un rato por el barrio se disfruta más. Si vas a estar en Tokio durante la temporada, mi{" "}
                  <Link to="/es/blog/ciruelos-en-flor-tokio" className="text-accent hover:underline">guía de los ciruelos en flor</Link>
                  {" "}cuenta qué florece en febrero, y mi{" "}
                  <Link to="/es/blog/etiqueta-templos-santuarios" className="text-accent hover:underline">guía de etiqueta en templos y santuarios</Link>
                  {" "}explica cómo visitarlos con respeto.
                </p>

                <InlineCTAEs
                  message="¿Planeas un viaje en febrero y te gustaría un día en español armado en torno a Setsubun y el Tokio antiguo?"
                  linkText="Pregunta por un tour a tu medida →"
                  href={getTourContactHref("es", "custom")}
                />

                {/* Section 06 */}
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
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Fecha", value: "Mié 3 feb 2027" },
                  { label: "El más fácil", value: "Senso-ji" },
                  { label: "Sumo (2026)", value: "Zojoji" },
                  { label: "Precio", value: "Sin precio publicado" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Setsubun en Tokio 2027: Dónde Ver el Lanzamiento de Soya",
          datePublished: "2026-12-13",
          dateModified: "2026-12-13",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es",
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/es/blog/setsubun-tokio" },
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

export default EsSetsubunTokio;
