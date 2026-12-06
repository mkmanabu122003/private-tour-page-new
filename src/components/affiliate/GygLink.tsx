import type { ReactNode } from "react";
import { AFFILIATE_REL, gygSearchUrl, type AffiliateLang } from "@/lib/affiliate";

interface GygLinkProps {
  /** Search sent to GetYourGuide, e.g. "Shibuya Sky". */
  query: string;
  /** Article slug, reported back by GetYourGuide as `cmp`. */
  campaign: string;
  lang?: AffiliateLang;
  /** Position label for GA4 (`placement`). Defaults to "inline-text". */
  placement?: string;
  children: ReactNode;
}

/**
 * An affiliate text link inside article prose. Styled like the site's other
 * in-text links so it reads naturally; the article-level AffiliateDisclosure
 * at the top of the page covers the advertising notice.
 *
 * Clicks are tracked by `installAffiliateClickDelegate` via the data-* attributes.
 */
export const GygLink = ({
  query,
  campaign,
  lang = "en",
  placement = "inline-text",
  children,
}: GygLinkProps) => (
  <a
    href={gygSearchUrl({ query, campaign, lang })}
    target="_blank"
    rel={AFFILIATE_REL}
    data-affiliate="getyourguide"
    data-campaign={campaign}
    data-placement={placement}
    className="text-accent hover:underline"
  >
    {children}
  </a>
);
