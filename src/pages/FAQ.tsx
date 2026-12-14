import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { siteDisplayPrice } from "@/data/tourPrices";
import { customTokyoLine, largeGroupLine, paymentLine } from "@/data/bookingRules";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { AnchorNav } from "@/components/jh/AnchorNav";
import { FaqAccordion } from "@/components/jh/FaqAccordion";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";

interface FAQItem {
  question: string;
  answer: string;
  link?: { text: string; to: string };
}

interface FAQCategory {
  id: string;
  title: string;
  items: FAQItem[];
}

const faqCategories: FAQCategory[] = [
  {
    id: "booking",
    title: "Booking & pricing",
    items: [
      {
        question: "How much does a private tour cost?",
        answer: `Our Tokyo walking tours range from ${siteDisplayPrice("imperial-palace", "en")} to ${siteDisplayPrice("yanaka", "en")} per group depending on the tour and duration. Day trips to Kamakura (${siteDisplayPrice("kamakura-day-trip", "en")}), Hakone (${siteDisplayPrice("hakone-day-trip", "en")}), and Nikko (${siteDisplayPrice("nikko-day-trip", "en")}) are priced per group too. On cherry blossom (Mar 20 – Apr 10) and autumn leaves (Nov 15 – Dec 5) dates, prices are 15% higher. ${customTokyoLine("en")}. Prices cover 1 to 6 people. ${largeGroupLine("en")} Check each tour page for specific rates, or contact us for a custom quote.`,
      },
      {
        question: "How do I book a tour?",
        answer: "Simply visit our Contact page and tell us your preferred date, group size, and interests. We'll respond within 24 hours with availability and a suggested itinerary.",
      },
      {
        question: "How far in advance should I book?",
        answer: "We recommend booking at least 1-2 weeks in advance, especially during peak seasons (March-May for cherry blossoms, October-November for autumn). Last-minute bookings are sometimes possible, just ask!",
      },
      {
        question: "Can I book for just 1 person?",
        answer: "Yes! Solo travelers are very welcome. Prices are per group for 1 to 6 people, so a solo traveler pays the same group price.",
      },
      {
        question: "How do I pay?",
        answer: `${paymentLine("en")} We send a PayPal invoice, and you don't need a PayPal account to pay it. Your tour is confirmed once payment arrives.`,
      },
    ],
  },
  {
    id: "tours",
    title: "About the tours",
    items: [
      {
        question: 'What is a "Government-Licensed Guide"?',
        answer: "The National Government Licensed Guide Interpreter (全国通訳案内士) is a national certification issued by the Japanese government. It requires passing rigorous exams covering Japanese history, geography, culture, and English proficiency. It is the only nationally recognized professional tour guide certification in Japan.",
      },
      {
        question: "Are your tours private?",
        answer: "Yes, all our tours are 100% private. It's just you and your group with your guide. No strangers, no fixed schedule. You set the pace.",
      },
      {
        question: "What happens if it rains?",
        answer: "Tours run rain or shine. Tokyo has many covered areas, indoor stops, and underground passages. Your guide will adapt the route for weather. We only cancel for severe weather warnings (typhoons etc.), in which case you'll receive a full refund or reschedule. For full details, see our cancellation policy.",
        link: { text: "See our cancellation policy →", to: "/cancellation-policy" },
      },
      {
        question: "Can you accommodate dietary restrictions?",
        answer: "Absolutely. Let us know in advance and your guide will recommend restaurants that cater to vegetarian, vegan, halal, gluten-free, or allergy-specific needs.",
      },
      {
        question: "Are your tours suitable for children?",
        answer: "Yes! We regularly welcome families with children of all ages. Our routes are mostly flat and pram-friendly. Your guide will adjust the pace and content to keep younger travelers engaged.",
      },
      {
        question: "Can you accommodate wheelchair users?",
        answer: "We do our best to make tours accessible. Please let us know in advance and we'll plan a route that avoids stairs and uses accessible entrances. Some historic sites have limited accessibility, and your guide will plan accordingly.",
      },
    ],
  },
  {
    id: "day-trips",
    title: "Day trips",
    items: [
      {
        question: "How do we get to Kamakura / Hakone / Nikko?",
        answer: "By train from central Tokyo. Your guide meets you at your hotel or a convenient station and handles all navigation. Train fares are not included in the tour price but your guide will help you purchase tickets.",
      },
      {
        question: "Is it worth doing a day trip with a guide vs. on my own?",
        answer: 'While you can certainly visit these destinations independently, a guide provides three key benefits: (1) efficient navigation of complex transport systems, (2) deep cultural and historical context at each site, and (3) flexibility to adjust the itinerary based on weather, crowds, and your energy level. Most travelers tell us the guide transformed their experience from "visiting places" to "understanding Japan."',
      },
      {
        question: "Can I combine a day trip with a Tokyo tour?",
        answer: "Yes! Many guests book a Tokyo walking tour for one day and a day trip for another. We offer multi-day packages, so contact us for details.",
      },
    ],
  },
  {
    id: "practical",
    title: "Practical",
    items: [
      {
        question: "Where do we meet?",
        answer: "Your guide can meet you at your hotel lobby, a nearby train station, or any convenient location in central Tokyo. We'll confirm the meeting point when you book.",
      },
      {
        question: "What should I wear / bring?",
        answer: "Comfortable walking shoes are essential. We recommend layers (Tokyo weather changes quickly), a water bottle, and sun protection in summer. Your guide will advise on any specific needs for your chosen tour.",
      },
      {
        question: "Do I need to tip?",
        answer: "Tipping is not customary in Japan and not expected. If you enjoyed the tour, a kind review is always appreciated!",
      },
    ],
  },
];

const allFaqs = faqCategories.flatMap((cat) => cat.items);

const crumbs = [{ name: "Home", path: "/" }, { name: "FAQ" }];

const FAQ = () => {
  return (
    <Layout>
      <SEO
        title="FAQ | Tokyo Private Tour Guide Questions | Tanuki Tabi Travel"
        description="Answers to common questions about Tokyo private tours with Tanuki Tabi Travel: booking, pricing, cancellations, and what to expect on your guided walk."
        canonicalPath="/faq"
        hreflang={[
          { lang: "en", path: "/faq" },
          { lang: "es", path: "/es/faq" },
          { lang: "x-default", path: "/faq" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Questions"
          title="Frequently Asked Questions"
          sub={
            <>
              Find answers to common questions about our tours. Can't find what you're looking for?{" "}
              <Link to="/contact" className="jh-gold-link">
                Contact us directly
              </Link>
              .
            </>
          }
        />
        <AnchorNav
          label="FAQ categories"
          items={faqCategories.map((cat) => ({ id: cat.id, label: cat.title, count: cat.items.length }))}
        />

        <div className="jh-container jh-policy-cats">
          {faqCategories.map((category) => (
            <section key={category.id} id={category.id} className="jh-policy-cat jh-anchor-target">
              <div>
                <h2 className="jh-h2">{category.title}</h2>
              </div>
              <FaqAccordion
                items={category.items.map((faq) => ({
                  question: faq.question,
                  answer: (
                    <div className="jh-policy-answer">
                      <p>{faq.answer}</p>
                      {faq.link && (
                        <p>
                          <Link to={faq.link.to}>{faq.link.text}</Link>
                        </p>
                      )}
                    </div>
                  ),
                }))}
              />
            </section>
          ))}
        </div>

        <CtaBand
          heading="Still have questions?"
          text="Tell us about your trip and Manabu will personally find the right guide for you. We typically respond within 24 hours."
          ctaLabel="Send an inquiry"
          to="/contact"
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />

        {/* FAQPage Schema: built from the same data as the visible FAQ */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "FAQPage",
              "mainEntity": allFaqs.map((faq) => ({
                "@type": "Question",
                "name": faq.question,
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": faq.answer,
                },
              })),
            }),
          }}
        />
      </JhPage>
    </Layout>
  );
};

export default FAQ;
