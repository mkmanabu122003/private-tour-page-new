import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";
import type { Fact } from "./BookingCard";

interface TourHeroProps {
  crumbs: Crumb[];
  crumbsLabel?: string;
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  image: { src: string; alt: string; position?: string };
  facts: Fact[];
}

/** Full-bleed photo hero for tour pages with a facts bar along the bottom. */
export const TourHero = ({ crumbs, crumbsLabel, eyebrow, title, sub, image, facts }: TourHeroProps) => (
  <section className="jh-thero">
    <img
      src={image.src}
      alt={image.alt}
      width={1600}
      height={900}
      fetchpriority="high"
      style={image.position ? { objectPosition: image.position } : undefined}
    />
    <div className="jh-phero__wash" aria-hidden="true" />
    <div className="jh-container jh-thero__content">
      <Breadcrumbs items={crumbs} label={crumbsLabel} />
      <span className="jh-eyebrow">{eyebrow}</span>
      <h1 className="jh-thero__title">{title}</h1>
      {sub && <p className="jh-thero__sub">{sub}</p>}
      <dl className="jh-factsbar">
        {facts.map((f) => (
          <div key={f.label}>
            <dt>{f.label}</dt>
            <dd>{f.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
