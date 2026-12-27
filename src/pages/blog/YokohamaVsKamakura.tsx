import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { siteDisplayPrice } from "@/data/tourPrices";

// Fares, hours and closures from official pages, checked December 28, 2026
// (see the sources note at the end of the article).
const faqs = [
  {
    q: "Is Yokohama or Kamakura better for a day trip from Tokyo?",
    a: "Kamakura is better if you want temples, shrines and the Great Buddha, and it's the one I'd pick for a first trip to Japan. Yokohama is better if you want food, a harbor and city lights, if it's raining, or if you only have an afternoon and evening. It's also the shorter train ride: about 25 to 30 minutes from Tokyo Station, against just under an hour to Kamakura.",
  },
  {
    q: "Can I visit Yokohama and Kamakura on the same day?",
    a: "Yes. Both are on the JR Yokosuka Line, about 25 minutes and ¥440 apart. Go to Kamakura first, because the Great Buddha and Hasedera close at around 5:00 PM, and finish with Yokohama's waterfront and dinner in Chinatown.",
  },
  {
    q: "How much does each day trip cost?",
    a: "From Tokyo Station, a classic Kamakura day comes to about ¥3,200 per person before lunch: ¥2,080 for the JR return, ¥400 for the Enoden, ¥300 for the Great Buddha and ¥400 for Hasedera. Yokohama comes to about ¥1,520 for the return trains to Chinatown, and the waterfront and Chinatown are free to walk around.",
  },
  {
    q: "Is Yokohama's Landmark Tower observation deck open?",
    a: "No. The Sky Garden on the 69th floor closed on December 31, 2025 for major renovation work, and Yokohama's official visitors' guide says it's due to reopen in 2028 or later. Yokohama Marine Tower, a 5-minute walk from Chinatown, is the alternative for a view from above.",
  },
  {
    q: "Which is better on a rainy day, Yokohama or Kamakura?",
    a: "Yokohama. The Red Brick Warehouse, the Cup Noodles Museum and Chinatown's restaurants are all indoors and close to stations. Kamakura's main sights are outdoors, and you walk between them. Check the day of the week first, because the Cup Noodles Museum closes on Tuesdays.",
  },
];

const YokohamaVsKamakura = () => {
  return (
    <Layout>
      <SEO
        title="Yokohama vs Kamakura 2027: Which Day Trip from Tokyo?"
        description="Yokohama vs Kamakura from Tokyo: 2027 train fares, opening hours and costs side by side, plus how to do both in one day, from a licensed Tokyo guide."
        canonicalPath="/blog/yokohama-vs-kamakura-day-trip"
        hreflang={[
          { lang: "en", path: "/blog/yokohama-vs-kamakura-day-trip" },
          { lang: "x-default", path: "/blog/yokohama-vs-kamakura-day-trip" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Yokohama vs Kamakura" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/yokohama-minatomirai-hero.webp"
          imageAlt="Yokohama's Minato Mirai skyline at dusk, with Landmark Tower and the Ferris wheel lit up"
          eyebrow="Decision Helper · Day Trips"
          title="Yokohama vs Kamakura: Which Day Trip from Tokyo in 2027?"
          subtitle="One is a harbor city that comes alive in the evening. The other is an old samurai capital that shuts at five. They're 25 minutes apart, so the order matters as much as the choice."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "At a Glance", href: "#section-01-glance" },
                { num: "02", label: "Kamakura", href: "#section-02-kamakura" },
                { num: "03", label: "Yokohama", href: "#section-03-yokohama" },
                { num: "04", label: "Trains & Costs", href: "#section-04-costs" },
                { num: "05", label: "Both in One Day", href: "#section-05-both" },
                { num: "06", label: "Which to Pick", href: "#section-06-choose" },
                { num: "07", label: "FAQ", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Pick Kamakura for temples and the Great Buddha. Pick Yokohama for food, the harbor and the evening.</h2>
                  <p>
                    <span className="hl-gold">If this is your first trip to Japan and you have a full day, go to Kamakura. If you have an afternoon, or it's raining, go to Yokohama.</span>
                  </p>
                  <p>
                    You can also do both in one day. Start in Kamakura, because its temples close at around 5:00 PM and Yokohama doesn't.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Yokohama and Kamakura sit on the same train line south of Tokyo, and that's about all they have in common. <strong className="text-foreground">Kamakura was the seat of Japan's first samurai government</strong>, from the late 12th century to 1333. <strong className="text-foreground">Yokohama opened to foreign trade in 1859</strong> and grew into the country's second-largest city.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  I've checked the fares, hours and closures below against official and timetable sources in December 2026. Some older guides still send you up Yokohama's Landmark Tower, and its observation deck is now closed.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · At a Glance</span></div>
                <h2 id="section-01-glance" className="scroll-mt-20">
                  Yokohama vs Kamakura at a Glance
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Yokohama</th>
                        <th>Kamakura</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Best for</td><td>Food, harbor walks, night views</td><td>Temples, shrines, the Great Buddha</td></tr>
                      <tr><td className="scenario">From Tokyo Station</td><td>25–30 min, ¥530</td><td>About 56 min direct, ¥1,040</td></tr>
                      <tr><td className="scenario">Time to allow</td><td>Half a day, or an evening</td><td>A full day, or a brisk half</td></tr>
                      <tr><td className="scenario">Main sights close</td><td>Shops around 7–8 PM, restaurants later</td><td>Temples at 5:00–5:30 PM</td></tr>
                      <tr><td className="scenario">Rainy day</td><td>Plenty to do indoors</td><td>Mostly outdoors</td></tr>
                      <tr><td className="scenario">Walking</td><td>Flat and paved</td><td>Longer, with temple steps</td></tr>
                      <tr><td className="scenario">Watch out for</td><td>Cup Noodles Museum closed Tuesdays</td><td>Crowds on weekends and in June</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The visiting times are my suggestions. The hours are official, and the fares are the adult ticket prices.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Kamakura</span></div>
                <h2 id="section-02-kamakura" className="scroll-mt-20">
                  Kamakura: The Samurai Capital
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Kamakura is small, green and full of temples. Three sights make up the classic day, and a short ride on the Enoden, the local tram-like railway, links them.
                </p>
                <figure className="my-6">
                  <img
                    src="/images/blog/kamakura-buddha-comparison.webp"
                    alt="The bronze Great Buddha of Kamakura under a clear blue sky"
                    className="w-full h-[420px] object-cover object-[center_35%] rounded-lg shadow-md"
                    loading="lazy"
                    width={800}
                    height={1067}
                  />
                  <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                    The Great Buddha at Kotoku-in once sat inside a large hall. It has been in the open air since the hall was destroyed.
                  </figcaption>
                </figure>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Great Buddha (Kotoku-in):</strong> a bronze statue and National Treasure, begun around 1252. Open from 8:00 AM to 5:00 PM from October to March and to 5:30 PM from April to September, with last entry 15 minutes before closing. ¥300, plus ¥50 to step inside the statue, which closes earlier, at 4:30 PM.</li>
                  <li><strong>Hasedera:</strong> a hillside temple known for its hydrangeas in June. Open from 8:00 AM, with last entry at 4:30 PM, or 5:00 PM from April to June. ¥400.</li>
                  <li><strong>Tsurugaoka Hachimangu:</strong> the city's main shrine, moved to this spot by Minamoto no Yoritomo, the founder of the samurai government. It's about a 10-minute walk from Kamakura Station, and the grounds are free.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Those closing times decide how your day works. If you leave Tokyo at noon, you'll be choosing between sights by 3:00 PM. My <Link to="/blog/kamakura-day-trip-from-tokyo" className="text-accent hover:underline">Kamakura day trip guide</Link> covers the quieter temples and where to eat, and I compare going alone with hiring a guide in <Link to="/blog/kamakura-day-trip-guide-vs-solo" className="text-accent hover:underline">Kamakura: guide vs solo</Link>.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Yokohama</span></div>
                <h2 id="section-03-yokohama" className="scroll-mt-20">
                  Yokohama: The Harbor City
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Yokohama is a big modern city, but the part visitors come for is compact: the Minato Mirai waterfront, the old port and Chinatown sit in a line along the bay.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Yokohama Chinatown:</strong> more than 600 shops and restaurants, according to the official visitors' guide. Come hungry.</li>
                  <li><strong>Red Brick Warehouse:</strong> two customs warehouses finished in 1911 and 1913, now shops, cafes and event space. Building 1 is open from 10:00 AM to 7:00 PM and Building 2 from 11:00 AM to 8:00 PM.</li>
                  <li><strong>Cup Noodles Museum:</strong> ¥500 for adults, free for high school students and younger. Designing your own cup costs another ¥500 and needs a numbered ticket. Open from 10:00 AM to 6:00 PM (last entry 5:00 PM), closed on Tuesdays (or on Wednesday when Tuesday is a public holiday) and over New Year.</li>
                  <li><strong>Yokohama Air Cabin:</strong> a 5-minute gondola ride from Sakuragicho Station to the waterfront. ¥1,000 one way or ¥1,800 return.</li>
                  <li><strong>Sankeien Garden:</strong> a landscape garden with historic buildings moved here from other parts of Japan, including a three-story pagoda from Kyoto. ¥900, open from 9:00 AM to 5:00 PM, closed December 26 to 31. It's about 40 minutes by bus from Yokohama Station, so it needs its own half day.</li>
                </ul>
                <h3>The Landmark Tower deck is closed until at least 2028</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The Sky Garden observation deck closed on December 31, 2025 for major renovation work, and the official visitors' guide gives 2028 or later for its return. For a view from above, use Yokohama Marine Tower, a 5-minute walk from Chinatown.
                </p>
                <h3>Stay for the evening</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <span className="hl-gold">Yokohama is one of the few day trips from Tokyo that gets better after dark.</span> The towers and the Ferris wheel light up, and the return train takes half an hour. In winter, Chinatown also hangs its Lunar New Year lanterns, lit from 4:00 PM to 11:00 PM. This season they went up on November 1, 2026 and stay until at least February 20, 2027. For the port's history and a full-day route, see my <Link to="/blog/yokohama-day-trip-from-tokyo" className="text-accent hover:underline">Yokohama day trip guide</Link>.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Trains & Costs</span></div>
                <h2 id="section-04-costs" className="scroll-mt-20">
                  Trains and Costs Compared
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  JR East raised its fares in March 2026, so older guides quote less than you'll pay. These are the current one-way adult ticket prices; an IC card such as Suica is usually a few yen cheaper.
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Route</th>
                        <th>Time</th>
                        <th>One way</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Tokyo Station → Yokohama (JR)</td><td>25–30 min</td><td>¥530</td></tr>
                      <tr><td className="scenario">Shibuya → Yokohama (Tokyu Toyoko Line)</td><td>About 30 min</td><td>¥310</td></tr>
                      <tr><td className="scenario">Shibuya → Motomachi-Chukagai, for Chinatown (direct)</td><td>About 40 min</td><td>¥540</td></tr>
                      <tr><td className="scenario">Tokyo Station → Kamakura (JR Yokosuka Line)</td><td>About 56 min</td><td>¥1,040</td></tr>
                      <tr><td className="scenario">Yokohama → Kamakura (JR)</td><td>About 25 min</td><td>¥440</td></tr>
                      <tr><td className="scenario">Kamakura → Hase, for the Great Buddha (Enoden)</td><td>About 5 min</td><td>¥200</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Here's what a simple day costs per person from Tokyo Station, before food:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Yokohama</th>
                        <th>Kamakura</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">JR return</td><td>¥1,060</td><td>¥2,080</td></tr>
                      <tr><td className="scenario">Local trains</td><td>¥460 (Minatomirai Line, to Chinatown and back)</td><td>¥400 (Enoden, to Hase and back)</td></tr>
                      <tr><td className="scenario">Sights</td><td>Free, or ¥500 with the Cup Noodles Museum</td><td>¥700 (Great Buddha and Hasedera)</td></tr>
                      <tr><td className="scenario">Total</td><td>¥1,520–2,020</td><td>¥3,180</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Both are cheap days out by Tokyo standards, so I wouldn't let the difference decide it. If you're staying in Shibuya or Shinjuku, though, the direct trains from Shibuya to Chinatown make Yokohama the easier evening.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Both in One Day</span></div>
                <h2 id="section-05-both" className="scroll-mt-20">
                  How to Do Both in One Day
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  It works if you accept a taste of each. <strong className="text-foreground">Kamakura in the morning, Yokohama from late afternoon</strong> is the order I'd choose, since it puts the places that close early first. The other way round also works if you reach Kamakura by 1:00 PM and go straight to Hase.
                </p>
                <ul className="space-y-3 mb-6">
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">8:00 AM:</strong> JR Yokosuka Line from Tokyo Station</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">9:00 AM:</strong> walk up to Tsurugaoka Hachimangu</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">10:30 AM:</strong> Enoden to Hase for the Great Buddha and Hasedera</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">1:00 PM:</strong> lunch in Hase or back near Kamakura Station</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">2:30 PM:</strong> JR to Yokohama, then the Minatomirai Line to the waterfront</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">3:30 PM:</strong> Red Brick Warehouse and the harbor walk, into sunset</li>
                  <li className="text-muted-foreground leading-relaxed"><strong className="text-foreground">6:00 PM:</strong> dinner in Chinatown, then a direct train from Motomachi-Chukagai to Shibuya</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The trains for this route come to about ¥2,650 per person, going out from Tokyo Station and back to Shibuya. If you'd rather not rush, give each place its own day and spend the spare hours in Enoshima, which is further along the Enoden. My <Link to="/blog/enoshima-day-trip-from-tokyo" className="text-accent hover:underline">Enoshima guide</Link> shows how it fits with Kamakura.
                </p>

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Section 06 · Which to Pick</span></div>
                <h2 id="section-06-choose" className="scroll-mt-20">
                  Which One Should You Pick?
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">Old Japan</p>
                    <h3>Choose Kamakura if…</h3>
                    <ul>
                      <li>It's your first trip and you aren't going to Kyoto or Nara.</li>
                      <li>You can leave Tokyo by 9:00 AM.</li>
                      <li>You like walking, gardens and samurai history.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Harbor city</p>
                    <h3>Choose Yokohama if…</h3>
                    <ul>
                      <li>You've already seen plenty of temples.</li>
                      <li>You only have an afternoon and evening, or it's raining.</li>
                      <li>You're traveling with children or want an easy, flat walk.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A guide adds more in Kamakura, where the story of the shoguns isn't obvious from the buildings alone. My <Link to="/tours/kamakura-day-trip" className="text-accent hover:underline">private Kamakura day trip</Link> is {siteDisplayPrice("kamakura-day-trip", "en")} per group. Yokohama, or both cities in one day, is a custom tour that I quote for your group. If you're weighing up places further out, see <Link to="/blog/kamakura-vs-hakone-vs-nikko-day-trip" className="text-accent hover:underline">Kamakura vs Hakone vs Nikko</Link>.
                </p>

                <InlineCTA
                  message="Thinking about Kamakura, or both in one day? Tell me your date and I'll suggest a route."
                  linkText="Ask about a Kamakura tour →"
                  href={getTourContactHref("en", "kamakura-day-trip")}
                />

                {/* Section 07 */}
                <div className="section-eyebrow"><span>Section 07 · FAQ</span></div>
                <h2 id="section-07-faq" className="scroll-mt-20">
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
                  Sources, checked December 28, 2026: JR East (fares from March 14, 2026) and Ekitan (fares and times for each route); Kotoku-in and Hasedera (hours and admission); Kamakura City Tourist Association (Great Buddha, Tsurugaoka Hachimangu); Yokohama Official Visitors' Guide (Chinatown, Red Brick Warehouse hours, Sky Garden closure, Sankeien access, lantern dates); Yokohama Red Brick Warehouse (history); Cup Noodles Museum Yokohama; Yokohama Air Cabin; Sankeien Garden. Hours and prices can change, so check the official page before you go.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["kamakura-day-trip", "custom", "hakone-day-trip"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "To Yokohama", value: "25–30 min · ¥530" },
                  { label: "To Kamakura", value: "56 min · ¥1,040" },
                  { label: "Between them", value: "25 min · ¥440" },
                  { label: "Do first", value: "Kamakura" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Yokohama vs Kamakura: Which Day Trip from Tokyo in 2027?",
          datePublished: "2026-12-28",
          dateModified: "2026-12-28",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/yokohama-vs-kamakura-day-trip" },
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

export default YokohamaVsKamakura;
