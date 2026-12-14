import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

const INN_URL = "https://tokyo-kanamachi-inn.tri-as.co.jp/en/";
const INN_GUIDE_URL = "https://tokyo-kanamachi-inn.tri-as.co.jp/en/guide/";
const IMG = "/images/blog";
const HERO = `${IMG}/kanamachi-inn-living-room-1.webp`;

const faqs = [
  {
    q: "Is it worth staying in Shibamata or Kanamachi instead of central Tokyo?",
    a: "It depends on your trip. If you want to wake up somewhere residential and quiet, walk to an old temple town, and have space for a family, the Kanamachi side of Katsushika works well. If most of your days are in Shinjuku or Shibuya, or you want nightlife on your doorstep, a central hotel will save you travel time.",
  },
  {
    q: "How far is Tokyo Kanamachi Inn from Shibamata?",
    a: "The inn says it is about 850 meters, roughly a 10-minute walk, from Keisei-Kanamachi Station. From there Shibamata is one stop on the Keisei Kanamachi Line, a short three-station line that runs Keisei-Takasago, Shibamata, Keisei-Kanamachi.",
  },
  {
    q: "Can you get to central Tokyo without changing trains?",
    a: "Yes. JR Kanamachi Station, next to Keisei-Kanamachi, is served by Joban Line local trains that run through onto the Tokyo Metro Chiyoda Line. The inn puts it at about 30 minutes to the Otemachi and Tokyo Station area and about 40 minutes to Omotesando, with no transfer.",
  },
  {
    q: "Is Tokyo Kanamachi Inn a licensed rental?",
    a: "Yes. It operates under Japan's Private Lodging Business Act (minpaku) with notification number M130057084. That number appears in Katsushika City's official list of registered private lodging facilities (list dated July 31, 2026).",
  },
  {
    q: "Do you get anything for recommending this house?",
    a: "No. The owner contacted me after reading my shitamachi guide, and we agreed to recommend each other to guests who ask. No referral fees or other payments are involved, and I wasn't paid for this article.",
  },
  {
    q: "Can I book a guided tour of Shibamata?",
    a: "Yes. I don't run a fixed Shibamata tour, but I plan private tours of the shitamachi on request, in English or Spanish, and Shibamata can be part of the route. Send me your dates through the contact form and I'll suggest a plan and a quote.",
  },
];

const photos = [
  { file: "kanamachi-inn-living-room-2.webp", alt: "Living room with a sofa, armchair and wooden table at Tokyo Kanamachi Inn", caption: "The living room" },
  { file: "kanamachi-inn-kitchen.webp", alt: "Fully equipped kitchen with a counter facing the living room at Tokyo Kanamachi Inn", caption: "The kitchen" },
  { file: "kanamachi-inn-bedroom.webp", alt: "Bedroom with two beds at Tokyo Kanamachi Inn", caption: "A bedroom with two beds" },
  { file: "kanamachi-inn-bathroom.webp", alt: "Bathroom with a soaking tub at Tokyo Kanamachi Inn", caption: "The bathroom with a soaking tub" },
  { file: "kanamachi-inn-exterior-entrance.webp", alt: "Front door and entrance area of Tokyo Kanamachi Inn", caption: "The entrance", wide: true },
];

const StayNearShibamata = () => {
  return (
    <Layout>
      <SEO
        title="Where to Stay Near Shibamata, Old Tokyo (2027 Guide)"
        description="Want to stay in old Tokyo, not just visit? A licensed guide on why Shibamata and Kanamachi suit families, and a whole-house rental one stop away."
        canonicalPath="/blog/stay-near-shibamata"
        ogImage="https://tanuki-tabi-travel.com/images/og/kanamachi-inn.jpg"
        ogImageAlt="Living room at Tokyo Kanamachi Inn, a whole-house rental near Shibamata"
        hreflang={[
          { lang: "en", path: "/blog/stay-near-shibamata" },
          { lang: "x-default", path: "/blog/stay-near-shibamata" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Where to Stay Near Shibamata" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image={HERO}
          imageAlt="Bright living room at Tokyo Kanamachi Inn, a whole-house rental near Shibamata"
          eyebrow="Tokyo Neighborhoods · Where to Stay"
          title="Where to Stay Near Shibamata: A Base in Old Tokyo"
          subtitle="Why Tokyo's far east side makes a calm base for families, how you get around from there, and a whole-house rental one stop from Shibamata."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "Why Stay Here", href: "#section-01-why" },
                { num: "02", label: "Tokyo Kanamachi Inn", href: "#section-02-inn" },
                { num: "03", label: "Getting Around", href: "#section-03-access" },
                { num: "04", label: "Who It Suits", href: "#section-04-who" },
                { num: "05", label: "Shibamata Days", href: "#section-05-shibamata" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>If you want to stay in old Tokyo rather than visit it for a day, the Kanamachi side of Katsushika is a quiet, family-friendly base one train stop from Shibamata.</h2>
                  <p>
                    <span className="hl-gold">Tokyo Kanamachi Inn is a licensed whole-house rental there: two bedrooms, 61 m², up to 6 guests, with a direct Chiyoda Line train to central Tokyo.</span>
                  </p>
                  <p>
                    The house details below come from the inn's official site, and the license number from Katsushika City's official list, both checked December 14, 2026.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  In my{" "}
                  <Link to="/blog/old-tokyo-shitamachi" className="text-accent hover:underline">guide to old Tokyo's shitamachi</Link>
                  , I call Shibamata the neighborhood that time forgot. Most visitors who find it come for half a day, eat some dango on the temple approach and head back to Shinjuku. That works. But some travelers ask me a different question: where can we actually stay in this part of Tokyo?
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  There isn't a big hotel scene out here. What there is, mostly, is homes. This guide covers why the area is worth staying in, how you get around from it, and one place I can point you to.
                </p>

                <p className="text-sm text-muted-foreground leading-relaxed mb-8 border-l-2 border-accent pl-4">
                  <strong className="text-foreground">How this recommendation came about:</strong> the owner of Tokyo Kanamachi Inn contacted me after reading my shitamachi guide. We've agreed to recommend each other to guests who ask. No referral fees or other payments are involved, and I wasn't paid to write this.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · Why Stay Here</span></div>
                <h2 id="section-01-why" className="scroll-mt-20">
                  Why Stay in the Shitamachi Instead of Visiting for a Day
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Shibamata and its neighbor Kanamachi sit in Katsushika City, on the far eastern edge of Tokyo's 23 wards. This is shitamachi country: the low-lying, working-class side of the city, where neighborhoods grew up around temples, shopping streets and rivers rather than office towers.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>You see the town before and after the day-trippers.</strong> The temple approach in Shibamata is a different place early in the morning, when the shops are only opening their shutters.</li>
                  <li><strong>Everyday Tokyo is outside your door.</strong> Supermarkets, a local shopping street and quiet residential lanes, not hotel lobbies and chain restaurants.</li>
                  <li><strong>Space.</strong> In central Tokyo, a family of five or six usually needs two hotel rooms. Out here, renting a whole house is a realistic option.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  The trade-off is distance. You'll spend more time on trains to reach Shibuya or Shinjuku than you would from a central hotel, so it suits trips where the east side, or simply a calm base, matters more to you.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Tokyo Kanamachi Inn</span></div>
                <h2 id="section-02-inn" className="scroll-mt-20">
                  Tokyo Kanamachi Inn: A Whole House One Stop from Shibamata
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <a href={INN_URL} target="_blank" rel="noopener nofollow" className="text-accent hover:underline">Tokyo Kanamachi Inn</a>{" "}
                  is an entire two-story house in the Niijuku area of Katsushika, rented to one group at a time. Here's what its official site lists:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <tbody>
                      <tr><td className="scenario">Type</td><td>Whole-house rental (you have the house to yourselves)</td></tr>
                      <tr><td className="scenario">Size</td><td>2 bedrooms, 61 m²</td></tr>
                      <tr><td className="scenario">Sleeps</td><td>Up to 6 (beds in two upstairs bedrooms plus a sofa bed in the living room)</td></tr>
                      <tr><td className="scenario">Nearest stations</td><td>Keisei-Kanamachi, about 850 m (around a 10-minute walk); JR Kanamachi is next to it</td></tr>
                      <tr><td className="scenario">Check-in</td><td>Self check-in; key instructions are sent after booking</td></tr>
                      <tr><td className="scenario">License</td><td>Private lodging notification No. M130057084</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The house has a full kitchen (gas stove, oven, dishwasher, rice cooker), a free washer and dryer, a Japanese-style bathroom with a soaking tub and a separate toilet, air conditioning in every room, Wi-Fi, and an 80-inch screen in the living room. The site also lists children's dinnerware and toys, and says longer stays of a week or more are welcome.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong className="text-foreground">About the license:</strong> in Japan, anyone renting out a home to travelers under the Private Lodging Business Act (<em>minpaku</em>, 民泊) has to notify the authorities and display a number. I checked this one: M130057084 is in Katsushika City's official list of registered private lodging facilities (the list dated July 31, 2026). Checking the number is a good habit for any home rental in Japan.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-8">
                  {photos.map((p) => (
                    <figure key={p.file} className={p.wide ? "sm:col-span-2" : undefined}>
                      <img
                        src={`${IMG}/${p.file}`}
                        alt={p.alt}
                        loading="lazy"
                        className="w-full h-[220px] object-cover rounded-lg shadow-md"
                        width={800}
                        height={533}
                      />
                      <figcaption className="mt-2 text-sm text-muted-foreground text-center">{p.caption}</figcaption>
                    </figure>
                  ))}
                </div>
                <p className="text-xs text-muted-foreground text-center mb-8">
                  Photos courtesy of Tokyo Kanamachi Inn, used with the owner's permission.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Rates and availability are on the inn's own site, which shows where you can book. I haven't listed prices here because they change by date.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Getting Around</span></div>
                <h2 id="section-03-access" className="scroll-mt-20">
                  Getting Around from Kanamachi
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Kanamachi has two stations next to each other, and between them they cover most of what a visitor needs:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>To Shibamata:</strong> one stop on the Keisei Kanamachi Line from Keisei-Kanamachi. It's a tiny three-station line (Keisei-Takasago, Shibamata, Keisei-Kanamachi), so the ride takes only a few minutes.</li>
                  <li><strong>To central Tokyo:</strong> JR Kanamachi is served by Joban Line local trains that run straight through onto the Tokyo Metro Chiyoda Line, so you can reach Otemachi, Hibiya and Omotesando without changing. The inn puts it at about 30 minutes to the Otemachi and Tokyo Station area and about 40 minutes to Omotesando.</li>
                  <li><strong>To Asakusa and Skytree:</strong> the inn's area guide puts them at about 20 to 30 minutes by train.</li>
                  <li><strong>From the airports:</strong> the inn quotes about 60 to 70 minutes from Narita and about 80 minutes from Haneda with a change at Keisei-Takasago.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Travel times are the inn's own estimates and depend on the train you catch. A route planner on the day will give you the exact connection.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Who It Suits</span></div>
                <h2 id="section-04-who" className="scroll-mt-20">
                  Who This Kind of Stay Suits
                </h2>
                <div className="choice-grid">
                  <div className="choice-card">
                    <p className="choice-label">A calm base</p>
                    <h3>Stay near Shibamata if…</h3>
                    <ul>
                      <li>You're a family or a group of up to six who'd rather share one house than book two rooms</li>
                      <li>You want to cook, do laundry and live a bit like a local, especially on a longer stay</li>
                      <li>The old east side (Shibamata, Asakusa, Yanaka) is high on your list</li>
                    </ul>
                  </div>
                  <div className="choice-card">
                    <p className="choice-label">Short travel times</p>
                    <h3>Stay in central Tokyo if…</h3>
                    <ul>
                      <li>Most of your days are in Shinjuku, Shibuya or Harajuku</li>
                      <li>You want restaurants and nightlife within walking distance late at night</li>
                      <li>A 10-minute walk from the station with luggage would be hard for your group</li>
                    </ul>
                  </div>
                </div>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Shibamata Days</span></div>
                <h2 id="section-05-shibamata" className="scroll-mt-20">
                  What to Do in Shibamata When You're Staying Nearby
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The heart of Shibamata is the short approach street to <strong className="text-foreground">Shibamata Taishakuten</strong> (柴又帝釈天), lined with shops selling dango, senbei and traditional sweets. The temple itself is worth slowing down for: its carved wooden panels around the inner hall are shown in a glass-walled gallery that charges a small admission, and many visitors walk past without going in.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Many Japanese visitors come here for <em>Otoko wa Tsurai yo</em>, the "Tora-san" film series set in Shibamata, and there is a museum dedicated to it near the river. The Edogawa riverbank beyond is open and green, a good place to let children run after a morning of temples. The inn's{" "}
                  <a href={INN_GUIDE_URL} target="_blank" rel="noopener nofollow" className="text-accent hover:underline">area guides</a>
                  {" "}also cover Mizumoto Park, cherry blossom season in Katsushika and day trips from Kanamachi.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Staying nearby also makes it easy to pair Shibamata with the rest of the shitamachi. From the east side you're well placed for{" "}
                  <Link to="/tours/asakusa" className="text-accent hover:underline">Asakusa</Link>
                  {" "}and{" "}
                  <Link to="/blog/yanaka-tokyo-walking-route" className="text-accent hover:underline">Yanaka</Link>
                  , two old neighborhoods my walking tours cover. Opening hours for temples and museums change through the year, so check each one's official site before you go.
                </p>

                <InlineCTA
                  message="Staying on the east side and want a day in old Tokyo with a licensed guide, in English or Spanish?"
                  linkText="Ask about a private shitamachi tour →"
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
                  { label: "Area", value: "Kanamachi, Katsushika" },
                  { label: "To Shibamata", value: "1 train stop" },
                  { label: "House", value: "2 bedrooms · sleeps 6" },
                  { label: "License", value: "M130057084" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Where to Stay Near Shibamata: A Base in Old Tokyo",
          image: `https://tanuki-tabi-travel.com${HERO}`,
          datePublished: "2026-12-14",
          dateModified: "2026-12-14",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/stay-near-shibamata" },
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

export default StayNearShibamata;
