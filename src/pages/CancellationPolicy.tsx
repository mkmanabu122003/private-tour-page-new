import type { ReactNode } from "react";
import { Layout } from "@/components/layout/Layout";
import { SEO } from "@/components/SEO";
import { Link } from "react-router-dom";
import { JhPage } from "@/components/jh/JhPage";
import { PageHero } from "@/components/jh/PageHero";
import { CtaBand } from "@/components/jh/CtaBand";
import "@/styles/jh-policy.css";
import { depositRefundLine, paymentLine } from "@/data/bookingRules";

interface PolicySection {
  title: string;
  content: ReactNode;
}

const EMAIL = "info@tanuki-tabi-travel.com";
const mail = <a href={`mailto:${EMAIL}`}>{EMAIL}</a>;

const crumbs = [{ name: "Home", path: "/" }, { name: "Cancellation policy" }];

const glance = [
  { when: "7+ days", term: "Full refund" },
  { when: "3–6 days", term: "50% refund" },
  { when: "<72 hours", term: "No refund" },
  { when: "No-show", term: "No refund" },
];

const sections: PolicySection[] = [
  {
    title: "Cancellation by you",
    content: (
      <>
        <p>Travel plans change, and that's okay. Here's how cancellations work.</p>
        <div className="jh-policy-table">
          <table className="jh-compare">
            <thead>
              <tr>
                <th scope="col">When you cancel</th>
                <th scope="col">Refund</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>7 or more days before the tour</td>
                <td>Full refund</td>
              </tr>
              <tr>
                <td>3 to 6 days before the tour</td>
                <td>50% refund</td>
              </tr>
              <tr>
                <td>Less than 72 hours before the tour</td>
                <td>No refund</td>
              </tr>
              <tr>
                <td>No-show (no contact)</td>
                <td>No refund</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="jh-policy-small">
          All times are based on Japan Standard Time (JST / UTC+9). To cancel, please email us at {mail}.
        </p>
        <p>{depositRefundLine("en")}</p>
      </>
    ),
  },
  {
    title: "Cancellation by us (guide)",
    content: (
      <>
        <p>
          If we need to cancel your tour, you'll always get a full refund or the option to reschedule. It's your
          call.
        </p>
        <p>Situations where we may cancel include:</p>
        <ul className="jh-list">
          <li>
            <strong>Severe weather:</strong> The Japan Meteorological Agency issues a warning (typhoon, heavy rain,
            flooding, etc.)
          </li>
          <li>
            <strong>Natural disasters:</strong> Earthquakes, volcanic activity, or other events where safety cannot
            be ensured
          </li>
          <li>
            <strong>Major public transport disruption:</strong> If key transit on your tour route is suspended, we
            may propose an alternative route or cancel
          </li>
          <li>
            <strong>Guide illness or injury:</strong> If your guide is unable to safely lead the tour
          </li>
          <li>
            <strong>Personal emergency:</strong> Family emergencies or other unavoidable personal circumstances
          </li>
        </ul>
        <p>
          We will contact you as soon as possible by email. If you choose to reschedule, we will prioritize finding
          an alternative date during your stay.
        </p>
      </>
    ),
  },
  {
    title: "Exceptional circumstances",
    content: (
      <>
        <p>
          Sometimes things come up that you can't control. In these situations, the standard timeline above doesn't
          apply:
        </p>
        <ul className="jh-list">
          <li>
            <strong>Illness or injury:</strong> You or someone in your group falls ill or gets injured
          </li>
          <li>
            <strong>Flight delays or cancellations:</strong> Your flight is significantly delayed or cancelled
          </li>
          <li>
            <strong>Entry issues:</strong> Passport or visa problems preventing entry to Japan
          </li>
          <li>
            <strong>Family emergency:</strong> Serious illness or death of a close family member
          </li>
          <li>
            <strong>Travel advisories:</strong> Official government travel warnings are raised for your destination
          </li>
        </ul>
        <p>
          In these cases, you'll get a full refund or rescheduling. We may ask for documentation (e.g., a notice from
          your airline), but it's not always required. When in doubt, we side with you.
        </p>
      </>
    ),
  },
  {
    title: "Rescheduling",
    content: (
      <>
        <p>Need a different date? We can reschedule your tour during your stay, subject to availability.</p>
        <ul className="jh-list">
          <li>Your first reschedule is free of charge</li>
          <li>
            For subsequent reschedule requests, we will do our best to accommodate you, but cannot guarantee
            availability
          </li>
          <li>To reschedule, email us at {mail}</li>
        </ul>
      </>
    ),
  },
  {
    title: "Late arrival & no-show",
    content: (
      <>
        <div className="jh-policy-table">
          <table className="jh-compare">
            <thead>
              <tr>
                <th scope="col">Situation</th>
                <th scope="col">What happens</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Up to 15 minutes late</td>
                <td>Your guide will wait. Tour time may be adjusted accordingly.</td>
              </tr>
              <tr>
                <td>More than 15 minutes late (no contact)</td>
                <td>Treated as a no-show. No refund.</td>
              </tr>
              <tr>
                <td>Early departure</td>
                <td>If you choose to end the tour early, the remaining time is not refunded.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="jh-policy-small">Running late? Just send your guide a message. We'll work it out.</p>
      </>
    ),
  },
  {
    title: "Payment & refunds",
    content: (
      <ul className="jh-list">
        <li>{paymentLine("en")}</li>
        <li>Your tour is confirmed once we receive your payment (PayPal invoice; no PayPal account needed)</li>
        <li>Refunds are processed to the original payment method within 7 to 14 business days</li>
        <li>Refund amounts are determined by the cancellation timeline above</li>
      </ul>
    ),
  },
  {
    title: "How to cancel or reschedule",
    content: (
      <>
        <p>To cancel or reschedule your tour, email us at:</p>
        <p>{mail}</p>
        <p>Please include:</p>
        <ul className="jh-list">
          <li>Your name and booking date</li>
          <li>Whether you'd like to cancel or reschedule</li>
          <li>If rescheduling, your preferred alternative date(s)</li>
        </ul>
        <p className="jh-policy-small">
          We aim to respond to all cancellation and rescheduling requests within 24 hours.
        </p>
      </>
    ),
  },
];

const CancellationPolicy = () => {
  return (
    <Layout>
      <SEO
        title="Cancellation Policy | Tanuki Tabi Travel - Tokyo Private Tours"
        description="Flexible cancellation policy for Tokyo private tours. Free cancellation up to 7 days before your tour. Easy rescheduling options available."
        canonicalPath="/cancellation-policy"
        hreflang={[
          { lang: "en", path: "/cancellation-policy" },
          { lang: "es", path: "/es/cancellation-policy" },
          { lang: "x-default", path: "/cancellation-policy" },
        ]}
        breadcrumbs={crumbs}
      />
      <JhPage>
        <PageHero
          crumbs={crumbs}
          eyebrow="Policy"
          title="Cancellation Policy"
          sub="Plans change, and that's okay. Here's how we handle it."
        />

        <section className="jh-sec">
          <div className="jh-container">
            <div className="jh-sec__head jh-policy-head">
              <span className="jh-eyebrow">Refund timeline</span>
              <h2 className="jh-h2">At a glance</h2>
            </div>
            <div className="jh-tiles jh-policy-tiles">
              {glance.map((tile) => (
                <div key={tile.when} className="jh-tile">
                  <p className="jh-tile__num">{tile.when}</p>
                  <p className="jh-policy-tile__term">{tile.term}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="jh-sec">
          <div className="jh-container">
            <span className="jh-eyebrow">The full policy</span>
            <div className="jh-faq jh-policy-full">
              {sections.map((section, index) => (
                <details key={section.title} open={index === 0}>
                  <summary>
                    <h2>{section.title}</h2>
                  </summary>
                  <div className="jh-faq__answer jh-policy-answer">{section.content}</div>
                </details>
              ))}
            </div>
            <div className="jh-policy-after">
              <p className="jh-updated">
                This policy may be updated from time to time. The version in effect at the time of your booking
                applies to your tour. Last updated: April 2026.
              </p>
              <Link to="/faq" className="jh-gold-link">
                View FAQ
              </Link>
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
};

export default CancellationPolicy;
