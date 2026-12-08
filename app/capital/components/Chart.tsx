/** Server-rendered SVG charts with a crosshair. No chart library. */
import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import { axisValue, formatValue, shortDate } from "../lib/format";
import { niceTicks, RANGES, windowSeries, type Range } from "../lib/series";
import type { Series, Unit, YieldCurveData } from "../lib/types";

export interface ChartLine {
  name: string;
  data: Series;
  tone: "a" | "b";
}

/** SVG text must not scale with the viewport, so draw at the measured width. */
function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(600);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const watch = new ResizeObserver(([e]) => setWidth(Math.max(240, Math.round(e.contentRect.width))));
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return [ref, width] as const;
}

const AXIS = 54;
const FOOT = 16;

/** One number of decimals per axis. */
const tickLabel = (t: number, ticks: number[]) => t.toFixed(ticks.every(Number.isInteger) ? 0 : 2);

export function TimeChart({
  lines,
  unit,
  height: wanted = 220,
  type = "line",
  ranges,
  initial = "MAX",
  spread,
  label,
}: {
  lines: ChartLine[];
  unit: Unit;
  height?: number;
  type?: "line" | "bar";
  /** Offer range buttons. */
  ranges?: boolean;
  initial?: Range;
  /** Second pane of positive and negative bars sharing the same dates. */
  spread?: { name: string; data: Series; unit: Unit };
  label: string;
}) {
  const [range, setRange] = useState<Range>(initial);
  const [cursor, setCursor] = useState<number | null>(null);
  const [ref, width] = useWidth();
  // Tall desktop charts would fill a whole phone screen.
  const height = width < 520 ? Math.min(wanted, 210) : wanted;

  const shown = lines.map((l) => ({ ...l, data: windowSeries(l.data, range) }));
  const dates = Array.from(new Set(shown.flatMap((l) => l.data.map(([d]) => d)))).sort();

  if (dates.length < 2) {
    return (
      <div className="pcx-nodata" style={{ minHeight: height }}>
        <b>NO DATA</b>
        <span>The source did not return this series. Nothing is estimated in its place.</span>
      </div>
    );
  }

  const index = new Map(dates.map((d, i) => [d, i]));
  const plot = width - AXIS;
  const step = plot / dates.length;
  const x = (i: number) => step * i + step / 2;

  const scale = (values: number[], top: number, h: number, zero: boolean) => {
    const ticks = niceTicks(Math.min(...values, ...(zero ? [0] : [])), Math.max(...values, ...(zero ? [0] : [])), h > 120 ? 4 : 2);
    const lo = ticks[0];
    const hi = ticks[ticks.length - 1];
    return { ticks, y: (v: number) => top + 4 + ((hi - v) * (h - 8)) / (hi - lo) };
  };

  const main = scale(shown.flatMap((l) => l.data.map(([, v]) => v)), 0, height, type === "bar");
  const spreadData = spread ? windowSeries(spread.data, range).filter(([d]) => index.has(d)) : [];
  const spreadHeight = spreadData.length ? 90 : 0;
  const sub = spreadData.length ? scale(spreadData.map(([, v]) => v), height + 6, spreadHeight, true) : null;
  const total = height + (sub ? spreadHeight + 6 : 0) + FOOT;

  const at = cursor === null ? dates.length - 1 : Math.min(cursor, dates.length - 1);
  const valueOn = (data: Series, date: string) => data.find(([d]) => d === date)?.[1] ?? null;

  const move = (e: PointerEvent<SVGSVGElement>) => {
    const box = e.currentTarget.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * width;
    setCursor(Math.max(0, Math.min(dates.length - 1, Math.floor(px / step))));
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    setCursor(Math.max(0, Math.min(dates.length - 1, at + (e.key === "ArrowLeft" ? -1 : 1))));
  };

  const labelCount = Math.max(2, Math.floor(plot / 90));
  const xLabels = Array.from({ length: labelCount }, (_, i) => Math.floor(((i + 0.5) * dates.length) / labelCount));

  const axis = (s: ReturnType<typeof scale>) =>
    s.ticks.map((t) => (
      <g key={t}>
        <line x1={0} x2={plot} y1={s.y(t)} y2={s.y(t)} className="pcx-gridline" />
        <text x={plot + 6} y={s.y(t) + 3}>{tickLabel(t, s.ticks)}</text>
      </g>
    ));

  const bars = (data: Series, s: ReturnType<typeof scale>) =>
    data.map(([d, v]) => (
      <rect
        key={d}
        x={x(index.get(d)!) - Math.max(1, step * 0.7) / 2}
        width={Math.max(1, step * 0.7)}
        y={Math.min(s.y(v), s.y(0))}
        height={Math.max(1, Math.abs(s.y(v) - s.y(0)))}
        className={v >= 0 ? "pcx-bar-up" : "pcx-bar-down"}
      />
    ));

  const tags = shown
    .flatMap((l) => {
      const last = l.data[l.data.length - 1];
      return last ? [{ name: l.name, tone: l.tone, v: last[1], y: main.y(last[1]) }] : [];
    })
    .sort((a, b) => a.y - b.y);
  tags.forEach((t, n) => {
    if (n && t.y - tags[n - 1].y < 15) t.y = tags[n - 1].y + 15;
  });

  const lastTag = (v: number, y: number, tone: string) => (
    <g className={`pcx-lasttag pcx-lasttag-${tone}`}>
      <rect x={plot + 1} y={y - 7} width={AXIS - 2} height={14} />
      <text x={plot + 6} y={y + 3.5}>{axisValue(v)}</text>
    </g>
  );

  return (
    <div className="pcx-chart" ref={ref}>
      <div className="pcx-chart-bar">
        <span className="pcx-readout">
          <b>{shortDate(dates[at])}</b>
          {shown.map((l) => (
            <span key={l.name} className={`pcx-read-${l.tone}`}>
              {l.name} {formatValue(valueOn(l.data, dates[at]), unit)}
            </span>
          ))}
          {spread && sub && <span>{spread.name} {formatValue(valueOn(spreadData, dates[at]), spread.unit)}</span>}
        </span>
        {ranges && (
          <span className="pcx-ranges" role="group" aria-label="Date range">
            {RANGES.map((r) => (
              <button key={r} type="button" aria-pressed={r === range} onClick={() => { setRange(r); setCursor(null); }}>
                {r}
              </button>
            ))}
          </span>
        )}
      </div>
      <svg
        viewBox={`0 0 ${width} ${total}`}
        width="100%"
        role="img"
        aria-label={`${label}. Use left and right arrow keys to read values.`}
        tabIndex={0}
        onPointerMove={move}
        onPointerDown={move}
        onPointerLeave={() => setCursor(null)}
        onKeyDown={keys}
      >
        {axis(main)}
        {sub && axis(sub)}
        {xLabels.map((i) => (
          <g key={i}>
            <line x1={x(i)} x2={x(i)} y1={0} y2={total - FOOT} className="pcx-gridline" />
            <text x={x(i)} y={total - 4} textAnchor="middle">{shortDate(dates[i])}</text>
          </g>
        ))}
        {type === "bar"
          ? bars(shown[0].data, main)
          : shown.map((l) => (
              <polyline
                key={l.name}
                className={`pcx-plot pcx-plot-${l.tone}`}
                points={l.data.map(([d, v]) => `${x(index.get(d)!).toFixed(1)},${main.y(v).toFixed(1)}`).join(" ")}
              />
            ))}
        {sub && bars(spreadData, sub)}
        {sub && <line x1={0} x2={width} y1={height + 3} y2={height + 3} className="pcx-split" />}
        {sub && spread && <text x={4} y={height + 17} className="pcx-panelname">{spread.name}</text>}
        {type === "line" && tags.map((t) => <g key={t.name}>{lastTag(t.v, t.y, t.tone)}</g>)}
        {cursor !== null && <line x1={x(at)} x2={x(at)} y1={0} y2={total - FOOT} className="pcx-cross" />}
      </svg>
    </div>
  );
}

export function Spark({ data }: { data: Series }) {
  if (data.length < 2) return <span className="pcx-spark" />;
  const values = data.map(([, v]) => v);
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const points = values.map((v, i) => `${((i * 100) / (values.length - 1)).toFixed(1)},${(22 - ((v - min) * 20) / span).toFixed(1)}`).join(" ");
  return (
    <svg className="pcx-spark" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
      <polygon points={`0,24 ${points} 100,24`} />
      <polyline points={points} />
    </svg>
  );
}

export function YieldCurve({ curve }: { curve: YieldCurveData | null }) {
  const [ref, width] = useWidth();
  if (!curve || curve.latest.points.length < 2) {
    return (
      <div className="pcx-nodata" style={{ minHeight: 220 }}>
        <b>NO DATA</b>
        <span>Treasury curve unavailable. Nothing is estimated in its place.</span>
      </div>
    );
  }
  const height = 170;
  const plot = width - AXIS;
  const tenors = curve.latest.points.map((p) => p.tenor);
  const sets = [
    { set: curve.latest, tone: "a", name: shortDate(curve.latest.date) },
    { set: curve.comparison, tone: "b", name: "1M AGO" },
    { set: curve.yearStart, tone: "c", name: "YR START" },
  ].filter((s) => s.set);
  const values = sets.flatMap((s) => s.set!.points.map((p) => p.value));
  const ticks = niceTicks(Math.min(...values), Math.max(...values));
  const lo = ticks[0];
  const hi = ticks[ticks.length - 1];
  const x = (i: number) => 14 + (i * (plot - 28)) / (tenors.length - 1);
  const y = (v: number) => 6 + ((hi - v) * (height - 12)) / (hi - lo);

  const find = (set: YieldCurveData["prevDay"], tenor: string) => set?.points.find((p) => p.tenor === tenor)?.value;
  const diff = (now: number, then: number | undefined) => {
    if (then === undefined) return <td className="pcx-flat">--</td>;
    const bp = Math.round((now - then) * 100);
    return <td className={bp > 0 ? "pcx-up" : bp < 0 ? "pcx-down" : "pcx-flat"}>{bp > 0 ? "+" : ""}{bp}</td>;
  };

  return (
    <div className="pcx-chart" ref={ref}>
      <div className="pcx-chart-bar">
        <span className="pcx-readout">
          {sets.map((s) => <span key={s.name} className={`pcx-read-${s.tone}`}>{s.name}</span>)}
          {curve.status === "stale" && <b>STALE</b>}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height + FOOT}`} width="100%" role="img" aria-label={`US Treasury par yield curve on ${shortDate(curve.latest.date)}`}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={0} x2={plot} y1={y(t)} y2={y(t)} className="pcx-gridline" />
            <text x={plot + 6} y={y(t) + 3}>{tickLabel(t, ticks)}</text>
          </g>
        ))}
        {tenors.map((t, i) => <text key={t} x={x(i)} y={height + 12} textAnchor="middle">{t}</text>)}
        {[...sets].reverse().map((s) => (
          <polyline
            key={s.name}
            className={`pcx-plot pcx-plot-${s.tone}`}
            points={s.set!.points.filter((p) => tenors.includes(p.tenor)).map((p) => `${x(tenors.indexOf(p.tenor)).toFixed(1)},${y(p.value).toFixed(1)}`).join(" ")}
          />
        ))}
        {curve.latest.points.map((p, i) => <rect key={p.tenor} x={x(i) - 2} y={y(p.value) - 2} width={4} height={4} className="pcx-dot" />)}
      </svg>
      <table className="pcx-table pcx-tenors">
        <caption className="pcx-sr">Yield by tenor with changes in basis points</caption>
        <thead>
          <tr><th scope="col">TENOR</th><th scope="col">YIELD</th><th scope="col">1D BP</th><th scope="col">1M BP</th><th scope="col">YTD BP</th></tr>
        </thead>
        <tbody>
          {curve.latest.points.map((p) => (
            <tr key={p.tenor}>
              <th scope="row">{p.tenor}</th>
              <td className="pcx-strong">{p.value.toFixed(2)}</td>
              {diff(p.value, find(curve.prevDay, p.tenor))}
              {diff(p.value, find(curve.comparison, p.tenor))}
              {diff(p.value, find(curve.yearStart, p.tenor))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
