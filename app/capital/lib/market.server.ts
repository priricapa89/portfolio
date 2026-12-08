/**
 * Provider layer. Server only: keys and vendor URLs never reach the browser.
 * A source that fails shows as unavailable. Nothing is filled in for it.
 */
import { ALL_INSTRUMENTS } from "../data/instruments";
import { createCache, type Cached } from "./cache";
import { fixtureSnapshot } from "./fixtures.server";
import {
  curvePoints,
  monthChange,
  parseBls,
  parseDebt,
  parseNyFed,
  parseTreasuryXml,
  shiftMonth,
  yearOverYear,
  latestDerived,
  type CurveDay,
  type MonthPoint,
} from "./parsers";
import type { DataStatus, Observation, ProviderId, Series, Snapshot, YieldCurveData } from "./types";

const log = (event: string, detail: Record<string, unknown>) =>
  console.log(JSON.stringify({ scope: "capital.data", event, ...detail }));

const cache = createCache(Date.now, (key, e) => log("fetch_failed", { key, error: String(e) }));

const HOUR = 3_600_000;
const DAY = 24 * HOUR;

async function request(url: string, init?: RequestInit): Promise<Response> {
  const res = await fetch(url, {
    ...init,
    headers: { "User-Agent": "PricapaCapital/0.1 (+https://pricapa.com)", ...init?.headers },
    signal: AbortSignal.timeout(4000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res;
}

async function loadTreasury(year: number): Promise<CurveDay[]> {
  const res = await request(
    `https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml?data=daily_treasury_yield_curve&field_tdr_date_value=${year}`,
  );
  const days = parseTreasuryXml(await res.text());
  if (!days.length) throw new Error("Treasury feed returned no rows");
  return days;
}

const BLS_SERIES = {
  cpi: "CUUR0000SA0",
  corecpi: "CUUR0000SA0L1E",
  unrate: "LNS14000000",
  payrolls: "CES0000000001",
};

async function loadBls(): Promise<Record<string, MonthPoint[]>> {
  const key = process.env.BLS_API_KEY;
  const year = new Date().getUTCFullYear();
  const res = await request(`https://api.bls.gov/publicAPI/${key ? "v2" : "v1"}/timeseries/data/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      seriesid: Object.values(BLS_SERIES),
      startyear: String(year - 2),
      endyear: String(year),
      ...(key ? { registrationkey: key } : {}),
    }),
  });
  return parseBls(await res.json());
}

const loadEffr = async () =>
  parseNyFed(await (await request("https://markets.newyorkfed.org/api/rates/unsecured/effr/last/250.json")).json());

const loadDebt = async () =>
  parseDebt(
    await (
      await request(
        "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v2/accounting/od/debt_to_penny?fields=record_date,tot_pub_debt_out_amt&sort=-record_date&page%5Bsize%5D=250",
      )
    ).json(),
  );

/** How old an observation may be before it is flagged. */
function statusFor(asOf: string, cadence: "daily" | "monthly", cachedStale: boolean): DataStatus {
  const end = cadence === "monthly" ? `${shiftMonth(asOf, 1)}-01` : asOf;
  const ageDays = (Date.now() - Date.parse(`${end}T00:00:00Z`)) / DAY;
  const limit = cadence === "monthly" ? 50 : 5;
  return cachedStale || ageDays > limit ? "stale" : "current";
}

const iso = (ms: number | null) => (ms === null ? null : new Date(ms).toISOString());

/** About one trading year, to keep the page payload small. */
const tail = (s: Series) => s.slice(-260);

export async function getSnapshot(): Promise<Snapshot> {
  // Fixtures need both a dev build and an explicit flag.
  if (import.meta.env.DEV && process.env.CAPITAL_FIXTURES === "1") return fixtureSnapshot();

  const year = new Date().getUTCFullYear();
  const [treasury, previous, bls, effr, debt] = await Promise.all([
    cache(`treasury-${year}`, HOUR, () => loadTreasury(year)),
    // Last year only feeds history and the year-to-date column.
    cache(`treasury-${year - 1}`, DAY, () => loadTreasury(year - 1)),
    cache("bls", 12 * HOUR, loadBls),
    cache("nyfed", HOUR, loadEffr),
    cache("fiscaldata", 6 * HOUR, loadDebt),
  ]);

  const observations: Record<string, Observation> = {};
  for (const i of ALL_INSTRUMENTS) {
    observations[i.id] = {
      id: i.id,
      value: null,
      change: null,
      asOf: null,
      retrievedAt: null,
      status: i.provider ? "unavailable" : (i.offline ?? "pending"),
    };
  }

  const put = (
    id: string,
    source: Cached<unknown>,
    cadence: "daily" | "monthly",
    data: { value: number | null; asOf: string; change: number | null; changeUnit?: Observation["changeUnit"]; preliminary?: boolean },
  ) => {
    if (data.value === null) return;
    observations[id] = { id, ...data, retrievedAt: iso(source.fetchedAt), status: statusFor(data.asOf, cadence, source.stale) };
  };

  const history: Record<string, Series> = {};
  let curve: YieldCurveData | null = null;
  // Early January the current year can be empty, so last year stands in.
  const current = treasury.value ?? [];
  const days = [...(previous.value ?? []), ...current];
  const source = current.length ? treasury : previous;
  if (days.length) {
    const last = days[days.length - 1];
    const prev = days[days.length - 2];
    for (const [id, k] of [["ust2y", "BC_2YEAR"], ["ust10y", "BC_10YEAR"]] as const) {
      history[id] = tail(days.flatMap((d): Series => (d.rates[k] === undefined ? [] : [[d.date, d.rates[k]]])));
      const v = last.rates[k];
      if (v === undefined) continue;
      const p = prev?.rates[k];
      put(id, source, "daily", {
        value: v,
        asOf: last.date,
        change: p === undefined ? null : Math.round((v - p) * 100),
        changeUnit: "bps",
      });
    }
    const spread = (d?: CurveDay) =>
      d && d.rates.BC_10YEAR !== undefined && d.rates.BC_2YEAR !== undefined
        ? Math.round((d.rates.BC_10YEAR - d.rates.BC_2YEAR) * 100)
        : null;
    history.curve2s10s = tail(
      days.flatMap((d): Series => {
        const v = spread(d);
        return v === null ? [] : [[d.date, v]];
      }),
    );
    const s = spread(last);
    const sp = spread(prev);
    put("curve2s10s", source, "daily", { value: s, asOf: last.date, change: s !== null && sp !== null ? s - sp : null, changeUnit: "bps" });

    const set = (d?: CurveDay) => (d ? { date: d.date, points: curvePoints(d) } : null);
    const lastYear = last.date.slice(0, 4);
    curve = {
      latest: set(last)!,
      prevDay: set(prev),
      comparison: set(days[days.length - 22]),
      yearStart: set([...days].reverse().find((d) => d.date.slice(0, 4) < lastYear)),
      retrievedAt: iso(source.fetchedAt)!,
      status: statusFor(last.date, "daily", source.stale),
    };
  }

  if (bls.value) {
    for (const id of ["cpi", "corecpi", "unrate", "payrolls"] as const) {
      const series = bls.value[BLS_SERIES[id]];
      const last = series?.[series.length - 1];
      if (!last) continue;
      const base = { asOf: last.month, preliminary: last.preliminary };
      const derive =
        id === "unrate" ? (m: string) => series.find((p) => p.month === m)?.value ?? null
        : id === "payrolls" ? (m: string) => monthChange(series, m)
        : (m: string) => yearOverYear(series, m);
      history[id] = series.flatMap((p): Series => {
        const v = derive(p.month);
        return v === null ? [] : [[p.month, v]];
      });
      if (id === "cpi" || id === "corecpi") {
        const hit = latestDerived(series, derive);
        if (hit) {
          const before = yearOverYear(series, shiftMonth(hit.point.month, -1));
          put(id, bls, "monthly", {
            asOf: hit.point.month,
            preliminary: hit.point.preliminary,
            value: hit.value,
            change: before !== null ? hit.value - before : null,
            changeUnit: "pp",
          });
        }
      } else if (id === "unrate") {
        put(id, bls, "monthly", { ...base, value: last.value, change: monthChange(series, last.month), changeUnit: "pp" });
      } else {
        const now = monthChange(series, last.month);
        const before = monthChange(series, shiftMonth(last.month, -1));
        put(id, bls, "monthly", { ...base, value: now, change: now !== null && before !== null ? now - before : null, changeUnit: "thousands" });
      }
    }
  }

  if (effr.value?.length) {
    history.effr = effr.value.map((r): Series[number] => [r.date, r.value]).reverse();
    const [last, prev] = effr.value;
    put("effr", effr, "daily", { value: last.value, asOf: last.date, change: prev ? Math.round((last.value - prev.value) * 100) : null, changeUnit: "bps" });
  }

  if (debt.value?.length) {
    history.debt = debt.value.map((r): Series[number] => [r.date, r.value / 1e12]).reverse();
    const [last, prev] = debt.value;
    put("debt", debt, "daily", {
      value: last.value / 1e12,
      asOf: last.date,
      change: prev ? (last.value - prev.value) / 1e9 : null,
      changeUnit: "usd_bn",
    });
  }

  const state = (id: ProviderId, name: string, c: Cached<unknown>) => ({ id, name, ok: c.ok, retrievedAt: iso(c.fetchedAt) });

  return {
    generatedAt: new Date().toISOString(),
    observations,
    history,
    curve,
    providers: [
      state("treasury", "US Treasury", treasury),
      state("bls", "BLS", bls),
      state("nyfed", "New York Fed", effr),
      state("fiscaldata", "Fiscal Data", debt),
    ],
    fixtures: false,
  };
}
