import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import { AFFILIATE_REL, gygSearchUrl, type AffiliateLang } from "@/lib/affiliate";

export interface GygPick {
  /** Visible link text, e.g. "Tsukiji food tours". */
  label: string;
  /** Search sent to GetYourGuide, e.g. "Tsukiji food tour". */
  query: string;
  /** One line on who this suits, in the guide's voice. */
  note?: string;
}

interface GygPicksProps {
  items: GygPick[];
  /** Article slug, reported back by GetYourGuide as `cmp`. */
  campaign: string;
  lang?: AffiliateLang;
  title?: string;
  intro?: string;
  /** Position label for GA4 (`placement`), e.g. "mid-article". */
  placement?: string;
}

const COPY = {
  en: {
    title: "Prefer a group tour or a ticket?",
    intro:
      "If a private guide isn't the right fit, these are the searches I'd start with on one of the big booking platforms.",
    badge: "Affiliate links",
    disclosure: "We may earn a commission at no extra cost to you.",
    disclosureLink: "How this works",
    disclosurePath: "/affiliate-disclosure",
    newTab: "(opens a booking platform in a new tab)",
  },
  es: {
    title: "¿Prefieres un tour en grupo o una entrada?",
    intro:
      "Si un guía privado no es lo que buscas, estas son las búsquedas con las que yo empezaría en una de las grandes plataformas de reserva.",
    badge: "Enlaces de afiliado",
    disclosure: "Podemos recibir una comisión sin coste adicional para ti.",
    disclosureLink: "Cómo funciona",
    disclosurePath: "/es/affiliate-disclosure",
    newTab: "(abre una plataforma de reserva en una pestaña nueva)",
  },
} as const;

/**
 * A short list of GetYourGuide search links for readers who want a group
 * tour, ticket or experience rather than a private guide.
 *
 * Clicks are tracked by `installAffiliateClickDelegate` via the data-* attributes.
 */
export const GygPicks = ({
  items,
  campaign,
  lang = "en",
  title,
  intro,
  placement = "inline",
}: GygPicksProps) => {
  const t = COPY[lang];
  if (items.length === 0) return null;

  return (
    <aside
      className="affiliate-box my-10 rounded-lg border border-border bg-secondary/30 px-6 py-6"
      aria-label={title ?? t.title}
    >
      <div className="flex items-start justify-between gap-4">
        <p className="affiliate-title font-medium text-foreground">{title ?? t.title}</p>
        <span className="shrink-0 rounded border border-border px-2 py-0.5 text-xs uppercase tracking-wide text-muted-foreground">
          {t.badge}
        </span>
      </div>
      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{intro ?? t.intro}</p>

      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item.query}>
            <a
              href={gygSearchUrl({ query: item.query, campaign, lang })}
              target="_blank"
              rel={AFFILIATE_REL}
              data-affiliate="getyourguide"
              data-campaign={campaign}
              data-placement={placement}
              className="inline-flex items-center gap-1.5 font-medium text-accent hover:underline"
            >
              {item.label}
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              <span className="sr-only">{t.newTab}</span>
            </a>
            {item.note && (
              <span className="block text-sm text-muted-foreground">{item.note}</span>
            )}
          </li>
        ))}
      </ul>

      <p className="affiliate-fine mt-4 text-xs text-muted-foreground">
        {t.disclosure}{" "}
        <Link to={t.disclosurePath} className="underline hover:text-foreground">
          {t.disclosureLink}
        </Link>
      </p>
    </aside>
  );
};
