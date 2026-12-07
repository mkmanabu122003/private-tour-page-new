import { tourTrustCopy, type TourLang } from "./tourPolicyCopy";

interface TourTrustBlockProps {
  lang?: TourLang;
}

export const TourTrustBlock = ({ lang = "en" }: TourTrustBlockProps) => {
  const copy = tourTrustCopy[lang];

  return (
    <div className="jh-note">
      <h2 className="jh-h3">{copy.heading}</h2>
      <p>{copy.body}</p>
    </div>
  );
};
