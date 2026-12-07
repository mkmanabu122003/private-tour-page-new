
interface ValueComparisonProps {
  tourPrice: number;
  tourName: string;
}

interface ComparisonRowData {
  label: string;
  group: string;
  priv: string;
  /** Renders the group value in italic + softer tone — used when the
   *  group-tour answer is inherently uncertain (e.g. "Varies"). */
  uncertain?: boolean;
}

const rowsEn: ComparisonRowData[] = [
  { label: "Group size", group: "10–20 strangers", priv: "Just your group (1–6)" },
  { label: "Route", group: "Fixed itinerary", priv: "Fully customized to your interests" },
  { label: "Pace", group: "Rushed to stay on schedule", priv: "Your pace — stop whenever you like" },
  { label: "Guide credentials", group: "Varies", priv: "National Government Licensed Guide", uncertain: true },
  { label: "Dietary needs", group: "Not accommodated", priv: "Fully customized" },
  { label: "Pre-tour planning", group: "None", priv: "Personal itinerary by email" },
  { label: "Scheduling", group: "Fixed departure times", priv: "Any date, any start time" },
  { label: "After-tour support", group: "None", priv: "Restaurant tips & help during your stay" },
];

const rowsEs: ComparisonRowData[] = [
  { label: "Grupo", group: "10–20 desconocidos", priv: "Solo tu grupo (1–6)" },
  { label: "Ruta", group: "Itinerario fijo", priv: "Totalmente personalizada" },
  { label: "Ritmo", group: "Apresurado", priv: "A tu ritmo" },
  { label: "Credencial del guía", group: "Variable", priv: "Guía con Licencia Nacional", uncertain: true },
  { label: "Dieta", group: "Sin opciones", priv: "Totalmente adaptable" },
  { label: "Planificación previa", group: "Ninguna", priv: "Itinerario personal por email" },
  { label: "Horario", group: "Horas fijas de salida", priv: "Cualquier día y hora" },
  { label: "Soporte post-tour", group: "Ninguno", priv: "Recomendaciones durante tu estancia" },
];

interface Copy {
  eyebrow: string;
  heading: string;
  lede: string;
  groupHeading: string;
  privateHeading: string;
  aspect: string;
  fixedNote: (amount: string) => string;
  person: (n: number) => string;
  perPerson: string;
  tipLabel: string;
  tip: string;
}

const copyEn: Copy = {
  eyebrow: "Why private?",
  heading: "Is a private tour worth it?",
  lede: "A private tour isn't just a smaller group — it's an entirely different experience.",
  groupHeading: "Typical group tour",
  privateHeading: "Private tour",
  aspect: "Aspect",
  fixedNote: (amount) => `${amount} fixed for your entire group · the more you bring, the better the per-person value.`,
  person: (n) => (n === 1 ? "1 person" : `${n} people`),
  perPerson: "per person",
  tipLabel: "Tip:",
  tip: "Most guests bring 2–4 people. Splitting with friends or family makes it almost the same price as a public tour — but private.",
};

const copyEs: Copy = {
  eyebrow: "¿Por qué privado?",
  heading: "¿Vale la pena un tour privado?",
  lede: "Un tour privado no es solo un grupo más pequeño — es una experiencia completamente diferente.",
  groupHeading: "Tour en grupo",
  privateHeading: "Tour privado",
  aspect: "Aspecto",
  fixedNote: (amount) => `${amount} fijo para todo tu grupo · cuantas más personas, mejor precio por persona.`,
  person: (n) => (n === 1 ? "1 persona" : `${n} personas`),
  perPerson: "por persona",
  tipLabel: "Consejo:",
  tip: "La mayoría viaja con 2–4 personas. Compartirlo con amigos o familia lo deja casi al mismo precio que un tour público — pero privado.",
};

const Comparison = ({ tourPrice, tourName, rows, copy }: ValueComparisonProps & { rows: ComparisonRowData[]; copy: Copy }) => {
  const perPerson = (people: number) => "¥" + Math.ceil(tourPrice / people).toLocaleString("en-US");

  return (
    <section className="jh-sec jh-sec--rule">
      <div className="jh-container">
        <div className="jh-sec__head">
          <span className="jh-eyebrow">{copy.eyebrow}</span>
          <h2 className="jh-heading">{copy.heading}</h2>
          <p>{copy.lede}</p>
        </div>
        <div className="jh-sec__body jh-cards" style={{ alignItems: "start" }}>
          <div className="jh-card" style={{ overflowX: "auto" }}>
            <table className="jh-compare">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">{copy.aspect}</span></th>
                  <th scope="col" className="jh-muted">{copy.groupHeading}</th>
                  <th scope="col">{copy.privateHeading}</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r.label}>
                    <th scope="row">{r.label}</th>
                    <td className="is-group" style={r.uncertain ? { fontStyle: "italic" } : undefined}>{r.group}</td>
                    <td>{r.priv}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="jh-card">
            <h3>{tourName}</h3>
            <p>{copy.fixedNote(perPerson(1))}</p>
            <div className="jh-cost" style={{ marginTop: 20 }}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="jh-cost__row">
                  <span>{copy.person(n)}</span>
                  <div className="jh-cost__bar" aria-hidden="true">
                    <i style={{ width: `${(1 / n) * 100}%` }} />
                  </div>
                  <b>
                    {perPerson(n)}
                    <span className="sr-only"> {copy.perPerson}</span>
                  </b>
                </div>
              ))}
            </div>
            <p className="jh-muted" style={{ fontSize: 13 }}>
              <span style={{ color: "#111" }}>{copy.tipLabel}</span> {copy.tip}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ValueComparison = ({ tourPrice, tourName }: ValueComparisonProps) => (
  <Comparison tourPrice={tourPrice} tourName={tourName} rows={rowsEn} copy={copyEn} />
);

export const ValueComparisonEs = ({ tourPrice, tourName }: ValueComparisonProps) => (
  <Comparison tourPrice={tourPrice} tourName={tourName} rows={rowsEs} copy={copyEs} />
);
