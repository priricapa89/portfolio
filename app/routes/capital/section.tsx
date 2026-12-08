import { data, useOutletContext, useParams } from "react-router";
import { Panel, Tag } from "~/capital/components/Blocks";
import { TimeChart, YieldCurve } from "~/capital/components/Chart";
import { Board } from "~/capital/components/Market";
import { MacroCharts, RatesChart } from "~/capital/components/Panels";
import { SectorMap } from "~/capital/components/SectorMap";
import { DESK_SLOTS, DESKS } from "~/capital/data/desks";
import { COVERAGE_STATE, SECTIONS } from "~/capital/data/sections";
import type { CapitalContext } from "./layout";

export function loader({ params }: { params: { section?: string } }) {
  if (!Object.hasOwn(SECTIONS, params.section ?? "")) throw data("Not found", { status: 404 });
  return null;
}

export function meta({ params }: { params: { section?: string } }) {
  const s = SECTIONS[params.section ?? ""];
  return [{ title: `${s?.title ?? "Not found"} | Pricapa Capital` }, { name: "robots", content: "noindex, nofollow" }];
}

export default function SectionPage() {
  const { snapshot } = useOutletContext<CapitalContext>();
  const { section = "" } = useParams();
  const s = SECTIONS[section];

  return (
    <>
      <div className="pcx-mast">
        <h1>{s.title}</h1>
        <p>{s.standfirst}</p>
      </div>
      <div className="pcx-grid">
        {s.observations.length > 0 && (
          <Panel title="Readings" wide="two">
            <Board snapshot={snapshot} groups={[{ name: "", ids: s.observations }]} caption={`${s.title} readings`} />
          </Panel>
        )}
        {section === "macro" && (
          <>
            <Panel title="Yield curve">
              <YieldCurve curve={snapshot.curve} />
            </Panel>
            <Panel title="UST 10Y vs 2Y" wide="full">
              <RatesChart snapshot={snapshot} />
            </Panel>
            <Panel title="Prices and labor" meta="BLS" wide="full">
              <MacroCharts snapshot={snapshot} />
            </Panel>
          </>
        )}
        {section === "risk" && (
          <Panel title="2s10s history" meta="Basis points">
            <TimeChart
              label="10-year minus 2-year spread history"
              unit="bps"
              type="bar"
              ranges
              initial="1Y"
              lines={[{ name: "2s10s", data: snapshot.history.curve2s10s ?? [], tone: "a" }]}
            />
          </Panel>
        )}
        {section === "sectors" && (
          <Panel title="Sector map" wide="full">
            <SectorMap />
          </Panel>
        )}
        <Panel title="Coverage and sources" wide="full">
          <table className="pcx-table">
            <thead>
              <tr><th scope="col">Area</th><th scope="col">Source</th><th scope="col" className="pcx-r">Status</th></tr>
            </thead>
            <tbody>
              {s.coverage.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}<small>{c.measures}</small></th>
                  <td>{c.source}</td>
                  <td className="pcx-r"><Tag tone={c.state === "connected" ? "ok" : "muted"}>{COVERAGE_STATE[c.state]}</Tag></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
        {DESKS.filter((d) => s.desks.includes(d.id)).map((d) => (
          <Panel key={d.id} title={d.name} meta="Research desk" wide="full">
            <p className="pcx-question">{d.question}</p>
            <ul className="pcx-slots">
              {DESK_SLOTS.map((slot) => (
                <li key={slot}><span>{slot}</span><small>None published</small></li>
              ))}
            </ul>
          </Panel>
        ))}
      </div>
    </>
  );
}
