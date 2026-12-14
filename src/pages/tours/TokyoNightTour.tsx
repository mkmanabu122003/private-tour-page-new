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
import shibuyaCrossing from "@/assets/shibuya-crossing.webp";
import "@/styles/jh-experience.css";

const SLUG = "tokyo-night-tour";
const contactHref = getTourContactHref("en", SLUG);
const displayPrice = siteDisplayPrice("tokyo-night-tour", "en");
const fromAmount = tierAmount(tiersFor("tokyo-night-tour")[0], "en") as number;

function tierPriceFaqAnswer(): string {
  const tiers = tiersFor("tokyo-night-tour");
  const parts = tiers.map((t) => `${formatYen(tierAmount(t, "en") as number)} for ${t.minSize}-${t.maxSize} people`);
  const first = tiers[0];
  const esHalf = formatYen(first.amountEs - first.amount);
  return `The price is for your whole group, tax, food and drinks included, and depends on group size: ${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]} for 3-4 hours. With a Spanish-speaking guide, add ${esHalf}. ${PEAK_SEASON.summaryEn} on the total. For 7 or more, tell us your group size and we'll send a quote.`;
}

const crumbs = [
  { name: "Home", path: "/" },
  { name: "Tours", path: "/tours" },
  { name: "Tokyo Private Night Tour" },
];

const heroFacts: Fact[] = [
  { label: "Price", value: withFrom(displayPrice, "en") },
  { label: "Duration", value: "3–4 hours" },
  { label: "Group size", value: "1–6 people" },
  { label: "Start", value: "6–7 PM" },
];

const bookingFacts: Fact[] = [
  { label: "Duration", value: "3–4 hours" },
  { label: "Start", value: "6–7 PM" },
  { label: "Group size", value: "1–6 people" },
  { label: "Food & drinks", value: "Included in the price" },
  { label: "Language", value: "English or Spanish" },
];

const nightTourFaqs: TourFaqItem[] = [
  {
    question: "Is Tokyo safe at night?",
    answer:
      "Extremely safe. Tokyo is one of the safest major cities in the world, day or night. That said, having a guide helps you navigate the bar etiquette, avoid tourist traps, and discover spots you'd never find on your own.",
  },
  {
    question: "What time does the night tour start and end?",
    answer:
      "Tours typically start at 6:00 PM or 7:00 PM and last 3-4 hours. We can adjust timing to fit your schedule. The tour ends before the last trains (around 11:30 PM-midnight).",
  },
  {
    question: "Can I bring children on the night tour?",
    answer:
      "We can create family-friendly evening routes focusing on illuminated landmarks, night markets, and family restaurants. For bar-focused tours, we recommend 18+ only.",
  },
  {
    question: "Are food and drinks included?",
    answer:
      "Yes. The food at each stop, one drink per stop and any bar cover charges on your route are included in the tour price. Extra rounds and premium drinks are paid at the venue. If you don't drink alcohol or have dietary needs, tell us when you book and we'll plan the stops around them.",
  },
  {
    question: "How much does the private night tour cost?",
    answer: tierPriceFaqAnswer(),
  },
];

const nightExperiences: {
  title: string;
  area: string;
  description: string;
  image?: string;
}[] = [
  {
    title: "Golden Gai bar hopping",
    area: "Shinjuku",
    description:
      "Over 200 tiny bars crammed into six narrow alleys, each seating just 5-10 people. Every bar has its own personality: jazz bars, punk bars, film bars, bars where the owner only speaks through a puppet. Your guide knows which ones welcome first-timers and which to skip.",
    image: "/images/tours/night-tour-golden-gai.webp",
  },
  {
    title: "Omoide Yokocho",
    area: "Memory Lane, Shinjuku",
    description:
      "Yakitori smoke drifts through narrow lanes under the rumble of trains overhead. This postwar alley of tiny food stalls has barely changed since the 1940s. Order grilled chicken skewers and cold beer elbow-to-elbow with salarymen winding down their day.",
    image: "/images/tours/night-tour-omoide-yokocho.webp",
  },
  {
    title: "Shibuya Crossing at night",
    area: "Shibuya",
    description:
      "The world's busiest pedestrian crossing takes on a completely different energy after dark. Neon signs blaze from every building, giant screens pulse with light, and up to 3,000 people cross in a single green light. It's Tokyo at its most electric.",
    image: "/images/tours/night-tour-shibuya.webp",
  },
  {
    title: "Yurakucho & Shinbashi",
    area: "Central Tokyo",
    description:
      "Tucked under the elevated train tracks, these open-air izakaya alleys are where office workers come to drink, eat, and decompress. This is authentic, unfiltered Tokyo nightlife: no tourists, no English menus, just real local culture. Your guide makes it accessible.",
  },
  {
    title: "Roppongi",
    area: "Minato",
    description:
      "Tokyo's international nightlife district offers rooftop bars with skyline views, world-class cocktail lounges, and late-night dining from every cuisine imaginable. Whether you want a sophisticated cocktail or a dance floor, Roppongi delivers.",
  },
  {
    title: "Nakamise & Senso-ji at night",
    area: "Asakusa",
    description:
      "Tokyo's oldest temple is beautifully illuminated after the crowds leave. The massive red lantern of Kaminarimon Gate glows against the dark sky, and the main hall is dramatically lit with almost no one around. A completely different experience from the daytime visit.",
  },
];

const galleryImages = nightExperiences
  .filter((e): e is typeof e & { image: string } => Boolean(e.image))
  .map((e) => ({ src: e.image, alt: e.title }));

const relatedTours = [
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
    key: "shibuya-harajuku",
    to: "/tours/shibuya-harajuku",
    image: shibuyaCrossing,
    imageAlt: "Shibuya & Harajuku Tour",
    category: "Pop culture",
    title: "Shibuya & Harajuku Tour",
    meta: "3.5 hours · English · Spanish",
    price: withFrom(siteDisplayPrice("shibuya-harajuku", "en"), "en"),
    priceNote: perGroupNote(siteDisplayPrice("shibuya-harajuku", "en"), "en"),
  },
];

const relatedArticles = [
  {
    title: "Shinjuku Area Guide",
    path: "/blog/shinjuku-guide",
    description: "Everything you need to know about Tokyo's busiest district",
  },
  {
    title: "Shibuya & Harajuku Guide",
    path: "/blog/shibuya-harajuku-guide",
    description: "A local's guide to Shibuya Crossing, Takeshita Street, and beyond",
  },
];

const TokyoNightTour = () => {
  useEffect(() => {
    trackTourPageView("Tokyo Night Tour");
  }, []);

  return (
    <Layout>
      <SEO
        title="Tokyo Night Tour 2026: Private Yokocho & Izakaya Walk"
        description="Private evening tour of Tokyo nightlife with a licensed guide. Golden Gai, Omoide Yokocho, izakayas, hidden alleys. 3-4 hours, starts 6-7 PM. Groups 1-6."
        canonicalPath="/tours/tokyo-night-tour"
        hreflang={[
          { lang: "en", path: "/tours/tokyo-night-tour" },
          { lang: "x-default", path: "/tours/tokyo-night-tour" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <TourHero
          crumbs={crumbs}
          eyebrow="Night tour · 3–4 hours"
          title="Tokyo Private Night Tour"
          sub="Tokyo transforms after dark. Let a local show you why."
          image={{
            src: "/images/tours/tokyo-night-tour-hero.webp",
            alt: "Tokyo night tour - neon-lit streets of Shinjuku",
          }}
          facts={heroFacts}
        />

        <div className="jh-detail">
          <div className="jh-container jh-detail__grid">
            <div className="jh-detail__main">
              {/* Why Tokyo at night? */}
              <section>
                <span className="jh-eyebrow">After sunset</span>
                <h2 className="jh-h2">Why Tokyo at night?</h2>
                <p className="jh-text">
                  Tokyo is a completely different city after sunset. The neon lights,
                  the izakaya alleys, the energy of Shibuya Crossing at night.
                  These are experiences you simply cannot get during the day. The
                  daytime crowds thin out, the atmosphere shifts, and the city
                  reveals a warmer, more intimate side that most tourists never see.
                </p>
                <p className="jh-text">
                  But nighttime Tokyo can also be intimidating. Most bars are tiny,
                  unmarked, and have no English signage. Some establishments are
                  welcoming to visitors; others are not. Knowing the difference is
                  everything, and that's exactly what a local guide provides.
                </p>
                <p className="jh-text">
                  Whether you're a cocktail enthusiast, a street food lover, or
                  someone who wants to understand how Tokyoites actually spend their
                  evenings, this tour opens doors that would otherwise stay closed.
                </p>
              </section>

              {/* Sample night experiences */}
              <section>
                <span className="jh-eyebrow">Where we go</span>
                <h2 className="jh-h2">Sample night experiences</h2>
                <p className="jh-text">
                  Every night tour is customized to your interests. Here are some of
                  the experiences we can include. We'll pick the perfect combination
                  for you.
                </p>
                <div className="jh-cards">
                  {nightExperiences.map((experience) => (
                    <div key={experience.title} className="jh-card">
                      <span className="jh-experience-label jh-experience-label--top">{experience.area}</span>
                      <h3>{experience.title}</h3>
                      <p>{experience.description}</p>
                    </div>
                  ))}
                </div>
              </section>

              <section>
                <Gallery images={galleryImages} />
              </section>

              {/* What to expect */}
              <section>
                <span className="jh-eyebrow">On the night</span>
                <h2 className="jh-h2">What to expect</h2>
                <p className="jh-text">
                  Your night tour is a relaxed, flexible evening out in Tokyo with a
                  knowledgeable local by your side. Here's how it works.
                </p>
                <div className="jh-experience-topics">
                  <div>
                    <h3 className="jh-h3">Duration &amp; timing</h3>
                    <p className="jh-text">
                      Typically 3-4 hours, starting around 6 PM and wrapping up by
                      10 PM. We can adjust the start time based on your schedule and
                      the season. Summer sunsets are later, so we might start at 7
                      PM. The pace is yours to set; we're not rushing through a
                      checklist.
                    </p>
                  </div>
                  <div>
                    <h3 className="jh-h3">Your guide handles everything</h3>
                    <p className="jh-text">
                      Navigating Tokyo nightlife solo means deciphering handwritten
                      Japanese menus, figuring out unspoken bar etiquette, and hoping
                      you've chosen a place that welcomes visitors. Your guide
                      handles all of this: ordering in Japanese, explaining dishes
                      and drinks, managing cover charges, and reading the room so you
                      can simply enjoy the experience. Many of the best spots have no
                      English signage at all, and your guide's relationships with bar
                      owners open doors that guidebooks cannot.
                    </p>
                  </div>
                  <div>
                    <h3 className="jh-h3">Safety &amp; peace of mind</h3>
                    <p className="jh-text">
                      Tokyo is one of the safest major cities in the world, even at
                      night. That said, a small number of establishments in
                      entertainment districts use aggressive touts or inflated
                      pricing aimed at tourists. Your guide knows exactly which areas
                      and venues to avoid, so you experience only the genuine side of
                      Tokyo's nightlife. You'll never need to worry about being
                      overcharged or ending up somewhere uncomfortable.
                    </p>
                  </div>
                  <div>
                    <h3 className="jh-h3">Alcohol entirely optional</h3>
                    <p className="jh-text">
                      While Tokyo's bar scene is a highlight, non-drinking guests
                      enjoy this tour equally. Japan has a wonderful culture of
                      non-alcoholic beverages, from artisan teas and Japanese sodas
                      to elaborate mocktails. Many of our best nightlife spots are
                      actually about the food, the atmosphere, and the people
                      watching. The neon-lit streets, temple illuminations, and
                      energy of the city at night are spectacular whether you have a
                      cocktail or a Calpis soda in hand.
                    </p>
                  </div>
                </div>
              </section>

              {/* Practical notes */}
              <section>
                <span className="jh-eyebrow">Good to know</span>
                <h2 className="jh-h2">Practical notes</h2>
                <div className="jh-cards">
                  <div className="jh-card">
                    <h3>Dress code</h3>
                    <p>
                      Smart casual is perfect. You'll be walking between venues, so
                      comfortable shoes are essential. No need for anything formal.
                      Clean jeans and a nice top work well. Some upscale bars may have
                      a slightly dressier atmosphere, which we'll factor into your
                      route.
                    </p>
                  </div>
                  <div className="jh-card">
                    <h3>Food &amp; drinks</h3>
                    <p>
                      The food at each stop, one drink per stop and the small cover
                      charges some Golden Gai bars ask for are included in the tour
                      price. Extra rounds and premium drinks are paid at the venue.
                      Tell us when you book if you don't drink alcohol or have dietary
                      needs.
                    </p>
                  </div>
                  <div className="jh-card">
                    <h3>Last train &amp; getting home</h3>
                    <p>
                      Tokyo's last trains run between 11:30 PM and midnight. Your
                      guide will make sure you know the exact last train time for your
                      station and help you get to the platform. If you prefer to stay
                      out later, we'll help arrange a taxi or explain the night bus
                      options back to your hotel.
                    </p>
                  </div>
                  <div className="jh-card">
                    <h3>Pricing</h3>
                    <p>
                      One price for your whole group, set by group size. It covers
                      planning, guiding, and the food and drinks at the stops on
                      your route.
                    </p>
                  </div>
                </div>
              </section>

              {/* Price by group size */}
              <section>
                <span className="jh-eyebrow jh-experience-eyebrow">Pricing</span>
                <GroupTierPriceTable id="tokyo-night-tour" lang="en" halfDayLabel="3–4 hours" />
              </section>

              {/* What's included */}
              <section>
                <TourInclusions
                  lang="en"
                  includeMeals
                  tourIncluded={["Food at each stop", "One drink per stop", "Bar cover charges on your route"]}
                  tourExcluded={["Extra rounds and premium drinks (pay at the venue)"]}
                />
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
        <ValueComparison tourPrice={fromAmount} tieredId="tokyo-night-tour" tourName="Tokyo Night Tour" />

        <TourCommonFaq lang="en" extraFaqs={nightTourFaqs} />

        <RelatedTours
          eyebrow="Keep exploring"
          heading="Related tours & guides"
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
          heading="Ready for Tokyo after dark?"
          text="Tell us your dates and group size. We typically reply within 24 hours."
          ctaLabel="Check availability"
          to={contactHref}
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />
      </JhPage>

      <TourJsonLd
        lang="en"
        name="Tokyo Private Night Tour"
        description="Experience Tokyo after dark with a licensed local guide. Explore neon-lit streets, hidden bars, izakayas, and nightlife spots."
        path="/tours/tokyo-night-tour"
        area="Tokyo"
      />
      <StickyBookingBar lang="en" tourSlug="tokyo-night-tour" tourName="Tokyo Night Tour" price={siteDisplayPrice("tokyo-night-tour", "en")} />
    </Layout>
  );
};

export default TokyoNightTour;
