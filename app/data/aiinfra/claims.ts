/**
 * Claims ledger for /AIinfra.
 *
 * Every entry keeps its evidence label and at least one source. An entry is
 * never upgraded (a company claim does not become a verified fact because it
 * is repeated). "lastChecked" is the date the source was read.
 */

export type Evidence = "VF" | "CC" | "IA" | "H";

export type Stage =
  | "demonstrated"
  | "announced"
  | "filed"
  | "assessment"
  | "open";

export interface Claim {
  id: string;
  program: string;
  claim: string;
  evidence: Evidence;
  stage: Stage;
  /** Date of the event or statement, ISO format (YYYY-MM or YYYY-MM-DD). */
  date: string;
  note?: string;
  sources: string[];
}

export const EVIDENCE_META: Record<Evidence, { name: string; definition: string }> = {
  VF: {
    name: "Verified fact",
    definition:
      "A measurement, regulatory action or calculation that can be checked against a primary record or standard physics.",
  },
  CC: {
    name: "Company claim",
    definition:
      "Stated or reported by the company involved, including results in its own papers. Not independently replicated.",
  },
  IA: {
    name: "Independent assessment",
    definition:
      "Analysis by a party without a stake in the outcome: government auditors, academic groups, research firms.",
  },
  H: {
    name: "Hypothesis",
    definition: "A proposition this research is testing. Not established by any source.",
  },
};

export const STAGE_LABEL: Record<Stage, string> = {
  demonstrated: "Demonstrated",
  announced: "Announced or planned",
  filed: "Filed or approved",
  assessment: "Assessment",
  open: "Open question",
};

export const LEDGER_LAST_CHECKED = "2026-12-03";

export const CLAIMS: Claim[] = [
  {
    id: "google-bench-link",
    program: "Google Suncatcher",
    claim: "A free-space optical bench link carried 800 Gbps each way, 1.6 Tbps in total, using off-the-shelf components.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2025-11",
    note: "Laboratory result reported in Google's own paper. Not a link between satellites.",
    sources: ["google-suncatcher-paper"],
  },
  {
    id: "google-prototype",
    program: "Google Suncatcher",
    claim: "A prototype satellite built with Planet launched on Oct 1, 2026 and runs a Gemma model in orbit.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2026-10-01",
    note: "Limited scale: four TPUs, one powered at a time for about 20 minutes. Inter-satellite links are not tested on this unit. Not evidence of multi-satellite training.",
    sources: ["google-prototype-blog", "techcrunch-suncatcher"],
  },
  {
    id: "google-tpu-radiation",
    program: "Google Suncatcher",
    claim: "In proton-beam ground tests, Google's TPU showed no hard failure up to 15 krad(Si), against about 750 rad(Si) expected over five years in orbit.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2025-11",
    note: "Ground test of one chip family. High-bandwidth memory showed irregularities from 2 krad(Si).",
    sources: ["google-suncatcher-paper"],
  },
  {
    id: "google-2027-pair",
    program: "Google Suncatcher",
    claim: "Two satellites with inter-satellite optical links are planned for 2027.",
    evidence: "CC",
    stage: "announced",
    date: "2026-10-30",
    sources: ["techcrunch-suncatcher"],
  },
  {
    id: "google-new-glenn",
    program: "Google Suncatcher",
    claim: "A Blue Origin New Glenn launch of rack-capacity satellites is targeted for the first quarter of 2029.",
    evidence: "CC",
    stage: "announced",
    date: "2026-11-19",
    sources: ["google-blue-origin"],
  },
  {
    id: "starmind-approval",
    program: "SpaceX Starmind",
    claim: "The FCC approved up to 1,000,000 optically linked satellites at 500 to 1,002 km, with the first launch required by Nov 25, 2033.",
    evidence: "VF",
    stage: "filed",
    date: "2026-11-25",
    note: "Regulatory action, reported by the trade press. The FCC docket itself was not read for this ledger.",
    sources: ["sattoday-starmind"],
  },
  {
    id: "starmind-power",
    program: "SpaceX Starmind",
    claim: "Compute payload of 175 kW on average and up to 250 kW per satellite.",
    evidence: "CC",
    stage: "announced",
    date: "2026-11-25",
    note: "SpaceX's description as reported. A secondary summary reports much smaller figures; the conflict is unresolved.",
    sources: ["sattoday-starmind"],
  },
  {
    id: "kyber-announce",
    program: "NVIDIA Space Computing",
    claim: "NVIDIA announced Kyber Galaxy, a space-qualified version of its Vera Rubin NVL72 system: 72 Rubin GPUs and 36 Vera CPUs working as one system over NVLink, targeted at one-third the mass and volume of the ground version.",
    evidence: "CC",
    stage: "announced",
    date: "2026-12-01",
    note: "An announcement, not a deployment. No mass, power figure or availability date was given, and no system has flown. Named workloads are agentic inference and Earth-observation processing; training across satellites and links between satellites are not described.",
    sources: ["nvidia-kyber-release", "nvidia-kyber-blog"],
  },
  {
    id: "kyber-thermal",
    program: "NVIDIA Space Computing",
    claim: "Liquid cooling loops carry heat from cold plates on each compute blade to deployable radiators on the host satellite, which reject it as infrared.",
    evidence: "CC",
    stage: "announced",
    date: "2026-12-01",
    note: "Design description. No heat load or radiator area was published, so the radiator size cannot be checked.",
    sources: ["nvidia-kyber-release", "nvidia-kyber-blog"],
  },
  {
    id: "kyber-spacex",
    program: "NVIDIA Space Computing",
    claim: "Kyber Galaxy was co-designed with SpaceX for its Starmind satellites, and the two companies plan a reference architecture for space-qualified NVIDIA systems.",
    evidence: "CC",
    stage: "announced",
    date: "2026-12-01",
    note: "No contract terms or launch dates in the release. Press reports say SpaceX expects the first Starmind launch in 2027.",
    sources: ["nvidia-kyber-release", "spacecom-kyber"],
  },
  {
    id: "gen3-10tbps",
    program: "SpaceX Starlink Gen3",
    claim: "About 10 Tb/s of connectivity per satellite in both directions, with a path to 100+ Tb/s.",
    evidence: "CC",
    stage: "announced",
    date: "2026-09-20",
    note: "A post by Elon Musk. It does not say whether the figure covers ground links, inter-satellite links or both.",
    sources: ["teslanorth-gen3"],
  },
  {
    id: "starcloud-1",
    program: "Starcloud",
    claim: "Starcloud-1 flew one NVIDIA H100 in November 2025; the company reports inference, a small training run and fine-tuning on flight hardware.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2025-11",
    note: "Self-reported. No independent technical report found.",
    sources: ["pulse2-starcloud", "newspace-projects"],
  },
  {
    id: "starcloud-lasers",
    program: "Starcloud",
    claim: "Starcloud ordered optical terminals from SpaceX for its network.",
    evidence: "CC",
    stage: "announced",
    date: "2026-05-26",
    note: "Quantity and data rate not stated in the report read.",
    sources: ["spacenews-starcloud-lasers"],
  },
  {
    id: "starcloud-filing",
    program: "Starcloud",
    claim: "An FCC application covers up to 88,000 satellites with optical inter-satellite links.",
    evidence: "CC",
    stage: "filed",
    date: "2026",
    note: "A requested scope, not a deployment plan.",
    sources: ["newspace-projects"],
  },
  {
    id: "sunrise-filing",
    program: "Blue Origin Project Sunrise",
    claim: "An FCC application for up to 51,600 satellites in sun-synchronous orbits at 500 to 1,800 km, with optical links between satellites.",
    evidence: "CC",
    stage: "filed",
    date: "2026-03-19",
    note: "No power or compute figures in the reports read.",
    sources: ["register-sunrise"],
  },
  {
    id: "nasa-sunrise",
    program: "Blue Origin Project Sunrise",
    claim: "NASA raised safety and sustainability concerns and asked for an orbital debris mitigation plan.",
    evidence: "IA",
    stage: "assessment",
    date: "2026-05",
    sources: ["pulse-nasa-sunrise"],
  },
  {
    id: "kepler-compute",
    program: "Kepler Communications",
    claim: "Distributed computing commissioned across 10 satellites using 40 NVIDIA Jetson Orin modules.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2026-03",
    note: "Edge-class compute, not GPU-cluster scale.",
    sources: ["newspace-projects"],
  },
  {
    id: "tbird",
    program: "NASA and MIT Lincoln Laboratory TBIRD",
    claim: "A 6U CubeSat using commercial coherent transceivers delivered 200 Gbps to a ground station, up to 4.8 TB in one five-minute pass.",
    evidence: "VF",
    stage: "demonstrated",
    date: "2023-05-17",
    note: "Space-to-ground link, not satellite to satellite.",
    sources: ["tbird"],
  },
  {
    id: "diloco",
    program: "Research",
    claim: "A low-communication training method (DiLoCo) reduced total communication by more than 100 times at 4B and 10B parameters.",
    evidence: "CC",
    stage: "demonstrated",
    date: "2025-03-12",
    note: "Google research. Not shown at frontier scale or with hundreds of replicas. If it scales, links between satellites need far less bandwidth.",
    sources: ["diloco"],
  },
  {
    id: "cost-premium",
    program: "Economics",
    claim: "Orbital AI infrastructure is cheaper than terrestrial alternatives.",
    evidence: "IA",
    stage: "assessment",
    date: "2026",
    note: "Not established. Independent assessments find a premium today: 2.5 to 3 times (BCG) or about 50% more per kW (Bain).",
    sources: ["bcg", "bain"],
  },
  {
    id: "carbon",
    program: "Environment",
    claim: "Orbital computing has lower lifecycle carbon intensity than ground computing.",
    evidence: "IA",
    stage: "assessment",
    date: "2026",
    note: "Not supported. Both lifecycle studies read report higher carbon intensity in orbit under their assumptions.",
    sources: ["saarland", "indiana"],
  },
  {
    id: "training-across",
    program: "Research",
    claim: "Operators will train AI models across free-flying compute satellites.",
    evidence: "H",
    stage: "open",
    date: "2026-12",
    note: "No public demonstration found as of the last check.",
    sources: ["google-suncatcher-paper", "bain"],
  },
  {
    id: "interconnect-product",
    program: "Research",
    claim: "A terabit-class link between neighboring satellites is an opportunity for an independent supplier.",
    evidence: "H",
    stage: "open",
    date: "2026-12",
    note: "Unproven. Large programs describe their own link designs.",
    sources: ["google-suncatcher-paper", "sattoday-starmind"],
  },
];

export const PROGRAMS = Array.from(new Set(CLAIMS.map((c) => c.program)));
