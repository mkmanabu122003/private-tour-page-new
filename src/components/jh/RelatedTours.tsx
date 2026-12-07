import { Link } from "react-router-dom";
import { JhTourCard, type JhTourCardProps } from "./TourCard";

interface RelatedToursProps {
  eyebrow: string;
  heading: string;
  tours: (JhTourCardProps & { key: string })[];
  allLabel: string;
  allHref: string;
}

export const RelatedTours = ({ eyebrow, heading, tours, allLabel, allHref }: RelatedToursProps) => (
  <section className="jh-sec jh-sec--rule">
    <div className="jh-container">
      <div className="jh-tsec__head">
        <div>
          <span className="jh-eyebrow">{eyebrow}</span>
          <h2 className="jh-heading">{heading}</h2>
        </div>
        <p>
          <Link to={allHref} className="jh-gold-link">
            {allLabel}
          </Link>
        </p>
      </div>
      <div className="jh-tgrid">
        {tours.map(({ key, ...t }) => (
          <JhTourCard key={key} {...t} />
        ))}
      </div>
    </div>
  </section>
);
