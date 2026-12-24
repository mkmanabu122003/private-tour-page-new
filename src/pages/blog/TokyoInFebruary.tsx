import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

const faqs = [
  {
    q: "Is February a good time to visit Tokyo?",
    a: "Yes, if you pack for the cold. In the Japan Meteorological Agency's 1991–2020 normals, Tokyo's February averages 6.1°C, with highs around 10.9°C, lows around 2.1°C, 56.5 mm of rain and 170.4 hours of sunshine. You get the plum blossoms, Setsubun on February 3 and the last of the winter lights, and it's outside the cherry blossom season crowds.",
  },
  {
    q: "Does it snow in Tokyo in February?",
    a: "Sometimes, but not much. The Japan Meteorological Agency's normals for central Tokyo count 3.5 days with snowfall in February and about 4 cm of snow in total for the month, so most days are dry and snow rarely stays on the ground. Check the forecast before outdoor plans, and keep a flexible day in case a snowy one comes along.",
  },
  {
    q: "What are the public holidays in February 2027?",
    a: "There are two, according to Japan's Cabinet Office: National Foundation Day on Thursday, February 11, and the Emperor's Birthday on Tuesday, February 23. Neither makes a three-day weekend in 2027.",
  },
  {
    q: "Can I see the Emperor on his birthday?",
    a: "On February 23 the Imperial Palace usually holds a public greeting where the Emperor and members of the Imperial Family appear on a palace balcony. In 2026, the Imperial Household Agency listed three appearances, at about 10:20, 11:00 and 11:40 AM, with entry through the Main Gate (Nijubashi) from 9:30 AM. The 2027 details weren't published when I checked in December 2026, and the agency notes the event can be cancelled for snow or bad weather.",
  },
  {
    q: "Where can I see plum blossoms in Tokyo in February?",
    a: "Yushima Tenjin near Ueno, Koishikawa Korakuen, Mukojima Hyakkaen and Hanegi Park all hold plum festivals. Mukojima Hyakkaen's and Koishikawa Korakuen's 2027 plum events both run February 6 to 28, according to the Tokyo Metropolitan Government. Yushima Tenjin and Hanegi Park ran theirs from early February to early March in 2026, and their 2027 dates weren't announced when I checked on December 19, 2026, so look at their official pages from January.",
  },
];

const TokyoInFebruary = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo in February 2027: Weather, Events & What's On"
        description="Tokyo in February 2027: average weather and snow, sunset times, the two holidays, Setsubun, plum blossoms and the Emperor's Birthday, with official dates."
        canonicalPath="/blog/tokyo-in-february"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-february" },
          { lang: "es", path: "/es/blog/tokio-en-febrero" },
          { lang: "x-default", path: "/blog/tokyo-in-february" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tokyo in February 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/shrine-chozuya-dragon-purification.webp"
          imageAlt="A bronze dragon spout at a purification basin outside a Japanese temple"
          eyebrow="Seasonal · February"
          title="Tokyo in February 2027: Weather, Events and What's On"
          subtitle="Still cold, usually dry, and the month the first blossoms appear. Here's what's happening, which dates are official, and how I'd plan the days."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Weather & Daylight", href: "#section-01-weather" },
                { num: "02", label: "Public Holidays", href: "#section-02-holidays" },
                { num: "03", label: "February Calendar", href: "#section-03-calendar" },
                { num: "04", label: "Planning Tips", href: "#section-04-planning" },
                { num: "05", label: "FAQ", href: "#section-05-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>February is cold and mostly dry in Tokyo, and it's when the plum trees flower, a month or more before the cherry blossoms.</h2>
                  <p>
                    <span className="hl-gold">Plan around three dates: Setsubun on Wednesday, February 3, and the two public holidays, Thursday, February 11 and Tuesday, February 23.</span>
                  </p>
                  <p>
                    Below are the official figures and dates for February 2027, and I say clearly where a 2027 schedule wasn't published yet when I checked in December 2026.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  February sits between Tokyo's quiet January and the busy cherry blossom season. The weather is still winter weather, but the days get longer through the month, and the city's shrines and gardens fill with <strong className="text-foreground">plum blossoms</strong> (梅, <em>ume</em>), the first flowers of the year.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I've used official sources for everything here: the Japan Meteorological Agency for the weather, the National Astronomical Observatory of Japan for sunrise and sunset, the Cabinet Office for holidays, the Imperial Household Agency for the Emperor's Birthday, and each event's organizer for the rest.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Weather & Daylight</span></div>
                <h2 id="section-01-weather" className="scroll-mt-20">
                  Weather and Daylight in February
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Japan Meteorological Agency's normals for central Tokyo (1991–2020) give February an average temperature of <strong className="text-foreground">6.1°C</strong>, with an average daily high of 10.9°C and low of 2.1°C. Rainfall averages <strong className="text-foreground">56.5 mm</strong> and sunshine <strong className="text-foreground">170.4 hours</strong>, so most days are dry, with clear winter skies.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Snow is possible but light. The same normals count <strong className="text-foreground">3.5 days</strong> with snowfall in February and about 4 cm of snow for the whole month. Snow that stays on the ground is unusual, but it's worth checking the forecast the day before outdoor plans.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The days get noticeably longer. These are the National Astronomical Observatory of Japan's times for Tokyo in 2027:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Sunrise</th>
                        <th>Sunset</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">February 1</td><td>6:41 AM</td><td>5:08 PM</td></tr>
                      <tr><td className="scenario">February 15</td><td>6:29 AM</td><td>5:22 PM</td></tr>
                      <tr><td className="scenario">February 28</td><td>6:13 AM</td><td>5:35 PM</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Dress in layers: a warm coat, a scarf and gloves for outdoor sightseeing, with something lighter underneath for heated trains, shops and restaurants.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Public Holidays</span></div>
                <h2 id="section-02-holidays" className="scroll-mt-20">
                  Public Holidays in February 2027
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Japan's Cabinet Office lists two public holidays in February 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Thursday, February 11:</strong> National Foundation Day (建国記念の日).</li>
                  <li><strong>Tuesday, February 23:</strong> The Emperor's Birthday (天皇誕生日), when the Imperial Palace usually holds a public greeting (more on that below).</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Both fall midweek in 2027, so neither creates a three-day weekend. Expect holiday crowds at popular sights on the day itself, and holiday timetables on trains. Setsubun, on February 3, is a seasonal day rather than a public holiday, so offices and shops run as usual.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · February Calendar</span></div>
                <h2 id="section-03-calendar" className="scroll-mt-20">
                  What's On in February 2027
                </h2>
                <div className="overflow-x-auto mb-6">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Event</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Wed Feb 3</td><td>Setsubun bean-throwing at temples and shrines</td></tr>
                      <tr><td className="scenario">Early Feb – early Mar</td><td>Plum blossom festivals (Mukojima Hyakkaen and Koishikawa Korakuen Feb 6–28; Yushima Tenjin and Hanegi Park not yet announced)</td></tr>
                      <tr><td className="scenario">Thu Feb 11</td><td>National Foundation Day (public holiday)</td></tr>
                      <tr><td className="scenario">Until Feb 14</td><td>Marunouchi Illumination near Tokyo Station</td></tr>
                      <tr><td className="scenario">Until Feb 20</td><td>Spring Festival lanterns in Yokohama Chinatown</td></tr>
                      <tr><td className="scenario">Tue Feb 23</td><td>Emperor's Birthday (public holiday); Tokyo Midtown's Light Walk ends</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>Setsubun (February 3)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Setsubun</strong> (節分) is the day before the traditional first day of spring, and in 2027 it falls on Wednesday, February 3, according to the National Astronomical Observatory of Japan. Temples and shrines hold bean-throwing ceremonies to drive out bad luck, and the big ones at Senso-ji, Zojoji and Kanda Myojin draw crowds. The 2027 times usually appear in January. My{" "}
                  <Link to="/blog/setsubun-in-tokyo" className="text-accent hover:underline">Setsubun in Tokyo guide</Link>
                  {" "}has the 2026 times and where I'd go to watch.
                </p>

                <h3>Plum blossoms (early February to early March)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The plum trees flower in the coldest weeks of the year, and Tokyo's shrines and gardens hold <strong className="text-foreground">ume matsuri</strong>, plum festivals, while they do. For 2027, the Tokyo Metropolitan Government has announced Saturday, February 6 to Sunday, February 28 for both Mukojima Hyakkaen's plum festival and Koishikawa Korakuen's plum event. Yushima Tenjin's and Hanegi Park's 2027 dates weren't announced when I checked on December 19, 2026. In 2026, Yushima Tenjin's festival ran from February 8 to March 8, and Hanegi Park's from February 7 to March 1. My{" "}
                  <Link to="/blog/tokyo-plum-blossoms" className="text-accent hover:underline">plum blossom guide</Link>
                  {" "}covers each place, with entry fees and how to get there.
                </p>

                <h3>The Emperor's Birthday greeting (February 23)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On the Emperor's Birthday, the Imperial Palace usually holds a public greeting, one of only two a year (the other is on January 2). For February 23, 2026, the Imperial Household Agency listed morning entry through the Main Gate (Nijubashi) from 9:30 to 11:20 AM, with the Emperor and members of the Imperial Family appearing on the balcony of the Chowaden hall at about 10:20, 11:00 and 11:40 AM. In the afternoon, from 12:30 to 3:30 PM, visitors could sign a book of congratulations instead, entering through the Sakashita Gate.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The agency asks visitors to bring as little luggage as possible because of bag checks, and notes that the greeting can be cancelled for snow or bad weather. The 2027 schedule wasn't published when I checked in December 2026. My{" "}
                  <Link to="/blog/imperial-palace-tokyo-tour-2026" className="text-accent hover:underline">Imperial Palace guide</Link>
                  {" "}covers the East Gardens and the palace tours you can join on other days.
                </p>

                <h3>The last winter lights</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Most illuminations end at Christmas, but a few last into February. The <strong className="text-foreground">Marunouchi Illumination</strong> near Tokyo Station runs until February 14, 2027 (4:00–11:00 PM), and <strong className="text-foreground">Tokyo Midtown's Light Walk</strong> in Roppongi until February 23 (5:00–11:00 PM). Both are free. My{" "}
                  <Link to="/blog/tokyo-winter-illuminations" className="text-accent hover:underline">winter illuminations guide</Link>
                  {" "}has the details.
                </p>

                <h3>Spring Festival lanterns in Yokohama</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you're thinking about a half day outside Tokyo, Yokohama's official visitors' guide lists the Chinatown <strong className="text-foreground">Spring Festival lanterns</strong> (春節燈花), with lanterns and dragon lights over the streets, until Saturday, February 20, 2027, lit from 4:00 to 11:00 PM and free to see. My{" "}
                  <Link to="/blog/yokohama-day-trip-from-tokyo" className="text-accent hover:underline">Yokohama day trip guide</Link>
                  {" "}has a route that ends in Chinatown in the evening.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Planning Tips</span></div>
                <h2 id="section-04-planning" className="scroll-mt-20">
                  How I'd Plan a February Trip
                </h2>
                <h3>Put gardens and shrines in the late morning</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Mornings are the coldest part of the day. I like to start indoors or with a warm breakfast, then visit plum gardens and shrines from late morning into early afternoon, when it's a few degrees warmer and the light is good. By the end of the month, sunset is after 5:30 PM, which leaves time for one more neighborhood before dark.
                </p>
                <h3>Pair the plum blossoms with an old neighborhood</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Yushima Tenjin is a short walk from Ueno, and Mukojima Hyakkaen is a few stops from Asakusa on the Tobu Skytree Line, across the Sumida River, so both fit naturally into a day in the old shitamachi districts. February is also entrance exam season in Japan, so at Yushima Tenjin, a shrine to the patron of learning, you'll often see students praying for good results.
                </p>
                <h3>No sumo in Tokyo this month</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  There's no grand sumo tournament in Tokyo in February. According to the Japan Sumo Association's schedule, the next one is in Osaka, March 14–28, 2027, and Tokyo's next is May 9–23. My{" "}
                  <Link to="/blog/sumo-in-tokyo" className="text-accent hover:underline">sumo in Tokyo guide</Link>
                  {" "}explains tickets and what else you can see in Ryogoku.
                </p>
                <h3>Staying into March?</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  My{" "}
                  <Link to="/blog/tokyo-in-march" className="text-accent hover:underline">Tokyo in March guide</Link>
                  {" "}has the first 2027 cherry blossom forecast and the month's festival dates.
                </p>

                <InlineCTA
                  message="Visiting Tokyo in February? It's outside my cherry blossom and autumn leaves peak seasons, so the regular tour prices apply."
                  linkText="Ask about an Asakusa tour →"
                  href={getTourContactHref("en", "asakusa")}
                />

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · FAQ</span></div>
                <h2 id="section-05-faq" className="scroll-mt-20">
                  Frequently Asked Questions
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
                  Sources, checked December 17–18, 2026: Japan Meteorological Agency, Tokyo climate normals (1991–2020); National Astronomical Observatory of Japan, sunrise and sunset for Tokyo, February 2027; Cabinet Office, national holidays for 2027; Imperial Household Agency, Emperor's Birthday public greeting (2026 arrangements); Tokyo Metropolitan Government, Mukojima Hyakkaen plum festival 2027 and Koishikawa Korakuen plum event 2027 (checked December 19, 2026); Yokohama official visitors' guide, 2027 Spring Festival lanterns. Setsubun, plum festival, illumination and sumo dates are from the official pages cited in my guides to each, checked December 2026.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "imperial-palace"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Average temp", value: "6.1°C" },
                  { label: "Holidays", value: "Feb 11 & Feb 23" },
                  { label: "Setsubun", value: "Wed, Feb 3" },
                  { label: "Sunset", value: "5:08–5:35 PM" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo in February 2027: Weather, Events and What's On",
          datePublished: "2026-12-18",
          dateModified: "2026-12-24",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-in-february" },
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

export default TokyoInFebruary;
