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
    q: "When is Setsubun in 2027?",
    a: "Setsubun falls on Wednesday, February 3, 2027, the day before Risshun, the traditional first day of spring, which is February 4. Those dates come from the National Astronomical Observatory of Japan's 2027 calendar. Temples and shrines in Tokyo hold their bean-throwing ceremonies on Setsubun itself.",
  },
  {
    q: "Is it free to watch the bean-throwing?",
    a: "The listings I checked for Senso-ji, Zojoji and Kanda Myojin don't mention a fee to watch, and the grounds of all three are open to visitors without a ticket.",
  },
  {
    q: "What time does the bean-throwing start?",
    a: "Each place sets its own schedule, and the 2027 times weren't published when I checked in December 2026. In 2026, Senso-ji had processions at about 11:30 AM and 1:30 PM and its celebrity bean-throwing at about 4:00 PM, Zojoji's ceremony started at 12:20 PM and Kanda Myojin's at 2:00 PM. Check the official pages close to the day.",
  },
  {
    q: "Why does Senso-ji not say \"Oni wa soto\"?",
    a: "At most places people shout \"Oni wa soto, fuku wa uchi\" (demons out, good fortune in). At Senso-ji the call is \"Senshu banzei, fuku wa uchi\" (long life, good fortune in), because demons are believed unable to stand before Kannon, the Buddhist deity the temple is dedicated to.",
  },
  {
    q: "Is Setsubun a public holiday?",
    a: "No. Setsubun is a traditional seasonal day, not a national holiday, so shops, offices and trains run as usual. On February 3, 2027, a Wednesday, the ceremonies will fall on a regular working day.",
  },
];

const SetsubunInTokyo = () => {
  return (
    <Layout>
      <SEO
        title="Setsubun in Tokyo 2027: Bean-Throwing at Temples & Shrines"
        description="Setsubun is February 3, 2027. Where to watch bean-throwing in Tokyo (Senso-ji, Zojoji, Kanda Myojin), with 2026 times, the customs and how to get there."
        canonicalPath="/blog/setsubun-in-tokyo"
        hreflang={[
          { lang: "en", path: "/blog/setsubun-in-tokyo" },
          { lang: "x-default", path: "/blog/setsubun-in-tokyo" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Setsubun in Tokyo 2027" },
        ]}
      />

      <div className="prose-editorial">
        <BlogArticleHero
          image="/images/blog/asakusa-sensoji-pagoda.webp"
          imageAlt="The five-storied pagoda at Senso-ji temple in Asakusa, Tokyo"
          eyebrow="Seasonal · February"
          title="Setsubun in Tokyo 2027: Where to See the Bean-Throwing"
          subtitle="On February 3, temples and shrines across Tokyo throw roasted beans to chase out bad luck before spring. Here's what happens, where I'd go to watch it and how to plan the day."
          date="December 2026"
          backHref="/blog"
          backLabel="Back to Blog"
        />

        <section className="py-16">
          <div className="container-section">
            <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
              <BlogArticleToc items={[
                { num: "01", label: "What Is Setsubun", href: "#section-01-what-is-setsubun" },
                { num: "02", label: "Senso-ji", href: "#section-02-sensoji" },
                { num: "03", label: "Zojoji", href: "#section-03-zojoji" },
                { num: "04", label: "Kanda Myojin", href: "#section-04-kanda" },
                { num: "05", label: "Planning Tips", href: "#section-05-planning" },
                { num: "06", label: "FAQ", href: "#section-06-faq" },
              ]} />

              <article>
                <div className="quick-decision">
                  <p className="qd-eyebrow">Quick answer</p>
                  <h2>Setsubun is on Wednesday, February 3, 2027, and Tokyo's big bean-throwing ceremonies happen that day.</h2>
                  <p>
                    <span className="hl-gold">For one easy visit, go to Senso-ji in Asakusa, where celebrities connected to Asakusa throw beans (around 4 PM in 2026) and the call is "fortune in" with no "demons out".</span>
                  </p>
                  <p>
                    The 2027 schedules weren't published yet when I checked the official listings in December 2026. The times below are from 2026 and give you an idea of the usual pattern. Check each official page from January before you plan around a time.
                  </p>
                </div>

                <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                  If you're in Tokyo in early February, you can see one of Japan's oldest seasonal customs. On <strong className="text-foreground">Setsubun</strong> (節分), people throw roasted soybeans to drive out bad luck and invite good fortune for the year ahead. At home it's a small family ritual. At the big temples and shrines it becomes a public ceremony, with processions, music and crowds reaching up for beans thrown from a stage.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  This guide covers three well-known places in central Tokyo that publish their Setsubun details through Tokyo's official tourism site, GO TOKYO. They aren't the only ones, but they're easy to reach and each has its own character.
                </p>

                {/* Section 01 */}
                <div className="section-eyebrow"><span>Section 01 · What Is Setsubun</span></div>
                <h2 id="section-01-what-is-setsubun" className="scroll-mt-20">
                  What Is Setsubun?
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  Setsubun means "seasonal division". Today the name is used for the day before <strong className="text-foreground">Risshun</strong> (立春), the first day of spring in the old calendar. In 2027, Risshun falls on February 4, so Setsubun is <strong className="text-foreground">February 3</strong>, according to the National Astronomical Observatory of Japan.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The main custom is <strong className="text-foreground">mamemaki</strong> (豆まき), bean-throwing. People throw roasted soybeans while calling "Oni wa soto, fuku wa uchi!", which means "Demons out, good fortune in!" In many homes a parent puts on a paper <em>oni</em> (demon) mask and the children throw beans at them. Many people also eat roasted beans, one for each year of their age, for good health.
                </p>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  You'll also see <strong className="text-foreground">ehomaki</strong> (恵方巻), thick sushi rolls, piled up in supermarkets and convenience stores in the days before. The custom is to eat one whole, in silence, facing the year's lucky direction, which in 2027 is north-northwest according to the traditional calendar. It's an easy, cheap way to join in even if you can't get to a ceremony.
                </p>

                {/* Section 02 */}
                <div className="section-eyebrow"><span>Section 02 · Senso-ji</span></div>
                <h2 id="section-02-sensoji" className="scroll-mt-20">
                  Senso-ji, Asakusa: Celebrities and a Different Chant
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Senso-ji</strong> (浅草寺), Tokyo's oldest temple, holds its <strong className="text-foreground">Setsubun-e</strong> (節分会) on February 3. GO TOKYO says Senso-ji was the first temple to hold Setsubun for ordinary people, and its scale is described in <em>Edo Meisho Zue</em>, an illustrated Edo-period guidebook.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>2026 schedule:</strong> Processions at about 11:30 AM and 1:30 PM, each followed by a Buddhist service, bean-throwing and the Fukuju-no-mai dance of the seven lucky gods</li>
                  <li><strong>Celebrity bean-throwing:</strong> About 4:00 PM in 2026, hosted by the Asakusa Tourism Federation, with entertainers and public figures connected to Asakusa</li>
                  <li><strong>The chant:</strong> "Senshu banzei, fuku wa uchi" (long life, good fortune in). There's no "demons out", because demons are believed unable to stand before Kannon, the deity of the temple</li>
                  <li><strong>Getting there:</strong> About 5 minutes on foot from Asakusa Station (Tokyo Metro Ginza Line, Tobu Skytree Line, Tsukuba Express), or from Exit A4 on the Toei Asakusa Line</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Asakusa is where my guiding roots are. The celebrity session in the late afternoon is the one that draws the crowds, so if you'd rather see the ceremony with more room, aim for one of the earlier sessions. My{" "}
                  <Link to="/blog/asakusa-guide" className="text-accent hover:underline">Asakusa guide</Link>
                  {" "}has ideas for the rest of the day.
                </p>

                <InlineCTA
                  message="In Tokyo on February 3 and want to see Setsubun at Senso-ji with someone who can explain what's going on?"
                  linkText="Ask about an Asakusa tour →"
                  href={getTourContactHref("en", "asakusa")}
                />

                {/* Section 03 */}
                <div className="section-eyebrow"><span>Section 03 · Zojoji</span></div>
                <h2 id="section-03-zojoji" className="scroll-mt-20">
                  Zojoji, Shiba: Bean-Throwing Under Tokyo Tower
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Zojoji</strong> (増上寺) is a large temple in Shiba Park with Tokyo Tower rising right behind it. Its <strong className="text-foreground">Setsubun Tsuina-shiki</strong> (節分追儺式), a ceremony to drive away misfortune, starts with a procession in front of the Sangedatsumon, the temple's great wooden gate and an Important Cultural Property.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>2026 start:</strong> 12:20 PM</li>
                  <li><strong>What happens:</strong> Men and women born in a year of the current zodiac animal (<em>toshi-otoko</em> and <em>toshi-onna</em>) lead the procession in traditional <em>kamishimo</em> dress, followed by preschool children. Rice cakes are pounded on a stage, the children act out a small demon play with beans, and then sumo wrestlers, athletes and entertainers do the main bean-throwing</li>
                  <li><strong>Getting there:</strong> About 3 minutes from Exit A1 of Onarimon Station (Toei Mita Line), about 7 minutes from Exit A6 of Daimon Station (Toei Oedo and Asakusa lines), or about 15 minutes from JR Hamamatsucho Station</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  If your trip doesn't match a sumo tournament, this is a chance to see sumo wrestlers outside one (they took part in 2026). Tokyo Tower is a short walk away, so it's easy to make an afternoon of it.
                </p>

                {/* Section 04 */}
                <div className="section-eyebrow"><span>Section 04 · Kanda Myojin</span></div>
                <h2 id="section-04-kanda" className="scroll-mt-20">
                  Kanda Myojin: Demons, Lucky Gods and an Archery Rite
                </h2>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  <strong className="text-foreground">Kanda Myojin</strong> (神田明神) is a Shinto shrine between Ochanomizu and Akihabara. Its <strong className="text-foreground">Setsubun-sai</strong> (節分祭) bean-throwing ceremony is one of the most theatrical: a red demon and a blue demon walk in the procession with Daikoku and Ebisu, two of the lucky gods.
                </p>
                <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
                  <li><strong>2026 start:</strong> 2:00 PM</li>
                  <li><strong>What happens:</strong> Before the beans fly, priests dressed as ancient warriors perform the <em>meigen no gi</em> (鳴弦の儀), a bow rite in which priests mime shooting arrows toward the northeast and southwest, the directions demons are said to come from. Then men and women born in a year of the current zodiac animal throw beans from a special stage</li>
                  <li><strong>Getting there:</strong> About 5 minutes on foot from Ochanomizu Station (JR or Tokyo Metro Marunouchi Line), about 5 minutes from Exit B1 of Shin-Ochanomizu Station (Tokyo Metro Chiyoda Line), or about 7 minutes from Akihabara Station (JR or Tokyo Metro Hibiya Line)</li>
                </ul>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  GO TOKYO notes that this ceremony draws big crowds. Akihabara is right next door if you'd like to pair old and new Tokyo in one afternoon.
                </p>

                {/* Section 05 */}
                <div className="section-eyebrow"><span>Section 05 · Planning Tips</span></div>
                <h2 id="section-05-planning" className="scroll-mt-20">
                  Planning Your Setsubun Day
                </h2>
                <h3>Check the times in January</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  The schedules above are from 2026. Temples and shrines usually announce the new year's program in January, and GO TOKYO also lists the main events. In 2027, February 3 is a Wednesday.
                </p>
                <h3>Crowds and catching beans</h3>
                <p className="text-muted-foreground leading-relaxed mb-4">
                  When the beans are thrown, the crowd surges forward. If you're with small children or elderly parents, stand toward the back or the side, where you can still see. Keep your phone and bag secure, and don't push to catch beans: the ceremony is just as good to watch.
                </p>
                <h3>Pick one, maybe two</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  Seeing all three would mean rushing across the city through crowds. One relaxed visit plus some time in the neighborhood is more enjoyable. If you're in Tokyo for the season more broadly, my{" "}
                  <Link to="/blog/tokyo-plum-blossoms" className="text-accent hover:underline">plum blossom guide</Link>
                  {" "}covers what's in bloom in February, and my{" "}
                  <Link to="/blog/japan-temple-shrine-etiquette" className="text-accent hover:underline">temple and shrine etiquette guide</Link>
                  {" "}explains how to visit politely.
                </p>

                <InlineCTA
                  message="Planning a February trip and want a day built around Setsubun and old Tokyo?"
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
                  { label: "Date", value: "Wed, Feb 3, 2027" },
                  { label: "Easiest spot", value: "Senso-ji" },
                  { label: "Sumo (2026)", value: "Zojoji" },
                  { label: "Cost to watch", value: "No fee listed" },
                ]}
              />
            </div>
          </div>
        </section>

        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: "Setsubun in Tokyo 2027: Where to See the Bean-Throwing",
          datePublished: "2026-12-12",
          dateModified: "2026-12-12",
          author: { "@type": "Person", name: "Manabu", jobTitle: "Licensed Tour Guide" },
          publisher: { "@type": "Organization", name: "Tanuki Tabi Travel" },
          mainEntityOfPage: { "@type": "WebPage", "@id": "https://tanuki-tabi-travel.com/blog/setsubun-in-tokyo" },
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

export default SetsubunInTokyo;
