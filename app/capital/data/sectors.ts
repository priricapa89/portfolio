export interface Sector {
  id: string;
  name: string;
  /** "active" only where published research already exists on pricapa.com. */
  coverage: "active" | "planned";
  watch: string[];
  research?: { label: string; to: string };
}

const aiinfra = (hash: string, label: string) => ({ label, to: `/AIinfra#${hash}` });

export const SECTORS: Sector[] = [
  { id: "ai-infra", name: "AI infrastructure", coverage: "active", watch: ["Capital spending", "Data center utilization", "Power availability"], research: aiinfra("economy", "The infrastructure economy") },
  { id: "photonics", name: "Photonics", coverage: "active", watch: ["Optical interconnect demand", "Supply capacity", "Customer concentration"], research: aiinfra("explainer", "Optical interconnect explainer") },
  { id: "space", name: "Space", coverage: "active", watch: ["Launch cost", "Orbital compute milestones", "Regulatory filings"], research: aiinfra("ledger", "Orbital computing claims ledger") },
  { id: "semis", name: "Semiconductors", coverage: "planned", watch: ["Wafer capacity", "Gross margins", "Export controls"] },
  { id: "software", name: "Software", coverage: "planned", watch: ["AI revenue disclosure", "Net retention", "Pricing model shifts"] },
  { id: "networking", name: "Networking", coverage: "planned", watch: ["Switch and optics orders", "Backlog", "Architecture changes"] },
  { id: "energy", name: "Energy", coverage: "planned", watch: ["Interconnection queues", "Power purchase agreements", "Generation additions"] },
  { id: "financials", name: "Financials", coverage: "planned", watch: ["Private credit exposure", "Loan loss provisions", "Funding costs"] },
  { id: "robotics", name: "Robotics", coverage: "planned", watch: ["Deployments", "Unit economics", "Component supply"] },
];
