/**
 * Thesis records. Server only, so unreviewed drafts are never sent to the
 * browser bundle.
 *
 * Rules:
 * - Revisions are append-only. Add a new revision; never edit an old one.
 * - A statement is public only when `reviewed` is true (a person approved it).
 * - Every statement carries a claim class.
 */
export type ClaimClass = "verified_fact" | "source_observation" | "estimate" | "model_assumption" | "interpretation" | "hypothesis";

export const CLAIM_LABEL: Record<ClaimClass, string> = {
  verified_fact: "Verified fact",
  source_observation: "Source observation",
  estimate: "Estimate",
  model_assumption: "Model assumption",
  interpretation: "Interpretation",
  hypothesis: "Hypothesis",
};

export interface Statement {
  text: string;
  claim: ClaimClass;
  sources: string[];
  reviewed: boolean;
}

export interface Scenario {
  kind: "bull" | "base" | "bear";
  assumptions: Statement[];
  evidence: Statement[];
  indicators: Statement[];
  invalidation: Statement[];
}

export interface ThesisRevision {
  revision: number;
  date: string;
  changeNote: string;
  summary: string;
  hypothesis: Statement;
  supporting: Statement[];
  contradicting: Statement[];
  assumptions: Statement[];
  catalysts: Statement[];
  invalidation: Statement[];
  scenarios: Scenario[];
}

export interface Thesis {
  id: string;
  title: string;
  subtitle: string;
  created: string;
  status: "draft" | "published" | "closed";
  sectors: string[];
  companies: string[];
  workstreams: string[];
  revisions: ThesisRevision[];
  /** Thesis correctness, kept apart from any trade result. */
  assessment: { verdict: "unresolved" | "supported" | "partly_supported" | "refuted"; rationale: string } | null;
}

const draft = (text: string, claim: ClaimClass = "hypothesis"): Statement => ({ text, claim, sources: [], reviewed: false });

const PC001: Thesis = {
  id: "PC-001",
  title: "The AI capital cycle",
  subtitle: "Growth, leverage and the economics of compute.",
  created: "2026-12-03",
  status: "draft",
  sectors: ["AI infrastructure", "Semiconductors", "Energy", "Networking", "Photonics", "Software"],
  companies: [],
  workstreams: [
    "AI infrastructure capital expenditure",
    "Hyperscaler investment",
    "Semiconductor economics",
    "Data center utilization",
    "Power and energy constraints",
    "Networking and photonics",
    "Cloud and neocloud economics",
    "AI software monetization",
    "Debt and lease obligations",
    "Free cash flow",
    "Return on invested capital",
    "Valuation and market concentration",
  ],
  assessment: null,
  revisions: [
    {
      revision: 1,
      date: "2026-12-03",
      changeNote: "Initial draft framework. No evidence attached and nothing reviewed.",
      summary: "Tests whether the money going into AI infrastructure can earn an adequate return.",
      hypothesis: draft(
        "Returns on AI infrastructure spending depend on paid demand growing fast enough to cover depreciation and financing costs. Technical progress alone does not settle that.",
      ),
      supporting: [],
      contradicting: [],
      assumptions: [
        draft("Company filings give a usable view of capital spending, lease commitments and debt.", "model_assumption"),
        draft("Useful life of accelerators is a material, uncertain input to returns.", "model_assumption"),
      ],
      catalysts: [draft("Quarterly filings that change capex guidance or disclose AI revenue."), draft("New debt or lease structures used to fund data centers.")],
      invalidation: [draft("The data shows returns are insensitive to demand growth, for example because long contracts transfer the risk to creditworthy buyers.")],
      scenarios: [
        {
          kind: "bull",
          assumptions: [draft("Paid AI demand grows faster than depreciation expense.", "model_assumption")],
          evidence: [],
          indicators: [draft("AI revenue growth against depreciation growth."), draft("Free cash flow margin of the largest spenders.")],
          invalidation: [draft("Free cash flow falls for several consecutive quarters while capex keeps rising.")],
        },
        {
          kind: "base",
          assumptions: [draft("Demand grows, but returns split unevenly between suppliers, platforms and capacity renters.", "model_assumption")],
          evidence: [],
          indicators: [draft("Return on invested capital by layer of the value chain."), draft("Contract length and customer concentration.")],
          invalidation: [draft("Returns converge, either high or low, across all layers.")],
        },
        {
          kind: "bear",
          assumptions: [draft("Capacity outruns paid demand while leverage and lease obligations rise.", "model_assumption")],
          evidence: [],
          indicators: [draft("Compute rental prices."), draft("Debt and lease obligations against operating cash flow.")],
          invalidation: [draft("Utilization and pricing hold as new capacity comes online.")],
        },
      ],
    },
  ],
};

const THESES = [PC001];

/** Drafts are visible only on a dev server with CAPITAL_SHOW_DRAFTS=1. */
const showDrafts = () => import.meta.env.DEV && process.env.CAPITAL_SHOW_DRAFTS === "1";

function publicRevision(r: ThesisRevision): ThesisRevision {
  const ok = (list: Statement[]) => list.filter((s) => s.reviewed || showDrafts());
  return {
    ...r,
    hypothesis: r.hypothesis.reviewed || showDrafts() ? r.hypothesis : { ...r.hypothesis, text: "" },
    supporting: ok(r.supporting),
    contradicting: ok(r.contradicting),
    assumptions: ok(r.assumptions),
    catalysts: ok(r.catalysts),
    invalidation: ok(r.invalidation),
    scenarios: r.scenarios.map((s) => ({
      kind: s.kind,
      assumptions: ok(s.assumptions),
      evidence: ok(s.evidence),
      indicators: ok(s.indicators),
      invalidation: ok(s.invalidation),
    })),
  };
}

export const getThesis = (id: string) => {
  const t = THESES.find((x) => x.id.toLowerCase() === id.toLowerCase());
  return t ? { ...t, revisions: t.revisions.map(publicRevision), draftsVisible: showDrafts() } : null;
};

export const listTheses = () =>
  THESES.map(({ id, title, subtitle, status, created, workstreams, revisions }) => ({
    id,
    title,
    subtitle,
    status,
    created,
    workstreams: workstreams.length,
    revision: revisions[revisions.length - 1].revision,
  }));
