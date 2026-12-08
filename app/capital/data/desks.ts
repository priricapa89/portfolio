/** The seven research desks. One shape, reused everywhere. */
export interface ResearchDesk {
  id: string;
  name: string;
  question: string;
}

/** What every desk module must be able to hold. */
export const DESK_SLOTS = [
  "Research reports",
  "Data visualizations",
  "Source references",
  "Historical observations",
  "Analytical conclusions",
  "Bull and bear cases",
  "Scenario assumptions",
  "Research updates",
] as const;

export const DESKS: ResearchDesk[] = [
  { id: "macro", name: "Macro research", question: "What is changing in growth, prices, employment and policy?" },
  { id: "equity", name: "Equity research", question: "Do fundamentals and cash flows support current valuations?" },
  { id: "ai-infrastructure", name: "AI infrastructure research", question: "Who earns a return on compute, and who carries the risk?" },
  { id: "capital-flows", name: "Capital flow research", question: "Where is new financing going, and on what terms?" },
  { id: "credit-risk", name: "Credit and risk research", question: "Where is leverage building, and when does it come due?" },
  { id: "energy", name: "Energy research", question: "Does power supply limit the build-out, and at what price?" },
  { id: "geopolitics", name: "Geopolitical research", question: "Which policy decisions can break or redirect supply chains?" },
];
