import { useState } from "react";
import { Link } from "react-router";
import { SECTORS } from "../data/sectors";
import { Tag } from "./Blocks";

/**
 * Colored by research coverage, which is real. Price performance needs
 * licensed data, so no tile pretends to show it.
 */
export function SectorMap() {
  const [selected, setSelected] = useState(SECTORS[0].id);
  const sector = SECTORS.find((s) => s.id === selected)!;
  return (
    <div>
      <div className="pcx-map" role="group" aria-label="Sectors">
        {SECTORS.map((s) => (
          <button
            key={s.id}
            type="button"
            className={`pcx-tile pcx-tile-${s.coverage}`}
            aria-pressed={s.id === selected}
            onClick={() => setSelected(s.id)}
          >
            <span>{s.name}</span>
            <small>{s.coverage === "active" ? "In research" : "Planned"}</small>
          </button>
        ))}
      </div>
      <div className="pcx-map-detail" aria-live="polite">
        <h3>{sector.name}</h3>
        <Tag>PRICE PERFORMANCE: LICENSE NEEDED</Tag>
        <p className="pcx-meta">INDICATORS TO WATCH</p>
        <ul>
          {sector.watch.map((w) => (
            <li key={w}>{w}</li>
          ))}
        </ul>
        {sector.research ? <Link to={sector.research.to}>{sector.research.label}</Link> : <p className="pcx-empty">No published research yet.</p>}
      </div>
    </div>
  );
}
