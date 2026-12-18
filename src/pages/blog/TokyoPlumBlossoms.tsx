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
    q: "When do plum blossoms bloom in Tokyo?",
    a: "Plum (ume) trees flower in late winter, well before the cherry blossoms. Tokyo's plum festivals run from early February to early March: for 2027, the Tokyo Metropolitan Government has announced February 6 to 28 for both Koishikawa Korakuen and Mukojima Hyakkaen. Yushima Tenjin's and Hanegi Park's 2027 dates hadn't been announced when I checked on December 19, 2026; in 2026 they ran from February 8 to March 8 and from February 7 to March 1, so look at their official pages from January.",
  },
  {
    q: "Is it free to see plum blossoms in Tokyo?",
    a: "Yushima Tenjin is a shrine and Hanegi Park is a public park, and neither lists an admission fee for its plum festival. The two Tokyo Metropolitan gardens charge entry: Koishikawa Korakuen ¥300 for adults (¥150 for 65 and over) and Mukojima Hyakkaen ¥150 (¥70 for 65 and over).",
  },
  {
    q: "What's the difference between plum and cherry blossoms?",
    a: "Plum blossoms come first, from February, while cherry blossoms in Tokyo usually open in late March. Plum petals are rounded, cherry petals have a small notch at the tip, and plum blossoms have a noticeable sweet scent. Plum flowers also come in more colors, from white to deep pink and red.",
  },
  {
    q: "Which plum spot is easiest to fit into a sightseeing day?",
    a: "Yushima Tenjin is about 2 minutes from Yushima Station and about 5 minutes from Ueno-hirokoji Station, so it fits easily into a day around Ueno. Mukojima Hyakkaen is about 8 minutes on foot from Higashi-Mukojima Station on the Tobu Skytree Line, a few stops from Asakusa.",
  },
  {
    q: "Can I see plum blossoms if I visit Tokyo in late March?",
    a: "Probably only a few late trees. The plum festivals usually end in early March, and by late March most of the city's attention moves to the cherry blossoms. If your trip is in late March or early April, my cherry blossom guide is the one to read.",
  },
];

const TokyoPlumBlossoms = () => {
  return (
    <Layout>
      <SEO
        title="Plum Blossoms in Tokyo 2027: Best Ume Spots & When to Go"
        description="Where to see plum blossoms in Tokyo in 2027: Yushima Tenjin, Koishikawa Korakuen, Mukojima Hyakkaen and Hanegi Park, with usual dates, fees and stations."
        canonicalPath="/blog/tokyo-plum-blossoms"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-plum-blossoms" },
          { lang: "es", path: "/es/blog/ciruelos-en-flor-tokio" },
          { lang: "x-default", path: "/blog/tokyo-plum-blossoms" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Plum Blossoms in Tokyo 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/hamarikyu-gardens-lawn.webp"
          imageAlt="Lawns and pine trees in a Tokyo landscape garden with skyscrapers behind"
          eyebrow="Seasonal · Late Winter"
          title="Plum Blossoms in Tokyo 2027: Where and When to See Ume"
          subtitle="Tokyo's first flowers of the year: four plum spots I'd point a visitor to, when their festivals usually run, what they cost and how to get there."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "At a Glance", href: "#section-01-at-a-glance" },
                { num: "02", label: "Yushima Tenjin", href: "#section-02-yushima" },
                { num: "03", label: "Koishikawa Korakuen", href: "#section-03-koishikawa" },
                { num: "04", label: "Mukojima Hyakkaen", href: "#section-04-mukojima" },
                { num: "05", label: "Hanegi Park", href: "#section-05-hanegi" },
                { num: "06", label: "Planning Tips", href: "#section-06-planning" },
                { num: "07", label: "FAQ", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Plum blossoms bloom in Tokyo from February to early March, about a month before the cherry blossoms.</h2>
                  <p>
                    <span className="hl-gold">For one easy visit, go to Yushima Tenjin near Ueno: about 300 trees, free to enter and 2 minutes from Yushima Station.</span>
                  </p>
                  <p>
                    Two of the four have announced their 2027 dates: Koishikawa Korakuen and Mukojima Hyakkaen both run February 6 to 28, 2027. Yushima Tenjin and Hanegi Park hadn't announced theirs when I checked on December 19, 2026, so for those two I give the 2026 dates, which show the usual window. Check their official pages from January before you plan around a date.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  If you visit Tokyo in February, you're too early for the cherry blossoms, but not too early for flowers. The <strong className="text-foreground">plum</strong> (梅, <em>ume</em>) blooms in the coldest weeks of the year, and shrines and gardens across the city hold <strong className="text-foreground">ume matsuri</strong>, plum festivals, while it does.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  This guide covers four places that are easy to reach for a visitor and that publish their festival details officially. It isn't every plum grove in Tokyo, just the ones I'd suggest first.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · At a Glance</span></div>
                <h2 id="section-01-at-a-glance" className="scroll-mt-20">
                  Tokyo's Plum Spots at a Glance
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Spot</th>
                        <th>Festival dates</th>
                        <th>Entry</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Yushima Tenjin</td><td className="bar-cell win">Feb 8 – Mar 8 (2026)</td><td>Free</td></tr>
                      <tr><td className="scenario">Koishikawa Korakuen</td><td>Feb 6 – 28, 2027</td><td>¥300</td></tr>
                      <tr><td className="scenario">Mukojima Hyakkaen</td><td>Feb 6 – 28, 2027</td><td>¥150</td></tr>
                      <tr><td className="scenario">Hanegi Park</td><td>Feb 7 – Mar 1 (2026)</td><td>Free</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Adult prices. Sources: Bunkyo City, the Tokyo Metropolitan Government, Setagaya City and GO TOKYO, Tokyo's official travel site, checked in December 2026. The 2027 dates for Koishikawa Korakuen and Mukojima Hyakkaen are from the Tokyo Metropolitan Government's announcements of December 9 and 16, 2026.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Yushima Tenjin</span></div>
                <h2 id="section-02-yushima" className="scroll-mt-20">
                  Yushima Tenjin: White Plums on the Edge of Ueno
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Yushima Tenmangu</strong> (湯島天満宮), usually called Yushima Tenjin, is a shrine to Sugawara no Michizane, a scholar who is honored as the god of learning. Its grounds hold about 300 plum trees, mostly white-flowered plums, and the <strong className="text-foreground">Bunkyo Plum Festival</strong> (文京梅まつり) is held here each year. The 2026 festival was the 69th.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>2026 festival:</strong> February 8 to March 8. Bunkyo City says the trees are at their best from mid-February to early March</li>
                  <li><strong>Festival hours:</strong> 8:00 AM to 7:30 PM in 2026, and after sunset the plum trees are lit up (the ward calls the night viewing <em>Yakanbai</em>, 夜神梅)</li>
                  <li><strong>Entry:</strong> Free</li>
                  <li><strong>Getting there:</strong> About 2 minutes from Exit 3 of Yushima Station (Tokyo Metro Chiyoda Line), about 5 minutes from Ueno-hirokoji Station (Ginza Line) or Ueno-okachimachi Station (Toei Oedo Line), and about 8 minutes from JR Okachimachi Station</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  February is entrance exam season in Japan, so you may also see students and parents praying for good results and racks of wooden <em>ema</em> prayer plaques covered in wishes. Because it's so close to Ueno, Yushima is easy to add to a day in the old <em>shitamachi</em> neighborhoods; my{" "}
                  <Link to="/blog/old-tokyo-shitamachi" className="text-accent hover:underline">guide to old Tokyo</Link>
                  {" "}covers the area around it.
                </p>

                <InlineCTA
                  message="Visiting in February and want a walk that takes in the plum blossoms and old Tokyo around Ueno?"
                  linkText="Ask about a Yanaka and Ueno walk →"
                  href={getTourContactHref("en", "yanaka")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Koishikawa Korakuen</span></div>
                <h2 id="section-03-koishikawa" className="scroll-mt-20">
                  Koishikawa Korakuen: A Plum Grove in an Edo-Period Garden
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Koishikawa Korakuen</strong> (小石川後楽園) is one of Tokyo's nine Metropolitan gardens, a landscape garden begun in 1629 by Tokugawa Yorifusa, the first lord of the Mito domain, and continued by his successor, Mitsukuni. Its plum grove has about 150 trees of around 45 varieties, so you'll see whites, pinks and reds side by side. Its plum event, "Baika Kaoru Teien e" (梅香る庭園へ), runs from Saturday, February 6 to Sunday, February 28, 2027, according to the Tokyo Metropolitan Government, with Kanda festival music and a lion dance on February 11 and a koto concert on February 23.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Hours:</strong> 9:00 AM to 5:00 PM, last entry 4:30 PM. Closed for the New Year holidays</li>
                  <li><strong>Entry:</strong> ¥300 for adults, ¥150 for 65 and over</li>
                  <li><strong>Getting there:</strong> The West Gate is about 3 minutes from Exit C3 of Iidabashi Station on the Toei Oedo Line, or about 8 minutes from JR Iidabashi (East Exit) or Korakuen Station (Tokyo Metro). The East Gate is about 5 minutes from the West Exit of JR Suidobashi</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  This is the calmest of the four if you'd like a proper Japanese garden around the plums, with ponds, bridges and stone paths. Tokyo Dome is right next door, so the city skyline is never far out of the picture.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Mukojima Hyakkaen</span></div>
                <h2 id="section-04-mukojima" className="scroll-mt-20">
                  Mukojima Hyakkaen: A Flower Garden from the Late Edo Period
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Mukojima Hyakkaen</strong> (向島百花園) is a small garden across the Sumida River from Asakusa. It opened in the late Edo period, when about 360 plum trees were planted, and today it grows more than 20 plum varieties. Its 2027 plum festival runs from Saturday, February 6 to Sunday, February 28, according to the Tokyo Metropolitan Government, with Edo-style street performance on February 6 and 28 and a tea ceremony on February 13 and 14 (¥1,500 a seat, plus garden entry).
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Hours:</strong> 9:00 AM to 5:00 PM, last entry 4:30 PM. Closed December 29 to January 3</li>
                  <li><strong>Entry:</strong> ¥150 for adults, ¥70 for 65 and over</li>
                  <li><strong>Getting there:</strong> About 8 minutes on foot from Higashi-Mukojima Station on the Tobu Skytree Line, or about 13 minutes from Keisei-Hikifune Station. There's no parking</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The Tobu Skytree Line runs from Asakusa, so this is the easiest plum spot to pair with Senso-ji in one day. My{" "}
                  <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa guide</Link>
                  {" "}has tips for the temple side of that day.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Hanegi Park</span></div>
                <h2 id="section-05-hanegi" className="scroll-mt-20">
                  Hanegi Park: Tokyo's Big Neighborhood Plum Festival
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For the largest number of trees, head west to <strong className="text-foreground">Hanegi Park</strong> (羽根木公園) in Setagaya, a residential part of the city. Setagaya City says the park has about 650 plum trees of about 60 varieties (the park's own page on the city site gives about 670), and it holds the <strong className="text-foreground">Setagaya Plum Festival</strong> (せたがや梅まつり) each year. The 2026 festival was the 47th.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>2026 festival:</strong> February 7 to March 1</li>
                  <li><strong>2027:</strong> The festival dates weren't posted when I checked in December 2026, but Setagaya City's park page says two of the park's buildings, Seishindo and the Nichigetsu-an tea house, can't be used on most weekends and holidays from February 6 to 28, 2027 because of the plum festival, so expect it around then</li>
                  <li><strong>Entry:</strong> Free</li>
                  <li><strong>Getting there:</strong> About 5 minutes on foot from Umegaoka Station on the Odakyu Line, or about 7 minutes from Higashi-Matsubara Station on the Keio Inokashira Line</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  It's a local park festival rather than a sightseeing spot, which is part of the appeal: you'll mostly be among Tokyo residents enjoying a weekend outing. Umegaoka, the name of the nearest station, means "plum hill".
                </p>

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Section 06 · Planning Tips</span></div>
                <h2 id="section-06-planning" className="scroll-mt-20">
                  Planning Your Plum Blossom Visit
                </h2>
                <h3>When to go</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Each tree flowers at its own pace, and early and late varieties are planted together, so there's usually something in bloom for most of the festival period. Bloom depends on the weather each year, though, so check the garden or shrine's own page shortly before you go. Tokyo is cold in February, and you'll be outdoors, so dress warmly.
                </p>
                <h3>Plum or cherry?</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Plum blossoms come first, from February. Their petals are rounded, they come in white, pink and deep red, and you'll notice a sweet scent. Cherry blossoms in Tokyo usually open in late March, and their petals have a small notch at the tip. If your trip is in spring rather than winter, my{" "}
                  <Link to="/blog/tokyo-cherry-blossom-guide" className="text-accent hover:underline">cherry blossom guide</Link>
                  {" "}is the one you need.
                </p>
                <h3>Beat the crowds</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Festival weekends are the busiest days. A weekday morning is usually the calmest time at all four spots. For what else the season brings, my{" "}
                  <Link to="/blog/best-time-to-visit-tokyo" className="text-accent hover:underline">guide to the best time to visit Tokyo</Link>
                  {" "}goes month by month.
                </p>

                <InlineCTA
                  message="In Tokyo in February and want a day planned around the plum blossoms and Asakusa?"
                  linkText="Ask about an Asakusa tour →"
                  href={getTourContactHref("en", "asakusa")}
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

                <div className="mt-12">
                  <RelatedTourCards tourIds={["asakusa", "yanaka", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Season", value: "Early Feb – early Mar" },
                  { label: "Easiest spot", value: "Yushima Tenjin" },
                  { label: "Most trees", value: "Hanegi Park" },
                  { label: "Cost", value: "Free to ¥300" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Plum Blossoms in Tokyo 2027: Where and When to See Ume",
          datePublished: "2026-12-10",
          dateModified: "2026-12-19",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-plum-blossoms" },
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

export default TokyoPlumBlossoms;
