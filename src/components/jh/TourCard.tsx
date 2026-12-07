import { Link } from "react-router-dom";

export interface JhTourCardProps {
  to: string;
  image: string;
  imageAlt?: string;
  category: string;
  title: string;
  meta: string;
  price: string;
  /** e.g. "per group". Omit for text prices such as "Tailored to your trip". */
  priceNote?: string;
}

export const JhTourCard = ({ to, image, imageAlt = "", category, title, meta, price, priceNote }: JhTourCardProps) => (
  <Link to={to} className="jh-tour">
    <div className="jh-tour__media">
      <img src={image} alt={imageAlt} loading="lazy" width={900} height={600} />
    </div>
    <div className="jh-tour__body">
      <div className="jh-tour__cat">{category}</div>
      <h3 className="jh-tour__title">{title}</h3>
      <div className="jh-tour__meta">{meta}</div>
      <div className={priceNote ? "jh-tour__price" : "jh-tour__price jh-tour__price--text"}>
        <b>{price}</b>
        {priceNote && <span>{priceNote}</span>}
      </div>
    </div>
  </Link>
);
