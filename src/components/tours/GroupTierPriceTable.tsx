import {
  GROUP_TIER_PRICES,
  formatYen,
  hasFullDay,
  maxTierSize,
  tierAmount,
  tierLabel,
  tierPeakNote,
  tiersFor,
  type TieredTourId,
} from "@/data/groupTierPrices";
import type { PriceLang } from "@/data/tourPrices";

interface GroupTierPriceTableProps {
  id: TieredTourId;
  lang?: PriceLang;
  halfDayLabel?: string;
  fullDayLabel?: string;
}

/** Price-by-group-size table for food-included tours (prices in groupTierPrices.json). */
export const GroupTierPriceTable = ({ id, lang = "en", halfDayLabel, fullDayLabel }: GroupTierPriceTableProps) => {
  const es = lang === "es";
  const list = tiersFor(id);
  const fullDay = hasFullDay(id);
  const includes = es ? GROUP_TIER_PRICES[id].includesEs : GROUP_TIER_PRICES[id].includesEn;
  const first = list[0];
  const esHalf = first.amountEs - first.amount;
  const esFull = fullDay ? (first.fullDayAmountEs as number) - (first.fullDayAmount as number) : null;
  const next = maxTierSize(id) + 1;

  const half = halfDayLabel ?? (es ? "Medio día" : "Half day");
  const full = fullDayLabel ?? (es ? "Día completo" : "Full day");

  const notes = es
    ? [
        `Precio para todo el grupo con guía en español, impuestos incluidos, ${includes}.`,
        `${tierPeakNote(id, "es")}.`,
        "Los niños cuentan en el grupo; los bebés no pagan.",
        `Grupos de ${next} o más: escríbenos y te enviamos un presupuesto.`,
      ]
    : [
        `One price for your whole group, tax included, ${includes}.`,
        `Spanish-speaking guide: +${formatYen(esHalf)}${esFull != null ? ` (half day) / +${formatYen(esFull)} (full day)` : ""}.`,
        `${tierPeakNote(id, "en")}.`,
        "Children count toward your group size; babies are free.",
        `Groups of ${next} or more: tell us your group size and we'll send a quote.`,
      ];

  return (
    <div data-testid="group-tier-prices">
      <h2 className="jh-h2">{es ? "Precio según el tamaño del grupo" : "Price by group size"}</h2>
      <p className="jh-text">
        {es
          ? "La comida crece con cada persona, así que el precio depende del tamaño de tu grupo."
          : "The food grows with every guest, so the price depends on the size of your group."}
      </p>
      <div className="jh-card" style={{ overflowX: "auto" }}>
        <table className="jh-compare">
          <thead>
            <tr>
              <th scope="col">{es ? "Grupo" : "Group"}</th>
              <th scope="col">{half}</th>
              {fullDay && <th scope="col">{full}</th>}
            </tr>
          </thead>
          <tbody>
            {list.map((tier) => (
              <tr key={tier.minSize}>
                <th scope="row">{tierLabel(tier, lang)}</th>
                <td>{formatYen(tierAmount(tier, lang) as number)}</td>
                {fullDay && <td>{formatYen(tierAmount(tier, lang, true) as number)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <ul className="jh-list" style={{ marginTop: 16 }}>
        {notes.map((note) => (
          <li key={note}>{note}</li>
        ))}
      </ul>
    </div>
  );
};
