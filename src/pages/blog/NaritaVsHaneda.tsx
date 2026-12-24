import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { RelatedTourCards } from "@/components/blog/RelatedTourCards";
import { InlineCTA } from "@/components/blog/InlineCTA";
import { GuideInsiderNote } from "@/components/blog/GuideInsiderNote";
import manabuPortrait from "@/assets/About_page_Manabu_team_photo.webp";

// Fares, times and rules from each operator's official pages, checked December 22–24, 2026
// (see the sources note at the end of the article). Used for the visible FAQ and the JSON-LD.
const faqs = [
  {
    q: "Which Tokyo airport is better for low-cost airlines?",
    a: "Narita. Jetstar Japan uses Narita Terminal 3, and Peach and ZIPAIR use Terminal 1. Some low-cost flights also use Haneda, so check the airport code on your ticket: NRT is Narita and HND is Haneda.",
  },
  {
    q: "Can I fly into Haneda and out of Narita?",
    a: "Yes, and it's often smart. A popular combination is to fly into Haneda, for a smooth arrival with jet lag, and out of Narita on a cheaper flight home. Compare the total ticket price, and allow more time to get to Narita on your last day.",
  },
  {
    q: "What's the fastest way from Narita to central Tokyo?",
    a: "The Keisei Skyliner. It reaches Nippori in as little as 36 minutes and Keisei Ueno in 41 for ¥2,470, with three trains an hour. For Tokyo Station, the Narita Express takes 53 minutes at its fastest, with no transfer.",
  },
  {
    q: "What's the cheapest way from Haneda to central Tokyo?",
    a: "The Keikyu Line to Shinagawa, ¥327 with an IC card, where you change to the JR Yamanote Line. With luggage, the Airport Limousine Bus to Shinjuku Station is ¥1,400 with no transfer, and the timetable allows 40 to 55 minutes from Terminal 3.",
  },
  {
    q: "Does Visit Japan Web shorten the immigration line?",
    a: "It can help, but don't count on a fixed time. You enter your immigration and customs information online before you fly, and use the QR code on arrival instead of paper forms. At Haneda Terminals 2 and 3 and at Narita, you can scan it with your passport at a joint kiosk and then use the immigration booth for kiosk users. You still see an immigration officer, and the wait depends on the hour. Narita Airport's website shows the current estimated waits.",
  },
  {
    q: "What's the best option with heavy luggage?",
    a: "The Airport Limousine Bus from either airport: your bags go in the underside compartment, and it stops at Shinjuku Station and several big hotels. Or send your suitcases ahead: Yamato Transport's airport counters deliver to Tokyo hotels, and for a large suitcase (160 size) its airport-delivery page shows about ¥2,400 to ¥3,000 from Haneda and ¥3,580 from Narita. You travel light on the train.",
  },
  {
    q: "When is a taxi actually worth it?",
    a: "From Haneda, often: the flat fare is ¥9,000 to Shinjuku or ¥7,600 to Chiyoda, plus tolls, and it's higher between 10 PM and 5 AM. From Narita, rarely: the fixed fare to Shinjuku is ¥31,500 to ¥32,500 plus tolls, so it only starts to make sense for a full car going to one hotel.",
  },
  {
    q: "Is Haneda Airport open 24 hours?",
    a: "Terminal 3, the international terminal, is generally open 24 hours, and passengers who have used or are about to use an international flight can stay inside overnight. Terminals 1 and 2 close at night. If you'd rather sleep in a bed, there's a hotel inside Terminal 3.",
  },
];

const NaritaVsHaneda = () => {
  return (
    <Layout>
      <SEO
        title="Narita vs Haneda: Which Tokyo Airport Is Better in 2027?"
        description="Haneda is closer and cheaper to reach; Narita has more low-cost airlines. A licensed Tokyo guide compares fares, last trains, taxis and arrival logistics."
        canonicalPath="/blog/narita-vs-haneda"
        hreflang={[
          { lang: "en", path: "/blog/narita-vs-haneda" },
          { lang: "es", path: "/es/blog/narita-vs-haneda" },
          { lang: "x-default", path: "/blog/narita-vs-haneda" },
        ]}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Blog", path: "/blog" },
          { name: "Narita vs Haneda" },
        ]}
      />

      <div className="prose-editorial">
      {/* Hero with overlaid title — Plan A overlay */}
      <section className="relative w-full h-[540px] md:h-[620px] lg:h-[660px] overflow-hidden">
        <img
          src="/images/blog/shinkansen-n700-tokyo-station.webp"
          alt="Tokyo arrival — the moment that sets up your entire trip"
          className="absolute inset-0 w-full h-full object-cover"
          loading="eager"
          fetchpriority="high"
          width={1600}
          height={900}
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/15"
          aria-hidden="true"
        />

        {/* Floating breadcrumb */}
        <div className="absolute top-6 left-0 right-0 z-10">
          <div className="container-section">
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-white/85 hover:text-white transition-colors backdrop-blur-sm bg-black/25 px-3 py-1.5 rounded-md"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Blog
            </Link>
          </div>
        </div>

        {/* Bottom-aligned hero text */}
        <div className="relative h-full container-section flex flex-col justify-end pb-14 md:pb-16">
          <div className="max-w-3xl">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-accent mb-4">
              Planning Your Trip · Tokyo
            </p>
            <h1
              className="text-white"
              style={{ textShadow: "0 2px 32px rgba(0,0,0,0.45)" }}
            >
              Narita vs Haneda: Which Tokyo Airport Is Actually Better in 2027?
            </h1>
            <p className="mt-6 text-xl text-white/85 leading-relaxed max-w-2xl">
              Haneda is closer and cheaper to reach. Narita has more low-cost airlines. A licensed Tokyo guide compares fares, last trains, taxis and arrival logistics.
            </p>
            <div className="mt-7 flex items-center flex-wrap gap-x-1 gap-y-2 text-sm text-white/75">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                By Manabu, Licensed Tour Guide
              </span>
              <span className="meta-dot-light"></span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Last updated December 2026
              </span>
              <span className="meta-dot-light"></span>
              <span>10 min read</span>
            </div>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16">
        <div className="container-section">
          <div className="grid grid-cols-1 lg:grid-cols-[200px_minmax(0,720px)_220px] gap-y-10 lg:gap-x-9 mx-auto max-w-3xl lg:max-w-[1180px]">
            {/* Left: Sticky TOC */}
            <aside className="article-toc hidden lg:block">
              <p className="toc-label">On this page</p>
              <a href="#section-verdict"><span className="toc-num">01</span><span>Quick verdict</span></a>
              <a href="#section-distance"><span className="toc-num">02</span><span>Distance & baseline</span></a>
              <a href="#section-narita-access"><span className="toc-num">03</span><span>Narita access</span></a>
              <a href="#section-haneda-access"><span className="toc-num">04</span><span>Haneda access</span></a>
              <a href="#section-hidden"><span className="toc-num">05</span><span>Hidden factors</span></a>
              <a href="#section-exception"><span className="toc-num">06</span><span>When Narita works</span></a>
              <a href="#section-cost"><span className="toc-num">07</span><span>The real cost</span></a>
              <a href="#section-faq"><span className="toc-num">08</span><span>FAQ</span></a>
            </aside>

            {/* Middle: Article */}
            <article id="quick-decision">
            {/* Quick Decision — Plan A module */}
            <div className="quick-decision">
              <p className="qd-eyebrow">Quick decision</p>
              <h2>If your flight lets you choose, pick Haneda.</h2>
              <p>
                <span className="hl-gold">It's roughly 15 km from central Tokyo, against 50 to 60 km for Narita.</span> The train to Shinagawa costs ¥327 with an IC card, the Monorail to Hamamatsucho ¥519, and the Limousine Bus to Shinjuku ¥1,400, against ¥3,600 from Narita.
              </p>
              <p>
                The catch: Narita is the base for low-cost airlines like Jetstar Japan, Peach and ZIPAIR, so the cheapest ticket often lands there. If yours does, the Skyliner reaches Nippori in as little as 36 minutes and Ueno in 41, so the time penalty is smaller than most travelers expect.
              </p>
            </div>

            {/* Temporary service notice: remove once Keisei, Toei and Keikyu report normal through service. */}
            <div className="bg-secondary/50 rounded-lg p-5 mb-8" role="note">
              <p className="text-muted-foreground leading-relaxed">
                <strong className="text-foreground">Train disruption, checked on the morning of December 25, 2026:</strong> after a derailment on the Keisei Oshiage Line on December 23, the Toei Asakusa Line isn't running between Asakusabashi and Oshiage (this includes Asakusa Station), and through trains between the Keisei, Asakusa and Keikyu lines are suspended. Keisei says Access Express trains are turning back at Shin-Kamagaya or Keisei Takasago, and that Skyliner trains may be delayed or cancelled. Keikyu trains to and from Haneda may also be delayed or cancelled. On December 24, Keisei said it was aiming to reopen the line on December 25 or 26. Check the operators' service pages before you travel.
              </p>
            </div>

            <p className="text-muted-foreground mb-4">
              "Should I fly into Narita or Haneda?" I get this question from almost every client before their Tokyo trip — usually along with screenshots of two flight options that differ by ¥15,000. The answer isn't just about the airport. It's about <strong className="text-foreground">what happens in the first three hours after your plane lands.</strong>
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              I've met clients at arrivals gates at both airports for years, and I can tell you the arrival-day mistake is almost always the same: people optimize for flight price and ignore transit cost, jet lag, and what Tokyo's rail system does around midnight. This article fixes that.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Below are the operators' own fares and times, checked in December 2026, and the tradeoffs that actually matter when you're tired and dragging two suitcases through a foreign train station.
            </p>

            {/* Manabu's take — guide-note callout */}
            <div className="guide-note-callout">
              <div
                className="gn-portrait"
                style={{ backgroundImage: `url(${manabuPortrait})` }}
              />
              <div>
                <p className="gn-label">Manabu's take</p>
                <h3>Pick the airport that fits your first three hours, not your flight price.</h3>
                <p>
                  A ¥10,000 cheaper flight that lands at Narita late at night is rarely actually cheaper. By the time you've added a taxi, a night-bus stress, and a half-functional first morning, you've spent your savings.
                </p>
              </div>
            </div>

            <InlineCTA
              message="Arriving jet-lagged and want a gentle first day in Tokyo?"
              linkText="See my private tour options →"
              href="/tours"
            />

            {/* Quick Verdict */}
            <div className="section-eyebrow"><span>Section 01 · Quick Verdict</span></div>
            <h2 id="section-verdict" className="text-foreground mb-6">
              Who Should Pick Which Airport
            </h2>

            <div className="choice-grid">
              <div className="choice-card">
                <p className="choice-label">Default for most travelers</p>
                <h3>Choose Haneda if…</h3>
                <ul>
                  <li>Flights are similar in price.</li>
                  <li>You're arriving jet-lagged with heavy luggage.</li>
                  <li>Your flight lands late in the evening.</li>
                  <li>You're planning to take a taxi (to Shinjuku, a flat ¥9,000 vs ¥31,500 or more, plus tolls).</li>
                </ul>
              </div>
              <div className="choice-card">
                <p className="choice-label">Worth it in these cases</p>
                <h3>Choose Narita if…</h3>
                <ul>
                  <li>Narita saves you ¥15,000+ per ticket.</li>
                  <li>You're flying a low-cost airline based there (Jetstar Japan, Peach, ZIPAIR).</li>
                  <li>You're staying in Ueno, Asakusa, or northeast Tokyo, where the Skyliner drops you close by.</li>
                </ul>
              </div>
            </div>

            {/* Distance & Reality */}
            <div className="section-eyebrow"><span>Section 02 · Distance</span></div>
            <h2 id="section-distance" className="text-foreground mb-6">
              Distance & the Baseline Reality
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The geographical difference is larger than most first-time visitors realize:
            </p>
            <ul className="list-disc pl-6 space-y-2 text-muted-foreground mb-4">
              <li><strong className="text-foreground">Haneda:</strong> roughly 15 km from the heart of Tokyo, on the bay inside the city. Terminal 3 is the main international terminal; some ANA international flights use Terminal 2. Domestic flights use Terminal 1 (Japan Airlines) and Terminal 2 (ANA).</li>
              <li><strong className="text-foreground">Narita:</strong> about 50 to 60 km from central Tokyo, in neighboring Chiba Prefecture. Star Alliance and SkyTeam airlines generally use Terminal 1, oneworld airlines Terminal 2, and Terminal 3 is mainly for low-cost carriers.</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mb-8">
              The gap isn't abstract. For a party of two, getting into the city from Narita costs roughly ¥4,000 more each way than from Haneda, by train or by bus, and the ride itself is longer. The table further down has the numbers.
            </p>

            {/* Narita Access */}
            <div className="section-eyebrow"><span>Section 03 · Narita Access</span></div>
            <h2 id="section-narita-access" className="text-foreground mb-6">
              Narita Access: Four Ways to Central Tokyo
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Narita has four realistic transit options, and each makes sense for a different scenario. Fares are per adult, one way.
            </p>

            <h3>
              1. Keisei Skyliner (the fastest, best value)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Skyliner reaches <strong className="text-foreground">Nippori in as little as 36 minutes</strong> (from the Terminal 2 station) and <strong className="text-foreground">Keisei Ueno in 41</strong> for <strong className="text-foreground">¥2,470</strong>, with three trains an hour. At Nippori, you transfer to the JR Yamanote Line, which loops around to Shinjuku, Shibuya and Tokyo Station. This is my default recommendation for clients staying on the east and north sides of the city. All seats are reserved, there's luggage space in every car, and it costs less than the N'EX.
            </p>

            <h3>
              2. Narita Express / N'EX (best for west-side hotels)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The JR Narita Express goes directly to Tokyo Station, Shinagawa, Shibuya and Shinjuku without transfers, and some trains run to Yokohama and Ofuna instead. Ordinary class to Shinjuku is <strong className="text-foreground">¥3,330</strong>; Green Car (first class with wider seats) is <strong className="text-foreground">¥4,100</strong>. The fastest train takes <strong className="text-foreground">53 minutes to Tokyo Station</strong>; Shinjuku is further along the line, so allow up to about 90 minutes. All seats are reserved. Worth knowing: the <strong className="text-foreground">N'EX Tokyo Round Trip Ticket</strong> is ¥5,200 for non-Japanese passport holders, saving about ¥1,460 over two separate one-way tickets to Shinjuku if you're flying in and out of Narita.
            </p>

            <h3>
              3. Airport Limousine Bus (the hotel-door option)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Limousine Bus takes you to Shinjuku Station or straight to one of several big hotels, with no transfers and no dragging suitcases through Shinjuku Station. The fare to the Shinjuku area is <strong className="text-foreground">¥3,600</strong>, and daytime buses mostly leave every 15 to 30 minutes. The timetable allows about <strong className="text-foreground">1 hour 45 minutes</strong> from Terminal 1 to Shinjuku Station, and traffic can add to that. This is the option I recommend for elderly travelers, families with small children, or anyone who hates navigating unfamiliar train systems on arrival day. Check the timetable for your hotel's stop, and book online in advance during peak season.
            </p>

            <h3>
              4. Fixed-Rate Taxi (only if you must)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Narita Airport publishes fixed taxi fares by zone. To <strong className="text-foreground">Chiyoda, Chuo, Taito (Ueno, Asakusa) and Bunkyo</strong> it's <strong className="text-foreground">¥29,000 to ¥31,000</strong>, and to <strong className="text-foreground">Shinjuku, Shibuya, Minato and Shinagawa</strong> it's <strong className="text-foreground">¥31,500 to ¥32,500</strong> (Odaiba is cheaper), depending on the expressway route. Tolls are extra, and a surcharge applies between 10 PM and 5 AM. Rarely worth it unless you're traveling with four people, heavy luggage, and special circumstances.
            </p>

            {/* Haneda Access */}
            <div className="section-eyebrow"><span>Section 04 · Haneda Access</span></div>
            <h2 id="section-haneda-access" className="text-foreground mb-6">
              Haneda Access: Four Ways (All Cheaper)
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Every option from Haneda costs less than its Narita equivalent. Here's the full picture.
            </p>

            <h3>
              1. Keikyu Airport Line (fastest to Shinagawa and beyond)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Keikyu Line reaches <strong className="text-foreground">Shinagawa in as little as 11 minutes</strong> (about 20 on slower trains) for <strong className="text-foreground">¥327</strong> with an IC card. From Shinagawa, transfer to the JR Yamanote Line or the Shinkansen. In normal service, many trains continue onto the Toei Asakusa Line, reaching Shimbashi, Nihombashi and Asakusa without a transfer, which is a useful quirk if your hotel is on that line. See the notice at the top of this page for the current suspension.
            </p>

            <h3>
              2. Tokyo Monorail (scenic, Yamanote transfer)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              The Monorail runs from Haneda T3 to <strong className="text-foreground">Hamamatsucho in as little as 13 minutes</strong> for <strong className="text-foreground">¥519</strong> (IC card). At Hamamatsucho you change to the JR Yamanote Line, and Tokyo Station is 7 minutes further on. The elevated rails give surprisingly nice views of Tokyo Bay. It's an easy choice if you're staying around Tokyo Station or Ueno; for Shibuya and Shinjuku, Keikyu with a change at Shinagawa costs less.
            </p>

            <h3>
              3. Airport Limousine Bus (the sleeper deal)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Haneda's Limousine Bus to <span className="hl-gold">Shinjuku Station is ¥1,400 one way</span>. The timetable allows 40 to 55 minutes from Terminal 3, and daytime buses leave every 10 to 30 minutes. At well under half the price of either the bus or the N'EX from Narita, this is one of the best-value transit options in all of Tokyo. For anyone staying in Shinjuku with luggage, this is usually my top recommendation from Haneda.
            </p>

            <h3>
              4. Taxi (actually reasonable from Haneda)
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Haneda taxi to central Tokyo is the only scenario where I don't flinch at recommending an airport cab. Tokyo taxi companies charge flat fares between Haneda and many of the city's wards, revised in April 2026: <strong className="text-foreground">¥7,600 for Chiyoda, ¥8,500 for Shibuya, ¥9,000 for Shinjuku and ¥9,100 for Taito (Ueno, Asakusa)</strong>. Between 10 PM and 5 AM they rise to between ¥9,000 and ¥10,800, and expressway tolls are extra. Closer wards such as Chuo (Ginza), Minato and Shinagawa aren't on the flat-fare list, so those rides run on the meter. Ask for the flat fare at the terminal's taxi stand. For a family of four arriving jet-lagged, splitting that is easy to justify.
            </p>

            {/* Hidden Factors */}
            <div className="section-eyebrow"><span>Section 05 · Hidden Factors</span></div>
            <h2 id="section-hidden" className="text-foreground mb-6">
              The Hidden Factors That Change the Equation
            </h2>

            <h3>
              Immigration: fill in Visit Japan Web before you fly
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Immigration waits change by the hour and by terminal, so I don't trust any single average. <strong className="text-foreground">Narita Airport's website shows the current estimated wait</strong> at each immigration hall. On the morning of December 24, 2026, for foreign passports, it read 0 to 20 minutes in Terminal 1 and 20 to 40 minutes in Terminal 2.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              What you can control is the paperwork. <strong className="text-foreground">Visit Japan Web</strong>, the Digital Agency's official service, lets you enter your immigration and customs information online before you fly. On arrival, <span className="hl-gold">you use its QR code for both immigration and customs</span> instead of filling in paper forms. Haneda Terminals 2 and 3 and all three Narita terminals now have joint kiosks: you scan the QR code and your passport once, then go to an immigration booth set aside for kiosk users. You still see an immigration officer, so leave slack in your arrival-day plan.
            </p>

            <blockquote className="pull-quote">
              Visit Japan Web won't make immigration disappear. It takes the paper forms out of your arrival.
            </blockquote>

            <h3>
              Late-night arrivals: Haneda wins
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tokyo's trains stop from around midnight to 5 AM. From Haneda Terminal 3, the last trains into the city in the regular timetable are the <strong className="text-foreground">12:08 AM Keikyu</strong> to Shinagawa and the <strong className="text-foreground">12:10 AM Monorail</strong> to Hamamatsucho, and by the time you get there your connecting line may have finished. Miss them, and the late-night Limousine Bus leaves Terminal 3 at <strong className="text-foreground">12:20, 1:00, 1:40 and 2:20 AM</strong> for Shinjuku and Ikebukuro (¥2,800). Otherwise it's a taxi, or a hotel at the airport: the Royal Park Hotel is inside Terminal 3.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Narita is much further out, so a missed last train means a long, expensive taxi ride or a night near the airport. That's why I recommend against landing at Narita late in the evening if you have any flight flexibility.
            </p>

            <h3>
              Luggage volume matters more than people think
            </h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              If you're traveling with a large suitcase per person plus carry-ons, the "cheapest option" breaks down fast. Keikyu and Monorail trains have luggage racks but they fill up, and moving through Shinagawa or Hamamatsucho with three bags is genuinely unpleasant. The Limousine Bus stores your bags in the underside compartment and stops at Shinjuku Station and several big hotels. My rule of thumb: 2+ large suitcases per person → Limousine Bus or taxi, regardless of airport. If that's you, a pre-booked fixed-fare car is worth comparing too — I lay out when a car beats the train in my{" "}
              <Link to="/logistics#train-vs-car" className="text-accent hover:underline">trip logistics guide</Link>.
            </p>

            {/* Surprise: Narita Wins Sometimes */}
            <div className="section-eyebrow"><span>Section 06 · The Exception</span></div>
            <h2 id="section-exception" className="text-foreground mb-6">
              When Narita Is Almost as Convenient
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              "Haneda is closer, so always Haneda" is good advice with one real exception: when you're staying in the northeast corner of central Tokyo.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              <strong className="text-foreground">Staying in Ueno, Nippori or Asakusa?</strong> The Skyliner runs straight to Nippori and Ueno, with a reserved seat, a place for your suitcase and no change of trains. Asakusa is a few minutes from Ueno on the Ginza Line, and in normal service Keisei's slower Access Express goes direct to Asakusa for ¥1,290.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-4">
              From Haneda to Ueno, you take the Monorail and change to the Yamanote or Keihin-Tohoku Line at Hamamatsucho. It's still shorter and much cheaper (<strong className="text-foreground">¥519 plus a short JR ride, against ¥2,470</strong>), but you'll be moving your bags between trains.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              <span className="hl-gold">The practical point: if you're staying in the northeast and the Narita flight is clearly cheaper, take it.</span> The gap on the ground is smaller here than anywhere else in Tokyo.
            </p>

            <GuideInsiderNote date="April 2026">
              <p>
                The single biggest arrival-day mistake I see: clients scheduling their first guided tour on the same day they land. Jet lag plus the immigration-to-hotel churn eats 5-6 hours. If you land at 3 PM from the East Coast US, you're not starting a tour at 5 PM — you're starting a nap.
              </p>
              <p>
                My rule of thumb: <strong>schedule nothing demanding in the 3 hours after your scheduled arrival time, then give yourself an additional 90 minutes if you're crossing 8+ time zones.</strong> For a 3 PM Haneda arrival, that means a 7:30 PM light dinner at earliest. For a 3 PM Narita arrival, an 8:30 PM dinner and nothing else.
              </p>
              <p>
                The second biggest mistake: trying to do Tokyo's train system on day one with heavy luggage. The Limousine Bus exists precisely for this. Yes, it's slower in raw minutes than the train, but "arrived at hotel lobby with 0 stress" vs "arrived at hotel lobby after a Shinjuku Station stair sequence" isn't really a comparison. Save the public-transit immersion for day 2 when you're rested.
              </p>
            </GuideInsiderNote>

            {/* Cost Comparison */}
            <div className="section-eyebrow"><span>Section 07 · The Real Cost</span></div>
            <h2 id="section-cost" className="text-foreground mb-6">
              The Real Cost of Choice (2 People, Round Trip)
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              To put the difference in concrete terms, here's what transit costs for a party of two, round trip:
            </p>
            <div className="cost-table-cap"><span>Round-trip cost · 2 people</span></div>
            <div className="overflow-x-auto mb-8">
              <table className="cost-table">
                <thead>
                  <tr>
                    <th>Scenario</th>
                    <th>Narita</th>
                    <th>Haneda</th>
                    <th>Savings <span className="sub">picking Haneda</span></th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="scenario">Train<span className="tag">Skyliner vs Monorail</span></td>
                    <td className="bar-cell">¥9,880<span className="meta">(¥2,470×4)</span><span className="bar"><i style={{ width: '100%' }} /></span></td>
                    <td className="bar-cell win">¥2,076<span className="meta">(¥519×4)</span><span className="bar"><i style={{ width: '21%' }} /></span></td>
                    <td className="savings">¥7,800</td>
                  </tr>
                  <tr>
                    <td className="scenario">N'EX Round Trip<span className="tag">Tourist deal</span></td>
                    <td className="bar-cell">¥10,400<span className="meta">(N'EX RTT×2)</span><span className="bar"><i style={{ width: '100%' }} /></span></td>
                    <td className="bar-cell muted">—</td>
                    <td className="muted">—</td>
                  </tr>
                  <tr>
                    <td className="scenario">Limousine Bus<span className="tag">Hotel-door</span></td>
                    <td className="bar-cell">¥14,400<span className="bar"><i style={{ width: '100%' }} /></span></td>
                    <td className="bar-cell win">¥5,600<span className="bar"><i style={{ width: '39%' }} /></span></td>
                    <td className="savings">¥8,800</td>
                  </tr>
                  <tr>
                    <td className="scenario">Taxi to Shinjuku<span className="tag">One way, tolls extra</span></td>
                    <td className="bar-cell">¥31,500–32,500<span className="bar"><i style={{ width: '100%' }} /></span></td>
                    <td className="bar-cell win">¥9,000<span className="bar"><i style={{ width: '28%' }} /></span></td>
                    <td className="savings">¥22,500–23,500</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8">
              By train or bus, the round-trip difference is about <strong className="text-foreground">¥8,000 to ¥9,000 per couple</strong>. If your Narita flight saves you more than that, book it without second-guessing. If it saves less, Haneda is the better choice once you factor in the time cost.
            </p>

            <InlineCTA
              message="Want a private guide who plans your arrival day around your actual jet lag?"
              linkText="Book a custom Tokyo tour →"
              href="/tours/custom"
            />

            {/* FAQ */}
            <div className="faq-block">
            <div className="section-eyebrow"><span>Section 08 · FAQ</span></div>
            <h2 id="section-faq" className="text-foreground mb-6">
              Frequently Asked Questions
            </h2>

            <div className="faq-block space-y-8 mb-8">
              {faqs.map((f) => (
                <div key={f.q}>
                  <h3>{f.q}</h3>
                  <p className="text-muted-foreground leading-relaxed">{f.a}</p>
                </div>
              ))}
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Planning a low-effort first day? I offer{" "}
              <Link to="/tours/custom" className="text-accent hover:underline">
                custom tours
              </Link>
              {" "}built around your arrival time, typically a short neighborhood walk and an early dinner.{" "}
              <Link to="/contact" className="text-accent hover:underline">
                Message me
              </Link>
              {" "}with your flight details and we'll figure out the right shape for your first day.
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed mb-8">
              Sources, checked December 22–24, 2026: Tokyo Monorail (fares and the Haneda Terminal 3 timetable); Keikyu (IC fares, last trains); Keisei (Skyliner and Access Express fares and times, December 23 service notices); JR East (Narita Express); Airport Limousine (Haneda and Narita timetables, late-night bus); Narita Airport (fixed taxi fares, immigration waits); Haneda Airport (terminal hours, buses, hotels); Tokyo taxi companies' published Haneda flat fares (revised April 20, 2026); Yamato Transport (airport delivery); Digital Agency (Visit Japan Web); Japan Customs and the Immigration Services Agency (joint kiosks); GO TOKYO (distances and terminals); Toei Transportation (service status). Fares and times can change, so check the operator before you travel.
            </p>
            </div>

            {/* CTA */}
            <div className="cta-block">
              <h2 className="text-foreground">
                Want your Tokyo trip to start right — without the arrival-day mess?
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                On my private tours, I plan your first full day around your actual arrival time and jet-lag profile. You get a local guide who has met clients at both airports hundreds of times, who reads the day's weather and transit status before you land, and who builds a schedule that respects the fact that the first 24 hours in Tokyo are different from the rest of your trip.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/tours" className="btn-accent">
                  View Private Tours
                </Link>
                <Link to="/contact" className="btn-outline">
                  Ask a Question
                </Link>
              </div>
            </div>
            </article>

            {/* Right: Sidebar — Guide Note + At a Glance */}
            <aside className="article-sidebar hidden lg:flex">
              <div className="sidebar-card">
                <div
                  className="sb-portrait"
                  style={{ backgroundImage: `url(${manabuPortrait})` }}
                />
                <p className="sb-label">Guide Note</p>
                <p>
                  I've met clients at arrivals gates at both airports for years. My default plan: Haneda for similar fares; Narita only if it saves ¥15K+ or it's an LCC.
                </p>
              </div>

              <div className="sidebar-card">
                <p className="sb-label">At a Glance</p>
                <div className="fact-list">
                  <div><strong>Cheapest train</strong>Haneda, Keikyu ¥327 (IC)</div>
                  <div><strong>Most low-cost airlines</strong>Narita</div>
                  <div><strong>Late arrivals</strong>Haneda</div>
                  <div><strong>NE Tokyo hotels</strong>Narita Skyliner</div>
                  <div><strong>Before you fly</strong>Visit Japan Web</div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
      </div>

      <RelatedTourCards tourIds={["custom"]} showViewAll />

      {/* BlogPosting Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "headline": "Narita vs Haneda: Which Tokyo Airport Is Actually Better in 2027?",
            "description": "Haneda is closer and cheaper to reach; Narita has more low-cost airlines. A licensed Tokyo guide compares fares, last trains, taxis and arrival logistics.",
            "author": {
              "@type": "Person",
              "name": "Manabu",
            },
            "datePublished": "2026-04-24",
            "dateModified": "2026-12-24",
            "publisher": {
              "@type": "Organization",
              "name": "Tanuki Tabi Travel",
              "url": "https://tanuki-tabi-travel.com",
            },
            "mainEntityOfPage": {
              "@type": "WebPage",
              "@id": "https://tanuki-tabi-travel.com/blog/narita-vs-haneda",
            },
          }),
        }}
      />

      {/* FAQPage Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        }}
      />
    </Layout>
  );
};

export default NaritaVsHaneda;
