// node --test tests/capital/
// All numbers below are synthetic test inputs, shaped like each agency's format.
import test from "node:test";
import assert from "node:assert/strict";
import { parseBls, parseDebt, parseNyFed, parseTreasuryXml, curvePoints, yearOverYear, monthChange, latestDerived } from "../../app/capital/lib/parsers.ts";
import { createCache, RETRY_MS } from "../../app/capital/lib/cache.ts";
import { niceTicks, rangeStats, windowSeries } from "../../app/capital/lib/series.ts";
import { COMMANDS, resolveCommand, suggestCommands } from "../../app/capital/data/commands.ts";

const entry = (date, two) => `<entry><content><m:properties>
  <d:NEW_DATE m:type="Edm.DateTime">${date}T00:00:00</d:NEW_DATE>
  <d:BC_1_5MONTH m:type="Edm.Double" m:null="true" />
  <d:BC_2YEAR m:type="Edm.Double">${two}</d:BC_2YEAR>
  <d:BC_10YEAR m:type="Edm.Double">5.55</d:BC_10YEAR>
  <d:BC_30YEARDISPLAY m:type="Edm.Double">9</d:BC_30YEARDISPLAY>
</m:properties></content></entry>`;

test("treasury: sorts by date, skips nulls and display duplicates", () => {
  const days = parseTreasuryXml(entry("2000-01-04", "2.22") + entry("2000-01-03", "1.11"));
  assert.deepEqual(days.map((d) => d.date), ["2000-01-03", "2000-01-04"]);
  assert.deepEqual(days[0].rates, { BC_2YEAR: 1.11, BC_10YEAR: 5.55 });
  assert.deepEqual(curvePoints(days[0]).map((p) => p.tenor), ["2Y", "10Y"]);
});

test("treasury: junk input gives no rows", () => assert.deepEqual(parseTreasuryXml("<html>blocked</html>"), []));

test("bls: skips annual and missing months, matches year-over-year by calendar", () => {
  const row = (year, period, value) => ({ year, period, value, footnotes: [{}] });
  const s = parseBls({
    status: "REQUEST_SUCCEEDED",
    Results: { series: [{ seriesID: "X", data: [row("2001", "M02", "110"), row("2001", "M01", "-"), row("2000", "M13", "1"), row("2000", "M02", "100"), row("2000", "M01", "99")] }] },
  }).X;
  assert.deepEqual(s.map((p) => p.month), ["2000-01", "2000-02", "2001-02"]);
  assert.equal(Math.round(yearOverYear(s, "2001-02")), 10);
  assert.equal(monthChange(s, "2001-02"), null, "a gap must not be bridged");
});

test("bls: failed request throws", () => assert.throws(() => parseBls({ status: "REQUEST_NOT_PROCESSED" })));

test("nyfed and debt: newest first", () => {
  assert.equal(parseNyFed({ refRates: [{ effectiveDate: "2000-01-01", percentRate: 1 }, { effectiveDate: "2000-01-02", percentRate: 2 }] })[0].value, 2);
  assert.equal(parseDebt({ data: [{ record_date: "2000-01-01", tot_pub_debt_out_amt: "null" }] }).length, 0);
});

test("cache: serves stale on failure and waits before retrying", async () => {
  let t = 0;
  let calls = 0;
  let fail = false;
  const get = createCache(() => t);
  const load = async () => {
    calls++;
    if (fail) throw new Error("down");
    return calls;
  };
  assert.equal((await get("k", 10, load)).value, 1);
  assert.equal((await get("k", 10, load)).value, 1);
  fail = true;
  t = 20;
  const stale = await get("k", 10, load);
  assert.deepEqual([stale.value, stale.stale, stale.ok], [1, true, false]);
  await get("k", 10, load);
  assert.equal(calls, 2, "no retry inside cool-down");
  fail = false;
  t += RETRY_MS + 1;
  assert.equal((await get("k", 10, load)).value, 3);
});

test("cache: first failure returns nothing, not a placeholder", async () => {
  const get = createCache(() => 0);
  const r = await get("k", 10, async () => { throw new Error("down"); });
  assert.deepEqual([r.value, r.ok, r.stale], [null, false, false]);
});

test("series: windows end at the last observation, daily and monthly", () => {
  const daily = [["2000-01-31", 1], ["2000-11-30", 2], ["2001-01-02", 3], ["2001-02-01", 4]];
  assert.deepEqual(windowSeries(daily, "1M").map((p) => p[1]), [3, 4]);
  assert.deepEqual(windowSeries(daily, "YTD").map((p) => p[1]), [3, 4]);
  assert.deepEqual(windowSeries(daily, "3M").map((p) => p[1]), [2, 3, 4]);
  assert.equal(windowSeries(daily, "MAX").length, 4);
  const monthly = [["2000-01", 1], ["2000-11", 2], ["2000-12", 3]];
  assert.deepEqual(windowSeries(monthly, "1M").map((p) => p[0]), ["2000-11", "2000-12"]);
  assert.deepEqual(windowSeries([], "1Y"), []);
  assert.equal(rangeStats([]), null);
  assert.deepEqual(rangeStats(monthly), { first: 1, last: 3, high: 3, low: 1, average: 2 });
});

test("axis ticks cover the data, including a flat series", () => {
  for (const [lo, hi] of [[0.2, 4.9], [-35, 12], [5, 5]]) {
    const t = niceTicks(lo, hi);
    assert.ok(t[0] <= lo && t[t.length - 1] >= hi, `${lo}..${hi} -> ${t}`);
  }
});

test("command line: codes, aliases, function numbers, unknown input", () => {
  assert.equal(resolveCommand(" 10y ").to, "/capital/series/ust10y");
  assert.equal(resolveCommand("pc001").to, "/capital/research/PC-001");
  assert.equal(resolveCommand("6").to, "/capital/risk");
  assert.equal(resolveCommand("zzz"), null);
  assert.equal(resolveCommand(""), null);
  assert.equal(suggestCommands("unemp")[0].code, "UNRATE");
  assert.equal(new Set(COMMANDS.map((c) => c.code)).size, COMMANDS.length);
});

test("latestDerived: skips a newest month whose year-ago month is missing", () => {
  // Synthetic index with a hole at 2000-10, like a month the agency never published.
  const pt = (month, value) => ({ month, value, preliminary: false });
  const s = [
    pt("1999-09", 100), pt("1999-11", 100), pt("1999-12", 100),
    pt("2000-09", 110), pt("2000-11", 112),
    pt("2000-12", 113), pt("2001-09", 120), pt("2001-10", 121),
  ];
  assert.equal(yearOverYear(s, "2001-10"), null);
  const hit = latestDerived(s, (m) => yearOverYear(s, m));
  assert.equal(hit.point.month, "2001-09");
  assert.equal(Math.round(hit.value * 10) / 10, 9.1);
  assert.equal(latestDerived([], () => 1), null);
});
