import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JuiceHome, type Testimonial } from "@/components/home/JuiceHome";

const testimonials: Testimonial[] = [
  {
    text: "We did 3 tours in Tokyo and Manabu's was by far the most informative and engaging. He was very clear in his delivery and offered interesting cultural insights as sidebars to each venue we visited. Highly recommended!",
    author: "Couple visiting Tokyo",
    rating: 5,
  },
  {
    text: "Manabu's tour was one of the best I've been on. He is professional, kind, very knowledgeable and an awesome story-teller. His route is well-planned and offers fun experiences. You can tell he is a full-time tour guide because of the effort he puts in.",
    author: "Solo traveler",
    rating: 5,
  },
  {
    text: "Our children loved it and as we wrap up our stay in Japan my daughter is still saying it was one of her favorite parts.",
    author: "Family of five, Asakusa tour with Nozomi",
    source: "email",
  },
  {
    text: "Nozomi was great and we had a nice tour. Thanks for your responsiveness!",
    author: "Couple, Tokyo walking tour with Nozomi",
    source: "email",
  },
];

const Index = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo Private Tour Guide | Custom Walking Tours | Tanuki Tabi Travel"
        description="Tokyo's licensed private tour guide with 500+ tours and 4.86★ rating. Custom walking tours for food, culture, history. Vegetarian & dietary needs welcome. Book direct."
        canonicalPath="/"
        hreflang={[
          { lang: "en", path: "/" },
          { lang: "es", path: "/es" },
          { lang: "x-default", path: "/" },
        ]}
      />

      {/* Home design: Juice layout (2026-12), shared with the other language
          via components/home/JuiceHome. */}
      <JuiceHome lang="en" testimonials={testimonials} />

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "TouristInformationCenter"],
            "name": "Tanuki Tabi Travel",
            "url": "https://tanuki-tabi-travel.com",
            "description": "Private walking tours of Tokyo planned by Manabu, a government-licensed guide interpreter with 500+ tours and a 4.86★ rating, and led by licensed guides.",
            "image": "https://tanuki-tabi-travel.com/assets/About_page_Manabu_team_photo-kZpmorG3.webp",
            "email": "info@tanuki-tabi-travel.com",
            "address": {
              "@type": "PostalAddress",
              "addressLocality": "Tokyo",
              "addressCountry": "JP",
            },
            "priceRange": "¥¥¥",
            "knowsLanguage": "en",
            "hasCredential": "National Government Licensed Guide Interpreter (全国通訳案内士)",
            "review": testimonials.map((t) => ({
              "@type": "Review",
              "reviewBody": t.text,
              "author": { "@type": "Person", "name": t.author },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": "5",
                "bestRating": "5",
              },
            })),
          }),
        }}
      />
    </Layout>
  );
};

export default Index;
