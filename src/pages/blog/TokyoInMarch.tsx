import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { PEAK_SEASON } from "@/data/tourPrices";

// Weather, holiday and event figures from official pages, checked December 24, 2026
// (see the sources note at the end of the article).
const faqs = [
  {
    q: "Is March a good time to visit Tokyo?",
    a: "Yes, especially the second half. In the Japan Meteorological Agency's 1991–2020 normals, Tokyo's March averages 9.4°C, with highs around 14.2°C and lows around 5.0°C. It's also when the cherry trees usually start to bloom. The trade-off is more rain than in winter, 116.0 mm on average, and bigger crowds once the blossoms open.",
  },
  {
    q: "Will I see cherry blossoms in Tokyo in March 2027?",
    a: "Probably, if you come in the last third of the month. Japan Meteorological Corporation's first forecast, published December 17, 2026, expects first bloom in Tokyo around March 19 and full bloom around March 27, 2027. The long-term averages are March 24 and March 31. Forecasts shift as spring gets closer, and the next one is due on January 5.",
  },
  {
    q: "What are the public holidays in March 2027?",
    a: "Vernal Equinox Day falls on Sunday, March 21, so Monday, March 22 becomes a substitute holiday. That makes Saturday, March 20 to Monday, March 22 a three-day weekend, right around the forecast start of the cherry blossoms.",
  },
  {
    q: "What should I pack for Tokyo in March?",
    a: "Layers. Early March still feels like winter in the evening, with average lows of 5.0°C for the month, so bring a warm jacket and a scarf. By the end of the month a lighter jacket is often enough in the daytime. Add a small umbrella, because March is wetter than January or February.",
  },
  {
    q: "Is there sumo in Tokyo in March?",
    a: "No. The March grand sumo tournament is in Osaka, March 14 to 28, 2027. Tokyo's next tournament is May 9 to 23.",
  },
];

const TokyoInMarch = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo in March 2027: Weather, Cherry Blossoms & Events"
        description="Tokyo in March 2027: average weather, the first cherry blossom forecast, the three-day weekend, the marathon and festival dates, plus a guide's tips."
        canonicalPath="/blog/tokyo-in-march"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-march" },
          { lang: "es", path: "/es/blog/tokio-en-marzo" },
          { lang: "x-default", path: "/blog/tokyo-in-march" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tokyo in March 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/shinjuku-gyoen-cherry-blossoms.webp"
          imageAlt="Visitors around a large weeping cherry tree in bloom in Shinjuku Gyoen, Tokyo"
          eyebrow="Seasonal · March"
          title="Tokyo in March 2027: Weather, Cherry Blossoms and What's On"
          subtitle="The month starts in a winter coat and often ends under the cherry trees. Here's what the first 2027 forecast says, which dates are fixed, and how I'd choose your week."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Weather & Daylight", href: "#section-01-weather" },
                { num: "02", label: "Cherry Blossoms", href: "#section-02-sakura" },
                { num: "03", label: "Holiday Weekend", href: "#section-03-holidays" },
                { num: "04", label: "March Calendar", href: "#section-04-calendar" },
                { num: "05", label: "Which Week to Pick", href: "#section-05-planning" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Come in the last third of March for cherry blossoms, or in the first half for smaller crowds and three old festivals.</h2>
                  <p>
                    <span className="hl-gold">The first 2027 forecast puts Tokyo's first bloom around March 19 and full bloom around March 27.</span>
                  </p>
                  <p>
                    Two weekends need extra planning: the Tokyo Marathon on Sunday, March 7, and the three-day weekend of March 20 to 22.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  March changes more than any other month in Tokyo. In the first week the last <strong className="text-foreground">plum blossoms</strong> are still out and evenings are cold. By the last week, people are laying picnic sheets under the cherry trees.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I've used official sources for the weather, daylight and holidays, and the organizers' own pages or official city and tourism sites for events. Where a 2027 date wasn't published when I checked in December 2026, I say so.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Weather & Daylight</span></div>
                <h2 id="section-01-weather" className="scroll-mt-20">
                  Weather and Daylight in March
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Japan Meteorological Agency's normals for central Tokyo (1991–2020) give March an average temperature of <strong className="text-foreground">9.4°C</strong>, with an average daily high of 14.2°C and low of 5.0°C. That's about three degrees warmer than February, and the end of the month is clearly milder than the start.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  It also rains more. March averages <strong className="text-foreground">116.0 mm</strong>, about twice February's 56.5 mm, though it still gets 175.3 hours of sunshine. Keep one indoor plan ready; my{" "}
                  <Link to="/blog/rainy-day-tokyo" className="text-accent hover:underline">rainy day guide</Link>
                  {" "}has ideas. Snow is rare but not impossible: the normals count 1.4 days with snowfall.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The days get more than an hour longer between the start and end of the month. These are the National Astronomical Observatory of Japan's times for Tokyo in 2027:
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
                      <tr><td className="scenario">March 1</td><td>6:12 AM</td><td>5:36 PM</td></tr>
                      <tr><td className="scenario">March 15</td><td>5:53 AM</td><td>5:48 PM</td></tr>
                      <tr><td className="scenario">March 31</td><td>5:30 AM</td><td>6:01 PM</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Japan doesn't use daylight saving time, so your time difference with home may change by an hour during the month if your country switches its clocks.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Cherry Blossoms</span></div>
                <h2 id="section-02-sakura" className="scroll-mt-20">
                  Cherry Blossoms in March 2027: What the First Forecast Says
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Japan Meteorological Corporation, a private weather company, published the first 2027 forecast on December 17, 2026. For Tokyo it expects <strong className="text-foreground">first bloom around March 19</strong> and <strong className="text-foreground">full bloom around March 27</strong>, a few days earlier than average. Here's how that compares:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Tokyo</th>
                        <th>First bloom</th>
                        <th>Full bloom</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">2027 forecast (Dec 17)</td><td>Around March 19</td><td>Around March 27</td></tr>
                      <tr><td className="scenario">Average, 1991–2020</td><td>March 24</td><td>March 31</td></tr>
                      <tr><td className="scenario">2026, actual</td><td>March 19</td><td>March 28</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A forecast made three months ahead is a guide, not a promise, and the dates will move as the winter goes on. The company's next update is due on January 5, 2027. If the blossoms are the reason for your trip, don't book the tightest window: a stay that covers the last week of March and the first days of April leaves room for a change of a few days in either direction.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  My{" "}
                  <Link to="/blog/tokyo-cherry-blossom-guide" className="text-accent hover:underline">Tokyo cherry blossom guide</Link>
                  {" "}ranks seven places to see them, with entry fees and the reservation rule at Shinjuku Gyoen. If you're in Tokyo in the first days of March, the{" "}
                  <Link to="/blog/tokyo-plum-blossoms" className="text-accent hover:underline">plum blossom guide</Link>
                  {" "}is the one you want.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Holiday Weekend</span></div>
                <h2 id="section-03-holidays" className="scroll-mt-20">
                  The Three-Day Weekend, March 20–22
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  March has one public holiday, <strong className="text-foreground">Vernal Equinox Day</strong> (春分の日), a day when many families visit their ancestors' graves. In 2027 it falls on Sunday, March 21, so <strong className="text-foreground">Monday, March 22 is a substitute holiday</strong>, according to the National Astronomical Observatory of Japan's official calendar.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  That gives Japan a long weekend just as the first cherry trees are forecast to open. Expect busy trains to Hakone, Nikko and Kamakura, and book reserved seats early. Museums that usually close on Mondays often open on a holiday Monday and close on Tuesday instead, so check before you go on March 22 or 23.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · March Calendar</span></div>
                <h2 id="section-04-calendar" className="scroll-mt-20">
                  What's On in Tokyo in March 2027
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
                      <tr><td className="scenario">Wed Mar 3</td><td>Hinamatsuri, the Doll Festival</td></tr>
                      <tr><td className="scenario">Mar 3–4*</td><td>Daruma doll fair at Jindaiji Temple, Chofu</td></tr>
                      <tr><td className="scenario">Sun Mar 7</td><td>Tokyo Marathon, start 9:10 AM</td></tr>
                      <tr><td className="scenario">Sun Mar 14*</td><td>Fire-walking festival at the foot of Mt. Takao</td></tr>
                      <tr><td className="scenario">Thu Mar 18</td><td>Senso-ji's anniversary and the Golden Dragon Dance, Asakusa</td></tr>
                      <tr><td className="scenario">Mar 20–22</td><td>Three-day weekend (Vernal Equinox Day)</td></tr>
                      <tr><td className="scenario">Mid-Mar to early Apr*</td><td>Ueno Sakura Festival, Ueno Park</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  * Based on the event's usual pattern. I hadn't found the organizer's 2027 announcement when I checked on December 24, 2026.
                </p>

                <h3>Hinamatsuri, the Doll Festival (March 3)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Hinamatsuri</strong> (ひな祭り) is the day families pray for the health and happiness of their daughters. At home, they set out <em>hina</em> dolls dressed like the imperial court of the Heian period (794–1185), often on tiers covered in red cloth. It isn't a public holiday, so shops and sights open as usual, and you'll see the dolls on display in some hotels and public buildings in the days before.
                </p>

                <h3>Daruma fair at Jindaiji (usually March 3–4)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Jindaiji, an old temple in Chofu in the west of Tokyo, holds a fair every March for <strong className="text-foreground">daruma</strong>, the round red dolls you buy when you make a wish. GO TOKYO, the city's official travel guide, describes around 150 stalls, and monks who paint the doll's first eye with a Sanskrit character. The temple is a bus ride from Chofu, Mitaka or Kichijoji Station.
                </p>

                <h3>Tokyo Marathon (Sunday, March 7)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The 2027 race has a field of 40,000 runners. It starts at the Tokyo Metropolitan Government Building in Shinjuku at 9:10 AM, five minutes after the wheelchair race, and passes Ueno, Nihombashi, Asakusa's Kaminarimon Gate, Ryogoku and Ginza on the way to Tokyo Station. The time limit is seven hours, until 4:10 PM.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  It's a fun day to stand on the pavement and cheer. It's a bad day for taxis and buses: roads along the course close for hours. Take the subway, and look at the course map on the marathon's website before you plan Asakusa or Ginza for that day.
                </p>

                <h3>Fire-walking at Mt. Takao (second Sunday of March)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Takaosan Yakuoin, the temple on Mt. Takao, holds its <strong className="text-foreground">Hiwatari-sai</strong> (火渡り祭) on the second Sunday of March every year, which is March 14 in 2027. Mountain monks pray around a large bonfire, then walk barefoot over the embers, and the public can follow them. In 2026 the temple handed out wristbands from 9:00 AM to the first 1,000 people who wanted to walk, and the ceremony began at 1:00 PM in the open square at the foot of the mountain, about 5 minutes on foot from Takaosanguchi Station on the Keio Line. The temple asks people who walk not to wear synthetic fabrics such as polyester, because sparks can burn holes in them.
                </p>

                <h3>Golden Dragon Dance at Senso-ji (March 18)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Senso-ji traces its founding to March 18, 628, when two fishermen are said to have pulled a statue of Kannon from the Sumida River. Every March 18 the temple marks the day, normally with a procession of monks along Nakamise and a service at 2:00 PM, and the <strong className="text-foreground">Kinryu-no-Mai</strong> (金龍の舞), the Golden Dragon Dance, is performed in the temple grounds. The dragon is 18 meters long. Performance times for 2027 weren't posted yet when I checked. My{" "}
                  <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa guide</Link>
                  {" "}helps you fill the rest of the day.
                </p>

                <h3>Ueno Sakura Festival (usually mid-March to early April)</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ueno Park hangs about 800 paper lanterns along its central path and lights them in the evening while the cherry trees bloom. In 2026 the festival ran from March 14 to April 5. The dates can move with the blossoms, and 2027's weren't announced when I checked.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Which Week to Pick</span></div>
                <h2 id="section-05-planning" className="scroll-mt-20">
                  Which Week of March Should You Pick?
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">March 1–18</p>
                    <h3>Go early if…</h3>
                    <ul>
                      <li>You'd rather have smaller crowds than blossoms.</li>
                      <li>You want to see a festival: daruma, fire-walking or the dragon.</li>
                      <li>You don't mind cold evenings.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">March 23 onward</p>
                    <h3>Go late if…</h3>
                    <ul>
                      <li>Cherry blossoms are the point of the trip.</li>
                      <li>You can book hotels and guides well ahead.</li>
                      <li>You can stay into the first days of April, in case the bloom is late.</li>
                    </ul>
                  </div>
                </div>
                <h3>Start early in the day once the blossoms open</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  By the last week of March the sun is up before 5:45 AM, and the famous cherry blossom spots are at their calmest in the first hours of light. I'd see one of them before breakfast, then spend the middle of the day somewhere people aren't going for the trees.
                </p>
                <h3>What isn't in Tokyo this month</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Two events that visitors often expect in Tokyo are in Osaka instead. The March grand sumo tournament runs there from March 14 to 28, 2027. And AnimeJapan, the big anime fair, holds its 2027 public days on March 27 and 28 at Intex Osaka. My{" "}
                  <Link to="/blog/sumo-in-tokyo" className="text-accent hover:underline">sumo in Tokyo guide</Link>
                  {" "}covers what you can still see in Ryogoku.
                </p>
                <h3>Tour prices change on March 20</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Demand for guides jumps with the blossoms, so my tours cost {PEAK_SEASON.surchargePercent}% more during cherry blossom season, from March 20 to April 10. Before March 20 the regular prices apply. If you want a date in late March, write as early as you can. If your trip runs on into the next month, see my{" "}
                  <Link to="/blog/tokyo-in-april" className="text-accent hover:underline">Tokyo in April guide</Link>.
                </p>

                <InlineCTA
                  message="Coming in March? Tell me your dates and I'll suggest a route that fits the season."
                  linkText="Ask about an Asakusa tour →"
                  href={getTourContactHref("en", "asakusa")}
                />

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Section 06 · FAQ</span></div>
                <h2 id="section-06-faq" className="scroll-mt-20">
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
                  Sources, checked December 24, 2026: Japan Meteorological Agency, Tokyo climate normals and cherry blossom normals (1991–2020); National Astronomical Observatory of Japan, sunrise, sunset and holidays for 2027; Japan Meteorological Corporation, first 2027 cherry blossom forecast (December 17, 2026); Tokyo Marathon Foundation, Tokyo Marathon 2027 race information; Senso-ji, annual events; Takaosan Yakuoin, fire-walking festival; Taito City, Ueno Sakura Festival (2026 dates) and Golden Dragon Dance; GO TOKYO, March events and Jindaiji Daruma Fair; Kids Web Japan, Hinamatsuri; Japan Sumo Association, 2027 schedule; AnimeJapan 2027 official site. Dates can change, so check the organizer's page before you go.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Average temp", value: "9.4°C" },
                  { label: "Forecast full bloom", value: "Around Mar 27" },
                  { label: "Long weekend", value: "Mar 20–22" },
                  { label: "Tokyo Marathon", value: "Sun, Mar 7" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo in March 2027: Weather, Cherry Blossoms and What's On",
          datePublished: "2026-12-24",
          dateModified: "2026-12-24",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-in-march" },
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

export default TokyoInMarch;
