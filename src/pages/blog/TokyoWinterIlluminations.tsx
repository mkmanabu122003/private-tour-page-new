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
    q: "When are Tokyo's Christmas lights on in 2026?",
    a: "Most of the big displays started in November and run until December 25, 2026. Roppongi Hills' Keyakizaka lights run November 5 to December 25 (5:00–10:00 PM), Tokyo Midtown's Christmas lights November 26 to December 25 (5:00–11:00 PM), and Shibuya's Blue Cave only December 11 to 27 (5:00–10:00 PM). A few keep going into the new year: Marunouchi until February 14, 2027, the Baccarat chandelier in Ebisu until January 11, and Midtown's Light Walk until February 23.",
  },
  {
    q: "Are Tokyo's illuminations free?",
    a: "The street and plaza displays in this guide (Marunouchi, Gyoko-dori, Keyakizaka, Tokyo Midtown, the Blue Cave in Shibuya and the Ebisu chandelier) list no admission fee. The Tokyo Christmas Market charges entry: ¥1,000 for adults on weekdays and ¥1,500 on weekends until December 23, and ¥2,000 on December 24 and 25. Yomiuriland's Jewellumination is inside an amusement park, so you need a park ticket.",
  },
  {
    q: "Which Tokyo illumination is still on after Christmas?",
    a: "Marunouchi Naka-dori stays lit until February 14, 2027 (4:00–11:00 PM, until midnight in December), the Baccarat chandelier at Yebisu Garden Place until January 11, Tokyo Midtown's Light Walk until February 23, and Yomiuriland's Jewellumination until April 4, 2027. Keyakizaka, Midtown's Christmas displays, Gyoko-dori and the Christmas markets all end on December 25, and the Blue Cave on December 27.",
  },
  {
    q: "Is Christmas a holiday in Japan?",
    a: "No. December 24 and 25 are normal working days, and shops, trains and most sights run as usual. Christmas in Japan is mostly a time for lights, cake and evenings out, which is why Christmas Eve and the weekends before it are the busiest nights at the illuminations. The real family holiday is New Year.",
  },
  {
    q: "What's the best area to see Christmas lights in one evening?",
    a: "Pair two areas that are close by train. Marunouchi and Gyoko-dori sit next to Tokyo Station, and Roppongi Hills and Tokyo Midtown are a short walk apart around Roppongi Station, so you can see four displays in one evening with a single subway ride in between.",
  },
];

const TokyoWinterIlluminations = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo Christmas Lights 2026: Best Illuminations & Dates"
        description="Where to see Tokyo's Christmas lights in 2026: Marunouchi, Roppongi, Midtown, Shibuya's Blue Cave and Ebisu, with official dates, hours and stations."
        canonicalPath="/blog/tokyo-winter-illuminations"
        hreflang={[
          { lang: "en", path: "/blog/tokyo-winter-illuminations" },
          { lang: "es", path: "/es/blog/iluminaciones-navidad-tokio" },
          { lang: "x-default", path: "/blog/tokyo-winter-illuminations" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Tokyo Christmas Lights 2026" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/night-tokyo-tower.jpg"
          imageAlt="Tokyo Tower lit up in orange and white above the city skyline at night"
          eyebrow="Seasonal · Winter"
          title="Tokyo Christmas Lights 2026: The Best Winter Illuminations"
          subtitle="Where to see Tokyo's winter illuminations this season, which ones end on Christmas Day and which run into 2027, and how to see several in one evening."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "At a Glance", href: "#section-01-at-a-glance" },
                { num: "02", label: "Marunouchi", href: "#section-02-marunouchi" },
                { num: "03", label: "Roppongi", href: "#section-03-roppongi" },
                { num: "04", label: "Shibuya & Ebisu", href: "#section-04-shibuya-ebisu" },
                { num: "05", label: "Christmas Markets", href: "#section-05-christmas-markets" },
                { num: "06", label: "Planning Tips", href: "#section-06-planning" },
                { num: "07", label: "FAQ", href: "#section-07-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>For one evening of Christmas lights in Tokyo, pair Marunouchi by Tokyo Station with Keyakizaka and Tokyo Midtown in Roppongi.</h2>
                  <p>
                    <span className="hl-gold">Most displays end on December 25, 2026, so if you arrive after Christmas, head for Marunouchi (until February 14) or the Baccarat chandelier in Ebisu (until January 11).</span>
                  </p>
                  <p>
                    The dates and hours below come from each organizer's official page, checked in early December 2026. Hours can change for weather or events, so check the official page on the day.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  From November to February, Tokyo's business districts and shopping streets string millions of LED lights through their trees. The Japanese call these winter displays <strong className="text-foreground">illumination</strong> (イルミネーション), and they're one of the easiest ways to enjoy the city on a cold evening: most are outdoors, free and right next to a station.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  This guide covers the displays in central Tokyo that are easiest to reach for a visitor, the two Christmas markets, and a few that last past Christmas. It isn't every illumination in the city, just the ones I'd point a first-time visitor to.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · At a Glance</span></div>
                <h2 id="section-01-at-a-glance" className="scroll-mt-20">
                  Tokyo's 2026–27 Illuminations at a Glance
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Display</th>
                        <th>Dates</th>
                        <th>Lights on</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr><td className="scenario">Marunouchi Naka-dori</td><td className="bar-cell win">Nov 12 – Feb 14</td><td>4:00–11:00 PM (until midnight in December)</td></tr>
                      <tr><td className="scenario">Gyoko-dori</td><td>Nov 27 – Dec 25</td><td>4:00 PM – midnight</td></tr>
                      <tr><td className="scenario">Keyakizaka, Roppongi Hills</td><td>Nov 5 – Dec 25</td><td>5:00–10:00 PM</td></tr>
                      <tr><td className="scenario">Tokyo Midtown Christmas</td><td>Nov 26 – Dec 25</td><td>5:00–11:00 PM</td></tr>
                      <tr><td className="scenario">Tokyo Midtown Light Walk</td><td>Nov 26 – Feb 23</td><td>5:00–11:00 PM</td></tr>
                      <tr><td className="scenario">Blue Cave, Shibuya</td><td>Dec 11 – Dec 27</td><td>5:00–10:00 PM</td></tr>
                      <tr><td className="scenario">Baccarat chandelier, Ebisu</td><td>Nov 14 – Jan 11</td><td>11:00 AM – 11:00 PM</td></tr>
                      <tr><td className="scenario">Yomiuriland Jewellumination</td><td>Oct 29 – Apr 4</td><td>4:00–8:30 PM (varies)</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Dates run from 2026 into 2027. Sources: Mitsubishi Estate, Roppongi Hills, Tokyo Midtown, the Blue Cave SHIBUYA organizing committee, Yebisu Garden Place and GO TOKYO, Tokyo's official travel site.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Marunouchi</span></div>
                <h2 id="section-02-marunouchi" className="scroll-mt-20">
                  Marunouchi and Gyoko-dori: Champagne Gold by Tokyo Station
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Marunouchi Illumination</strong> (丸の内イルミネーション) turns the trees along Marunouchi Naka-dori, the office and shopping street between Tokyo Station and Yurakucho, into a long avenue of warm gold light. This is its 25th year. It runs well into February and sits right next to Tokyo Station, so it's my first suggestion if you only have one evening.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Dates:</strong> November 12, 2026 to February 14, 2027</li>
                  <li><strong>Hours:</strong> 4:00 to 11:00 PM, extended to midnight from December 1 to 31</li>
                  <li><strong>Scale:</strong> About 200 trees and about 572,000 champagne-gold LEDs</li>
                  <li><strong>Getting there:</strong> The street runs parallel to the Marunouchi side of Tokyo Station, and Nijubashimae, Otemachi and Yurakucho stations are all close by</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Until December 25, the wide avenue straight out of the Marunouchi exit of Tokyo Station, <strong className="text-foreground">Gyoko-dori</strong> (行幸通り), is lit too: about 20 trees and 60,000 lights from 4:00 PM to midnight. It runs from the red-brick station building toward the Imperial Palace, so it's a good place to photograph the station at night. If you're visiting the palace area by day, my{" "}
                  <Link to="/blog/imperial-palace-tokyo-tour-2026" className="text-accent hover:underline">Imperial Palace guide</Link>
                  {" "}explains what you can see before the lights come on.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Roppongi</span></div>
                <h2 id="section-03-roppongi" className="scroll-mt-20">
                  Roppongi: Keyakizaka and Tokyo Midtown
                </h2>

                <h3>Keyakizaka, Roppongi Hills (けやき坂)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The sloping street below Roppongi Hills is lit in blue and white ("Snow &amp; Blue") for about 400 meters, and Tokyo Tower is visible above the trees from the slope.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Dates:</strong> November 5 to December 25, 2026</li>
                  <li><strong>Hours:</strong> 5:00 to 10:00 PM</li>
                  <li><strong>Scale:</strong> About 970,000 LEDs</li>
                  <li><strong>Getting there:</strong> About 1 minute from Exit 1C of Roppongi Station on the Tokyo Metro Hibiya Line</li>
                </ul>

                <h3>Tokyo Midtown (東京ミッドタウン)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A short walk away, <strong className="text-foreground">MIDTOWN CHRISTMAS 2026</strong> fills the lawn and garden behind Tokyo Midtown with three free displays:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Midwinter Lights:</strong> A light show of about four minutes in Midtown Garden, from November 26 to December 25, 5:00 to 11:00 PM. Until December 20, soap bubbles float through the show</li>
                  <li><strong>The Dreaming Tree:</strong> A real fir tree decorated as a Christmas tree, same dates and hours</li>
                  <li><strong>Light Walk (光の散歩道):</strong> A lit path through the garden that runs longer, until February 23, 2027, 5:00 to 11:00 PM, with light effects on the hour and half hour</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  From December 5 to February 23 (closed January 1), the lawn also becomes an outdoor <strong className="text-foreground">ice rink</strong>, open 11:00 AM to 9:00 PM with last entry at 8:00 PM. Adults pay ¥2,000 on weekdays (¥2,300 in the holiday period, December 12 to January 3) and children ¥1,400 (¥1,700), plus ¥500 for skate rental.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong>Getting there:</strong> Tokyo Midtown connects directly to Roppongi Station on the Toei Oedo Line (Exit 8) and by underground passage to the Hibiya Line's Roppongi Station. Nogizaka Station on the Chiyoda Line is about 3 minutes away.
                </p>

                <InlineCTA
                  message="Want to see Tokyo after dark with a licensed guide, from the lights to the izakaya alleys?"
                  linkText="Ask about a night tour →"
                  href={getTourContactHref("en", "tokyo-night-tour")}
                />

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Shibuya &amp; Ebisu</span></div>
                <h2 id="section-04-shibuya-ebisu" className="scroll-mt-20">
                  Shibuya's Blue Cave and the Ebisu Chandelier
                </h2>

                <h3>Blue Cave SHIBUYA (青の洞窟 SHIBUYA)</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  For a short run each December, about 500,000 blue lights cover the trees from Shibuya Koen-dori up to the zelkova avenue at Yoyogi Park, so it feels like walking through a glowing blue tunnel.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Dates:</strong> December 11 to 27, 2026, only 17 days</li>
                  <li><strong>Hours:</strong> 5:00 to 10:00 PM; the organizers say lighting may change in rain</li>
                  <li><strong>Getting there:</strong> About 10 minutes on foot from JR Harajuku or Meiji-jingumae Station, or walk up Koen-dori from Shibuya</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Because it's short and central, weekend evenings get crowded. If you're spending the day in the area, my{" "}
                  <Link to="/blog/shibuya-harajuku-guide" className="text-accent hover:underline">Shibuya and Harajuku guide</Link>
                  {" "}covers what to see before dark.
                </p>

                <h3>Baccarat ETERNAL LIGHTS, Yebisu Garden Place</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  In the Center Plaza of Yebisu Garden Place hangs one of the world's largest Baccarat chandeliers: about 5 meters tall and 3 meters wide, with 8,500 crystal pieces and 250 lights. This is the 27th winter it has been on display.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Dates:</strong> November 14, 2026 to January 11, 2027</li>
                  <li><strong>Hours:</strong> 11:00 AM to 11:00 PM, so you can see it by day too</li>
                  <li><strong>Getting there:</strong> About 5 minutes from the East Exit of JR Ebisu Station along the Yebisu Skywalk, a covered moving walkway</li>
                </ul>

                <h3>Further out: Yomiuriland Jewellumination</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you want one big display rather than a city walk, <strong className="text-foreground">Yomiuriland</strong>, an amusement park in the western suburbs, runs its gem-colored Jewellumination from October 29, 2026 to April 4, 2027, from 4:00 to 8:30 PM (hours vary by date, and the park has irregular closing days). Take the Keio Line to Keio-Yomiuri-Land Station and ride the Sky Shuttle gondola up, about 5 to 10 minutes. It's inside the park, so check ticket prices on Yomiuriland's own site before you go.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Christmas Markets</span></div>
                <h2 id="section-05-christmas-markets" className="scroll-mt-20">
                  Tokyo Christmas Market: Shin-Toyosu and Shiba Park
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The <strong className="text-foreground">Tokyo Christmas Market</strong> (東京クリスマスマーケット) is a European-style Christmas market with food and gift stalls, held at two sites this year. Unlike the illuminations, it charges entry.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Shin-Toyosu:</strong> November 20 to December 25, 11:00 AM to 9:30 PM (last entry 8:30 PM). About 2 minutes from Shin-Toyosu Station on the Yurikamome Line</li>
                  <li><strong>Shiba Park:</strong> December 4 to 25, 11:00 AM to 10:00 PM (last entry 9:00 PM). About 1 minute from Exit A6 of Onarimon Station on the Toei Mita Line. The organizers point out that Shibakoen Station is not the closest</li>
                  <li><strong>Entry (both sites):</strong> Adults ¥1,000 on weekdays and ¥1,500 on weekends until December 23, then ¥2,000 on December 24 and 25. Elementary school children ¥500 (¥1,000 on December 24 and 25), preschoolers free</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Neither site has parking. Shiba Park sits next to Tokyo Tower, so it's the more scenic of the two after dark.
                </p>

                {/* Section 06 */}
                <div className="section-eyebrow"><span>Section 06 · Planning Tips</span></div>
                <h2 id="section-06-planning" className="scroll-mt-20">
                  Planning Your Evening
                </h2>
                <h3>Christmas in Japan is a night out, not a holiday</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  December 24 and 25 are ordinary working days in Japan. Shops and trains run as normal, and Christmas is mostly about lights, Christmas cake and an evening out with a partner or friends. That's why <strong className="text-foreground">Christmas Eve and the December weekends are the busiest nights</strong> at the illuminations. A weekday evening earlier in December is far calmer.
                </p>
                <h3>A simple two-area evening</h3>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>From 4:00 PM, Marunouchi:</strong> Walk Naka-dori from the Tokyo Station end, then come back along Gyoko-dori for the lit station building (until December 25)</li>
                  <li><strong>Subway to Roppongi:</strong> From Hibiya or Kasumigaseki, the Hibiya Line runs straight to Roppongi Station</li>
                  <li><strong>From 5:00 PM, Roppongi:</strong> Keyakizaka first (Exit 1C), then walk over to Tokyo Midtown for the light show, and stay for dinner in the area</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Dress warmly: you'll be standing and walking outside for a couple of hours. If you'd like the lights to be part of a wider evening, my{" "}
                  <Link to="/blog/best-tokyo-night-tour-2026" className="text-accent hover:underline">guide to Tokyo night tours</Link>
                  {" "}compares the options.
                </p>
                <h3>Arriving after Christmas?</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Most displays switch off on December 25, but Marunouchi, the Ebisu chandelier, Midtown's Light Walk and Yomiuriland carry on into 2027. And if you're in Tokyo for the turn of the year, my{" "}
                  <Link to="/blog/new-year-in-tokyo" className="text-accent hover:underline">New Year in Tokyo guide</Link>
                  {" "}covers hatsumode, trains and what's closed.
                </p>

                <InlineCTA
                  message="In Tokyo this December and want a day planned around the lights and what's open?"
                  linkText="Ask about a custom day →"
                  href={getTourContactHref("en", "custom")}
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
                  <RelatedTourCards tourIds={["tokyo-night-tour", "imperial-palace", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Most displays end", value: "Dec 25, 2026" },
                  { label: "Marunouchi lights", value: "Until Feb 14, 2027" },
                  { label: "Busiest night", value: "Dec 24" },
                  { label: "Cost", value: "Street displays free" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Tokyo Christmas Lights 2026: The Best Winter Illuminations",
          datePublished: "2026-12-08",
          dateModified: "2026-12-08",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/tokyo-winter-illuminations" },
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

export default TokyoWinterIlluminations;
