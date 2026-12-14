import { useEffect } from "react";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { TourHero } from "@/components/jh/TourHero";
import { BookingCard, type Fact } from "@/components/jh/BookingCard";
import { Gallery } from "@/components/jh/Gallery";
import { RelatedTours } from "@/components/jh/RelatedTours";
import { CtaBand } from "@/components/jh/CtaBand";
import { StickyBookingBar } from "@/components/tours/StickyBookingBar";
import { getTourContactHref } from "@/components/tours/stickyCta";
import { TourInclusions } from "@/components/tours/TourInclusions";
import { TourCommonFaq } from "@/components/tours/TourCommonFaq";
import { TourJsonLd } from "@/components/tours/TourJsonLd";
import { siteDisplayPrice, withFrom, perGroupNote, formatYen, PEAK_SEASON } from "@/data/tourPrices";
import { trackBookNowClick, trackTourPageView } from "@/lib/ga4";
import { ValueComparison } from "@/components/tours/ValueComparison";
import { GroupTierPriceTable } from "@/components/tours/GroupTierPriceTable";
import { tierAmount, tiersFor } from "@/data/groupTierPrices";
import type { TourFaqItem } from "@/components/tours/tourPolicyCopy";
import hamarikyu from "@/assets/hamarikyu.webp";
import "@/styles/jh-experience.css";

const SLUG = "tokyo-food-tour";
const contactHref = getTourContactHref("en", SLUG);
const displayPrice = siteDisplayPrice("tokyo-food-tour", "en");
const fromAmount = tierAmount(tiersFor("tokyo-food-tour")[0], "en") as number;

function tierPriceFaqAnswer(): string {
  const tiers = tiersFor("tokyo-food-tour");
  const half = tiers.map((t) => `${formatYen(tierAmount(t, "en") as number)} for ${t.minSize}-${t.maxSize} people`);
  const full = tiers.map((t) => formatYen(tierAmount(t, "en", true) as number));
  const first = tiers[0];
  const esHalf = formatYen(first.amountEs - first.amount);
  const esFull = formatYen((first.fullDayAmountEs as number) - (first.fullDayAmount as number));
  return `The price is for your whole group, tax and food included, and depends on group size: ${half.slice(0, -1).join(", ")} and ${half[half.length - 1]} for a 3-4 hour tour (${full.slice(0, -1).join(", ")} and ${full[full.length - 1]} for 6-7 hours). With a Spanish-speaking guide, add ${esHalf} for a half day or ${esFull} for a full day. ${PEAK_SEASON.summaryEn} on the total.`;
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Tours", path: "/tours" },
  { name: "Tokyo Private Food Tour" },
];

const heroFacts: Fact[] = [
  { label: "Price", value: withFrom(displayPrice, "en") },
  { label: "Duration", value: "3–4 or 6–7 hours" },
  { label: "Group size", value: "1–6 people" },
  { label: "Start", value: "Morning, afternoon or evening" },
];

const bookingFacts: Fact[] = [
  { label: "Half day", value: "3–4 hours" },
  { label: "Full day", value: "6–7 hours" },
  { label: "Group size", value: "1–6 people" },
  { label: "Food", value: "Included in the price" },
  { label: "Language", value: "English or Spanish" },
];

const foodTourFaqs: TourFaqItem[] = [
  {
    question: "What dietary restrictions can you accommodate?",
    answer:
      "We accommodate vegetarian, vegan, pescatarian, halal, gluten-free, and most common allergies. Let us know your needs when booking and we'll plan every stop around your requirements. Your guide carries allergy cards in Japanese for restaurant communication. Shops and restaurants cannot guarantee that a dish is completely free of an allergen or of cross-contact, so please tell us about severe allergies in advance.",
  },
  {
    question: "How many people can join the tour?",
    answer:
      "Our private food tours accommodate 1-6 people per group. Smaller groups (2-4) work best for intimate restaurant experiences, as many of the hidden spots we visit have limited seating. For 7 or more, tell us your group size and we'll send a quote.",
  },
  {
    question: "How much does the private food tour cost?",
    answer: tierPriceFaqAnswer(),
  },
  {
    question: "What areas do you visit on the food tour?",
    answer:
      "Routes vary based on your preferences, but popular areas include Tsukiji Outer Market, Ginza's depachika (department store food halls), Asakusa's traditional street food, and hidden ramen alleys in Shinjuku. We customize every tour — tell us what you love to eat.",
  },
  {
    question: "Are meals included on the food tour?",
    answer:
      "Yes. The food at every stop is included in the tour price, including tastings and a sit-down meal, and so are tea and soft drinks. Alcoholic drinks are not included; you can order them at the stops and pay there.",
  },
];

const features = [
  {
    title: "Not a fixed menu",
    description:
      "Your guide adapts to your tastes and dietary needs in real time. Love spicy food? We'll find the best tantanmen shop. Prefer sweets? We'll detour to a hidden wagashi artisan. This tour is built around you.",
  },
  {
    title: "Local spots only",
    description:
      "No tourist-trap restaurants with plastic food displays and English menus marked up 40%. We go where locals eat: the ramen counter with eight stools, the tempura shop that's been family-run for three generations.",
  },
  {
    title: "Cultural context",
    description:
      "Learn why each dish matters. Why is tsukemono served with every meal? What makes Edomae sushi different? How did ramen go from Chinese import to Japanese obsession? Every bite comes with a story.",
  },
  {
    title: "Flexible timing",
    description:
      "Choose a morning market crawl starting at dawn, a midday lunch tour through bustling neighborhoods, or an evening izakaya hop through lantern-lit alleyways. Your schedule, your pace.",
  },
];

const foodExperiences: {
  title: string;
  foods: string;
  description: string;
  image?: string;
}[] = [
  {
    title: "Tsukiji Outer Market morning crawl",
    foods: "Sushi, tamagoyaki, seafood skewers, fresh wasabi",
    image: "/images/tours/food-tour-tsukiji.webp",
    description:
      "Start your day where Tokyo's chefs start theirs. The Tsukiji Outer Market is still the beating heart of Tokyo's food culture, even after the inner wholesale market moved to Toyosu. We'll navigate the narrow lanes together, tasting freshly grilled scallops from vendors who've been here for decades, watching masters slice maguro with single-stroke precision, and trying tamagoyaki, the sweet, layered egg omelet that's been perfected here over generations. Your guide will explain the market's 90-year history and help you order confidently at stalls where the menu is only in Japanese.",
  },
  {
    title: "Asakusa traditional street food",
    foods: "Ningyo-yaki, melon-pan, hand-pulled soba, age-manju",
    image: "/images/tours/food-tour-asakusa.webp",
    description:
      "Asakusa is Tokyo's old downtown, and its food reflects centuries of tradition. Along Nakamise Street and the surrounding backstreets, we'll try ningyo-yaki, small cakes filled with sweet red bean paste, baked in molds shaped like the Seven Lucky Gods. We'll find the best melon-pan (crispy-topped sweet bread) fresh from the oven, visit a soba shop where noodles are still made by hand daily, and discover age-manju, deep-fried steamed buns with a satisfying crunch that gives way to soft, sweet filling. This is comfort food with centuries of history behind it.",
  },
  {
    title: "Ramen discovery tour",
    foods: "Tonkotsu, shoyu, miso, tsukemen, gyoza",
    image: "/images/blog/ramen-guide-hero.webp",
    description:
      "Tokyo is arguably the ramen capital of the world, with over 10,000 ramen shops across the city. Each neighborhood has its loyalties, each shop its closely guarded recipe. We'll explore the major styles: rich, creamy tonkotsu from Kyushu, clear and elegant shoyu from Tokyo's own tradition, bold miso ramen born in Hokkaido. We'll visit shops where the master has spent years perfecting a single bowl. Your guide will teach you proper ramen etiquette (yes, slurping is not just acceptable, it's expected) and help you customize your order with confidence.",
  },
  {
    title: "Izakaya evening experience",
    foods: "Yakitori, sake flights, edamame, karaage, small plates",
    image: "/images/tours/food-tour-izakaya.webp",
    description:
      "As the lanterns flicker on in Tokyo's yokocho (alleyway bar districts), a different food world comes alive. Izakaya are Japan's answer to the gastropub: informal, convivial, and bursting with flavor. We'll visit izakaya where salarymen unwind after work, tasting perfectly charcoal-grilled yakitori (each cut of chicken has its own name and ideal preparation), sipping through a curated sake flight, and sharing small plates that showcase seasonal ingredients. Your guide handles all ordering and explains the unwritten rules that make izakaya culture uniquely Japanese.",
  },
  {
    title: "Depachika tour",
    foods: "Wagashi, bento boxes, French pastries, pickles, seasonal sweets",
    image: "/images/blog/japanese-elegant-gift-wrapping.webp",
    description:
      "The basement floors of Tokyo's department stores, known as depachika, are food wonderlands that most tourists walk right past. These are not ordinary food courts. They're curated collections of Japan's finest food artisans, from wagashi (traditional sweets) makers who've held imperial warrants for centuries to French-trained pastry chefs creating Tokyo-exclusive confections. We'll sample our way through exquisite bento boxes, discover regional specialties from across Japan, and find the perfect edible souvenirs to bring home.",
  },
];

const galleryImages = foodExperiences
  .filter((e): e is typeof e & { image: string } => Boolean(e.image))
  .map((e) => ({ src: e.image, alt: e.title }));

const itinerary = [
  {
    time: "09:00",
    title: "Meet at Tsukiji Station (Exit 1)",
    text: "Your guide greets you and asks about dietary preferences, allergies, and how adventurous you are feeling today.",
  },
  {
    time: "09:15",
    title: "Tsukiji Outer Market: tamagoyaki & fresh seafood",
    text: "Start with a freshly grilled tamagoyaki (Japanese rolled omelette) from a stall that has been perfecting the recipe for over 90 years. Then try fresh uni (sea urchin) on rice — or grilled scallops if seafood is not your thing.",
  },
  {
    time: "09:45",
    title: "Hidden back-alley sushi counter",
    text: "A 6-seat counter where the chef slices fish to order. No English menu, no tourist foot traffic — just you, the chef, and some of the freshest sushi in Tokyo.",
  },
  {
    time: "10:15",
    title: "Japanese knife shop",
    text: "Watch a craftsman explain the difference between Western and Japanese knives. If you are interested, this is one of the best places in Tokyo to buy a quality knife.",
  },
  {
    time: "10:45",
    title: "Walk to Ginza via Tsukiji's backstreets",
    text: "Stroll through the quieter residential side of Tsukiji, stopping at a traditional wagashi (Japanese sweets) shop for matcha and seasonal confections.",
  },
  {
    time: "11:15",
    title: "Ginza: tonkatsu at a 60-year-old restaurant",
    text: "End at a local tonkatsu (breaded pork cutlet) restaurant that has been serving the same recipe since the 1960s. No tourists, just office workers who have been coming here for decades.",
  },
  {
    time: "12:00",
    title: "Tour ends in Ginza",
    text: "Your guide offers personalized restaurant recommendations for the rest of your Tokyo stay.",
  },
];

const dietaryOptions = [
  {
    title: "Vegetarian & vegan",
    description:
      "Tokyo's food scene has embraced plant-based dining with creativity and care. We know shojin ryori (Buddhist temple cuisine) restaurants, dedicated vegan ramen shops, and traditional spots that naturally feature vegetable-forward dishes. Your guide ensures every stop works for you.",
  },
  {
    title: "Halal",
    description:
      "Finding halal food in Tokyo can be challenging without local knowledge. We'll guide you to certified halal restaurants and street food vendors, and we know which traditional dishes are naturally halal-friendly. No guesswork, no language barriers.",
  },
  {
    title: "Gluten-free",
    description:
      "Soy sauce is in almost everything in Japanese cooking, and it contains wheat. But with a knowledgeable guide, gluten-free dining in Tokyo is absolutely possible. We'll navigate menus, communicate with chefs, and find naturally gluten-free options like sashimi, rice dishes, and yakitori with salt seasoning.",
  },
  {
    title: "Allergies & restrictions",
    description:
      "Shellfish, nuts, eggs, dairy: whatever your allergy, your guide will communicate directly with each vendor and restaurant in Japanese and check each dish before you eat. Kitchens cannot guarantee zero cross-contact, so tell us about severe allergies in advance. We carry allergy cards in Japanese and know how to ask the right questions. Your peace of mind is non-negotiable.",
  },
];

/** Food-tour items merged into the shared "What's included in the fee" block. */
const foodIncluded = [
  "Custom route based on your dietary needs",
  "Meals",
  "All food tastings (6-8 stops)",
  "Tea and soft drinks at the stops",
  "Restaurant reservations where needed",
  "Restaurant navigation and ordering help",
  "Cultural context and food history at each stop",
  "Personalized restaurant recommendations for your trip",
];

const foodExcluded = ["Extra food you buy beyond the planned stops", "Alcoholic drinks (pay at the stop)"];

const relatedTours = [
  {
    key: "tsukiji-ginza",
    to: "/tours/tsukiji-ginza",
    image: "/images/tours/tsukiji-outer-market.webp",
    imageAlt: "Tsukiji & Ginza Tour",
    category: "Food",
    title: "Tsukiji & Ginza Tour",
    meta: "3 hours · English · Spanish",
    price: withFrom(siteDisplayPrice("tsukiji-ginza", "en"), "en"),
    priceNote: perGroupNote(siteDisplayPrice("tsukiji-ginza", "en"), "en"),
  },
  {
    key: "custom",
    to: "/tours/custom",
    image: hamarikyu,
    imageAlt: "Custom Private Tour",
    category: "Your plan",
    title: "Custom Private Tour",
    meta: "Flexible · English · Spanish",
    price: withFrom(siteDisplayPrice("custom", "en"), "en"),
    priceNote: perGroupNote(siteDisplayPrice("custom", "en"), "en"),
  },
  {
    key: "asakusa",
    to: "/tours/asakusa",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
    imageAlt: "Asakusa Walking Tour",
    category: "Culture",
    title: "Asakusa Walking Tour",
    meta: "3 hours · English · Spanish",
    price: withFrom(siteDisplayPrice("asakusa", "en"), "en"),
    priceNote: perGroupNote(siteDisplayPrice("asakusa", "en"), "en"),
  },
];

const relatedArticles = [
  {
    title: "A Food Lover's Guide to Tsukiji Market",
    path: "/blog/tsukiji-market-guide",
    description: "What to eat, when to go, and how to navigate Tokyo's iconic market.",
  },
  {
    title: "What to See in Asakusa: A Local's Guide",
    path: "/blog/asakusa-guide",
    description: "Temple visits, street food, and hidden spots most tourists miss.",
  },
];

const TokyoFoodTour = () => {
  useEffect(() => {
    trackTourPageView("Tokyo Food Tour");
  }, []);

  return (
    <Layout>
      <SEO
        title={`Tokyo Food Tour 2026: Private Tasting Walk (${formatYen(fromAmount)}~)`}
        description="Private Tokyo food tour with all food included. Street food, hidden izakayas & local favorites; vegetarian, halal & gluten-free options. Groups 1-6."
        canonicalPath="/tours/tokyo-food-tour"
        hreflang={[
          { lang: "en", path: "/tours/tokyo-food-tour" },
          { lang: "x-default", path: "/tours/tokyo-food-tour" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <TourHero
          crumbs={crumbs}
          eyebrow="Food tour · 3–7 hours"
          title="Tokyo Private Food Tour"
          sub="Discover Tokyo's culinary soul, from street food stalls to neighborhood favorites — tailored entirely to your tastes."
          image={{
            src: "/images/tours/tokyo-food-tour-hero.webp",
            alt: "Private Tokyo food tour - taste authentic Japanese cuisine",
          }}
          facts={heroFacts}
        />

        <div className="jh-detail">
          <div className="jh-container jh-detail__grid">
            <div className="jh-detail__main">
              {/* What makes this tour special */}
              <section>
                <span className="jh-eyebrow">Why this tour</span>
                <h2 className="jh-h2">What makes this tour special</h2>
                <p className="jh-text">
                  This is not a cookie-cutter food tour with fixed stops and a
                  rehearsed script. It is a personalized food adventure guided by
                  someone who knows where locals actually eat.
                </p>
                <div className="jh-cards">
                  {features.map((feature) => (
                    <div key={feature.title} className="jh-card">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              {/* Sample food experiences */}
              <section>
                <span className="jh-eyebrow">Taste Tokyo</span>
                <h2 className="jh-h2">Sample food experiences</h2>
                <p className="jh-text">
                  Every food tour is customized, but here are some of the
                  experiences we can build your day around. Mix and match, or let
                  your guide surprise you.
                </p>
                <div className="jh-cards">
                  {foodExperiences.map((experience) => (
                    <div key={experience.title} className="jh-card">
                      <h3>{experience.title}</h3>
                      <span className="jh-experience-label">{experience.foods}</span>
                      <p>{experience.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <Gallery images={galleryImages} />
              </section>

              {/* Sample itinerary */}
              <section>
                <span className="jh-eyebrow">Your day</span>
                <h2 className="jh-h2">Sample itinerary: what a typical food tour looks like</h2>
                <p className="jh-text">
                  Every tour is different, but here is one example of a morning food
                  tour through Tsukiji and Ginza. Think of it as a starting point
                  — your guide will adjust the route based on your interests.
                </p>
                <ol className="jh-timeline">
                  {itinerary.map((step) => (
                    <li key={step.time} className="jh-experience-step">
                      <time>{step.time}</time>
                      <div>
                        <h3>{step.title}</h3>
                        <p>{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Dietary accommodations */}
              <section>
                <span className="jh-eyebrow">Everyone welcome</span>
                <h2 className="jh-h2">Dietary accommodations</h2>
                <p className="jh-text">
                  Navigating dietary restrictions in Japan can feel daunting. The
                  language barrier is real, ingredients are not always obvious, and
                  many dishes contain hidden allergens. That is exactly why having a
                  local guide matters. We handle everything so you can eat with
                  confidence.
                </p>
                <div className="jh-cards">
                  {dietaryOptions.map((option) => (
                    <div key={option.title} className="jh-card">
                      <h3>{option.title}</h3>
                      <p>{option.description}</p>
                    </div>
                  ))}
                </div>
                <div className="jh-experience-after">
                  <h3 className="jh-h3">Vegetarian food tour at Tsukiji Market</h3>
                  <p className="jh-text">
                    Tsukiji Outer Market is not just about seafood. Our vegetarian food
                    tour at Tsukiji features freshly grilled vegetables, tamagoyaki
                    (Japanese egg omelet), pickled seasonal produce, miso-based soups,
                    and handmade mochi sweets. Your guide will create a custom menu
                    focused entirely on plant-based and vegetarian options, navigating
                    the stalls in Japanese to confirm every ingredient. Whether you
                    follow a strict vegetarian diet or simply prefer lighter fare,
                    Tsukiji has far more to offer than most visitors ever discover.
                  </p>
                </div>
              </section>

              {/* Every diet welcome */}
              <section>
                <span className="jh-eyebrow">Dietary needs</span>
                <h2 className="jh-h2">Every diet welcome</h2>
                <p className="jh-text">
                  Every food tour is fully customizable to accommodate vegetarian,
                  vegan, halal, gluten-free, and allergy needs. There is no
                  one-size-fits-all menu — your guide Manabu plans each stop around
                  what you can and love to eat. At every vendor and restaurant,
                  Manabu speaks directly to the staff in Japanese to confirm
                  ingredients, preparation methods, and potential cross-contamination
                  risks. No guessing, no awkward translation apps, no anxiety about
                  what is in your food. Just tell us your needs when you book, and
                  every bite will be safe and delicious.
                </p>
              </section>

              {/* Price by group size */}
              <section>
                <span className="jh-eyebrow jh-experience-eyebrow">Pricing</span>
                <GroupTierPriceTable id="tokyo-food-tour" lang="en" halfDayLabel="3–4 hours" fullDayLabel="6–7 hours" />
              </section>

              {/* What's included */}
              <section>
                <TourInclusions lang="en" includeMeals tourIncluded={foodIncluded} tourExcluded={foodExcluded} />
              </section>
            </div>

            <aside className="jh-detail__aside">
              <BookingCard
                price={displayPrice}
                lang="en"
                facts={bookingFacts}
                ctaHref={contactHref}
                ctaLabel="Check availability"
                dataCta="book-now-tour-sidebar"
                onCtaClick={() => trackBookNowClick("Check availability", "tour-sidebar")}
                note="A real person replies within 24 hours"
              />
            </aside>
          </div>
        </div>

        {/* Value Comparison */}
        <ValueComparison tourPrice={fromAmount} tieredId="tokyo-food-tour" tourName="Tokyo Food Tour" />

        <TourCommonFaq lang="en" extraFaqs={foodTourFaqs} omitCommon={["Can the tour work around dietary restrictions?"]} />

        <RelatedTours
          eyebrow="Related tours"
          heading="Explore more Tokyo tours"
          tours={relatedTours}
          allLabel="View all tours"
          allHref="/tours"
        />

        {/* From the blog */}
        <section className="jh-sec jh-sec--rule">
          <div className="jh-container">
            <div className="jh-sec__head">
              <span className="jh-eyebrow">Read more</span>
              <h2 className="jh-heading">From the blog</h2>
            </div>
            <div className="jh-sec__body jh-cards">
              {relatedArticles.map((article) => (
                <Link key={article.path} to={article.path} className="jh-card jh-experience-blog">
                  <h3>{article.title}</h3>
                  <p>{article.description}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <CtaBand
          heading="Ready to taste Tokyo?"
          text="Tell us your dates and group size. We typically reply within 24 hours."
          ctaLabel="Check availability"
          to={contactHref}
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />
      </JhPage>

      {/* Product + Offer Schema for rich search results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            "name": "Tokyo Private Food Tour",
            "description":
              "A fully customizable private food tour in Tokyo led by a licensed local guide. Visit Tsukiji Market, hidden ramen shops, izakaya alleys, and more. Accommodates vegetarian, vegan, halal, and gluten-free diets.",
            "brand": {
              "@type": "Organization",
              "name": "Tanuki Tabi Travel",
              "url": "https://tanuki-tabi-travel.com",
            },
            "areaServed": {
              "@type": "City",
              "name": "Tokyo",
              "addressCountry": "JP",
            },
          }),
        }}
      />

      {/* TouristAttraction Schema */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "TouristAttraction",
            "name": "Tokyo Private Food Tour by Tanuki Tabi Travel",
            "description":
              "Explore Tokyo's best local food spots with a private licensed guide. From Tsukiji Market street food to ramen, izakaya, and depachika — fully customizable and dietary-friendly.",
            "touristType": ["Food Tourism", "Culinary Experience"],
            "url": "https://tanuki-tabi-travel.com/tours/tokyo-food-tour",
            "isAccessibleForFree": false,
            "availableLanguage": ["en", "ja"],
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tokyo",
              "addressCountry": "JP",
            },
          }),
        }}
      />

      {/* TouristTrip Schema (the only one on this page) */}
      <TourJsonLd
        lang="en"
        name="Tokyo Private Food Tour"
        description="Explore Tokyo's best local food spots with a private licensed guide. From Tsukiji Market street food to ramen, izakaya, and depachika."
        path="/tours/tokyo-food-tour"
        area="Tokyo"
      />
      <StickyBookingBar lang="en" tourSlug="tokyo-food-tour" tourName="Tokyo Food Tour" price={siteDisplayPrice("tokyo-food-tour", "en")} />
    </Layout>
  );
};

export default TokyoFoodTour;
