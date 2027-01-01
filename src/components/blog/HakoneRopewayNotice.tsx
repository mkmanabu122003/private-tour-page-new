/**
 * Temporary service notice for the main articles that recommend the Hakone loop.
 * Source: Odakyu Hakone / Hakone Ropeway, inspection and maintenance notices
 * (July 2026 PDF and December 24, 2026 update on hakonenavi.jp), checked
 * December 28, 2026. Remove this component and its uses after February 26, 2027,
 * with the itinerary notes and FAQs in TourDetail.tsx and es/tours/EsHakone.tsx.
 */
interface HakoneRopewayNoticeProps {
  lang?: "en" | "es";
}

export const HakoneRopewayNotice = ({ lang = "en" }: HakoneRopewayNoticeProps) => (
  <div className="bg-secondary/50 border-l-4 border-accent rounded-r-lg px-6 py-5 my-6">
    {lang === "es" ? (
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Obras en el teleférico, del 12 de enero al 26 de febrero de 2027:</strong>{" "}
        el tramo Togendai–Ubako–Owakudani del teleférico de Hakone cierra por mantenimiento programado. Lo sustituyen autobuses que salen más o menos cada 15 minutos, tardan unos 15 y están incluidos en el Hakone Free Pass. El tramo Sounzan–Owakudani funciona con normalidad. La empresa avisa de que los autobuses irán muy llenos, así que deja margen entre Owakudani y el lago Ashi.
      </p>
    ) : (
      <p className="text-muted-foreground leading-relaxed">
        <strong className="text-foreground">Ropeway works, January 12 to February 26, 2027:</strong>{" "}
        the Togendai–Ubako–Owakudani section of the Hakone Ropeway is closed for scheduled maintenance. Replacement buses leave about every 15 minutes, take about 15 minutes and are covered by the Hakone Free Pass. The Sounzan–Owakudani section runs as usual. The operator expects the buses to be very crowded, so leave extra time between Owakudani and Lake Ashi.
      </p>
    )}
  </div>
);
