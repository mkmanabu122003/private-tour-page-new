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
    q: "When are the sumo tournaments in Tokyo in 2027?",
    a: "Tokyo hosts three of the six grand tournaments, all at the Ryogoku Kokugikan: January 10–24, May 9–23 and September 12–26, 2027. The other three are in Osaka (March 14–28), Nagoya (July 11–25) and Fukuoka (November 14–28). These dates come from the Japan Sumo Association's official schedule.",
  },
  {
    q: "Can I still get tickets for the January 2027 tournament?",
    a: "When I checked the Japan Sumo Association's ticket page on December 14, 2026, it said tickets for the January tournament were sold out. The association runs an official face-value resale service through its ticket site, where tickets other people can't use are listed first come, first served, until three days before the day for QR tickets. The association's terms prohibit reselling tickets, so stay with the official site.",
  },
  {
    q: "How much do sumo tickets cost in Tokyo?",
    a: "For the January 2027 tournament, the cheapest regular seat is a back-row chair seat upstairs at ¥3,000 for adults on any day. Other upstairs chair seats run from ¥5,000 to ¥13,000 depending on the row and the day. Floor boxes (masu-seki) are sold per box, for example ¥38,000 to ¥46,000 for a four-person C box. Prices include tax and went up from this tournament; a handling fee is charged on top. Anyone aged 4 or over needs a ticket.",
  },
  {
    q: "What time should I arrive?",
    a: "Doors open at 8:45 AM on most days of the January 2027 tournament, but the bouts most people come for start in the late afternoon. In the association's timetable for the November 2026 tournament, the top-division ring-entering ceremony was around 3:40 PM, the top-division bouts began around 4:05 PM and the bow-twirling ceremony that closes the day was around 5:55 PM. Arriving around 2 PM lets you see the second division and the build-up.",
  },
  {
    q: "Can I visit the Sumo Museum without a tournament ticket?",
    a: "Yes, outside tournaments. The Sumo Museum inside the Kokugikan is free and opens 10:00 AM to 4:30 PM (last entry 4:00 PM) on weekdays; it closes on weekends, national holidays (with some exceptions) and over the New Year, so check its calendar first. During a Tokyo tournament its hours are 12:30 to 4:00 PM and you need a tournament ticket.",
  },
];

const SumoInTokyo = () => {
  return (
    <Layout>
      <SEO
        title="Sumo in Tokyo 2027: Tournament Dates, Tickets & Tips"
        description="Tokyo's 2027 sumo tournaments are in January, May and September. Official dates, January ticket prices, the daily timetable and how to get to Ryogoku."
        canonicalPath="/blog/sumo-in-tokyo"
        hreflang={[
          { lang: "en", path: "/blog/sumo-in-tokyo" },
          { lang: "es", path: "/es/blog/sumo-tokio" },
          { lang: "x-default", path: "/blog/sumo-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Sumo in Tokyo 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/night-asakusa-lanterns.jpg"
          imageAlt="Paper lanterns lit up at night in Asakusa, on Tokyo's old east side"
          eyebrow="Plan Your Trip · Sumo"
          title="Sumo in Tokyo 2027: Tournament Dates, Tickets and a Day at Ryogoku"
          subtitle="When the grand tournaments come to Tokyo, how tickets work, what they cost and how a day at the Kokugikan runs, from the official sources."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "2027 Dates", href: "#section-01-dates" },
                { num: "02", label: "Tickets", href: "#section-02-tickets" },
                { num: "03", label: "Seats & Prices", href: "#section-03-prices" },
                { num: "04", label: "A Tournament Day", href: "#section-04-day" },
                { num: "05", label: "Ryogoku", href: "#section-05-ryogoku" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Tokyo's 2027 sumo tournaments run January 10–24, May 9–23 and September 12–26, all at the Ryogoku Kokugikan.</h2>
                  <p>
                    <span className="hl-gold">January 2027 was already sold out when I checked on December 14, 2026, so if your trip is in May or September, note the day tickets go on sale: April 10 for May and August 7 for September.</span>
                  </p>
                  <p>
                    All dates, prices and times below come from the Japan Sumo Association's official site. I've said where a detail is from an earlier tournament.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  A grand sumo tournament (<em>honbasho</em>, 本場所) is one of the few chances in Tokyo to see a centuries-old tradition as a living, competitive sport. Each tournament lasts 15 days, every wrestler fights once a day in the top divisions, and the hall fills up in the late afternoon for the highest-ranked bouts.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  The catch is timing. There are only six tournaments a year, three of them in Tokyo, and the popular days sell out. This guide covers the 2027 dates, how to buy tickets in English, what seats cost and how to plan the day.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · 2027 Dates</span></div>
                <h2 id="section-01-dates" className="scroll-mt-20">
                  2027 Grand Sumo Tournament Dates
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Tournament</th>
                        <th>Dates</th>
                        <th>Tickets on sale</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">January · Tokyo</td><td className="bar-cell win">Jan 10 – 24</td><td>Dec 5, 2026</td></tr>
                      <tr><td className="scenario">March · Osaka</td><td>Mar 14 – 28</td><td>Feb 6</td></tr>
                      <tr><td className="scenario">May · Tokyo</td><td className="bar-cell win">May 9 – 23</td><td>Apr 10</td></tr>
                      <tr><td className="scenario">July · Nagoya</td><td>Jul 11 – 25</td><td>May 15</td></tr>
                      <tr><td className="scenario">September · Tokyo</td><td className="bar-cell win">Sep 12 – 26</td><td>Aug 7</td></tr>
                      <tr><td className="scenario">November · Fukuoka</td><td>Nov 14 – 28</td><td>Sep 18</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Source: the Japan Sumo Association's 2027 tournament schedule, checked December 14, 2026. The three Tokyo tournaments are all held at the <strong className="text-foreground">Ryogoku Kokugikan</strong> (両国国技館), the national sumo hall. Every 2027 tournament starts and ends on a Sunday. The May one overlaps with Asakusa's Sanja Matsuri; see my{" "}
                  <Link to="/blog/tokyo-in-may" className="text-accent hover:underline">Tokyo in May guide</Link>.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Tickets</span></div>
                <h2 id="section-02-tickets" className="scroll-mt-20">
                  How to Get Tickets
                </h2>
                <h3>Buy on the official site, in English</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Japan Sumo Association sells tickets through its official ticket site, <strong className="text-foreground">Ticket Oosumo</strong>, which has an English version. You pick a date and a seat type and pay online. Sales for the Tokyo tournaments open four to five weeks ahead, on the dates in the table above, so put that date in your calendar if you're set on a particular day.
                </p>
                <h3>If the day you want is sold out</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For January 2027, the association's ticket page said "入場券は完売しました" (tickets are sold out) when I checked on December 14, 2026. Its answer for sold-out days is an official <strong className="text-foreground">face-value resale service</strong> on the same ticket site: people who can't go list their tickets at the original price, and buyers pick them up first come, first served.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>When:</strong> Resale starts on the Monday after general sale opens. QR tickets can be traded until 11:59 PM three days before the day, and tickets not yet issued until 11:59 PM the day before</li>
                  <li><strong>Price:</strong> Face value plus the fees the original buyer paid</li>
                  <li><strong>Language:</strong> The resale guide I read is in Japanese and doesn't say whether the service is set up for overseas buyers, so allow time if you try it</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The association's terms of admission prohibit reselling tickets, so I'd stay with the official site and its resale service rather than other resale sites.
                </p>

                <InlineCTA
                  message="Got sumo tickets and want to spend the morning in old Tokyo before the afternoon bouts?"
                  linkText="Ask about an Asakusa tour →"
                  href={getTourContactHref("en", "asakusa")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Seats & Prices</span></div>
                <h2 id="section-03-prices" className="scroll-mt-20">
                  Seats and Prices at the Kokugikan
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The association raised its prices from the January 2027 tournament. These are the January 2027 prices from its official price list, tax included, with a handling fee on top. Each seat type has three prices: weekdays, weekends and national holidays (January 11, 2027 is a holiday), and the last two days (day 14 and the final day).
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Seat</th>
                        <th>Weekday</th>
                        <th>Weekend/holiday</th>
                        <th>Days 14–15</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Chair D (back row, adult)</td><td className="bar-cell win">¥3,000</td><td>¥3,000</td><td>¥3,000</td></tr>
                      <tr><td className="scenario">Chair C</td><td>¥5,000</td><td>¥6,000</td><td>¥7,000</td></tr>
                      <tr><td className="scenario">Chair B</td><td>¥6,000</td><td>¥7,000</td><td>¥8,000</td></tr>
                      <tr><td className="scenario">Chair S (front rows)</td><td>¥11,000</td><td>¥12,000</td><td>¥13,000</td></tr>
                      <tr><td className="scenario">Box C for 4 (masu)</td><td>¥38,000</td><td>¥42,000</td><td>¥46,000</td></tr>
                      <tr><td className="scenario">Box B for 4 (masu)</td><td>¥44,000</td><td>¥50,000</td><td>¥56,000</td></tr>
                      <tr><td className="scenario">Ringside (tamari)</td><td>¥25,000</td><td>¥27,500</td><td>¥30,000</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Source: Japan Sumo Association, January 2027 price list, checked December 14, 2026. The list has more seat types than this table, including one-person boxes and A and S boxes.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Chair seats</strong> (イス席) are on the second floor. They're the easiest choice if sitting on the floor for hours isn't comfortable</li>
                  <li><strong>Box seats</strong> (<em>masu-seki</em>, 枡席) are small boxed-off areas on the first floor where you sit on the floor, sold as a whole box for one to six people depending on the box</li>
                  <li><strong>Ringside seats</strong> (<em>tamari-seki</em>, 溜席) are the floor seats closest to the ring, for one person aged 16 or over</li>
                  <li><strong>Children:</strong> Anyone aged 4 or over needs a ticket. There's a child price for the back-row Chair D seats (¥500 on weekdays and ¥1,000 on weekends and holidays in January 2027)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  These prices are for January 2027. The May and September lists may differ, so check the price page for your tournament. If you're travelling with older parents, chair seats are kinder on knees and backs; my{" "}
                  <Link to="/blog/tokyo-with-elderly-parents" className="text-accent hover:underline">guide to Tokyo with elderly parents</Link>
                  {" "}has more on pacing a day.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · A Tournament Day</span></div>
                <h2 id="section-04-day" className="scroll-mt-20">
                  How a Tournament Day Runs
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Bouts go on all day, starting with the lowest divisions in the morning and building up to the top division, <em>makuuchi</em> (幕内), in the late afternoon. Your ticket covers the whole day, so you don't have to arrive at opening time.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Doors open (January 2027):</strong> 8:45 AM from day 1 to day 12, 10:30 AM on days 13 and 14, and 10:00 AM on the final day</li>
                  <li><strong>Second division ring-entering ceremony (<em>juryo</em>):</strong> around 2:15 PM</li>
                  <li><strong>Top division ring-entering ceremony:</strong> around 3:40 PM, followed by the ring-entering ceremony of the <em>yokozuna</em> (grand champions) around 3:55 PM</li>
                  <li><strong>Top division bouts:</strong> from around 4:05 PM. The <em>sanyaku</em> ranks, from <em>komusubi</em> up to <em>ozeki</em>, come on after 5 PM</li>
                  <li><strong>Bow-twirling ceremony (<em>yumitori-shiki</em>):</strong> around 5:55 PM, after the last bout</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The afternoon times are from the association's official timetable for the November 2026 tournament in Fukuoka, so take them as a guide rather than exact times for Tokyo. The association says times are approximate, that the first day starts a little earlier, and that the day's bout list goes up on its site by 8 AM.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If I were planning a first visit, I'd arrive around 2 PM. That leaves time to find your seat, watch the second division and settle in before the ring-entering ceremonies, which are the most colorful part of the day.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Ryogoku</span></div>
                <h2 id="section-05-ryogoku" className="scroll-mt-20">
                  Getting to Ryogoku and What Else Is There
                </h2>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Train:</strong> About 2 minutes on foot from the West Exit of Ryogoku Station on the JR Sobu Line, or about 5 minutes from Ryogoku Station on the Toei Oedo Line</li>
                  <li><strong>Car:</strong> The Kokugikan has no parking, and the association asks visitors to come by public transport</li>
                  <li><strong>Address:</strong> 1-3-28 Yokoami, Sumida City, Tokyo</li>
                </ul>
                <h3>The Sumo Museum</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The <strong className="text-foreground">Sumo Museum</strong> (相撲博物館) is on the first floor of the Kokugikan. Admission is free. Outside tournaments it opens 10:00 AM to 4:30 PM (last entry 4:00 PM) and is closed on weekends, national holidays and over the year-end and New Year holidays. During a Tokyo tournament it opens 12:30 to 4:00 PM and you need a tournament ticket. Exhibitions change, so check its calendar before you go.
                </p>
                <h3>Pair it with old Tokyo</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ryogoku and Asakusa both sit along the Sumida River on Tokyo's old east side, the <em>shitamachi</em>. Since the bouts worth seeing start in the afternoon, a morning in Asakusa works well before heading to the Kokugikan. My{" "}
                  <Link to="/blog/old-tokyo-shitamachi" className="text-accent hover:underline">guide to old Tokyo</Link>
                  {" "}covers the neighborhoods around it, and my{" "}
                  <Link to="/blog/setsubun-in-tokyo" className="text-accent hover:underline">Setsubun guide</Link>
                  {" "}mentions a February temple ceremony where sumo wrestlers took part in 2026, if your trip doesn't match a tournament. In April 2027 the spring tour also brings one-day exhibitions to Sumida (April 14) and Ariake (April 15); the details are in my{" "}
                  <Link to="/blog/tokyo-in-april" className="text-accent hover:underline">Tokyo in April guide</Link>.
                </p>

                <InlineCTA
                  message="Visiting Tokyo during a tournament and want a day planned around the sumo?"
                  linkText="Ask about a custom tour →"
                  href={getTourContactHref("en", "custom")}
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

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Tokyo 2027", value: "Jan · May · Sep" },
                  { label: "Venue", value: "Ryogoku Kokugikan" },
                  { label: "Cheapest seat", value: "¥3,000 (Jan 2027)" },
                  { label: "Arrive by", value: "About 2 PM" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Sumo in Tokyo 2027: Tournament Dates, Tickets and a Day at Ryogoku",
          datePublished: "2026-12-14",
          dateModified: "2026-12-30",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/sumo-in-tokyo" },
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

export default SumoInTokyo;
