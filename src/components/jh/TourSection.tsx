import type { ReactNode } from "react";
import { JhTourCard, type JhTourCardProps } from "./TourCard";

interface TourSectionProps {
  id: string;
  eyebrow: string;
  heading: string;
  intro?: ReactNode;
  tours: (JhTourCardProps & { key: string })[];
}

/** Listing section: heading left, intro right, three-column tour grid. */
export const TourSection = ({ id, eyebrow, heading, intro, tours }: TourSectionProps) => (
  <section id={id} className="jh-tsec jh-anchor-target">
    <div className="jh-container">
      <div className="jh-tsec__head">
        <div>
          <span className="jh-eyebrow">{eyebrow}</span>
          <h2 className="jh-heading">{heading}</h2>
        </div>
        {intro && <p>{intro}</p>}
      </div>
      <div className="jh-tgrid">
        {tours.map(({ key, ...tour }) => (
          <JhTourCard key={key} {...tour} />
        ))}
      </div>
    </div>
  </section>
);
