import type { DataStatus, Instrument, Observation, Unit } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const num = (v: number, d: number) => v.toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
const sign = (v: number) => (v > 0 ? "+" : v < 0 ? "-" : "");

export function formatValue(v: number | null, unit: Unit): string {
  if (v === null) return "--";
  if (unit === "pct") return `${num(v, 2)}%`;
  if (unit === "bps") return `${sign(v)}${num(Math.abs(v), 0)} bp`;
  if (unit === "usd_tn") return `$${num(v, 2)}tn`;
  if (unit === "usd") return `$${num(v, 2)}`;
  if (unit === "thousands") return `${sign(v)}${num(Math.abs(v), 0)}k`;
  return num(v, 2);
}

export function formatChange(o: Observation): string {
  if (o.change === null) return "";
  const v = o.change;
  const abs = Math.abs(v);
  if (o.changeUnit === "bps") return `${sign(v)}${num(abs, 0)} bp`;
  if (o.changeUnit === "pp") return `${sign(v)}${num(abs, 1)} pp`;
  if (o.changeUnit === "thousands") return `${sign(v)}${num(abs, 0)}k`;
  if (o.changeUnit === "usd_bn") return `${sign(v)}$${num(abs, 1)}bn`;
  return `${sign(v)}${num(abs, 2)}`;
}

/** Accepts YYYY-MM-DD or YYYY-MM. String math avoids timezone shifts. */
export function formatDate(d: string | null): string {
  if (!d) return "No observation";
  const [y, m, day] = d.slice(0, 10).split("-");
  const month = MONTHS[Number(m) - 1];
  return day ? `${month} ${Number(day)}, ${y}` : `${month} ${y}`;
}

export function formatRetrieved(ts: string | null): string {
  return ts ? `${formatDate(ts)} ${ts.slice(11, 16)} UTC` : "Not retrieved";
}

export function statusLabel(status: DataStatus, instrument?: Instrument): string {
  switch (status) {
    case "current":
      return instrument?.cadence === "monthly" ? "Monthly" : "Daily close";
    case "stale":
      return "Stale";
    case "unavailable":
      return "Unavailable";
    case "license":
      return "License needed";
    case "pending":
      return "Not connected";
    case "fixture":
      return "Dev fixture";
  }
}

const SHORT = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** Terminal date: 12/03/26 for a day, OCT-26 for a month. */
export function shortDate(d: string | null): string {
  if (!d) return "--";
  const [y, m, day] = d.slice(0, 10).split("-");
  return day ? `${m}/${day}/${y.slice(2)}` : `${SHORT[Number(m) - 1]}-${y.slice(2)}`;
}

export const axisValue = (v: number) => (Math.abs(v) >= 100 ? v.toFixed(0) : v.toFixed(2));

export const SOURCE_CODE = { treasury: "UST", bls: "BLS", nyfed: "FRBNY", fiscaldata: "FISCAL" } as const;

export function statusCode(status: DataStatus, instrument?: Instrument): string {
  switch (status) {
    case "current":
      return instrument?.cadence === "monthly" ? "MTH" : "EOD";
    case "stale":
      return "OLD";
    case "unavailable":
      return "N/A";
    case "license":
      return "LIC";
    case "pending":
      return "PEND";
    case "fixture":
      return "SMPL";
  }
}
