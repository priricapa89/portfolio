/** The command line. Pure data and matching (tested with `node --test`). */
export interface Command {
  code: string;
  label: string;
  to: string;
  aliases?: string[];
  /** Position on the function bar. */
  key?: number;
}

const fn = (key: number, code: string, label: string, to: string, aliases: string[]): Command => ({ key, code, label, to, aliases });
const series = (code: string, label: string, id: string, aliases: string[] = []): Command => ({
  code,
  label,
  to: `/capital/series/${id}`,
  aliases,
});

export const COMMANDS: Command[] = [
  fn(1, "TERM", "Terminal", "/capital", ["HOME", "MAIN"]),
  fn(2, "MACRO", "Macro observatory", "/capital/macro", ["ECO"]),
  fn(3, "SECT", "Sector intelligence", "/capital/sectors", ["SECTORS"]),
  fn(4, "EQTY", "Equity intelligence", "/capital/equities", ["EQUITY", "EQUITIES"]),
  fn(5, "FLOW", "Capital flows", "/capital/flows", ["FLOWS"]),
  fn(6, "RISK", "Risk observatory", "/capital/risk", []),
  fn(7, "RSCH", "Research and theses", "/capital/research", ["RESEARCH", "THESES"]),
  fn(8, "HELP", "About and methodology", "/capital/about", ["ABOUT", "METHOD"]),
  { code: "PC-001", label: "The AI capital cycle", to: "/capital/research/PC-001", aliases: ["PC001", "THESIS"] },
  series("UST2Y", "US 2-year Treasury yield", "ust2y", ["2Y"]),
  series("UST10Y", "US 10-year Treasury yield", "ust10y", ["10Y"]),
  series("2S10S", "10-year minus 2-year spread", "curve2s10s", ["CURVE"]),
  series("EFFR", "Effective federal funds rate", "effr", ["FF"]),
  series("CPI", "CPI inflation, 12-month", "cpi"),
  series("CORE", "Core CPI, 12-month", "corecpi", ["CORECPI"]),
  series("UNRATE", "Unemployment rate", "unrate"),
  series("NFP", "Nonfarm payrolls, monthly change", "payrolls", ["PAYROLLS"]),
  series("DEBT", "Total US public debt outstanding", "debt"),
  series("GDP", "Real GDP growth", "gdp"),
  series("SPX", "S&P 500", "spx"),
  series("COMP", "Nasdaq Composite", "ixic", ["NASDAQ"]),
  series("DJIA", "Dow Jones Industrial Average", "djia", ["DOW"]),
  series("RUT", "Russell 2000", "rut"),
  series("VIX", "VIX", "vix"),
  series("DXY", "US Dollar Index", "dxy"),
  series("XAU", "Gold", "gold", ["GOLD"]),
  series("BTC", "Bitcoin", "btc", ["BITCOIN"]),
];

const norm = (s: string) => s.trim().toUpperCase().replace(/\s+/g, " ");

/** Exact code, alias or function number. */
export function resolveCommand(input: string): Command | null {
  const q = norm(input);
  if (!q) return null;
  return COMMANDS.find((c) => c.code === q || c.aliases?.includes(q) || String(c.key) === q) ?? null;
}

export function suggestCommands(input: string, limit = 7): Command[] {
  const q = norm(input);
  if (!q) return [];
  const starts = (c: Command) => c.code.startsWith(q) || !!c.aliases?.some((a) => a.startsWith(q));
  const named = (c: Command) => c.label.toUpperCase().includes(q);
  return [...COMMANDS.filter(starts), ...COMMANDS.filter((c) => !starts(c) && named(c))].slice(0, limit);
}

export const codeFor = (instrumentId: string) => COMMANDS.find((c) => c.to === `/capital/series/${instrumentId}`)?.code;
