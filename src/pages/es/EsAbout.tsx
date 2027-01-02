// TRANSLATION REVIEW NEEDED: Please have a native Spanish speaker review this content before publishing
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { Breadcrumbs } from "@/components/jh/Breadcrumbs";
import { ReviewCard } from "@/components/jh/ReviewCard";
import { CtaBand } from "@/components/jh/CtaBand";
import { Arrow } from "@/components/jh/Arrow";
import "@/styles/jh-about.css";
import guidePortrait from "@/assets/About_page_Manabu_team_photo.webp";
import heroImage from "@/assets/asakusa-temple.webp";

const crumbs = [{ name: "Inicio", path: "/es" }, { name: "Sobre Manabu" }];

const stats = [
  { label: "Tours completados", value: "500+" },
  { label: "Valoración media", value: "4.86★" },
  { label: "Idiomas", value: "3" },
  { label: "Zonas de tour", value: "5+" },
];

const credentials = [
  {
    title: "Guía con licencia del gobierno",
    description: "Intérprete-guía con licencia nacional del gobierno japonés (全国通訳案内士), la certificación profesional más alta para guías en Japón, que requiere amplio conocimiento de historia, cultura, geografía y dominio del idioma.",
  },
  {
    title: "Experiencia internacional",
    description: "Amplia experiencia laboral en el extranjero que aporta perspectiva global y habilidades de comunicación intercultural a cada tour.",
  },
  {
    title: "Formación empresarial",
    description: "Experiencia profesional en el mundo empresarial que garantiza tours bien organizados con excelente comunicación y atención al detalle.",
  },
  {
    title: "Multilingüe",
    description: "Dominio de japonés, inglés y español para una comunicación fluida con viajeros de todo el mundo.",
  },
];

const whyChooseGuide = [
  {
    title: "A tu ritmo",
    description: "Los tours privados significan no esperar a desconocidos. Camina a tu velocidad, detente donde te dé curiosidad y sáltate lo que no te interese.",
  },
  {
    title: "Calidad certificada",
    description: "Un guía con licencia nacional ha aprobado rigurosos exámenes del gobierno que cubren historia, geografía, cultura y competencia lingüística japonesa.",
  },
  {
    title: "Más allá de la guía de viaje",
    description: "Descubre templos escondidos, tiendas solo para locales e historias de barrio que no encontrarás en ninguna app de viajes o blog.",
  },
  {
    title: "Asistencia completa",
    description: "Desde reservas en restaurantes y navegación del tren hasta consejos de etiqueta cultural, tu guía se encarga de los detalles para que tú disfrutes del viaje.",
  },
];

const areas = [
  { area: "Asakusa y Sumida", link: "/es/tours/asakusa" },
  { area: "Ueno y Yanaka", link: "/es/tours/yanaka" },
  { area: "Tsukiji y Ginza", link: "/es/tours/tsukiji-ginza" },
  { area: "Shibuya y Harajuku", link: "/es/tours/shibuya-harajuku" },
  { area: "Palacio Imperial y Marunouchi", link: "/es/tours/imperial-palace" },
  { area: "Kamakura (excursión)", link: "/es/tours/kamakura-day-trip" },
  { area: "Hakone (excursión)", link: "/es/tours/hakone-day-trip" },
  { area: "Nikko (excursión)", link: "/es/tours/nikko-day-trip" },
];

const guestPhotos = [
  {
    src: "/images/tour-photos/asakusa-guest-selfie.webp",
    alt: "Manabu con invitados del tour junto al río Sumida en Asakusa",
    width: 800,
    height: 533,
    caption: "Con invitados junto al río Sumida en Asakusa — cada tour es una nueva conversación",
  },
  {
    src: "/images/tour-photos/sumida-river-skytree-view.webp",
    alt: "Invitados del tour contemplando vistas de Tokyo Skytree desde el paseo del río Sumida con Manabu",
    width: 1600,
    height: 1200,
    caption: "Una pausa para contemplar el Skytree durante un paseo junto al río en Asakusa",
  },
  {
    src: "/images/tour-photos/sumida-river-group-selfie.webp",
    alt: "Manabu e invitados del tour en una caminata privada a lo largo del río Sumida en Tokio",
    width: 800,
    height: 600,
    caption: "Un grupo familiar multigeneracional explorando la ribera en un tour privado",
  },
];

const allReviews = [
  {
    text: "We did 3 tours in Tokyo and Manabu's was by far the most informative and engaging. He was very clear in his delivery and offered interesting cultural insights as sidebars to each venue we visited. Highly recommended!",
    author: "Couple visiting Tokyo",
  },
  {
    text: "Manabu's tour was one of the best I've been on. He is professional, kind, very knowledgeable and an awesome story-teller. His route is well-planned and offers fun experiences. You can tell he is a full-time tour guide because of the effort he puts in.",
    author: "Solo traveler",
  },
  {
    text: "This was an excellent tour. Manabu was entertaining, charismatic and knowledgeable. All places visited were awesome and he provided very interesting tips. A great start to our Japan trip.",
    author: "First-time visitors to Japan",
  },
  {
    text: "Manabu was simply amazing! He speaks a very good level of English, so he's very clear in the explanations. He shared interesting insights about Japanese culture that I really appreciated. The tour points of interest are the ones to be seen and with him I was able to notice things I'd have never understood.",
    author: "Traveler from Italy",
  },
  {
    text: "We are from Europe and enjoyed a lot of walking tours. Here in Japan they are not so spread yet, but Manabu's is one of the best we ever had! Perfect length and rhythm, with great tips about food, local culture, and curiosities about Asakusa. Extremely recommended.",
    author: "Couple from Europe",
  },
  {
    text: "Our family did a walking tour with Manabu and it was a fantastic experience. The route is very child friendly, mostly on flat ground and suitable for prams. We have learned a lot about Japan and the Japanese people. He made sure he gave his attention to everyone in the group. Highly recommended.",
    author: "Family group",
  },
  {
    text: "As a group with a wheelchair user in our party, he really made sure to take the time to make sure we had got back to the group, especially in areas like Senso-ji which was very crowded. As a result, we felt included and that we didn't miss out on any information either! 10/10",
    author: "Group from the UK",
  },
  {
    text: "This is my second tour with Manabu so that's saying something! Really enjoyed his engaging, cultural anecdotes. He was very professional and easy to listen to.",
    author: "Repeat visitor",
  },
];

const EsAbout = () => {
  return (
    <Layout>
      <SEO
        title="Conoce a Manabu, Tu Guía Privado en Tokio | Tanuki Tabi Travel"
        description="Manabu es un guía japonés nativo con licencia oficial del gobierno (全国通訳案内士), 500+ tours y valoración de 4.86★. Nacido en Kanazawa, criado en Kioto, ahora en Tokio."
        canonicalPath="/es/about"
        hreflang={[
          { lang: "en", path: "/about" },
          { lang: "es", path: "/es/about" },
          { lang: "x-default", path: "/about" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        {/* Intro: retrato + h1 */}
        <section className="jh-about-intro">
          <div className="jh-container">
            <Breadcrumbs items={crumbs} label="Ruta de navegación" />
            <div className="jh-about-intro__grid">
              <div className="jh-about-intro__media">
                <img
                  src={guidePortrait}
                  alt="Manabu, guía privado con licencia oficial en Tokio"
                  fetchpriority="high"
                  width={600}
                  height={800}
                />
              </div>
              <div className="jh-about-intro__content">
                <span className="jh-eyebrow">Tu guía</span>
                <h1 className="jh-heading">Conoce a tu guía: Manabu</h1>
                <p>
                  Soy Manabu, intérprete-guía con licencia nacional del gobierno japonés (全国通訳案内士) con base en Tokio. Esta es una certificación nacional emitida por el gobierno japonés, que requiere amplios conocimientos de historia, cultura, geografía y dominio del inglés y español. Desde 2018 cualquier persona puede trabajar como guía en Japón, pero solo quienes aprobaron el examen y se registraron pueden usar este título.
                </p>
                <p>
                  Nacido en Kanazawa, criado en Kioto y ahora viviendo en Tokio, aporto una perspectiva única de las regiones culturalmente más ricas de Japón. Con más de 500 tours completados y una valoración media de 4.86 estrellas, mi pasión es compartir las historias de Japón con viajeros de todo el mundo.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Cifras */}
        <section className="jh-band jh-about-band" aria-label="Manabu en cifras">
          <div className="jh-container">
            <dl className="jh-about-figures">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Cómo guío */}
        <section className="jh-sec">
          <div className="jh-container jh-about-approach">
            <div>
              <span className="jh-eyebrow">Mi enfoque</span>
              <h2 className="jh-heading">Cómo guío</h2>
            </div>
            <div>
              <p className="jh-text">
                Mi filosofía como guía se basa en un principio: <strong>cada viajero es diferente</strong>. En los primeros 30 minutos de cada tour, presto mucha atención a lo que te emociona, ya sea la arquitectura, la comida callejera, las curiosidades históricas o la fotografía, y adapto la ruta en tiempo real.
              </p>
              <p className="jh-text">
                No doy monólogos con guión. Mis tours son conversaciones. Comparto historias y contexto cultural, pero también quiero escuchar tus preguntas, tus observaciones y lo que te sorprende de Japón. Ese intercambio es lo que hace la experiencia memorable.
              </p>
              <p className="jh-text">
                Mis años en el mundo empresarial me dieron la oportunidad de viajar y trabajar con personas de diversos orígenes. Me di cuenta de que los visitantes a Japón a menudo perdían el contexto y el significado detrás de lo que veían, el "por qué" que hace las experiencias verdaderamente significativas.
              </p>
              <blockquote className="jh-about-quote">
                Hoy, nada me da más alegría que ver el momento de comprensión en los ojos de un visitante, cuando un templo deja de ser solo piedras viejas y se convierte en una conexión viva con siglos de creencia y artesanía.
              </blockquote>
            </div>
          </div>
        </section>

        {/* Fotos con clientes */}
        <section className="jh-sec">
          <div className="jh-container">
            <ul className="jh-about-photos">
              {guestPhotos.map((photo) => (
                <li key={photo.src}>
                  <figure>
                    <div className="jh-about-photos__img">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        width={photo.width}
                        height={photo.height}
                      />
                    </div>
                    <figcaption>{photo.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Por qué un guía con licencia + formación profesional */}
        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-about-group">
              <span className="jh-eyebrow">Ventajas</span>
              <h2 className="jh-heading jh-h2">¿Por qué elegir un guía privado con licencia?</h2>
              <div className="jh-cards">
                {whyChooseGuide.map((item) => (
                  <div key={item.title} className="jh-card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="jh-about-group">
              <span className="jh-eyebrow">Credenciales</span>
              <h2 className="jh-heading jh-h2">Formación profesional</h2>
              <div className="jh-cards">
                {credentials.map((item) => (
                  <div key={item.title} className="jh-card">
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Zonas */}
        <section className="jh-sec">
          <div className="jh-container jh-about-areas">
            <div className="jh-about-areas__media">
              <img
                src={heroImage}
                alt="Distrito histórico de Asakusa en Tokio con el Templo Senso-ji y arquitectura tradicional"
                loading="lazy"
                width={800}
                height={450}
              />
            </div>
            <div>
              <span className="jh-eyebrow">Experiencia</span>
              <h2 className="jh-heading">Zonas que mejor conozco</h2>
              <p className="jh-about-areas__intro">
                Cada barrio de Tokio tiene su propio carácter e historias. Estas son las zonas donde he desarrollado un conocimiento profundo y conexiones locales:
              </p>
              <ul className="jh-about-arealist">
                {areas.map((item) => (
                  <li key={item.area}>
                    <Link to={item.link}>{item.area}</Link>
                  </li>
                ))}
              </ul>
              <Link to="/es/tours" className="jh-pill jh-pill--dark">
                Ver todos los tours
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* Opiniones */}
        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-sec__head">
              <span className="jh-eyebrow">Opiniones</span>
              <h2 className="jh-heading">Lo que dicen los viajeros</h2>
            </div>
            <div className="jh-about-reviews">
              {allReviews.map((review) => (
                <ReviewCard key={review.author} review={{ ...review, rating: 5 }} lang="es" />
              ))}
            </div>
            <p className="jh-about-reviews__note">Más de 500 tours guiados con viajeros de todo el mundo</p>
          </div>
        </section>

        <CtaBand
          heading="Exploremos Tokio juntos"
          text="Tengo muchas ganas de compartir mis lugares favoritos y las historias que hacen de Tokio una ciudad tan especial. Creemos recuerdos juntos."
          ctaLabel="Enviar una consulta"
          to="/es/contact"
          imageAlt="Luz del sol sobre un tranquilo jardín de musgo en Kioto"
        />
      </JhPage>

      {/* JSON-LD Person Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Manabu",
            "jobTitle": "Government-Licensed Tour Guide",
            "worksFor": {
              "@type": "LocalBusiness",
              "name": "Tanuki Tabi Travel",
              "url": "https://tanuki-tabi-travel.com",
            },
            "knowsLanguage": ["Japanese", "English", "Spanish"],
            "knowsAbout": ["Tokyo", "Japanese Culture", "Japanese History", "Walking Tours"],
          }),
        }}
      />
    </Layout>
  );
};

export default EsAbout;
