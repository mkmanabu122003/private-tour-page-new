import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";

const crumbs = [{ name: "Home", path: "/" }, { name: "Affiliate disclosure" }];

const AffiliateDisclosure = () => (
  <Layout>
    <SEO
      title="Affiliate Disclosure | Tanuki Tabi Travel"
      description="How Tanuki Tabi Travel uses affiliate links to outside booking sites, how we choose what to recommend, and how to tell an affiliate link from our own private tours."
      canonicalPath="/affiliate-disclosure"
      hreflang={[
        { lang: "en", path: "/affiliate-disclosure" },
        { lang: "es", path: "/es/affiliate-disclosure" },
        { lang: "x-default", path: "/affiliate-disclosure" },
      ]}
      breadcrumbs={crumbs}
    />

    <JhPage>
      <PageHero
        crumbs={crumbs}
        eyebrow="Policy"
        title="Affiliate Disclosure"
        sub="Some links on this site earn us a commission. Here's exactly how that works."
      />

      <section className="jh-sec">
        <div className="jh-container">
          <div className="jh-prose jh-policy-prose">
            <h2>What an affiliate link is</h2>
            <p>
              Some of our articles and our trip-logistics page link to tours, tickets, transport
              passes, rentals and other services on outside booking sites. If you click one of
              those links and book, the booking site pays us a small commission.{" "}
              <strong>You pay the same price</strong> as you would going to that site directly.
            </p>

            <h2>How you can tell</h2>
            <ul>
              <li>Pages that contain affiliate links say so near the top of the page.</li>
              <li>
                Affiliate links take you to an outside booking site. Some go there directly, and
                some pass through a short tanuki-tabi-travel.com/go/ address first.
              </li>
              <li>
                Links to our own private tours and our inquiry form are not affiliate links. Those
                tours are run by Tanuki Tabi Travel and booked with us directly.
              </li>
            </ul>

            <h2>How we decide what to recommend</h2>
            <p>
              We arrange private tours with licensed guides, and we think that's the best way to
              see Japan for many travelers — but not for everyone. A data plan, a train pass, an
              entry ticket or a short experience is often something you simply book yourself.
              When that's the case, we point you to a booking site where you can compare options,
              reviews and cancellation terms yourself.
            </p>
            <p>
              A commission never decides what we write. We don't accept payment for reviews, and
              no booking site has a say over our content.
            </p>

            <h2>Bookings made on other sites</h2>
            <p>
              A booking made through an affiliate link is a contract between you, the booking
              site and the service provider. Prices, availability, refunds and customer service
              are handled by the booking site under its own terms. Our{" "}
              <Link to="/cancellation-policy">cancellation policy</Link>{" "}
              applies only to tours booked with us.
            </p>

            <h2>Questions</h2>
            <p>
              If anything here is unclear, please{" "}
              <Link to="/contact">
                get in touch
              </Link>
              .
            </p>

            <p className="jh-updated">Last updated: December 2026</p>
          </div>
        </div>
      </section>
      <CtaBand
        heading="Still have questions?"
        text="Tell us about your trip and Manabu will personally find the right guide for you. We typically respond within 24 hours."
        ctaLabel="Send an inquiry"
        to="/contact"
        imageAlt="Sunlight on a quiet moss garden in Kyoto"
      />
    </JhPage>
  </Layout>
);

export default AffiliateDisclosure;
