import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { InquiryForm } from "@/components/contact/InquiryForm";
import { trackContactPageView } from "@/lib/ga4";
import guidePortrait from "@/assets/About_page_Manabu_team_photo.webp";
import "@/styles/jh-contact.css";

const crumbs = [{ name: "Home", path: "/" }, { name: "Contact" }];

// Same four steps as the home page process section (JuiceHome.tsx).
const steps: [string, string][] = [
  ["Inquiry", "Tell us your travel dates, region, and interests."],
  ["Matching", "Manabu reviews your request and selects the guide best suited to your trip."],
  ["Quote & Payment", "You receive a quote within 24 hours. Your booking is confirmed with full payment by PayPal or Wise."],
  ["Tour Day", "Your guide meets you at the arranged spot. Just enjoy the tour."],
];

const Contact = () => {
  const [searchParams] = useSearchParams();
  const initialTour = searchParams.get("tour") || "";

  useEffect(() => {
    trackContactPageView();
  }, []);

  return (
    <Layout>
      <SEO
        title="Book a Private Tokyo Tour | Tanuki Tabi Travel"
        description="Ready to book a private Tokyo tour? Contact Manabu to discuss your itinerary, dates, and interests. Government-licensed guide · 500+ tours · 4.86★ rating."
        canonicalPath="/contact"
        hreflang={[
          { lang: "en", path: "/contact" },
          { lang: "es", path: "/es/contact" },
          { lang: "x-default", path: "/contact" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Get in touch"
          title="Contact Us / Book a Tour"
          sub="Ready to explore Tokyo? Fill out the form below and I'll get back to you within 24 hours to confirm your booking or answer any questions."
        />

        <section id="inquiry-form" className="jh-sec scroll-mt-24">
          <div className="jh-container jh-contact-grid">
            <div>
              <div className="jh-contact-note">
                <div className="jh-contact-note__img">
                  <img
                    src={guidePortrait}
                    alt="Manabu, your licensed Tokyo tour guide"
                    width={56}
                    height={56}
                  />
                </div>
                <p>
                  "I personally read every message and reply within 24 hours." — <b>Manabu</b>
                </p>
              </div>
              <InquiryForm lang="en" initialTour={initialTour} />
            </div>

            <aside className="jh-contact-aside">
              <div>
                <span className="jh-eyebrow">How it works</span>
                <h2 className="jh-h3">What happens next</h2>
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

              <div>
                <span className="jh-eyebrow">Contact</span>
                <h2 className="jh-h3">Contact information</h2>
                <dl className="jh-facts-list">
                  <div>
                    <dt>Email</dt>
                    <dd>
                      <a href="mailto:info@tanuki-tabi-travel.com" className="jh-gold-link">
                        info@tanuki-tabi-travel.com
                      </a>
                    </dd>
                  </div>
                  <div>
                    <dt>Location</dt>
                    <dd>Tokyo, Japan</dd>
                  </div>
                </dl>
              </div>

              <div>
                <span className="jh-eyebrow">Good to know</span>
                <h2 className="jh-h3">Quick info</h2>
                <ul className="jh-list jh-list--muted">
                  <li>Response within 24 hours</li>
                  <li>Book at least 48 hours ahead</li>
                  <li>Custom tours available</li>
                </ul>
              </div>
            </aside>
          </div>
        </section>
      </JhPage>
    </Layout>
  );
};

export default Contact;
