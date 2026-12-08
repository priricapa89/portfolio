/**
 * Every figure the terminal can show, with where it comes from. To change a
 * vendor, point `provider` at a new adapter in lib/market.server.ts.
 */
import type { Instrument } from "../lib/types";

const TREASURY = {
  source: "US Treasury, daily par yield curve",
  sourceUrl: "https://home.treasury.gov/treasury-daily-interest-rate-xml-feed",
};
const BLS = { source: "US Bureau of Labor Statistics", sourceUrl: "https://www.bls.gov/developers/" };

const licensed = (id: string, label: string, short: string, source: string, note?: string): Instrument => ({
  id,
  label,
  short,
  unit: "index",
  provider: null,
  cadence: "daily",
  source,
  offline: "license",
  note,
});

export const MARKET: Instrument[] = [
  licensed("spx", "S&P 500", "SPX", "S&P Dow Jones Indices"),
  licensed("ixic", "Nasdaq Composite", "COMP", "Nasdaq"),
  licensed("djia", "Dow Jones Industrial Average", "DJIA", "S&P Dow Jones Indices"),
  licensed("rut", "Russell 2000", "RUT", "FTSE Russell"),
  licensed("vix", "VIX", "VIX", "Cboe"),
  { id: "ust2y", label: "US 2-year Treasury yield", short: "UST 2Y", unit: "pct", provider: "treasury", cadence: "daily", ...TREASURY },
  { id: "ust10y", label: "US 10-year Treasury yield", short: "UST 10Y", unit: "pct", provider: "treasury", cadence: "daily", ...TREASURY },
  licensed("dxy", "US Dollar Index", "DXY", "ICE", "The Federal Reserve's broad dollar index is a different series and is not shown as DXY."),
  { ...licensed("gold", "Gold", "XAU", "Licensed metals data vendor"), unit: "usd" },
  { ...licensed("btc", "Bitcoin", "BTC", "Crypto data vendor, terms to be reviewed"), unit: "usd" },
];

export const MACRO: Instrument[] = [
  { id: "cpi", label: "CPI inflation, 12-month", short: "CPI y/y", unit: "pct", provider: "bls", cadence: "monthly", derived: true, ...BLS },
  { id: "corecpi", label: "Core CPI, 12-month", short: "Core y/y", unit: "pct", provider: "bls", cadence: "monthly", derived: true, ...BLS },
  { id: "unrate", label: "Unemployment rate", short: "Unemp.", unit: "pct", provider: "bls", cadence: "monthly", ...BLS },
  { id: "payrolls", label: "Nonfarm payrolls, monthly change", short: "Payrolls", unit: "thousands", provider: "bls", cadence: "monthly", derived: true, ...BLS },
  {
    id: "effr",
    label: "Effective federal funds rate",
    short: "EFFR",
    unit: "pct",
    provider: "nyfed",
    cadence: "daily",
    source: "Federal Reserve Bank of New York",
    sourceUrl: "https://www.newyorkfed.org/markets/reference-rates/effr",
  },
  { id: "curve2s10s", label: "10-year minus 2-year spread", short: "2s10s", unit: "bps", provider: "treasury", cadence: "daily", derived: true, ...TREASURY },
  {
    id: "debt",
    label: "Total US public debt outstanding",
    short: "Public debt",
    unit: "usd_tn",
    provider: "fiscaldata",
    cadence: "daily",
    source: "US Treasury Fiscal Data, Debt to the Penny",
    sourceUrl: "https://fiscaldata.treasury.gov/datasets/debt-to-the-penny/",
  },
  {
    id: "gdp",
    label: "Real GDP growth",
    short: "GDP",
    unit: "pct",
    provider: null,
    cadence: "quarterly",
    source: "US Bureau of Economic Analysis",
    offline: "pending",
    note: "Needs a BEA API key and connector.",
  },
];

export const ALL_INSTRUMENTS = [...MARKET, ...MACRO];

export const instrument = (id: string): Instrument => {
  const found = ALL_INSTRUMENTS.find((i) => i.id === id);
  if (!found) throw new Error(`Unknown instrument ${id}`);
  return found;
};
