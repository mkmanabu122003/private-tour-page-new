import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { PEAK_SEASON } from "@/data/tourPrices";

// Weather, holiday and event figures from official pages, checked December 30, 2026
// (see the sources note at the end of the article).
const faqs = [
  {
    q: "Is April a good time to visit Tokyo?",
    a: "Yes, it's one of the most comfortable months. In the Japan Meteorological Agency's 1991–2020 normals, Tokyo's April averages 14.3°C, with highs around 19.4°C and lows around 9.8°C. It rains more than in winter, 133.7 mm on average, so pack an umbrella. If your dates are flexible, April 11 to 28 falls between the cherry blossom rush and Golden Week.",
  },
  {
    q: "Are there still cherry blossoms in Tokyo in April?",
    a: "Usually for the first few days, and later if you know where to look. Tokyo's average full bloom is March 31, and the first forecast for 2027 puts it around March 27, so early April is likely to be petal-fall season. Late varieties keep going after that: at Shinjuku Gyoen, the double-flowered Kanzan trees bloom from mid to late April, according to the garden.",
  },
  {
    q: "When is Golden Week in 2027?",
    a: "It starts with Showa Day on Thursday, April 29. The other holidays are Monday, May 3, Tuesday, May 4 and Wednesday, May 5. Together with the weekend of May 1 and 2, that makes five days off in a row, with Friday, April 30 as an ordinary working day in between.",
  },
  {
    q: "Can I see sumo in Tokyo in April 2027?",
    a: "Yes, but as one-day exhibitions, not a grand tournament. The spring tour stops at Higashin Arena in Sumida on Wednesday, April 14 and at Ariake Arena on Thursday, April 15. Tokyo's next grand tournament runs May 9 to 23, and its tickets go on sale on April 10.",
  },
  {
    q: "What should I pack for Tokyo in April?",
    a: "Layers. A shirt or light sweater is enough for most afternoons, but average lows are 9.8°C for the month, so bring a jacket for mornings and evenings. In the first week, add something warmer if you plan to sit outside under the cherry trees at night. A small umbrella is worth the space all month.",
  },
];

const TokyoInApril = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo in April 2027: Weather, Flowers & Golden Week"
        description="Tokyo in April 2027: average weather, late cherry blossoms, azaleas and wisteria, one-day sumo, festival dates and when Golden Week starts."
        canonicalPath="/blog/tokyo-in-april"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-april" },
          { lang: "es", path: "/es/blog/tokio-en-abril" },
          { lang: "x-default", path: "/blog/tokyo-in-april" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tokyo in April 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/meguro-river-cherry-blossoms.webp"
          imageAlt="Cherry trees in full bloom along both sides of the Meguro River in Tokyo"
          eyebrow="Seasonal · April"
          title="Tokyo in April 2027: Weather, Flowers and Golden Week"
          subtitle="It opens with the last cherry petals and closes with wisteria and Japan's big spring holiday. Here are the dates that are fixed, the ones that aren't yet, and the weeks I'd pick."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Weather & Daylight", href: "#section-01-weather" },
                { num: "02", label: "April Flowers", href: "#section-02-flowers" },
                { num: "03", label: "April Calendar", href: "#section-03-calendar" },
                { num: "04", label: "Golden Week", href: "#section-04-golden-week" },
                { num: "05", label: "Which Week to Pick", href: "#section-05-planning" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>April in Tokyo is mild and full of flowers: the last cherry blossoms first, then azaleas and wisteria.</h2>
                  <p>
                    <span className="hl-gold">If you can choose, come between April 11 and 28: the main cherry blossom rush is over, and Golden Week doesn't start until Thursday, April 29.</span>
                  </p>
                  <p>
                    The dates below are for 2027. Where an organizer hadn't published its 2027 plans when I checked at the end of December 2026, I say so and give the 2026 dates as a guide.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  April is the month of beginnings in Japan. The school year and the business year both start, and you'll see new students and new office workers in stiff suits on the trains. For a visitor it's really three trips in one: the <strong className="text-foreground">last cherry blossoms</strong>, a few weeks of settled spring, and <strong className="text-foreground">Golden Week</strong>, when much of the country goes on vacation at the same time.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I've used official sources for the weather, daylight and holidays, and the organizers' own pages or official city and tourism sites for events.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Weather & Daylight</span></div>
                <h2 id="section-01-weather" className="scroll-mt-20">
                  Weather and Daylight in April
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Japan Meteorological Agency's normals for central Tokyo (1991–2020) give April an average temperature of <strong className="text-foreground">14.3°C</strong>, almost five degrees warmer than March. The average daily high is 19.4°C and the average low is 9.8°C, so afternoons are often jacket-free while mornings and evenings stay cool.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  It isn't a dry month. April averages <strong className="text-foreground">133.7 mm</strong> of rain, more than March's 116.0 mm, along with 178.8 hours of sunshine. Keep one indoor plan ready; my{" "}
                  <Link to="/blog/rainy-day-tokyo" className="text-accent hover:underline">rainy day guide</Link>
                  {" "}has ideas.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The days are already long. These are the National Astronomical Observatory of Japan's times for Tokyo in 2027:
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
                      <tr><td className="scenario">April 1</td><td>5:29 AM</td><td>6:02 PM</td></tr>
                      <tr><td className="scenario">April 15</td><td>5:09 AM</td><td>6:14 PM</td></tr>
                      <tr><td className="scenario">April 30</td><td>4:51 AM</td><td>6:26 PM</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Japan has no daylight saving time, so it gets light very early. If jet lag has you awake at five, use it: temple and shrine grounds that never close, such as Senso-ji's, are at their quietest then.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · April Flowers</span></div>
                <h2 id="section-02-flowers" className="scroll-mt-20">
                  What's in Bloom, Week by Week
                </h2>
                <div className="overflow-x-auto mb-6">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Usual timing</th>
                        <th>Flower</th>
                        <th>Where</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">First days of April</td><td>Last Somei Yoshino cherry blossoms</td><td>Across the city</td></tr>
                      <tr><td className="scenario">Early to mid-April</td><td>Ichiyo, a double-flowered cherry</td><td>Shinjuku Gyoen</td></tr>
                      <tr><td className="scenario">Mid to late April</td><td>Kanzan, a deep pink double cherry</td><td>Shinjuku Gyoen</td></tr>
                      <tr><td className="scenario">Through April</td><td>Azaleas</td><td>Nezu Shrine</td></tr>
                      <tr><td className="scenario">Mid to late April</td><td>Wisteria</td><td>Kameido Tenjin Shrine</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>The last of the main cherry blossoms</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On average, Tokyo's cherry trees reach full bloom on <strong className="text-foreground">March 31</strong>, but it moves from year to year: March 30 in 2025, March 28 in 2026. For 2027, the first forecast by Japan Meteorological Corporation, a private weather company, published on December 17, 2026, expects full bloom around March 27. That's an estimate made three months ahead, and the next update is due on January 5.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If the forecast holds, early April will be petal-fall time, when the ground and the rivers turn pink. My{" "}
                  <Link to="/blog/tokyo-cherry-blossom-guide" className="text-accent hover:underline">Tokyo cherry blossom guide</Link>
                  {" "}covers the best places, with hours and entry fees.
                </p>

                <h3>Late cherry blossoms at Shinjuku Gyoen</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  If you've missed the famous trees, go to <strong className="text-foreground">Shinjuku Gyoen</strong>. The garden has about 900 cherry trees of around 70 varieties, and its double-flowered ones (<em>yaezakura</em>, 八重桜) come later: nearly 100 Ichiyo in early to mid-April and about 70 Kanzan in mid to late April. Entry is ¥500 for adults and free up to age 15. In April it's open from 9:00 AM to 6:00 PM, last entry 5:30 PM. It normally closes on Mondays, but it opens every day from March 25 to April 24. On weekends and other busy days in blossom season it may ask for an advance reservation, so check its website before you go.
                </p>

                <h3>Azaleas at Nezu Shrine</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Every spring, <strong className="text-foreground">Nezu Shrine</strong> opens a hillside garden of about 3,000 azaleas (<em>tsutsuji</em>, つつじ) in some 100 varieties. Because the varieties take turns, there's something to see for most of the month. In 2026 the festival ran from April 1 to 30, the garden was open from 9:00 AM to 5:30 PM, and entry was a donation of ¥500 to ¥1,000 depending on the date, free up to age 12. The 2027 dates weren't out when I checked. The shrine is about five minutes on foot from Nezu and Sendagi stations, so it fits well with a walk through{" "}
                  <Link to="/blog/yanaka-tokyo-walking-route" className="text-accent hover:underline">Yanaka</Link>.
                </p>

                <h3>Wisteria at Kameido Tenjin</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At <strong className="text-foreground">Kameido Tenjin Shrine</strong>, more than 50 wisteria plants (<em>fuji</em>, 藤) hang over a pond crossed by red arched bridges. In 2026 the festival ran from April 4 to 30, free of charge, with the flowers lit up from sunset to 9:00 PM. That year they opened early and were at their best from mid-April. The 2027 dates weren't published when I checked. It's about a 15-minute walk from Kameido or Kinshicho Station.
                </p>

                <h3>Farther out: blue hills and pink fields</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Two famous flower fields make a long day trip from Tokyo. At <strong className="text-foreground">Hitachi Seaside Park</strong> in Ibaraki, a whole hill turns blue with nemophila; in 2026 the park's nemophila season ran from April 3 to May 6, and adults paid ¥800. Near Lake Motosu, the <strong className="text-foreground">Fuji Shibazakura Festival</strong> covers a field in pink moss phlox with Mt. Fuji behind it; in 2026 it ran from April 11 to May 24, with the best color usually in the first three weeks of May. I found no official 2027 dates for either. If you want to be near Mt. Fuji, start with my comparison of{" "}
                  <Link to="/blog/kawaguchiko-vs-hakone-for-mt-fuji" className="text-accent hover:underline">Kawaguchiko and Hakone</Link>.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · April Calendar</span></div>
                <h2 id="section-03-calendar" className="scroll-mt-20">
                  What's On in Tokyo in April 2027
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
                      <tr><td className="scenario">Sun Apr 4*</td><td>Kanamara Matsuri, Kawasaki</td></tr>
                      <tr><td className="scenario">Thu Apr 8</td><td>Buddha's birthday (Hana Matsuri) at Senso-ji, Asakusa</td></tr>
                      <tr><td className="scenario">Sat Apr 10</td><td>Tickets go on sale for the May sumo tournament</td></tr>
                      <tr><td className="scenario">Sun Apr 11*</td><td>White Heron Dance at Senso-ji, Asakusa</td></tr>
                      <tr><td className="scenario">Wed Apr 14</td><td>One-day sumo at Higashin Arena, Sumida</td></tr>
                      <tr><td className="scenario">Thu Apr 15</td><td>One-day sumo at Ariake Arena</td></tr>
                      <tr><td className="scenario">Sat Apr 17</td><td>Yabusame, archery on horseback, Sumida Park, Asakusa</td></tr>
                      <tr><td className="scenario">Tue Apr 20 – Jun 13</td><td>Miidera temple exhibition, Tokyo National Museum, Ueno</td></tr>
                      <tr><td className="scenario">Thu Apr 29</td><td>Showa Day: Golden Week begins</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  * Worked out from the event's fixed rule (first Sunday and second Sunday of April). The 2027 program wasn't published when I checked on December 30, 2026, so confirm it before you go.
                </p>

                <h3>One-day sumo: Sumida (April 14) and Ariake (April 15)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Between tournaments, sumo wrestlers go on tour, and in 2027 the spring tour stops in Tokyo twice. On <strong className="text-foreground">Wednesday, April 14</strong> it's at Higashin Arena, about three minutes on foot from JR Kinshicho Station. It's the first time the tour has come to Sumida, the ward that is home to the national sumo hall. Doors and open practice start at 9:00 AM, the top division comes on at around 1:30 PM, and it ends at around 2:30 PM. Seats cost from ¥5,000 to ¥20,000.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On <strong className="text-foreground">Thursday, April 15</strong> it moves to the much bigger Ariake Arena on Tokyo Bay, also from 9:00 AM to 2:30 PM, with seats from ¥3,000 on the fourth floor. These are exhibitions, so the results don't count toward the rankings, and you can watch the wrestlers train. Tickets for both went on sale in the autumn through Ticket Pia, which has an English site; the Sumida event's own page is only in Japanese.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Would you rather see a real tournament? The next one in Tokyo is May 9 to 23, and tickets go on sale on Saturday, April 10. My{" "}
                  <Link to="/blog/sumo-in-tokyo" className="text-accent hover:underline">sumo in Tokyo guide</Link>
                  {" "}explains how to buy them.
                </p>

                <h3>April in Asakusa: Buddha's birthday, white herons and archers</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On <strong className="text-foreground">April 8</strong>, Buddhist temples celebrate the birth of the Buddha with a flower festival, <em>Hana Matsuri</em> (花まつり), and Senso-ji holds a service in its main hall. On the second Sunday of April, the temple hosts the <strong className="text-foreground">White Heron Dance</strong> (<em>Shirasagi no Mai</em>, 白鷺の舞), a procession with dancers in white heron costumes. In 2026 there were two performances, at 11:30 AM and 2:40 PM, and it's cancelled if it rains.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On <strong className="text-foreground">Saturday, April 17</strong>, Sumida Park by the river holds <strong className="text-foreground">yabusame</strong> (流鏑馬), in which archers shoot at targets from a galloping horse. Taito City gives the time as 1:00 to 2:30 PM, with a free demonstration of standing archery nearby from 11:45 AM. The horseback archery needs a ticket; in 2026 it cost ¥4,000. My{" "}
                  <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa guide</Link>
                  {" "}helps you fill the rest of the day.
                </p>

                <h3>Kanamara Matsuri in Kawasaki (first Sunday of April)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Kanayama Shrine, near Kawasaki-Daishi Station just south of Tokyo, holds one of Japan's most photographed festivals on the first Sunday of April, which is <strong className="text-foreground">April 4</strong> in 2027. Portable shrines in the shape of a phallus are carried through the streets, with prayers for safe childbirth, a happy marriage and protection from illness. It's a genuine religious event as well as a street party, and it gets very crowded.
                </p>

                <h3>A rainy-day option in Ueno (from April 20)</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The Tokyo National Museum opens a special exhibition on <strong className="text-foreground">Miidera</strong>, a temple in Otsu, near Kyoto, on April 20. It runs until June 13. The hours are 9:30 AM to 5:00 PM, and until 8:00 PM on Fridays, Saturdays and May 2 to 4. The museum normally closes on Mondays, but this exhibition opens on April 26, May 3, May 31 and June 7. Ticket prices weren't announced when I checked.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Golden Week</span></div>
                <h2 id="section-04-golden-week" className="scroll-mt-20">
                  Golden Week 2027: April 29 to May 5
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Golden Week is a run of public holidays that fall close together. These are the 2027 dates from Japan's Cabinet Office:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Thursday, April 29:</strong> Showa Day (昭和の日)</li>
                  <li><strong>Monday, May 3:</strong> Constitution Memorial Day (憲法記念日)</li>
                  <li><strong>Tuesday, May 4:</strong> Greenery Day (みどりの日)</li>
                  <li><strong>Wednesday, May 5:</strong> Children's Day (こどもの日)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Friday, April 30 is a working day, but anyone who takes it off gets seven days in a row. Bullet trains, hotels and the classic day trips such as Kamakura, Nikko and Hakone fill up.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  You don't have to move your trip if it falls that week. Book hotels and reserved train seats as early as you can, take your day trips before April 29, and see Tokyo's famous places early in the morning. My{" "}
                  <Link to="/blog/best-day-trips-from-tokyo" className="text-accent hover:underline">day trips guide</Link>
                  {" "}helps you choose one.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Which Week to Pick</span></div>
                <h2 id="section-05-planning" className="scroll-mt-20">
                  Which Week of April Should You Pick?
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">April 1–10</p>
                    <h3>Go early if…</h3>
                    <ul>
                      <li>You want a chance at the last cherry blossoms.</li>
                      <li>You don't mind busy parks and fuller hotels.</li>
                      <li>You'd enjoy the festivals on April 4 and 8.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">April 11–28</p>
                    <h3>Go later if…</h3>
                    <ul>
                      <li>You want mild days with less pressure on hotels and trains.</li>
                      <li>Azaleas, wisteria and late cherries sound just as good.</li>
                      <li>You'd like to see sumo wrestlers or archers on horseback, April 14 to 17.</li>
                    </ul>
                  </div>
                </div>
                <h3>My pick: April 11 to 28</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You trade the famous cherry trees for three quieter flower seasons. Nezu Shrine and Kameido Tenjin do get crowded when the flowers peak, above all on weekends, so go on a weekday. A good day would be Nezu Shrine when the garden opens, lunch in Yanaka, and Kameido Tenjin at dusk if the evening lighting has been announced.
                </p>
                <h3>From April 29: only with everything booked</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Golden Week can work if you stay in Tokyo and have your hotel and trains confirmed. If you can shift the trip, the days after May 5 are usually calmer, and they line up with the May sumo tournament; my{" "}
                  <Link to="/blog/tokyo-in-may" className="text-accent hover:underline">Tokyo in May guide</Link>
                  {" "}has those dates. For other months, see my guide to{" "}
                  <Link to="/blog/best-time-to-visit-tokyo" className="text-accent hover:underline">the best time to visit Tokyo</Link>.
                </p>
                <h3>Tour prices go back to normal on April 11</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  My tours cost {PEAK_SEASON.surchargePercent}% more during cherry blossom season, from March 20 to April 10. From April 11 the regular prices apply.
                </p>

                <InlineCTA
                  message="Coming in April? Tell me your dates and I'll suggest a route around whatever is in bloom that week."
                  linkText="Ask about a Yanaka tour →"
                  href={getTourContactHref("en", "yanaka")}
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
                  Sources, checked December 30, 2026: Japan Meteorological Agency, Tokyo climate normals (1991–2020) and cherry blossom dates; National Astronomical Observatory of Japan, sunrise and sunset for April 2027; Cabinet Office, 2027 holidays; Japan Meteorological Corporation, first 2027 cherry blossom forecast (December 17, 2026), as reported by Impress; Shinjuku Gyoen (Ministry of the Environment), cherry varieties, hours and fees; Nezu Shrine and Bunkyo City, 2026 azalea festival; Koto City and GO TOKYO, 2026 wisteria festival; Hitachi Seaside Park and Hitachinaka City, 2026 nemophila season; japan-guide.com, 2026 Fuji Shibazakura Festival; official pages of the Sumida and Ariake sumo events and Koto City; Senso-ji, Taito City, Asakusa Tourism Federation and GO TOKYO, Asakusa events; Kawasaki City, Kanamara Matsuri; Tokyo National Museum, Miidera exhibition press release. The May sumo dates come from the Japan Sumo Association's schedule, checked December 14, 2026. Dates can change, so check the organizer's page before you go.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["yanaka", "asakusa", "imperial-palace"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Average temp", value: "14.3°C" },
                  { label: "Average rain", value: "133.7 mm" },
                  { label: "Best window", value: "Apr 11–28" },
                  { label: "Golden Week starts", value: "Thu, Apr 29" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo in April 2027: Weather, Flowers and Golden Week",
          datePublished: "2026-12-30",
          dateModified: "2026-12-30",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-in-april" },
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

export default TokyoInApril;
