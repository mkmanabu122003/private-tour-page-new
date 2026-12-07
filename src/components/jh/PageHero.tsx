import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "./Breadcrumbs";

interface HeroImage {
  src: string;
  srcSet?: string;
  alt: string;
  /** CSS object-position, e.g. "50% 40%". */
  position?: string;
  width?: number;
  height?: number;
}

interface PageHeroProps {
  /** Omit (or pass []) on pages without breadcrumbs, e.g. Thank you and 404. */
  crumbs?: Crumb[];
  crumbsLabel?: string;
  eyebrow: string;
  title: ReactNode;
  sub?: ReactNode;
  /** Omit for the plain (no photo) variant. */
  image?: HeroImage;
}

export const PageHero = ({ crumbs, crumbsLabel, eyebrow, title, sub, image }: PageHeroProps) => (
  <section className={image ? "jh-phero" : "jh-phero jh-phero--plain"}>
    {image && (
      <>
        <img
          src={image.src}
          srcSet={image.srcSet}
          sizes={image.srcSet ? "100vw" : undefined}
          alt={image.alt}
          width={image.width}
          height={image.height}
          fetchPriority="high"
          style={image.position ? { objectPosition: image.position } : undefined}
        />
        <div className="jh-phero__wash" aria-hidden="true" />
      </>
    )}
    <div className="jh-container jh-phero__content">
      {crumbs && crumbs.length > 0 && <Breadcrumbs items={crumbs} label={crumbsLabel} />}
      <span className="jh-eyebrow">{eyebrow}</span>
      <h1 className="jh-phero__title">{title}</h1>
      {sub && <p className="jh-phero__sub">{sub}</p>}
    </div>
  </section>
);
