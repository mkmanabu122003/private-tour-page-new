import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { getTourContactHref } from "@/components/tours/stickyCta";

// Gate times from the shrine's official "How to visit" page, checked December 2026.
const gateHours = [
  { month: "January", open: "6:40 AM", close: "4:20 PM" },
  { month: "February", open: "6:20 AM", close: "4:50 PM" },
  { month: "March", open: "5:40 AM", close: "5:20 PM" },
  { month: "April", open: "5:10 AM", close: "5:50 PM" },
  { month: "May", open: "5:00 AM", close: "6:10 PM" },
  { month: "June", open: "5:00 AM", close: "6:30 PM" },
  { month: "July", open: "5:00 AM", close: "6:20 PM" },
  { month: "August", open: "5:00 AM", close: "6:00 PM" },
  { month: "September", open: "5:20 AM", close: "5:20 PM" },
  { month: "October", open: "5:40 AM", close: "4:40 PM" },
  { month: "November", open: "6:10 AM", close: "4:10 PM" },
  { month: "December", open: "6:40 AM", close: "4:00 PM" },
];

const faqs = [
  {
    q: "Is Meiji Jingu free to enter?",
    a: "Yes. Meiji Jingu is open every day of the year and entry to the shrine grounds is free. Only some facilities charge: the Meiji Jingu Museum costs ¥1,000 for adults, and the Inner Garden (Gyoen) asks for a ¥500 maintenance contribution.",
  },
  {
    q: "What are Meiji Jingu's opening hours?",
    a: "The gates open at sunrise and close at sunset, so the times change every month. In January the shrine is open 6:40 AM to 4:20 PM, in June 5:00 AM to 6:30 PM, and in December 6:40 AM to 4:00 PM. Some facilities inside keep shorter hours, mainly 9:00 AM to 4:00 PM, so arrive well before closing.",
  },
  {
    q: "How long do I need at Meiji Jingu?",
    a: "The shrine's own guidance is about 1 hour for the shrine itself, or about 2 hours if you add the Inner Garden and the museum. It's a walk of about 10 minutes from any entrance to the main shrine buildings, so count that in both directions.",
  },
  {
    q: "Can I take photos at Meiji Jingu?",
    a: "Yes, with limits. The shrine asks visitors not to take photos in front of the main shrine where people are praying, and not to photograph the amulet office. Elsewhere on the grounds, photos for your own use are fine.",
  },
  {
    q: "What is the nearest station to Meiji Jingu?",
    a: "JR Harajuku Station and Meiji-jingumae Station (Tokyo Metro) are by the Harajuku entrance on the south side. Yoyogi and Kita-sando stations are near the Yoyogi entrance on the north side, and Odakyu's Sangubashi Station is near the west entrance.",
  },
];

const MeijiJinguShrineGuide = () => {
  return (
    <Layout>
      <SEO
        title="Meiji Jingu Shrine Guide 2027: Hours, Tips & What to See"
        description="Meiji Jingu shrine guide: official opening hours by month, free entry, museum and Inner Garden fees, etiquette, photo rules and the best station to use."
        canonicalPath="/blog/meiji-jingu-shrine-guide"
        hreflang={[
          { lang: "en", path: "/blog/meiji-jingu-shrine-guide" },
          { lang: "es", path: "/es/blog/santuario-meiji-jingu-tokio" },
          { lang: "x-default", path: "/blog/meiji-jingu-shrine-guide" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Meiji Jingu Shrine Guide" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/tours/meiji-shrine-torii-gate.webp"
          imageAlt="Main courtyard of Meiji Jingu in Tokyo, framed by wooden galleries and trees"
          eyebrow="Tokyo Neighborhoods · Harajuku"
          title="Meiji Jingu Shrine Guide 2027: Hours, Etiquette and What to See"
          subtitle="Tokyo's great forest shrine is free, open every day and right next to Harajuku Station. Here's how to time your visit and what not to miss, from the shrine's own official pages."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "At a Glance", href: "#section-01-glance" },
                { num: "02", label: "Opening Hours", href: "#section-02-hours" },
                { num: "03", label: "What to See", href: "#section-03-see" },
                { num: "04", label: "Etiquette & Rules", href: "#section-04-etiquette" },
                { num: "05", label: "Getting There", href: "#section-05-access" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Meiji Jingu is free and open every day from sunrise to sunset. Plan about an hour, or two with the garden and museum.</h2>
                  <p>
                    <span className="hl-gold">In winter the gates close early: 4:00 PM in December and 4:20 PM in January.</span>
                  </p>
                  <p>
                    Hours, fees and rules below are from Meiji Jingu's official website, checked in December 2026.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  Meiji Jingu (明治神宮) is the Shinto shrine dedicated to <strong className="text-foreground">Emperor Meiji and Empress Shoken</strong>, the emperor who reigned while Japan opened to the world and modernized in the late 19th century, and his consort. It was established in 1920, and it sits inside a forest of about 70 hectares between Harajuku and Yoyogi.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  It's a natural first shrine for many visitors, and a quiet hour here is a good way to see what a Shinto shrine is about before you go on to the crowds of Harajuku and Shibuya.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · At a Glance</span></div>
                <h2 id="section-01-glance" className="scroll-mt-20">
                  Meiji Jingu at a Glance
                </h2>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <tbody>
                      <tr><td className="scenario">Entry to the shrine</td><td>Free, open every day of the year</td></tr>
                      <tr><td className="scenario">Gate hours</td><td>Sunrise to sunset, changes by month (see below)</td></tr>
                      <tr><td className="scenario">Inner Garden (Gyoen)</td><td>¥500 maintenance contribution</td></tr>
                      <tr><td className="scenario">Meiji Jingu Museum</td><td>Adults ¥1,000, high school and younger ¥900, closed Thursdays</td></tr>
                      <tr><td className="scenario">Time needed</td><td>About 1 hour, or 2 hours with the garden and museum</td></tr>
                      <tr><td className="scenario">Nearest stations</td><td>JR Harajuku, Meiji-jingumae (Tokyo Metro)</td></tr>
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The shrine doesn't run its own guided tours and has no place to leave suitcases, so keep large luggage at your hotel or in station lockers.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Opening Hours</span></div>
                <h2 id="section-02-hours" className="scroll-mt-20">
                  Opening Hours by Month
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Meiji Jingu opens its gates at sunrise and closes them at sunset. These are the times on the shrine's official visitor page:
                </p>
                <div className="overflow-x-auto mb-4">
                  <table className="cost-table">
                    <thead>
                      <tr>
                        <th>Month</th>
                        <th>Gates open</th>
                        <th>Gates close</th>
                      </tr>
                    </thead>
                    <tbody>
                      {gateHours.map((h) => (
                        <tr key={h.month}><td className="scenario">{h.month}</td><td>{h.open}</td><td>{h.close}</td></tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">New Year is different:</strong> the shrine stays open all through the night of December 31, and closes later than usual from January 1 to 4.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The shrine notes that some places and facilities inside keep shorter hours, mainly 9:00 AM to 4:00 PM. The goshuin counter, where you can get a shrine seal in a stamp book, is open from 9:00 AM until the gates close.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <strong className="text-foreground">My advice on timing:</strong> go early. The forest path is at its quietest in the first hours after the gates open, and in winter an afternoon visit can feel rushed, because you need about 10 minutes each way between the entrance and the main shrine. If you're in Tokyo over New Year, read my{" "}
                  <Link to="/blog/new-year-in-tokyo" className="text-accent hover:underline">New Year in Tokyo guide</Link>
                  {" "}first: the first days of January bring the biggest crowds of the year to Meiji Jingu.
                </p>

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · What to See</span></div>
                <h2 id="section-03-see" className="scroll-mt-20">
                  What to See at Meiji Jingu
                </h2>
                <h3>The forest and the great torii</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The forest was planted by hand. According to the shrine, about 110,000 volunteers planted trees of 234 kinds donated from all over Japan, and the planners chose each tree for how the forest would look in 100 or 200 years. Because the forest is treated as sacred, nothing is added or taken away, and fallen trees are left to return to the soil. Please stay on the paths: the shrine asks visitors not to go into the woods.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  On the way in you pass the Ootorii, the great wooden gate. The shrine's precinct map gives it a height of 12 m and a width of 17.1 m. Lightning damaged the original gate of 1920 in 1966, and the current one, completed in 1975, is made from a Taiwanese cypress more than 1,500 years old.
                </p>

                <h3>Sake barrels and wine barrels</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Along the south approach you'll see a long wall of straw-wrapped sake barrels. They're decorative and empty, offered every year by a nationwide association of sake brewers. Across from them are barrels of Burgundy wine: in 2006 several wineries in Bourgogne each donated a barrel, and wine has been offered every year since. It's a nod to Emperor Meiji, who brought Western ideas into Japan while keeping Japanese traditions.
                </p>

                <h3>The main shrine, the divine trees and omikuji</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  In the main courtyard, look for the <strong className="text-foreground">Meoto Kusu</strong>, two camphor trees planted when the shrine was founded and joined by a sacred rope. The shrine describes them as a symbol of a good marriage and a popular spot for people hoping to find a partner. Nearby, visitors hang wooden ema plaques with their wishes and thanks.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  <span className="hl-gold">Meiji Jingu's omikuji (fortune slips) cost ¥100 and come with an English translation.</span> Each one is a waka, a short classical poem, by Emperor Meiji or Empress Shoken. The shrine has chosen 30 of their poems for its omikuji.
                </p>

                <h3>The Inner Garden (Gyoen) and Kiyomasa's Well</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The Inner Garden predates the shrine: in the Edo period it belonged to two families of feudal lords, the Kato and the Ii, and later it became an imperial garden. Empress Shoken loved its iris garden, which blooms in June. At the far end is Kiyomasa's Well, a spring that many visitors come to see. Entry is a ¥500 maintenance contribution. The garden is open 9:00 AM to 4:30 PM from March to October and 9:00 AM to 4:00 PM from November to February, with longer hours in June (8:00 AM to 5:00 PM, until 6:00 PM on weekends).
                </p>

                <h3>Meiji Jingu Museum</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The museum shows treasures connected with the Emperor and Empress in changing exhibitions. It's open 10:00 AM to 4:30 PM, with last entry at 4:00 PM, and it closes on Thursdays (unless Thursday is a national holiday) and between exhibitions. Tickets are ¥1,000 for adults and ¥900 for high school students and younger; children below elementary school age enter free.
                </p>

                <InlineCTA
                  message="Want Meiji Jingu explained as you walk? My Shibuya & Harajuku tour includes the shrine, then goes on to Takeshita Street and Shibuya Crossing."
                  linkText="Ask about the Shibuya & Harajuku tour →"
                  href={getTourContactHref("en", "shibuya-harajuku")}
                />

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Etiquette & Rules</span></div>
                <h2 id="section-04-etiquette" className="scroll-mt-20">
                  Shrine Etiquette and House Rules
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  You don't need to be Shinto to visit: the shrine welcomes people of any faith. These are the steps the shrine itself describes:
                </p>
                <ol className="list-decimal pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>At the water basin (temizuya):</strong> rinse your hands, rinse your mouth, then rinse your hands again.</li>
                  <li><strong>At the main shrine:</strong> put your offering in the box and stand straight.</li>
                  <li><strong>Bow twice,</strong> then put your hands together in front of your chest, <strong>clap twice</strong>, and make your prayer with your hands together.</li>
                  <li><strong>Bow once more,</strong> deeply.</li>
                </ol>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  A few house rules from the shrine's official pages are worth knowing before you go:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-6">
                  <li><strong>Photos:</strong> allowed, but not in front of the main shrine where people are praying, and not of the amulet office.</li>
                  <li><strong>Food and drink:</strong> only in the designated areas.</li>
                  <li><strong>Payment:</strong> the restaurants and gift shop take credit cards; the amulet office, the Kaguraden and the goshuin counter don't, so bring some cash.</li>
                  <li><strong>Bicycles:</strong> leave them in the bicycle parking at the entrance.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If you'd like a fuller introduction before your trip, my{" "}
                  <Link to="/blog/japan-temple-shrine-etiquette" className="text-accent hover:underline">temple and shrine etiquette guide</Link>
                  {" "}explains the difference between a Buddhist temple and a Shinto shrine.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Getting There</span></div>
                <h2 id="section-05-access" className="scroll-mt-20">
                  Getting There and Combining It with Harajuku
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The grounds have three main entrances, and the shrine says it's about 10 minutes on foot from each one to the main shrine buildings:
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>Harajuku entrance (south):</strong> next to JR Harajuku Station and Meiji-jingumae Station on the Chiyoda and Fukutoshin lines. This is the classic way in.</li>
                  <li><strong>Yoyogi entrance (north):</strong> closest to Yoyogi and Kita-sando stations.</li>
                  <li><strong>Sangubashi entrance (west):</strong> closest to Sangubashi Station on the Odakyu Line.</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  GO TOKYO, Tokyo's official travel site, lists wheelchair loans, ramps, a wheelchair lift, an elevator and accessible toilets on the grounds.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  The easiest plan is a loop: enter from Harajuku in the morning, visit the shrine, come back out the same way, then walk into Takeshita Street and on to Shibuya. My{" "}
                  <Link to="/blog/shibuya-harajuku-guide" className="text-accent hover:underline">Shibuya and Harajuku guide</Link>
                  {" "}covers that half of the day, and Yoyogi Park, right next door, is a good place for a break.
                </p>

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
                  Sources, checked December 2026: Meiji Jingu official website (How to visit, Q&A, Access, Precinct map, About, Enshrined Kami, Forest, Garden, Omikuji, Etiquette, Meiji Jingu Museum, and the Japanese visitor guide on etiquette and house rules); the Japan Tourism Agency's multilingual description of the Meiji Jingu Inner Garden; GO TOKYO, the official Tokyo travel site (Meiji Jingu page). Hours and fees can change, so check the official pages before you go.
                </p>

                <div className="mt-12">
                  <RelatedTourCards tourIds={["shibuya-harajuku", "asakusa", "custom"]} />
                </div>
              </article>

              <BlogArticleAside
                glance={[
                  { label: "Entry", value: "Free" },
                  { label: "December hours", value: "6:40 AM–4:00 PM" },
                  { label: "Inner Garden", value: "¥500" },
                  { label: "Museum adult", value: "¥1,000" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Meiji Jingu Shrine Guide 2027: Hours, Etiquette and What to See",
          datePublished: "2026-12-22",
          dateModified: "2026-12-27",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/meiji-jingu-shrine-guide" },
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

export default MeijiJinguShrineGuide;
