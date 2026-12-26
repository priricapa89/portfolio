/** Only research that actually exists on pricapa.com, read from its own data. */
import { CLAIMS, LEDGER_LAST_CHECKED } from "~/data/aiinfra/claims";
import { WHITE_PAPER } from "~/data/aiinfra/content";
import { KYBER, PUBLISHED_INTEL } from "~/data/aiinfra/industry";

export interface Publication {
  title: string;
  kind: string;
  status: string;
  date: string;
  to: string;
}

export const listPublications = (): Publication[] => [
  {
    title: "Who is actually holding AI's debt?",
    kind: "Research report, 14 charts",
    status: "Published",
    date: "2026-12-11",
    to: "/research/ai-debt",
  },
  {
    title: "AI infrastructure claims ledger",
    kind: `Evidence tracker, ${CLAIMS.length} claims`,
    status: "Preview",
    date: LEDGER_LAST_CHECKED,
    to: "/AIinfra#ledger",
  },
  { title: KYBER.headline, kind: "Industry intelligence, company claim", status: "Announced", date: KYBER.date, to: "/AIinfra#industry" },
  { title: WHITE_PAPER.title, kind: "White paper overview", status: "Working draft", date: "2026-12-02", to: "/AIinfra#white-paper" },
];

export interface WireItem {
  id: string;
  date: string;
  program: string;
  title: string;
  evidence: string;
  to: string;
}

/** The reviewed industry entries already published on /AIinfra, newest first. */
export const listWire = (): WireItem[] =>
  [...PUBLISHED_INTEL]
    .sort((a, b) => b.date.localeCompare(a.date))
    .map((e) => ({ id: e.id, date: e.date, program: e.program, title: e.title, evidence: e.evidence, to: "/AIinfra#industry" }));
