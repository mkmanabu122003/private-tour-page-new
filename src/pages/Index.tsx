import { Link } from "react-router-dom";
import { ArrowRight, Star } from "lucide-react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { trackBookNowClick } from "@/lib/ga4";
import { TourCard } from "@/components/tours/TourCard";
import { AgencyHero, NetworkStats, HowItWorks, GuideNetwork, FounderNote } from "@/components/home/AgencySections";
import { siteDisplayPrice } from "@/data/tourPrices";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

import tourUeno from "@/assets/tour-ueno.webp";
import imperialPalace from "@/assets/imperial-palace.webp";

const tours = [
  {
    id: "asakusa",
    title: "Asakusa Walking Tour",
    description: "Discover the heart of old Tokyo. Visit Senso-ji Temple, explore traditional shops, and taste local street food.",
    duration: "3 hours",
    price: siteDisplayPrice("asakusa", "en"),
    difficulty: "Easy",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
  },
  {
    id: "yanaka",
    title: "Ueno & Yanaka Discovery",
    description: "Experience the nostalgic charm of old Tokyo neighborhoods, traditional temples, and hidden local spots.",
    duration: "4 hours",
    price: siteDisplayPrice("yanaka", "en"),
    difficulty: "Easy",
    image: tourUeno,
  },
  {
    id: "shibuya-harajuku",
    title: "Shibuya & Harajuku Tour",
    description: "Explore Tokyo's youth culture hub. From the famous Shibuya Crossing to trendy Harajuku streets and Meiji Shrine.",
    duration: "3.5 hours",
    price: siteDisplayPrice("shibuya-harajuku", "en"),
    difficulty: "Easy",
    image: "/images/tours/shibuya-crossing-tokyo.webp",
  },
  {
    id: "tsukiji-ginza",
    title: "Tsukiji & Ginza Tour",
    description: "Experience Tokyo's culinary delights at Tsukiji Outer Market and stroll through the upscale Ginza shopping district.",
    duration: "3 hours",
    price: siteDisplayPrice("tsukiji-ginza", "en"),
    difficulty: "Easy",
    image: "/images/tours/tsukiji-outer-market.webp",
  },
  {
    id: "imperial-palace",
    title: "Imperial Palace & Marunouchi",
    description: "Discover Tokyo's historical heart and modern business district. Walk through the East Gardens and see the Imperial Palace.",
    duration: "2.5 hours",
    price: siteDisplayPrice("imperial-palace", "en"),
    difficulty: "Easy",
    image: imperialPalace,
  },
  {
    id: "kamakura-day-trip",
    title: "Kamakura Day Trip",
    description: "Explore Kamakura's Great Buddha, ancient temples, and coastal charm on a private day trip from Tokyo.",
    duration: "7-8 hours",
    price: siteDisplayPrice("kamakura-day-trip", "en"),
    difficulty: "Easy-Moderate",
    image: "/images/tours/kamakura-great-buddha.webp",
  },
  {
    id: "hakone-day-trip",
    title: "Hakone Day Trip",
    description: "See Mt. Fuji, cruise Lake Ashi, and experience hot spring culture on a private guided day trip from Tokyo.",
    duration: "8-10 hours",
    price: siteDisplayPrice("hakone-day-trip", "en"),
    difficulty: "Easy",
    image: "/images/tours/hakone-lake-ashi-fuji.webp",
  },
  {
    id: "nikko-day-trip",
    title: "Nikko Day Trip",
    description: "Visit UNESCO World Heritage Toshogu Shrine, stunning waterfalls, and mountain scenery on a day trip from Tokyo.",
    duration: "9-10 hours",
    price: siteDisplayPrice("nikko-day-trip", "en"),
    difficulty: "Moderate",
    image: "/images/tours/nikko-toshogu.webp",
  },
  {
    id: "custom",
    title: "Custom Private Tour",
    description: "Create your perfect Tokyo experience. Tell me your interests and I'll design a personalized itinerary just for you.",
    duration: "Flexible",
    price: "Tailored to your trip",
    difficulty: "Customizable",
    // TODO: replace with custom tour image (e.g. a map, planning scene, or collage)
    image: "/images/tour-photos/group-photo.webp",
  },
];

const testimonials = [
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
    text: "This was an excellent tour. Manabu was entertaining, charismatic and knowledgeable. All places visited were awesome and he provided very interesting tips. A great start to our Japan trip.",
    author: "First-time visitors to Japan",
    rating: 5,
  },
];

const tourMatchCards = [
  {
    title: "First Time in Tokyo",
    description: "Start with Asakusa, temples, old streets, and essential cultural context.",
    image: "/images/tours/asakusa-kaminarimon-gate.webp",
    href: "/tours/asakusa",
  },
  {
    title: "Food & Markets",
    description: "Taste local flavors around Tsukiji, Ginza, and traditional food streets.",
    image: "/images/tours/tsukiji-outer-market.webp",
    href: "/tours/tsukiji-ginza",
  },
  {
    title: "Quiet Old Tokyo",
    description: "Slow down in Yanaka, Ueno, temples, and nostalgic neighborhoods.",
    image: "/images/blog/yanaka-ginza-shopping-street.webp",
    href: "/tours/yanaka",
  },
  {
    title: "Day Trips from Tokyo",
    description: "Explore Kamakura, Hakone, or Nikko with transport handled for you.",
    image: "/images/blog/hakone-fuji-comparison.webp",
    href: "/tours",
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

      {/* Agency positioning (docs/design-proposal.md, direction A):
          hero → network in numbers → how it works → guide network → founder.
          Sections are shared with /es via components/home/AgencySections. */}
      <AgencyHero lang="en" />
      <NetworkStats lang="en" />
      <HowItWorks lang="en" />
      <GuideNetwork lang="en" />
      <FounderNote lang="en" />

      {/* Testimonials — moved up from below Featured Tours so credibility
          via real guest words reaches users before the 30% scroll dropoff
          observed in Clarity. Replaces the Trust Signals stat row, whose
          content was already covered by the hero subtitle. */}
      <section className="py-20 md:py-28 bg-card border-b border-border">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Reviews from Manabu's tours
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              What Travelers Say
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
            <blockquote className="flex h-full flex-col overflow-hidden bg-background border border-border rounded-lg shadow-[var(--shadow-card)]">
              <div className="aspect-[16/9] overflow-hidden bg-muted">
                <img
                  src="/images/tour-photos/asakusa-guest-selfie.webp"
                  alt="Manabu with guests during a private walking tour in Asakusa"
                  className="h-full w-full object-cover"
                  loading="lazy"
                  width={900}
                  height={506}
                />
              </div>
              <div className="flex flex-1 flex-col p-7 md:p-8">
                <div className="flex gap-1 mb-5">
                  {Array.from({ length: testimonials[0].rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-xl md:text-2xl font-serif leading-snug text-foreground">
                  "{testimonials[0].text}"
                </p>
                <footer className="mt-auto pt-6">
                  <div className="border-t border-border pt-5">
                  <cite className="not-italic font-medium text-foreground text-sm">
                    - {testimonials[0].author}
                  </cite>
                  </div>
                </footer>
              </div>
            </blockquote>

            <div className="grid gap-6">
              {testimonials.slice(1).map((testimonial) => (
              <blockquote
                key={testimonial.author}
                className="bg-background border border-border rounded-lg p-6"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-5 h-5 fill-gold text-gold"
                    />
                  ))}
                </div>
                <p className="text-muted-foreground leading-[1.65] mb-4">
                  "{testimonial.text}"
                </p>
                <footer className="pt-4 border-t border-border">
                  <cite className="not-italic font-medium text-foreground text-sm">
                    - {testimonial.author}
                  </cite>
                </footer>
              </blockquote>
              ))}
            </div>
          </div>

          <p className="mt-8 text-center text-sm text-muted-foreground">
            500+ tours guided for travelers worldwide
          </p>
        </div>
      </section>

      {/* Tour Finder */}
      <section className="py-16 md:py-20 bg-background border-b border-border">
        <div className="container-section">
          <div className="max-w-3xl mb-10">
            <p className="eyebrow mb-4">
              Start Here
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Which Tour Is Right for You?
            </h2>
            <p className="mt-5 text-[1.0625rem] md:text-[1.1875rem] leading-[1.6] text-muted-foreground max-w-2xl">
              Choose the kind of day you want first, then compare the full tour options below.
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {tourMatchCards.map((card) => (
              <Link
                key={card.title}
                to={card.href}
                className="group grid overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-accent/50 hover:shadow-[var(--shadow-card)] sm:grid-cols-[190px_1fr]"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted sm:aspect-auto">
                  <img
                    src={card.image}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                    width={520}
                    height={390}
                  />
                </div>
                <div className="flex min-h-[190px] flex-col p-6">
                  <h3 className="font-serif text-2xl font-semibold leading-[1.2] tracking-tight text-foreground">
                    {card.title}
                  </h3>
                  <p className="mt-3 text-[0.95rem] leading-[1.6] text-muted-foreground">
                    {card.description}
                  </p>
                  <div className="mt-auto pt-6 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-accent-ink">
                    <span>See recommended tour</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-8 rounded-lg border border-border bg-card px-5 py-4 sm:flex sm:items-center sm:justify-between sm:gap-6">
            <p className="text-sm leading-[1.6] text-muted-foreground">
              Not sure where to start? Tell us your dates, interests, and pace, and we will suggest a route.
            </p>
            <Link
              to="/tours/custom"
              className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-ink sm:mt-0"
            >
              Custom private tour
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section id="featured-tours" className="py-20 md:py-28 bg-secondary/30 scroll-mt-20">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Explore Tokyo
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Featured Tours
            </h2>
            <p className="mt-5 text-[1.0625rem] md:text-[1.1875rem] leading-[1.6] text-muted-foreground max-w-2xl">
              Choose from carefully curated walking tours or create your own custom experience.
            </p>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {tours.map((tour) => (
                  <CarouselItem key={tour.id} className="md:basis-1/2 lg:basis-1/3">
                    <TourCard {...tour} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>

          <div className="mt-12 text-center">
            <Link to="/tours" className="btn-outline">
              View All Tours
              <ArrowRight className="btn-arrow" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tour Photos */}
      <section aria-label="Tour photos" className="py-20 md:py-28 bg-secondary/30">
        <div className="container-section">
          <div className="mb-12 max-w-3xl">
            <p className="eyebrow mb-4">
              Real Tours
            </p>
            <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight text-foreground">
              Tours in Photos
            </h2>
          </div>

          <div className="relative px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent>
                {[
                  { src: "/images/tour-photos/sumida-river-group-selfie.webp", alt: "Manabu and tour guests pose for a selfie along the Sumida River in Tokyo", caption: "Riverside walk with guests" },
                  { src: "/images/tour-photos/sumida-river-skytree-view.webp", alt: "Tour guests looking out at Tokyo Skytree from the Sumida River promenade", caption: "Skytree views from the Sumida riverside" },
                  { src: "/images/tour-photos/asakusa-incense-cauldron-guests.webp", alt: "Guests bathing in healing incense smoke at the Senso-ji main hall cauldron", caption: "Guiding the incense ritual at Senso-ji" },
                  { src: "/images/tour-photos/asakusa-kaminarimon-dragon-detail.webp", alt: "Manabu pointing out the hidden dragon carving beneath the Kaminarimon lantern in Asakusa", caption: "The hidden dragon under Kaminarimon" },
                  { src: "/images/tour-photos/asakusa-omikuji-fortune-drawing.webp", alt: "Tour guests drawing omikuji fortune slips at Senso-ji in Asakusa", caption: "Drawing fortunes at Senso-ji" },
                  { src: "/images/tour-photos/asakusa-nakamise-morning-walk.webp", alt: "Tour guests walking the Nakamise-dori shopping street in Asakusa", caption: "Quiet stroll on Nakamise-dori" },
                  { src: "/images/tour-photos/group-photo.webp", alt: "Group tour with guests at a Tokyo shrine", caption: "Group tour in Tokyo" },
                  { src: "/images/tour-photos/photo1.webp", alt: "Selfie with guests along the Sumida River with Tokyo Skytree in the background", caption: "Strolling along the Sumida River" },
                  { src: "/images/tour-photos/photo2.webp", alt: "Selfie with guests near Tokyo Skytree by the Sumida River", caption: "Near Tokyo Skytree with guests" },
                  { src: "/images/tour-photos/asakusa-guest-selfie.webp", alt: "Selfie with guests by the Sumida River near Asakusa with Asahi Beer Tower in the background", caption: "Exploring Asakusa with guests" },
                ].map((photo) => (
                  <CarouselItem key={photo.src} className="md:basis-1/2 lg:basis-1/3">
                    <figure className="flex flex-col">
                      <div className="aspect-[4/3] overflow-hidden rounded-lg">
                        <img
                          src={photo.src}
                          alt={photo.alt}
                          className="w-full h-full object-cover object-top"
                          loading="lazy"
                          width={600}
                          height={450}
                        />
                      </div>
                      <figcaption className="mt-2 text-sm text-muted-foreground">{photo.caption}</figcaption>
                    </figure>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-indigo text-indigo-foreground">
        <div className="container-section text-center">
          <p className="inline-flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#f4e5b6] mb-4">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            Plan your trip
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
          </p>
          <h2 className="font-serif text-[2rem] md:text-[2.75rem] font-semibold leading-[1.15] tracking-tight">Ready to Explore Japan?</h2>
          <p className="mt-4 text-indigo-foreground/80 max-w-xl mx-auto">
            Tell us your dates and interests — we'll reply within 24 hours with a matched guide
            and a personalized plan. Pay only when the plan feels right.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/contact"
              data-cta="book-now-footer"
              className="btn-accent-on-dark"
              onClick={() => trackBookNowClick("Request a Tour", "footer")}
            >
              Request a Tour
              <ArrowRight className="btn-arrow" />
            </Link>
            <Link to="/tours" className="inline-flex items-center justify-center px-6 py-3 border-2 border-indigo-foreground/30 text-indigo-foreground font-medium rounded-full transition-all duration-300 ease-out hover:bg-indigo-foreground/10 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-foreground/50">
              Browse Tours
            </Link>
          </div>
          <p className="mt-5 text-xs text-indigo-foreground/65 tracking-wide">
            Reply within 24 hours · No deposit until you approve
          </p>
        </div>
      </section>

      {/* JSON-LD Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": ["LocalBusiness", "TouristInformationCenter"],
            "name": "Tanuki Tabi Travel",
            "url": "https://tanuki-tabi-travel.com",
            "description": "Private walking tours of Tokyo led by Manabu, a government-licensed guide interpreter with 500+ tours and a 4.86★ rating.",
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
