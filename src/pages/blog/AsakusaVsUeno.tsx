import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { siteDisplayPrice } from "@/data/tourPrices";
import uenoToshogu from "@/assets/tour-ueno.webp";

const faqs = [
  {
    q: "Which is better, Asakusa or Ueno?",
    a: "Asakusa is better for a first look at old Tokyo: Senso-ji, the Nakamise shopping street and the riverside are all within a short walk. Ueno is better for museums, a park and a market street, and it suits a rainy day or a trip with children. They're three stops apart on the Ginza Line, so many visitors do both in one day.",
  },
  {
    q: "How do I get from Asakusa to Ueno?",
    a: "Take the Tokyo Metro Ginza Line. It's three stops (Tawaramachi, Inaricho, Ueno), about 5 minutes with no transfer. The adult fare is ¥180 with a paper ticket or ¥178 with an IC card.",
  },
  {
    q: "Can I see Asakusa and Ueno in one day?",
    a: "Yes. Start at Senso-ji in the morning, take the Ginza Line to Ueno around midday, and spend the afternoon on one museum or the zoo, Ueno Toshogu Shrine and the Ameyoko market street. Pick any day except Monday, when Ueno's main museums and the zoo are normally closed.",
  },
  {
    q: "Are there still pandas at Ueno Zoo?",
    a: "No. The twins Xiao Xiao and Lei Lei left for China in January 2026, and the zoo's official Panda Forest page says it doesn't keep giant pandas at the moment. The zoo is still open, with red pandas, gorillas, elephants and more. Adults pay ¥600 and children up to 6th grade enter free.",
  },
  {
    q: "Is Ueno or Asakusa better on a Monday?",
    a: "Asakusa. Senso-ji's main hall opens every day. In Ueno, the Tokyo National Museum, the National Museum of Western Art, the National Museum of Nature and Science and the zoo are normally closed on Mondays. When a Monday is a public holiday, they open that day and close the next day instead.",
  },
];

const AsakusaVsUeno = () => {
  return (
    <Layout>
      <SEO
        title="Asakusa vs Ueno 2027: Which to Visit First, or Both?"
        description="Asakusa vs Ueno: what each area does best, official hours and prices, the 5-minute train between them and a one-day plan from a licensed Tokyo guide."
        canonicalPath="/blog/asakusa-vs-ueno"
        hreflang={[
          { lang: "en", path: "/blog/asakusa-vs-ueno" },
          { lang: "x-default", path: "/blog/asakusa-vs-ueno" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Asakusa vs Ueno" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/asakusa-sensoji-pagoda.webp"
          imageAlt="Senso-ji Temple and its five-story pagoda in Asakusa, Tokyo"
          eyebrow="Decision Helper · East Tokyo"
          title="Asakusa vs Ueno: Which to Visit First in 2027"
          subtitle="One has Tokyo's most famous temple, the other has its biggest cluster of museums. They're 5 minutes apart by subway. Here's how to choose, and how to do both in a day."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "At a Glance", href: "#section-01-glance" },
                { num: "02", label: "Asakusa", href: "#section-02-asakusa" },
                { num: "03", label: "Ueno", href: "#section-03-ueno" },
                { num: "04", label: "Getting Between Them", href: "#section-04-access" },
                { num: "05", label: "Both in One Day", href: "#section-05-one-day" },
                { num: "06", label: "Which to Pick", href: "#section-06-choose" },
                { num: "07", label: "FAQ", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Go to Asakusa first for the temple and old-Tokyo streets. Go to Ueno for museums, the park and the zoo.</h2>
                  <p>
                    <span className="hl-gold">You don't have to choose: the Ginza Line links them in about 5 minutes for ¥180. Do Asakusa in the morning and Ueno in the afternoon, on any day except Monday.</span>
                  </p>
                  <p>
                    Hours and prices below are from each place's official website, checked on December 26, 2026.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Asakusa and Ueno sit next to each other on the east side of Tokyo, and both belong to <Link to="/blog/old-tokyo-shitamachi" className="text-accent hover:underline">Shitamachi, the old merchant city</Link>. On a map they look interchangeable. On the ground they're quite different days out: <strong className="text-foreground">Asakusa is a temple town you walk through, and Ueno is a park full of places you go into.</strong>
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  One more thing has changed if you're working from an older guidebook: Ueno Zoo no longer has giant pandas.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · At a Glance</span></div>
                <h2 id="section-01-glance" className="scroll-mt-20">
                  Asakusa vs Ueno at a Glance
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th></th>
                        <th>Asakusa</th>
                        <th>Ueno</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Best for</td><td>Temple, traditional streets, snacks</td><td>Museums, park, zoo, market</td></tr>
                      <tr><td className="scenario">Main sight</td><td>Senso-ji (free)</td><td>Tokyo National Museum (¥1,000)</td></tr>
                      <tr><td className="scenario">Time to allow</td><td>2 to 3 hours</td><td>Half a day with one museum</td></tr>
                      <tr><td className="scenario">Early morning</td><td>Main hall opens at 6:00 or 6:30 AM</td><td>Most museums open at 9:00 or 9:30 AM</td></tr>
                      <tr><td className="scenario">Mondays</td><td>Temple open as usual</td><td>Main museums and zoo normally closed</td></tr>
                      <tr><td className="scenario">Rainy day</td><td>Mostly outdoors</td><td>Plenty to do indoors</td></tr>
                      <tr><td className="scenario">After dark</td><td>Temple lit up until about 11 PM</td><td>Ameyoko; Tokyo National Museum to 8 PM on Fri and Sat</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The visiting times are my suggestions. The hours and prices are official.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Asakusa</span></div>
                <h2 id="section-02-asakusa" className="scroll-mt-20">
                  Asakusa: Senso-ji and the Old Streets Around It
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Asakusa is built around <strong className="text-foreground">Senso-ji</strong>, Tokyo's oldest temple. You enter through Kaminarimon Gate, walk up Nakamise, a 250-meter approach with about 90 stalls, and arrive at the main hall and the five-story pagoda.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Main hall:</strong> 6:00 AM to 5:00 PM, opening at 6:30 AM from October to March. Entry is free.</li>
                  <li><strong>Evening lights:</strong> the main hall, pagoda, Hozomon Gate and Kaminarimon Gate are lit every day from sunset until about 11:00 PM.</li>
                  <li><strong>Nakamise:</strong> hours vary by shop, so the street is quiet if you come right when the temple opens.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <span className="hl-gold">The temple is at its calmest early in the morning, before the shops open and the tour groups arrive.</span> If you'd rather shop and snack, come later and accept the crowds. My <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa guide</Link> covers the backstreets, food and etiquette in detail.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Asakusa also puts you next to the Sumida River and one short train ride from Tokyo Skytree. If a tower is on your list, see <Link to="/blog/tokyo-skytree-vs-tokyo-tower" className="text-accent hover:underline">Skytree vs Tokyo Tower</Link>.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Ueno</span></div>
                <h2 id="section-03-ueno" className="scroll-mt-20">
                  Ueno: Museums, the Park, the Zoo and Ameyoko
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Ueno's big sights are gathered in and around Ueno Park, right outside the station. You won't manage them all, so pick one museum and add the shrine or the market.
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Place</th>
                        <th>Adult ticket</th>
                        <th>Hours</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Tokyo National Museum</td><td>¥1,000</td><td>9:30 AM to 5:00 PM; to 8:00 PM on Fri and Sat</td></tr>
                      <tr><td className="scenario">National Museum of Western Art</td><td>¥500</td><td>9:30 AM to 5:30 PM; to 8:00 PM on Fri and Sat. Permanent collection closed January 12 to March 19, 2027 (planned)</td></tr>
                      <tr><td className="scenario">National Museum of Nature and Science</td><td>¥630</td><td>9:00 AM to 5:00 PM</td></tr>
                      <tr><td className="scenario">Ueno Zoo</td><td>¥600</td><td>9:30 AM to 5:00 PM</td></tr>
                      <tr><td className="scenario">Ueno Toshogu, inner area</td><td>¥700</td><td>9:30 AM to 4:00 PM (Oct to Feb) or 5:00 PM (Mar to Sep)</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Museum prices are for the permanent collections; special exhibitions cost extra. Last entry is 30 minutes before closing at the three museums and one hour before at the zoo. All four are normally closed on Mondays, or on the next day when Monday is a public holiday, and they also close for several days around New Year.
                </p>
                <h3>Which museum?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Tokyo National Museum</strong> is the one to choose for samurai swords and armor, Buddhist sculpture, kimono and ceramics. <strong className="text-foreground">Nature and Science</strong> is the easy pick with children. <strong className="text-foreground">Western Art</strong> is in a building by Le Corbusier that has been part of a UNESCO World Heritage listing since 2016, but its permanent collection is due to close for facility work from January 12 to March 19, 2027.
                </p>
                <h3>Ueno Toshogu turns 400 in 2027</h3>
                <figure className="my-6">
                  <img
                    src={uenoToshogu}
                    alt="The gilded front of Ueno Toshogu Shrine in Ueno Park, Tokyo"
                    width={1600}
                    height={1067}
                    loading="lazy"
                    className="w-full h-auto rounded"
                  />
                  <figcaption className="text-sm text-muted-foreground mt-2">Ueno Toshogu. The ¥700 ticket takes you inside the inner wall for a close look at the gilded shrine building.</figcaption>
                </figure>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  This shrine to the shogun Tokugawa Ieyasu was founded in 1627, so 2027 is its 400th anniversary. The gilded building you see today dates from 1651 and survived the 1923 earthquake and the wartime air raids. Walking up to the shrine is free, and the ticket is only for the area inside the wall. If you can't fit <Link to="/blog/nikko-day-trip-from-tokyo" className="text-accent hover:underline">Nikko</Link> into your trip, it gives you a taste of the same style.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Since 2026 you can also walk from the shrine's approach to the <strong className="text-foreground">Ueno five-story pagoda</strong>, rebuilt in 1639, without a zoo ticket. The path keeps the zoo's days and hours, so it's normally closed on Mondays. In winter, the shrine's peony garden opens from January 1 to February 23, 2027 (adults ¥1,000).
                </p>
                <h3>Ueno Zoo without the pandas</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The panda twins Xiao Xiao and Lei Lei left for China in January 2026, and the zoo's Panda Forest page now says it doesn't keep giant pandas. You can still see red pandas there, along with gorillas, elephants, tigers and pygmy hippos elsewhere in the zoo. For a family it's good value: ¥600 for adults and free for children up to 6th grade.
                </p>
                <h3>Ameyoko</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ameyoko is the market street that runs for about 500 meters along the train tracks from Ueno Station to Okachimachi Station, with hundreds of shops and stalls selling seafood, snacks, sneakers and cosmetics. It's open daily, though hours vary by shop. It works well as the last stop of the day.
                </p>

                <InlineCTA
                  message={`Want the stories behind both areas? My Asakusa walk is 3 hours (${siteDisplayPrice("asakusa", "en")} per group), and a custom day can join Asakusa, Ueno and Yanaka.`}
                  linkText="Ask about a custom east Tokyo day →"
                  href={getTourContactHref("en", "custom")}
                />

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Getting Between Them</span></div>
                <h2 id="section-04-access" className="scroll-mt-20">
                  Getting Between Asakusa and Ueno
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Take the <strong className="text-foreground">Tokyo Metro Ginza Line</strong>. It's a direct ride of three stops, Tawaramachi, Inaricho and Ueno, and takes about 5 minutes. The adult fare is ¥180 with a paper ticket or ¥178 with an IC card. Since September 2026 the line runs every 3 minutes during the day, so there's no need to check a timetable.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you have time, get off one stop from Asakusa at <strong className="text-foreground">Tawaramachi</strong> and walk about 5 minutes to <strong className="text-foreground">Kappabashi</strong>, the kitchenware district with about 160 shops selling knives, ceramics and the plastic food models you see in restaurant windows.
                </p>
                <h3>Which is the better base?</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Ueno has the better connections: the JR Yamanote Line, the Shinkansen heading north and the Keisei Skyliner, which reaches Keisei Ueno from Narita Airport in as little as 41 minutes. Asakusa has more atmosphere in the evening, when the temple is lit up and the day visitors have gone. My <Link to="/blog/where-to-stay-in-tokyo-area-guide" className="text-accent hover:underline">where to stay in Tokyo guide</Link> compares both with the west side of the city.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Both in One Day</span></div>
                <h2 id="section-05-one-day" className="scroll-mt-20">
                  How to See Asakusa and Ueno in One Day
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  This order puts the temple before the crowds and the indoor stops in the middle of the day.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>8:00 AM, Senso-ji:</strong> see the main hall and the pagoda while it's quiet, then the backstreets.</li>
                  <li><strong>10:00 AM, Nakamise:</strong> walk back down the approach once the shops have opened.</li>
                  <li><strong>11:30 AM, Kappabashi:</strong> a short stop for kitchenware, then lunch nearby.</li>
                  <li><strong>1:30 PM, Ueno Toshogu:</strong> go here first, since the inner area closes at 4:00 PM from October to February.</li>
                  <li><strong>2:15 PM, Ueno Park:</strong> one museum or the zoo, about two hours. The zoo's last entry is at 4:00 PM.</li>
                  <li><strong>4:30 PM, Ameyoko:</strong> snacks, shopping and an early dinner.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <span className="hl-gold">Avoid Mondays for this plan.</span> On a Friday or Saturday you can turn the afternoon around and visit the Tokyo National Museum last, since it stays open until 8:00 PM. If you'd rather have quiet lanes than museums, swap Ueno Park for <Link to="/blog/yanaka-tokyo-walking-route" className="text-accent hover:underline">Yanaka</Link>, the old neighborhood just to the north.
                </p>

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Section 06 · Which to Pick</span></div>
                <h2 id="section-06-choose" className="scroll-mt-20">
                  Which One Should You Visit First?
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">Temple and streets</p>
                    <h3>Choose Asakusa if…</h3>
                    <ul>
                      <li>It's your first time in Tokyo and you want one classic sight.</li>
                      <li>You only have a morning, or it's a Monday.</li>
                      <li>You're awake early with jet lag.</li>
                      <li>You want to add Skytree or the Sumida River.</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Museums and park</p>
                    <h3>Choose Ueno if…</h3>
                    <ul>
                      <li>You want to see Japanese art and history up close.</li>
                      <li>It's raining, or very hot.</li>
                      <li>You're with children who need space, animals or dinosaurs.</li>
                      <li>You've already been to Senso-ji.</li>
                    </ul>
                  </div>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you'd like company, I run a private <Link to="/tours/asakusa" className="text-accent hover:underline">Asakusa walking tour</Link> and a private <Link to="/tours/yanaka" className="text-accent hover:underline">Ueno and Yanaka walk</Link> ({siteDisplayPrice("yanaka", "en")} per group, about 4 hours). For more ways to fit the east side into a first trip, see my <Link to="/blog/tokyo-3-day-itinerary" className="text-accent hover:underline">3-day Tokyo itinerary</Link>.
                </p>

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
                  Sources, checked December 26, 2026: official websites of Senso-ji (main hall hours, evening lights), Tokyo National Museum, the National Museum of Western Art, the National Museum of Nature and Science, Ueno Zoo (fees, calendar, Panda Forest) and Ueno Toshogu (visiting hours, fees, news of September to December 2026); Tokyo Metro (fares, September 2026 timetable change); GO TOKYO, the official Tokyo travel guide (Nakamise, Ameyoko, Kappabashi). Prices include tax and can change, so check the official pages before you go.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Asakusa to Ueno", value: "5 min, ¥180" },
                  { label: "Senso-ji", value: "Free" },
                  { label: "National Museum", value: "¥1,000" },
                  { label: "Avoid for Ueno", value: "Mondays" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Asakusa vs Ueno: Which to Visit First in 2027",
          datePublished: "2026-12-26",
          dateModified: "2026-12-26",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/asakusa-vs-ueno" },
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

export default AsakusaVsUeno;
