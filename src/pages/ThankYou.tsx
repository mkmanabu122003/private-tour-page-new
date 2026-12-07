import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { Arrow } from "@/components/jh/Arrow";
import "@/styles/jh-contact.css";

// Built only from what this page already says (24-hour reply, no booking
// until that exchange is done).
const steps: [string, string][] = [
  ["Inquiry received", "The request has reached us."],
  ["Reply within 24 hours", "A coordinator replies with availability and a suggested plan."],
  ["Booking confirmation", "No booking is confirmed until that exchange is done."],
];

const ThankYou = () => {
  return (
    <Layout>
      <SEO
        title="Thanks, we received your inquiry | Tanuki Tabi Travel"
        description="Your Tokyo private tour inquiry is in. A coordinator will reply within 24 hours."
        canonicalPath="/thank-you"
      />
      <Helmet>
        <meta name="robots" content="noindex, follow" />
      </Helmet>

      <JhPage>
        <PageHero
          crumbs={[]}
          eyebrow="Inquiry received"
          title="Thanks. The request is in."
          sub="A coordinator will reply within 24 hours with availability and a suggested plan. No booking is confirmed until that exchange is done."
        />

        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-contact-narrow">
              <div>
                <p className="jh-text">
                  While you wait, the guide on what to expect from a private tour covers the
                  practical questions most guests ask: meeting point, pace, food and rain plans.
                </p>
                <div className="jh-contact-actions">
                  <Link to="/blog/what-to-expect-private-tour-tokyo" className="jh-pill jh-pill--dark">
                    What to expect on the day
                    <Arrow />
                  </Link>
                  <Link to="/tours" className="jh-gold-link">
                    View all tours
                  </Link>
                </div>
              </div>

              <div>
                <span className="jh-eyebrow">Next steps</span>
                <h2 className="jh-h2">What happens next</h2>
                <ol className="jh-steps">
                  {steps.map(([title, desc]) => (
                    <li key={title}>
                      <div>
                        <b>{title}</b>
                        <span>{desc}</span>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>

              <p className="jh-text jh-muted">
                Questions in the meantime:{" "}
                <a href="mailto:info@tanuki-tabi-travel.com" className="jh-gold-link">
                  info@tanuki-tabi-travel.com
                </a>
                {" · "}
                <Link to="/faq" className="jh-gold-link">
                  FAQ
                </Link>
              </p>
            </div>
          </div>
        </section>
      </JhPage>
    </Layout>
  );
};

export default ThankYou;
