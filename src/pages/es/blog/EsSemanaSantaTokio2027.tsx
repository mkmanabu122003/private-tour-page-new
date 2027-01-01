import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { siteDisplayPrice } from "@/data/tourPrices";

type SpringPlan = {
  slug: string;
  label: string;
  title: string;
  duration: string;
  price: string;
  tourPath: string;
  points: string[];
};

const SPRING_PLANS: SpringPlan[] = [
  {
    slug: "asakusa",
    label: "Plan 1 · Medio día",
    title: "Asakusa y los cerezos del río Sumida",
    duration: "3 horas",
    price: siteDisplayPrice("asakusa", "es"),
    tourPath: "/es/tours/asakusa",
    points: [
      "La puerta Kaminarimon, la calle Nakamise y el templo Senso-ji",
      "Paseo por la orilla del río Sumida, con el Tokyo Skytree de fondo",
      "Ideal para el primer día, cuando todavía te estás adaptando al horario",
    ],
  },
  {
    slug: "yanaka",
    label: "Plan 2 · Medio día tranquilo",
    title: "Yanaka: cerezos sin multitudes",
    duration: "4 horas",
    price: siteDisplayPrice("yanaka", "es"),
    tourPath: "/es/tours/yanaka",
    points: [
      "El camino de cerezos del cementerio de Yanaka y los templos del barrio",
      "Calles del viejo Tokio y la calle comercial Yanaka Ginza; el tour termina en el parque Ueno, otro clásico del hanami",
      "La mejor opción si viajas con niños o con padres mayores y quieres evitar el gentío",
    ],
  },
  {
    slug: "imperial-palace",
    label: "Plan 3 · Corto",
    title: "El Palacio Imperial en primavera",
    duration: "2,5 horas",
    price: siteDisplayPrice("imperial-palace", "es"),
    tourPath: "/es/tours/imperial-palace",
    points: [
      "Jardines del Este del Palacio Imperial y el puente Nijubashi",
      "Después del tour puedes seguir por tu cuenta hasta Chidorigafuchi, en el foso del palacio",
      "Encaja bien en una mañana antes de una tarde libre de compras",
    ],
  },
  {
    slug: "custom",
    label: "Plan 4 · Día completo",
    title: "Un día de primavera a tu medida",
    duration: "Flexible",
    price: siteDisplayPrice("custom", "es"),
    tourPath: "/es/tours/custom",
    points: [
      "Combinamos los lugares de sakura que mejor estén ese día (Yanaka, Ueno, Sumida, Chidorigafuchi…)",
      "Ajusto la ruta a la floración real de la semana de tu viaje",
      "Para familias y grupos que quieren un día entero en español sin preocuparse por el transporte",
    ],
  },
];

const EsSemanaSantaTokio2027 = () => {
  return (
    <Layout>
      <SEO
        title="Semana Santa 2027 en Tokio: Cerezos y Tours en Español"
        description="Semana Santa 2027 (21–28 de marzo) coincide con el inicio de los cerezos en Tokio. Fechas, qué esperar y 4 planes en español. Reserva con antelación."
        canonicalPath="/es/blog/semana-santa-tokio-2027"
        hreflang={[
          { lang: "es", path: "/es/blog/semana-santa-tokio-2027" },
          { lang: "x-default", path: "/es/blog/semana-santa-tokio-2027" },
        ]}
        breadcrumbs={[
          { name: "Inicio", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Semana Santa 2027 en Tokio" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/shinjuku-gyoen-cherry-blossoms.webp"
          imageAlt="Cerezos en flor en un jardín de Tokio a finales de marzo"
          eyebrow="Planifica tu Viaje"
          title="Semana Santa 2027 en Tokio: Cerezos en Flor y Tours Privados en Español"
          subtitle="Escrito por Manabu, guía-intérprete con licencia nacional (全国通訳案内士), que guía en japonés, inglés y español."
          date="diciembre de 2026"
          backHref="/es/blog"
          backLabel="Volver al Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Fechas de Semana Santa 2027", href: "#section-01-fechas" },
                { num: "02", label: "¿Habrá cerezos en flor?", href: "#section-02-cerezos" },
                { num: "03", label: "4 planes de primavera", href: "#section-03-planes" },
                { num: "04", label: "Consejos para esa semana", href: "#section-04-consejos" },
                { num: "05", label: "Preguntas Frecuentes", href: "#section-05-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Respuesta rápida</p>
                  <h2>Sí, Semana Santa 2027 es una buena semana para Tokio.</h2>
                  <p>
                    La Semana Santa va del <strong>21 al 28 de marzo de 2027</strong>, y en un año normal{" "}
                    <span className="hl-gold">los cerezos de Tokio empiezan a florecer hacia el 24 de marzo y llegan a plena floración hacia el 31</span>.
                  </p>
                  <p>
                    Es también una de las semanas más concurridas del año en los parques, así que conviene reservar guía y alojamiento con antelación.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-4">
                  Cada año recibo consultas de familias de España, México y otros países de habla hispana que aprovechan las vacaciones de Semana Santa para venir a Japón. Muchas me hacen la misma pregunta: "¿Veremos los cerezos?". En 2027 la respuesta es bastante prometedora, porque la Semana Santa cae justo al inicio de la temporada del sakura en Tokio.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  En esta página te explico las fechas, qué puedes esperar de la floración y cuatro planes privados en español que funcionan muy bien esa semana.
                </p>

                <div className="section-eyebrow"><span>Sección 01 · Fechas de Semana Santa 2027</span></div>
                <h2 id="section-01-fechas" className="scroll-mt-20">
                  Fechas de Semana Santa 2027 y vacaciones
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Domingo de Ramos:</strong> 21 de marzo de 2027</li>
                  <li><strong>Jueves Santo:</strong> 25 de marzo de 2027</li>
                  <li><strong>Viernes Santo:</strong> 26 de marzo de 2027</li>
                  <li><strong>Domingo de Resurrección:</strong> 28 de marzo de 2027</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">En España</strong>, el Viernes Santo es festivo nacional, el Jueves Santo es festivo en la mayoría de las comunidades autónomas y el Lunes de Pascua (29 de marzo) lo es en algunas, como Cataluña, la Comunitat Valenciana, Baleares, La Rioja, Navarra y el País Vasco. Las vacaciones escolares cambian según la comunidad.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong className="text-foreground">En México</strong>, el calendario escolar de la SEP para el ciclo 2026-2027 sitúa el receso de Semana Santa entre finales de marzo y principios de abril. Si viajas desde otro país de Latinoamérica, revisa el calendario oficial de tu país, porque las fechas de vacaciones varían.
                </p>

                <div className="section-eyebrow"><span>Sección 02 · ¿Habrá cerezos en flor?</span></div>
                <h2 id="section-02-cerezos" className="scroll-mt-20">
                  ¿Habrá cerezos en flor en Semana Santa 2027?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Ya hay un primer pronóstico. El 17 de diciembre de 2026, la empresa privada Japan Meteorological Corporation anunció para Tokio la primera floración hacia el 19 de marzo y la plena floración hacia el 27 de marzo de 2027, es decir, en plena Semana Santa. Con tanta antelación las fechas aún pueden moverse varios días, así que conviene compararlas con las medias de la Agencia Meteorológica de Japón (JMA), que observa el árbol de referencia de Tokio en el santuario Yasukuni:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Primera floración (開花), media 1991–2020:</strong> 24 de marzo</li>
                  <li><strong>Plena floración (満開), media 1991–2020:</strong> 31 de marzo</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Los últimos años muestran cuánto puede variar:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>2023:</strong> floración el 14 de marzo y plena floración el 22, muy temprano</li>
                  <li><strong>2024:</strong> floración el 29 de marzo y plena floración el 4 de abril, tarde</li>
                  <li><strong>2025:</strong> floración el 24 de marzo y plena floración el 30, casi en la media</li>
                  <li><strong>2026:</strong> floración el 19 de marzo</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <span className="hl-gold">En un año normal, la Semana Santa 2027 coincide con las primeras flores y con los días previos a la plena floración</span>. Si la primavera es cálida, como en 2023, podrías encontrar los cerezos en su mejor momento. Si es fría, como en 2024, verás sobre todo los primeros árboles abiertos, que en Tokio ya son muchos: las variedades tempranas y los árboles bien soleados se adelantan al árbol de referencia.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  La próxima actualización de ese pronóstico está prevista para el 5 de enero de 2027. Si quieres saber más sobre los lugares concretos, tengo una{" "}
                  <Link to="/es/blog/cerezos-en-flor-tokio" className="text-accent hover:underline">guía de los mejores lugares para ver cerezos en Tokio</Link>, y otra con el clima y los festivales de{" "}
                  <Link to="/es/blog/tokio-en-marzo" className="text-accent hover:underline">Tokio en marzo</Link>.
                </p>

                <InlineCTAEs
                  message="¿Viajas en Semana Santa 2027 y quieres ver los cerezos con un guía que habla español?"
                  linkText="Consulta disponibilidad para esas fechas →"
                  href={getTourContactHref("es", "custom")}
                />

                <div className="section-eyebrow"><span>Sección 03 · 4 planes de primavera</span></div>
                <h2 id="section-03-planes" className="scroll-mt-20">
                  4 planes privados en español para la semana de los cerezos
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Todos son tours privados solo para tu grupo, con precio por grupo. Puedes reservar uno o combinar varios en días distintos.
                </p>

                <div className="space-y-6 mb-8">
                  {SPRING_PLANS.map((plan) => (
                    <div key={plan.slug} className="rounded-2xl border border-border bg-card p-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-2">{plan.label}</p>
                      <h3>{plan.title}</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        {plan.duration} · {plan.price}
                      </p>
                      <ul className="list-disc pl-6 space-y-1 text-muted-foreground mb-4">
                        {plan.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                      <div className="flex flex-wrap gap-3">
                        <Link to={getTourContactHref("es", plan.slug)} className="btn-accent inline-flex items-center gap-2">
                          Consultar disponibilidad
                        </Link>
                        <Link to={plan.tourPath} className="btn-outline inline-flex items-center gap-2">
                          Ver el tour
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="section-eyebrow"><span>Sección 04 · Consejos para esa semana</span></div>
                <h2 id="section-04-consejos" className="scroll-mt-20">
                  Consejos para Tokio en Semana Santa
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Reserva pronto:</strong> finales de marzo es temporada alta en Tokio, y los guías y hoteles se llenan antes que en otras épocas.</li>
                  <li><strong>Ve temprano:</strong> los parques famosos se llenan a media mañana, sobre todo el fin de semana. A primera hora la luz también es mejor para las fotos.</li>
                  <li><strong>Deja días flexibles:</strong> si puedes, no fijes el día de los cerezos hasta la semana anterior, cuando ya se sabe cómo va la floración.</li>
                  <li><strong>Lleva abrigo:</strong> las mañanas y las noches de finales de marzo todavía son frescas en Tokio.</li>
                  <li><strong>Combina con otras visitas:</strong> si llegas antes de la floración, los barrios históricos y los jardines siguen siendo preciosos. Mira mi{" "}
                    <Link to="/es/blog/itinerario-tokio-5-dias" className="text-accent hover:underline">itinerario de 5 días en Tokio</Link>
                    {" "}para repartir los días.
                  </li>
                </ul>

                <div className="section-eyebrow"><span>Sección 05 · Preguntas Frecuentes</span></div>
                <h2 id="section-05-faq" className="scroll-mt-20">
                  Preguntas Frecuentes
                </h2>
                <div className="faq-block space-y-8">
                  <div>
                    <h3 className="text-foreground">¿Cuándo es la Semana Santa de 2027?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Del domingo 21 de marzo (Domingo de Ramos) al domingo 28 de marzo de 2027 (Domingo de Resurrección).
                    </p>
                  </div>
                  <div>
                    <h3 className="text-foreground">¿Veré los cerezos en flor en Tokio durante la Semana Santa de 2027?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Es probable que veas cerezos en flor. En un año normal la floración empieza hacia el 24 de marzo y la plena floración llega hacia el 31, según las medias de la Agencia Meteorológica de Japón. El primer pronóstico para 2027, publicado el 17 de diciembre de 2026, sitúa la primera floración hacia el 19 de marzo y la plena floración hacia el 27 de marzo, justo antes del Domingo de Resurrección.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-foreground">¿Los tours son en español?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Sí. Soy guía-intérprete con licencia nacional y guío en español, además de en inglés y japonés. Los tours son privados, solo para tu grupo.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-foreground">¿Con cuánta antelación debo reservar?</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Para Semana Santa te recomiendo escribirme en cuanto tengas los vuelos. Es una de las épocas con más demanda del año en Tokio.
                    </p>
                  </div>
                </div>

                {/* CTA */}
                <div className="my-12 p-8 bg-accent/5 border border-accent/20 rounded-2xl">
                  <h3>¿Vienes a Tokio en Semana Santa 2027?</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Cuéntame tus fechas, cuántos sois y qué os gustaría ver. Te propongo una ruta de primavera en español adaptada a tu grupo.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <Link to={getTourContactHref("es", "custom")} className="btn-accent inline-flex items-center gap-2">
                      Consultar mis fechas
                    </Link>
                    <Link to="/es/tours" className="btn-outline inline-flex items-center gap-2">
                      Ver todos los tours
                    </Link>
                  </div>
                </div>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "imperial-palace"]} lang="es" />
                </div>
              </article>

              <BlogArticleAside />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "BlogPosting",
          headline: "Semana Santa 2027 en Tokio: Cerezos en Flor y Tours Privados en Español",
          datePublished: "2026-12-02",
          dateModified: "2026-12-24",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Guía con Licencia" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          inLanguage: "es"
        })}} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org", "@type": "FAQPage",
          mainEntity: [
            { "@type": "Question", name: "¿Cuándo es la Semana Santa de 2027?", acceptedAnswer: { "@type": "Answer", text: "Del domingo 21 de marzo (Domingo de Ramos) al domingo 28 de marzo de 2027 (Domingo de Resurrección)." }},
            { "@type": "Question", name: "¿Veré los cerezos en flor en Tokio durante la Semana Santa de 2027?", acceptedAnswer: { "@type": "Answer", text: "Es probable que veas cerezos en flor. En un año normal la floración empieza hacia el 24 de marzo y la plena floración llega hacia el 31, según las medias de la Agencia Meteorológica de Japón. El primer pronóstico para 2027, publicado el 17 de diciembre de 2026, sitúa la primera floración hacia el 19 de marzo y la plena floración hacia el 27 de marzo, justo antes del Domingo de Resurrección." }},
            { "@type": "Question", name: "¿Los tours son en español?", acceptedAnswer: { "@type": "Answer", text: "Sí. Manabu es guía-intérprete con licencia nacional y guía en español, además de en inglés y japonés. Los tours son privados, solo para tu grupo." }},
            { "@type": "Question", name: "¿Con cuánta antelación debo reservar?", acceptedAnswer: { "@type": "Answer", text: "Para Semana Santa se recomienda escribir en cuanto tengas los vuelos. Es una de las épocas con más demanda del año en Tokio." }}
          ]
        })}} />
      </div>
    </Layout>
  );
};

export default EsSemanaSantaTokio2027;
