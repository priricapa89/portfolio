import { data, Link, useOutletContext, useParams } from "react-router";
import { Panel } from "~/capital/components/Blocks";
import { TimeChart } from "~/capital/components/Chart";
import { direction, LIVE_IDS, StatusCode } from "~/capital/components/Market";
import { codeFor } from "~/capital/data/commands";
import { ALL_INSTRUMENTS, instrument } from "~/capital/data/instruments";
import { formatChange, formatRetrieved, formatValue, shortDate, statusLabel } from "~/capital/lib/format";
import { rangeStats } from "~/capital/lib/series";
import type { CapitalContext } from "./layout";

const METHOD: Record<string, string> = {
  ust2y: "Daily par yield curve rate, 2-year point.",
  ust10y: "Daily par yield curve rate, 10-year point.",
  curve2s10s: "10-year minus 2-year par yield, in basis points, computed by PRICAPA.",
  effr: "Volume-weighted median rate published by the New York Fed.",
  cpi: "12-month percent change in CPI-U, all items, not seasonally adjusted (CUUR0000SA0), computed by PRICAPA.",
  corecpi: "12-month percent change in CPI-U less food and energy, not seasonally adjusted (CUUR0000SA0L1E), computed by PRICAPA.",
  unrate: "Civilian unemployment rate, seasonally adjusted (LNS14000000).",
  payrolls: "Month-over-month change in total nonfarm employment, seasonally adjusted (CES0000000001), computed by PRICAPA.",
  debt: "Total public debt outstanding, trillions of US dollars.",
};

export function loader({ params }: { params: { id?: string } }) {
  if (!ALL_INSTRUMENTS.some((i) => i.id === params.id)) throw data("Not found", { status: 404 });
  return null;
}

export function meta({ params }: { params: { id?: string } }) {
  return [{ title: `${codeFor(params.id ?? "") ?? "Series"} | Pricapa Capital` }, { name: "robots", content: "noindex, nofollow" }];
}

export default function SeriesScreen() {
  const { snapshot } = useOutletContext<CapitalContext>();
  const { id = "" } = useParams();
  const i = instrument(id);
  const o = snapshot.observations[id];
  const history = snapshot.history[id] ?? [];
  const stats = rangeStats(history);
  const recent = [...history].reverse().slice(0, 24);

  return (
    <>
      <div className="pcx-mast">
        <h1>{codeFor(id)} <span>{i.label}</span></h1>
        <p className="pcx-quote">
          <b>{formatValue(o.value, i.unit)}</b>
          <span className={`pcx-${direction(o.change)}`}>{formatChange(o)}</span>
          <span>AS OF {shortDate(o.asOf)}{o.preliminary ? " (PRELIMINARY)" : ""}</span>
          <StatusCode o={o} i={i} />
        </p>
      </div>
      <div className="pcx-grid">
        <Panel title="History" wide="two">
          {i.provider ? (
            <TimeChart
              key={id}
              label={i.label}
              unit={i.unit}
              height={300}
              type={id === "payrolls" ? "bar" : "line"}
              ranges
              initial={i.cadence === "daily" ? "1Y" : "MAX"}
              lines={[{ name: codeFor(id) ?? id, data: history, tone: "a" }]}
            />
          ) : (
            <div className="pcx-nodata" style={{ minHeight: 220 }}>
              <b>{o.status === "license" ? "NO LICENSED FEED" : "NOT CONNECTED"}</b>
              <span>{i.note ?? `${i.source} data needs a license for website display. No value is shown or estimated.`}</span>
            </div>
          )}
        </Panel>
        <Panel title="Source and method">
          <dl className="pcx-facts">
            <div><dt>SOURCE</dt><dd>{i.sourceUrl ? <a href={i.sourceUrl} target="_blank" rel="noreferrer">{i.source}</a> : i.source}</dd></div>
            {METHOD[id] && <div><dt>METHOD</dt><dd>{METHOD[id]}</dd></div>}
            <div><dt>STATUS</dt><dd>{statusLabel(o.status, i)}</dd></div>
            <div><dt>RETRIEVED</dt><dd>{formatRetrieved(o.retrievedAt)}</dd></div>
            {stats && (
              <>
                <div><dt>LOADED HIGH</dt><dd>{formatValue(stats.high, i.unit)}</dd></div>
                <div><dt>LOADED LOW</dt><dd>{formatValue(stats.low, i.unit)}</dd></div>
                <div><dt>AVERAGE</dt><dd>{formatValue(stats.average, i.unit)}</dd></div>
                <div><dt>FROM</dt><dd>{shortDate(history[0][0])}</dd></div>
              </>
            )}
          </dl>
        </Panel>
        {recent.length > 0 && (
          <Panel title="Observations" meta="Newest first" wide="two">
            <table className="pcx-table">
              <thead><tr><th scope="col">DATE</th><th scope="col">VALUE</th></tr></thead>
              <tbody>
                {recent.map(([date, value]) => (
                  <tr key={date}><th scope="row">{shortDate(date)}</th><td className="pcx-strong">{formatValue(value, i.unit)}</td></tr>
                ))}
              </tbody>
            </table>
          </Panel>
        )}
        <Panel title="Other series">
          <ul className="pcx-codes">
            {LIVE_IDS.filter((other) => other !== id).map((other) => (
              <li key={other}><Link to={`/capital/series/${other}`}>{codeFor(other)}</Link></li>
            ))}
          </ul>
        </Panel>
      </div>
    </>
  );
}
