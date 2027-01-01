import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTAEs } from "@/components/blog/InlineCTAEs";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";

const faqs = [
  {
    q: "¿Cuánto tiempo necesito para una excursión a Kawagoe desde Tokio?",
    a: "Medio día (4-5 horas incluyendo el transporte) cubre cómodamente el barrio de almacenes, la torre de campana y el callejón de los dulces. Un día completo (6-8 horas) te permite añadir el templo Kitain, explorar callejuelas secundarias y comer sin prisas. La mayoría de mis clientes hacen la visita de medio día y quedan satisfechos.",
  },
  {
    q: "¿El JR Pass sirve para llegar a Kawagoe?",
    a: "Sí, la ruta de JR desde Shinjuku (líneas Saikyo y Kawagoe) tarda alrededor de una hora hasta la estación de Kawagoe. Sin embargo, la línea Tobu Tojo desde Ikebukuro tarda unos 30 minutos y no está cubierta por el JR Pass. A menos que vayas a usar activamente el JR Pass ese día, la línea Tobu (¥490 por trayecto) es mejor opción.",
  },
  {
    q: "¿Cuál es la mejor época para visitar Kawagoe?",
    a: "Las mañanas entre semana son ideales para evitar multitudes. El otoño (octubre-noviembre) es perfecto por el clima y la temporada de boniato. El Festival de Kawagoe, uno de los festivales de carrozas más impresionantes de Japón, se celebra el tercer domingo de octubre y el día anterior (según esa regla, el 16 y 17 de octubre en 2027). Es espectacular, pero atrae a enormes multitudes. La primavera y el invierno también son buenas épocas; el verano es caluroso pero manejable.",
  },
  {
    q: "¿Merece la pena visitar Kawagoe si ya voy a Kamakura?",
    a: "Sí, son experiencias completamente diferentes. Kamakura gira en torno a templos, naturaleza y el Gran Buda. Kawagoe se centra en la cultura mercantil, los antiguos almacenes de arcilla y la gastronomía. Se complementan a la perfección. Muchos de mis clientes hacen ambas en días diferentes y dicen que Kawagoe fue la sorpresa inesperada del viaje.",
  },
  {
    q: '¿Es Kawagoe la auténtica "Pequeña Edo" de Japón?',
    a: "Kawagoe es una de las ciudades que llevan el apodo de Pequeña Edo (Koedo), y se lo ganó como ciudad castillo y centro comercial que abastecía a la capital. La mayoría de sus almacenes no son del período Edo, sino de la era Meiji: se construyeron después del gran incendio de 1893, siguiendo el modelo de la Casa Osawa, de 1792, que sobrevivió al fuego. Muchos siguen en uso como tiendas y cafeterías.",
  },
];

const EsExcursionKawagoeDesdeTokio = () => {
  return (
    <Layout>
      <SEO
        title="Kawagoe desde Tokio 2027: La Pequeña Edo a 30 min"
        description="Kawagoe, la Pequeña Edo, está a 30 minutos de Ikebukuro. Ruta completa, dulces de boniato, precios de transporte y cómo evitar las multitudes."
        canonicalPath="/es/blog/excursion-kawagoe-desde-tokio"
        hreflang={[
          { lang: "en", path: "/blog/kawagoe-day-trip-from-tokyo" },
          { lang: "es", path: "/es/blog/excursion-kawagoe-desde-tokio" },
          { lang: "x-default", path: "/blog/kawagoe-day-trip-from-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/es" },
          { name: "Blog", path: "/es/blog" },
          { name: "Excursión Kawagoe" },
        ]}
      />

      <div className="prose-editorial">

            {/* Hero — overlaid title (BlogArticleHero) */}
      <BlogArticleHero
        image="/images/blog/kawagoe-kurazukuri-hero.webp"
        imageAlt="Calle histórica de almacenes kurazukuri en Kawagoe, la Pequeña Edo"
        eyebrow="Guías de Excursiones"
        title="Kawagoe desde Tokio: La Pequeña Edo Que la Mayoría de Turistas No Conoce"
        subtitle="Escrito por Manabu, Guía-Intérprete con Licencia Nacional del Gobierno de Japón (全国通訳案内士) con más de 500 tours privados completados."
        date="diciembre de 2026"
        backHref="/es/blog"
        backLabel="Volver al Blog"
      />

      

            <section className="py-16">
        <div className="container-section">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
            <BlogArticleToc items={[
          { num: "01", label: "Por qué Kawagoe se llama…", href: "#section-01-por-qué-kawagoe-se-llama-la-pequeña-edo" },
          { num: "02", label: "Cómo llegar", href: "#section-02-cómo-llegar" },
          { num: "03", label: "Qué ver", href: "#section-03-qué-ver" },
          { num: "04", label: "Qué comer en Kawagoe", href: "#section-04-qué-comer-en-kawagoe" },
          { num: "05", label: "Kawagoe vs. Nikko vs. Kamakura", href: "#section-05-kawagoe-vs-nikko-vs-kamakura" },
          { num: "06", label: "FAQ", href: "#section-06-faq" }
            ]} />

            <article>

            <p className="text-sm text-muted-foreground mb-8">Última actualización: diciembre de 2026</p>

            {/* Introducción */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Treinta minutos. Eso es todo lo que necesitas para pasar del caos de la estación de Ikebukuro a una calle que parece sacada del Japón antiguo. Sin billete de tren bala, sin transbordos complicados, sin comprometer un día entero. Solo un tren directo en la línea Tobu Tojo y, de repente, estás frente a almacenes de paredes de arcilla que los comerciantes construyeron para proteger sus mercancías del fuego, y que hoy siguen siendo negocios.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Muchos de quienes visitan Tokio por primera vez planean antes Kamakura o Nikko y dejan fuera Kawagoe. Si preparas un viaje a Tokio en 2027 y buscas algo fácil, esta es la excursión de un día que yo pondría en lo más alto de tu lista.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Aquí tienes todo lo que necesitas para planear una <strong className="text-foreground">excursión a Kawagoe desde Tokio</strong>, contado por un guía que lleva clientes aquí regularmente y sigue descubriendo nuevas razones para volver.
            </p>

            {/* Por qué se llama Pequeña Edo */}
            <div className="section-eyebrow"><span>Sección 01 · Por qué Kawagoe se llama "la Pequeña Edo"</span></div>
            <h2 id="section-01-por-qué-kawagoe-se-llama-la-pequeña-edo" className="scroll-mt-20">
              Por qué Kawagoe se llama "la Pequeña Edo"
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Durante el período Edo (1603-1868), Kawagoe era una de las ciudades castillo más importantes cerca de la capital. Abastecía a Edo (la actual Tokio) de mercancías a través del río Shingashi, y sus comerciantes se enriquecieron con ese comercio. Pero en 1893 un gran incendio quemó más de un tercio de la ciudad. Uno de los edificios que se salvaron fue una casa de comerciantes de paredes de arcilla construida en 1792, hoy llamada Casa Osawa, y sirvió de modelo para la reconstrucción. El estilo se llama kurazukuri: gruesas paredes de arcilla con acabado de yeso negro, pesados tejados de teja y gruesas puertas dobles que se cierran contra el fuego.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              La ironía es que mientras el antiguo Edo, la ciudad a la que abastecía Kawagoe, fue casi completamente destruido por terremotos y bombardeos, la calle reconstruida de Kawagoe sobrevivió. La mayoría de los edificios que verás son de la era Meiji, posteriores al incendio de 1893, y no del período Edo, pero la calle se sigue pareciendo más al viejo Edo que cualquier lugar en la Tokio actual. Edificios kurazukuri de dos plantas flanquean ambos lados, con sus paredes oscuras y sus pesadas puertas.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Yo se lo explico así a mis clientes: si quieres entender cómo era realmente la Tokio del período Edo, las calles de los comerciantes, el comercio, la arquitectura, Kawagoe es lo más cerca que vas a estar. La propia Tokio siguió adelante. Kawagoe recordó. Para los amantes de la historia, es como encontrar una cápsula del tiempo a media hora de la metrópoli más moderna del mundo.
            </p>

            {/* Cómo llegar */}
            <div className="section-eyebrow"><span>Sección 02 · Cómo llegar</span></div>
            <h2 id="section-02-cómo-llegar" className="scroll-mt-20">
              Cómo llegar (y qué tren tomar)
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Hay cuatro formas de llegar a Kawagoe desde el centro de Tokio, y la mejor depende de dónde salgas:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Línea Tobu Tojo desde Ikebukuro (recomendada):</strong> Unos 30 minutos en tren directo, ¥490 (¥481 con tarjeta IC). Es sencillo y te deja en la estación de Kawagoe. Es la opción más rápida y la que uso con mis clientes.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Línea Fukutoshin desde Shinjuku-sanchome:</strong> Algunos trenes del metro continúan por la línea Tobu Tojo, así que puedes llegar a Kawagoe sin transbordos. Unos 45 minutos, ¥590 (¥576 con tarjeta IC). Es práctico si te alojas en Shinjuku o Shibuya.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Línea Seibu Shinjuku desde la estación Seibu-Shinjuku:</strong> Alrededor de una hora en los trenes normales, ¥600 (¥592 con tarjeta IC), o unos 45 minutos en el expreso limitado Koedo, con asiento reservado, por ¥600 más. Ojo: NO es la estación de Shinjuku normal. Es una estación separada, a 5 minutos a pie al norte. Llega a la estación Hon-Kawagoe, que en realidad está más cerca del barrio de almacenes.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Línea JR Kawagoe desde Shinjuku (vía Saikyo Line):</strong> Alrededor de una hora, ¥810, cubierto por el JR Pass. Llega a la estación de Kawagoe. Solo elige esta opción si tienes un JR Pass y quieres aprovecharlo. Si no, la línea Tobu es más rápida y más barata.
              </li>
            </ul>

            {/* Comparación de costes de transporte */}
            <h3>
              Comparación de costes de transporte (ida y vuelta)
            </h3>
            <div className="overflow-x-auto mb-8">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-foreground font-medium">Ruta</th>
                    <th className="text-left py-3 px-4 text-foreground font-medium">Tiempo</th>
                    <th className="text-left py-3 px-4 text-foreground font-medium">Coste ida/vuelta</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-4 text-muted-foreground">Tobu Tojo (Ikebukuro)</td>
                    <td className="py-3 px-4 text-muted-foreground">30 min</td>
                    <td className="py-3 px-4 text-muted-foreground">¥980</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-4 text-muted-foreground">Fukutoshin y Tobu Tojo (Shinjuku-sanchome)</td>
                    <td className="py-3 px-4 text-muted-foreground">45 min</td>
                    <td className="py-3 px-4 text-muted-foreground">¥1.180</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-4 text-muted-foreground">Seibu Shinjuku</td>
                    <td className="py-3 px-4 text-muted-foreground">60 min</td>
                    <td className="py-3 px-4 text-muted-foreground">¥1.200</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-4 text-muted-foreground">JR Kawagoe Line (Shinjuku)</td>
                    <td className="py-3 px-4 text-muted-foreground">60 min</td>
                    <td className="py-3 px-4 text-muted-foreground">¥1.620 (incluido con JR Pass)</td>
                  </tr>
                  <tr className="border-b border-border/50">
                    <td className="py-3 px-4 text-foreground font-medium">Kawagoe Discount Pass Premium (Tobu, desde Ikebukuro)</td>
                    <td className="py-3 px-4 text-muted-foreground">30 min</td>
                    <td className="py-3 px-4 text-muted-foreground">¥1.200 (tren + bus ilimitado)</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Como ves, Kawagoe es una de las excursiones más económicas desde Tokio. Por menos de ¥1.000 ida y vuelta, estás en otra época. En comparación, la ida y vuelta a Nikko con Tobu cuesta ¥2.800 en trenes normales y unos ¥6.100 o más en tren expreso, y a Kamakura, unos ¥2.100. Si buscas una escapada asequible y rápida, Kawagoe no tiene competencia.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Consejo del guía:</strong> El KAWAGOE DISCOUNT PASS PREMIUM de Tobu cuesta ¥1.200 (¥600 para niños) e incluye el trayecto de ida y vuelta desde Ikebukuro más un día de autobuses Tobu en Kawagoe, entre ellos el autobús circular Koedo. Necesitas tu pasaporte para comprarlo. El pase normal, más barato, que todavía mencionan guías antiguas dejó de venderse el 31 de marzo de 2026. La ida y vuelta normal cuesta ¥980, así que el pase solo compensa si vas a usar el autobús entre la estación, el barrio de almacenes y la zona de templos. Si prefieres caminar, no lo necesitas: toda la ciudad se recorre cómodamente a pie.
            </p>

            {/* Qué ver */}
            <div className="section-eyebrow"><span>Sección 03 · Qué ver</span></div>
            <h2 id="section-03-qué-ver" className="scroll-mt-20">
              Qué ver: El barrio de almacenes, la torre de campana y el callejón de los dulces
            </h2>

            <h3>El barrio de almacenes kurazukuri</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Esta es la atracción principal y la razón de hacer una <strong className="text-foreground">excursión a Kawagoe desde Tokio</strong>. En la zona de la calle Ichibangai quedan más de treinta edificios kurazukuri, la mayoría convertidos en tiendas, cafeterías y galerías que conservan sus fachadas originales. El efecto es como caminar por un museo viviente. Los edificios son auténticos (casi todos de la era Meiji, más la Casa Osawa de 1792), pero son negocios en funcionamiento, no piezas de exposición detrás de un cristal.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Fíjate en los detalles: las contraventanas a prueba de incendios que podían sellarse durante los fuegos, los emblemas familiares (kamon) tallados sobre las puertas y las variaciones en el grosor de los muros que delatan la riqueza de cada comerciante. Cuanto más gruesos los muros, más rica la familia. Un seguro contra incendios medido en arcilla.
            </p>

            <h3>Toki no Kane (la torre de campana)</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              La icónica torre de campana de madera de Kawagoe lleva marcando las horas desde el siglo XVII, y todavía suena cuatro veces al día (6:00, 12:00, 15:00 y 18:00). Los incendios de la ciudad la quemaron más de una vez, y la torre actual se construyó en 1894, un año después del gran incendio. Es el símbolo de Kawagoe, y escucharla sonar mientras estás entre los almacenes es uno de esos momentos en los que los siglos se comprimen y sientes una conexión genuina con el pasado.
            </p>

            <h3>Kashiya Yokocho (el callejón de los dulces)</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Un estrecho callejón empedrado con pequeñas tiendas (entre veinte y treinta) que venden dulces tradicionales japoneses: caramelos duros artesanales, galletas de arroz, karinto y largos bastones de fugashi con azúcar moreno. Esto no es un invento para turistas. El callejón nació a principios de la era Meiji, cuando un confitero empezó a hacer dulces frente al templo Yojuin. Después de que el gran terremoto de Kanto de 1923 devastara a los fabricantes de dulces de Tokio, Kawagoe ayudó a cubrir ese hueco, y se cuenta que a principios de la era Showa había más de 70 tiendas en el callejón.
            </p>

            <h3>Templo Kitain</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              A menudo ignorado por los excursionistas que se centran en el barrio de almacenes, Kitain es uno de los templos más importantes históricamente de la región de Kanto. En 1638 un incendio en Kawagoe quemó casi todo el templo, y el tercer shogun, Tokugawa Iemitsu, mandó trasladar aquí un edificio del palacio del Castillo de Edo para reconstruirlo. Esto significa que puedes caminar por habitaciones que estuvieron dentro del Castillo de Edo, entre ellas la que se conoce como la sala donde nació Iemitsu. Kitain también tiene 538 estatuas de piedra rakan (discípulos de Buda), cada una con una expresión facial diferente. Encontrar la que "se parece a alguien que conoces" es una tradición muy querida.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Antes de ir:</strong> la entrada cuesta ¥400 (¥200 para estudiantes de primaria y secundaria), y abre de las 9:00 hasta entre las 16:00 y las 16:50, según la temporada y el día, con última entrada 30 minutos antes del cierre. Las salas y las estatuas cierran del 25 de diciembre al 8 de enero, el 2 (por la tarde) y el 3 de febrero, y del 2 al 4 de abril, y pueden cerrar por actos del templo.
            </p>

            {/* Qué comer */}
            <div className="section-eyebrow"><span>Sección 04 · Qué comer en Kawagoe</span></div>
            <h2 id="section-04-qué-comer-en-kawagoe" className="scroll-mt-20">
              Qué comer en Kawagoe (boniato en todas las formas imaginables)
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              El ingrediente estrella de Kawagoe es el boniato (satsumaimo), y la ciudad ha convertido este humilde tubérculo en una forma de arte. Encontrarás boniato en todas las formas posibles: chips, helado, cerveza, café, croquetas, tarta de queso, tartas y el tradicional imo-kenpi (bastones de boniato caramelizado). La variedad local, Kawagoe imo, se cultiva aquí desde el período Edo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Los favoritos de mis clientes: boniatos recién asados de los vendedores callejeros (lo mejor en otoño/invierno), helado suave de boniato en las tiendas de Kashiya Yokocho y los chips de boniato que son adictivos. Para el almuerzo, prueba el unagi (anguila a la parrilla). Kawagoe es una ciudad con tradición de comer anguila, y varios restaurantes cerca del barrio de almacenes la sirven desde hace generaciones.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              En mis tours, siempre reservo tiempo para comer en Kawagoe porque la cultura gastronómica aquí es diferente a la de Tokio: más pausada, más tradicional y profundamente conectada con la agricultura local. Es un bocado de cómo comía Japón antes de las tiendas de conveniencia y las cadenas de restaurantes.
            </p>

            <InlineCTAEs
              message="¿Te gustaría descubrir Kawagoe con un guía local?"
              linkText="Consulta nuestros tours privados ->"
              href="/es/tours"
            />

            {/* Kawagoe vs Nikko vs Kamakura */}
            <div className="section-eyebrow"><span>Sección 05 · Kawagoe vs. Nikko vs. Kamakura</span></div>
            <h2 id="section-05-kawagoe-vs-nikko-vs-kamakura" className="scroll-mt-20">
              Kawagoe vs. Nikko vs. Kamakura: ¿Qué excursión es la adecuada para ti?
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Me lo preguntan constantemente, así que aquí va mi comparación honesta para cualquiera que esté decidiendo entre una <strong className="text-foreground">excursión a Kawagoe desde Tokio</strong> y las otras opciones populares:
            </p>
            <ul className="space-y-4 mb-8">
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Kawagoe:</strong> 30 minutos desde Tokio, centrada en la cultura mercantil y los antiguos almacenes de arcilla, escena gastronómica excelente, se recorre a pie, posible en medio día. Ideal para: viajeros que quieren una excursión fácil y relajada con auténtica atmósfera histórica sin las exigencias físicas del senderismo ni la complejidad logística de destinos lejanos.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground"><Link to="/es/blog/kamakura-desde-tokio" className="text-accent hover:underline">Kamakura</Link>:</strong> 60 minutos desde Tokio, centrada en templos y el Gran Buda, con rutas de senderismo y playa. Ideal para: viajeros que quieren una mezcla de cultura, naturaleza y exploración activa. Más concurrida que Kawagoe.
              </li>
              <li className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground"><Link to="/es/blog/excursion-nikko-desde-tokio" className="text-accent hover:underline">Nikko</Link>:</strong> 2 horas desde Tokio, centrada en el santuario Tosho-gu (uno de los más ornamentados de Japón), paisajes naturales y cascadas. Ideal para: viajeros que quieren arquitectura religiosa espectacular y no les importa el trayecto más largo. Requiere un día completo.
              </li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Si solo tienes tiempo para una excursión, Kamakura es la opción "segura" porque ofrece más variedad. Pero si quieres algo menos concurrido, más enfocado en la gastronomía y genuinamente sorprendente, Kawagoe es la elección inteligente. Y si dispones de dos excursiones, combina Kawagoe (medio día) con Kamakura o Nikko (día completo) para cubrir tanto la cultura mercantil como la cultura samurái y religiosa.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Para una comparación más detallada de todas las excursiones desde Tokio, consulta nuestra{" "}
              <Link to="/es/blog/comparativa-excursiones" className="text-accent hover:underline">
                guía comparativa de excursiones
              </Link>.
            </p>

            {/* CTA */}
            <div className="bg-secondary/50 rounded-lg p-8 mt-12">
              <h2>
                ¿Quieres un guía para tu excursión a Kawagoe?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Ofrezco excursiones personalizadas a Kawagoe donde doy vida a la historia de los comerciantes, navego la escena gastronómica contigo y te llevo a rincones que la mayoría de visitantes pasa de largo. Ponte en contacto para planear tu escapada a la Pequeña Edo.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/es/tours" className="btn-accent">Ver Todos los Tours</Link>
                <Link to="/es/contact" className="btn-outline">Contactar</Link>
              </div>
            </div>

            {/* FAQ */}
            <div className="mt-16">
              <div className="section-eyebrow"><span>Sección 06 · Preguntas Frecuentes</span></div>
              <h2 id="section-06-faq" className="scroll-mt-20">Preguntas frecuentes sobre Kawagoe desde Tokio</h2>
              <div className="faq-block space-y-8">
                {faqs.map((f) => (
                  <div key={f.q}>
                    <h3>{f.q}</h3>
                    <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                  </div>
                ))}
              </div>
            </div>

            <p className="text-sm text-muted-foreground leading-relaxed mt-10">
              Fuentes consultadas el 28 y 29 de diciembre de 2026: Tobu Railway (acceso y pases), Ekitan (tarifas de tren), Ciudad de Kawagoe (historia del barrio de almacenes, la torre de campana y el callejón de los dulces), Asociación de Turismo Koedo Kawagoe, templo Kitain (historia, horario y entrada) y sitio oficial del Festival de Kawagoe.
            </p>

            </article>

            <BlogArticleAside />
          </div>
        </div>
      </section>

      <RelatedTourCards tourIds={["custom"]} lang="es" showViewAll />

      {/* BlogPosting Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: "Kawagoe desde Tokio: La Pequeña Edo Que la Mayoría de Turistas No Conoce",
            description: "Kawagoe, la Pequeña Edo, está a 30 minutos de Ikebukuro. Ruta completa, dulces de boniato, precios de transporte y cómo evitar las multitudes.",
            author: {
              "@type": "Person",
              name: "Manabu",
              jobTitle: "Guía-Intérprete con Licencia Nacional del Gobierno de Japón",
              url: "https://tanuki-tabi-travel.com/about",
            },
            datePublished: "2026-03-07",
            dateModified: "2026-12-29",
            publisher: {
              "@type": "Organization",
              name: "Tanuki Tabi Travel",
              url: "https://tanuki-tabi-travel.com",
            },
            mainEntityOfPage: {
              "@type": "WebPage",
              "@id": "https://tanuki-tabi-travel.com/es/blog/excursion-kawagoe-desde-tokio",
            },
            inLanguage: "es",
          }),
        }}
      />
      {/* FAQ Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </div>

      </Layout>
  );
};

export default EsExcursionKawagoeDesdeTokio;
