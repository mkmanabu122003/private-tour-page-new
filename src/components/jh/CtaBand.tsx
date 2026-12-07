import { Link } from "react-router-dom";
import { trackBookNowClick } from "@/lib/ga4";
import { Arrow } from "./Arrow";

const IMG = "/images/home";

interface CtaBandProps {
  heading: string;
  text: string;
  ctaLabel: string;
  to: string;
  imageAlt: string;
}

/** Closing photo banner, the same as the home page inquiry banner. */
export const CtaBand = ({ heading, text, ctaLabel, to, imageAlt }: CtaBandProps) => (
  <section className="jh-inquiry">
    <img
      src={`${IMG}/inquiry-moss-sunlit-2000.webp`}
      srcSet={`${IMG}/inquiry-moss-sunlit-1000.webp 1000w, ${IMG}/inquiry-moss-sunlit-2000.webp 2000w`}
      sizes="100vw"
      alt={imageAlt}
      loading="lazy"
      width={2000}
      height={856}
    />
    <div className="jh-inquiry__wash" aria-hidden="true" />
    <div className="jh-inquiry__content">
      <h2 className="jh-inquiry__heading">{heading}</h2>
      <p className="jh-inquiry__text">{text}</p>
      <div className="jh-inquiry__cta">
        <Link
          to={to}
          data-cta="book-now-footer"
          className="jh-pill jh-pill--light"
          onClick={() => trackBookNowClick(ctaLabel, "footer")}
        >
          {ctaLabel}
          <Arrow />
        </Link>
      </div>
    </div>
  </section>
);
