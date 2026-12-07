import { Link } from "react-router-dom";
import { Arrow } from "./Arrow";

export interface Fact {
  label: string;
  value: string;
}

interface BookingCardProps {
  /** e.g. "¥45,000", "From ¥50,000" or "Tailored to your trip". */
  price: string;
  lang: "en" | "es";
  peakLine?: string | null;
  facts: Fact[];
  ctaHref: string;
  ctaLabel: string;
  dataCta?: string;
  onCtaClick?: () => void;
  note?: string;
}

/** Sticky price + facts card for tour detail pages. */
export const BookingCard = ({ price, lang, peakLine, facts, ctaHref, ctaLabel, dataCta, onCtaClick, note }: BookingCardProps) => {
  const isYen = price.startsWith("¥");
  const hasPrefix = /^(From|Desde) /.test(price);
  const figure = hasPrefix ? price.replace(/^(From|Desde) /, "") : price;
  const showFrom = isYen || hasPrefix;
  return (
    <div className="jh-book">
      {showFrom && <div className="jh-book__from">{lang === "es" ? "Desde" : "From"}</div>}
      <div className={showFrom ? "jh-book__price" : "jh-book__price jh-book__price--text"}>{figure}</div>
      {showFrom && <div className="jh-book__per">{lang === "es" ? "por grupo" : "per group"}</div>}
      {peakLine && <p className="jh-book__peak">{peakLine}</p>}
      <dl className="jh-facts-list">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
      <Link to={ctaHref} data-cta={dataCta} className="jh-pill jh-pill--dark" onClick={onCtaClick}>
        {ctaLabel}
        <Arrow />
      </Link>
      {note && <p className="jh-book__note">{note}</p>}
    </div>
  );
};
