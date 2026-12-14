/**
 * Booking rules shared by listing pages, policy pages and the Netlify
 * auto-reply (`netlify/functions/tourCatalog.cjs`): Tokyo custom-tour rates,
 * the large-group surcharge and the deposit rule. Amounts live in
 * bookingRules.json only. Do not hardcode them in pages or emails.
 */
import rules from "./bookingRules.json";
import { formatYen, type PriceLang } from "./tourPrices";

export const BOOKING_RULES = rules;

/** e.g. "4 h ¥50,000 · 6 h ¥60,000 · 8 h ¥70,000" */
export function customTokyoRates(lang: PriceLang): string {
  return rules.customTokyo
    .map((r) => `${r.hours} h ${formatYen(lang === "es" ? r.amountEs : r.amount)}`)
    .join(" · ");
}

export function customTokyoLine(lang: PriceLang): string {
  return lang === "es"
    ? `Tours a medida por Tokio: ${customTokyoRates("es")} por grupo`
    : `Custom Tokyo tours: ${customTokyoRates("en")} per group`;
}

export function largeGroupLine(lang: PriceLang): string {
  const g = rules.largeGroup;
  const half = formatYen(g.halfDaySurcharge);
  const full = formatYen(g.fullDaySurcharge);
  return lang === "es"
    ? `Grupos de ${g.minSize} a ${g.maxSize} personas: +${half} (medio día) o +${full} (día completo). Desde ${g.maxSize + 1} personas, dos guías y presupuesto aparte.`
    : `Groups of ${g.minSize} to ${g.maxSize}: +${half} (half day) or +${full} (full day). ${g.maxSize + 1} or more: two guides, quoted separately.`;
}

export function paymentLine(lang: PriceLang): string {
  const d = rules.deposit;
  const total = formatYen(d.minTotal);
  return lang === "es"
    ? `Tours de un día: pago completo al reservar. Reservas de ${d.minDays} días o más, o de ${total} o más en total: depósito del ${d.percent}% y el resto ${d.balanceDueDaysBefore} días antes.`
    : `Single-day tours: full payment at booking. Bookings of ${d.minDays}+ days, or ${total}+ in total: ${d.percent}% deposit, balance due ${d.balanceDueDaysBefore} days before.`;
}

export function depositRefundLine(lang: PriceLang): string {
  const d = rules.deposit;
  return lang === "es"
    ? `En las reservas con depósito, el depósito no se reembolsa si cancelas a menos de ${d.nonRefundableDaysBefore} días del tour. El resto del importe sigue los plazos de arriba.`
    : `For deposit bookings, the deposit is non-refundable within ${d.nonRefundableDaysBefore} days of the tour. The rest of the payment follows the timeline above.`;
}

/** Short bullets for listing pages ("Booking info" bands). */
export function largeGroupShort(lang: PriceLang): string {
  const g = rules.largeGroup;
  const half = formatYen(g.halfDaySurcharge);
  const full = formatYen(g.fullDaySurcharge);
  return lang === "es"
    ? `Grupos de ${g.minSize}–${g.maxSize}: +${half} medio día / +${full} día completo`
    : `Groups of ${g.minSize}–${g.maxSize}: +${half} half day / +${full} full day`;
}

export function paymentShort(lang: PriceLang): string[] {
  const d = rules.deposit;
  const total = formatYen(d.minTotal);
  return lang === "es"
    ? [
        "Tours de un día: pago completo al reservar (PayPal)",
        `${d.minDays}+ días o ${total}+: depósito del ${d.percent}%`,
      ]
    : [
        "Single-day tours: full payment at booking (PayPal)",
        `${d.minDays}+ days or ${total}+: ${d.percent}% deposit`,
      ];
}
