/**
 * DEVELOPMENT SAMPLE DATA for design review. Randomly generated, not market
 * data. Only reachable when running the dev server with CAPITAL_FIXTURES=1, and
 * the page is watermarked while it is on. Licensed series stay empty, exactly
 * as they would in production.
 */
import { ALL_INSTRUMENTS } from "../data/instruments";
import type { CurveSet, Observation, Series, Snapshot } from "./types";

/** Seeded generator so every run draws the same shapes. */
function random(seed: number) {
  let s = seed;
  return () => (s = (s * 16807) % 2147483647) / 2147483647;
}

function walk(seed: number, dates: string[], start: number, step: number, decimals: number): Series {
  const r = random(seed);
  let v = start;
  return dates.map((d) => {
    v += (r() - 0.5) * step;
    return [d, Number(v.toFixed(decimals))];
  });
}

const tradingDays = (n: number) => {
  const out: string[] = [];
  for (const d = new Date(); out.length < n; d.setUTCDate(d.getUTCDate() - 1)) {
    if (d.getUTCDay() % 6 !== 0) out.unshift(d.toISOString().slice(0, 10));
  }
  return out;
};

const months = (n: number) =>
  Array.from({ length: n }, (_, i) => {
    const now = new Date();
    return new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - n + i, 1)).toISOString().slice(0, 7);
  });

export function fixtureSnapshot(): Snapshot {
  const at = new Date().toISOString();
  const days = tradingDays(260);
  const mths = months(24);
  const ust2y = walk(11, days, 2.4, 0.09, 2);
  const ust10y = walk(29, days, 3.1, 0.08, 2);
  const history: Record<string, Series> = {
    ust2y,
    ust10y,
    curve2s10s: ust10y.map(([d, v], i) => [d, Math.round((v - ust2y[i][1]) * 100)]),
    effr: walk(5, days, 2.2, 0.02, 2),
    debt: days.map((d, i) => [d, Number((20 + i * 0.006).toFixed(3))]),
    cpi: walk(41, mths, 2.0, 0.4, 2),
    corecpi: walk(43, mths, 2.3, 0.25, 2),
    unrate: walk(47, mths, 5.0, 0.3, 1),
    payrolls: walk(53, mths, 90, 120, 0),
  };

  const observations: Record<string, Observation> = {};
  for (const i of ALL_INSTRUMENTS) {
    const h = history[i.id];
    if (!h) {
      observations[i.id] = { id: i.id, value: null, change: null, asOf: null, retrievedAt: null, status: i.offline ?? "pending" };
      continue;
    }
    const [date, value] = h[h.length - 1];
    const diff = value - h[h.length - 2][1];
    const changeUnit =
      i.id === "debt" ? "usd_bn" : i.id === "payrolls" ? "thousands" : i.cadence === "monthly" ? "pp" : "bps";
    const change = changeUnit === "usd_bn" ? diff * 1000 : changeUnit === "bps" && i.unit === "pct" ? Math.round(diff * 100) : diff;
    observations[i.id] = { id: i.id, value, change, changeUnit, asOf: date, retrievedAt: at, status: "fixture" };
  }

  const tenors = ["1M", "3M", "6M", "1Y", "2Y", "3Y", "5Y", "7Y", "10Y", "20Y", "30Y"];
  const shape = [2.05, 2.08, 2.1, 2.15, 2.25, 2.38, 2.62, 2.84, 3.05, 3.45, 3.5];
  const set = (back: number, shift: number, tilt: number): CurveSet => ({
    date: days[days.length - 1 - back],
    points: tenors.map((tenor, n) => ({ tenor, value: Number((shape[n] + shift + tilt * n).toFixed(2)) })),
  });

  return {
    generatedAt: at,
    observations,
    history,
    curve: {
      latest: set(0, 0, 0),
      prevDay: set(1, -0.02, 0.003),
      comparison: set(21, 0.12, -0.012),
      yearStart: set(235, 0.45, -0.045),
      retrievedAt: at,
      status: "fixture",
    },
    providers: [],
    fixtures: true,
  };
}
