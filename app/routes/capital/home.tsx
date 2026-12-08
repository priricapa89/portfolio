import { Link, useLoaderData, useOutletContext } from "react-router";
import { Panel } from "~/capital/components/Blocks";
import { YieldCurve } from "~/capital/components/Chart";
import { Board, Monitor } from "~/capital/components/Market";
import { MacroCharts, RatesChart } from "~/capital/components/Panels";
import { SectorMap } from "~/capital/components/SectorMap";
import { Wire } from "~/capital/components/Wire";
import { codeFor } from "~/capital/data/commands";
import { MARKET } from "~/capital/data/instruments";
import { listPublications, listWire } from "~/capital/data/publications.server";
import { COVERAGE_STATE, SECTIONS } from "~/capital/data/sections";
import { listTheses } from "~/capital/data/theses.server";
import { shortDate, statusCode } from "~/capital/lib/format";
import type { CapitalContext } from "./layout";

export function meta() {
  return [
    { title: "Pricapa Capital | Macro research terminal" },
    { name: "description", content: "Independent macroeconomic research and investment intelligence." },
    // Remove when Pricilla approves publishing.
    { name: "robots", content: "noindex, nofollow" },
  ];
}

export function loader() {
  return { theses: listTheses(), publications: listPublications(), wire: listWire() };
}

const BOARD = [
  { name: "RATES", ids: ["ust2y", "ust10y", "effr"] },
  { name: "PRICES AND LABOR", ids: ["cpi", "corecpi", "unrate", "payrolls", "gdp"] },
  { name: "RISK SIGNALS (READINGS, NOT RATINGS)", ids: ["curve2s10s", "debt"] },
];

export default function CapitalHome() {
  const { snapshot } = useOutletContext<CapitalContext>();
  const { theses, publications, wire } = useLoaderData<typeof loader>();
  const featured = theses[0];

  return (
    <>
      <h1 className="pcx-sr">Pricapa Capital terminal</h1>
      <div className="pcx-term">
        <Panel title="Monitor" meta="US" area="mon">
          <Monitor snapshot={snapshot} />
        </Panel>

        <Panel title="UST 10Y vs 2Y" meta="Percent; spread in bp" area="chart">
          <RatesChart snapshot={snapshot} />
        </Panel>

        <Panel title="Yield curve" meta="US Treasury par" area="curve" to="/capital/macro">
          <YieldCurve curve={snapshot.curve} />
        </Panel>

        <Panel title="Economic board" meta="Select a row for history" area="board" to="/capital/macro">
          <Board snapshot={snapshot} groups={BOARD} caption="Economic and rates board" />
        </Panel>

        <Panel title="Research wire" meta="VF verified · CC company claim" area="wire" to="/capital/research">
          <Wire publications={publications} wire={wire} />
        </Panel>

        <Panel title="Prices and labor" meta="BLS, 2 years" area="macro">
          <MacroCharts snapshot={snapshot} />
        </Panel>

        <Panel title="Featured thesis" meta={featured.id} area="thesis" to={`/capital/research/${featured.id}`}>
          <div className="pcx-thesis">
            <h3>{featured.title}</h3>
            <p>{featured.subtitle}</p>
            <dl>
              <div><dt>STATUS</dt><dd className="pcx-amber">DRAFT, NO CONCLUSIONS</dd></div>
              <div><dt>OPENED</dt><dd>{shortDate(featured.created)}</dd></div>
              <div><dt>REVISION</dt><dd>{featured.revision}</dd></div>
              <div><dt>WORKSTREAMS</dt><dd>{featured.workstreams}</dd></div>
              <div><dt>SCENARIOS</dt><dd>BULL / BASE / BEAR</dd></div>
            </dl>
            <Link to={`/capital/research/${featured.id}`} className="pcx-btn">OPEN {featured.id}</Link>
          </div>
        </Panel>

        <Panel title="Sector map" meta="Colored by research coverage" area="sect" to="/capital/sectors">
          <SectorMap />
        </Panel>

        <Panel title="World markets" meta="No licensed feed" area="world">
          <table className="pcx-table pcx-world">
            <thead>
              <tr><th scope="col">SERIES</th><th scope="col">LAST</th><th scope="col">AS OF</th><th scope="col">ST</th></tr>
            </thead>
            <tbody>
              {MARKET.filter((m) => !m.provider).map((m) => (
                <tr key={m.id}>
                  <th scope="row">
                    <Link to={`/capital/series/${m.id}`}><b>{codeFor(m.id)}</b><span>{m.label}</span></Link>
                  </th>
                  <td className="pcx-flat">--</td>
                  <td className="pcx-flat">--</td>
                  <td><abbr className="pcx-st pcx-st-license" title="License needed. No observation.">{statusCode("license")}</abbr></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>

        <Panel title="Capital flow intelligence" meta="Coverage and sources" area="flows" to="/capital/flows">
          <table className="pcx-table pcx-text">
            <thead>
              <tr><th scope="col">FLOW</th><th scope="col">SOURCE</th><th scope="col">STATUS</th></tr>
            </thead>
            <tbody>
              {SECTIONS.flows.coverage.map((c) => (
                <tr key={c.name}>
                  <th scope="row">{c.name}<small>{c.measures}</small></th>
                  <td>{c.source}</td>
                  <td className="pcx-flat">{COVERAGE_STATE[c.state]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
    </>
  );
}
