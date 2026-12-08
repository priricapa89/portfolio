/** Shared contract between data providers and the UI. Vendors can change behind it. */

export type ProviderId = "treasury" | "bls" | "nyfed" | "fiscaldata";

export type DataStatus =
  | "current" // latest official publication, inside its expected release window
  | "stale" // older than expected, or served from cache after a failed refresh
  | "unavailable" // source could not be reached or did not return the series
  | "license" // needs a commercial display license; not connected
  | "pending" // source identified, connector not built
  | "fixture"; // synthetic development value, never shipped

export type Unit = "pct" | "index" | "usd" | "usd_tn" | "bps" | "thousands";

export interface Instrument {
  id: string;
  label: string;
  short: string;
  unit: Unit;
  /** null when nothing is connected. */
  provider: ProviderId | null;
  cadence: "daily" | "monthly" | "quarterly";
  source: string;
  sourceUrl?: string;
  /** Status to show when there is no provider. */
  offline?: "license" | "pending";
  note?: string;
  /** True when PRICAPA computes the figure from source data. */
  derived?: boolean;
}

export interface Observation {
  id: string;
  value: number | null;
  /** Difference from the prior observation, in changeUnit. */
  change: number | null;
  changeUnit?: "bps" | "pp" | "thousands" | "usd_bn";
  /** Date or month the value refers to: YYYY-MM-DD or YYYY-MM. */
  asOf: string | null;
  /** When this server fetched it (ISO timestamp). */
  retrievedAt: string | null;
  status: DataStatus;
  preliminary?: boolean;
}

export interface CurvePoint {
  tenor: string;
  value: number;
}

export interface CurveSet {
  date: string;
  points: CurvePoint[];
}

export interface YieldCurveData {
  latest: CurveSet;
  prevDay: CurveSet | null;
  /** About one month of trading days back. */
  comparison: CurveSet | null;
  /** Last trading day of the previous year. */
  yearStart: CurveSet | null;
  retrievedAt: string;
  status: DataStatus;
}

export interface ProviderState {
  id: ProviderId;
  name: string;
  ok: boolean;
  retrievedAt: string | null;
}

/** [date or month, value], oldest first. */
export type Series = [string, number][];

export interface Snapshot {
  generatedAt: string;
  observations: Record<string, Observation>;
  /** Only connected series appear here. Nothing is interpolated. */
  history: Record<string, Series>;
  curve: YieldCurveData | null;
  providers: ProviderState[];
  fixtures: boolean;
}
