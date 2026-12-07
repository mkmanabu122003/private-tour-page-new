const Star = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
  </svg>
);

export interface Review {
  text: string;
  author: string;
  /** Star rating the guest gave on a review platform. Omit for email feedback. */
  rating?: number;
  source?: "email";
}

interface ReviewCardProps {
  review: Review;
  lang: "en" | "es";
  /** Language of the quote itself (reviews are usually in English). */
  quoteLang?: string;
}

/** Same card as the home page reviews. */
export const ReviewCard = ({ review, lang, quoteLang = "en" }: ReviewCardProps) => (
  <figure className="jh-review" style={{ margin: 0 }}>
    <div>
      {review.rating ? (
        <div className="jh-review__stars" aria-label={lang === "es" ? `${review.rating} de 5 estrellas` : `${review.rating} out of 5 stars`}>
          {Array.from({ length: review.rating }).map((_, i) => (
            <Star key={i} />
          ))}
        </div>
      ) : (
        <div className="jh-review__source">{lang === "es" ? "De un correo de un cliente" : "From a guest’s email"}</div>
      )}
      <blockquote className="jh-review__quote" lang={quoteLang} style={{ margin: "20px 0 0" }}>
        “{review.text}”
      </blockquote>
    </div>
    <figcaption className="jh-review__author">{review.author}</figcaption>
  </figure>
);
