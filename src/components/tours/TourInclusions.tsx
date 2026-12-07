import { getTourInclusionsCopy, type TourLang } from "./tourPolicyCopy";

interface TourInclusionsProps {
  lang?: TourLang;
  includeMeals?: boolean;
  /** Tour-specific items shown before the fee items in "Included". */
  tourIncluded?: string[];
  /** Tour-specific items shown before the fee items in "Not included". */
  tourExcluded?: string[];
}

const merge = (first: string[], second: string[]) => {
  const seen = new Set<string>();
  return [...first, ...second].filter((item) => {
    const key = item.trim().toLowerCase();
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/** Included / not included in one block, with the payment and vehicle notes. */
export const TourInclusions = ({ lang = "en", includeMeals = false, tourIncluded = [], tourExcluded = [] }: TourInclusionsProps) => {
  const copy = getTourInclusionsCopy(lang, { includeMeals });
  const included = merge(tourIncluded, copy.included);
  const excluded = merge(tourExcluded, copy.excluded).filter(
    (item) => !included.some((inc) => inc.trim().toLowerCase() === item.trim().toLowerCase()),
  );

  return (
    <div>
      <h2 className="jh-h2">{copy.heading}</h2>
      <div className="jh-cards">
        <div className="jh-card">
          <p className="jh-card__title" style={{ marginTop: 0, color: "#111" }}>{copy.includedTitle}</p>
          <ul className="jh-list">
            {included.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div className="jh-card">
          <p className="jh-card__title" style={{ marginTop: 0, color: "#111" }}>{copy.excludedTitle}</p>
          <ul className="jh-list jh-list--muted">
            {excluded.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
      <div style={{ marginTop: 22 }}>
        <p className="jh-text">
          <b style={{ fontWeight: 600 }}>{copy.paymentTitle}. </b>
          {copy.payment}
        </p>
        <p className="jh-text jh-muted">
          <b style={{ fontWeight: 600, color: "#111" }}>{copy.vehicleTitle}. </b>
          {copy.vehicle}
        </p>
      </div>
    </div>
  );
};
