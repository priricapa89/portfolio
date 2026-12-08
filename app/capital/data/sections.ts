export const NAV = [
  { to: "/capital", label: "Terminal", end: true },
  { to: "/capital/macro", label: "Macro" },
  { to: "/capital/sectors", label: "Sectors" },
  { to: "/capital/equities", label: "Equities" },
  { to: "/capital/flows", label: "Flows" },
  { to: "/capital/risk", label: "Risk" },
  { to: "/capital/research", label: "Research" },
  { to: "/capital/about", label: "Methodology" },
];

export interface Coverage {
  name: string;
  measures: string;
  source: string;
  state: "connected" | "pending" | "license";
}

export interface Section {
  title: string;
  standfirst: string;
  desks: string[];
  observations: string[];
  coverage: Coverage[];
}

const c = (name: string, measures: string, source: string, state: Coverage["state"] = "pending"): Coverage => ({ name, measures, source, state });

export const SECTIONS: Record<string, Section> = {
  macro: {
    title: "Macro observatory",
    standfirst: "Growth, prices, employment, policy rates, liquidity, sovereign debt and the cycle.",
    desks: ["macro", "geopolitics"],
    observations: ["cpi", "corecpi", "unrate", "payrolls", "effr", "ust2y", "ust10y", "curve2s10s", "debt", "gdp"],
    coverage: [
      c("Inflation", "CPI and core CPI, 12-month", "BLS", "connected"),
      c("Employment", "Unemployment rate, payrolls", "BLS", "connected"),
      c("Policy rate", "Effective federal funds rate", "New York Fed", "connected"),
      c("Yield curve", "Daily par yields", "US Treasury", "connected"),
      c("Sovereign debt", "US public debt outstanding", "Fiscal Data", "connected"),
      c("Output", "Real GDP and components", "BEA"),
      c("Liquidity", "Central bank balance sheets, money supply", "Federal Reserve, central banks"),
      c("Global", "Cross-country growth, debt, credit", "IMF, BIS"),
    ],
  },
  sectors: {
    title: "Sector intelligence",
    standfirst: "The economics of each industry, starting with the AI value chain.",
    desks: ["ai-infrastructure", "energy"],
    observations: [],
    coverage: [
      c("Sector performance", "Returns and relative strength", "Licensed market data", "license"),
      c("Capital spending", "Capex by company and industry", "SEC EDGAR filings"),
      c("Power demand", "Data center load and grid constraints", "EIA, grid operators"),
    ],
  },
  equities: {
    title: "Equity intelligence",
    standfirst: "Fundamentals, earnings, valuation, free cash flow and balance sheets.",
    desks: ["equity"],
    observations: [],
    coverage: [
      c("Financial statements", "Revenue, margins, cash flow, debt", "SEC EDGAR XBRL"),
      c("Share prices", "Needed for any valuation multiple", "Licensed market data", "license"),
      c("Analyst estimates", "Consensus forecasts", "Licensed estimates vendor", "license"),
    ],
  },
  flows: {
    title: "Capital flows",
    standfirst: "Venture, private equity, institutional positioning, M&A and new debt.",
    desks: ["capital-flows"],
    observations: [],
    coverage: [
      c("Venture capital", "Rounds, stages, concentration", "Licensed deal database; SEC Form D is partial"),
      c("Private equity", "Fundraising and buyouts", "Licensed deal database", "license"),
      c("Institutional holdings", "Quarterly positions, reported with a lag", "SEC Form 13F"),
      c("Mergers and acquisitions", "Announced and completed deals", "SEC filings; licensed database"),
      c("Debt issuance", "New bonds and loans", "SEC filings, Treasury, BIS"),
    ],
  },
  risk: {
    title: "Risk observatory",
    standfirst: "Leverage, liquidity, refinancing, concentration and the places they connect.",
    desks: ["credit-risk"],
    observations: ["curve2s10s", "effr", "ust10y", "debt"],
    coverage: [
      c("Curve shape", "10-year minus 2-year", "US Treasury", "connected"),
      c("Public leverage", "Debt outstanding", "Fiscal Data", "connected"),
      c("Credit spreads", "Investment grade and high yield", "Licensed index data", "license"),
      c("Equity volatility", "VIX", "Cboe", "license"),
      c("Refinancing wall", "Maturities and lease commitments", "SEC filings"),
      c("Market concentration", "Index weight of largest names", "Licensed index data", "license"),
    ],
  },
};

export const COVERAGE_STATE: Record<Coverage["state"], string> = {
  connected: "Connected",
  pending: "Planned",
  license: "License needed",
};
