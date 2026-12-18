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
    q: "Is January a good time to visit Tokyo?",
    a: "Yes, if you don't mind the cold. In the Japan Meteorological Agency's 1991–2020 normals, Tokyo's January averages 5.4°C, with 59.7 mm of rain and 192.6 hours of sunshine, so most days are dry and bright. You also get New Year traditions, the January sumo tournament and winter lights that run into February.",
  },
  {
    q: "What is closed in Tokyo in early January?",
    a: "The first three days of January are the main holiday. Government offices are closed until January 3 and banks from December 31 to January 3, and some museums and shops close for part of the holiday. Shrines and temples are at their busiest. From January 4, 2027, a Monday, most of the city is back to its normal schedule.",
  },
  {
    q: "What are the public holidays in January 2027?",
    a: "There are two: New Year's Day on Friday, January 1, and Coming of Age Day on Monday, January 11, according to Japan's Cabinet Office. Coming of Age Day makes January 9–11 a three-day weekend.",
  },
  {
    q: "How early does it get dark in Tokyo in January?",
    a: "Early. The National Astronomical Observatory of Japan lists Tokyo's sunset at 4:38 PM on January 1, 2027, 4:51 PM on January 15 and 5:07 PM on January 31. Sunrise is between about 6:40 and 6:50 AM all month.",
  },
  {
    q: "Can I see sumo in Tokyo in January 2027?",
    a: "The January tournament runs January 10–24, 2027, at the Ryogoku Kokugikan. As of mid-December 2026, the Japan Sumo Association's ticket page listed regular tickets as sold out. The association's ticket site also has a face-value resale service, where returned tickets sometimes appear.",
  },
];

const TokyoInJanuary = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo in January 2027: Weather, Events & What's Open"
        description="Tokyo in January 2027: average weather, sunset times, holidays, New Year closures and official event dates, plus a licensed guide's planning tips."
        canonicalPath="/blog/tokyo-in-january"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-in-january" },
          { lang: "es", path: "/es/blog/tokio-en-enero" },
          { lang: "x-default", path: "/blog/tokyo-in-january" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tokyo in January 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/meiji-shrine-forest.webp"
          imageAlt="The forest path leading to Meiji Jingu shrine in Tokyo"
          eyebrow="Seasonal · January"
          title="Tokyo in January 2027: Weather, Events and What's Open"
          subtitle="Cold, dry and usually sunny, with New Year traditions in the first week and sumo in the middle of the month. Here's what to expect and how I'd plan the days."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Weather & Daylight", href: "#section-01-weather" },
                { num: "02", label: "Holidays & Closures", href: "#section-02-holidays" },
                { num: "03", label: "January Calendar", href: "#section-03-calendar" },
                { num: "04", label: "Planning Tips", href: "#section-04-planning" },
                { num: "05", label: "FAQ", href: "#section-05-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>January is one of Tokyo's coldest months, but it's also dry and bright, and the city is quiet once the New Year holiday ends.</h2>
                  <p>
                    <span className="hl-gold">Avoid planning museum days for January 1–3, when many places close, and plan outdoor sightseeing before about 4 PM, because the sun sets before 5 PM for most of the month.</span>
                  </p>
                  <p>
                    Below are the official dates for January 2027: the holidays, the Imperial Palace New Year greeting, the fire department's New Year ceremony and the sumo tournament, plus the winter lights and early-spring events that start right after.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  January in Tokyo starts with the biggest holiday of the year. For the first few days, families visit shrines and temples for <strong className="text-foreground">hatsumode</strong> (初詣), the first prayer of the year, while many offices, museums and some shops close. After that, the city goes back to work and most sights get noticeably quieter than in spring or autumn.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I've put this guide together from official sources: the Japan Meteorological Agency for the weather, the National Astronomical Observatory of Japan for daylight, the Cabinet Office for holidays, and each event's own organizer. Where a 2027 date wasn't published yet, I say so.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Weather & Daylight</span></div>
                <h2 id="section-01-weather" className="scroll-mt-20">
                  Weather and Daylight in January
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Japan Meteorological Agency's normals for central Tokyo (1991–2020) give January an average temperature of <strong className="text-foreground">5.4°C</strong>, <strong className="text-foreground">59.7 mm</strong> of rain and <strong className="text-foreground">192.6 hours</strong> of sunshine. In plain terms: cold enough for a proper winter coat, but with few rainy days and a lot of clear blue sky.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The days are short. These are the National Astronomical Observatory of Japan's times for Tokyo in 2027:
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
                      <tr><td className="scenario">January 1</td><td>6:50 AM</td><td>4:38 PM</td></tr>
                      <tr><td className="scenario">January 15</td><td>6:50 AM</td><td>4:51 PM</td></tr>
                      <tr><td className="scenario">January 31</td><td>6:42 AM</td><td>5:07 PM</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Indoor heating is strong in Japan, so layers work better than one very heavy coat: you'll be warm on the train and in shops, and cold standing outside a temple. Bring gloves if you plan to be out after dark for the winter lights.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Holidays & Closures</span></div>
                <h2 id="section-02-holidays" className="scroll-mt-20">
                  Public Holidays and New Year Closures
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Japan's Cabinet Office lists two public holidays in January 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Friday, January 1:</strong> New Year's Day (元日). With the weekend, January 1–3 falls on Friday to Sunday.</li>
                  <li><strong>Monday, January 11:</strong> Coming of Age Day (成人の日), which makes January 9–11 a three-day weekend. Cities hold ceremonies for young adults around this day, so you may see people in formal kimono and suits near ceremony halls and shrines.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The New Year holiday matters more than either date. Government offices close until January 3 and banks from December 31 to January 3, and some museums and department stores close for part of the holiday. Trains run on a holiday timetable. Shrines and temples, on the other hand, are at their busiest.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  For the day-by-day details of the holiday, including where to go for hatsumode and which trains run overnight on New Year's Eve, see my{" "}
                  <Link to="/blog/new-year-in-tokyo" className="text-accent hover:underline">New Year in Tokyo guide</Link>.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · January Calendar</span></div>
                <h2 id="section-03-calendar" className="scroll-mt-20">
                  What's On in January 2027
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
                      <tr><td className="scenario">Jan 1–3</td><td>Hatsumode at shrines and temples; New Year holiday closures</td></tr>
                      <tr><td className="scenario">Sat Jan 2</td><td>New Year Greeting at the Imperial Palace</td></tr>
                      <tr><td className="scenario">Wed Jan 6</td><td>Tokyo Fire Department New Year ceremony (Dezome-shiki) and free exhibition</td></tr>
                      <tr><td className="scenario">Jan 10–24</td><td>January Grand Sumo Tournament, Ryogoku Kokugikan</td></tr>
                      <tr><td className="scenario">Mon Jan 11</td><td>Coming of Age Day (public holiday)</td></tr>
                      <tr><td className="scenario">Until Feb 14</td><td>Marunouchi Illumination near Tokyo Station</td></tr>
                    </tbody>
                  </table>
                </div>

                <h3>New Year Greeting at the Imperial Palace (January 2)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On January 2, the Emperor and members of the Imperial Family appear on the balcony of the palace to greet the public. Tokyo's official tourism site, GO TOKYO, lists five appearances in 2027, at about 10:10, 11:00 and 11:50 AM and 1:30 and 2:20 PM. Visitors enter through the Main Gate (Nijubashi) from 9:30 AM, and it's free. Expect security checks and long lines. My{" "}
                  <Link to="/blog/imperial-palace-tokyo-tour-2026" className="text-accent hover:underline">Imperial Palace guide</Link>
                  {" "}has the full schedule.
                </p>

                <h3>Tokyo Fire Department New Year Ceremony (January 6)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The <strong className="text-foreground">Dezome-shiki</strong> (出初式) is the Tokyo Fire Department's New Year ceremony. Its page for 2027 gives the date as Wednesday, January 6, at venues that are new this year. The ceremony itself, at the Tokyo Waterfront Area Disaster Prevention Park in Koto Ward from 10:00 AM, is for lottery winners only, and the application period has closed. The free public exhibition at <strong className="text-foreground">Ariake Garden</strong>, also in Koto Ward, runs from 10:00 AM to 3:00 PM and needs no registration. The department lists an earthquake simulator, a VR disaster experience, a special ambulance on display and a New Year concert.
                </p>

                <h3>January Grand Sumo Tournament (January 10–24)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Tokyo's first sumo tournament of the year runs for 15 days at the Ryogoku Kokugikan. As of mid-December 2026, the Japan Sumo Association's ticket page listed regular tickets for January as sold out. Its ticket site also has a face-value resale service, where returned tickets sometimes appear. My{" "}
                  <Link to="/blog/sumo-in-tokyo" className="text-accent hover:underline">sumo in Tokyo guide</Link>
                  {" "}covers the resale service, the daily timetable and the May and September tournaments.
                </p>

                <h3>Winter lights</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Many Christmas displays end on December 25, but some keep going. GO TOKYO lists the <strong className="text-foreground">Marunouchi Illumination</strong>, the trees lit along the streets near Tokyo Station, from November 12, 2026, to February 14, 2027, from 4:00 to 11:00 PM, free to view. My{" "}
                  <Link to="/blog/tokyo-winter-illuminations" className="text-accent hover:underline">winter illuminations guide</Link>
                  {" "}lists the others that run into the new year.
                </p>

                <h3>Looking ahead to February</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If your trip runs into early February, two more seasonal events start soon after January ends. <Link to="/blog/setsubun-in-tokyo" className="text-accent hover:underline">Setsubun</Link>, the bean-throwing festival, is on February 3, 2027, and Tokyo's{" "}
                  <Link to="/blog/tokyo-plum-blossoms" className="text-accent hover:underline">plum blossom festivals</Link>
                  {" "}start in early February: Mukojima Hyakkaen's and Koishikawa Korakuen's run February 6 to 28, 2027, according to the Tokyo Metropolitan Government. My{" "}
                  <Link to="/blog/tokyo-in-february" className="text-accent hover:underline">Tokyo in February guide</Link>
                  {" "}has the rest of the month.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Planning Tips</span></div>
                <h2 id="section-04-planning" className="scroll-mt-20">
                  How I'd Plan a January Trip
                </h2>
                <h3>Use the first three days for shrines, not museums</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  January 1–3 is the best time to see hatsumode crowds at Senso-ji or Meiji Jingu, and the worst time for museums and offices. If you arrive then, plan the shrine visit and leave indoor sights for later in the week. Expect large crowds at the big shrines. If you'd rather see the New Year atmosphere without the crush, go from January 4.
                </p>
                <h3>Start early, finish early</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  With sunset before 5 PM, I put walking neighborhoods like Asakusa and Yanaka in the morning or early afternoon, when the light is good and it's a little warmer. The evening is better for the winter lights, an izakaya or a warm bowl of ramen.
                </p>
                <h3>Watch the long weekend</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  January 9–11 is a three-day weekend in 2027, and it overlaps with the opening weekend of the sumo tournament. Popular spots and day-trip trains will be busier than on the weekdays around it.
                </p>

                <InlineCTA
                  message="Visiting Tokyo in January? It's outside my cherry blossom and autumn leaves peak seasons, so the regular tour prices apply."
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
                  Sources, checked December 15–16, 2026: Japan Meteorological Agency, Tokyo climate normals for January (1991–2020); National Astronomical Observatory of Japan, sunrise and sunset for Tokyo, January 2027; Cabinet Office, national holidays for 2027; GO TOKYO, New Year Greeting 2027 and Marunouchi Illumination 2026; Tokyo Fire Department, 2027 Dezome-shiki page; Japan Sumo Association, 2027 tournament schedule and January ticket page (checked December 14–15, 2026). Office and bank closures follow Japan's statutory holidays for government offices and banks.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "imperial-palace"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Average temp", value: "5.4°C" },
                  { label: "Holidays", value: "Jan 1 & Jan 11" },
                  { label: "Sumo", value: "Jan 10–24" },
                  { label: "Sunset", value: "4:38–5:07 PM" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo in January 2027: Weather, Events and What's Open",
          datePublished: "2026-12-16",
          dateModified: "2026-12-19",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-in-january" },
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

export default TokyoInJanuary;
