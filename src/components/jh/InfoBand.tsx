import type { ReactNode } from "react";

export interface InfoColumn {
  eyebrow: string;
  title: string;
  items: ReactNode[];
}

interface InfoBandProps {
  id?: string;
  columns: InfoColumn[];
}

/** Dark band (#292826) with up to three short lists. */
export const InfoBand = ({ id, columns }: InfoBandProps) => (
  <section id={id} className="jh-band jh-anchor-target">
    <div className="jh-container">
      <div className="jh-band__grid">
        {columns.map((col) => (
          <div key={col.title}>
            <span className="jh-eyebrow">{col.eyebrow}</span>
            <h3>{col.title}</h3>
            <ul>
              {col.items.map((item, i) => (
                <li key={i}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
