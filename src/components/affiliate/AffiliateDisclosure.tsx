import { Link } from "react-router-dom";
import type { AffiliateLang } from "@/lib/affiliate";

const COPY = {
  en: {
    label: "Disclosure:",
    body:
      "This article contains affiliate links to GetYourGuide. If you book through them, we may earn a commission at no extra cost to you. Our recommendations are our own.",
    link: "Read our affiliate disclosure",
    path: "/affiliate-disclosure",
  },
  es: {
    label: "Aviso:",
    body:
      "Este artículo contiene enlaces de afiliado a GetYourGuide. Si reservas a través de ellos, podemos recibir una comisión sin coste adicional para ti. Nuestras recomendaciones son independientes.",
    link: "Lee nuestra política de afiliados",
    path: "/es/affiliate-disclosure",
  },
} as const;

/**
 * Advertising notice placed near the top of any article that contains
 * affiliate links (required under Japan's stealth-marketing rules and
 * expected by Google for paid links).
 */
export const AffiliateDisclosure = ({ lang = "en" }: { lang?: AffiliateLang }) => {
  const t = COPY[lang];
  return (
    <div className="affiliate-box my-6 rounded border-l-2 border-border bg-secondary/20 px-4 py-3">
      <p className="text-sm text-muted-foreground">
        <strong className="text-foreground">{t.label}</strong> {t.body}{" "}
        <Link to={t.path} className="underline hover:text-foreground">
          {t.link}
        </Link>
      </p>
    </div>
  );
};
