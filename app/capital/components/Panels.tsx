/** Chart groups shared by the terminal and section screens. */
import type { Snapshot } from "../lib/types";
import { TimeChart } from "./Chart";

export function RatesChart({ snapshot }: { snapshot: Snapshot }) {
  const h = snapshot.history;
  return (
    <TimeChart
      label="US Treasury 10-year and 2-year yields with the spread between them"
      unit="pct"
      ranges
      initial="1Y"
      height={375}
      lines={[
        { name: "10Y", data: h.ust10y ?? [], tone: "a" },
        { name: "2Y", data: h.ust2y ?? [], tone: "b" },
      ]}
      spread={{ name: "2s10s", data: h.curve2s10s ?? [], unit: "bps" }}
    />
  );
}

export function MacroCharts({ snapshot }: { snapshot: Snapshot }) {
  const h = snapshot.history;
  return (
    <div className="pcx-multi">
      <figure>
        <figcaption>CPI AND CORE CPI, 12-MONTH %</figcaption>
        <TimeChart
          label="CPI and core CPI, 12-month percent change"
          unit="pct"
          height={130}
          lines={[
            { name: "CPI", data: h.cpi ?? [], tone: "a" },
            { name: "CORE", data: h.corecpi ?? [], tone: "b" },
          ]}
        />
      </figure>
      <figure>
        <figcaption>UNEMPLOYMENT RATE %</figcaption>
        <TimeChart label="Unemployment rate" unit="pct" height={130} lines={[{ name: "UNRATE", data: h.unrate ?? [], tone: "a" }]} />
      </figure>
      <figure>
        <figcaption>PAYROLLS, MONTHLY CHANGE (THOUSANDS)</figcaption>
        <TimeChart label="Nonfarm payrolls monthly change" unit="thousands" type="bar" height={130} lines={[{ name: "NFP", data: h.payrolls ?? [], tone: "a" }]} />
      </figure>
    </div>
  );
}
