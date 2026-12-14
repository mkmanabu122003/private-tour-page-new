import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { AnchorNav } from "@/components/jh/AnchorNav";
import { TourSection } from "@/components/jh/TourSection";
import { InfoBand } from "@/components/jh/InfoBand";
import { CtaBand } from "@/components/jh/CtaBand";
import { siteDisplayPrice, withFrom, perGroupNote } from "@/data/tourPrices";
import { customTokyoLine, largeGroupShort, paymentShort } from "@/data/bookingRules";
import tourAsakusa from "@/assets/tour-asakusa.webp";
import tourUeno from "@/assets/tour-ueno.webp";
import tourYanaka from "@/assets/tour-yanaka.webp";
import shibuyaCrossing from "@/assets/shibuya-crossing.webp";
import tsukijiMarket from "@/assets/tsukiji-market.webp";
import imperialPalace from "@/assets/imperial-palace.webp";
import hamarikyu from "@/assets/hamarikyu.webp";

export const tokyoTours = [
  {
    id: "asakusa",
    category: "Culture",
    title: "Asakusa Walking Tour",
    description: "Discover the heart of old Tokyo. Visit Senso-ji Temple, explore traditional shops along Nakamise Street, and taste authentic local street food.",
    duration: "3 hours",
    price: siteDisplayPrice("asakusa", "en"),
    difficulty: "Easy",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
  },
  {
    id: "yanaka",
    category: "Old Tokyo",
    title: "Ueno & Yanaka Discovery",
    description: "Experience the nostalgic charm of old Tokyo neighborhoods. Wander through traditional temples, cemetery paths, and discover hidden local cafes.",
    duration: "4 hours",
    price: siteDisplayPrice("yanaka", "en"),
    difficulty: "Easy",
    image: tourYanaka,
  },
  {
    id: "shibuya-harajuku",
    category: "Pop culture",
    title: "Shibuya & Harajuku Tour",
    description: "Explore Tokyo's youth culture hub. From the famous Shibuya Crossing to trendy Harajuku streets, and find peace at the serene Meiji Shrine.",
    duration: "3.5 hours",
    price: siteDisplayPrice("shibuya-harajuku", "en"),
    difficulty: "Easy",
    image: shibuyaCrossing,
  },
  {
    id: "tsukiji-ginza",
    category: "Food",
    title: "Tsukiji & Ginza Tour",
    description: "Experience Tokyo's culinary delights at Tsukiji Outer Market and stroll through the upscale Ginza shopping district with its blend of tradition and luxury.",
    duration: "3 hours",
    price: siteDisplayPrice("tsukiji-ginza", "en"),
    difficulty: "Easy",
    image: "/images/tours/tsukiji-outer-market.webp",
  },
  {
    id: "imperial-palace",
    category: "History",
    title: "Imperial Palace & Marunouchi",
    description: "Discover Tokyo's historical heart and modern business district. Walk through the beautiful East Gardens and see the majestic Imperial Palace grounds.",
    duration: "2.5 hours",
    price: siteDisplayPrice("imperial-palace", "en"),
    difficulty: "Easy",
    image: imperialPalace,
  },
  {
    id: "custom",
    category: "Your plan",
    title: "Custom Private Tour",
    description: "Create your perfect Tokyo experience. Share your interests (food, history, photography, anime) and I'll design a personalized itinerary just for you.",
    duration: "Flexible",
    price: siteDisplayPrice("custom", "en"),
    difficulty: "Customizable",
    image: hamarikyu,
  },
];

export const experienceTours = [
  {
    id: "tokyo-food-tour",
    category: "Food",
    title: "Tokyo Food Tour",
    description: "Taste Tokyo's best food with a local licensed guide. From Tsukiji street food to hidden ramen shops, customize your private food tour experience.",
    duration: "3-7 hours",
    price: siteDisplayPrice("tokyo-food-tour", "en"),
    difficulty: "Easy",
    image: tsukijiMarket,
  },
  {
    id: "tokyo-night-tour",
    category: "Nightlife",
    title: "Tokyo Night Tour",
    description: "Experience Tokyo after dark with a local guide. Explore neon-lit streets, hidden bars, izakayas, and nightlife spots safely with a licensed private guide.",
    duration: "3-4 hours",
    price: siteDisplayPrice("tokyo-night-tour", "en"),
    difficulty: "Easy",
    image: "/images/tours/night-tour-golden-gai.webp",
  },
];

export const dayTrips = [
  {
    id: "kamakura-day-trip",
    category: "Day trip",
    title: "Kamakura Day Trip",
    description: "Explore Kamakura's Great Buddha, ancient temples, and coastal charm on a private day trip from Tokyo with a licensed guide.",
    duration: "7-8 hours",
    price: siteDisplayPrice("kamakura-day-trip", "en"),
    difficulty: "Easy-Moderate",
    image: "/images/tours/kamakura-great-buddha.webp",
  },
  {
    id: "hakone-day-trip",
    category: "Day trip",
    title: "Hakone Day Trip",
    description: "See Mt. Fuji, cruise Lake Ashi, ride the ropeway over volcanic valleys, and experience hot spring culture on a private guided day trip.",
    duration: "8-10 hours",
    price: siteDisplayPrice("hakone-day-trip", "en"),
    difficulty: "Easy",
    image: "/images/tours/hakone-lake-ashi-fuji.webp",
  },
  {
    id: "nikko-day-trip",
    category: "Day trip",
    title: "Nikko Day Trip",
    description: "Visit Nikko's UNESCO World Heritage Toshogu Shrine, stunning waterfalls, and mountain scenery on a private guided day trip from Tokyo.",
    duration: "9-10 hours",
    price: siteDisplayPrice("nikko-day-trip", "en"),
    difficulty: "Moderate",
    image: "/images/blog/nikko-toshogu-hero.webp",
  },
];

const crumbs = [{ name: "Home", path: "/" }, { name: "Tours" }];

type ListingTour = (typeof tokyoTours)[number];

const toCard = (tour: ListingTour) => ({
  key: tour.id,
  to: `/tours/${tour.id}`,
  image: tour.image,
  imageAlt: tour.title,
  category: tour.category,
  title: tour.title,
  meta: `${tour.duration} · English · Spanish`,
  price: withFrom(tour.price, "en"),
  priceNote: perGroupNote(tour.price, "en"),
});

const Tours = () => {
  return (
    <Layout>
      <SEO
        title="Tokyo Tours & Day Trips | Private Guided Tours | Tanuki Tabi Travel"
        description="Browse private Tokyo walking tours led by a certified guide. Asakusa, Shibuya, Harajuku, Yanaka, Kamakura day trips and more. All fully personalized."
        canonicalPath="/tours"
        hreflang={[
          { lang: "en", path: "/tours" },
          { lang: "es", path: "/es/tours" },
          { lang: "x-default", path: "/tours" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Explore Tokyo"
          title="Private Tours & Day Trips"
          sub="Discover Tokyo's rich culture through immersive walking tours, or explore beyond the city with private day trips to Kamakura, Hakone, and Nikko."
          image={{
            src: "/images/pages/tours-hero-nakamise-1200.webp",
            srcSet: "/images/pages/tours-hero-nakamise-800.webp 800w, /images/pages/tours-hero-nakamise-1200.webp 1200w",
            alt: "Guests on a morning walking tour through a shopping arcade in Asakusa",
            width: 1200,
            height: 640,
          }}
        />
        <AnchorNav
          label="Tour categories"
          items={[
            { id: "walking", label: "Tokyo walking tours", count: tokyoTours.length },
            { id: "experience", label: "Experience tours", count: experienceTours.length },
            { id: "day-trips", label: "Day trips", count: dayTrips.length },
            { id: "booking", label: "How booking works" },
          ]}
        />
        <TourSection
          id="walking"
          eyebrow="With a licensed guide"
          heading="Tokyo Walking Tours"
          intro="Neighborhood walks of 2.5 to 4 hours. Every tour is private: just your group, at your pace."
          tours={tokyoTours.map(toCard)}
        />
        <TourSection
          id="experience"
          eyebrow="Food and Tokyo after dark"
          heading="Experience Tours"
          intro="Dive deep into Tokyo's food scene or explore the city after dark with a private guide who knows the best local spots."
          tours={experienceTours.map(toCard)}
        />
        <TourSection
          id="day-trips"
          eyebrow="Beyond the city"
          heading="Day Trips from Tokyo"
          intro="Explore beyond Tokyo with a private guide. Each day trip includes full-day guide service, transport navigation, and cultural commentary."
          tours={dayTrips.map(toCard)}
        />
        <InfoBand
          id="booking"
          columns={[
            {
              eyebrow: "On every tour",
              title: "What's Included",
              items: [
                "Professional local guide",
                "Cultural insights & local stories",
                "Photo opportunities",
                "Flexible pace & stops",
              ],
            },
            {
              eyebrow: "How tours run",
              title: "Tour Details",
              items: [
                "Private tours only",
                "Guided in English or Spanish",
                "Morning or afternoon slots",
                "Rain or shine (with adjustments)",
                customTokyoLine("en"),
                largeGroupShort("en"),
              ],
            },
            {
              eyebrow: "Before you book",
              title: "Booking Info",
              items: [
                "Book at least 48 hours ahead",
                ...paymentShort("en"),
                "Custom tours available",
                <Link key="cancel" to="/cancellation-policy">Cancellation policy</Link>,
              ],
            },
          ]}
        />
        <CtaBand
          heading="Not sure which tour fits?"
          text="Tell us your dates and interests. Manabu will suggest a route and the right guide, usually within 24 hours."
          ctaLabel="Plan a custom tour"
          to="/contact"
          imageAlt="Sunlight on a quiet moss garden in Kyoto"
        />
      </JhPage>
    </Layout>
  );
};

export default Tours;
