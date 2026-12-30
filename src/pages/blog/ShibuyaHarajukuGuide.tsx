import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { DiagnosticTrigger } from "@/components/blog/DiagnosticTrigger";
import { neighborhoodFinderConfig } from "@/data/diagnostics/neighborhoodFinder";
import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import { BlogArticleToc, BlogArticleAside } from "@/components/blog/BlogArticleSidebar";
import { GygLink } from "@/components/affiliate/GygLink";
import { AffiliateDisclosure } from "@/components/affiliate/AffiliateDisclosure";

const ShibuyaHarajukuGuide = () => {
  return (
    <Layout>
      <SEO
        title="Shibuya & Harajuku Guide 2027: Beyond the Crossing"
        description="Shibuya Crossing is 5 minutes. Here's what to do with the rest of your day. Best photo spots, hidden streets, and a local guide's walking route."
        canonicalPath="/blog/shibuya-harajuku-guide"
        hreflang={[
          { lang: "en", path: "/blog/shibuya-harajuku-guide" },
          { lang: "es", path: "/es/blog/guia-shibuya-harajuku" },
          { lang: "x-default", path: "/blog/shibuya-harajuku-guide" },
        ]}
      />

      <div className="prose-editorial">

      

            {/* Hero — overlaid title (BlogArticleHero) */}
      <BlogArticleHero
        image="/images/blog/shibuya-harajuku-guide-hero.webp"
        imageAlt="Guide to Shibuya and Harajuku - Tokyo's modern side"
        eyebrow="Tokyo Area Guides"
        title="Shibuya & Harajuku: A Local Guide to Tokyo's Modern Side"
        date="December 2026"
        backHref="/blog"
        backLabel="Back to Blog"
      />

            <section className="py-16">
        <div className="container-section">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
            <BlogArticleToc items={[
          { num: "01", label: "Shibuya Crossing", href: "#section-01-shibuya-crossing" },
          { num: "02", label: "Beyond the Crossing", href: "#section-02-beyond-the-crossing" },
          { num: "03", label: "Harajuku", href: "#section-03-harajuku" },
          { num: "04", label: "Where to Eat", href: "#section-04-where-to-eat" },
          { num: "05", label: "Evening Plans", href: "#section-05-evening-plans" }
            ]} />

            <article>
              <AffiliateDisclosure />

            {/* Introduction */}
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              If Asakusa represents old Tokyo, the temples, the traditions, the quiet rituals of another era, then Shibuya and Harajuku are the city's creative pulse. These neighboring districts sit on the western side of central Tokyo, connected by a short walk or a single train stop, yet each carries a completely different energy. Shibuya is frenetic, commercial, and alive with neon and noise. Harajuku is a place of subcultures, fashion experiments, and architectural statements. Together they form what many visitors picture when they imagine modern Tokyo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              But here's what most travel guides won't tell you: these neighborhoods are constantly evolving. What was trendy last year might be gone today, replaced by something newer, stranger, or more interesting. The Shibuya and Harajuku I guide people through now look quite different from the ones I showed visitors five years ago. Entire blocks have been rebuilt, new complexes have risen, and the youth culture has shifted in ways that only locals can track. This guide covers what's actually worth your time right now, not the outdated advice you'll find recycled across the internet.
            </p>

            {/* Shibuya Crossing */}
            <div className="section-eyebrow"><span>Section 01 · Shibuya Crossing</span></div>
            <h2 id="section-01-shibuya-crossing" className="scroll-mt-20">
              Shibuya Crossing: How to Actually Enjoy It
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Let's start with the obvious. Shibuya Crossing is often called the world's busiest pedestrian intersection, and yes, it lives up to the hype, but only if you experience it correctly. Too many visitors walk across once, take a selfie, and move on. That's missing the point entirely. The scramble crossing is a living piece of urban theater, and the best way to appreciate it is from above before you wade into it yourself.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">The best viewing spots:</strong> The most famous overlook is the Starbucks on the second floor of the Tsutaya building, directly facing the crossing. It's iconic, but expect to wait for a window seat during peak hours. For a view from above, there's Crossing View, the rooftop deck and lounge of the MAGNET by SHIBUYA109 building. It costs ¥1,800 including one drink (10 AM to 10 PM, last entry 9:30 PM), and gives you a wide-angle perspective that photographs beautifully. For the ultimate panorama, Shibuya Sky, the observation deck on top of the Shibuya Scramble Square building, offers a 360-degree view from 229 meters up. Adult tickets cost ¥2,700 online for entry before 3 PM and ¥3,400 from 3 PM, and they go on sale two weeks ahead at midnight Japan time, so <GygLink query="Shibuya Sky" campaign="shibuya-harajuku-guide">book online in advance</GygLink>, especially for sunset slots.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">When to cross:</strong> If you want the full sensory overload, come on a Friday or Saturday evening between 7 and 9 PM. That's when foot traffic peaks and up to 3,000 people flood the intersection every signal change. The neon reflections on the pavement after rain make for especially dramatic photos. Weekday mornings, by contrast, are surprisingly calm. You can cross almost leisurely and see the intersection as the local commuters experience it.
            </p>
            <figure className="my-8">
              <img
                src="/images/blog/shibuya-crossing-guide.webp"
                alt="How to enjoy Shibuya Crossing - best viewing spots"
                className="w-full h-[400px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width={800}
                height={533}
              />
              <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                Shibuya Crossing from above. Up to 3,000 people cross each signal change
              </figcaption>
            </figure>
            <p className="text-muted-foreground leading-relaxed mb-4">
              But the scramble is just the start. Too many people treat the crossing as the destination rather than the gateway. Once you've watched it, crossed it, and captured your photos, the real Shibuya begins in the tangled streets that radiate outward from this famous intersection. That's where this guide really comes in.
            </p>

            {/* Beyond the Crossing */}
            <div className="section-eyebrow"><span>Section 02 · Beyond the Crossing</span></div>
            <h2 id="section-02-beyond-the-crossing" className="scroll-mt-20">
              Beyond the Crossing: Shibuya's Best Kept Secrets
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Most visitors never venture more than a block or two past the crossing, which means they miss the neighborhoods that give Shibuya its real character. Here are the spots I take people on my tours, the places that reward curiosity and a willingness to wander.
            </p>

            <h3>
              Nonbei Yokocho (Drunkard's Alley)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tucked behind the train tracks just a two-minute walk from Shibuya Station's north exit, Nonbei Yokocho is a narrow lane of tiny bars that feels like it belongs in a different decade. Think of it as Shibuya's answer to Shinjuku's Golden Gai: small, atmospheric drinking establishments that seat maybe six to eight people each. The difference is that Nonbei Yokocho is far less touristy and has a more relaxed, welcoming vibe. Some of these bars have been run by the same owners for 40 or 50 years. Evenings are the best time to visit, and don't be afraid to duck into a place that catches your eye. Most welcome newcomers, even those who don't speak Japanese. A simple "osusume kudasai" (your recommendation, please) will get you started.
            </p>

            <h3>
              Center-gai and the Side Streets
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Center-gai (officially renamed "Basketball Street," though nobody calls it that) is Shibuya's main pedestrian shopping street, loud and crowded with fast-food chains and clothing stores. It's worth a walk-through for the atmosphere, but the real finds are on the narrow side streets that branch off it. These smaller alleys hide izakayas with handwritten menus, tiny ramen counters with lines out the door, and vintage clothing shops where you can find one-of-a-kind pieces. The rule of thumb in Shibuya is simple: if a street looks too narrow to bother with, it's probably worth exploring.
            </p>

            <h3>
              Shibuya Stream and the River Area
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              One of Shibuya's most dramatic recent transformations is the area around the Shibuya River, south of the station. The Shibuya Stream complex opened in 2018 and turned what was a hidden, concrete-covered waterway into an open-air riverside promenade with restaurants, cafes, and public seating areas. It's where office workers eat lunch and where couples stroll on weekend afternoons. The vibe is completely different from the chaos of the crossing: modern, relaxed, almost European in feel. Follow the river walk south and you'll find yourself in a surprisingly quiet residential area that most tourists have no idea exists.
            </p>

            <h3>
              Dogenzaka: More Than Its Reputation
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Dogenzaka is the sloping street that leads up the hill from the crossing, and it has a reputation as Shibuya's love hotel district. That reputation is deserved (you'll see plenty of colorful facades with hourly rates), but Dogenzaka is also home to some of the best vintage and secondhand clothing shops in Tokyo. Stores like Ragtag, Flamingo, and dozens of smaller independent shops sell everything from designer labels at a fraction of retail to perfectly curated vintage Americana. If you're into fashion or thrifting, Dogenzaka is worth an afternoon of browsing. The love hotels, by the way, are a fascinating part of Japanese urban culture in their own right, and I'm happy to explain their history and social role on tour. It's more interesting than you might expect.
            </p>
            <figure className="my-8">
              <img
                src="/images/blog/ragtag-daikanyama-vintage.webp"
                alt="RAGTAG used select shop storefront — one of Tokyo's best vintage clothing destinations"
                className="w-full h-[400px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width={800}
                height={533}
              />
              <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                RAGTAG, one of Tokyo's top vintage and secondhand designer shops in the Shibuya area
              </figcaption>
            </figure>

            <InlineCTA message="Want to explore Shibuya and Harajuku with a local guide?" href="/tours/shibuya-harajuku" />

            {/* Harajuku */}
            <div className="section-eyebrow"><span>Section 03 · Harajuku</span></div>
            <h2 id="section-03-harajuku" className="scroll-mt-20">
              Harajuku: More Than Takeshita Street
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Harajuku is synonymous with Japanese youth culture, and for many visitors it's the neighborhood they're most excited to see. But Harajuku is much more than the single street most people visit. Let me break down what's here and how to make the most of it.
            </p>

            <h3>
              Takeshita Street: A Reality Check
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Takeshita-dori is the famous 350-meter street that runs from Harajuku Station east to Meiji-dori, closed to cars every day from 11 AM to 6 PM. It's colorful, loud, and packed with crepe shops, bubble tea stands, costume stores, and kawaii merchandise. Here's my honest assessment: it's very crowded and very touristy, but it's still fun. The key is managing your expectations. This isn't an "authentic local secret." It's a spectacle, and spectacles have their own value. Visit on a weekday morning if you want to actually move freely, or brave the weekend crowds if you want the full experience. Either way, give yourself about 30 to 45 minutes. That's enough to soak it in without the sensory overload becoming exhausting.
            </p>

            <figure className="my-8">
              <img
                src="/images/tours/harajuku-takeshita-street.webp"
                alt="Entrance arch of Takeshita Street in Harajuku with crowds of visitors"
                className="w-full h-[400px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width={800}
                height={533}
              />
              <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                The entrance to Takeshita Street, across from Harajuku Station
              </figcaption>
            </figure>
            <h3>
              Cat Street: The Real Fashion Street
            </h3>
            <figure className="my-8">
              <img
                src="/images/blog/daikanyama-street-scene.webp"
                alt="Quiet backstreet in the Daikanyama and Cat Street area with independent shops"
                className="w-full h-[400px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width={800}
                height={533}
              />
              <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                The relaxed backstreets around Cat Street — a world away from Takeshita's crowds
              </figcaption>
            </figure>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Running from the Omotesando area toward Shibuya, one block off the main avenue, Cat Street (Kyu-Shibuyagawa Yuhodo) is where Harajuku's fashion-conscious locals actually shop. Built along a former riverbed, it's a winding, tree-lined street with independent boutiques, designer flagship stores, vintage shops, and some of the best coffee in the area. The atmosphere is completely different from Takeshita: relaxed, curated, and genuinely stylish. This is where Japanese streetwear brands test new concepts, where up-and-coming designers open their first shops, and where you'll spot fashion-forward locals putting together outfits that wouldn't look out of place in a magazine. If you only have time for one Harajuku street, make it Cat Street.
            </p>

            <h3>
              Omotesando: An Architecture Walk
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Omotesando is the tree-lined boulevard that runs from Harajuku toward Aoyama, and it's one of the most architecturally significant streets in the world. Nearly every major luxury brand has commissioned a world-class architect for their flagship store here. Tadao Ando designed the Omotesando Hills complex, with its signature spiraling concrete ramp. Toyo Ito wrapped one building, built for Tod's and bought by Kering in 2020, in concrete branches that echo the avenue's zelkova trees. The Dior building by SANAA shimmers like a translucent curtain. Even if you have no interest in shopping, walking Omotesando as an open-air architecture gallery is a remarkable experience. I always tell visitors to look up. The building facades tell stories that the storefronts at ground level never reveal.
            </p>

            <figure className="my-8">
              <img
                src="/images/blog/meiji-shrine-forest.webp"
                alt="Forest path at Meiji Shrine - quiet escape near Harajuku"
                className="w-full h-[400px] object-cover rounded-lg shadow-md"
                loading="lazy"
                width={800}
                height={533}
              />
              <figcaption className="mt-2 text-sm text-muted-foreground text-center">
                The forested approach to Meiji Shrine, a world away from Harajuku's crowds
              </figcaption>
            </figure>
            <h3>
              Meiji Shrine: A Peaceful Contrast
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Just a five-minute walk from the neon chaos of Takeshita Street, Meiji Shrine (Meiji Jingu) sits inside a 170-acre forested park that feels like an entirely different world. Dedicated to Emperor Meiji and Empress Shoken, the shrine is one of Tokyo's most important Shinto sites. The transition from Harajuku's pop culture excess to the shrine's towering torii gates and gravel paths is one of the most dramatic contrasts in all of Tokyo, and it perfectly captures what makes this city so endlessly fascinating. Arrive early in the morning for the most serene experience, and keep an eye out for traditional wedding processions on weekends. My{" "}
              <Link to="/blog/meiji-jingu-shrine-guide" className="text-accent hover:underline">Meiji Jingu shrine guide</Link>
              {" "}has the official opening hours by month, the fees and the shrine's etiquette.
            </p>

            <h3>
              Yoyogi Park: Tokyo's Living Room
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Adjacent to Meiji Shrine, Yoyogi Park is where Tokyo comes to relax, rehearse, and perform. On weekends especially, you'll find street musicians, dance crews practicing choreography, cosplayers posing for photos, and families having picnics on the grass. During cherry blossom season it's one of the most popular hanami (flower viewing) spots in the city. The park is free, open, and offers a completely different perspective on Tokyo life, one that's less about consumption and more about community. Bring a blanket and something to drink, and just sit for a while. You'll see a side of Tokyo that most itineraries never mention.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you want to experience all of this with a local who can connect the dots and share the stories behind what you're seeing, our{" "}
              <Link to="/tours/shibuya-harajuku" className="text-accent hover:underline">
                Shibuya & Harajuku Walking Tour
              </Link>{" "}
              covers these neighborhoods in depth, from hidden backstreets to cultural context that transforms a simple walk into a real understanding of modern Tokyo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Trying to decide whether to prioritize Shibuya, Harajuku, or add Shinjuku to the same day? I break down the time allocation and sequencing in{" "}
              <Link to="/blog/harajuku-vs-shibuya-vs-shinjuku" className="text-accent hover:underline">
                Harajuku vs Shibuya vs Shinjuku: Which Fits Your Trip
              </Link>.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              And if the question on your mind is what guided time actually costs before you commit to anything, I publish my rates and what shapes them in{" "}
              <Link to="/blog/tokyo-private-tour-guide-cost" className="text-accent hover:underline">
                what a private tour guide in Tokyo costs
              </Link>.
            </p>

            {/* Where to Eat */}
            <div className="section-eyebrow"><span>Section 04 · Where to Eat</span></div>
            <h2 id="section-04-where-to-eat" className="scroll-mt-20">
              Where to Eat
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              One of the best things about Shibuya and Harajuku is the sheer density of food options, ranging from cheap street snacks to world-class dining. Here are my recommendations for visitors who want to eat well without relying on Google's top results (which tend to steer you toward tourist traps).
            </p>

            <h3>
              Harajuku Street Food: The Classics
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Harajuku crepes are a Tokyo institution. The thin, folded crepes stuffed with whipped cream, fresh fruit, chocolate, and ice cream have been a Takeshita Street staple since the 1970s. Marion Crepes and Angels Heart are the originals, and they're still good. Cotton candy shops have exploded in popularity in recent years, with shops offering massive, colorful clouds of spun sugar that are as much about the Instagram photo as the taste. They're fun, ephemeral, and perfectly Harajuku. For something more substantial, the side streets around Takeshita hide excellent takoyaki (octopus ball) stands and small curry shops that cater to hungry locals rather than tourists.
            </p>

            <h3>
              Shibuya Ramen and Beyond
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Shibuya has some genuinely outstanding ramen shops, but the best ones are rarely the most visible. Look for the places with short lines of Japanese office workers at lunchtime. That's your signal. If you're heading to Shinjuku next, Fuunji, about five minutes on foot from Shinjuku Station's south exit, is legendary for its tsukemen (dipping noodles) with a rich, concentrated broth. For something different, the back streets behind Shibuya 109 hide excellent gyudon counters, standing soba shops, and hole-in-the-wall curry joints where a filling lunch costs under 1,000 yen. The Omotesando back streets, especially in the direction of Aoyama, are home to some of the most charming lunch cafes in Tokyo. These small, independently run spots serve beautiful set lunches (teishoku) with seasonal ingredients, often in spaces that feel more like someone's living room than a restaurant. Expect to pay 1,500 to 2,500 yen for a lunch that would cost three times as much in the main shopping areas.
            </p>

            {/* Evening Plans */}
            <div className="section-eyebrow"><span>Section 05 · Evening Plans</span></div>
            <h2 id="section-05-evening-plans" className="scroll-mt-20">
              Evening Plans
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Shibuya transforms after dark. The neon intensifies, the crowds shift from shoppers to revelers, and the energy of the neighborhood changes completely. If you want to experience Tokyo nightlife, Shibuya is one of the best starting points, and here's how to do it safely and enjoyably.
            </p>

            <h3>
              Shibuya Nightlife Starting Points
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              For a relaxed evening, start at Nonbei Yokocho (the alley I mentioned earlier) or one of the craft beer bars near the station. Shibuya has an excellent craft beer scene, with spots like Goodbeer Faucets offering Japanese and international microbrews in stylish settings. If you're looking for something livelier, the streets around Center-gai have dozens of izakayas where you can order rounds of drinks and small plates in the classic Japanese drinking style. For clubbing, Shibuya is home to some of Tokyo's most iconic venues, though the scene starts late, typically after midnight.
            </p>

            <h3>
              Safe Bar-Hopping Tips for Tourists
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tokyo is one of the safest cities in the world for nightlife, but a few common-sense tips will improve your experience. Keep your drinks inside the bars: drinking on the streets around Shibuya Station is banned every day from 6 PM to 5 AM. Stick to places with visible menus and posted prices. This avoids any surprise charges. Be cautious of touts on the street who invite you to "special" bars; the legitimate places don't need to recruit customers from the sidewalk. Many smaller bars have a table charge (otoshi) of 300 to 500 yen per person, which typically includes a small appetizer. This is standard practice, not a scam. If you're unsure about a place, ask your hotel concierge or look for spots with reviews in English on Google Maps.
            </p>

            <h3>
              Last Train: Know Your Limits
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The most important piece of nightlife advice I give to every visitor: know your last train time. Most train and subway lines stop running between midnight and 12:30 AM, with the last departures from Shibuya Station varying by line and direction. Miss the last train and you're looking at either an expensive taxi ride (3,000 to 10,000 yen depending on distance), staying out until the first trains resume around 5 AM, or finding a manga cafe or capsule hotel for a few hours. The first option costs money, the second costs energy, and the third is an adventure in itself. My recommendation: set an alarm for 11:30 PM. That gives you a comfortable buffer to finish your drink, say goodbye, and make it to the platform without sprinting. If you decide to stay out all night, Shibuya has plenty of 24-hour establishments. Just pace yourself.
            </p>

            {/* CTA */}
            <div className="bg-secondary/50 rounded-lg p-8 mt-12">
              <h2>
                Want to explore Shibuya and Harajuku with a local who knows every backstreet?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                From hidden vintage shops to the stories behind Omotesando's architectural masterpieces, our walking tour brings these neighborhoods to life in ways a guidebook never can. Let a licensed local guide show you the Shibuya and Harajuku that most visitors never see.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/tours/shibuya-harajuku" className="btn-accent">
                  Book Our Shibuya & Harajuku Tour
                </Link>
                <Link to="/contact" className="btn-outline">
                  Ask a Question
                </Link>
              </div>
            </div>
          
            </article>

            <BlogArticleAside />
          </div>
        </div>
      </section>

      <DiagnosticTrigger config={neighborhoodFinderConfig} />

      <RelatedTourCards tourIds={["custom"]} showViewAll />

      {/* BlogPosting Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Shibuya & Harajuku: A Local Guide to Tokyo's Modern Side",
            "description": "Explore Shibuya and Harajuku like a local. Insider tips on Shibuya Crossing, Takeshita Street, hidden cafes, and the best photo spots from a licensed guide.",
            "author": {
              "@type": "Person",
              "name": "Manabu",
            },
            "datePublished": "2026-02-25",
            "dateModified": "2026-12-31",
            "publisher": {
              "@type": "Organization",
              "name": "Tanuki Tabi Travel",
              "url": "https://tanuki-tabi-travel.com",
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://tanuki-tabi-travel.com/blog/shibuya-harajuku-guide",
            },
          }),
        }}
      />
    </div>

      </Layout>
  );
};

export default ShibuyaHarajukuGuide;
