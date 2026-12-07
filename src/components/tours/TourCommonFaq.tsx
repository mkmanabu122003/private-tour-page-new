import { Link } from "react-router-dom";
import {
  getCancellationPolicyHref,
  getCommonTourFaqs,
  type TourFaqItem,
  type TourLang,
} from "./tourPolicyCopy";

interface TourCommonFaqProps {
  lang?: TourLang;
  extraFaqs?: TourFaqItem[];
  heading?: string;
  /** Shared questions to leave out when the page asks the same thing in extraFaqs. */
  omitCommon?: string[];
}

export const TourCommonFaq = ({ lang = "en", extraFaqs = [], heading, omitCommon = [] }: TourCommonFaqProps) => {
  const common = getCommonTourFaqs(lang).filter((f) => !omitCommon.includes(f.question));
  const faqs = [...extraFaqs, ...common];
  const policyHref = getCancellationPolicyHref(lang);
  const title =
    heading ?? (lang === "es" ? "Preguntas frecuentes" : "Frequently asked questions");
  const policyLink = lang === "es" ? "Ver la política de cancelación" : "Read the cancellation policy";

  const eyebrow = lang === "es" ? "Antes de reservar" : "Before you book";

  return (
    <section className="jh-sec jh-sec--rule jh-faqsec" id="faq">
      <div className="jh-container">
        <div className="jh-sec__head">
          <span className="jh-eyebrow">{eyebrow}</span>
          <h2 className="jh-heading">{title}</h2>
        </div>
        <div className="jh-faq">
          {faqs.map((faq, i) => (
            <details key={faq.question} open={i === 0}>
              <summary>
                <h3>{faq.question}</h3>
              </summary>
              <div className="jh-faq__answer">{faq.answer}</div>
            </details>
          ))}
        </div>
        <p className="jh-faq__more">
          <Link to={policyHref} className="jh-gold-link">
            {policyLink}
          </Link>
        </p>
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.answer,
              },
            })),
          }),
        }}
      />
    </section>
  );
};
