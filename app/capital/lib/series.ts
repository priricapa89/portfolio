/** Pure helpers for time series. No runtime imports (tested with `node --test`). */
import type { Series } from "./types";

export const RANGES = ["1M", "3M", "6M", "YTD", "1Y", "MAX"] as const;
export type Range = (typeof RANGES)[number];

const pad = (n: number) => String(n).padStart(2, "0");

/** Points inside a calendar window that ends at the last observation. */
export function windowSeries(series: Series, range: Range): Series {
  if (range === "MAX" || series.length === 0) return series;
  const last = series[series.length - 1][0];
  const [y, m, d = 1] = last.split("-").map(Number);
  let from: string;
  if (range === "YTD") from = `${y}-01`;
  else {
    const back = { "1M": 1, "3M": 3, "6M": 6, "1Y": 12 }[range];
    const t = new Date(Date.UTC(y, m - 1 - back, d));
    from = `${t.getUTCFullYear()}-${pad(t.getUTCMonth() + 1)}-${pad(t.getUTCDate())}`;
    // Monthly series carry no day.
    if (last.length === 7) from = from.slice(0, 7);
  }
  return series.filter(([date]) => date >= from);
}

export function rangeStats(series: Series) {
  if (!series.length) return null;
  const values = series.map(([, v]) => v);
  return {
    first: values[0],
    last: values[values.length - 1],
    high: Math.max(...values),
    low: Math.min(...values),
    average: values.reduce((a, b) => a + b, 0) / values.length,
  };
}

/** Evenly spaced axis values covering min..max. */
export function niceTicks(min: number, max: number, count = 4): number[] {
  if (min === max) {
    min -= 1;
    max += 1;
  }
  const raw = (max - min) / count;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const step = [1, 2, 2.5, 5, 10].map((k) => k * mag).find((k) => k >= raw)!;
  const ticks: number[] = [];
  for (let v = Math.floor(min / step) * step; v < max + step; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks;
}
