import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { trackBookNowClick } from "@/lib/ga4";
import { getPublicWhatsappNumber } from "@/lib/publicEnv";
import { withFrom } from "@/data/tourPrices";
import { getStickyCtaLabel, getTourContactHref } from "./stickyCta";
import type { TourLang } from "./tourPolicyCopy";

interface StickyBookingBarProps {
  tourName: string;
  price: string;
  lang?: TourLang;
  tourSlug?: string;
}

const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="w-3.5 h-3.5">
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="13 6 19 12 13 18" />
  </svg>
);

export const StickyBookingBar = ({
  tourName,
  price,
  lang = "en",
  tourSlug,
}: StickyBookingBarProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const whatsapp = getPublicWhatsappNumber();
  const contactHref = getTourContactHref(lang, tourSlug);
  const ctaLabel = getStickyCtaLabel(lang);
  const whatsappLabel = "WhatsApp";
  const whatsappText =
    lang === "es"
      ? `Hola, les escribo para consultar disponibilidad de ${tourName}.`
      : `Hi, I'd like to check availability for ${tourName}.`;

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-50 bg-[#292826] border-t border-white/10 transition-transform duration-300 ${
        isVisible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-[1440px] px-5 md:px-[30px] py-3 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-white text-sm sm:text-base truncate" style={{ fontFamily: '"Tinos", Georgia, serif' }}>{tourName}</p>
          <p className="text-white/70 text-xs sm:text-sm">{withFrom(price, lang)}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {whatsapp && (
            <a
              href={`https://wa.me/${whatsapp}?text=${encodeURIComponent(whatsappText)}`}
              data-cta="whatsapp-tour-sticky"
              className="hidden sm:inline-flex items-center justify-center min-h-[44px] px-5 rounded-full border border-white/30 text-white text-[13px] hover:bg-white/10 transition-colors"
            >
              {whatsappLabel}
            </a>
          )}
          <Link
            to={contactHref}
            data-cta="book-now-tour-sticky"
            className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-white text-[#111] text-[13px] hover:bg-[#f3f1ec] transition-colors"
            onClick={() => trackBookNowClick(ctaLabel, "tour-sticky")}
          >
            {ctaLabel}
            <Arrow />
          </Link>
        </div>
      </div>
    </div>
  );
};
