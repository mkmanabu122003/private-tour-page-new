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

const crumbs = [{ name: "Home", path: "/" }, { name: "About" }];

const stats = [
  { label: "Tours completed", value: "500+" },
  { label: "Average rating", value: "4.86★" },
  { label: "Languages", value: "3" },
  { label: "Tour areas", value: "5+" },
];

const credentials = [
  {
    title: "Government-licensed guide",
    description: "National Government Licensed Guide Interpreter (全国通訳案内士), the highest professional guiding certification in Japan, requiring extensive knowledge of history, culture, geography, and fluency in English.",
  },
  {
    title: "International experience",
    description: "Extensive overseas work experience bringing global perspective and cross-cultural communication skills to every tour.",
  },
  {
    title: "Business background",
    description: "Professional business experience ensures smooth, well-organized tours with excellent communication and attention to detail.",
  },
  {
    title: "Multilingual",
    description: "Fluent in Japanese, English, and Spanish for seamless communication with guests worldwide.",
  },
];

const whyChooseGuide = [
  {
    title: "Your pace, your way",
    description: "Private tours mean no waiting for strangers. Walk at your speed, linger where you're curious, and skip what doesn't interest you.",
  },
  {
    title: "Certified quality",
    description: "A nationally licensed guide has passed rigorous government exams covering Japanese history, geography, culture, and language proficiency.",
  },
  {
    title: "Beyond the guidebook",
    description: "Discover hidden temples, local-only shops, and neighborhood stories that you won't find in any travel app or blog.",
  },
  {
    title: "Full travel support",
    description: "From restaurant reservations and train navigation to cultural etiquette tips, your guide handles the details so you can enjoy the journey.",
  },
];

const areas = [
  { area: "Asakusa & Sumida", link: "/tours/asakusa" },
  { area: "Ueno & Yanaka", link: "/tours/yanaka" },
  { area: "Tsukiji & Ginza", link: "/tours/tsukiji-ginza" },
  { area: "Shibuya & Harajuku", link: "/tours/shibuya-harajuku" },
  { area: "Imperial Palace & Marunouchi", link: "/tours/imperial-palace" },
  { area: "Kamakura (Day Trip)", link: "/tours/kamakura-day-trip" },
  { area: "Hakone (Day Trip)", link: "/tours/hakone-day-trip" },
  { area: "Nikko (Day Trip)", link: "/tours/nikko-day-trip" },
];

const guestPhotos = [
  {
    src: "/images/tour-photos/asakusa-guest-selfie.webp",
    alt: "Manabu with tour guests by the Sumida River in Asakusa",
    width: 800,
    height: 533,
    caption: "With guests along the Sumida River in Asakusa — every tour is a new conversation",
  },
  {
    src: "/images/tour-photos/sumida-river-skytree-view.webp",
    alt: "Tour guests taking in views of Tokyo Skytree from the Sumida River promenade with Manabu",
    width: 1600,
    height: 1200,
    caption: "Pausing for Skytree views during a riverside walk in Asakusa",
  },
  {
    src: "/images/tour-photos/sumida-river-group-selfie.webp",
    alt: "Manabu and tour guests on a private walking tour along the Sumida River in Tokyo",
    width: 800,
    height: 600,
    caption: "A multi-generational family group exploring the riverside on a private tour",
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

const About = () => {
  return (
    <Layout>
      <SEO
        title="About Us | Meet Your Tokyo Tour Guide | Tanuki Tabi Travel"
        description="Meet Manabu, government-licensed Tokyo guide (全国通訳案内士), 500+ tours, 4.86★ rating. Born in Kanazawa, raised in Kyoto, now guiding visitors through Tokyo."
        canonicalPath="/about"
        hreflang={[
          { lang: "en", path: "/about" },
          { lang: "es", path: "/es/about" },
          { lang: "x-default", path: "/about" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        {/* Intro: portrait + h1 */}
        <section className="jh-about-intro">
          <div className="jh-container">
            <Breadcrumbs items={crumbs} />
            <div className="jh-about-intro__grid">
              <div className="jh-about-intro__media">
                <img
                  src={guidePortrait}
                  alt="Manabu, government-licensed Tokyo private tour guide"
                  fetchpriority="high"
                  width={600}
                  height={800}
                />
              </div>
              <div className="jh-about-intro__content">
                <span className="jh-eyebrow">About your guide</span>
                <h1 className="jh-heading">Meet Your Guide: Manabu</h1>
                <p>
                  I'm Manabu, a National Government Licensed Guide Interpreter
                  (全国通訳案内士) based in Tokyo. This is a national certification
                  issued by the Japanese government, requiring extensive knowledge
                  of Japanese history, culture, geography, and fluency in English.
                  Since 2018, anyone can guide for a fee in Japan, but only people
                  who passed the exam and registered may use this title.
                </p>
                <p>
                  Born in Kanazawa, raised in Kyoto, and now living in Tokyo, I
                  bring a unique perspective from Japan's most culturally rich
                  regions. With over 500 tours completed and a 4.86-star average
                  rating, I'm passionate about sharing Japan's stories with
                  travelers from around the world.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Figures */}
        <section className="jh-band jh-about-band" aria-label="Manabu at a glance">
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

        {/* How I guide */}
        <section className="jh-sec">
          <div className="jh-container jh-about-approach">
            <div>
              <span className="jh-eyebrow">My approach</span>
              <h2 className="jh-heading">How I guide</h2>
            </div>
            <div>
              <p className="jh-text">
                My guiding philosophy is built on one principle: <strong>every traveler
                is different</strong>. In the first 30 minutes of every tour, I pay close
                attention to what excites you, whether it's architecture, street
                food, historical trivia, or photography, and I adapt the route
                in real time.
              </p>
              <p className="jh-text">
                I don't deliver scripted monologues. My tours are conversations.
                I'll share stories and cultural context, but I also want to hear
                your questions, your observations, and what surprises you about
                Japan. That back-and-forth is what makes the experience memorable.
              </p>
              <p className="jh-text">
                My years in business gave me the opportunity to travel and work with
                people from diverse backgrounds. I noticed how visitors to Japan often
                missed the context and meaning behind what they were seeing, the "why"
                that makes experiences truly meaningful.
              </p>
              <blockquote className="jh-about-quote">
                Today, nothing brings me more joy than seeing the moment of understanding
                in a guest's eyes: when a temple isn't just old stones, but a living
                connection to centuries of belief and craftsmanship.
              </blockquote>
            </div>
          </div>
        </section>

        {/* Guest photos */}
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

        {/* Why a licensed guide + professional background */}
        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-about-group">
              <span className="jh-eyebrow">Advantages</span>
              <h2 className="jh-heading jh-h2">Why choose a licensed private guide?</h2>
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
              <span className="jh-eyebrow">Credentials</span>
              <h2 className="jh-heading jh-h2">Professional background</h2>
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

        {/* Areas */}
        <section className="jh-sec">
          <div className="jh-container jh-about-areas">
            <div className="jh-about-areas__media">
              <img
                src={heroImage}
                alt="Historic Asakusa district in Tokyo with Senso-ji temple and traditional architecture"
                loading="lazy"
                width={1600}
                height={900}
              />
            </div>
            <div>
              <span className="jh-eyebrow">Expertise</span>
              <h2 className="jh-heading">Areas I know best</h2>
              <p className="jh-about-areas__intro">
                Each neighborhood in Tokyo has its own character and stories.
                Here are the areas where I've developed deep knowledge and local
                connections:
              </p>
              <ul className="jh-about-arealist">
                {areas.map((item) => (
                  <li key={item.area}>
                    <Link to={item.link}>{item.area}</Link>
                  </li>
                ))}
              </ul>
              <Link to="/tours" className="jh-pill jh-pill--dark">
                View all tours
                <Arrow />
              </Link>
            </div>
          </div>
        </section>

        {/* Reviews */}
        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-sec__head">
              <span className="jh-eyebrow">Guest reviews</span>
              <h2 className="jh-heading">What travelers say</h2>
            </div>
            <div className="jh-about-reviews">
              {allReviews.map((review) => (
                <ReviewCard key={review.author} review={{ ...review, rating: 5 }} lang="en" />
              ))}
            </div>
            <p className="jh-about-reviews__note">500+ tours guided for travelers worldwide</p>
          </div>
        </section>

        <CtaBand
          heading="Let's explore Tokyo together"
          text="I look forward to sharing my favorite places and the stories that make Tokyo such a special city. Let's create memories together."
          ctaLabel="Send an inquiry"
          to="/contact"
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />
      </JhPage>

      {/* JSON-LD LocalBusiness + TouristInformationCenter Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "TouristInformationCenter"],
            "name": "Tanuki Tabi Travel",
            "url": "https://tanuki-tabi-travel.com",
            "description": "Private walking tours of Tokyo planned by Manabu, a government-licensed guide interpreter with 500+ tours and a 4.86★ rating, and led by licensed guides.",
            "image": "https://tanuki-tabi-travel.com/assets/About_page_Manabu_team_photo-kZpmorG3.webp",
            "email": "info@tanuki-tabi-travel.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tokyo",
              "addressCountry": "JP",
            },
            "priceRange": "¥¥¥",
            "knowsLanguage": "en",
            "hasCredential": "National Government Licensed Guide Interpreter (全国通訳案内士)",
            "review": allReviews.map((r) => ({
              "@type": "Review",
              "reviewBody": r.text,
              "author": { "@type": "Person", "name": r.author },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5",
              },
            })),
          }),
        }}
      />

      {/* JSON-LD Person Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Manabu",
            "jobTitle": "National Government Licensed Guide Interpreter (全国通訳案内士)",
            "description": "Government-licensed Tokyo tour guide with 500+ private tours completed. Specializes in cultural walking tours, food tours, and day trips from Tokyo.",
            "worksFor": {
              "@type": "LocalBusiness",
              "name": "Tanuki Tabi Travel",
              "url": "https://tanuki-tabi-travel.com",
            },
            "url": "https://tanuki-tabi-travel.com/about",
            "knowsLanguage": ["Japanese", "English", "Spanish"],
            "knowsAbout": [
              "Tokyo tourism",
              "Japanese culture and history",
              "Japanese cuisine and food tours",
              "Japan travel planning",
              "Shinto and Buddhist temple etiquette",
              "Day trips from Tokyo",
            ],
            "hasCredential": {
              "@type": "EducationalOccupationalCredential",
              "credentialCategory": "Professional License",
              "name": "National Government Licensed Guide Interpreter (全国通訳案内士)",
              "recognizedBy": {
                "@type": "GovernmentOrganization",
                "name": "Japan Tourism Agency",
              },
            },
          }),
        }}
      />
    </Layout>
  );
};

export default About;
