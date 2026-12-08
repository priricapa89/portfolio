import { Link } from "react-router";
import { codeFor } from "../data/commands";
import { instrument } from "../data/instruments";
import { formatChange, formatRetrieved, formatValue, shortDate, SOURCE_CODE, statusCode, statusLabel } from "../lib/format";
import { windowSeries } from "../lib/series";
import type { Instrument, Observation, Snapshot } from "../lib/types";
import { Spark } from "./Chart";

export const direction = (v: number | null) => (v === null || v === 0 ? "flat" : v > 0 ? "up" : "down");
const arrow = (v: number | null) => (v === null || v === 0 ? "" : v > 0 ? "▲" : "▼");

/** Order of the connected series on the ticker and monitor. */
export const LIVE_IDS = ["ust2y", "ust10y", "curve2s10s", "effr", "cpi", "corecpi", "unrate", "payrolls", "debt"];

export function StatusCode({ o, i }: { o: Observation; i: Instrument }) {
  return (
    <abbr className={`pcx-st pcx-st-${o.status}`} title={`${statusLabel(o.status, i)}. Retrieved: ${formatRetrieved(o.retrievedAt)}`}>
      {statusCode(o.status, i)}
    </abbr>
  );
}

export function Ticker({ snapshot }: { snapshot: Snapshot }) {
  const live = LIVE_IDS.filter((id) => snapshot.observations[id].value !== null);
  return (
    <div className="pcx-ticker" role="region" aria-label="Ticker" tabIndex={0}>
      {live.length === 0 ? (
        <p>NO LIVE FEEDS. Source status is shown at the foot of the page.</p>
      ) : (
        <ul>
          {live.map((id) => {
            const i = instrument(id);
            const o = snapshot.observations[id];
            return (
              <li key={id}>
                <b>{codeFor(id)}</b>
                <span>{formatValue(o.value, i.unit)}</span>
                <span className={`pcx-${direction(o.change)}`}>{arrow(o.change)} {formatChange(o)}</span>
                <small>{shortDate(o.asOf)}</small>
                <StatusCode o={o} i={i} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** Small multiples: one tile per connected series. */
export function Monitor({ snapshot }: { snapshot: Snapshot }) {
  return (
    <ul className="pcx-monitor">
      {LIVE_IDS.map((id) => {
        const i = instrument(id);
        const o = snapshot.observations[id];
        const history = snapshot.history[id] ?? [];
        return (
          <li key={id}>
            <Link to={`/capital/series/${id}`}>
              <span className="pcx-mon-head">
                <b>{codeFor(id)}</b>
                <StatusCode o={o} i={i} />
              </span>
              <span className="pcx-mon-value">{formatValue(o.value, i.unit)}</span>
              <span className={`pcx-mon-chg pcx-${direction(o.change)}`}>{arrow(o.change)} {formatChange(o)}</span>
              <Spark data={i.cadence === "daily" ? windowSeries(history, "3M") : history} />
              <small>{shortDate(o.asOf)} · {i.cadence === "daily" ? "3M" : "2Y"}</small>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Every row carries its observation date, retrieval time, status and source. */
export function Board({ snapshot, groups, caption }: { snapshot: Snapshot; groups: { name: string; ids: string[] }[]; caption: string }) {
  return (
    <table className="pcx-table pcx-board">
      <caption className="pcx-sr">{caption}</caption>
      <thead>
        <tr>
          <th scope="col">SERIES</th>
          <th scope="col">LAST</th>
          <th scope="col">CHG</th>
          <th scope="col">AS OF</th>
          <th scope="col" className="pcx-wide-only">SOURCE</th>
          <th scope="col">ST</th>
        </tr>
      </thead>
      {groups.map((g) => (
        <tbody key={g.name}>
          {g.name && (
            <tr className="pcx-group">
              <th colSpan={6} scope="colgroup">{g.name}</th>
            </tr>
          )}
          {g.ids.map((id) => {
            const i = instrument(id);
            const o = snapshot.observations[id];
            return (
              <tr key={id}>
                <th scope="row">
                  <Link to={`/capital/series/${id}`}>
                    <b>{codeFor(id)}</b>
                    <span>{i.label}</span>
                  </Link>
                </th>
                <td className="pcx-strong">{formatValue(o.value, i.unit)}{o.preliminary ? <sup title="Preliminary">P</sup> : null}</td>
                <td className={`pcx-${direction(o.change)}`}>{o.value === null ? "--" : formatChange(o)}</td>
                <td>{shortDate(o.asOf)}</td>
                <td className="pcx-wide-only pcx-src">
                  {i.provider ? (
                    <a href={i.sourceUrl} target="_blank" rel="noreferrer" title={i.source}>
                      {SOURCE_CODE[i.provider]}{i.derived ? "*" : ""}
                    </a>
                  ) : (
                    "--"
                  )}
                </td>
                <td><StatusCode o={o} i={i} /></td>
              </tr>
            );
          })}
        </tbody>
      ))}
    </table>
  );
}
