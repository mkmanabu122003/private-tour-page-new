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
    q: "Is Tokyo open on New Year's Day?",
    a: "Shrines and temples are at their busiest, and trains run on a holiday timetable, but much of the city takes a break. Government offices close from December 29 to January 3 and banks from December 31 to January 3, many museums close for part of the holidays, and some department stores close on January 1 and open again on January 2 with their first sale of the year.",
  },
  {
    q: "Where should I go for hatsumode in Tokyo?",
    a: "Meiji Jingu and Senso-ji are the two big ones. Meiji Jingu stays open through the night of December 31 and draws several million visitors from December 31 to January 3, while Senso-ji starts its New Year prayers at midnight. If you prefer a calmer visit, go after January 3 or early in the morning, because hatsumode visits continue well into January.",
  },
  {
    q: "Do Tokyo trains run all night on New Year's Eve?",
    a: "Not across the board. For 2026–27, JR East runs extra overnight trains on six Tokyo-area lines, including the Yamanote Line from about 1:00 to 4:50 AM. Tokyo Metro and Toei Subway have announced no all-night service and no later last trains; both run their holiday timetable from December 30 to January 3.",
  },
  {
    q: "When is the Imperial Palace New Year greeting in 2027?",
    a: "The New Year General Public Greeting is on January 2, 2027. Entry is through the Main Gate from 9:30 AM until 2:10 PM, with security checks, and the Emperor and Empress are scheduled to appear about five times between 10:10 AM and 2:20 PM.",
  },
  {
    q: "Are Tsukiji and Toyosu markets open over New Year?",
    a: "Toyosu's fish market is open through December 30, closed from December 31 to January 4, and reopens on January 5, 2027. In the Tsukiji Outer Market, each shop sets its own days, so check the market's official calendar before you go.",
  },
];

const NewYearInTokyo = () => {
  return (
    <Layout>
      <SEO
        title="New Year in Tokyo 2027: Hatsumode & What's Open"
        description="Spending New Year 2026–27 in Tokyo? A licensed guide on hatsumode at Meiji Jingu and Senso-ji, the Jan 2 palace greeting, trains, and what's closed."
        canonicalPath="/blog/new-year-in-tokyo"
        hreflang={[
          { lang: "en", path: "/blog/new-year-in-tokyo" },
          { lang: "es", path: "/es/blog/ano-nuevo-en-tokio" },
          { lang: "x-default", path: "/blog/new-year-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "New Year in Tokyo 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/tours/asakusa-kaminarimon-gate.webp"
          imageAlt="Kaminarimon Gate with its giant red lantern at the entrance to Senso-ji Temple in Asakusa"
          eyebrow="Seasonal · New Year"
          title="New Year in Tokyo 2027: Hatsumode, Trains and What's Open"
          subtitle="How to plan Tokyo between December 28 and January 4 — the first shrine visit of the year, New Year's Eve night, the January 2 palace greeting, and the closures that catch visitors out."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Day by Day", href: "#section-01-day-by-day" },
                { num: "02", label: "Hatsumode", href: "#section-02-hatsumode" },
                { num: "03", label: "New Year's Eve Night", href: "#section-03-new-years-eve" },
                { num: "04", label: "Jan 2 Palace Greeting", href: "#section-04-palace-greeting" },
                { num: "05", label: "Open or Closed?", href: "#section-05-open-or-closed" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Tokyo doesn't shut down at New Year, but it changes shape: shrines and temples fill up, while offices, banks, many museums and some shops take a break.</h2>
                  <p>
                    <span className="hl-gold">Plan your sightseeing for December 28–30 and from January 4, and keep December 31 to January 3 for hatsumode, the January 2 palace greeting and New Year food.</span>
                  </p>
                  <p>
                    The dates below are for the 2026–27 holidays and come from the official sites. Where a place hasn't published its 2027 details yet, I say so.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  New Year (shōgatsu) is Japan's biggest family holiday. Many people leave Tokyo to visit their hometowns, the business districts go quiet, and the city's shrines and temples become the busiest places in the country. For a visitor, that's a rare chance to see a tradition that most of Japan takes part in, as long as you know which days things close.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  This guide walks through the holidays day by day, then covers where to go for hatsumode (the first shrine or temple visit of the year), what happens on New Year's Eve night, and what is open or closed.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Day by Day</span></div>
                <h2 id="section-01-day-by-day" className="scroll-mt-20">
                  Tokyo's New Year, Day by Day (2026–27)
                </h2>
                <div className="overflow-x-auto mb-8">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>What's happening</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Mon Dec 28</td><td>Imperial Palace East Gardens close until January 4. Tokyo National Museum is closed from December 26 to 31</td></tr>
                      <tr><td className="scenario">Tue Dec 29</td><td>Government offices close until January 3</td></tr>
                      <tr><td className="scenario">Wed Dec 30</td><td>Tokyo Metro, Toei Subway and JR switch to holiday timetables until January 3. Last open day of Toyosu's fish market this year</td></tr>
                      <tr><td className="scenario">Thu Dec 31</td><td>New Year's Eve: banks close until January 3, toshikoshi soba, temple bells at midnight, Meiji Jingu open through the night</td></tr>
                      <tr><td className="scenario">Fri Jan 1<span className="tag">Holiday</span></td><td>Hatsumode crowds; sunrise 6:50 AM. Tokyo National Museum reopens (12:00–8:00 PM)</td></tr>
                      <tr><td className="scenario">Sat Jan 2</td><td className="bar-cell win">Imperial Palace New Year Greeting; first sales at department stores</td></tr>
                      <tr><td className="scenario">Sun Jan 3</td><td>Last day of the holiday timetables; hatsumode crowds continue</td></tr>
                      <tr><td className="scenario">Mon Jan 4</td><td>Banks reopen; East Gardens and Toyosu's fish market still closed. It's a Monday, when many museums close, so check before you go</td></tr>
                      <tr><td className="scenario">Tue Jan 5</td><td>Toyosu's fish market reopens</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Sources: Imperial Household Agency, Tokyo National Museum, Tokyo Metro, Toei, JR East, Tokyo Metropolitan Central Wholesale Market and the National Astronomical Observatory of Japan, all checked in early December 2026.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Hatsumode</span></div>
                <h2 id="section-02-hatsumode" className="scroll-mt-20">
                  Hatsumode: Your First Shrine Visit of the Year
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Hatsumode</strong> is the first visit of the year to a shrine or temple, to pray for good luck in the months ahead. People buy a new <strong className="text-foreground">omamori</strong> (a small charm you carry with you) or an <strong className="text-foreground">ofuda</strong> (a talisman kept at home), draw an <strong className="text-foreground">omikuji</strong> fortune slip, and return last year's charms. There's no single "right" day: the first three days are the busiest, but visits continue well into January.
                </p>

                <h3>Meiji Jingu (明治神宮) — the biggest crowds</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Meiji Jingu, in the forest between Harajuku and Yoyogi, is the classic Tokyo hatsumode. Tokyo's official travel site, GO TOKYO, says several million people visit between December 31 and January 3, and that the shrine is open through the night on December 31, 2026.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Hours:</strong> It opens at 6:40 AM on December 31 and stays open all night. It closes at 6:30 PM on January 1, 2027, at 6:00 PM on January 2 and 3, and at 5:30 PM on January 4. The shrine says these times may change</li>
                  <li><strong>Busiest times:</strong> Around 10 PM on December 31 to 3 AM on January 1, and from 10 AM onward on January 1–3</li>
                  <li><strong>Gates:</strong> Harajuku (1 minute from JR Harajuku and Meiji-jingumae stations), Yoyogi (5 minutes from Yoyogi and Kita-sando) and Sangubashi (5 minutes from Odakyu Sangubashi Station)</li>
                  <li><strong>Omikuji:</strong> Meiji Jingu's fortune slips cost ¥100. Instead of "good luck" or "bad luck", each one carries a waka poem by Emperor Meiji or Empress Shoken, with an English translation</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  On normal days the shrine is open from sunrise to sunset (6:40 AM to 4:20 PM in January), so if you'd rather not queue, a visit from January 4 onward is far calmer. Pair it with a walk around{" "}
                  <Link to="/blog/shibuya-harajuku-guide" className="text-accent hover:underline">Harajuku and Shibuya</Link>. My{" "}
                  <Link to="/blog/meiji-jingu-shrine-guide" className="text-accent hover:underline">Meiji Jingu shrine guide</Link>
                  {" "}has the gate times for every month and what to see on a normal day.
                </p>

                <h3>Senso-ji (浅草寺) — the temple bell and Asakusa's New Year</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  At Senso-ji, Tokyo's oldest temple, New Year starts with <strong className="text-foreground">joya no kane</strong>: at midnight the bell at the Benten-yama bell tower rings in the New Year, and members of the Hyakuhachi-kai, a group that rings it each year, then strike it 108 times, which takes about 40 minutes. The grounds fill with people from the evening. At 0:00 on January 1, the New Year prayer begins in the main hall, and from January 1 to 7 prayers are held through the day.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Main hall:</strong> Normally 6:30 AM to 5:00 PM from October to March</li>
                  <li><strong>Getting there:</strong> Asakusa Station (Ginza, Toei Asakusa and Tobu lines)</li>
                  <li><strong>Background:</strong> My{" "}
                    <Link to="/blog/senso-ji-most-visited-temple" className="text-accent hover:underline">Senso-ji guide</Link>
                    {" "}and{" "}
                    <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa neighborhood guide</Link>
                    {" "}cover the temple's history and the streets around it</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Shrines and temples have slightly different customs, from how you bow to how you wash your hands. My{" "}
                  <Link to="/blog/japan-temple-shrine-etiquette" className="text-accent hover:underline">temple and shrine etiquette guide</Link>
                  {" "}takes two minutes to read and will make your first visit much easier.
                </p>

                <InlineCTA
                  message="Want to visit Senso-ji and Asakusa with a licensed guide who can explain the New Year customs?"
                  linkText="Ask about dates →"
                  href={getTourContactHref("en", "asakusa")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · New Year's Eve Night</span></div>
                <h2 id="section-03-new-years-eve" className="scroll-mt-20">
                  New Year's Eve Night: Trains, Shibuya and the First Sunrise
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Japanese New Year's Eve is quieter than in many countries. Many families eat <strong className="text-foreground">toshikoshi soba</strong> (buckwheat noodles for a long life and a clean break from the old year) at home, and some head out to a shrine or temple around midnight. If you plan to stay out late, check how you'll get back.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>JR East:</strong> Runs extra trains after the last regular service on six Tokyo-area lines. The Yamanote Line runs from about 1:00 to 4:50 AM, every 10 to 30 minutes</li>
                  <li><strong>Tokyo Metro and Toei Subway:</strong> No all-night service and no later last trains for 2026–27. Both run their weekend and holiday timetable from December 30 to January 3</li>
                  <li><strong>Exact times:</strong> JR East says the New Year's Eve overnight trains appear in its app's route search and digital timetable from December 7</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong>Shibuya Crossing:</strong> The official New Year's countdown event at Shibuya Station has been cancelled every year since 2022–23 (most recently for 2025–26), and Shibuya City had not announced plans for 2026–27 as of early December. Drinking on the street around Shibuya Station is banned every night from 6 PM to 5 AM, all year round, so don't plan a street party there.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong>The first sunrise (hatsuhinode):</strong> Watching the year's first sunrise is a New Year custom of its own. In Tokyo, the sun rises at 6:50 AM on January 1, 2027, according to the National Astronomical Observatory of Japan. JR East also runs special early-morning trains from Tokyo to sunrise spots, such as a train to Kawaguchiko leaving Shinjuku at 4:13 AM.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · The January 2 Palace Greeting</span></div>
                <h2 id="section-04-palace-greeting" className="scroll-mt-20">
                  January 2: The Imperial Palace New Year Greeting
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  On January 2, the inner grounds of the Imperial Palace open for the <strong className="text-foreground">New Year General Public Greeting</strong> (新年一般参賀), when the Emperor and Empress appear on the balcony of the Chowa-den hall to greet the public (the agency will announce later which other members of the Imperial family join them). The Imperial Household Agency has confirmed it for January 2, 2027:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Entry:</strong> Through the Main Gate (Seimon, by Nijubashi Bridge) from 9:30 AM; the gate closes at 2:10 PM</li>
                  <li><strong>Appearances:</strong> About five times — around 10:10 AM, 11:00 AM, 11:50 AM, 1:30 PM and 2:20 PM. The agency asks visitors to leave after the appearance they've seen so others can enter</li>
                  <li><strong>Security:</strong> Bag checks at the entrance, which end around 2:00 PM. Put large luggage in a coin locker; tripods and selfie sticks can't be used, drones aren't allowed, and you're asked not to bring knives or scissors</li>
                  <li><strong>Weather:</strong> The greeting can be cancelled for snow or bad weather</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The Imperial Palace East Gardens, by contrast, are closed from December 28 to January 4. For the rest of the year, my{" "}
                  <Link to="/blog/imperial-palace-tokyo-tour-2026" className="text-accent hover:underline">Imperial Palace guide</Link>
                  {" "}covers what you can see and when.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Open or Closed?</span></div>
                <h2 id="section-05-open-or-closed" className="scroll-mt-20">
                  What's Open and What's Closed
                </h2>

                <h3>Markets</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Toyosu's fish market is open until December 30, closed from December 31 to January 4, and reopens on January 5, 2027. In the{" "}
                  <Link to="/blog/tsukiji-market-guide" className="text-accent hover:underline">Tsukiji Outer Market</Link>
                  , each shop sets its own holidays, so check the market's official calendar for the exact days before you go.
                </p>

                <h3>Museums</h3>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Tokyo National Museum:</strong> Closed December 26–31, 2026; open January 1, 2027 from 12:00 to 8:00 PM</li>
                  <li><strong>Edo-Tokyo Museum:</strong> Closed December 25, 2026 to January 1, 2027. On January 2 and 3 the permanent galleries are free (the special exhibition still charges)</li>
                  <li><strong>Other museums:</strong> Many take several days off around New Year, so check each one's holiday notice</li>
                </ul>

                <h3>Shopping and New Year sales</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Some department stores close early on December 31, stay closed on January 1, and open on January 2 with their first sale of the year, when many shops sell <strong className="text-foreground">fukubukuro</strong> (lucky bags with mystery contents at a set price). For example, Nihombashi Mitsukoshi is open 10 AM to 5 PM on December 31, closed on January 1, and opens at 10 AM on January 2 for its first sale.
                </p>

                <h3>Banks, offices and money</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Government offices close from December 29 to January 3, and banks from December 31 to January 3, reopening on Monday, January 4. Bring enough cash for the holidays, especially for shrine charms and small food stalls.
                </p>

                <h3>New Year food</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  At home, Japanese families eat <strong className="text-foreground">osechi</strong>, a set of dishes packed in stacked boxes and eaten over the first three days of the year, where each item carries a wish (black beans for good health, for example). Smaller, family-run restaurants may close for a few days, so if a meal matters to you, check opening days and book ahead.
                </p>

                <InlineCTA
                  message="Spending New Year in Tokyo and want a day planned around what's actually open?"
                  linkText="Ask about a custom day →"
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
                  <RelatedTourCards tourIds={["asakusa", "imperial-palace", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Hatsumode peak", value: "Dec 31 – Jan 3" },
                  { label: "Palace greeting", value: "Jan 2, 9:30 AM–2:10 PM" },
                  { label: "Banks closed", value: "Dec 31 – Jan 3" },
                  { label: "First sunrise", value: "6:50 AM, Jan 1" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "New Year in Tokyo 2027: Hatsumode, Trains and What's Open",
          datePublished: "2026-12-04",
          dateModified: "2026-12-27",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/new-year-in-tokyo" },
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

export default NewYearInTokyo;
