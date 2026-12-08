/**
 * Pure parsers for official publications. No runtime imports so they can be
 * tested directly with `node --test`.
 */
import type { CurvePoint } from "./types";

export interface CurveDay {
  date: string;
  rates: Record<string, number>;
}

/** US Treasury daily par yield curve (Atom/XML feed). */
export function parseTreasuryXml(xml: string): CurveDay[] {
  const days: CurveDay[] = [];
  for (const block of xml.matchAll(/<m:properties>([\s\S]*?)<\/m:properties>/g)) {
    const body = block[1];
    const date = /<d:NEW_DATE\b[^>]*>([^<]+)</.exec(body)?.[1]?.slice(0, 10);
    if (!date) continue;
    const rates: Record<string, number> = {};
    // The closing tag is required, so a self-closing null cannot swallow the next column.
    for (const m of body.matchAll(/<d:(BC_[0-9A-Z_]+)\b[^>]*>([^<]*)<\/d:\1>/g)) {
      const raw = m[2].trim();
      // BC_30YEARDISPLAY duplicates the 30-year column.
      if (m[1] === "BC_30YEARDISPLAY" || raw === "") continue;
      const v = Number(raw);
      if (Number.isFinite(v)) rates[m[1]] = v;
    }
    days.push({ date, rates });
  }
  return days.sort((a, b) => a.date.localeCompare(b.date));
}

const TENORS: [string, string][] = [
  ["BC_1MONTH", "1M"],
  ["BC_3MONTH", "3M"],
  ["BC_6MONTH", "6M"],
  ["BC_1YEAR", "1Y"],
  ["BC_2YEAR", "2Y"],
  ["BC_3YEAR", "3Y"],
  ["BC_5YEAR", "5Y"],
  ["BC_7YEAR", "7Y"],
  ["BC_10YEAR", "10Y"],
  ["BC_20YEAR", "20Y"],
  ["BC_30YEAR", "30Y"],
];

export function curvePoints(day: CurveDay): CurvePoint[] {
  return TENORS.filter(([k]) => day.rates[k] !== undefined).map(([k, tenor]) => ({
    tenor,
    value: day.rates[k],
  }));
}

export interface MonthPoint {
  month: string; // YYYY-MM
  value: number;
  preliminary: boolean;
}

/** BLS Public Data API response, keyed by series id, oldest first. */
export function parseBls(json: unknown): Record<string, MonthPoint[]> {
  const body = json as {
    status?: string;
    Results?: {
      series?: {
        seriesID: string;
        data: { year: string; period: string; value: string; footnotes?: { code?: string }[] }[];
      }[];
    };
  };
  if (body?.status !== "REQUEST_SUCCEEDED") throw new Error(`BLS status ${body?.status ?? "missing"}`);
  const out: Record<string, MonthPoint[]> = {};
  for (const s of body.Results?.series ?? []) {
    out[s.seriesID] = s.data
      // M13 is an annual average. "-" marks a month BLS did not publish.
      .filter((d) => /^M(0[1-9]|1[0-2])$/.test(d.period) && d.value.trim() !== "" && Number.isFinite(Number(d.value)))
      .map((d) => ({
        month: `${d.year}-${d.period.slice(1)}`,
        value: Number(d.value),
        preliminary: !!d.footnotes?.some((f) => f?.code === "P"),
      }))
      .sort((a, b) => a.month.localeCompare(b.month));
  }
  return out;
}

export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split("-").map(Number);
  const d = new Date(Date.UTC(y, m - 1 + by, 1));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}`;
}

const at = (series: MonthPoint[], month: string) => series.find((p) => p.month === month);

/** 12-month percent change, matched by calendar month so gaps cannot misalign it. */
export function yearOverYear(series: MonthPoint[], month: string): number | null {
  const now = at(series, month);
  const then = at(series, shiftMonth(month, -12));
  if (!now || !then || then.value === 0) return null;
  return (now.value / then.value - 1) * 100;
}

/**
 * Newest month for which `derive` gives a number. The very latest month can be blank when
 * its year-ago month was never published (BLS skipped October 2025 CPI), and the monitor
 * should then show the last real reading, dated and flagged old, rather than N/A.
 */
export function latestDerived(
  series: MonthPoint[],
  derive: (month: string) => number | null,
): { point: MonthPoint; value: number } | null {
  for (let i = series.length - 1; i >= 0; i--) {
    const value = derive(series[i].month);
    if (value !== null) return { point: series[i], value };
  }
  return null;
}

/** Level change from the immediately preceding month, or null if it is missing. */
export function monthChange(series: MonthPoint[], month: string): number | null {
  const now = at(series, month);
  const prev = at(series, shiftMonth(month, -1));
  return now && prev ? now.value - prev.value : null;
}

export interface DatedValue {
  date: string;
  value: number;
}

/** New York Fed reference rate, newest first. */
export function parseNyFed(json: unknown): DatedValue[] {
  const rows = (json as { refRates?: { effectiveDate: string; percentRate: number }[] })?.refRates ?? [];
  return rows
    .filter((r) => r.effectiveDate && Number.isFinite(r.percentRate))
    .map((r) => ({ date: r.effectiveDate, value: r.percentRate }))
    .sort((a, b) => b.date.localeCompare(a.date));
}

/** Fiscal Data "Debt to the Penny", newest first, in US dollars. */
export function parseDebt(json: unknown): DatedValue[] {
  const rows = (json as { data?: { record_date: string; tot_pub_debt_out_amt: string }[] })?.data ?? [];
  return rows
    .map((r) => ({ date: r.record_date, value: Number(r.tot_pub_debt_out_amt) }))
    .filter((r) => r.date && Number.isFinite(r.value) && r.value > 0)
    .sort((a, b) => b.date.localeCompare(a.date));
}
