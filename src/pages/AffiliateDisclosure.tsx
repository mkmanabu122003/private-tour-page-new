import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";

const AffiliateDisclosure = () => (
  <Layout>
    <SEO
      title="Affiliate Disclosure | Tanuki Tabi Travel"
      description="How Tanuki Tabi Travel uses affiliate links to GetYourGuide, how we choose what to recommend, and how to tell an affiliate link from our own private tours."
      canonicalPath="/affiliate-disclosure"
      hreflang={[
        { lang: "en", path: "/affiliate-disclosure" },
        { lang: "es", path: "/es/affiliate-disclosure" },
        { lang: "x-default", path: "/affiliate-disclosure" },
      ]}
    />

    <section className="pt-16 pb-12 bg-secondary/30">
      <div className="container-section">
        <div className="max-w-2xl">
          <p className="text-label text-accent mb-3">Policy</p>
          <h1 className="heading-display text-foreground">Affiliate Disclosure</h1>
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
            Some links on this site earn us a commission. Here's exactly how that works.
          </p>
        </div>
      </div>
    </section>

    <section className="py-12">
      <div className="container-section">
        <div className="max-w-2xl space-y-8 text-muted-foreground leading-relaxed">
          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">What an affiliate link is</h2>
            <p>
              Some of our articles link to tours, tickets and experiences on GetYourGuide. If you
              click one of those links and book, GetYourGuide pays us a small commission.{" "}
              <strong className="text-foreground">You pay the same price</strong> as you would
              going to GetYourGuide directly.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">How you can tell</h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>Articles that contain affiliate links say so near the top of the page.</li>
              <li>
                Affiliate links sit in boxes marked <strong className="text-foreground">"Affiliate links"</strong>{" "}
                and open GetYourGuide in a new tab.
              </li>
              <li>
                Links to our own private tours and our inquiry form are not affiliate links. Those
                tours are run by Tanuki Tabi Travel and booked with us directly.
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">How we decide what to recommend</h2>
            <p>
              We arrange private tours with licensed guides, and we think that's the best way to
              see Japan for many travelers — but not for everyone. Group tours, entry tickets and
              short experiences are often the better choice for a tight budget, a solo trip, or a
              single attraction. When that's the case, we point you to GetYourGuide, where you can
              compare options, reviews and cancellation terms yourself.
            </p>
            <p className="mt-3">
              A commission never decides what we write. We don't accept payment for reviews, and
              GetYourGuide has no say over our content.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Bookings made on GetYourGuide</h2>
            <p>
              A booking made through an affiliate link is a contract between you, GetYourGuide and
              the tour provider. Prices, availability, refunds and customer service are handled by
              GetYourGuide under its own terms. Our{" "}
              <Link to="/cancellation-policy" className="text-accent hover:underline">
                cancellation policy
              </Link>{" "}
              applies only to tours booked with us.
            </p>
          </div>

          <div>
            <h2 className="text-xl font-medium text-foreground mb-3">Questions</h2>
            <p>
              If anything here is unclear, please{" "}
              <Link to="/contact" className="text-accent hover:underline">
                get in touch
              </Link>
              .
            </p>
          </div>

          <p className="text-sm">Last updated: December 2026</p>
        </div>
      </div>
    </section>
  </Layout>
);

export default AffiliateDisclosure;
